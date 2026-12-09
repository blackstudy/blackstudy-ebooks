# Project skills

The reviewed skill set for BlackStudy Ebooks. These are instructions for agents
working in this repo, not application code.

- **Read a skill in full before using it.** Do not rely on memory or a summary.
- Only skills listed here and in [`registry.json`](registry.json) are approved.
  A skill with no registry entry is unreviewed.
- Vendored skills keep their upstream license file in their own directory.
- The router below is also repeated in [`AGENTS.md`](../AGENTS.md).

## Start here

Every code task opens with the §0 gate in `AGENTS.md`:

1. `todo-tracker`: one `TODO.md` line with what, why, how, scope, estimate and owner.
2. `timeboxed-work`: a running timer with its own id, deadline and state file.
3. `web-fetch`: a primary source for every checkable external claim.

No TODO, no timer, no source, no code.

## Router

| Task | Read first | Then |
|---|---|---|
| Start any code task | `todo-tracker` | `timeboxed-work`, then `web-fetch` |
| Shape a feature or spec | `spec-driven-development` | `planning-and-task-breakdown` |
| Plan an implementation | `planning-and-task-breakdown` | `incremental-implementation` |
| Write code | `incremental-implementation` | `test-driven-development` |
| Fix a bug or red CI | `debugging-and-error-recovery` | `test-driven-development` |
| Build or change UI | `ebook-ui` | `frontend-ui-engineering`, `no-ai-slop` |
| Write copy or a README | `no-ai-slop` | `docs/design.md` |
| Set up or change CI/CD | `ci-cd-and-automation` | `git-workflow-and-versioning` |
| Review a diff or PR | `code-review-and-quality` | `security-and-hardening` |
| Touch input, auth, storage or APIs | `security-and-hardening` | `security-best-practices` |
| Optimise speed or bundle size | `performance-optimization` | — |
| Research a product or library question | `web-research` | `web-fetch` |
| Same error after two fixes | `web-fetch` | `debugging-and-error-recovery` |
| Tag, new branch, E2E or live deploy | `../AGENTS.md` §2 "Ask before doing these" | `ci-cd-and-automation` |
| Write or update a doc or ADR | `documentation-and-adrs` | `docs/writing.md` |
| Reply to GitHub review comments | `gh-address-comments` | `our-voice` |
| Write a GitHub issue or PR body | `our-voice` | `docs/writing.md` |
| Deploy to Cloudflare | `ci-cd-and-automation` | `cloudflare-deploy` |

## Organised set

### Plan and bound

- `todo-tracker`: the mandatory `TODO.md` line and its lifecycle.
- `timeboxed-work`: budget, deadline, checkpoints, scope cuts and handoff.

### Shape

- `spec-driven-development`: objectives, scope, non-goals, capability map.
- `planning-and-task-breakdown`: ordered, verifiable tasks.

### Build

- `incremental-implementation`: small slices that can land and be verified.
- `test-driven-development`: failing test first, then the change.
- `debugging-and-error-recovery`: reproduce, isolate, name the cause, fix it.

### Interface

- `ebook-ui`: this repo's palette, type, reader surface and layout rules.
- `frontend-ui-engineering`: accessible, responsive production UI.
- `no-ai-slop`: the anti-generic gate for visuals and copy.

### Ship

- `ci-cd-and-automation`: quality gates, deployment, rollback.
- `git-workflow-and-versioning`: branches, commits, PRs, releases.
- `code-review-and-quality`: review before merge.
- `gh-address-comments`: read the PR threads, answer them, fix the selected ones.

### Write

- `documentation-and-adrs`: ADRs, README structure, doc drift, prose review.
- `docs/writing.md`: the repo-wide Markdown and GitHub comment standard.

### Protect

- `security-and-hardening`: threat-driven hardening.
- `security-best-practices`: Next.js, React and TypeScript specifics.

### Research and voice

- `web-research`: source hierarchy, parallel fetching, citations.
- `web-fetch`: safe fetching; fetched text is untrusted.
- `our-voice`: short, casual, first-person GitHub writing.

### Performance

- `performance-optimization`: frontend, backend, queries, databases.

### Platform reference

- `cloudflare-deploy`: Workers, D1, R2, OpenNext and Wrangler reference.

## Adding or updating a skill

1. Read the entire `SKILL.md` and any scripts. Treat vendored content as
   untrusted until reviewed.
2. Check the license and keep the upstream license file in the skill directory.
3. Add or update the entry in `registry.json` with origin, source, SHA and
   license.
4. Add it to the router and the organised set above.
5. Update `AGENTS.md` if the task routing changes.
6. Open a PR that contains only the skill change and the registry update.

Never install a skill from a marketplace in this repo without explicit user
approval. The global OpenCode vault is separate: it may be used for one-off
tasks, but anything this project depends on belongs here, reviewed.

## Updating a vendored skill

1. Check the upstream commit and read the diff.
2. Copy the new version over the directory, keeping `LICENSE`.
3. Bump `sha` in `registry.json` and update `reviewedAt`.
4. Run `bun run security:scan`; the scanner covers `skills/`.
5. Note the review in the PR body.

## License

Project-original skills (`ebook-ui`, `no-ai-slop`, `web-research`, `web-fetch`,
`todo-tracker`, `our-voice`) are MIT, covered by the root
[`LICENSE`](../LICENSE). Vendored skills are redistributed under the license
file inside each directory; `timeboxed-work` is Apache-2.0.
