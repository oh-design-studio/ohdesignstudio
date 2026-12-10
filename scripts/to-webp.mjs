import sharp from "sharp";
import { readdir, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";

const INPUT = "images-raw";          // put original images (and subfolders) here
const OUTPUT = "public/images";      // webp files go here
const MAX_WIDTH = 2000;              // resize anything wider than this
const QUALITY = 80;

const rasterExts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tiff", ".tif", ".gif", ".heic"]);

const slugifySegment = (s) =>
  s.toLowerCase().trim().replace(/\s+/g, "-");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

await mkdir(INPUT, { recursive: true });
await mkdir(OUTPUT, { recursive: true });

const allFiles = await walk(INPUT);
let converted = 0;
let copiedSvg = 0;
let skipped = 0;
let failed = 0;

for (const inputPath of allFiles) {
  const relDir = path.relative(INPUT, path.dirname(inputPath));
  const cleanRelDir = relDir
    ? relDir.split(path.sep).map(slugifySegment).join(path.sep)
    : "";
  const outDir = cleanRelDir ? path.join(OUTPUT, cleanRelDir) : OUTPUT;

  const ext = path.extname(inputPath).toLowerCase();
  const baseName = slugifySegment(path.basename(inputPath, path.extname(inputPath)));

  try {
    if (ext === ".svg") {
      await mkdir(outDir, { recursive: true });
      const outSvg = path.join(outDir, `${baseName}.svg`);
      await copyFile(inputPath, outSvg);
      copiedSvg++;
      console.log(`✓ ${path.relative(INPUT, inputPath)} → ${outSvg}`);
      continue;
    }

    if (!rasterExts.has(ext)) {
      skipped++;
      continue;
    }

    await mkdir(outDir, { recursive: true });
    const outWebp = path.join(outDir, `${baseName}.webp`);

    await sharp(inputPath)
      .rotate() // fixes phone photo orientation
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(outWebp);

    converted++;
    console.log(`✓ ${path.relative(INPUT, inputPath)} → ${outWebp}`);
  } catch (err) {
    failed++;
    console.error(`✗ Failed ${path.relative(INPUT, inputPath)}:`, err.message);
  }
}

console.log(
  `\nDone: ${converted} converted to WebP, ${copiedSvg} SVGs copied, ${skipped} skipped, ${failed} failed (out of ${allFiles.length} files).`
);
