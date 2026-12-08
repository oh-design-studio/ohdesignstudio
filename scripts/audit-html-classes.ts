import fs from "node:fs";
import path from "node:path";
import { parseSqlDumpTables } from "./lib/sql-dump-parser";

function extractClassesFromHtml(html: string, bucket: Set<string>) {
  const attrRegex = /class\s*=\s*["']([^"']+)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = attrRegex.exec(html)) !== null) {
    for (const token of m[1].split(/\s+/)) {
      const cleaned = token.trim();
      if (cleaned) bucket.add(cleaned);
    }
  }
}

async function main() {
  const classes = new Set<string>();

  const wpSql = path.resolve(process.cwd(), "../u605454115_2RTX2.sql");
  if (fs.existsSync(wpSql)) {
    const wp = await parseSqlDumpTables(wpSql, ["wp_posts"]);
    for (const row of wp.wp_posts) {
      if (row.post_type === "post" && row.post_content) {
        extractClassesFromHtml(String(row.post_content), classes);
      }
    }
  }

  const mainSql = path.resolve(process.cwd(), "../u605454115_db_MT4PkLXh.sql");
  if (fs.existsSync(mainSql)) {
    const main = await parseSqlDumpTables(mainSql, ["page_contents"]);
    for (const row of main.page_contents) {
      if (row.html_content) {
        extractClassesFromHtml(String(row.html_content), classes);
      }
    }
  }

  const outDir = path.resolve(process.cwd(), "scripts", "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "db-tailwind-classes.txt");
  const sorted = Array.from(classes).sort();
  fs.writeFileSync(outFile, sorted.join("\n"), "utf8");

  console.log(`Extracted ${sorted.length} unique classes -> ${outFile}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
