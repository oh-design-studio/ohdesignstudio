import sharp from "sharp";
import { existsSync } from "node:fs";
import { readdir, readFile, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";

const OLD_ROOT = path.resolve(process.cwd(), "../public_html/public_html");
const OUTPUT_ROOT = path.resolve(process.cwd(), "public/images");
const MAX_WIDTH = 2000;
const QUALITY = 80;

const RASTER_EXTS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".tiff",
  ".tif",
  ".gif",
  ".heic",
]);
const PASSTHROUGH_EXTS = new Set([".svg", ".ico"]);

// Map old PHP/CSS files to clean page-wise output folders
const PAGE_FILE_TO_FOLDER = [
  ["header.php", "shared"],
  ["footer.php", "shared"],
  ["index.php", "homepage"],
  ["css/Style.css", "homepage"],
  ["about_us.php", "about-us"],
  ["services.php", "services"],
  ["portfolio.php", "portfolio"],
  ["portfolio_details.php", "portfolio"],
  ["contact.php", "contact"],
  ["career.php", "career"],
  ["news.php", "news"],
  ["blogs.php", "blogs"],
  ["coffee_table_books.php", "coffee-table-books"],
  ["brand-identity-design.php", "services/brand-identity"],
  ["brand-logo-design.php", "services/brand-logo"],
  ["brochure-design.php", "services/brochure-design"],
  ["coffee-table-book-designers.php", "services/coffee-table-book"],
  ["environmental-graphics-space-branding.php", "services/environmental-graphics"],
  ["graphic-design-company-india.php", "services/graphic-design"],
  ["packaging-design-company-india.php", "services/packaging-design"],
  ["seo-services-mumbai.php", "services/seo-services"],
  ["social-media-marketing-agency.php", "services/social-media"],
];

const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[!@#$%^&*()+=[\]{};:'",<>?]+/g, "")
    .replace(/\s+/g, "-");

async function walkDir(dir) {
  if (!existsSync(dir)) return [];
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkDir(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function extractImageRefs(content) {
  const refs = new Set();
  // Match paths ending with image extensions inside quotes, CSS url(...), or PHP strings
  const regex =
    /(?:https?:\/\/(?:www\.)?ohdesignstudio\.com\/)?([a-zA-Z0-9_./\s!%-]+\.(?:jpg|jpeg|png|webp|gif|svg|avif|ico))/gi;
  let m;
  while ((m = regex.exec(content)) !== null) {
    let rel = m[1].trim().replace(/^\.\.\//, "").replace(/^\/+/, "");
    if (rel) refs.add(rel);
  }
  return [...refs];
}

async function convertOrCopy(srcPath, destFolder, usedOutputs) {
  const ext = path.extname(srcPath).toLowerCase();
  if (!RASTER_EXTS.has(ext) && !PASSTHROUGH_EXTS.has(ext)) {
    return "skipped";
  }

  const outDir = path.join(OUTPUT_ROOT, destFolder);
  await mkdir(outDir, { recursive: true });

  const base = slugify(path.basename(srcPath, path.extname(srcPath))) || "image";
  const targetExt = PASSTHROUGH_EXTS.has(ext) ? ext : ".webp";

  let outPath = path.join(outDir, `${base}${targetExt}`);
  let counter = 2;
  while (usedOutputs.has(outPath.toLowerCase())) {
    outPath = path.join(outDir, `${base}-${counter}${targetExt}`);
    counter++;
  }
  usedOutputs.add(outPath.toLowerCase());

  if (existsSync(outPath)) {
    return "alreadyExists";
  }

  if (PASSTHROUGH_EXTS.has(ext)) {
    await copyFile(srcPath, outPath);
    return "copied";
  }

  await sharp(srcPath)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outPath);

  return "converted";
}

async function main() {
  if (!existsSync(OLD_ROOT)) {
    console.error(`Old project folder not found at: ${OLD_ROOT}`);
    process.exit(1);
  }

  await mkdir(OUTPUT_ROOT, { recursive: true });

  const handledSources = new Set();
  const usedOutputs = new Set();
  const stats = {
    converted: 0,
    copied: 0,
    alreadyExists: 0,
    skipped: 0,
    failed: 0,
  };

  // 1. Extract & convert images referenced by each PHP page / Style.css into page-wise folders
  for (const [relPage, targetFolder] of PAGE_FILE_TO_FOLDER) {
    const pagePath = path.join(OLD_ROOT, relPage);
    if (!existsSync(pagePath)) continue;

    const text = await readFile(pagePath, "utf8");
    const refs = extractImageRefs(text);

    // Also handle PHP base path prefixes like $bi_img = '.../img/brand-identity/' + 'file.jpg'
    const baseVarMatch = text.match(
      /ohdesignstudio\.com\/(img\/[a-zA-Z0-9_/-]+\/)/
    );
    if (baseVarMatch) {
      const folderDir = path.join(OLD_ROOT, baseVarMatch[1]);
      for (const f of await walkDir(folderDir)) {
        const relF = path.relative(OLD_ROOT, f).split(path.sep).join("/");
        refs.push(relF);
      }
    }

    for (const relRef of refs) {
      // Try direct path relative to OLD_ROOT, or relative to css/ when coming from Style.css
      const candidates = [
        path.join(OLD_ROOT, relRef),
        path.join(OLD_ROOT, "img", path.basename(relRef)),
      ];
      const srcPath = candidates.find((p) => existsSync(p));
      if (!srcPath) continue;

      const normSrc = path.normalize(srcPath).toLowerCase();
      if (handledSources.has(normSrc)) continue;
      handledSources.add(normSrc);

      try {
        const res = await convertOrCopy(srcPath, targetFolder, usedOutputs);
        stats[res]++;
        console.log(`✓ [${targetFolder}] ${path.relative(OLD_ROOT, srcPath)}`);
      } catch (err) {
        stats.failed++;
        console.error(`✗ [${targetFolder}] ${srcPath}: ${err.message}`);
      }
    }
  }

  // 2. Convert remaining folders cleanly (CMS uploads, blog uploads, unreferenced legacy files)
  const extraBuckets = [
    { src: path.join(OLD_ROOT, "adminoh", "uploads"), dest: "portfolio-cms" },
    { src: path.join(OLD_ROOT, "blog", "wp-content", "uploads"), dest: "blog-media", splitWpThumbs: true },
    { src: path.join(OLD_ROOT, "img"), dest: "_unreferenced-img" },
    { src: path.join(OLD_ROOT, "resource", "img"), dest: "_unreferenced-resource" },
    { src: path.join(OLD_ROOT, "portfolios"), dest: "_unreferenced-portfolios" },
  ];

  const wpThumbRegex = /-\d+x\d+\.(?:jpg|jpeg|png|webp|gif)$/i;

  for (const bucket of extraBuckets) {
    const files = await walkDir(bucket.src);
    console.log(`\nProcessing [${bucket.dest}] (${files.length} files)...`);
    let processedInBucket = 0;

    for (const srcPath of files) {
      processedInBucket++;
      if (processedInBucket % 100 === 0) {
        console.log(`... [${bucket.dest}] ${processedInBucket}/${files.length}`);
      }
      const normSrc = path.normalize(srcPath).toLowerCase();
      if (handledSources.has(normSrc)) continue;
      handledSources.add(normSrc);

      const relSubDir = path.relative(bucket.src, path.dirname(srcPath));
      const cleanSub = relSubDir
        ? relSubDir.split(path.sep).map(slugify).join("/")
        : "";

      let destFolder = bucket.dest;
      if (bucket.splitWpThumbs && wpThumbRegex.test(path.basename(srcPath))) {
        destFolder = `${bucket.dest}/_wp-thumbnails`;
      } else if (cleanSub) {
        destFolder = `${bucket.dest}/${cleanSub}`;
      }

      try {
        const res = await convertOrCopy(srcPath, destFolder, usedOutputs);
        stats[res]++;
      } catch (err) {
        stats.failed++;
        console.error(`✗ [${destFolder}] ${srcPath}: ${err.message}`);
      }
    }
  }

  console.log("\n=== Organization + WebP Summary ===");
  console.log(`Output Folder: ${OUTPUT_ROOT}`);
  console.log(stats);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
