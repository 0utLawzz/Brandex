# AGENTS.md — Brandex.pk Coding Agent Rules

This file guides AI coding agents and automated contributors working in the **Brandex.pk** repository (`github.com/0utLawzz/Brandex`).

## Read Memory First

Before planning or editing code, read the persistent project memory under `.agent/memory/`:
1. `.agent/memory/architecture.md` — Tech stack, routing, widgets, SEO, and Vercel pipeline.
2. `.agent/memory/decisions.md` — Architectural Decision Records (ADRs) explaining *why* choices were made.
3. `.agent/memory/constraints.md` — Non-negotiable brand, security, legal, and content guardrails.
4. `.agent/memory/release-process.md` — Semantic versioning, `CHANGELOG.md`, and memory update workflow.

## Core Operating Rules

1. **Preserve the Original Logo:** Never redraw, regenerate, or replace `/public/images/brandex-logo.png` (`946×280` transparent RGBA, `#601fe4` purple + `#ff5b00` orange `R`). Keep white/light backing behind the logo (white Header, rounded white plate inside the dark Footer) for WCAG AAA contrast.
2. **Islamabad Is Base Office (HQ):** `Islamabad` (`1st Floor, Abdullah Plaza, Ghauri Garden, Islamabad`) must remain highlighted as `isHeadOffice: true` (`Base Office · Headquarters`). Karachi, Lahore, Xi'an (China), Multan, and Rawalpindi are normal `Branch Office` locations.
3. **Email Routing Convention:** All site `mailto:` links go through `CONTACT_INFO.emailHref` (`mailto:info@brandex.pk?cc=net2outlawzz@gmail.com`). Server-side mailbox forwarding must be configured outside the repo at the mail host.
4. **Journal Check Integrity:**
   - Keep the UI wording strictly **Journal Check** (never mention a specific journal number).
   - Query only the public read-only Supabase REST view (`brandex_journal_lookup_demo`).
   - Strictly validate PDF links to originate from `https://ipo.gov.pk`.
   - Keep the reserved `250×250` logo slot (hidden when missing) and exact disclaimer lines.
5. **No Live Submissions Without Approval:** Status Tracker uses clearly labeled sample data (`MOCK_TRACKING_RECORDS`). Forms validate locally in preview/test mode and hand off manually via WhatsApp or `mailto:`.
6. **Design & Motion Standards:**
   - Fonts: `Newsreader` (display/headings) + `Plus Jakarta Sans` (body/UI/tabular-nums).
   - Palette: `#231e5c` (deep purple), `#ed791f` / `#f15723` (orange), `#f5f3fa` (lavender surface), `#e4dfef` (border).
   - Animations must remain slow, restrained, GPU-composited, and fully disabled under `prefers-reduced-motion: reduce`.
7. **Dependency Hygiene for Vercel:** Keep `esbuild` aligned with `vite@8.x` and `tsx@4.x` (`^0.28.0`) and `react`/`react-dom` aligned (`^19.3.1`). Never solve conflicts with `--legacy-peer-deps`.
8. **Zero Secrets & Clean Git:** Never commit `.env` files, database dumps, private WordPress backups, or `public/assets/aistudio/`.

## Required Verification Before Completing Changes

```bash
npm run typecheck
npm run build
```

Update `CHANGELOG.md` (and `.agent/memory/` for new decisions or constraints) on every meaningful change.
