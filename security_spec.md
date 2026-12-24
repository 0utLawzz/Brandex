# Security Specification — Brandex.pk Internal Backend & Lookup Databases

## 1. Data Invariants
1. **Default Deny:** Every Firestore path outside `/admins`, `/journalRecords`, and `/statusRecords` is denied for all reads and writes.
2. **Exact-ID Public Lookup (Anti-Scraping):** Public visitors may call `get` ONLY on a single valid document ID in `/journalRecords/{applicationNumber}` (4–12 digits) or `/statusRecords/{trackingId}` (`TM-YYYY-XXXXXX` / `CP-YYYY-XXXXX`). `list` queries are strictly blocked for non-admins so the database cannot be dumped or enumerated.
3. **Zero PII in Public Lookup Collections:** Neither `journalRecords` nor `statusRecords` allows email, phone, CNIC, home address, or client contact fields (enforced by `hasOnly(...)`).
4. **Strict Admin Gate:** Only users with `request.auth != null`, `request.auth.token.email_verified == true`, AND either the bootstrapped owner email (`brandex004@gmail.com`) or a trusted document in `/admins/$(request.auth.uid)` may `list`, `create`, `update`, or `delete` records.
5. **External Link Safety:** `journalRecords.sourceUrl`, when provided, must strictly match `^https://([a-zA-Z0-9-]+\.)*ipo\.gov\.pk/.*$`.
6. **Temporal & Identity Integrity:** `updatedBy` must equal `request.auth.uid`, and `updatedAt` (or `createdAt` on `/admins`) must equal `request.time`.
7. **4-Stage Tracker Bounds:** `statusRecords.currentStage` must be an integer between `1` and `4`, and `statusRecords.milestones` must be a bounded list of size `4` whose first entry is a map.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return `PERMISSION_DENIED`)
1. Unauthenticated `list` on `/journalRecords` (database scraping attempt).
2. Unauthenticated `list` on `/statusRecords` (tracking ID enumeration attempt).
3. Unauthenticated `create` on `/journalRecords/659022`.
4. Signed-in non-admin `create` on `/statusRecords/TM-2025-648120`.
5. Spoofed admin email (`email == "brandex004@gmail.com"`, `email_verified == false`) attempting `write` on `/journalRecords`.
6. Self-escalation: non-admin attempting `create` on `/admins/{ownUid}` with `role: "admin"`.
7. Shadow field injection: admin creating `journalRecords/123456` with extra key `"isVerified": true`.
8. Malicious PDF link: admin saving `sourceUrl: "javascript:alert(1)"` or `"https://evil.example/fake.pdf"`.
9. ID poisoning: `get` or `create` on `/journalRecords/../../etc/passwd` or 500-char ID string.
10. Stage shortcutting / type poisoning: `currentStage: 99` or `"four"` on `/statusRecords/TM-2025-648120`.
11. Unbounded array attack: `milestones` with `100` items on `/statusRecords/CP-2025-10482`.
12. Fake client timestamp: `updatedAt` set to `"2020-01-01T00:00:00Z"` instead of `request.time`.

## 3. Red Team Audit Summary
- **Identity Spoofing:** Blocked — `email_verified == true` required alongside email/doc check, and `updatedBy == request.auth.uid` enforced.
- **Shadow Updates:** Blocked — `hasAll`/`hasOnly` on create, `affectedKeys().hasOnly(...)` + `isValid*` on update.
- **Query Scraping:** Blocked — `allow list` strictly requires `isAdmin()`.
- **Resource Poisoning:** Blocked — strict regex `isValidId` / `isValidTmId` / `isValidTrackingId` and `.size()` caps on every string and list.
- **Value Poisoning on Updates:** Blocked — `isValidJournalRecord(incoming())` / `isValidStatusRecord(incoming())` wrap the entire `allow update` block.
- **Link Injection:** Blocked — `sourceUrl` restricted to `https://*.ipo.gov.pk/...` and `logoUrl` restricted to `https://...` (or empty string).
