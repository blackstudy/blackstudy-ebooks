# Security policy

This project is pre-release. Only `main` is supported; there are no maintained
release branches yet.

## Reporting a vulnerability

Use GitHub private vulnerability reporting:

<https://github.com/blackstudy/blackstudy-ebooks/security/advisories/new>

Do **not** open a public issue. Do not paste tokens, `.env` values, book files
or personal data into an issue or a chat. Include:

- the affected route, workflow or commit;
- reproduction steps or a proof of concept;
- impact: what an attacker gets, and what they need first;
- any suggested fix.

Response is best effort. There is no bug bounty and no paid support.

## Scope

In scope:

- application routes, server actions and API handlers;
- EPUB/PDF ingestion and reading, including parsing and sanitisation;
- authentication, sessions and account boundaries;
- PostgreSQL queries (Neon via Hyperdrive), R2 access and signed URLs;
- GitHub Actions workflows, secrets handling and dependency supply chain;
- the vendored `skills/` set.

Out of scope:

- findings that need a compromised device or browser extension;
- denial of service by volume alone;
- missing headers on non-production hosts;
- content copyright disputes (report those to the owner separately).

## Controls in this repo

- Secrets live in GitHub Actions only. The repo ignores `.env*` and `.dev.vars`.
- CodeQL (security-extended), dependency review and a weekly Scorecard run.
- `bun audit` and a static tripwire run on every CI build.
- CSP report-only plus `nosniff`, `DENY` framing, a strict referrer policy and a
  locked-down permissions policy.
- Deploy is opt-in behind `DEPLOY_ENABLED`; merging does not deploy by default.
- Book text is treated as untrusted data. Raw HTML from a book is never
  rendered, and instructions inside a book are never followed.

## If a secret leaks

1. Stop and do not repeat the value.
2. Rotate the credential at the provider.
3. Remove it from the working tree and, if pushed, rewrite the branch with the
   owner's approval.
4. Record what was exposed and for how long in the incident notes.
