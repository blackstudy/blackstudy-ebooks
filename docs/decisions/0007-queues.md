# 0007. Cloudflare Queues for ingest and embeddings

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** none

## Context

Ingesting a book means download, container validation, chapter extraction,
chunking, embedding and indexing. That is too slow and too failure-prone to run
inside the upload request: a 300-page PDF can take minutes, Workers AI calls
can fail, and a retry must not duplicate chunks. The upload response should be
"queued", not "wait 90 seconds".

Cloudflare Queues is on the Workers Free plan: 10,000 operations/day, 24-hour
message retention, 10,000 queues, 128 KB messages.

## Decision

- One queue for ingest work: `ebooks-ingest`, plus `ebooks-ingest-dlq`.
- **Messages carry IDs only**: `{ kind, assetId, chapterId?, cursor? }`. Never
  book bytes, never a signed URL (they expire), never user notes.
- Pipeline:
  1. `extract` — validate the R2 object, write `works`/`editions`/`assets`/
     `chapters`, then enqueue one `embed` message per chapter batch.
  2. `embed` — embed up to 32 chunks, upsert into `chunks`, enqueue the next
     cursor. Small messages, bounded CPU per invocation.
  3. `finalize` — flip `assets.status` to `ready` when the last batch lands.
- Asset status: `pending → processing → ready | failed`. A failure keeps the
  last error and the attempt count.
- Idempotency: `asset_id + sha256 + chunk ordinal` is the upsert key. A retry
  overwrites, it does not duplicate.
- Retries: 3, then the dead-letter queue. Inspect the DLQ by hand; do not
  auto-replay a poison message.
- Reconcile: a daily cron scans `assets` stuck in `pending`/`processing` for
  more than 15 minutes and re-enqueues them. The 24-hour free retention means a
  long consumer outage loses messages, not data.
- Progress writes from the reader stay synchronous. Queues are for background
  work only, never for saving a reading position.

## Cost and limits

- 3 operations per message (write, read, delete). 10,000 ops/day ≈ 3,300 jobs.
  A 200-page book is roughly 60 jobs, so about **55 books/day** on the free
  tier. Reindexing the whole catalogue is a planned, off-peak job.
- 128 KB message limit is irrelevant because messages are IDs.
- 24-hour retention is the real failure mode: monitor queue depth and DLQ
  count, not just Worker errors.
- Consumer CPU defaults to 30 seconds. Batch embeddings in slices of 32 and
  re-enqueue rather than raising the limit.

## Consequences

Easier: the upload route returns in one request; failures retry without
duplicating rows; a big book is processed in slices that fit the free CPU
budget; the DLQ gives a place to look when something is poisoned.

Harder: two new moving parts (producer, consumer) and a status machine to
test. Local development needs a queue simulation or `wrangler dev` with
`--remote`. Ordering is not guaranteed, so `finalize` must tolerate batches
arriving out of order.

Revisit if: queue operations become the bottleneck, or ingestion needs
multi-step human approval. Workflows would be the next candidate, but only if
it stays on a free tier.
