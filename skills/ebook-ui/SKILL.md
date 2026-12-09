---
name: ebook-ui
description: Use when designing or changing any BlackStudy Ebooks screen, component, reader surface or responsive layout. Applies this repo's editorial design system and the no-AI-slop gate.
---

# BlackStudy Ebooks UI

The visual source of truth is `docs/design.md`. Read it before touching a
screen. The anti-slop checklist is `skills/no-ai-slop/SKILL.md`; run it before
opening a PR.

## Before touching a screen

1. Read `docs/design.md` and the component you plan to reuse.
2. Name the page's job in one sentence. If it has two jobs, split it.
3. Identify the primary action and the single accent. Everything else is quiet.
4. Decide the reading order on a 390px phone before the desktop layout.
5. Check where the data comes from. Do not invent mock data in a Server
   Component; label any design study on the page.

## Component vocabulary

Reuse before creating:

- `src/app/layout.tsx` for fonts, metadata and the skip link.
- `src/app/globals.css` for the theme tokens and the `.paper-page` surface.
- `src/lib/site.ts` for the canonical origin.
- `src/lib/reading.ts` for reading-time and progress maths.

When the library and reader land, add primitives under `src/components/ui/`
(`button`, `badge`, `section`, `empty-state`) and update this list in the same
PR.

## Reader rules

- Paper, not dark. Serif body, 60–70 characters per line.
- Progress and page numbers are mono and muted; only the active bar is lime.
- Highlights are lime behind ink text. Notes use a sage left rule.
- No animation on page turn by default; respect `prefers-reduced-motion`.
- Keyboard and 200% zoom are part of the definition of done.

## Hard no

- Purple/blue gradients, glassmorphism, neon glow, floating blobs.
- Three identical feature cards for unrelated content.
- `rounded-3xl` on everything, emoji bullets, icon-in-a-coloured-square above
  every heading.
- Fake numbers, fake testimonials, fake "trusted by" rows.
- A live-looking control that has no handler.

## Verification

- 390px and 1440px screenshots in the PR for any visible change.
- Keyboard pass: tab through the page, focus is always visible.
- Contrast: body text 4.5:1, large text 3:1.
- Copy pass against `docs/design.md` and `skills/no-ai-slop/SKILL.md`.
