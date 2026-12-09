# 0006. Vector search with pgvector and Workers AI embeddings

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** none

## Context

AashiqAatanki has to find the three paragraphs in *this* book that answer a
student's question, including when the question is in Hindi and the book is in
English. Keyword search alone misses paraphrases; a hosted vector database
( Pinecone, Qdrant Cloud, Weaviate ) adds a vendor and, on the free tiers, a
card or a hard project cap. The database is already PostgreSQL, and pgvector is
available on Neon Free.

## Decision

- **Store vectors in Postgres** with the `vector` extension, column
  `vector(1024)`, cosine distance, HNSW index.
- **Embed with `@cf/baai/bge-m3`** on Workers AI: multilingual, 60k-token
  context, 1,024 dimensions, zero data retention. Pinned model ID; assert the
  returned dimension at runtime and fail the job if it is not 1024.
- **Chunking**: by chapter first, then 450–600 words with 60-word overlap.
  Each chunk keeps its Readium Locator, asset id, chapter id and ordinal.
- **Retrieval**: embed the question, `ORDER BY embedding <=> $1` filtered by
  `asset_id`, top 8, then drop chunks below a cosine-similarity floor. Answers
  must cite the chunk's locator.
- **Fallback**: Postgres full-text (`websearch_to_tsquery`) over the same chunk
  text when the embedding call fails or the daily neuron budget is spent.
- **Never embed**: another user's notes, emails, or files the reader has no
  right to serve.

Table:

| Column | Type | Notes |
|---|---|---|
| `id` | `uuid` | Primary key |
| `asset_id` | `uuid` | Filter key, indexed |
| `chapter_id` | `uuid` | Null for front matter |
| `ordinal` | `integer` | Order within the asset |
| `text` | `text` | 450–600 words |
| `locator` | `jsonb` | Readium Locator of the chunk start |
| `embedding` | `vector(1024)` | HNSW, cosine |
| `model` | `text` | `@cf/baai/bge-m3` |
| `created_at` | `timestamptz` | |

## Cost and limits

- Workers AI Free: 10,000 Neurons/day. `bge-m3` is 1,075 Neurons per million
  input tokens, so a 100,000-word book costs roughly 140 Neurons to embed once.
  The daily cap is not the constraint; the 1 GB database is.
- 1,024 floats × 4 bytes = ~4 KB per vector before index overhead. Budget
  **50,000 chunks** for the first catalogue (≈200 MB of vectors, ≈100 MB of
  text, plus the index), which leaves room inside 1 GB.
- One query embedding is a few dozen tokens. Retrieval cost is dominated by the
  Hyperdrive query, not the model.
- If a limit is hit: ingest stops, search falls back to full text, and the
  assistant says it is unavailable. No paid upgrade without permission.

## Consequences

Easier: one database, one backup, one migration story. Filtering by asset and
joining back to chapters is plain SQL. Hindi and English share one embedding
space.

Harder: HNSW build time and memory on a 0.25 CU Neon compute; index creation
must happen after bulk load, not per row. Changing the embedding model means a
full re-embed and a new column or table, so the model id is stored per row.
Chunk quality decides answer quality; bad chunking cannot be fixed by a better
prompt. Embeddings are derivative of the book text, so the same rights that
allow serving the book must allow storing its vectors.

Revisit if: recall is poor after chunk tuning, or pgvector on the free compute
cannot hold the catalogue. A dedicated vector service would need a new ADR and
a ₹0 path.
