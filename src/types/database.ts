export type SectionLayout = "full_image" | "left_image" | "right_image";
export type BlogPostStatus = "draft" | "publish";
export type AdminRole = "admin" | "editor";

export interface PageRow {
  id: number;
  legacy_id: number | null;
  title: string;
  slug: string;
  subtitle: string;
  section_image: string;
  details_banner: string;
  work_type: string;
  company_name: string;
  brand_description: string;
  meta_title: string;
  meta_description: string;
  schema_json: Record<string, unknown> | null;
  priority: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface PageContentRow {
  id: number;
  page_id: number;
  html_content: string;
  updated_at: string;
}

export interface PageSectionRow {
  id: number;
  page_id: number;
  layout: SectionLayout;
  image: string | null;
  content: string | null;
  section_order: number;
  created_at: string;
}

export interface BlogPostRow {
  id: number;
  legacy_wp_id: number | null;
  title: string;
  slug: string;
  excerpt: string;
  content_html: string;
  featured_image: string;
  featured_image_alt: string;
  author_name: string;
  categories: string[];
  tags: string[];
  meta_title: string;
  meta_description: string;
  focus_keyword: string;
  canonical_url: string;
  og_image: string;
  status: BlogPostStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactSubmissionRow {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  source_page: string;
  email_sent: boolean;
  resend_message_id: string | null;
  created_at: string;
}

export interface AdminUserRow {
  id: string;
  email: string;
  username: string;
  role: AdminRole;
  created_at: string;
}

/** Matches legacy `get-projects.php` JSON payload shape */
export interface PortfolioCardItem {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  image: string;
}
