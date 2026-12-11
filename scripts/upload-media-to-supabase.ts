import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
};

const RASTER_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"];
const CONCURRENCY = 10;

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[!@#$%^&*()+=[\]{};:'",<>?]+/g, "")
    .replace(/\s+/g, "-");

const sanitizeStorageKey = (relPosix: string) =>
  relPosix
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/[^a-zA-Z0-9._/-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/\/-/g, "/")
    .replace(/-\./g, ".");

interface UploadTarget {
  bucket: "portfolio-media" | "blog-media";
  localDir: string;
  legacySourceDir: string;
  legacyPrefixes: string[];
  isBlog?: boolean;
}

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

async function runPool<T>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<void>
) {
  let index = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const current = items[index++];
      await worker(current);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const onlySanitized = process.argv.includes("--only-sanitized");
  const publicImagesRoot = path.resolve(process.cwd(), "public/images");
  const legacyRoot = path.resolve(process.cwd(), "../public_html/public_html");

  // ONLY upload these two folders to Supabase Storage:
  // 1. public/images/portfolio-cms -> bucket "portfolio-media"
  // 2. public/images/blog-media    -> bucket "blog-media"
  const targets: UploadTarget[] = [
    {
      bucket: "portfolio-media",
      localDir: path.join(publicImagesRoot, "portfolio-cms"),
      legacySourceDir: path.join(legacyRoot, "adminoh", "uploads"),
      legacyPrefixes: [
        "https://www.ohdesignstudio.com/adminoh/uploads/",
        "https://ohdesignstudio.com/adminoh/uploads/",
        "http://www.ohdesignstudio.com/adminoh/uploads/",
        "http://ohdesignstudio.com/adminoh/uploads/",
        "https://adminoh.ohdesignstudio.com/uploads/",
        "https://adminoh.ohdesignstudio.com//uploads/",
        "https://adminoh.phylixtoys.com/uploads/",
        "https://adminoh.phylixtoys.com//uploads/",
        "/adminoh/uploads/",
        "adminoh/uploads/",
        "uploads/",
      ],
    },
    {
      bucket: "blog-media",
      localDir: path.join(publicImagesRoot, "blog-media"),
      legacySourceDir: path.join(legacyRoot, "blog", "wp-content", "uploads"),
      isBlog: true,
      legacyPrefixes: [
        "https://www.ohdesignstudio.com/blog/wp-content/uploads/",
        "https://ohdesignstudio.com/blog/wp-content/uploads/",
        "http://www.ohdesignstudio.com/blog/wp-content/uploads/",
        "http://ohdesignstudio.com/blog/wp-content/uploads/",
        "https://www.ohdesignstudio.in/blog/wp-content/uploads/",
        "https://ohdesignstudio.in/blog/wp-content/uploads/",
        "http://www.ohdesignstudio.in/blog/wp-content/uploads/",
        "http://ohdesignstudio.in/blog/wp-content/uploads/",
        "https://innovins.co.in/demo/OhDesignStudio/blog/wp-content/uploads/",
        "http://innovins.co.in/demo/OhDesignStudio/blog/wp-content/uploads/",
        "/blog/wp-content/uploads/",
        "blog/wp-content/uploads/",
      ],
    },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  const isConfigured =
    supabaseUrl.startsWith("http") &&
    !supabaseUrl.includes("placeholder") &&
    serviceKey.length > 20 &&
    !serviceKey.includes("placeholder");

  if (!dryRun && !isConfigured) {
    console.error(
      "Missing real NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.\n" +
      "Run with --dry-run to preview files without uploading."
    );
    process.exit(1);
  }

  const supabase = isConfigured
    ? createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    : null;

  const placeholderBase =
    supabaseUrl && !supabaseUrl.includes("placeholder")
      ? supabaseUrl
      : "https://your-project-ref.supabase.co";

  const urlMap: Record<string, string> = {};
  let totalFiles = 0;
  let uploadedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;

  for (const target of targets) {
    if (!fs.existsSync(target.localDir)) {
      console.warn(`[${target.bucket}] Folder not found: ${target.localDir}`);
      continue;
    }

    const files = walkFiles(target.localDir);
    console.log(
      `[${target.bucket}] Found ${files.length} files in ${target.localDir}`
    );

    const uploadedRelSet = new Set<string>();
    const storageKeyByRel = new Map<string, string>();
    const thumbByBase = new Map<string, string>();
    const uploadQueue: {
      filePath: string;
      storageKey: string;
      contentType: string;
    }[] = [];

    for (const filePath of files) {
      totalFiles++;
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_BY_EXT[ext];
      const relPosix = path
        .relative(target.localDir, filePath)
        .split(path.sep)
        .join("/");

      if (!contentType) {
        skippedCount++;
        continue;
      }

      const storageKey = sanitizeStorageKey(relPosix);
      const relLower = relPosix.toLowerCase();
      uploadedRelSet.add(relLower);
      storageKeyByRel.set(relLower, storageKey);
      if (relPosix.startsWith("_wp-thumbnails/")) {
        thumbByBase.set(path.posix.basename(relPosix).toLowerCase(), relLower);
      }

      const publicUrl = `${placeholderBase}/storage/v1/object/public/${target.bucket}/${storageKey}`;

      // Map the WebP path directly + common original extension variants
      const dirPart = path.posix.dirname(relPosix);
      const baseName = path.posix.basename(relPosix, ext);
      const relPrefix = dirPart === "." ? baseName : `${dirPart}/${baseName}`;

      for (const prefix of target.legacyPrefixes) {
        urlMap[`${prefix}${relPosix}`] = publicUrl;
        if (ext === ".webp") {
          for (const origExt of RASTER_EXTS) {
            urlMap[`${prefix}${relPrefix}${origExt}`] = publicUrl;
          }
        }
      }

      if (!onlySanitized || storageKey !== relPosix) {
        uploadQueue.push({ filePath, storageKey, contentType });
      }
    }

    // Also map exact original legacy filenames (uppercase / spaces / WP thumbnails) to uploaded WebP paths
    if (fs.existsSync(target.legacySourceDir)) {
      const legacyFiles = walkFiles(target.legacySourceDir);
      for (const origFile of legacyFiles) {
        const origRel = path
          .relative(target.legacySourceDir, origFile)
          .split(path.sep)
          .join("/");
        const origExt = path.extname(origRel).toLowerCase();
        if (!MIME_BY_EXT[origExt]) continue;

        const targetExt = origExt === ".svg" || origExt === ".ico" ? origExt : ".webp";
        const origDir = path.posix.dirname(origRel);
        const cleanDir =
          origDir === "."
            ? ""
            : origDir
              .split("/")
              .map(slugify)
              .join("/");
        const cleanBase = slugify(path.posix.basename(origRel, path.extname(origRel))) || "image";
        const expectedWebp = cleanDir
          ? `${cleanDir}/${cleanBase}${targetExt}`
          : `${cleanBase}${targetExt}`;

        let matchedRel: string | undefined;
        if (uploadedRelSet.has(expectedWebp)) {
          matchedRel = expectedWebp;
        } else if (target.isBlog) {
          const thumbKey = `${cleanBase}${targetExt}`;
          if (thumbByBase.has(thumbKey)) {
            matchedRel = thumbByBase.get(thumbKey);
          } else {
            // Fallback to original uncropped image if _wp-thumbnails was deleted
            const uncroppedBase = cleanBase.replace(/-\d+x\d+$/, "");
            const fallbackRel = cleanDir
              ? `${cleanDir}/${uncroppedBase}${targetExt}`
              : `${uncroppedBase}${targetExt}`;
            if (uploadedRelSet.has(fallbackRel)) {
              matchedRel = fallbackRel;
            }
          }
        }

        if (matchedRel) {
          const finalStorageKey = storageKeyByRel.get(matchedRel) ?? matchedRel;
          const publicUrl = `${placeholderBase}/storage/v1/object/public/${target.bucket}/${finalStorageKey}`;
          const encodedOrig = encodeURI(origRel);
          for (const prefix of target.legacyPrefixes) {
            urlMap[`${prefix}${origRel}`] = publicUrl;
            if (encodedOrig !== origRel) {
              urlMap[`${prefix}${encodedOrig}`] = publicUrl;
            }
          }
        }
      }
    }

    if (!dryRun && supabase && uploadQueue.length > 0) {
      let bucketDone = 0;
      await runPool(uploadQueue, CONCURRENCY, async ({ filePath, storageKey, contentType }) => {
        const fileBuffer = fs.readFileSync(filePath);
        const { error } = await supabase.storage
          .from(target.bucket)
          .upload(storageKey, fileBuffer, {
            contentType,
            upsert: true,
          });

        if (error) {
          failedCount++;
          console.error(`Failed upload ${target.bucket}/${storageKey}:`, error.message);
        } else {
          uploadedCount++;
        }

        bucketDone++;
        if (bucketDone % 100 === 0 || bucketDone === uploadQueue.length) {
          console.log(`[${target.bucket}] Progress: ${bucketDone}/${uploadQueue.length}`);
        }
      });
    }
  }

  const outDir = path.resolve(process.cwd(), "scripts", "output");
  fs.mkdirSync(outDir, { recursive: true });
  const mapPath = path.join(outDir, "url-map.json");
  fs.writeFileSync(mapPath, JSON.stringify(urlMap, null, 2), "utf8");

  console.log(
    JSON.stringify(
      {
        dryRun,
        totalFiles,
        uploadedCount,
        skippedCount,
        failedCount,
        urlMappingsGenerated: Object.keys(urlMap).length,
        urlMapPath: mapPath,
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
