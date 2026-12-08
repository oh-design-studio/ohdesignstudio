import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { parseSqlDumpTables, type SqlRow } from "./lib/sql-dump-parser";

function getFlagValue(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  return idx !== -1 ? process.argv[idx + 1] : undefined;
}

function loadUrlMap(): Record<string, string> {
  const p = path.resolve(process.cwd(), "scripts", "output", "url-map.json");
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, "utf8")) as Record<string, string>;
}

function rewriteAssetUrls(input: string, urlMap: Record<string, string>): string {
  if (!input) return input;
  let out = input;
  // Direct key replacement for exact URLs and embedded HTML src attributes
  for (const [oldUrl, newUrl] of Object.entries(urlMap)) {
    if (out.includes(oldUrl)) {
      out = out.split(oldUrl).join(newUrl);
    }
  }
  return out;
}

function extractMetaOverrides(phpPath: string): Record<string, { title: string; description: string }> {
  if (!fs.existsSync(phpPath)) return {};
  const src = fs.readFileSync(phpPath, "utf8");
  const out: Record<string, { title: string; description: string }> = {};
  const entryRegex =
    /'([a-z0-9-]+)'\s*=>\s*\[\s*'title'\s*=>\s*'((?:\\'|[^'])*)'\s*,\s*'description'\s*=>\s*'((?:\\'|[^'])*)'\s*,?\s*\]/gi;
  let m: RegExpExecArray | null;
  while ((m = entryRegex.exec(src)) !== null) {
    out[m[1]] = {
      title: m[2].replace(/\\'/g, "'"),
      description: m[3].replace(/\\'/g, "'"),
    };
  }
  return out;
}

function extractPortfolioSchemas(phpPath: string): Record<string, Record<string, unknown>> {
  if (!fs.existsSync(phpPath)) return {};
  const src = fs.readFileSync(phpPath, "utf8");
  const out: Record<string, Record<string, unknown>> = {};
  const blockRegex =
    /'([a-z0-9-]+)'\s*=>\s*json_decode\(<<<'JSON'\s*([\s\S]*?)\s*JSON\s*,\s*true\)/g;
  let m: RegExpExecArray | null;
  while ((m = blockRegex.exec(src)) !== null) {
    try {
      out[m[1]] = JSON.parse(m[2]) as Record<string, unknown>;
    } catch {
      console.warn(`Warning: Could not parse JSON-LD schema for slug "${m[1]}"`);
    }
  }
  return out;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const sqlArg = getFlagValue("--sql");
  const sqlPath = sqlArg
    ? path.resolve(process.cwd(), sqlArg)
    : path.resolve(process.cwd(), "../u605454115_db_MT4PkLXh.sql");

  if (!fs.existsSync(sqlPath)) {
    console.error(
      `Portfolio SQL dump not found at: ${sqlPath}\n` +
        `Export u605454115_db_MT4PkLXh.sql from Hostinger phpMyAdmin and pass --sql <path>.`
    );
    process.exit(1);
  }

  const legacyRoot = path.resolve(process.cwd(), "../public_html/public_html");
  const metaOverrides = extractMetaOverrides(
    path.join(legacyRoot, "portfolio_details.php")
  );
  const schemas = extractPortfolioSchemas(
    path.join(legacyRoot, "portfolio_schema.php")
  );
  const urlMap = loadUrlMap();

  const tables = await parseSqlDumpTables(sqlPath, [
    "pages",
    "page_contents",
    "page_sections",
  ]);

  const contentByPageId = new Map<number, string>();
  for (const row of tables.page_contents) {
    const pid = Number(row.page_id);
    if (pid) {
      contentByPageId.set(
        pid,
        rewriteAssetUrls(String(row.html_content ?? ""), urlMap)
      );
    }
  }

  const sectionsByPageId = new Map<number, SqlRow[]>();
  for (const sec of tables.page_sections) {
    const pid = Number(sec.page_id);
    if (!sectionsByPageId.has(pid)) sectionsByPageId.set(pid, []);
    sectionsByPageId.get(pid)!.push(sec);
  }

  const transformedPages = tables.pages.map((p) => {
    const slug = String(p.slug ?? "").trim() || `page-${p.id}`;
    const override = metaOverrides[slug];
    return {
      legacy_id: Number(p.id),
      title: String(p.title ?? ""),
      slug,
      subtitle: String(p.subtitle ?? ""),
      section_image: rewriteAssetUrls(String(p.section_image ?? ""), urlMap),
      details_banner: rewriteAssetUrls(String(p.details_banner ?? ""), urlMap),
      work_type: String(p.work_type ?? ""),
      company_name: String(p.company_name ?? ""),
      brand_description: String(p.brand_description ?? ""),
      meta_title: override?.title || String(p.meta_title ?? ""),
      meta_description: override?.description || String(p.meta_description ?? ""),
      schema_json: schemas[slug] ?? null,
      priority: Number(p.priority ?? 0),
      is_published: true,
      created_at: p.created_at ? String(p.created_at) : new Date().toISOString(),
    };
  });

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          sqlPath,
          pagesCount: transformedPages.length,
          pageContentsCount: contentByPageId.size,
          pageSectionsCount: tables.page_sections.length,
          metaOverridesMatched: transformedPages.filter((p) => metaOverrides[p.slug]).length,
          schemasMatched: transformedPages.filter((p) => p.schema_json !== null).length,
          samplePage: transformedPages[0] ?? null,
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

  for (const page of transformedPages) {
    const { data: upserted, error } = await supabase
      .from("pages")
      .upsert(page, { onConflict: "legacy_id" })
      .select("id, legacy_id")
      .single();

    if (error || !upserted) {
      console.error(`Failed page ${page.slug}:`, error?.message);
      continue;
    }

    const html = contentByPageId.get(page.legacy_id);
    if (html !== undefined) {
      const { error: contentErr } = await supabase
        .from("page_contents")
        .upsert({ page_id: upserted.id, html_content: html }, { onConflict: "page_id" });
      if (contentErr) {
        console.error(`Failed page_contents for ${page.slug}:`, contentErr.message);
      }
    }

    const sections = sectionsByPageId.get(page.legacy_id) ?? [];
    if (sections.length > 0) {
      await supabase.from("page_sections").delete().eq("page_id", upserted.id);
      const { error: secErr } = await supabase.from("page_sections").insert(
        sections.map((s, idx) => ({
          page_id: upserted.id,
          layout: String(s.layout ?? "full_image"),
          image: s.image ? rewriteAssetUrls(String(s.image), urlMap) : null,
          content: s.content ? String(s.content) : null,
          section_order: Number(s.section_order ?? idx + 1),
        }))
      );
      if (secErr) {
        console.error(`Failed page_sections for ${page.slug}:`, secErr.message);
      }
    }
  }

  console.log(`Migrated ${transformedPages.length} portfolio pages to Supabase.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
