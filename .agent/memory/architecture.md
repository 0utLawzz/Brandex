# Project Architecture Memory

- **Repository:** `github.com/0utLawzz/Brandex`
- **Current Version:** `1.3.0`
- **Stack:** React 19.3, TypeScript 7, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React, Firebase Firestore + Auth
- **Hosting:** Vercel (`vercel.json`, Node 22 via `.nvmrc`)

## Routing
- Hash-based SPA routing (`#/...`) in `src/App.tsx` with dynamic per-route SEO metadata updates (`document.title`, `meta[name="description"]`, `og:*`, `twitter:*`, canonical link).
- Routes: `/`, `/about`, `/services`, `/services/:slug`, `/team`, `/careers`, `/faq`, `/contact`, `/track/:id`, `/privacy-policy`, `/terms-conditions`, `/admin`.
- Anchor scrolling supports deep links such as `#journal-check` and `#status-tracker` (`#/track/:id` pre-loads the tracking ID and scrolls straight to the tracker).

## Key Components & Data Layer
- `src/lib/firebase.ts` — Firebase initialization passing explicit `firestoreDatabaseId`, Google Auth provider, startup `testConnection()`, and structured `handleFirestoreError`.
- `src/lib/brandexDb.ts` — Typed Firestore accessors for `admins`, `journalRecords`, `statusRecords` (with optional `linkedJournalAppNo`), `cmsServices`, `pageSections`, and `inquiries` (write-only public submit), blueprint-synced validation regexes, 4-stage builder, shareable `#/track/:id` link helper, and explicit admin-only sample seeding (`<= 6` docs).
- `src/pages/AdminPage.tsx` — Verified Google Sign-In internal backend console (`#/admin`) with 6 tabs: `Messages`, `Status Tracker` (with `Linked Journal App #` & copyable status link), `Journal Check DB` (incl. CSV batch import), `Services CMS`, `Pages & Sections`, and `Access & Security`.
- `src/components/AdminCmsTabs.tsx` — Modular admin UI tabs for managing `cmsServices`, `pageSections`, and `inquiries`.
- `src/components/DynamicPageSections.tsx` — Renders published Firestore `pageSections` safely with plain-text bindings and safe relative/`https://` CTAs (no raw HTML or `window.open`).
- `src/components/ErrorBoundary.tsx` — Graceful runtime/permission error boundary.
- `src/components/Header.tsx` — Sticky crisp-white 3-zone navbar showcasing the high-res purple/orange PNG logo, Services dropdown, animated underline hover, and `Journal Check` CTA.
- `src/components/Footer.tsx` — Dark footer with the original logo in a clean white rounded plate, **Base Office · Islamabad** address, phones, CC-enabled email link, services, firm links, legal routes, and subtle `Staff Portal` link.
- `src/components/HeroSlider.tsx` — Full-bleed 3-slide hero carousel featuring `/images/hero-slider-ip.jpg` as Slide 1 with slow shifting motion, crossfade transitions, theme-adaptive controls, and reduced-motion pause.
- `src/components/TrademarkSearchSection.tsx` — Exact-ID internal Firestore `journalRecords` lookup with read-only Supabase REST fallback (`linkedAppNumber` auto-lookup supported; fallback skipped cleanly when `VITE_SUPABASE_PUBLISHABLE_KEY` is unset), Nice Classes tab, and IPO Fee Estimator.
- `src/components/StatusTracker.tsx` — 4-stage Brandex Status Tracker (`TM-2025-648120`, `TM-2025-657103`, `CP-2025-10482`, `CP-2025-10891`) backed by exact-ID Firestore `statusRecords` lookup with sample preview fallback, **Copy Status Link** button (`#/track/:id`), and **View Linked Journal Record** jump banner.
- `src/components/PlatformShowcase.tsx` — Auto-advancing (reduced-motion & hover-paused) slide presentation of core site capabilities.
- `src/components/InquiryForm.tsx` — Persists client inquiries directly to Firestore `inquiries` (returning a unique `MSG-...` reference ID) while keeping instant WhatsApp and pre-filled Email (`info@brandex.pk` CC `net2outlawzz@gmail.com`) handoff buttons.
- `src/components/Reveal.tsx` — `IntersectionObserver` scroll reveal wrapper paired with CSS transitions in `src/index.css`.

## Static & SEO Assets
- `public/images/brandex-logo.png` — Tightly cropped original high-resolution transparent logo (946×280 RGBA, `#601fe4` purple + `#ff5b00` orange `R`).
- `public/images/hero-slider-ip.jpg` — Custom 1344×756 IP hero slider background artwork (light left text zone, right glass/brass IP legal composition).
- `public/images/og-brandex.jpg` — OpenGraph / Twitter social card image (16:9).
- `public/favicon.svg` — Square brand monogram favicon matching `#601fe4` + `#ff5b00`.
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest` — Search & installability metadata.
- `index.html` — Schema.org JSON-LD (`LegalService` + `WebSite`), OpenGraph, Twitter cards, Google Fonts.
- `vite.config.ts` — Includes `copy-unbundled-src-assets` plugin to copy `src/assets/` into `dist/src/assets/` during builds.

## Data Source
- `src/data/brandexData.ts` holds all copy, `OFFICES` (Islamabad HQ + 5 branches), `SERVICES` (merged dynamically with published `cmsServices`), `TEAM_MEMBERS`, `FAQS`, `MOCK_TRACKING_RECORDS`, `CONTACT_INFO`, and `JOURNAL_ENDPOINT` (default host `https://pzziahpeztzdgtwohbio.supabase.co/rest/v1/brandex_journal_lookup_demo`; `anonKey` read strictly from `VITE_SUPABASE_PUBLISHABLE_KEY` with empty fallback).
