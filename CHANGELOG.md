# Changelog

All notable changes to the **Brandex.pk** website are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2026-12-23

### Added
- **CMS Backend for Pages & Services (`#/admin`):** Added `cmsServices` and `pageSections` Firestore collections (hardened in `firestore.rules` and `firebase-blueprint.json`), `DynamicPageSections.tsx`, and `AdminServicesTab` / `AdminSectionsTab` so admins can publish/edit/hide custom services and page sections across Home, About, Services, Team, Careers, FAQs, and Contact pages.
- **Client Messages Inbox:** Connected `InquiryForm.tsx` to write-only Firestore `inquiries` (returning a unique `MSG-...` reference ID while keeping WhatsApp and Email CC copy options). Added `AdminMessagesTab` for admin-only triage (`new`, `read`, `replied`, `archived`), internal staff notes, and one-click Email/WhatsApp replies.
- **Direct Status Linking & Journal Cross-Links:** Added shareable deep-link route `#/track/{trackingId}`, one-click **Copy Status Link** buttons in both `AdminPage` and `StatusTracker`, and optional `linkedJournalAppNo` connecting a Status Tracker card directly to its **Journal Check** publication entry.

### Changed
- **Supabase Fallback Endpoint:** Updated default fallback URL in `src/data/brandexData.ts` and `.env.example` to `https://pzziahpeztzdgtwohbio.supabase.co/rest/v1/brandex_journal_lookup_demo` (cleared the old project's publishable key so callers supply `VITE_SUPABASE_PUBLISHABLE_KEY` via environment variables).

### Security
- `inquiries` collection enforces strict write-only public `create` (`status == 'new'`, `createdAt == request.time`, strict allowlist) and admin-only `get`/`list`/`update`/`delete` so zero sender PII can ever be read publicly.
- `cmsServices` and `pageSections` expose only `published == true` documents publicly and validate slugs, themes, bounded arrays, and safe CTA URLs (`/` relative or `https://`).

## [1.2.2] - 2026-12-23

### Added
- **Full-Bleed Shifting Hero Slider (`HeroSlider.tsx`):** Added the custom IP header artwork (`/public/images/hero-slider-ip.jpg`) as Slide 1 of a 3-slide full-bleed hero carousel with smooth GPU-composited Ken Burns shifting motion (`bxHeroShift`), layered crossfade/horizontal transitions, theme-adaptive controls (light Slide 1 / dark Slides 2 & 3), hairline auto-advance progress bar, keyboard arrows, and automatic pause on hover, focus, or `prefers-reduced-motion`.

### Changed
- Synced `PlatformShowcase.tsx` Status Tracker slide copy from 5-step to 4-stage to match the live tracker.

## [1.2.1] - 2026-12-23

### Changed
- **Original High-Resolution Brandex Logo:** Replaced the legacy 130×50 white-text thumbnail with the tightly cropped, transparent high-resolution original logo (`946×280` RGBA, `#601fe4` purple wordmark + `#ff5b00` orange `R` circle) at `/public/images/brandex-logo.png`, preserving every original letterform and color untouched.
- **Header & Footer Contrast Polish:** Switched the sticky `Header` (and mobile slide-down drawer) to a crisp translucent white surface so the purple/orange logo achieves `7.46:1` WCAG AAA contrast, placed the Footer logo inside a clean white rounded plate on the dark `#181442` footer, synced `width`/`height` attributes and `public/site.webmanifest` sizes (`946x280`), and matched `public/favicon.svg` and `@theme` logo tokens (`--color-brand-purple-logo`, `--color-brand-orange-logo`).

## [1.2.0] - 2026-12-23

### Added
- **Internal Firestore Backend & Admin Portal (`#/admin`):** Added Firebase Firestore (`firebase-applet-config.json`, `firebase-blueprint.json`, `security_spec.md`, hardened `firestore.rules`) with Google Sign-In admin authentication (`brandex004@gmail.com` owner + `/admins/{uid}` role grants) to manage both the **Journal Check** database (including bulk CSV import up to 25 rows) and the **4-Stage Brandex Status Tracker**.
- **4-Stage Brandex Status Tracker:** Upgraded `StatusTracker.tsx` to a clean 4-stage dark-navy/orange milestone system (`Application Filed`, `Examination & Review`, `Publication / Compliance`, `Certificate Issued`) backed by exact-ID Firestore lookup with sample IDs `TM-2025-648120`, `TM-2025-657103`, `CP-2025-10482`, and `CP-2025-10891`.
- **Resilient Error Handling:** Added `src/components/ErrorBoundary.tsx` and structured `handleFirestoreError` wrapper in `src/lib/firebase.ts`.

### Security
- Enforced default-deny catch-all, exact-ID public `get` ONLY (no public `list`/database scraping), zero-PII `hasOnly` allowlists, verified Google email check (`email_verified == true`), strict `https://*.ipo.gov.pk` PDF URL validation, temporal `request.time` integrity, and `isValid*` guards on both creates and updates.

## [1.1.0] - 2026-12-23

### Fixed
- **Vercel `npm install` `ERESOLVE` conflict:** Upgraded `esbuild` from `^0.25.0` to `^0.28.0` (matching `vite@8.x` peer requirement `^0.27.0 || ^0.28.0` and `tsx@4.x` `~0.28.0`) and aligned `react`/`react-dom` to `^19.3.1` with zero `--legacy-peer-deps` hacks.
- **Git cleanliness:** Added `.vercel/`, `.aistudio/`, and `public/assets/aistudio/` to `.gitignore` so uploaded handover screenshots never leak into GitHub or Vercel builds.

### Added
- **GitHub & Vercel Readiness:** `vercel.json` (SPA rewrites, security headers, cache headers), `.nvmrc` (Node 22), `engines.node >=20.19.0`, `.github/workflows/ci.yml`, issue templates, PR template, `README.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `LICENSE`.
- **Agent & Memory System:** `AGENTS.md` plus `.agent/memory/` (`architecture.md`, `decisions.md`, `constraints.md`, `release-process.md`).
- **Interactive Platform Showcase Slider:** `PlatformShowcase.tsx` presenting Journal Publication Check, Application Status Tracker, Services & Counsel, and Islamabad HQ & Branches with slow auto-advance (paused on hover/focus and under `prefers-reduced-motion`).
- **SEO & Social Sharing Suite:** `public/favicon.svg`, `public/images/og-brandex.jpg`, `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest`, Schema.org JSON-LD (`LegalService` + `WebSite`), and dynamic per-route `<title>`, `<meta name="description">`, OpenGraph, Twitter Card, and canonical updates in `App.tsx`.
- **Email CC Routing:** Updated `CONTACT_INFO.emailHref` to `mailto:info@brandex.pk?cc=net2outlawzz@gmail.com` and added a pre-filled **Send via Email** handoff button in `InquiryForm.tsx`.
- **Optional Env Overrides:** `JOURNAL_ENDPOINT` reads optional `VITE_SUPABASE_JOURNAL_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` while preserving the public read-only defaults.

### Changed
- **Journal Check Naming:** Renamed **Journal Publication Check** to **Journal Check** everywhere across the UI, SEO metadata, showcase slider, docs, and memory system, removing specific journal number references.
- **Islamabad Base Office Highlight:** Promoted **Islamabad** (`1st Floor, Abdullah Plaza, Ghauri Garden`) to `Base Office · Headquarters` in both Contact page (featured dark-purple HQ card) and Footer; styled Karachi, Lahore, Xi'an (China), Multan, and Rawalpindi as normal Branch Offices.
- **Typography Upgrade:** Switched to **`Newsreader`** (editorial optical serif display headings) paired with **`Plus Jakarta Sans`** (clean executive body, UI, forms, and `tabular-nums`).
- **Slow Luxury Animations & Hover Polish:** Extended reveal/hero easing curves (`cubic-bezier(0.16, 1, 0.3, 1)`), added subtle hero drift, refined `.bx-hover-lift`, `.bx-hover-glow`, and `.bx-link-underline` utilities while preserving full `prefers-reduced-motion` compliance.

## [1.0.0] - 2026-12-23

### Added
- Complete responsive React + Vite + Tailwind v4 rebuild preserving all public WordPress content and the exact original transparent Brandex.pk logo (`/public/images/brandex-logo.png`).
- Live read-only **Journal Check** widget (Supabase lookup, strict `https://ipo.gov.pk` link validation, reserved `250×250` logo slot, Nice Classes & IPO Fee estimator tabs, exact disclaimers) directly beneath the hero.
- Interactive mock **Trademark & Incorporation Status Tracker** clearly marked as sample/preview data.
- Screenshot-aligned 3×2 Services grid with vector icons and orange framing, dark Culture + Motto/Vision/Mission split, Culture/Approach/Attitude row, alternating orange/deep-purple Why Choose blocks, About history card, Careers 3-column layout (fixing `into@brandex.pk` typo to `info@brandex.pk`), Contact 6 offices with Xi'an WeChat `15609275637` and Google Maps links, restored `/faq` page, Privacy Policy, and Terms & Conditions.
- Test-only preview forms with manual WhatsApp/email handoff.
