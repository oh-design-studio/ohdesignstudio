import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { parseSqlDumpTables, type SqlRow } from "./lib/sql-dump-parser";
import { createUrlRewriter, loadUrlMap } from "./lib/url-rewriter";

function getFlagValue(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 ? process.argv[idx + 1] : undefined;
}

function extractDfiPath(dfiValue: string | undefined): string | undefined {
  if (!dfiValue) return undefined;
  const match = dfiValue.match(/"(\/?\d{4}\/\d{2}\/[^",]+)(?:,(\/?\d{4}\/\d{2}\/[^"]+))?"/);
  return match?.[2] || match?.[1];
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const sqlArg = getFlagValue("--sql");
  const sqlPath = sqlArg
    ? path.resolve(process.cwd(), sqlArg)
    : path.resolve(process.cwd(), "../u605454115_2RTX2.sql");

  if (!fs.existsSync(sqlPath)) {
    console.error(`WordPress SQL dump not found at: ${sqlPath}`);
    process.exit(1);
  }

  const urlMap = loadUrlMap();
  const rewriter = createUrlRewriter(urlMap);
  const tables = await parseSqlDumpTables(sqlPath, [
    "wp_posts",
    "wp_postmeta",
    "wp_terms",
    "wp_term_taxonomy",
    "wp_term_relationships",
    "wp_users",
  ]);

  const usersById = new Map<number, string>();
  for (const u of tables.wp_users) {
    usersById.set(
      Number(u.ID),
      String(u.display_name || u.user_nicename || "OH! Design Studio")
    );
  }

  // Index attachments & postmeta
  const attachmentsById = new Map<number, SqlRow>();
  for (const p of tables.wp_posts) {
    if (p.post_type === "attachment") {
      attachmentsById.set(Number(p.ID), p);
    }
  }

  const metaByPostId = new Map<number, Record<string, string>>();
  for (const m of tables.wp_postmeta) {
    const pid = Number(m.post_id);
    if (!metaByPostId.has(pid)) metaByPostId.set(pid, {});
    metaByPostId.get(pid)![String(m.meta_key)] = String(m.meta_value ?? "");
  }

  // Index terms + taxonomy
  const termsById = new Map<number, string>();
  for (const t of tables.wp_terms) {
    termsById.set(Number(t.term_id), String(t.name ?? ""));
  }
  const taxById = new Map<number, { taxonomy: string; name: string }>();
  for (const tx of tables.wp_term_taxonomy) {
    const name = termsById.get(Number(tx.term_id)) ?? "";
    if (name) {
      taxById.set(Number(tx.term_taxonomy_id), {
        taxonomy: String(tx.taxonomy),
        name,
      });
    }
  }

  const categoriesByPost = new Map<number, string[]>();
  const tagsByPost = new Map<number, string[]>();
  for (const rel of tables.wp_term_relationships) {
    const pid = Number(rel.object_id);
    const tx = taxById.get(Number(rel.term_taxonomy_id));
    if (!tx) continue;
    if (tx.taxonomy === "category") {
      if (!categoriesByPost.has(pid)) categoriesByPost.set(pid, []);
      categoriesByPost.get(pid)!.push(tx.name);
    } else if (tx.taxonomy === "post_tag") {
      if (!tagsByPost.has(pid)) tagsByPost.set(pid, []);
      tagsByPost.get(pid)!.push(tx.name);
    }
  }

  const blogPosts = tables.wp_posts
    .filter(
      (p) =>
        p.post_type === "post" &&
        (p.post_status === "publish" || p.post_status === "draft") &&
        String(p.post_name || "").trim() !== ""
    )
    .map((p) => {
      const wpId = Number(p.ID);
      const meta = metaByPostId.get(wpId) ?? {};
      const thumbId = Number(meta._thumbnail_id || 0);
      const thumbRow = thumbId ? attachmentsById.get(thumbId) : undefined;
      const thumbMeta = thumbId ? metaByPostId.get(thumbId) : undefined;

      const rawFeaturedUrl = thumbRow?.guid ? String(thumbRow.guid) : "";
      let featuredImage = rewriter.rewrite(rawFeaturedUrl);
      if (!featuredImage.includes(".supabase.co/") && thumbMeta?._wp_attached_file) {
        featuredImage =
          rewriter.resolveBlogPath(thumbMeta._wp_attached_file) || featuredImage;
      }
      if (!featuredImage.includes(".supabase.co/")) {
        const dfiPath = extractDfiPath(meta.dfiFeatured);
        if (dfiPath) {
          featuredImage = rewriter.resolveBlogPath(dfiPath) || featuredImage;
        }
      }
      const contentHtml = rewriter.rewrite(String(p.post_content ?? ""));
      const rawExcerpt = String(p.post_excerpt ?? "").trim();
      const excerpt =
        rawExcerpt || stripHtml(contentHtml).slice(0, 220);

      const title = String(p.post_title ?? "");
      const metaTitle =
        meta.rank_math_title && !meta.rank_math_title.includes("%")
          ? meta.rank_math_title
          : title;

      return {
        legacy_wp_id: wpId,
        title,
        slug: String(p.post_name).trim(),
        excerpt,
        content_html: contentHtml,
        featured_image: featuredImage,
        featured_image_alt: thumbMeta?._wp_attachment_image_alt || title,
        author_name: usersById.get(Number(p.post_author)) || "OH! Design Studio",
        categories: categoriesByPost.get(wpId) ?? [],
        tags: tagsByPost.get(wpId) ?? [],
        meta_title: metaTitle,
        meta_description: meta.rank_math_description || excerpt.slice(0, 160),
        focus_keyword: meta.rank_math_focus_keyword || "",
        canonical_url: meta.rank_math_canonical_url || "",
        og_image: featuredImage,
        status: p.post_status === "publish" ? "publish" : "draft",
        published_at:
          p.post_date_gmt && p.post_date_gmt !== "0000-00-00 00:00:00"
            ? String(p.post_date_gmt)
            : String(p.post_date ?? new Date().toISOString()),
      };
    });

  const unmappedFeatured = blogPosts
    .filter((b) => b.featured_image && !b.featured_image.includes(".supabase.co/"))
    .map((b) => ({ slug: b.slug, featured_image: b.featured_image }));

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          sqlPath,
          totalWpPostsParsed: blogPosts.length,
          publishedCount: blogPosts.filter((b) => b.status === "publish").length,
          draftCount: blogPosts.filter((b) => b.status === "draft").length,
          withFeaturedImage: blogPosts.filter((b) => b.featured_image !== "").length,
          supabaseFeaturedImages: blogPosts.filter((b) =>
            b.featured_image.includes(".supabase.co/")
          ).length,
          unmappedFeaturedCount: unmappedFeatured.length,
          unmappedFeaturedSample: unmappedFeatured.slice(0, 10),
          sampleSlugs: blogPosts.slice(0, 5).map((b) => ({
            slug: b.slug,
            title: b.title,
            categories: b.categories,
            featured_image: b.featured_image,
          })),
        },
        null,
        2
      )
    );
    return;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!supabaseUrl.startsWith("http") || !serviceKey || serviceKey.includes("placeholder")) {
    console.error("Missing real Supabase credentials in environment.");
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const BATCH_SIZE = 50;
  for (let i = 0; i < blogPosts.length; i += BATCH_SIZE) {
    const batch = blogPosts.slice(i, i + BATCH_SIZE);
    const { error } = await supabase
      .from("blog_posts")
      .upsert(batch, { onConflict: "legacy_wp_id" });

    if (error) {
      console.error(`Failed to upsert blog_posts batch ${i / BATCH_SIZE + 1}:`, error.message);
      process.exit(1);
    }
  }

  console.log(
    `Migrated ${blogPosts.length} WordPress blog posts to Supabase (${blogPosts.filter((b) => b.featured_image.includes(".supabase.co/")).length} with Supabase featured images, ${unmappedFeatured.length} unmapped).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
