# 0003. PostgreSQL on Neon, through Cloudflare Hyperdrive

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** the database line of [0001](0001-stack.md)

## Context

The shelf, progress and annotations are relational: a work has editions, an
edition has assets, an asset has chapters, a user has progress and notes. D1
would work, but it is SQLite with its own type and migration quirks, and the
team's SQL, tooling and future auth all assume Postgres. The product budget is
₹0, so any database must have a permanent free tier with no card.

## Decision

- **PostgreSQL on Neon**, Free plan.
- **Cloudflare Hyperdrive** in front of it, so the Worker gets pooling and
  query caching without a per-request TCP handshake.
- **Drizzle** for schema and queries, migrations with `drizzle-kit`.
- Book files stay in R2. The database holds metadata, locators and annotations,
  never book bytes. Positions use the Readium Locator model (amended by
  [0005](0005-readium-locator.md)).

### The ₹0 evidence

| Piece | Free allowance | Source |
|---|---|---|
| Neon Free | 100 CU-hours/project, 1 GB storage, 5 GB egress, 100 projects, no card, permanent | <https://neon.com/pricing> |
| Hyperdrive | Included in Workers Free: 100,000 queries/day | <https://developers.cloudflare.com/hyperdrive/platform/pricing/> |
| Workers Free | 100,000 requests/day | Cloudflare Workers pricing |
| R2 Free | 10 GB storage, egress free | Cloudflare R2 pricing |

Ceilings worth stating out loud:

- 100 CU-hours/month at the 0.25 CU floor is about **13 hours of active
  compute per day**. Scale-to-zero after 5 minutes idle is what makes this
  enough for a small catalogue.
- 100,000 Hyperdrive queries/day at 3–8 queries per page view is roughly
  **12,000–33,000 page views/day**.
- 1 GB of Postgres storage is metadata only. If book bytes ever land in
  Postgres, the design is wrong.

## Consequences

Easier: real joins, `uuid`, `timestamptz`, `numeric`, partial indexes, and one
SQL dialect for local development and production. Neon branches give a staging
database and a cheap rollback for a destructive migration. Drizzle works the
same way it would have on D1.

Harder: a second vendor and a second secret. Local development needs a Neon
branch or a local Postgres, not a file. Hyperdrive binds the Worker to
Cloudflare; moving hosts means rethinking the pooler. Cold starts add a few
hundred milliseconds on the first query after idle.

Free-tier failure mode: when Neon exhausts 100 CU-hours or 5 GB egress, that
project's compute suspends until the next billing period. When Hyperdrive hits
100,000 queries in a day, further queries fail. Both are visible failures, not
surprise bills — that is the point. If the product outgrows them, stop and ask;
do not upgrade the plan.

Revisit if: the free compute cannot hold a class-sized cohort, or a paid domain
and auth change the hosting decision. That needs a new ADR.
