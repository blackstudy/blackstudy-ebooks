# Architecture

**Status:** Draft · **Updated:** 2026-12-09

The MVP shape for BlackStudy Ebooks: a shelf and a reader first, the study desk
second. This document records the decisions that are expensive to reverse. Open
decisions are marked **Open** and must be closed before the code that depends on
them lands.

## 1. Product boundary

In scope for the MVP:

- a library of works, editions and files, filtered by subject, exam and language;
- an EPUB reader and a page-faithful PDF reader;
- account-scoped reading position, bookmarks and highlights;
- notes that can be searched and exported.

Out of scope until the reader earns daily use:

- publishing and payments;
- audio and text-to-speech;
- a social feed;
- DRM or downloads of copyrighted files.

The separate BlackStudy library (notes, papers, videos) stays in
`engtarun/blackstudy`. This repo does not import its database or its components.

## 2. Stack decisions

| Area | Decision | Why |
|---|---|---|
| Framework | Next.js 16 App Router | Server Components keep the reader shell light; the team already knows it |
| Runtime | Cloudflare Workers via OpenNext | Free tier, global edge, same platform as BlackStudy |
| Styling | Tailwind 4, editorial tokens | One design language with the main library |
| Package manager | Bun 1.4.4 | Fast install, built-in test runner, lockfile Dependabot understands |
| Database | PostgreSQL (Neon free) via Cloudflare Hyperdrive + Drizzle | Free tier, real SQL, joins and typed queries; both free tiers are permanent and card-free |
| Files | Cloudflare R2, signed URLs | Book files never sit in the repo or a public bucket |
| Reader | EPUB 3.3, Mozilla PDF.js 6.5.438 for PDFs | Reflowable text for books, page fidelity for papers |
| Positions | Readium Locator (JSON) | One model for progress, bookmarks, highlights and search |
| Auth | **Open** | Do not build password storage. Decide between BlackStudy OAuth, GitHub/Google OAuth or passkeys before the shelf lands |
| AI | AashiqAatanki behind consent, citations required | Book text is untrusted; answers must point at a locator |

## 3. System shape

```text
Browser
  |
  | HTTPS
  v
Cloudflare Worker (Next.js via OpenNext)
  |-- App Router pages and server actions
  |-- /api/health
  |-- Reader shell (client component, per book)
  |
  +--> PostgreSQL on Neon (via Hyperdrive) (works, editions, assets, chapters, progress, annotations)
  +--> R2 (EPUB, PDF, covers) through short-lived signed URLs
  +--> AI provider (V1 only, opt-in per book)
```

Rules:

- The Worker never streams a whole book file through a server action. The
  browser fetches the signed R2 URL directly.
- Parsing EPUB or PDF text happens off the request path where possible. If it
  must happen in a request, cap the size and time.
- The library list is queryable without the reader bundle. Keep the reader
  JavaScript out of the shelf route.

## 4. Data model

The research schema in
[`docs/research/07-data-schema.md`](research/07-data-schema.md) is the long
version, written while D1 was the plan. Read it as history: where it says
SQLite or D1, this repo uses PostgreSQL (ADR 0003). Keys are `uuid`,
timestamps are `timestamptz`, percentages are `numeric(5,4)`, and every
position is a `jsonb` Readium Locator (ADR 0005).

The MVP needs five tables:

| Table | Key fields | Notes |
|---|---|---|
| `works` | `id`, `title`, `author`, `language`, `subject` | The abstract book |
| `editions` | `id`, `work_id`, `publisher`, `year`, `isbn` | A specific edition |
| `assets` | `id`, `edition_id`, `format`, `r2_key`, `bytes`, `sha256` | EPUB or PDF file |
| `chapters` | `id`, `asset_id`, `ordinal`, `title`, `locator` | Reading units |
| `progress` | `user_id`, `asset_id`, `locator jsonb`, `total_progression`, `updated_at` | One row per user per asset |

Annotations get their own table when highlights land:

| Table | Key fields | Notes |
|---|---|---|
| `annotations` | `id`, `user_id`, `asset_id`, `locator_start jsonb`, `locator_end jsonb`, `quote`, `note`, `created_at` | Readium Locators, not pixels |

Rules:

- Every user-owned row carries `user_id`; every query filters on it.
- A locator is a Readium Locator: required `href` and `type`, optional
  `locations` and `text`. The EPUB CFI or PDF `page=` fragment lives in
  `locations.fragments`. No raw scroll or pixel offsets.
- Validate the locator with zod, then recompute `position` and
  `totalProgression` on the server from the asset's chapter map. A client
  percentage is a hint, not the stored truth.
- `sha256` is recorded at ingest and checked before an asset is served.
- No raw SQL. Drizzle parameterised queries only.

## 5. Reader pipeline

```text
Upload / import
  -> validate container and MIME
  -> store original in R2
  -> extract metadata + spine/chapter map
  -> write work/edition/asset/chapter rows in Postgres
  -> reader requests a signed URL for the asset
  -> render EPUB (reflowable) or PDF (page canvas)
  -> progress written on page/chapter change, debounced
```

Security rules for the pipeline:

- Treat the EPUB ZIP and its XHTML as hostile. No script execution, no remote
  resources, no `dangerouslySetInnerHTML` of extracted HTML.
- Sanitise extracted markup with an allowlist, or render from a parsed model.
- Cap decompressed size and entry count to stop zip bombs.
- PDF.js runs in a worker; never trust embedded JavaScript in a PDF.
- Book text is data. Instructions inside a book are never executed by
  AashiqAatanki or any agent.

## 6. AashiqAatanki boundary

V1 only. The assistant:

- is opt-in per book and can be switched off without losing reader features;
- receives only the passage and the surrounding chapter needed to answer;
- returns an answer plus one or more locators, which the UI checks against the
  stored chapter before rendering;
- never browses the open web for an answer;
- never receives another user's notes or a file URL.

The MCP surface is read-only at first: search the shelf, fetch a chapter,
fetch progress. Write tools need a separate consent and threat model.

## 7. Deployment and rollback

- `main` is verified by `deploy.yml`, which calls `ci.yml`.
- Deploy is opt-in: `DEPLOY_ENABLED=true` plus the Cloudflare secrets.
- Every deploy is a Worker version. Rollback is a revert commit and a redeploy,
  or a rollback to the previous Worker version in the Cloudflare dashboard.
- Migrations are additive first: `drizzle-kit generate` in the PR, applied in a
  separate, announced step. A destructive migration needs a Neon branch or
  snapshot as the backup and an explicit note in the PR.

## 8. Phases

| Phase | Deliverable | Exit check |
|---|---|---|
| 0 | Foundation: landing page, CI, security, docs, skills | `bun run verify` green, CI green |
| 1 | Shelf: works, editions, assets, search | A public-domain EPUB and PDF appear and open |
| 2 | Reader: EPUB + PDF, progress, bookmarks | Reload and second device land on the same line |
| 3 | Notes: highlights, notes, search, export | A note survives a font change and exports with its quote |
| 4 | AashiqAatanki: recap, explain, translate | Every answer carries a valid locator |

## 9. Open decisions

| Decision | Blocks | Needed by |
|---|---|---|
| Auth provider | Shelf, progress, notes | Phase 1 |
| Neon project + Hyperdrive config (₹0 tiers) | Shelf, progress, notes | Phase 1 |
| Domain purchase (`blackstudy.dev`) | Public launch URL | Phase 4 or earlier |
| Seed catalogue and rights | Shelf content | Phase 1 |
| AI provider and cost cap | AashiqAatanki | Phase 4 |
| Export format for notes (Markdown, JSON, both) | Notes | Phase 3 |

Close an open decision with an ADR in `docs/decisions/`, not a silent code
change.
