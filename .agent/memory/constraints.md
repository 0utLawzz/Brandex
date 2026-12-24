# Non-Negotiable Constraints & Guardrails

1. **Brand Logo:** Never modify, replace, or regenerate `/public/images/brandex-logo.png`.
2. **Wording:** Primary search CTA, heading, and tab must stay **Journal Check** (do not mention any specific journal number).
3. **Disclaimers:** Retain exact Journal Check disclaimers:
   - Publication information only.
   - Not a certificate of registration or a complete trademark status search.
   - Verify against the original IPO journal.
4. **URL Validation:** Only allow `https://ipo.gov.pk` PDF URLs inside the Journal Check widget.
5. **Preview Safety:**
   - Keep `StatusTracker` clearly labeled as sample/preview data.
   - Keep `InquiryForm` in test-only preview mode with manual WhatsApp / `mailto:` handoff until live backend approval.
6. **Office Hierarchy:** Islamabad (`Ghauri Garden`) is Base Office / Headquarters; all other 5 offices are normal Branch Offices. Keep Xi'an WeChat ID (`15609275637`).
7. **Email Hygiene:** Fixed legacy Careers typo (`into@brandex.pk` → `info@brandex.pk`). Every site `mailto:` link CCs `net2outlawzz@gmail.com`.
8. **QA Cleanups:** Never link `/hello-theme-2214/` or broken WordPress / `famefestkhi.com` URLs. Keep `/faq` working.
9. **Repo Privacy:** Never commit `.env`, WordPress backups, SQL dumps, or `public/assets/aistudio/` attachments.
10. **AI Text Hygiene:** Avoid committing generated images containing distorted/misspelled text.
