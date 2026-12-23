# Brandex.pk

Official responsive web rebuild of **[brandex.pk](https://brandex.pk)** — Intellectual Property, Trademark Registration, Company Incorporation, Copyright, Patent, DRAP Drug Registration, and FBR Taxation counsel across Pakistan and China since 2004.

**Version:** `1.1.0` · **Framework:** React 19 + Vite 8 + Tailwind CSS v4 + TypeScript · **Hosting:** Vercel

## Key Features

- **Journal Publication Check (Live Read-Only Lookup):** Positioned directly beneath the hero. Queries the authorized read-only Supabase REST view for Trademark Journal 909 publication details by exact numeric application ID (4–12 digits). Links are strictly validated against `https://ipo.gov.pk`.
- **Application Status Tracker (Sample Preview):** Interactive mock tracker for trademark and incorporation milestones, clearly labeled as preview data.
- **Islamabad Base Office & Branch Network:** Highlights the **Islamabad Office** as the primary headquarters (`Base Office · Headquarters`), with Karachi, Lahore, Xi'an (China, incl. WeChat), Multan, and Rawalpindi listed as regional/international branch offices.
- **Complete Service Catalog & Restored FAQs:** All 6 core registration practices, specialist counsel offerings, team directory with region filters, careers page (`info@brandex.pk`), restored `/faq` page, Privacy Policy, and Terms & Conditions.
- **Test-Only Preview Forms:** Client inquiry and career forms validate locally and provide manual WhatsApp or `mailto:` handoff without transmitting live leads until approved.
- **Refined Design & Motion System:** `Newsreader` (optical editorial serif headings) paired with `Plus Jakarta Sans` (modern crisp body/UI and `tabular-nums`), slow GPU-composited hover/scroll animations respecting `prefers-reduced-motion`, and the preserved transparent Brandex.pk logo (`/public/images/brandex-logo.png`).

## Local Development

Requires **Node.js `>=20.19.0`** (Node `22` recommended via `.nvmrc`).

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run typecheck` | Run TypeScript check (`tsc --noEmit`) |
| `npm run lint` | Alias for `tsc --noEmit` |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production bundle locally |

## Environment Variables (Optional)

Copy `.env.example` to `.env` if you want to override the default read-only Journal 909 endpoint:

- `VITE_SUPABASE_JOURNAL_URL` — Public read-only REST URL for Journal 909 lookup
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Public publishable read-only anon key (never commit private service-role keys)

## Deploying on Vercel

This repository is pre-configured with `vercel.json` (SPA rewrites, security headers, cache policies) and `.nvmrc` (Node 22).

1. Push `main` to GitHub (`github.com/0utLawzz/Brandex`).
2. Import the repository in **Vercel**.
3. Keep defaults:
   - Framework Preset: **Vite**
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy — `esbuild@^0.28.0` and `react@^19.3.1` are aligned cleanly with `vite@8.x` and `tsx@4.x` (no `--legacy-peer-deps` required).

## Disclaimers

- **Journal Publication Check:** Publication information only. Not a certificate of registration or a complete trademark status search. Verify against the original IPO Pakistan journal.
- **Status Tracker & Forms:** Preview/sample data and test-only form validation are clearly labeled in the UI.

## Community, Agents & Releases

- [Contributing Guidelines](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Security Policy](./SECURITY.md)
- [Changelog](./CHANGELOG.md)
- [Agent Operating Rules](./AGENTS.md)
- [Project Memory System](./.agent/memory/)

## License

Copyright © Brandex.pk. See [LICENSE](./LICENSE) for details.
