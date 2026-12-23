# Architectural Decision Records (ADRs)

## ADR-001: Preserve Original Transparent WordPress Logo
- **Status:** Accepted
- **Context:** Earlier JPEG conversion flattened white letters onto white. The live site uses a 130×50 transparent PNG with white lettering and an `#f15723` `®` mark.
- **Decision:** Keep `/public/images/brandex-logo.png` untouched and render header/footer on dark purple (`#1a1647` / `#181442`) surfaces. Use a matching geometric SVG solely for `/public/favicon.svg`.

## ADR-002: Public Read-Only Journal 909 Lookup with Strict Origin Validation
- **Status:** Accepted
- **Decision:** Query the owner-authorized read-only Supabase REST view directly from the client. Validate PDF links to require `https://ipo.gov.pk` origin and retain all publication-only disclaimers.

## ADR-003: Fix Vercel `npm install` `ERESOLVE` by Aligning `esbuild` & `react`
- **Status:** Accepted (`v1.1.0`)
- **Context:** Vercel failed with `ERESOLVE`: `package.json` pinned `esbuild@^0.25.0`, conflicting with `vite@8.4.5` (`peerOptional esbuild: ^0.27.0 || ^0.28.0`) and `tsx@4.21.0` (`esbuild: ~0.28.0`). `react-dom@19.3.1` also required `react@^19.3.1`.
- **Decision:** Bump `esbuild` to `^0.28.0`, `react`/`react-dom` to `^19.3.1`, pin Node 22 via `.nvmrc`, and add `engines.node >=20.19.0`. No `--legacy-peer-deps` workaround needed.

## ADR-004: Islamabad Office Designated as Base Office (Headquarters)
- **Status:** Accepted (`v1.1.0`)
- **Decision:** Moved `isHeadOffice: true` from Rawalpindi to **Islamabad** (`1st Floor, Abdullah Plaza, Ghauri Garden, Islamabad`). Islamabad is showcased in a featured dark-purple HQ card; Karachi, Lahore, Xi'an, Multan, and Rawalpindi are styled as standard Branch Offices. Footer updated to match.

## ADR-005: Executive Font Pairing & Slow Reduced-Motion-Safe Animations
- **Status:** Accepted (`v1.1.0`)
- **Decision:** Upgraded from `Marcellus` + `Lora` + `Rubik` to **`Newsreader`** (optical serif headings) + **`Plus Jakarta Sans`** (clean body, UI, tabular figures). Slowed cubic-bezier reveal/hover transitions (`cubic-bezier(0.16, 1, 0.3, 1)`) for a calm, refined brand feel while keeping full `prefers-reduced-motion` safety.

## ADR-006: Site Email Routing with CC to `net2outlawzz@gmail.com`
- **Status:** Accepted (`v1.1.0`)
- **Decision:** Updated `CONTACT_INFO.emailHref` to `mailto:info@brandex.pk?cc=net2outlawzz@gmail.com` and added a pre-filled Email handoff button in `InquiryForm.tsx`. Note: Server-side inbox forwarding for mail sent externally to `info@brandex.pk` requires mail-host/DNS configuration outside this codebase.
