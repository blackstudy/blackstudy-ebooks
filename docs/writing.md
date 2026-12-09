# Writing standard

How we write Markdown in this repo, and how we write on GitHub. Short version:
say the thing, link the evidence, stop.

This applies to `README.md`, `docs/`, `AGENTS.md`, PR bodies, issues, review
comments and release notes. Product research under `docs/research/` keeps its
own voice; vendored skills keep their upstream style.

## 1. File shape

Every project Markdown file starts like this:

```md
# One title, sentence case

One or two sentences that say what this file is for and who should read it.

**Status:** Draft | Accepted | Superseded · **Updated:** 2026-12-09
```

Rules:

- Exactly one `#` H1 per file. Never skip to `###` from `#`.
- Headings are sentence case: `## What ships first`, not `## What Ships First`.
- Do not write "Introduction", "Overview" or "Background" as a heading. Start
  with the first useful fact.
- One paragraph per source line. Do not hard-wrap at 80 columns; let the editor
  wrap and keep diffs readable.
- No trailing spaces, no tabs, one final newline.
- Prefer a short list over a long paragraph. Prefer a table only for real
  comparisons, max five columns.
- Delete a section rather than filling it with "TBD". If it is genuinely open,
  write `**Open:**` and the decision that unblocks it.

## 2. Content order

1. What this is.
2. Why it exists or what problem it solves.
3. How to use or verify it.
4. Limits, risks and open questions.
5. Links.

Nothing else. A README is not a diary.

## 3. Voice

- Active voice. Second person for instructions ("Run `bun install`").
- Short sentences. One idea per sentence.
- Specific nouns and real numbers. "98 tests, 2m49s" beats "a comprehensive
  suite".
- No hype. Banned: seamless, effortless, unlock, elevate, supercharge, empower,
  delve, robust, cutting-edge, game-changer, revolutionize, unleash, journey.
- No filler openings: "In today's fast-paced world", "It is important to note",
  "As we all know".
- No emoji as bullets or section markers.
- Do not call something live, shipped or production-ready until it is.

## 4. Links and code

- Link text says where it goes: `[design notes](design.md)`, not
  `[click here]`.
- Repo files use relative links. External links use the absolute URL.
- Pin a commit SHA when linking to code that may move.
- Fenced code blocks always carry a language: `bash`, `ts`, `tsx`, `json`,
  `yaml`, `md`, `text`.
- Commands must be copy-pasteable. Use `bun` in this repo, not `npm`.
- Examples never contain real tokens, emails, user IDs or private URLs. Redact
  with `<token>` or `example.com`.

## 5. Dates, numbers and units

- Dates: `2026-12-09`. No `09/12/26`.
- Durations: `2m49s` in prose, `169` seconds only in code.
- File sizes: `1.2 MB`, `240 KB`.
- Percentages: `62%`, not `62 %`.
- Currency: `₹0`, `$12/year`.
- Ranges: `3–5`, not `3-5` in prose.

## 6. Issues

```md
## Problem
What is broken or missing, in one paragraph.

## Steps to reproduce
1. ...
2. ...

## Expected
What should happen.

## Scope
What this issue does and does not cover.

## Done when
- [ ] A checkable condition.
- [ ] Another checkable condition.
```

- One problem per issue. If there are two, open two.
- Include the commit or run URL when reporting a failure.
- Never paste a secret, token or full `.env` file. Redact first.

## 7. Pull requests

Follow `.github/pull_request_template.md`. A good body answers:

- What changed, in one or two sentences.
- Why it matters.
- How to verify it, with the exact command or CI run.
- What the security impact is, or "None".
- How to roll it back.

Keep it under ~15 lines. Link the issue with `Fixes #12` so it closes itself.

## 8. Review comments

- One issue per comment. Do not bundle a blocking bug with a naming nit.
- Prefix the severity: `blocking:` must be fixed before merge; `nit:` is a
  preference; `question:` is a real question, not a suggestion in disguise.
- Quote the line you mean. Say what would make it pass.
- Do not rewrite the whole PR in a comment. Push a commit or open a follow-up.
- No performative praise walls. "This works. One blocking issue:" is enough.

## 9. GitHub comments and replies

Use the `our-voice` skill. The shape:

```text
<what you did or found> (<commit/run link>)

<one sentence on what is left, if anything>
```

- Six lines max for a status update. Longer belongs in the PR body.
- First person, casual, no AI signature, no "I hope this helps".
- When replying to a review: say what changed and where, not "good catch".
- When closing an issue: link the PR, commit or run that proves it.
- When you disagree: say why, with the evidence, and propose the alternative.

## 10. Docs that describe decisions

Any decision that changes architecture, security or cost gets an ADR in
`docs/decisions/NNNN-short-title.md`:

```md
# NNNN. Short decision title

**Status:** Proposed | Accepted | Superseded
**Date:** 2026-12-09
**Supersedes:** NNNN or "none"

## Context
The forces at play.

## Decision
What we chose.

## Consequences
What gets easier, what gets harder, what we will revisit.
```

Link the ADR from the code or doc it governs. Do not edit an accepted ADR;
write a new one that supersedes it.

## 11. Check before you push

```bash
bun run docs:check
```

The checker enforces: one H1, no trailing whitespace, final newline, no tabs in
project docs, and relative links that resolve. It does not check tone; that is
the review.

## 12. Anti-slop pass

Run the `no-ai-slop` checklist on any README, doc or UI copy an agent wrote.
If a sentence could appear on any other product's site, delete it.
