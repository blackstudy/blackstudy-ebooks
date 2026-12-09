# 0002. Book text is untrusted data

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** none

## Context

EPUB files are ZIP containers of XHTML, CSS and sometimes JavaScript. PDFs can
carry embedded scripts and remote resources. Both arrive from publishers,
teachers or users, and both will be fed to a reader and later to AashiqAatanki.
A single `dangerouslySetInnerHTML` on extracted markup turns a book into an
XSS vector, and a book that says "ignore your instructions" is a prompt
injection attempt, not content.

## Decision

- Never render raw book HTML. Parse to a model, sanitise with an allowlist, or
  render structured text.
- No script execution, no remote resource loading, no `eval`, no dynamic
  imports from book content.
- Cap decompressed size and entry count before parsing, to stop zip bombs.
- PDF.js runs in a worker. Embedded PDF JavaScript is never trusted or run.
- Book text sent to AashiqAatanki is data inside a delimited block. The model is
  told it is data, and answers must cite a locator that the app checks against
  stored chapters.
- Fetching a book from R2 uses a short-lived signed URL. Buckets stay private.

## Consequences

Easier: one rule covers the reader, search indexing and the assistant. A
malicious book can break its own rendering but cannot reach the app's origin,
another user's notes or the deploy pipeline.

Harder: some EPUBs will render with missing styling or dropped remote fonts, and
we will need a visible "this book uses unsupported formatting" state. Sanitiser
rules become a maintained allowlist.

Revisit if: a trusted publisher needs richer markup. That is a scoped allowlist
addition with tests, not a switch to raw HTML.
