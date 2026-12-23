# Release & Memory Maintenance Process

Every meaningful PR or release should keep code, changelog, and memory in sync:

1. **Version Bump (`package.json`):**
   - Patch (`1.1.x`): bug fixes, copy edits, CSS polish, dependency patches.
   - Minor (`1.x.0`): new features, widgets, major layout/SEO upgrades.
   - Major (`x.0.0`): breaking architecture or live backend migration.
2. **Update `CHANGELOG.md`:**
   - Record changes under `[Unreleased]` or a dated release heading (`## [X.Y.Z] - YYYY-MM-DD`) using Keep a Changelog sections (`Added`, `Changed`, `Fixed`, `Security`).
3. **Update `.agent/memory/`:**
   - Add an ADR in `decisions.md` for architecture, dependency, or policy shifts.
   - Update `architecture.md` when adding/removing routes, widgets, or static assets.
   - Update `constraints.md` if owner requirements add new guardrails.
4. **Verify Before Tagging/Merging:**
   - `npm run typecheck`
   - `npm run build`
   - Confirm Vercel preview deploys cleanly without `--legacy-peer-deps`.
