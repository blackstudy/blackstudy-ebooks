# Security review 0001: foundation

**Date:** 2026-12-09 · **Scope:** initial repo scaffold, CI/CD, skills, docs ·
**Reviewer:** agent review plus automated checks, not a third-party audit

## Assets

- The public repo and its `main` branch.
- GitHub Actions secrets that will hold the Cloudflare token and account ID.
- The future PostgreSQL database (Neon, through Hyperdrive), R2 bucket and
  user reading data.
- The deploy workflow, which can publish a Worker.

## Controls in place

| Area | Control | Evidence |
|---|---|---|
| Secrets | `.env*`, `.dev.vars` ignored; scanner blocks token patterns | `.gitignore`, `scripts/security-scan.mjs` |
| CI | Lint, typecheck, audit, unit tests, docs check, build on every PR | `.github/workflows/ci.yml` |
| Supply chain | Dependabot for bun and Actions; dependency review on PRs | `.github/dependabot.yml`, `security.yml` |
| Static analysis | CodeQL security-extended; weekly Scorecard | `security.yml` |
| HTTP | CSP report-only, `nosniff`, `DENY`, strict referrer, permissions policy | `next.config.ts` |
| Deploy | Opt-in behind `DEPLOY_ENABLED`; no secrets set | `deploy.yml` |
| Content | No copyrighted book text in the repo; untrusted book text rule in AGENTS.md | `AGENTS.md` |
| Skills | Every vendored skill has a license file and a registry entry | `skills/registry.json` |

## Findings

No blocking findings for a foundation with no auth, upload or database yet.

Open items, all tracked:

1. **Admin access gap.** The working account has Write, not Admin. Actions
   secrets and branch protection cannot be set until the owner grants Admin or
   sets them directly.
2. **CSP is report-only.** Next injects inline bootstrap scripts. Enforce with
   nonces before the reader handles untrusted books.
3. **No auth yet.** The auth decision is open in `docs/architecture.md`; do not
   ship account data before it is closed.
4. **No ingest path yet.** EPUB/PDF sanitisation, zip-bomb limits and R2 signed
   URLs are specified but not implemented.
5. **Deploy credentials.** Cloudflare secrets are absent, so `deploy` is
   skipped. Do not set them without owner approval.

## Checks run

First full `bun run verify` on 2026-12-09:

- `bun run lint`: passed.
- `bun run typecheck`: passed (Wrangler types generated first).
- `bun run security:scan`: 16 files, passed.
- `bun run security:audit`: 0 vulnerabilities across 683 packages.
- `bun run test`: 6 tests pass, 13 assertions.
- `bun run docs:check`: 13 files, passed.
- `bun run build`: 7 routes, Next.js 16.4.6 with Turbopack.
- Manual review: workflows use least privilege; no secret literals; no
  `dangerouslySetInnerHTML`; no dynamic code execution; no wildcard CORS.

## Result

**Pass with open items** for a public foundation. Re-review before the first
auth route, the first upload path, and the first production deploy.
