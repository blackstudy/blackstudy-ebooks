# Deployment

**Status:** Draft · **Updated:** 2026-12-09

How this repo gets from a green CI run to a public URL without spending money.
Nothing here is live yet: there is no Cloudflare project, no secret and no
`DEPLOY_ENABLED` value for this repository.

## Hostnames

| Purpose | Hostname | State |
|---|---|---|
| Intended production | `https://ebooks.blackstudy.dev` | Domain not registered |
| Free host | `https://ebooks.blackstudy.workers.dev` | Needs a new Cloudflare account with subdomain `blackstudy` |
| Fallback free host | `https://ebooks.poco-tarundilwal.workers.dev` | Works on the current account, no new setup |
| Not this app | `https://ebooks.blackstudy.pages.dev` | A preview alias of the main `blackstudy` Pages project, not a deploy target |

Why not `ebooks.blackstudy.pages.dev`: Cloudflare Pages project URLs are
`<project>.pages.dev`, a single label. A nested hostname resolves only as a
branch or hash alias of an existing project (`<branch>.<project>.pages.dev`).
The `blackstudy` project belongs to the main library and is Git-connected to
that repo, so this app cannot deploy into it. Do not promise that URL.

## New Cloudflare account (free, no card)

Only needed for the `blackstudy` subdomain. The current account also works with
the fallback host.

1. Sign up at <https://dash.cloudflare.com/sign-up> with the BlackStudy email.
   Verify the email. Do not add a payment method.
2. Workers & Pages → set the **workers.dev subdomain** to `blackstudy`. If it is
   taken, pick another and update `NEXT_PUBLIC_SITE_URL` in `wrangler.jsonc`.
3. Create an API token (My Profile → API Tokens → Create Token → Custom):
   - `Account` · `Workers Scripts` · Edit
   - `Account` · `Workers Routes` · Edit
   - `Account` · `Hyperdrive` · Edit (when the database lands)
   - `Account` · `Queues` · Edit (when ingest lands)
   - `Account` · `Account Settings` · Read
   - `Zone` · `Workers Routes` · Edit only if a custom domain is added later
4. Copy the **Account ID** from the dashboard sidebar.

Never paste the token or account ID into chat, an issue or a commit.

## GitHub configuration

Set by a repository **admin**; the working account has Write only.

| Kind | Name | Value |
|---|---|---|
| Secret | `CLOUDFLARE_API_TOKEN` | Token from the step above |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | The new account ID |
| Variable | `DEPLOY_ENABLED` | `true` only when a deploy is approved |
| Variable | `SITE_URL` | The live origin, for the Actions environment link |

Deploy stays off until a human sets `DEPLOY_ENABLED=true` and gives explicit
permission in the current turn. A merge does not deploy by default.

## First deploy

```bash
bun run verify
bun run deploy
```

`deploy` builds with OpenNext and pushes the Worker. The first run creates the
Worker named `ebooks`. Check:

- `https://ebooks.blackstudy.workers.dev/api/health` returns `{"status":"ok"}`.
- `/`, `/robots.txt` and `/sitemap.xml` use the hostname in
  `NEXT_PUBLIC_SITE_URL`.
- Response headers include `nosniff`, `X-Frame-Options: DENY` and the
  report-only CSP.
- The Workers log has no unhandled exception.

## Rollback

Every deploy is a Worker version. Either:

1. revert the commit and let `deploy.yml` run again, or
2. roll back to the previous version in the Cloudflare dashboard.

Write down the version ID and what changed. Do not edit production state by
hand without recording it.

## Free ceilings

| Service | Free allowance | What happens at the limit |
|---|---|---|
| Workers | 100,000 requests/day | Requests fail with an error |
| Hyperdrive | 100,000 queries/day | Further queries fail |
| Neon Postgres | 100 CU-hours, 1 GB storage, 5 GB egress per project per month | Compute suspends until the next period; writes block at 1 GB |
| Queues | 10,000 operations/day, 24h retention | Sends fail |
| Workers AI | 10,000 Neurons/day | Inference fails |
| R2 | 10 GB storage, egress free | Uploads fail at the cap |

None of these produce a bill. If a ceiling is close, stop and ask; do not
upgrade the plan to hide a performance problem.

## Local preview

```bash
bun run preview
```

This builds with OpenNext and runs the Worker locally. It does not touch the
Cloudflare account and does not need a token. E2E and browser suites still run
in GitHub Actions only.
