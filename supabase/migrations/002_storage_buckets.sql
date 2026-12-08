-- OH! Design Studio — Supabase Storage Buckets & Policies
-- Replaces local disk uploads in `adminoh/uploads/` (768 MB) and `blog/wp-content/uploads/` (356 MB)

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'portfolio-media',
    'portfolio-media',
    TRUE,
    20971520, -- 20 MB per file
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif']
  ),
  (
    'blog-media',
    'blog-media',
    TRUE,
    20971520, -- 20 MB per file
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'image/avif']
  )
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public read access for media assets
CREATE POLICY "Public read portfolio-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Public read blog-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'blog-media');

-- Authenticated admin upload / update / delete
CREATE POLICY "Admins upload portfolio-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins update portfolio-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins delete portfolio-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins upload blog-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'blog-media' AND public.is_admin());

CREATE POLICY "Admins update blog-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'blog-media' AND public.is_admin());

CREATE POLICY "Admins delete blog-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'blog-media' AND public.is_admin());
