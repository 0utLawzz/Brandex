# Changelog

All notable changes to the **Brandex.pk** website are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
- **Islamabad Base Office Highlight:** Promoted **Islamabad** (`1st Floor, Abdullah Plaza, Ghauri Garden`) to `Base Office · Headquarters` in both Contact page (featured dark-purple HQ card) and Footer; styled Karachi, Lahore, Xi'an (China), Multan, and Rawalpindi as normal Branch Offices.
- **Typography Upgrade:** Switched to **`Newsreader`** (editorial optical serif display headings) paired with **`Plus Jakarta Sans`** (clean executive body, UI, forms, and `tabular-nums`).
- **Slow Luxury Animations & Hover Polish:** Extended reveal/hero easing curves (`cubic-bezier(0.16, 1, 0.3, 1)`), added subtle hero drift, refined `.bx-hover-lift`, `.bx-hover-glow`, and `.bx-link-underline` utilities while preserving full `prefers-reduced-motion` compliance.

## [1.0.0] - 2026-12-23

### Added
- Complete responsive React + Vite + Tailwind v4 rebuild preserving all public WordPress content and the exact original transparent Brandex.pk logo (`/public/images/brandex-logo.png`).
- Live read-only **Journal Publication Check** widget (Journal 909 Supabase lookup, strict `https://ipo.gov.pk` link validation, reserved `250×250` logo slot, Nice Classes & IPO Fee estimator tabs, exact disclaimers) directly beneath the hero.
- Interactive mock **Trademark & Incorporation Status Tracker** clearly marked as sample/preview data.
- Screenshot-aligned 3×2 Services grid with vector icons and orange framing, dark Culture + Motto/Vision/Mission split, Culture/Approach/Attitude row, alternating orange/deep-purple Why Choose blocks, About history card, Careers 3-column layout (fixing `into@brandex.pk` typo to `info@brandex.pk`), Contact 6 offices with Xi'an WeChat `15609275637` and Google Maps links, restored `/faq` page, Privacy Policy, and Terms & Conditions.
- Test-only preview forms with manual WhatsApp/email handoff.
