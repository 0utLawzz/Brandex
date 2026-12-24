# Contributing to Brandex.pk

Thank you for contributing to the Brandex.pk web repository. Please follow these guidelines to keep the site accurate, fast, accessible, and consistent with the firm's brand standards.

## Development Workflow

1. Create a feature or fix branch from `main`:
   ```bash
   git checkout -b feat/your-short-description
   ```
2. Install dependencies with Node 22 (`.nvmrc`):
   ```bash
   npm install
   ```
3. Make focused, minimal changes following our [Agent & Engineering Rules](./AGENTS.md).
4. Verify before pushing:
   ```bash
   npm run typecheck
   npm run build
   ```
5. Open a Pull Request using the repository template.

## Commit & Release Conventions

We follow [Conventional Commits](https://www.conventionalcommits.org/) and [Semantic Versioning](https://semver.org/):

- `feat:` new user-facing capability (minor bump)
- `fix:` bug or deployment fix (patch bump)
- `style:` typography, motion, or layout polish (patch bump)
- `docs:` documentation, community guidelines, or memory updates
- `chore:` build tooling, dependencies, or CI changes

Whenever shipping changes:
- Update the `[Unreleased]` section of [`CHANGELOG.md`](./CHANGELOG.md) (or cut a versioned release and bump `package.json`).
- Record significant architecture or policy decisions in [`.agent/memory/decisions.md`](./.agent/memory/decisions.md).

## Non-Negotiable Brand Guardrails

- **Logo:** Never redraw, regenerate, or replace `/public/images/brandex-logo.png`.
- **Base Office:** Islamabad (`Ghauri Garden`) is the Base Office / Headquarters; all other offices are Branch Offices.
- **Journal Check Wording:** Keep the label **Journal Check** (do not mention a specific journal number) and preserve its exact disclaimers and `https://ipo.gov.pk` URL validation.
- **Privacy & Security:** Never commit `.env` files, private archives, database dumps, screenshots, or service-role keys.
