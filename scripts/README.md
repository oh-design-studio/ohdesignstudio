# Phase 1 Data & Media Migration Scripts

## 1. Prerequisites
1. Export your live portfolio MySQL database (`u605454115_db_MT4PkLXh.sql`) from Hostinger phpMyAdmin into `../u605454115_db_MT4PkLXh.sql` (next to `../u605454115_2RTX2.sql`, which is already exported).
2. Create your **Supabase** project and **Resend** account, then copy `.env.example` to `.env.local` and fill in real keys.
3. Run `supabase/migrations/001_initial_schema.sql` and `supabase/migrations/002_storage_buckets.sql` in the Supabase SQL Editor.

## 2. Dry Run (Safe Preview — No Live Keys Required)
```bash
npx tsx scripts/upload-media-to-supabase.ts --dry-run
npx tsx scripts/migrate-wp-blogs-to-supabase.ts --dry-run
npx tsx scripts/audit-html-classes.ts
```

## 3. Live Migration (Once Keys Are Added to `.env.local`)
```bash
# 1. Upload portfolio & blog images to Supabase Storage and generate scripts/output/url-map.json
npx tsx --env-file=.env.local scripts/upload-media-to-supabase.ts

# 2. Migrate portfolio pages, HTML content, sections, meta overrides, and JSON-LD schemas
npx tsx --env-file=.env.local scripts/migrate-portfolio-to-supabase.ts

# 3. Migrate WordPress blog posts, categories, tags, featured images, and Rank Math SEO fields
npx tsx --env-file=.env.local scripts/migrate-wp-blogs-to-supabase.ts
```
