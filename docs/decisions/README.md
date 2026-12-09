# Decisions

**Status:** Accepted · **Updated:** 2026-12-09

Every choice that is expensive to reverse gets a numbered ADR here: stack,
data model, auth, storage, cost and anything that changes how a deploy or a
security boundary works. Code shows what we built; these files say why, and
what we would have to believe to change it.

## Index

| ADR | Decision | Status |
|---|---|---|
| [0001](0001-stack.md) | Mirror the BlackStudy stack and stay on free tiers | Accepted |
| [0002](0002-untrusted-book-text.md) | Book text is untrusted data | Accepted |
| [0003](0003-postgres.md) | PostgreSQL on Neon, through Cloudflare Hyperdrive | Accepted |
| [0004](0004-pdfjs.md) | Mozilla PDF.js for the PDF reader | Accepted |
| [0005](0005-readium-locator.md) | Readium Locator for every position | Accepted |
| [0006](0006-vector-search.md) | pgvector and Workers AI embeddings for search | Accepted |
| [0007](0007-queues.md) | Cloudflare Queues for ingest and embeddings | Accepted |

## Writing one

1. Copy the shape from the nearest ADR: Context, Decision, Consequences.
2. Number it with the next free four-digit prefix.
3. Add a row to the index table above.
4. Link it from the code or doc it governs.
5. Open a PR with `docs:` prefix.

Rules:

- Never edit an accepted ADR to change its meaning. Write a new one and mark the
  old one **Superseded** with a link.
- Record the free-tier limit or the cost when the decision touches money.
- Record the rollback when the decision touches deployment.
- An ADR with no consequences section is a wish, not a decision.
