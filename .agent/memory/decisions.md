# Architectural Decision Records (ADRs)

## ADR-001: Preserve Original Transparent WordPress Logo
- **Status:** Superseded by ADR-008 (`v1.2.1`)
- **Context:** Earlier JPEG conversion flattened white letters onto white. The legacy live site used a 130×50 transparent PNG with white lettering and an `#f15723` `®` mark.
- **Decision:** Kept `/public/images/brandex-logo.png` untouched on dark purple (`#1a1647` / `#181442`) surfaces until the high-resolution original artwork was supplied.

## ADR-002: Public Read-Only Journal Check with Strict Origin Validation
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

## ADR-007: Internal Firestore Backend & 4-Stage Status Tracker (`#/admin`)
- **Status:** Accepted (`v1.2.0`)
- **Decision:** Provisioned Firebase Firestore + Google Sign-In (`brandex004@gmail.com` initial owner + `/admins/{uid}` staff directory) so Brandex.pk can manage `journalRecords` and 4-stage `statusRecords` (`TM-` & `CP-` IDs) directly without exposing a server or private secrets. Public visitors are restricted to exact-ID `get` lookups (no `allow list` scraping) and zero-PII documents. Internal `journalRecords` take priority with graceful fallback to the authorized read-only Supabase REST endpoint.

## ADR-008: Original High-Res Purple/Orange Logo & High-Contrast Surfaces
- **Status:** Accepted (`v1.2.1`)
- **Context:** The owner supplied the original high-resolution transparent logo (`1024×1024` RGBA featuring `#601fe4` purple lettering and `#ff5b00` orange `R` circle).
- **Decision:** Cropped excess transparent padding and removed stray white upper ghost fragments cleanly into `/public/images/brandex-logo.png` (`946×280` RGBA) without redrawing any shape or hue. Switched the sticky `Header` (and mobile drawer) to a crisp white surface (`7.46:1` contrast) and mounted the logo on a white rounded plate inside the dark `#181442` Footer. Synced `public/favicon.svg`, `public/site.webmanifest`, and `@theme` tokens.

## ADR-009: Dynamic Pages/Services CMS, Write-Only Client Inbox & Status Linking
- **Status:** Accepted (`v1.3.0`)
- **Decision:** Extended Firestore and `#/admin` with `cmsServices`, `pageSections`, and `inquiries` (write-only public `create`, strictly admin-only `get`/`list`/`update`/`delete`; bracket notation `data['service']` avoids Firestore reserved-keyword collisions). Built-in services remain bundled so the site works offline or before seeding. Added `#/track/:id` deep-linking and optional `linkedJournalAppNo` on `statusRecords` so staff can link tracker cards directly to Journal Check entries.

## ADR-010: Switch Supabase Fallback Host Without Reusing Old Publishable Key
- **Status:** Accepted (`v1.3.0`)
- **Decision:** Updated default `JOURNAL_ENDPOINT.url` to `https://pzziahpeztzdgtwohbio.supabase.co/rest/v1/brandex_journal_lookup_demo` and cleared the old project's publishable key so `anonKey` reads strictly from `VITE_SUPABASE_PUBLISHABLE_KEY` (skipping the REST fallback cleanly when unset).
