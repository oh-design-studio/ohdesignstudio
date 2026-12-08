# OH! Design Studio — Full-Stack Migration Blueprint
**From:** Vanilla PHP 8.x + Apache + MySQL/MariaDB + WordPress (`/blog`) + Custom CMS (`adminoh/`)  
**To:** Next.js (App Router) + Tailwind CSS + shadcn/ui + GSAP + Lenis + Node.js API + Managed DB + Vercel  
**Core Priority:** **100% Visual & UI Parity** (zero unintended design changes to the public website).

---

## 1. Executive Summary

Your current site is a hybrid architecture built over multiple iterations:
- **Public website:** Server-rendered procedural PHP pages (`index.php`, `portfolio.php`, `portfolio_details.php`, `about_us.php`, `services.php`, `contact.php`, `blogs.php`, plus 9 SEO service landing pages and reusable `components/`).
- **Styling & motion:** Two Tailwind CDNs loaded simultaneously (`@tailwindcss/browser@4` and `cdn.tailwindcss.com`), Flowbite `1.4.1`, Alpine.js (on select pages), GSAP `3.12.2` + `ScrollTrigger`, AOS `2.3.4`, and custom CSS (`css/Style.css`, `css/fonts.css`) with local `Lay Grotesk` / `Lay Grotesk Trial` `.otf` fonts.
- **Custom Admin CMS (`adminoh/`):** Bootstrap 5.3.2 + TinyMCE + a custom Quill-based inline visual editor (`adminoh/update-section.php`) saving raw HTML blobs to MySQL and images directly to `adminoh/uploads/`.
- **Blog (`blog/`):** Full WordPress installation with its own separate MySQL database, 22 plugins (Rank Math, CF7, Wordfence, W3 Total Cache, LiteSpeed Cache, etc.), and a PHP cURL proxy (`blog-proxy.php`) feeding the homepage and `blogs.php`.

**Recommended Target Stack (Best Fit for Your Options):**
- **Frontend & Backend:** **Next.js (App Router, TypeScript)** running on **Node.js** runtime on **Vercel** (Route Handlers + Server Actions replace `get-projects.php`, `send-mail.php`, `blog-proxy.php`, `sitemap.php`, and `adminoh/*.php`).
- **Styling & UI:** **Tailwind CSS** + **shadcn/ui** (used as headless/Radix primitives on public pages to preserve exact UI, and full shadcn/ui components for the rebuilt Admin CMS).
- **Motion:** **GSAP + ScrollTrigger** (`@gsap/react`) + **Lenis** (`lenis`) synced via a global ScrollController provider.
- **Database & Storage (Recommended):** **Supabase (PostgreSQL + Supabase Storage + Supabase Auth)** — *detailed comparison in Section 3*.
- **Email:** **Resend** or **Nodemailer (SMTP)** replacing PHP `mail()`.

---

## 2. Complete Current Codebase Audit

### 2.1 Public Pages & Routing
| Current File / Route | Purpose | Dynamic Data / Dependencies |
|---|---|---|
| `index.php` | Homepage (~2,888 lines): hero, marquee, pinned horizontal GSAP accordion, scroll text fills, portfolio preview, blog carousel, testimonials, contact | `get-projects.php` (MySQL `pages`), `blog-proxy.php` (WP REST API), GSAP, AOS, `js/script.js` |
| `about_us.php` | Agency overview & story | Static + `header.php` / `footer.php` |
| `services.php` | Main services hub | Static + `header.php` / `footer.php` |
| `portfolio.php` | Bento/complex 9-item repeating grid + category filter (`all`, `branding`, `packaging`, `environmental`) + live search + URL hash filtering (`#branding`) | Queries MySQL `pages` directly |
| `portfolio_details.php` | Case study detail page (`/portfolio/{slug}`) | Joins `pages` + `page_contents` (`html_content`), injects `portfolio_schema.php` JSON-LD + hardcoded `$meta_overrides` |
| `blogs.php` | Insights/blog listing page | Fetches WP posts via `blog-proxy.php` (note: contains static placeholder cards + JS reveal) |
| `contact.php` | Contact page & enquiry form | Submits to `send-mail.php` |
| `career.php`, `news.php`, `coffee_table_books.php`, `thank-you.html` | Secondary / campaign pages | Mostly static (`coffee_table_books.php` uses Alpine.js) |
| 9 Service Landing Pages (`brand-identity-design.php`, `brand-logo-design.php`, `brochure-design.php`, `coffee-table-book-designers.php`, `environmental-graphics-space-branding.php`, `graphic-design-company-india.php`, `packaging-design-company-india.php`, `seo-services-mumbai.php`, `social-media-marketing-agency.php`) | High-priority SEO service landing pages (also have older `.html` versions that `.htaccess` 301-redirects to extensionless URLs) | Use `components/` (`hero-with-image`, `left-text-right-image`, `left-image-right-text`, `contact-for-pages`) + FAQ JSON-LD schema + `send-mail.php` |

### 2.2 Backend Endpoints & Utilities
- `config.php` / `adminoh/config.php`: `mysqli` connection + `BASE_URL` constant.
- `get-projects.php`: Returns top 9 projects from `pages` (`ORDER BY priority ASC, created_at DESC`) as JSON.
- `blog-proxy.php`: PHP cURL proxy to `https://ohdesignstudio.com/blog/wp-json/wp/v2/posts?per_page=100&_embed`.
- `send-mail.php`: POST contact form handler with honeypot (`website`), field validation, and native PHP `mail()`.
- `sitemap.php` + `.htaccess`: Dynamically generates `/sitemap.xml` combining static routes, 9 service landing pages, `pages.slug` from main DB, and `wp_posts` from WP DB.
- `router.php` + `.htaccess`: Clean extensionless URLs, HTTPS + `www` enforcement, 301 redirects from `/portfolios/*` and `*.html`, and 410 Gone rules for WordPress internals.

### 2.3 Custom Admin CMS (`adminoh/`)
- **Auth:** Session-based (`login.php`, `register.php`, `logout.php`) backed by `users` table (`password_verify`).
- **Page CRUD:** `index.php` (dashboard + drag/input priority sorting via `update-priority.php`), `add.php` + `save.php`, `edit.php` + `update.php`, `delete.php`.
- **Visual Section Builder:** `update-section.php` uses Tailwind + **Quill 1.3.7** to edit `[data-edit="text"]` and `[data-edit="image"]` nodes in place, uploading images via `upload_image.php` (`adminoh/uploads/pages/{pageId}/`) and saving the entire resulting HTML into `page_contents.html_content` via `save_page.php` (`get_page_content.php` reads it back).

### 2.4 Assets & Disk Footprint (Measured)
| Folder | File Count | Total Size | Notes |
|---|---:|---:|---|
| `adminoh/uploads` | 793 | **768.08 MB** | CMS-uploaded project banners & case-study images |
| `blog/wp-content/uploads` | 4,773 | **355.91 MB** | WordPress blog media |
| `img` | 256 | **296.69 MB** | Homepage & service page graphics |
| `portfolios` | 430 | **21.88 MB** | Legacy portfolio assets + meta-refresh `.html` stubs |
| `resource` | 197 | **15.76 MB** | Legacy images/JS/fonts |
| `Oh Design.zip` | 1 | **~91.4 MB** | Archive sitting in web root (should NOT be deployed) |

**Total media across the workspace is ~1.46 GB** (excluding the `.zip`).

---

## 3. Database Choice: MySQL vs. Supabase vs. MongoDB

You asked which database is best among **MySQL**, **Supabase**, and **MongoDB** for a **Next.js + Node.js + Vercel** stack.

### Side-by-Side Comparison for This Project

| Criteria | **Supabase (PostgreSQL)** *(Recommended)* | **MySQL (PlanetScale / TiDB / Railway / Remote MySQL)** | **MongoDB (Atlas)** |
|---|---|---|---|
| **Data Model Fit** | **Excellent.** Current schema (`pages`, `page_sections`, `page_contents`, `users`) is already relational with foreign keys. | **1:1 Native.** Matches existing tables and SQL queries with zero type translation. | **Poor fit.** Requires reshaping relational tables, joins, and priority sorting into documents with no real benefit. |
| **Vercel Serverless Compatibility** | **Excellent.** Built-in HTTP/REST client + PgBouncer connection pooling prevents serverless connection exhaustion. | **Moderate.** Serverless functions on Vercel can exhaust `mysqli`/MySQL `max_connections` unless you add a connection pooler (ProxySQL / Prisma Accelerate / serverless driver). | **Good**, but requires careful `global` client caching in Next.js serverless functions. |
| **CMS File Uploads (`768 MB` + future uploads)** | **Built-in Supabase Storage (S3-backed CDN).** Solves Vercel's read-only filesystem without setting up a separate AWS S3/R2 account. | **Not included.** You still have to provision & pay for S3, Cloudflare R2, or Cloudinary separately. | **Not included** (GridFS is unsuitable for public web images on Vercel). |
| **Admin Auth (`adminoh/`)** | **Built-in Supabase Auth.** Replaces custom `users` table, session cookies, and `register.php`/`login.php` securely out of the box. | Manual (`NextAuth / Auth.js` + `bcrypt` against `users` table). | Manual (`NextAuth / Auth.js`). |
| **ORM / Type Safety** | **Prisma** or **Drizzle ORM** + `@supabase/supabase-js`. | **Prisma** or **Drizzle ORM** (`mysql2`). | Mongoose / Prisma. |

### Verdict
1. **Best Overall Choice: Supabase (PostgreSQL + Storage + Auth)**
   - **Why:** On Vercel, your biggest operational problem isn't just storing 4 tables—it's **replacing local disk uploads (`adminoh/uploads/`)** and **admin authentication (`adminoh/login.php`)**. Supabase gives you PostgreSQL, S3-backed image storage with CDN URLs, and auth in one platform with a single SDK/Prisma schema.
2. **Runner-Up (If you must keep existing MySQL hosting): Managed MySQL + Cloudflare R2**
   - Only choose this if your client insists on keeping the current MySQL server or querying it directly during a phased rollout. Note that Hostinger shared MySQL often restricts external connections or throttles serverless connection spikes from Vercel.
3. **Avoid: MongoDB**
   - Adds migration friction with zero advantage for a relational portfolio CMS + structured metadata + SEO schema app.

---

## 4. Frontend, UI & Animation Strategy (Zero UI Regression)

### 4.1 Tailwind CSS + shadcn/ui Without Changing the UI
The public website has a strong custom visual identity (bold yellow `#F8E01F` / `#F7D517`, red `#ce181e`, monochrome black/white editorial grids, `Lay Grotesk` typography, full-screen menu overlay, custom service blocks).

**Rule:** Do **not** replace public page layouts with opinionated shadcn/ui visual styles (default rounded cards, slate borders, Inter font). Instead:
- **Public Site:**
  - Port the existing JSX + Tailwind utility classes and `css/Style.css` rules faithfully.
  - Use **shadcn/ui only for interactive primitives** (accessible `Dialog`, `Sheet`, `Accordion` for FAQs, `Toast` notifications, form `Input`/`Textarea` wrappers) styled with your exact existing CSS classes.
  - Replace Alpine.js (`coffee_table_books.php`, `portfolio.php`) and Flowbite (`1.4.1`) with React state + shadcn/Radix primitives so there is zero third-party DOM mutation fighting React hydration.
- **Admin CMS (`/admin` replacing `adminoh/`):**
  - Rebuild completely using **shadcn/ui** (`DataTable`, `Button`, `Input`, `Select`, `Dialog`, `Tabs`, `Sonner`/`Toast`) + **Tiptap** (or React Quill) for rich text. The admin panel is internal, so upgrading it from Bootstrap 5.3.2 to shadcn/ui is clean, fast, and maintainable.

### 4.2 Fonts (`Lay Grotesk`)
- Currently loaded via `@font-face` in `css/Style.css` (`Lay Grotesk Trial`) and `css/fonts.css` (`Lay Grotesk`) from `.otf` files.
- In Next.js, load the exact `.otf` files using **`next/font/local`** in `app/layout.tsx` and bind a CSS variable (`--font-lay-grotesk`) mapped in Tailwind config.
- **Important CSS fix:** `css/Style.css` currently has `*, *::before, *::after { font-family: 'Lay Grotesk Trial', sans-serif; }` which can override icon fonts (Font Awesome) or Tailwind utility overrides if not placed inside `@layer base`. Move global font defaults into `@layer base` and replace Font Awesome CDN icons with `lucide-react` or inline SVGs (or keep FA only where exact glyphs are needed).

### 4.3 GSAP + Lenis Architecture in Next.js
Currently, the site mixes GSAP 3.12.2 (`ScrollTrigger`), AOS `2.3.4`, and raw `window.addEventListener('scroll', ...)` handlers in `js/script.js` and inline `<script>` tags.

To keep **exact animation behavior** while adding **Lenis smooth scroll** cleanly in React:
1. Create a global `<SmoothScrollProvider>` Client Component in `app/layout.tsx`:
   - Initialize `Lenis` (`duration`, `easing`, `smoothWheel: true`).
   - Pipe Lenis scroll events to GSAP:
     ```ts
     lenis.on('scroll', ScrollTrigger.update);
     gsap.ticker.add((time) => lenis.raf(time * 1000));
     gsap.ticker.lagSmoothing(0);
     ```
   - Call `ScrollTrigger.refresh()` after route changes (`usePathname()`).
2. Migrate animations using `@gsap/react` (`useGSAP` hook with `scope` ref) so animations auto-revert on client-side navigation:
   - **Homepage (`index.php` -> `app/page.tsx`):**
     - `#brand-section` pinned horizontal accordion (`ScrollTrigger` `pin: true`, `scrub: 1`)
     - `.text` gradient `backgroundSize` scroll fill
     - `#scrollHeadline1` scroll fade/translate
     - `.scroll-box1` / `.scroll-box2` animated border scale progress (`--top-scale`, `--right-scale`, `--bottom-scale`, `--left-scale`)
     - `.mask` image reveal timeline
     - Replace `AOS.init(...)` (`data-aos="..."`) with a reusable `<Reveal>` GSAP/IntersectionObserver component so you drop the external AOS library completely without changing reveal timing.
   - **Portfolio & Details (`portfolio.php`, `portfolio_details.php`):**
     - Hero parallax (`#hero-bg` `translate3d`) -> GSAP `ScrollTrigger` scrub (more accurate with Lenis than raw `window.scrollY`).
     - `.scroll-reveal-text` word-by-word color transition (`text-neutral-300` -> `text-neutral-900`).

---

## 5. What Changes Across the Tech Stack

| Layer | Current (PHP Stack) | Target (Next.js + Node.js + Vercel) |
|---|---|---|
| **Routing & Rewrites** | `.htaccess` + `router.php` | Next.js App Router (`app/**/page.tsx`) + `next.config.ts` `redirects()` for `.html` and `/portfolios/*` 301s |
| **Shared Layout** | `<?php include 'header.php'; ?>` & `footer.php` | `app/layout.tsx` with `<Header />`, `<Footer />`, `<GoToTopButton />` |
| **Service Components** | `components/` (`_helpers.php`, `hero-with-image`, etc.) | Typed React components (`<HeroWithImage />`, `<CaseStudyRow />`, `<ServiceContactForm />`, `<FaqJsonLd />`) |
| **Portfolio Listing** | `portfolio.php` (`mysqli` + client DOM filtering) | Server Component fetching from DB + Client Component filter/search/hash state (`#branding`, `#packaging`, `#environmental`) |
| **Case Studies** | `portfolio_details.php` + `portfolio_schema.php` | Dynamic route `app/portfolio/[slug]/page.tsx` with `generateMetadata()`, ISR/SSG (`revalidate`), JSON-LD `<script type="application/ld+json">` |
| **Contact Forms** | `send-mail.php` (`mail()`) | Next.js Route Handler `POST /api/contact` + Zod validation + honeypot + **Resend** / **Nodemailer** |
| **Projects API** | `get-projects.php` | Server Component prop passing (no extra client round-trip needed) or `GET /api/projects` |
| **Blog (`/blog` & `/blogs`)** | WordPress (`blog/`) + `blog-proxy.php` | **See Section 6.7** (Headless WP via `cms.` subdomain, or full migration of WP posts into Supabase/Next.js) |
| **Admin CMS** | `adminoh/*.php` + Bootstrap + TinyMCE + Quill | Protected `/admin` routes (Supabase Auth middleware) + shadcn/ui + Tiptap + Supabase Storage uploads |
| **SEO / Sitemap** | `sitemap.php`, `robots.txt`, `llms.txt` | `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`, Next.js Metadata API |

---

## 6. Deep-Dive: Migration Complications & Hidden Traps Found in This Repo

These are the specific technical issues uncovered by inspecting the actual files—solving them upfront prevents major mid-migration blockers.

### 6.1 Outdated SQL Dump (`adminoh/mak_admin.sql`) vs. Live Code
- **What we found:** `adminoh/mak_admin.sql` defines `pages` with only `(id, title, subtitle, section_image, details_banner, work_type, company_name, brand_description, created_at)` and only 1 test row (`qaz update`), and lacks the `page_contents` table entirely.
- **What the live PHP code actually queries:**
  - `get-projects.php` & `adminoh/index.php` query `pages.slug` and `pages.priority`.
  - `portfolio_details.php` & `sitemap.php` query `pages.meta_title`, `pages.meta_description`, `pages.updated_at`, and `page_contents (page_id, html_content)`.
- **Impact:** You **cannot** migrate using `adminoh/mak_admin.sql` alone. You **must export a fresh SQL dump directly from the production database** (`u605454115_db_MT4PkLXh`) before starting data migration, and also export the WordPress database (`u605454115_2RTX2`) if migrating the blog.

### 6.2 Raw HTML Blobs in `page_contents.html_content`
- **What we found:** `adminoh/update-section.php` lets admins edit arbitrary DOM elements and saves the entire `<main>` HTML string directly into `page_contents.html_content`, which `portfolio_details.php` echoes raw (`<?= $html ?>`).
- **Why this breaks in Next.js + Tailwind:**
  1. **Tailwind JIT Purge:** Next.js compiles Tailwind at build time. Any Tailwind class present *only* inside database `html_content` strings (and nowhere in `.tsx` files) will be **stripped out**, breaking case-study layouts.
  2. **Hardcoded Image URLs inside HTML:** Images inside `html_content` currently point to `https://www.ohdesignstudio.com/adminoh/uploads/...` or `uploads/...`.
  3. **Quill editor artifacts:** Old `data-edit="image"` / `data-edit="text"` attributes and `.editable` classes may exist in saved HTML.
- **Solution:**
  - Short-term (exact parity): Extract every unique Tailwind class used across exported `page_contents` rows into a `tailwind-safelist` file (or `@source inline(...)` in Tailwind v4), rewrite embedded image URLs to your new CDN/Storage bucket during DB migration, and render via a sanitized HTML wrapper—**or** parse existing case studies into structured JSON sections (`hero`, `full_image`, `left_image`, `right_image`, `gallery`) for clean React rendering long-term.

### 6.3 1.46 GB of Media Assets & Vercel Deployment Limits
- **What we found:** `adminoh/uploads` alone is **768 MB** (793 files), `blog/wp-content/uploads` is **356 MB** (4,773 files), and `img` + `resource` + `portfolios` are **~334 MB**, plus a 91 MB `Oh Design.zip` in root.
- **Why this breaks on Vercel:**
  1. Vercel's filesystem is **ephemeral/read-only** in production—`adminoh/upload_image.php` and `save.php` disk writes will fail completely.
  2. Pushing 1+ GB of binary assets into Git / Vercel `public/` slows builds, bloats Git history, and risks hitting Vercel deployment size/file-count limits.
- **Solution:**
  - Move `adminoh/uploads/`, `blog/wp-content/uploads/`, and heavy portfolio/service media to **Supabase Storage** (or **Cloudflare R2**).
  - Keep only lightweight UI icons/fonts/hero assets in `public/` (compress oversized PNGs in `img/` to WebP/AVIF).
  - Use `next/image` with `remotePatterns` configured for your Storage/CDN domain (or `images: { unoptimized: true }` initially if you want to avoid Next.js Image Optimization quota surprises with 1,000+ high-res portfolio images).

### 6.4 Conflicting Dual-Tailwind CDNs & Global CSS Collisions
- **What we found:** Multiple pages (`index.php`, `blogs.php`, `portfolio.php`, `portfolio_details.php`, `about_us.php`) load **both** Tailwind v3 (`https://cdn.tailwindcss.com`) **and** Tailwind v4 (`https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4`) in the same `<head>`, alongside `css/Style.css` (1,384 lines) and Flowbite CSS/JS.
- **Why this matters:** Tailwind v3 and v4 have subtle differences (e.g., default border colors, ring widths, `bg-opacity`, container padding, shadow tokens). In production today, whichever CDN script executes last wins.
- **Solution:** Pick **one** version (Tailwind v4 with `@tailwindcss/postcss` or Tailwind v3.4) and run a visual side-by-side screenshot diff on every page (`index`, `portfolio`, `services`, and all 9 landing pages) to catch any subtle spacing/border/color shifts.

### 6.5 Existing Markup, Script & SEO Bugs to Clean Up During Porting
- `index.php` ends with duplicate `</html></html>` tags (lines 2887–2888) and missing commas in its `Organization` JSON-LD `sameAs` array (lines 75–76).
- `about_us.php` has a double-slash link `https://www.ohdesignstudio.com//contact` (line 285).
- `portfolio_details.php` registers **two separate** `hero-bg` scroll event listeners (lines 295 and 329) that overwrite `heroBg.style.transform` differently (`translate3d` vs `translate3d ... scale(1.1)`).
- Many pages hardcode `https://www.ohdesignstudio.com/...` on internal navigation links (`header.php`, `brand-logo-design.php`, etc.)—convert all internal links to Next.js `<Link href="/...">` relative paths so staging/preview deployments on `*.vercel.app` don't bounce users back to production.
- `portfolio_details.php` has a 170+ line hardcoded `$meta_overrides` array on top of `pages.meta_title` / `pages.meta_description` and `portfolio_schema.php` (1,527 lines of per-slug JSON-LD). Backfill all overrides and schemas into DB columns (`meta_title`, `meta_description`, `schema_json`) during migration so SEO metadata lives in one source of truth.

### 6.6 PHP `mail()` Cannot Run on Vercel
- `send-mail.php` uses PHP's native `mail()`. Vercel Serverless Functions have no local MTA/`sendmail`.
- **Solution:** Replace with **Resend** (easiest on Vercel, generous free tier) or **Nodemailer** connected to your Google Workspace / Zoho / Hostinger SMTP credentials via environment variables (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`). Keep the honeypot (`website`) and add basic rate limiting (e.g., Upstash Redis or Turnstile) to prevent form spam.

### 6.7 WordPress `/blog` (22 Plugins + Separate DB)
- Vercel **cannot run PHP or WordPress**.
- You have two realistic paths:
  - **Option 1 — Phased / Fastest (Recommended first step):** Move the existing WordPress folder to a subdomain (`cms.ohdesignstudio.com` on existing Hostinger/shared hosting), then in Next.js:
    - Fetch posts into `app/page.tsx` and `app/blog/page.tsx` via the WP REST API (replacing `blog-proxy.php` with cached `fetch(..., { next: { revalidate: 300 } })`), **OR** proxy `/blog/:path*` using `next.config.ts` `rewrites` so `/blog/{slug}` URLs never break SEO.
  - **Option 2 — Full Decommission of WordPress:** Export `wp_posts` + `wp_terms` + `wp_postmeta` (including Rank Math SEO fields) into a `blog_posts` table in Supabase, upload `blog/wp-content/uploads/` (4,773 files) to Supabase Storage, build `/blog` and `/blog/[slug]` in Next.js, and add blog CRUD to `/admin`. *(Adds ~1–1.5 weeks to timeline).*

### 6.8 Lenis + GSAP `ScrollTrigger` + Fixed/Sticky Elements
- `portfolio.php` uses `position: sticky` on the category filter bar, `header.php` uses `fixed` navbar, and `index.php` uses `ScrollTrigger` `pin: true` on `#brand-section`.
- **Trap:** Wrapping the page in CSS `transform`-based smooth scrollers breaks `position: fixed` and `position: sticky`. **Lenis** uses native scroll by default (which keeps `sticky`/`fixed` working), **provided** you don't put `overflow-x: hidden` on `html`/`body` ancestors of sticky elements (`overflow-x: clip` must be used instead).

---

## 7. Migration Roadmap & Realistic Timeline

Assuming **1 experienced full-stack developer** (Next.js + Tailwind + GSAP + Supabase), working full-time:

| Phase | Scope & Deliverables | Estimated Time |
|---|---|---|
| **Phase 0: Discovery & Data Extraction** | Export live production MySQL DB (`pages`, `page_sections`, `page_contents`, `users`) & WP DB; audit all `html_content` classes; decide WordPress Option 1 vs Option 2; create Supabase project + Storage buckets. | **2 – 3 days** |
| **Phase 1: Core Setup, Fonts & Motion Shell** | Initialize Next.js (App Router, TS), Tailwind CSS, shadcn/ui, `Lay Grotesk` via `next/font/local`, `<SmoothScrollProvider>` (Lenis + GSAP `ScrollTrigger`), `<Header />` (full-screen overlay menu), `<Footer />`, `<GoToTopBtn />`, GTM/GA4. | **3 – 4 days** |
| **Phase 2: Homepage & Core Static Pages** | Port `index.php` (all sections, marquee, GSAP pinned accordion, border-scale boxes, `.mask` reveals, blog & testimonial carousels), `about_us`, `services`, `career`, `news`, `coffee_table_books`, `thank-you`. Pixel-diff against live site. | **5 – 7 days** |
| **Phase 3: 9 SEO Service Landing Pages** | Build reusable React equivalents of `components/` (`HeroWithImage`, `SplitCaseStudy`, `ServiceContactForm`, `FaqSection`, `JsonLd`) and port all 9 service pages + inline FAQ schemas. | **4 – 5 days** |
| **Phase 4: Database, Portfolio & Contact API** | Migrate `pages` + `page_contents` + `768 MB` of `adminoh/uploads/` to Supabase + Storage; build `/portfolio` (9-tile bento grid + filters + search + `#hash` routing), `/portfolio/[slug]` (SSR/ISR + `portfolio_schema` JSON-LD), `/api/contact` (Resend/SMTP), `/sitemap.xml`, `/robots.txt`. | **4 – 6 days** |
| **Phase 5: Admin CMS (`/admin`)** | Replace `adminoh/` with Supabase Auth + shadcn/ui dashboard: project list, priority drag/reorder, create/edit case study, Storage image uploader, and rich-text/section editor (Tiptap or structured block builder). | **5 – 7 days** |
| **Phase 6: Blog Integration (`/blog`)** | **Option 1 (Headless WP / Rewrite):** 1 – 2 days.<br>**Option 2 (Full WP DB + 4,773 images migration + `/blog/[slug]` + blog editor in `/admin`):** 5 – 7 days. | **2 – 7 days** |
| **Phase 7: QA, Redirects & Vercel Cutover** | Implement all `.htaccess` 301 redirects in `next.config.ts` (`/portfolios/*`, `*.html`), Lighthouse/Core Web Vitals tuning, cross-browser/mobile visual parity QA, DNS cutover to Vercel, Search Console sitemap resubmission. | **3 – 4 days** |

### Total Estimated Time
- **With Headless WordPress kept temporarily for `/blog` (Option 1):** **~4 to 5 weeks** (26 – 34 working days).
- **With Full WordPress Migration into Next.js + Supabase (Option 2):** **~5 to 6.5 weeks** (30 – 41 working days).

---

## 8. Recommended Pre-Migration Checklist (Before Writing Any Code)
1. **Export both live databases** from Hostinger (`u605454115_db_MT4PkLXh` and `u605454115_2RTX2`)—do not rely on `adminoh/mak_admin.sql`.
2. **Rotate all exposed credentials** (`config.php`, `adminoh/config.php`, `blog/wp-config.php`, `sitemap.php`) and never commit DB passwords or SMTP keys into the new Next.js Git repository (use `.env.local` + Vercel Environment Variables).
3. **Capture full-page desktop & mobile screenshots** of every current live page (`index`, `portfolio`, 3–4 `/portfolio/{slug}` pages, `about_us`, `services`, `contact`, `blogs`, and all 9 service pages) to use as the visual regression baseline.
4. **Decide `/blog` strategy** (keep WordPress headless on `cms.` subdomain vs. migrate posts into Supabase).
5. **Confirm image migration target** (Supabase Storage vs. Cloudflare R2) and strip `Oh Design.zip` and unused legacy files from the new repository.
