# Contributing

Read [`AGENTS.md`](AGENTS.md) first. It carries the hard rules. This file is the
short version for humans.

## Setup

```bash
bun install
bun run dev
```

The app runs on <http://localhost:3000>. Cloudflare bindings are stubbed for
local development; there is no database yet.

## Before opening a PR

```bash
bun run verify
```

That runs lint, typecheck, the static security scan, `bun audit`, unit tests and
the production build. It must pass.

Do not run E2E or browser suites locally. When a browser suite exists, it runs
in GitHub Actions only.

## Branches and commits

- Branch from `main`: `feat/`, `fix/`, `docs/`, `ci/`, `chore/`.
- Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`.
- One concern per PR. Small and verifiable beats large and clever.

Ask before creating or pushing a new branch, cutting a tag or release, running
an E2E/high-level suite, or triggering any deploy or remote migration. Those
are listed in [`AGENTS.md`](AGENTS.md) §2 and each one needs a fresh yes.

If the same error survives two fixes, read `skills/web-fetch/SKILL.md` and fetch
the primary docs before the third attempt. Do not guess an API from memory.

## What a PR needs

- What changed and why.
- How it was verified, with the command or CI run.
- Screenshots at 390px and 1440px for visible changes.
- A security note if it touches input, auth, storage, dependencies or secrets.
- A rollback line: revert the commit.

## Content rules

- Only public-domain or licensed books, covers and excerpts. Record the source
  in `seed/SOURCES.md` when seed content lands.
- Do not add DRM circumvention or "download any book" features.
- Do not paste book text into an issue or a PR.

## Skills

The approved skill set is in [`skills/`](skills/README.md). Adding or upgrading
a skill needs its own PR with a `skills/registry.json` update and a license
check.

## Security

Report vulnerabilities through
[GitHub private advisories](https://github.com/blackstudy/blackstudy-ebooks/security/advisories/new),
not a public issue. See [`SECURITY.md`](SECURITY.md).
