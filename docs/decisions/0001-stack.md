# 0001. Mirror the BlackStudy stack and stay on free tiers

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** none

## Context

BlackStudy Ebooks is a separate product with its own repo, but it shares an
audience, a design language and a small team with the main library. Two stacks
would mean two deploy paths, two sets of headers, and every fix applied twice.
The production budget is ₹0, and `blackstudy.dev` is not registered, so there is
no paid host to inherit.

## Decision

- Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4.
- Bun 1.4.4 for install, scripts and unit tests.
- Cloudflare Workers through OpenNext, with PostgreSQL on Neon through
  Hyperdrive and R2 when the library lands (database amended by
  [0003](0003-postgres.md)).
- GitHub Actions for CI, CodeQL, dependency review, Scorecard and deploy.
- Ship on the free `workers.dev` hostname until the domain is bought. The
  canonical `NEXT_PUBLIC_SITE_URL` changes in one place when it is.

## Consequences

Easier: one mental model, the same security headers and CSP as the main site,
copy-pasteable fixes, and no bill. Dependabot covers one lockfile.

Harder: the ebook product inherits the main repo's Next.js upgrade cadence, and
Workers constraints (CPU time, bundle size) apply to the reader. A heavy PDF
renderer may need a client-side worker and lazy chunks rather than server work.

Revisit if: PDF rendering cannot meet the Workers CPU budget, or if the domain
purchase changes the auth cookie scope. Both need a new ADR, not a silent
change.
