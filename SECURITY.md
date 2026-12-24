# Security Policy

## Supported Versions

Only the latest version deployed from `main` (currently `1.1.0`) receives security updates.

## Reporting a Vulnerability

Please **do not** open public GitHub issues for security vulnerabilities, exposed credentials, or legal-data integrity flaws.

Instead, email **info@brandex.pk** (CC: **brandex004@gmail.com**) with:
- A clear description of the vulnerability and reproduction steps
- Affected file, URL, or endpoint
- Potential impact and any suggested remediation

We aim to acknowledge reports within 48 hours and coordinate a fix promptly.

## Security Guardrails in This Repository

- **No Private Secrets:** Only public read-only configuration (`VITE_*`) may be bundled into client builds. Never commit `.env` files, database dumps, WordPress backups, or private keys.
- **Strict External Link Validation:** The Journal Check lookup widget strictly allows PDF links originating from `https://ipo.gov.pk`.
- **Safe Rendering:** React JSX escaping is used everywhere; avoid `dangerouslySetInnerHTML` for untrusted content.
- **HTTP Headers:** `vercel.json` sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, and `Permissions-Policy`.
