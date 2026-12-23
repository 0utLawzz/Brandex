# Project Architecture Memory

- **Repository:** `github.com/0utLawzz/Brandex`
- **Current Version:** `1.1.0`
- **Stack:** React 19.3, TypeScript 7, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Hosting:** Vercel (`vercel.json`, Node 22 via `.nvmrc`)

## Routing
- Hash-based SPA routing (`#/...`) in `src/App.tsx` with dynamic per-route SEO metadata updates (`document.title`, `meta[name="description"]`, `og:*`, `twitter:*`, canonical link).
- Routes: `/`, `/about`, `/services`, `/services/:slug`, `/team`, `/careers`, `/faq`, `/contact`, `/privacy-policy`, `/terms-conditions`.
- Anchor scrolling supports deep links such as `#journal-publication-check` and `#status-tracker`.

## Key Components
- `src/components/Header.tsx` — Sticky 3-zone navbar with preserved PNG logo, Services dropdown, animated underline hover, and `Journal Publication Check` CTA.
- `src/components/Footer.tsx` — Dark footer with **Base Office · Islamabad** address, phones, CC-enabled email link, services, firm links, and legal routes.
- `src/components/TrademarkSearchSection.tsx` — Live read-only Journal 909 Supabase REST lookup, Nice Classes tab, and IPO Fee Estimator.
- `src/components/StatusTracker.tsx` — Interactive mock Trademark & Incorporation milestone tracker (preview/sample data).
- `src/components/PlatformShowcase.tsx` — Auto-advancing (reduced-motion & hover-paused) slide presentation of core site capabilities.
- `src/components/InquiryForm.tsx` — Test-only validation form with manual WhatsApp and pre-filled Email (`info@brandex.pk` CC `net2outlawzz@gmail.com`) handoff.
- `src/components/Reveal.tsx` — `IntersectionObserver` scroll reveal wrapper paired with CSS transitions in `src/index.css`.

## Static & SEO Assets
- `public/images/brandex-logo.png` — Exact original transparent WordPress logo (130×50 RGBA).
- `public/images/og-brandex.jpg` — OpenGraph / Twitter social card image (16:9).
- `public/favicon.svg` — Square brand monogram favicon matching `#231e5c` + `#f15723`.
- `public/robots.txt`, `public/sitemap.xml`, `public/site.webmanifest` — Search & installability metadata.
- `index.html` — Schema.org JSON-LD (`LegalService` + `WebSite`), OpenGraph, Twitter cards, Google Fonts.
- `vite.config.ts` — Includes `copy-unbundled-src-assets` plugin to copy `src/assets/` into `dist/src/assets/` during builds.

## Data Source
- `src/data/brandexData.ts` holds all copy, `OFFICES` (Islamabad HQ + 5 branches), `SERVICES`, `TEAM_MEMBERS`, `FAQS`, `MOCK_TRACKING_RECORDS`, `CONTACT_INFO`, and `JOURNAL_ENDPOINT` (supports optional `VITE_SUPABASE_JOURNAL_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` env overrides).
