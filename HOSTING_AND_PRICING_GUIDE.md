# Platform Pricing & Plan Guide: Supabase, Vercel & Resend

This guide explains in simple language **what plans Supabase, Vercel, and Resend offer**, **whether we can stay on Free plans or need Paid plans** for **OH! Design Studio**, and **why**.

---

## Quick Summary (At a Glance)

| Platform | Used For | Can We Use Free During Development? | What Do We Need for Live Production? | Estimated Monthly Cost |
|---|---|---|---|---|
| **Vercel** | Hosting the Next.js website & Node.js APIs | **Yes** (for testing only) | **Pro Plan** (Required for business/commercial sites) | **$20 / month** (1 seat) |
| **Supabase** | Database, Admin Login & Image Storage | **Yes** (with compressed images) | **Pro Plan** (Recommended — avoids storage/bandwidth caps & 7-day pause) | **$25 / month** |
| **Resend** | Sending Contact Form enquiry emails | **Yes** | **Free Plan** (More than enough for enquiry forms) | **$0 / month** |
| **Total** | | **$0 / month** (while building) | **Recommended Live Production Total** | **$45 / month** |

> **Bottom Line:**  
> - **During development & staging:** You can start with **$0/month (all Free plans)**.  
> - **When going live for the business:** Budget **$45/month** (**Vercel Pro \$20 + Supabase Pro \$25 + Resend Free \$0**).

---

## 1. Supabase (Database + Login + Image Storage)

### All Plans Offered by Supabase
1. **Free Plan — \$0 / month**
   - Up to 2 active projects
   - **Database:** 500 MB
   - **File Storage:** **1 GB**
   - **Bandwidth (Egress):** **5 GB / month**
   - **Auth Users:** 50,000 Monthly Active Users
   - **Backups:** None (no automated daily backups)
   - **Important Rule:** **Projects automatically pause after 7 days of zero database activity.**
2. **Pro Plan — Starts at \$25 / month**
   - **Never pauses** (always online 24/7)
   - **Database:** 8 GB included (\$0.125/GB after)
   - **File Storage:** **100 GB included** (\$0.0213/GB after)
   - **Bandwidth (Egress):** **250 GB / month included**
   - **Auth Users:** 100,000 Monthly Active Users
   - **Backups:** Daily automatic backups (7-day retention)
   - Includes \$10/month compute credit (covers 1 baseline server instance).
3. **Team Plan — \$599 / month**
   - Same core storage/bandwidth quotas as Pro, plus enterprise compliance (SOC2, HIPAA, dashboard SSO, 14-day backup retention). *(Not needed for our site.)*
4. **Enterprise — Custom Pricing**
   - Dedicated SLAs and custom security for very large enterprises. *(Not needed.)*

### Which Plan Does OH! Design Studio Need & Why?
- **Recommendation: Free (\$0) while building → Upgrade to Pro (\$25/month) for live launch.**
- **Why Free is risky for live production:**
  1. **Storage Limit (1 GB vs. ~1.12 GB of existing media):** Right now, your `adminoh/uploads/` (**~768 MB**) + `blog/wp-content/uploads/` (**~356 MB**) total **~1.12 GB** of raw images. Unless we compress every image heavily, it already crosses Supabase's **1 GB** free limit—leaving zero room for future portfolio projects or blog posts.
  2. **Bandwidth Limit (5 GB/month):** Because our portfolio and case studies are image-heavy, visitors browsing multiple case studies can easily consume more than 5 GB/month of image traffic. Pro gives **250 GB/month**.
  3. **7-Day Auto-Pause:** On the Free plan, if the database receives no requests for 7 days, Supabase pauses the project until someone manually wakes it up in the dashboard.
  4. **Daily Backups:** Pro automatically backs up your portfolio and blog database every day.

---

## 2. Vercel (Website Hosting & Node.js Backend)

### All Plans Offered by Vercel
1. **Hobby Plan — \$0 / month**
   - **Commercial Use:** **NOT allowed** under Vercel's Terms of Service (strictly for personal projects, learning, and non-commercial sites).
   - **Single user only** (no team members).
   - **Bandwidth (Fast Data Transfer):** 100 GB / month
   - **Function Invocations:** 1,000,000 / month
   - **Image Optimization:** 5,000 transformations / month
   - If limits are exceeded, the site/features pause until the next monthly reset.
2. **Pro Plan — \$20 / month (per team seat)**
   - **Commercial Use:** **Fully allowed** (built for agencies, businesses, and client production sites).
   - **Included Credit:** Includes **\$20/month of usage credit** toward bandwidth, serverless functions, and image optimizations (pay-as-you-go only if exceeded, with spend caps available).
   - **Team Collaboration:** Add extra developers (\$20/seat) plus free viewer seats.
   - **Logs & Limits:** Longer runtime logs (1 day vs 1 hour), higher function timeouts (300s), unlimited projects.
3. **Enterprise — Custom Pricing**
   - Multi-region SLAs, custom DDoS/compliance, dedicated support. *(Not needed.)*

### Which Plan Does OH! Design Studio Need & Why?
- **Recommendation: Pro Plan (\$20/month for 1 seat) for live launch.**
- **Why:**
  1. **Legal / Terms of Service Requirement:** Vercel's Hobby plan explicitly forbids commercial/business websites. Because OH! Design Studio is a commercial branding agency website generating leads for a business, Vercel requires the **Pro Plan**.
  2. **Team Access & Reliability:** You can invite stakeholders/viewers to preview links for free, keep deployment logs longer, and set spend limits so traffic spikes don't unexpectedly shut down the site.
  3. **Image Optimization Headroom:** Portfolio sites have many high-res visuals; Pro avoids hitting the strict 5,000/month free image transformation cap.

---

## 3. Resend (Contact Form & Enquiry Emails)

### All Plans Offered by Resend (Transactional Emails)
*(Resend also has separate Marketing/Newsletter plans starting at \$0 for up to 1,000 contacts or \$40/mo for 5,000 contacts—only needed if you send bulk email newsletters.)*

1. **Free Plan — \$0 / month**
   - **Monthly Limit:** **3,000 emails / month**
   - **Daily Limit:** **100 emails / day**
   - **Custom Domains:** Up to **3 verified domains** (e.g. `ohdesignstudio.com`)
   - *(Stops sending if daily/monthly cap is hit.)*
2. **Pro Plan — \$20 / month (50,000 emails) or \$35 / month (100,000 emails)**
   - **No daily limit**
   - Up to 10 verified domains
   - Pay-as-you-go overages (\$0.90 per 1,000 extra emails)
3. **Scale Plan — Starts at \$90 / month**
   - 100,000 to 2,500,000+ emails/month, up to 1,000 domains. *(For large apps/SaaS.)*

### Which Plan Does OH! Design Studio Need & Why?
- **Recommendation: Stay on the Free Plan (\$0/month).**
- **Why:**
  - We are only using Resend to forward **website contact/enquiry form submissions** (replacing `send-mail.php` → `Letstalk@ohdesignstudio.com`).
  - Even if you receive 50–200 enquiries a month, that is well under the **100/day** and **3,000/month** free limits.
  - You still get to verify your own custom domain (`ohdesignstudio.com`) on the Free plan so emails arrive professionally without spam issues.
  - You only ever need to upgrade to Pro (\$20/mo) in the future if you add bulk newsletters or send more than 100 emails in a single day.

---

## 4. Node.js Backend Work Analysis & Platform Choice

A common question during migration is: **"Do we need a separate Node.js server (like an EC2 VPS or standalone backend host), or can Vercel handle all our Node.js work?"**

### A. All Types of Node.js Work in the OH! Design Studio Website

Here is every backend task our website actually performs (replacing the old PHP backend):

| Backend Task | What It Replaces | Type of Workload |
|---|---|---|
| **1. Portfolio & Case Study Queries** | `get-projects.php`, `portfolio.php`, `portfolio_details.php` | Fast read queries from Supabase (`pages`, `page_contents`, `page_sections`) during page render or `/api/projects`. |
| **2. Blog API & Post Rendering** | `blog-proxy.php` + WordPress PHP engine | Server-side querying of `blog_posts` in Supabase for `/blog`, `/blog/[slug]`, and homepage blog carousel. |
| **3. Contact & Enquiry Processing** | `send-mail.php` (`mail()`) | `POST /api/contact`: validates fields (`zod`), checks spam honeypot, logs submission to Supabase, and triggers **Resend** email. |
| **4. Admin CMS Operations (`/admin`)** | `adminoh/` (`login.php`, `save.php`, `update.php`, `delete.php`, `update-priority.php`, `save_page.php`) | Auth session checks + Next.js Server Actions / API routes to create, edit, reorder, and delete portfolio items and blog posts. |
| **5. Admin Image Uploads** | `adminoh/upload_image.php` | Authenticates the admin user and uploads images cleanly to **Supabase Storage** (`portfolio-media` / `blog-media`). |
| **6. Dynamic SEO & Health Checks** | `sitemap.php` + `portfolio_schema.php` | Generates `/sitemap.xml` dynamically from Supabase `pages` + `blog_posts`, builds JSON-LD metadata, and serves `/api/health`. |

### What Our Website Does *Not* Have
- **No** real-time WebSockets / chat servers
- **No** heavy background video/PDF processing queues
- **No** long-running cron scripts or persistent in-memory state

Every single Node.js task above is a **short, fast HTTP request-response** (typically finishing in **50 ms – 1.5 seconds**).

---

### B. Which Platform We Choose for Node.js & Why

- **Chosen Platform:** **Vercel (Next.js Serverless Node.js Runtime)** — already included in our Vercel plan, with **zero extra hosting bill**.
- **Why Vercel Node.js is Best Here (Instead of a Separate Node.js Server):**
  1. **One Unified Deployment:** Frontend pages and Node.js backend routes (`/api/*` and Server Actions) live in the same Next.js project and deploy together automatically on every Git push.
  2. **Perfect Fit for Short API Calls:** Next.js Route Handlers run on Node.js serverless functions on Vercel—ideal for database reads/writes, Resend emails, and sitemap generation.
  3. **No Server Maintenance:** No Ubuntu updates, Nginx reverse proxy setup, PM2 process restarts, or manual SSL certificates to manage.
  4. **Same Cost (No Double Billing):** Paying for a separate backend server would add an unnecessary second monthly bill and extra deployment complexity for zero performance gain on an agency website.
  5. *(When would a separate Node.js host ever be needed?)* Only if in the future you add long-running background jobs (>5 minutes), WebSockets, or persistent server processes—none of which this website requires.

### C. Vercel Node.js Serverless Plans & Limits

Since our Node.js backend runs inside Vercel, the same **Vercel plans** apply—no separate Node.js subscription is required:

| Plan | Price | Node.js Function Limits | Fit for OH! Design Studio |
|---|---|---|---|
| **Hobby** | **\$0 / month** | 1,000,000 invocations/mo, 4 CPU-hours / 360 GB-hours active compute (non-commercial only) | Great for **development & testing** only. |
| **Pro** | **\$20 / month** (1 seat) | **\$20/mo usage credit included**, 300s default function timeout, commercial use allowed, spend caps | **Recommended for live production** (covers all frontend + Node.js API traffic in one plan). |
| **Enterprise** | **Custom** | Dedicated SLAs, isolated compute, custom compliance | Overkill for this project. |

---

## 5. Cheaper Alternatives (Save \$25–\$40 / Month)

If **\$45/month** (Vercel Pro \$20 + Supabase Pro \$25) feels higher than needed, here are **3 cheaper, production-allowed alternatives** with exact trade-offs:

### Comparison of Cheaper Stacks

| Stack Option | Hosting (Next.js + Node.js) | Database | Image Storage (~1.12 GB) | Email | Total Monthly Cost |
|---|---|---|---|---|---|
| **Option 1: Keep Vercel, Swap Storage** *(Best Balance)* | **Vercel Pro** (\$20/mo) | **Supabase Free** (\$0) or **Neon Free** (\$0) | **Cloudflare R2 Free** (\$0 for up to 10 GB + free egress) | **Resend Free** (\$0) | **\$20 / month** *(Saves \$25/mo)* |
| **Option 2: Ultra-Low-Cost Cloud** *(Most Affordable Managed)* | **Railway Hobby** (\$5/mo) or **Render Starter** (\$7/mo) | **Neon Postgres Free** (\$0) | **Cloudflare R2 Free** (\$0 for up to 10 GB + free egress) | **Resend Free** (\$0) | **\$5 – \$7 / month** *(Saves ~\$38–\$40/mo)* |
| **Option 3: Self-Managed VPS** *(Already on Hostinger)* | **Hostinger KVM 1 / KVM 2** (₹599–₹779/mo intro, ₹999–₹1,199/mo renewal) | Postgres/MySQL on same VPS (\$0 extra) | Disk / MinIO on same VPS (\$0 extra) | **Resend Free** (\$0) | **₹599 – ₹779 / month** *(~\$7–\$9/mo + GST, billed upfront)* |

---

### Details on the Cheaper Building Blocks

#### 1. Cloudflare R2 (Replaces Supabase Paid Storage — **\$0 / month**)
- **Free Tier:** **10 GB storage/month** + **10 million reads/month** + **1 million writes/month** + **\$0 egress (bandwidth) fees forever**.
- **Paid Overages (only if >10 GB):** \$0.015 per GB/month (still **\$0 bandwidth**).
- **Why it saves money:** Our ~1.12 GB of portfolio + blog images is the main reason Supabase Free (1 GB storage / 5 GB bandwidth) fills up. Moving images to **Cloudflare R2** keeps image hosting **completely free** even with heavy portfolio traffic.

#### 2. Neon PostgreSQL (Replaces Supabase Pro Database — **\$0 / month**)
- **Free Tier:** **1 GB database storage**, **100 Compute Unit hours/month**, **5 GB egress/month**.
- **Paid (Launch Plan):** Pay-as-you-go with **no fixed base fee** (\$0.35/GB-month storage, \$0.106/active CU-hour).
- **Why it helps:** Unlike Supabase Free (which permanently pauses after 7 days until manually resumed in the dashboard), **Neon scales to zero after 5 minutes and wakes up automatically** when a visitor opens the site. *(Our portfolio + blog text data is well under 50 MB, easily fitting in 1 GB.)*

#### 3. Railway Hobby (**\$5 / month**) or Render Starter (**\$7 / month**) (Replaces Vercel Pro **\$20 / month**)
- **Railway Hobby (\$5/mo):** Allows commercial sites, stays **always-on** (no sleeping), includes \$5/mo of compute/bandwidth usage credit, and supports Next.js + Node.js (`next start` / Docker).
- **Render Starter (\$7/mo per service):** Flat predictable pricing for an always-on Next.js Node.js container (0.5 CPU, 512 MB RAM).
- **Trade-off vs. Vercel Pro:** You lose Vercel's zero-config global Edge/ISR integration and built-in Image Optimization CDN, and you'll want Cloudflare's free DNS/CDN proxy in front of Railway/Render for fast global caching.

#### 4. Hostinger KVM VPS (**₹599 – ₹779 / month** intro, multi-year upfront)
- **Specs:** KVM 1 (1 vCPU, 4 GB RAM, 50 GB NVMe, 4 TB bandwidth) or KVM 2 (2 vCPU, 8 GB RAM, 100 GB NVMe, 8 TB bandwidth).
- **Why consider it:** Since your current site is already on Hostinger, one KVM VPS can host Next.js + Node.js + Postgres + images together using Docker/PM2 + Nginx.
- **Trade-off:** Fully self-managed—your developer/team is responsible for server security, OS updates, SSL, Nginx config, and database backups.

---

## 6. Recommended Cost Strategy (Summary)
- **During Development (Now – Next 4–6 Weeks):** Keep everything on **Free (\$0/month)** while we build and test.
- **Best Hands-Off Launch (\$45/month):** **Vercel Pro (\$20)** + **Supabase Pro (\$25)** + **Resend Free (\$0)** — simplest setup, 1 dashboard for DB + Auth + Storage, zero server management.
- **Best Value Launch (\$20/month):** **Vercel Pro (\$20)** + **Cloudflare R2 Free (\$0)** + **Neon/Supabase Free (\$0)** + **Resend Free (\$0)** — keeps Vercel's speed & preview pipeline while cutting the monthly bill in half.
- **Lowest Monthly Cloud Cost (\$5–\$7/month):** **Railway Hobby (\$5)** + **Neon Free (\$0)** + **Cloudflare R2 Free (\$0)** + **Resend Free (\$0)** — lowest ongoing SaaS cost with commercial hosting allowed.
