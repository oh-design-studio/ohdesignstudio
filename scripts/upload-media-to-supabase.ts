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
};

interface UploadTarget {
  bucket: "portfolio-media" | "blog-media";
  localDir: string;
  legacyPrefixes: string[];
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

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const legacyRoot = path.resolve(
    process.cwd(),
    "../public_html/public_html"
  );

  const targets: UploadTarget[] = [
    {
      bucket: "portfolio-media",
      localDir: path.join(legacyRoot, "adminoh", "uploads"),
      legacyPrefixes: [
        "https://www.ohdesignstudio.com/adminoh/uploads/",
        "https://ohdesignstudio.com/adminoh/uploads/",
        "/adminoh/uploads/",
        "adminoh/uploads/",
        "uploads/",
      ],
    },
    {
      bucket: "blog-media",
      localDir: path.join(legacyRoot, "blog", "wp-content", "uploads"),
      legacyPrefixes: [
        "https://www.ohdesignstudio.com/blog/wp-content/uploads/",
        "https://ohdesignstudio.com/blog/wp-content/uploads/",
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

  const urlMap: Record<string, string> = {};
  let totalFiles = 0;
  let uploadedCount = 0;
  let skippedCount = 0;

  for (const target of targets) {
    const files = walkFiles(target.localDir);
    console.log(
      `[${target.bucket}] Found ${files.length} files in ${target.localDir}`
    );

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

      const placeholderBase =
        supabaseUrl && !supabaseUrl.includes("placeholder")
          ? supabaseUrl
          : "https://your-project-ref.supabase.co";
      const publicUrl = `${placeholderBase}/storage/v1/object/public/${target.bucket}/${relPosix}`;

      for (const prefix of target.legacyPrefixes) {
        urlMap[`${prefix}${relPosix}`] = publicUrl;
      }

      if (dryRun || !supabase) continue;

      const fileBuffer = fs.readFileSync(filePath);
      const { error } = await supabase.storage
        .from(target.bucket)
        .upload(relPosix, fileBuffer, {
          contentType,
          upsert: true,
        });

      if (error) {
        console.error(`Failed upload ${target.bucket}/${relPosix}:`, error.message);
      } else {
        uploadedCount++;
        if (uploadedCount % 100 === 0) {
          console.log(`Uploaded ${uploadedCount} files...`);
        }
      }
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
