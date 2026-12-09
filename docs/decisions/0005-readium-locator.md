# 0005. Readium Locator for every position

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** the locator notes in [0003](0003-postgres.md) and [0004](0004-pdfjs.md)

## Context

Reading position, bookmarks, highlights and search results all point at the
same thing: a place in a publication. Inventing a string per feature would
produce four formats, four validators and a migration when the reader adds
audio or fixed layout. The Readium community already publishes a small,
media-type-aware Locator model, used by EPUB readers and compatible with PDF
fragments.

## Decision

Every stored position is a **Readium Locator** object:

```json
{
  "href": "OEBPS/chapter-04.xhtml",
  "type": "application/xhtml+xml",
  "title": "The margin",
  "locations": {
    "fragments": ["epubcfi(/6/8[chapter-04]!/4/2/2,/1:0,/1:212)"],
    "progression": 0.42,
    "position": 118,
    "totalProgression": 0.31
  },
  "text": {
    "before": "A spine cracked at the same page twice",
    "highlight": "A note in the margin is a conversation",
    "after": "the next reader can join."
  }
}
```

Rules:

- `href` and `type` are required. `href` never carries the fragment; fragments
  live in `locations.fragments`.
- EPUB: the CFI goes in `locations.fragments`; `locations.position` is the
  reading-order index; `progression` is within the resource.
- PDF: `fragments` uses the RFC 3778 form (`page=118`), with `viewrect` only
  when a highlight needs a rectangle.
- Store as `jsonb` in Postgres. Validate with a zod schema at the boundary.
- `totalProgression` and `position` are **recomputed on the server** from the
  asset's chapter map before a write. A client-supplied percentage is a hint,
  never the stored truth.
- The `text` snippet is capped at 280 characters per field and is what a note
  or a search result shows.
- Unknown extension keys are rejected in the MVP, not silently kept.

## Consequences

Easier: one row shape for progress, bookmarks, annotations and search. A
position written by the EPUB reader can be understood by the PDF reader, the
export, and later the audio player. The format is documented and already has a
JSON Schema, so we do not maintain a spec.

Harder: the client must produce a real CFI or `page=` fragment, not a scroll
offset, so the EPUB renderer needs an epub.js-style CFI helper or our own
mapping. Recomputation on write adds a chapter-map lookup to the progress save,
which has to stay cheap and debounced. Invalid or forged locators need a
visible "position could not be restored" state rather than a silent reset.

Revisit if: the Readium model cannot express a fixed-layout or audio position we
need. That is an extension registered upstream, not a private field.
