# Pull request

## What changed

<!-- One or two sentences. Link the issue if there is one. -->

## Why

<!-- The user problem or engineering risk this addresses. -->

## Verification

- [ ] `bun run verify` passes locally
- [ ] CI is green
- [ ] Unit test added or updated (or explain why not)
- [ ] UI checked at 390px and 1440px with keyboard focus visible

## Security

<!-- Does this touch input, auth, storage, dependencies, secrets or the CSP?
     If not, say "None". If yes, name the boundary and the mitigation. -->

## Checklist

- [ ] No secret, `.env` value or credential in the diff
- [ ] No copyrighted book text or scan in the diff
- [ ] `docs/design.md` followed, `no-ai-slop` pass done
- [ ] `skills/registry.json` updated if a skill changed
- [ ] Docs updated if behaviour or process changed
- [ ] Rollback: revert this commit and redeploy
