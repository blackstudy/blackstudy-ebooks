# BlackStudy Ebooks: design notes

The visual source of truth for this repo. If a screen disagrees with this file,
the screen is wrong.

The product is a reading room, not a dashboard. It should feel like paper, ink
and margin notes, not like a productivity SaaS.

## Palette

| Token | Value | Use |
|---|---|---|
| `ink` | `#0b0d0c` | Page background |
| `forest` | `#111512` | Section bands, cards |
| `card` | `#171c18` | Raised panels |
| `line` | `#2a2b28` | Hairlines, dividers, borders |
| `paper` | `#f1f0e8` | Body text on dark; reader page |
| `muted` | `#96958f` | Secondary text only |
| `lime` | `#c8f169` | One accent: primary action, progress, active state |
| `sage` | `#8ab8a0` | Secondary accent: assistant, notes, references |
| ink on paper | `#23261f` | Reader body text |
| paper tint | `#fbfaf3` → `#e8e6da` | Paper gradient |

Rules:

- Lime is the only loud colour. Never put lime and sage in the same cluster.
- No purple, no blue gradients, no glassmorphism, no neon glow.
- Paper surfaces are the only light areas on the site. Do not create a light
  theme by inverting the dark surfaces.

## Type

- Sans: IBM Plex Sans. Body, UI, labels.
- Serif: Source Serif 4. Page titles, book text, pull quotes. Italic is allowed
  for quotes, never for UI labels.
- Mono: IBM Plex Mono. Only real data: page numbers, percentages, codes, dates,
  status. Never use mono for paragraphs.
- Scale: hero `clamp(2.65rem, 6vw, 4.25rem)`, section title `2.5–3.2rem`,
  card title `1.35–1.5rem`, body `0.875–1.0625rem`.
- Headings use `text-wrap: balance`; paragraphs use `pretty`.
- Eyebrows are mono, uppercase, `0.1em–0.24em` tracking, `9–10px`.

## Layout

- Page width: `max-w-6xl` (72rem). Gutter: 20px mobile, 32px from `sm`.
- Vertical rhythm: 80px mobile / 96px desktop between sections. Use borders
  and bands, not drop shadows, to separate sections.
- Cards use a 1px `line` border and `2–10px` radii. Do not use `rounded-3xl`.
- Prefer hairline-divided lists and grids over floating cards.
- No three identical feature cards. If there are four things, say four things.
- Every page has one job. If it has two, split it.

## Page jobs

| Route | Job | Primary action |
|---|---|---|
| `/` | Explain the product honestly and show the reader | Read the build plan / GitHub |
| `/library` (later) | Find the right edition fast | Open book |
| `/read/[id]` (later) | Read without chrome getting in the way | Next page / bookmark |
| `/notes` (later) | Retrieve a thought from any book | Search notes |

Until a route exists, link to the plan or the repo. Never ship a dead button.

## Reader surface

- Paper background only; no dark mode inside the reader until the contrast is
  tested against WCAG AA for long text.
- Body: serif, 15–17px, line-height 1.6–1.75, measure 60–70 characters.
- Headings inside a chapter: serif, one step up, no all-caps.
- Page numbers and progress: mono, muted, never lime except the active bar.
- Highlights: lime at 55–70% opacity behind ink text. Margin notes: sage left
  rule, paper tint background.
- Page turns do not animate by default. Respect `prefers-reduced-motion`.
- The reader must work with keyboard only and at 200% zoom.

## Copy voice

Direct, specific, first person where it helps. Short sentences. No hype.

Banned words: seamless, effortless, unlock, elevate, supercharge, empower,
delve, robust, cutting-edge, game-changer, revolutionize, unleash, journey.

Banned patterns:

- "Whether you're a student or a professional..."
- "In today's fast-paced world..."
- Fake statistics, fake testimonials, fake dashboards.
- Claiming a feature is live before it ships. Label previews as previews.

The study assistant is always written **AashiqAatanki**, one word, exact case.

## States

Design empty, loading and error states before the happy path ships:

- Empty shelf: one sentence on what will appear, plus the action that fills it.
- Empty notes: show the last highlight, not a blank page.
- Reader error: keep the chapter title visible, offer retry and download.
- No fake data in production components. If a mock is needed for a design
  study, label it "Interface study" on the page.

## Accessibility

- Focus ring: 2px lime, 2px offset. Never remove it.
- Body text on dark must hit 4.5:1. `muted` is for secondary text only.
- Every icon-only control needs an accessible name.
- Tap targets: 44×44px minimum on mobile.
- No horizontal scroll at 320px width.
- Test at 390px and 1440px before opening a PR.

## Before shipping a screen

1. Does it have one job, and is the primary action obvious?
2. Are the colours from the table above, with one accent per view?
3. Is every number real or labelled as a study?
4. Does it work at 320px, 390px, 1440px?
5. Keyboard only: can you reach and see everything?
6. Run the `no-ai-slop` checklist on the diff.
