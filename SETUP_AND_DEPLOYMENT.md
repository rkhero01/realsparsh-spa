# RealSparsh Spa — Setup, Supabase Backend & Production Deployment Guide

## 1. Project Overview
- **Brand:** RealSparsh Spa
- **Address:** 404, 4th Floor, Maulik Arcade, Near Mansi Circle, Jayma Society, Satellite, Ahmedabad, Gujarat 380015
- **Contact Numbers:** Primary `8469785575`, Secondary `9879465575`
- **Tech Stack:** React 19, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, Supabase (PostgreSQL + Auth + Storage + RLS)

---

## 2. Brand Logo Assets
All bespoke RealSparsh Spa logo files are generated inside `public/brand/` and `public/`:
- `public/brand/logo-primary.svg` & `public/brand/logo-primary.png` (Champagne Gold lotus + Espresso Black wordmark)
- `public/brand/logo-white.svg` & `public/brand/logo-white.png` (For dark backgrounds)
- `public/brand/logo-dark.svg` & `public/brand/logo-dark.png` (Monochrome Espresso Black)
- `public/brand/logo-mark.svg` & `public/brand/logo-mark.png` (Emblem only, transparent PNG)
- `public/favicon.svg`, `public/favicon-32x32.png`, `public/apple-touch-icon.png`

To regenerate brand assets after editing `scripts/generate-brand-assets.mjs`:
```bash
npm run generate:brand
```

---

## 3. Supabase Backend Activation (Required Before Production Launch)

### Step A: Create a Supabase Project
1. Create a project in [Supabase](https://supabase.com) in the **South Asia (Mumbai — ap-south-1)** region for lowest latency in Ahmedabad.
2. Copy your **Project URL** and **Publishable Anon Key** from **Project Settings -> API**.
   > Never place `service_role` keys in frontend `.env` files.

### Step B: Run Database Migrations
Open **Supabase Dashboard -> SQL Editor** and run these files in exact order:
1. `supabase/migrations/001_initial_schema.sql` — Creates all 9 tables (`admin_profiles`, `services`, `packages`, `appointments`, `availability`, `blocked_slots`, `gallery`, `testimonials`, `business_settings`), enables Row Level Security (RLS), configures the `spa-media` storage bucket, and creates the atomic IST booking RPCs (`get_available_slots`, `create_appointment_request`).
2. `supabase/migrations/002_seed_draft_data.sql` — Seeds business settings, default IST weekly schedule, gallery visuals, and all 9 initial services & 4 packages as **DRAFT records (`published = false`)**.

### Step C: Create Your First Authorized Admin Account
1. In **Supabase Dashboard -> Authentication -> Users**, click **Add user** (email + strong password) and copy the user's UUID.
2. Run the following SQL in SQL Editor (replace placeholders with the real UUID and admin email):
```sql
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
VALUES (
  'REPLACE-WITH-AUTH-USER-UUID',
  'owner@realsparshspa.in',
  'RealSparsh Spa Owner',
  'owner',
  true
);
```
3. Configure **Authentication -> URL Configuration** with your production domain (e.g., `https://realsparshspa.in`).

### Step D: Configure Environment Variables
Copy `.env.example` to `.env.local` for local development or add these variables in your hosting provider:
```env
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-PUBLISHABLE-ANON-KEY
VITE_SITE_URL=https://realsparshspa.in
VITE_GA4_MEASUREMENT_ID=
VITE_GTM_CONTAINER_ID=
VITE_GOOGLE_ADS_CONVERSION_ID=
VITE_GOOGLE_ADS_BOOKING_LABEL=
```

### Step E: Review & Publish Draft Catalogue
1. Sign in at `/admin`.
2. Go to **Services & Prices** and **Packages**.
3. Review each proposed draft INR rate, adjust prices/durations as confirmed by RealSparsh Spa management, and click **Approve & Publish**.
4. Go to **Business Settings** to verify WhatsApp-enabled phone numbers, publish official opening hours once finalized, and add the official Google Business Profile review link once live.

---

## 4. Local Development & Production Build
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & build production bundle in dist/
npm run preview  # Preview built production bundle locally
```

---

## 5. GitHub Pages Deployment (Automated via GitHub Actions)

This repository includes `.github/workflows/deploy.yml`, which automatically builds and deploys `dist/` to GitHub Pages whenever you push to `main`.

### Step A: Enable GitHub Pages
1. Open your GitHub repository -> **Settings -> Pages**.
2. Under **Build and deployment -> Source**, select **GitHub Actions**.

### Step B: Configure GitHub Actions Secrets (Supabase & Analytics)
Go to **Settings -> Secrets and variables -> Actions -> Secrets** and add:
- `VITE_SUPABASE_URL` — Your Supabase Project URL (`https://<project-ref>.supabase.co`)
- `VITE_SUPABASE_ANON_KEY` — Your Supabase Publishable Anon Key (**never** use `service_role`)
- *(Optional)* `VITE_GA4_MEASUREMENT_ID`, `VITE_GTM_CONTAINER_ID`, `VITE_GOOGLE_ADS_CONVERSION_ID`, `VITE_GOOGLE_ADS_BOOKING_LABEL`

> Note: `VITE_BASE_PATH` and `VITE_SITE_URL` are automatically computed by `actions/configure-pages@v5` for both project sites (`https://<username>.github.io/<repo-name>/`) and custom domains (`https://realsparshspa.in/`).

### Step C: Update Supabase Auth Redirect URLs
In **Supabase Dashboard -> Authentication -> URL Configuration**:
- Set **Site URL** to your deployed GitHub Pages URL (e.g. `https://<username>.github.io/<repo-name>/` or your custom domain once connected).
- Add both `https://<username>.github.io/<repo-name>/**` and `http://localhost:5173/**` under **Redirect URLs**.

---

## 6. Domain & Alternative Hosting Deployment

### Suggested Domains to Check Availability (Do not purchase without client approval)
- `realsparshspa.com`
- `realsparshspa.in`
- `realsparsh.in`

### Recommended Hosting (Vercel / Netlify / Cloudflare Pages)
This repository already includes:
- `vercel.json` (SPA fallback rewrites, security headers, immutable asset caching)
- `public/_redirects` (SPA routing for Netlify & Cloudflare Pages)

**Deployment Checklist:**
1. Connect the repository to Vercel / Netlify / Cloudflare Pages.
2. Build command: `npm run build` | Output directory: `dist`.
3. Add all `VITE_*` environment variables in Project Settings.
4. Connect the purchased custom domain and verify automatic HTTPS / SSL provisioning.
5. Update `VITE_SITE_URL`, `public/robots.txt`, and `public/sitemap.xml` with the exact final domain.
6. Verify the domain in **Google Search Console** and submit `https://<final-domain>/sitemap.xml`.
7. Add GA4 (`VITE_GA4_MEASUREMENT_ID`), GTM, and Google Ads conversion IDs once client accounts are ready.
