# Website Migration Overview: Tech Stack & Timeline

**Goal:** Move the **OH! Design Studio** website from its current PHP/WordPress setup to a modern, fast, and scalable JavaScript stack — **keeping the same UI and visual design**, with clean refinements wherever needed.

---

## 1. Current Platform Tech Stack (Where We Are Now)

Right now, the website runs on a traditional server setup made up of multiple separate parts:

| Area | Current Technology | What It Does Today |
|---|---|---|
| **Website Pages (Frontend & Server)** | **Vanilla PHP + HTML** | Renders the homepage, About, Services, Portfolio, Contact, and 9 service landing pages. |
| **Styling & Design** | **Tailwind CSS (via 2 CDNs) + Custom CSS (`Style.css`) + Flowbite + Bootstrap (Admin)** | Controls colors, layouts, typography (`Lay Grotesk`), and responsive grids. |
| **Animations** | **GSAP + ScrollTrigger + AOS + Custom JS** | Powers scroll animations, pinned sections, image reveals, and carousels. |
| **Backend & APIs** | **Procedural PHP** | Handles portfolio data (`get-projects.php`), contact emails (`send-mail.php` via PHP `mail()`), and blog fetching (`blog-proxy.php`). |
| **Database** | **MySQL / MariaDB** | Stores portfolio projects, case study HTML content, and admin users. |
| **Admin Panel (`adminoh/`)** | **Custom PHP + Bootstrap + TinyMCE / Quill** | Lets the team log in, add/edit portfolio case studies, change order priority, and upload images. |
| **Blog (`/blog`)** | **WordPress (separate MySQL DB + plugins)** | Manages and publishes blog articles separately from the main site. |
| **Media Storage** | **Local Server Folders (`img/`, `adminoh/uploads/`, `blog/wp-content/uploads/`)** | Stores ~1.46 GB of images directly on the web server disk. |
| **Hosting & Routing** | **Apache (`.htaccess`)** | Handles clean URLs, redirects, and HTTPS routing on shared hosting. |

### Why Upgrade?
- Maintaining PHP pages, a custom PHP admin panel, and a separate WordPress setup is slower and harder to scale.
- Loading Tailwind via runtime CDNs and large unoptimized images slows down page load times.
- Some pages have accumulated duplicate scripts, inconsistent styling tags, and tight coupling to one hosting server.

---

## 2. New Tech Stack (Where We Are Shifting To)

We are moving to a unified, modern **TypeScript + Next.js** platform:

| Area | New Technology | Why We Use It (In Simple Terms) |
|---|---|---|
| **Frontend Framework** | **Next.js + TypeScript** | Builds fast, SEO-friendly pages with clean routing, strong code safety, and instant page transitions. |
| **Styling & UI Components** | **Tailwind CSS + shadcn/ui** | Keeps the **exact same brand look** on the public site while giving us clean, reliable interactive elements (menus, modals, accordions, forms) and a modern Admin Dashboard. |
| **Animations** | **GSAP (with ScrollTrigger)** | Preserves and smooths out all scroll animations, pinned sections, text fills, and image reveals reliably across pages. |
| **Backend / APIs** | **Node.js (Next.js API Routes / Server Actions)** | Replaces PHP endpoints cleanly for loading projects, handling admin updates, and generating sitemaps. |
| **Email Service** | **Resend** | Replaces unreliable PHP `mail()` so contact and enquiry emails land cleanly in the inbox with delivery tracking. |
| **Database, Auth & Media Storage** | **Supabase (PostgreSQL + Auth + Storage)** | One unified platform for portfolio & blog data, secure Admin login, and fast cloud image storage (replacing local `uploads/` folders). |
| **Hosting & Deployment** | **Vercel** | Automatic deployments, global CDN speed, built-in HTTPS, preview links for review, and zero server maintenance. |

---

## 3. Our UI Approach: Same Design + Clean Refinements

- **Same Visual Identity:** Colors (`#F8E01F`, `#F7D517`, `#ce181e`, black/white editorial grids), `Lay Grotesk` typography, layout structure, and brand feel stay **faithful to the current website**.
- **Where We Refine:**
  - Fix minor spacing, alignment, and mobile responsiveness glitches across screen sizes.
  - Replace clunky or duplicate animation/carousel scripts with smooth, consistent **GSAP** transitions.
  - Optimize heavy images (WebP/AVIF + lazy loading) so pages feel snappy without losing visual crispness.
  - Upgrade the internal **Admin Panel** from the old Bootstrap layout to a clean **shadcn/ui** dashboard that is much easier for your team to use.

---

## 4. Approximate Phase-Wise Timeline

Assuming **1 dedicated full-stack developer** working full-time (~5–6 weeks total, depending on how `/blog` is handled):

| Phase | What Gets Done | Estimated Time |
|---|---|---|
| **Phase 1: Setup & Data Prep** | Export live database & images from current hosting; set up Next.js + TypeScript, Tailwind CSS, shadcn/ui, Supabase (DB + Storage + Auth), Resend, and Vercel preview pipeline. | **3 – 4 Days** |
| **Phase 2: Layout, Fonts & Core Animations** | Load `Lay Grotesk` fonts properly; build the shared Header (full-screen menu), Footer, Go-to-Top button, and set up the reusable GSAP animation system. | **3 – 4 Days** |
| **Phase 3: Homepage & Main Pages (Same UI + Refinements)** | Migrate Homepage (hero, marquee, pinned GSAP section, portfolio preview, blog carousel, testimonials), About Us, Services, Contact (wired to **Resend**), Career, and secondary pages. | **5 – 7 Days** |
| **Phase 4: 9 Service Landing Pages** | Build clean reusable sections and migrate all 9 SEO service pages (Logo, Brand Identity, Packaging, Brochure, Coffee Table Book, Environmental Graphics, Graphic Design, Social Media, SEO) along with FAQ schemas. | **4 – 5 Days** |
| **Phase 5: Portfolio, Case Studies & Cloud Images** | Move all portfolio projects & images into **Supabase**; build `/portfolio` (grid, category filters, search, `#hash` filtering) and `/portfolio/[slug]` case study pages with SEO metadata. | **4 – 6 Days** |
| **Phase 6: New Admin Dashboard (`/admin`)** | Rebuild the `adminoh/` panel using **shadcn/ui** + **Supabase Auth**: login, add/edit/delete projects, priority ordering, image uploads to Supabase Storage, and rich content editing. | **5 – 7 Days** |
| **Phase 7: Blog Integration (`/blog`)** | Connect `/blog` & homepage blog slider — either:<br>• **Fast option:** Keep WordPress temporarily as a headless backend (~2 days)<br>• **Full option:** Move all blog posts & images into Supabase + Next.js (~5–7 days) | **2 – 7 Days** |
| **Phase 8: Testing, SEO Redirects & Launch** | Set up all old URL 301 redirects (so Google rankings are preserved), test Resend emails, polish mobile/desktop UI refinements, check Lighthouse speed, and launch on **Vercel**. | **3 – 4 Days** |

### Total Estimated Time
- **~4.5 to 5.5 Weeks** (if keeping WordPress temporarily for `/blog` during Phase 1 launch).
- **~5.5 to 7 Weeks** (if migrating the entire WordPress blog + media into Supabase & Next.js at the same time).
