import fs from "node:fs";
import path from "node:path";

export function loadUrlMap(): Record<string, string> {
  const p = path.resolve(process.cwd(), "scripts", "output", "url-map.json");
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, "utf8")) as Record<string, string>;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function slugifySegment(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[!@#$%^&*()+=[\]{};:'",<>?]+/g, "")
    .replace(/\s+/g, "-");
}

function stripLeadingSlashes(s: string): string {
  return s.replace(/^\/+/, "");
}

const BLOG_UPLOAD_MARKER = /blog\/wp-content\/uploads\//i;
const PORTFOLIO_UPLOAD_MARKER = /(?:^|\/)(?:adminoh\/)?uploads\//i;

const BLOG_URL_REGEX =
  /(?:https?:\/\/(?:www\.)?(?:ohdesignstudio\.(?:com|in)|innovins\.co\.in\/demo\/ohdesignstudio)\/+)?\/?blog\/wp-content\/uploads\/([^\s"'<>),\\]+)/gi;

const PORTFOLIO_URL_REGEX =
  /(?:https?:\/\/(?:(?:www\.)?ohdesignstudio\.(?:com|in)|adminoh\.ohdesignstudio\.com|adminoh\.phylixtoys\.com)\/+|(?:^|(?<=["'(\s,]))\/?)(?:adminoh\/)?uploads\/([^\s"'<>),\\]+)/gi;

const DOUBLE_PREFIX_REGEX =
  /https?:\/\/(?:www\.)?(?:ohdesignstudio\.(?:com|in)|innovins\.co\.in\/demo\/ohdesignstudio)(?=https?:\/\/)/gi;

export interface UrlRewriter {
  rewrite(input: string): string;
  resolveBlogPath(relPath: string): string | undefined;
}

/**
 * Builds fast, host-agnostic asset rewriters for WordPress and portfolio migrations.
 * Handles .com, .in, innovins staging URLs, and relative upload paths in a single pass.
 */
export function createUrlRewriter(urlMap: Record<string, string>): UrlRewriter {
  const exactMap = new Map<string, string>();
  const blogRelMap = new Map<string, string>();
  const portfolioRelMap = new Map<string, string>();

  for (const [oldUrl, newUrl] of Object.entries(urlMap)) {
    const lowerOld = oldUrl.toLowerCase();
    if (!exactMap.has(lowerOld)) {
      exactMap.set(lowerOld, newUrl);
    }

    const blogMatch = lowerOld.match(BLOG_UPLOAD_MARKER);
    if (blogMatch && blogMatch.index !== undefined) {
      const rel = stripLeadingSlashes(
        lowerOld.slice(blogMatch.index + blogMatch[0].length)
      );
      if (rel) {
        if (!blogRelMap.has(rel)) blogRelMap.set(rel, newUrl);
        const decoded = safeDecode(rel);
        if (!blogRelMap.has(decoded)) blogRelMap.set(decoded, newUrl);
      }
      continue;
    }

    const portMatch = lowerOld.match(PORTFOLIO_UPLOAD_MARKER);
    if (portMatch && portMatch.index !== undefined) {
      const rel = stripLeadingSlashes(
        lowerOld.slice(portMatch.index + portMatch[0].length)
      );
      if (rel) {
        if (!portfolioRelMap.has(rel)) portfolioRelMap.set(rel, newUrl);
        const decoded = safeDecode(rel);
        if (!portfolioRelMap.has(decoded)) portfolioRelMap.set(decoded, newUrl);
      }
    }
  }

  function lookupFromMap(map: Map<string, string>, rawRel: string, isBlog: boolean): string | undefined {
    const cleanRel = stripLeadingSlashes(rawRel.split(/[?#]/)[0]);
    if (!cleanRel) return undefined;

    const candidates = [cleanRel.toLowerCase(), safeDecode(cleanRel).toLowerCase()];
    for (const cand of candidates) {
      const hit = map.get(cand);
      if (hit) return hit;

      const parsed = path.posix.parse(cand);
      const dir = parsed.dir === "." ? "" : parsed.dir;
      const slugDir = dir ? dir.split("/").map(slugifySegment).join("/") : "";
      const slugBase = slugifySegment(parsed.name);

      const webpVariants = [
        dir ? `${dir}/${parsed.name}.webp` : `${parsed.name}.webp`,
        slugDir ? `${slugDir}/${slugBase}.webp` : `${slugBase}.webp`,
      ];
      for (const v of webpVariants) {
        const vHit = map.get(v);
        if (vHit) return vHit;
      }

      if (isBlog) {
        const uncropped = slugBase.replace(/-\d+x\d+$/, "");
        const thumbAndFallback = [
          `_wp-thumbnails/${slugBase}.webp`,
          `_wp-thumbnails/${parsed.name}.webp`,
          slugDir ? `${slugDir}/${uncropped}.webp` : `${uncropped}.webp`,
        ];
        for (const v of thumbAndFallback) {
          const vHit = map.get(v);
          if (vHit) return vHit;
        }
      }
    }

    return undefined;
  }

  function resolveBlogPath(relPath: string): string | undefined {
    return lookupFromMap(blogRelMap, relPath, true);
  }

  function rewrite(input: string): string {
    if (!input) return input;

    let out = input.replace(DOUBLE_PREFIX_REGEX, "");

    out = out.replace(BLOG_URL_REGEX, (fullMatch, relPath: string) => {
      return (
        lookupFromMap(blogRelMap, relPath, true) ??
        exactMap.get(fullMatch.toLowerCase()) ??
        fullMatch
      );
    });

    out = out.replace(PORTFOLIO_URL_REGEX, (fullMatch, relPath: string) => {
      return (
        lookupFromMap(portfolioRelMap, relPath, false) ??
        exactMap.get(fullMatch.toLowerCase()) ??
        fullMatch
      );
    });

    return out;
  }

  return { rewrite, resolveBlogPath };
}
