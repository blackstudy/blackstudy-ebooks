<p align="center">
  <img src="docs/assets/blackstudy-ebooks-logo.png" alt="BlackStudy Ebooks" width="120" height="120" />
</p>

# BlackStudy Ebooks

[![CI](https://github.com/blackstudy/blackstudy-ebooks/actions/workflows/deploy.yml/badge.svg)](https://github.com/blackstudy/blackstudy-ebooks/actions/workflows/deploy.yml)
[![Security](https://github.com/blackstudy/blackstudy-ebooks/actions/workflows/security.yml/badge.svg)](https://github.com/blackstudy/blackstudy-ebooks/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-C8F169.svg)](LICENSE)

A focused reader for the books a course actually runs on. EPUB and PDF,
progress that follows you across devices, highlights that stay attached to the
page, and **AashiqAatanki**, a study desk that answers from the book instead of
the open web.

**Status:** in build. The landing page and the foundation are here; the shelf
and reader are next. Intended home: `ebooks.blackstudy.dev` (the domain is not
registered yet, so nothing is live there). Free host until then:
`ebooks.blackstudy.workers.dev`.

## What ships first

| Phase | Scope | Status |
|---|---|---|
| MVP | Shelf, EPUB/PDF reader, account-scoped progress, highlights and notes | Building |
| V1 | AashiqAatanki, grounded answers with locators, read-only MCP tools | Next |
| V2 | Teacher publishing, audio/TTS, a small social layer | Later |

The order is deliberate: the assistant is only useful once there is a book open
on the screen. See [`docs/architecture.md`](docs/architecture.md) for the
technical plan and [`docs/research/00-INDEX.md`](docs/research/00-INDEX.md) for
the product research.

## Stack

- Next.js 16 App Router, React 19, TypeScript strict.
- Tailwind 4 with the BlackStudy editorial theme.
- Cloudflare Workers through OpenNext; PostgreSQL on Neon through Hyperdrive
  when the library lands, and R2 for book files.
- Bun 1.4.4 for install, scripts and tests.
- GitHub Actions for CI, security and deploy.

## Run locally

```bash
bun install
bun run dev
```

Open <http://localhost:3000>. The health endpoint is at `/api/health`.

## Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Next.js dev server |
| `bun run build` | Production build |
| `bun run verify` | Lint, typecheck, security, tests, docs check, build |
| `bun run test` | Unit tests with `bun test` |
| `bun run lint` | ESLint |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run security:scan` | Static tripwire for secrets and unsafe sinks |
| `bun run security:audit` | `bun audit` |
| `bun run docs:check` | Markdown structure and link check |
| `bun run preview` | OpenNext preview on the local Workers runtime |
| `bun run deploy` | Build and deploy to Cloudflare (needs permission and secrets) |

## CI and security

- `ci.yml` runs on every pull request: install, lint, typecheck, static scan,
  dependency audit, unit tests, docs check, build.
- `deploy.yml` runs the same CI on `main`, then deploys only when
  `DEPLOY_ENABLED=true` and the Cloudflare secrets exist.
- `security.yml` runs CodeQL (security-extended), dependency review on PRs and
  a weekly OpenSSF Scorecard.
- Dependabot tracks `bun.lock` and GitHub Actions.
- E2E and browser suites run in GitHub Actions only, never on a dev machine.

Deploy is intentionally off. The repo has no `CLOUDFLARE_API_TOKEN`,
`CLOUDFLARE_ACCOUNT_ID` or `DEPLOY_ENABLED` value yet. A merge does not deploy
until the owner sets those and gives explicit permission.

## Project skills

The reviewed skill set lives in [`skills/`](skills/README.md), with provenance
in [`skills/registry.json`](skills/registry.json). Agents must read the matching
`SKILL.md` before a task; the router is in [`AGENTS.md`](AGENTS.md).

Writing rules for Markdown, issues, PRs and GitHub comments are in
[`docs/writing.md`](docs/writing.md). UI rules are in
[`docs/design.md`](docs/design.md).

## Docs map

| File | Covers |
|---|---|
| [`docs/architecture.md`](docs/architecture.md) | MVP scope, system shape, data model, open decisions |
| [`docs/design.md`](docs/design.md) | Palette, type, reader surface, copy voice |
| [`docs/writing.md`](docs/writing.md) | Markdown and GitHub writing standard |
| [`docs/deployment.md`](docs/deployment.md) | Hostnames, account setup, secrets, free ceilings |
| [`docs/decisions/`](docs/decisions/README.md) | ADR index: stack, untrusted book text, PostgreSQL |
| [`docs/security/reviews/0001-foundation.md`](docs/security/reviews/0001-foundation.md) | First security review |
| [`docs/research/00-INDEX.md`](docs/research/00-INDEX.md) | Market, competitors, schema, AI and MCP research |
| [`skills/README.md`](skills/README.md) | Skill set, router, update policy |
| [`AGENTS.md`](AGENTS.md) | Hard rules for agents |

## Contributing

Read [`AGENTS.md`](AGENTS.md) and [`docs/writing.md`](docs/writing.md) first,
then [`CONTRIBUTING.md`](CONTRIBUTING.md). Run `bun run verify` before a PR.

## Security

Report vulnerabilities through
[GitHub private advisories](https://github.com/blackstudy/blackstudy-ebooks/security/advisories/new).
Do not open a public issue. See [`SECURITY.md`](SECURITY.md).

## License

MIT. See [`LICENSE`](LICENSE). Vendored skills keep their upstream license in
their own directory.
