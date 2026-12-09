# 0004. Mozilla PDF.js for the PDF reader

**Status:** Accepted
**Date:** 2026-12-09
**Supersedes:** none

## Context

Textbooks arrive as scans and as publisher PDFs. The reader has to show the
page exactly as printed, select text where the PDF has a text layer, and keep a
position that survives a reload. Adobe's reader is not embeddable, the browser
built-in viewer cannot be styled or instrumented, and a server-side rasteriser
would burn Worker CPU we do not have. Mozilla PDF.js is the only mature,
permissively licensed engine that runs the whole render in the browser.

## Decision

- Engine: **Mozilla PDF.js**, package `pdfjs-dist`, pinned at **6.5.438**
  (checked 2026-12-09), Apache-2.0.
- Rendering: canvas, one page at a time, with a separate text layer for
  selection and highlights.
- Loading: dynamic `import()` inside the PDF branch of the reader only. The
  shelf and the EPUB path must not download the PDF bundle.
- Worker: self-hosted from the app origin (`public/pdf/`), not a CDN. The
  worker is versioned with the package.
- Locator: a Readium Locator (ADR 0005) with an RFC 3778 `page=` fragment in
  `locations.fragments`; a `viewrect` only when a highlight needs a rectangle.
- Source file: a short-lived signed R2 URL passed to `getDocument()`. The
  browser loads the bytes; the Worker never proxies the file.
- Safety: `isEvalSupported: false`; no embedded PDF JavaScript; no XFA; no
  external resource loading. Page count, file size and text length are capped
  before render.

## Consequences

Easier: page fidelity for scans, a text layer for notes, no server rasterising,
and a license that fits a public repo. Range requests work against R2 signed
URLs, so a 200-page PDF does not download in one shot where the browser honours
`Accept-Ranges`.

Harder: PDF.js is a large dependency (37 MB unpacked; the minified worker is
about 1 MB). It must stay out of the main bundle and out of the Worker. The
worker file, cMaps and standard fonts are static assets that need a cache
header and a version check on upgrade. Fonts missing from an older PDF render
with a substitute, which we should surface as a quiet notice.

CSP: the Worker needs `worker-src 'self' blob:`, and the canvas path needs
`img-src` to allow `blob:`. Both are already in `next.config.ts`. Do not add
`unsafe-eval` for PDF.js; if an upgrade demands it, stop and review.

Revisit if: the bundle cannot meet the performance budget on a mid-range
Android phone, or a publisher's PDFs need features PDF.js does not carry. That
needs a new ADR and a render test fixture, not a silent swap.
