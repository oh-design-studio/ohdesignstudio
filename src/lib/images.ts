const SUPABASE_URL = (
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://nvyfpgwbqndsrrqkeona.supabase.co"
).replace(/\/+$/, "");

/**
 * Builds a public Supabase Storage URL from a bucket name and relative object path.
 */
export function supabaseImage(bucket: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.replace(/^\/+/, "");
  return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${cleanPath}`;
}

export const blogImage = (path: string) => supabaseImage("blog-media", path);
export const portfolioImage = (path: string) =>
  supabaseImage("portfolio-media", path);
