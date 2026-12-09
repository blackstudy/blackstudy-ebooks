---
name: timeboxed-work
description: Work under an explicit time budget with deterministic deadline tracking, useful stretch work, scope control, isolated timers for parallel sessions/agents, and handoff. Use when starting any code task, when the user asks for a timebox, fixed duration, deadline, work for N minutes/hours, use the full time, keep improving until the deadline, multiple agents with different time budgets, stop at a specific time, hard deadline, or similar bounded-work requests.
---

# Timeboxed work

> Vendored from `Gzh0821/timeboxed-work` at commit `88b8846` under Apache-2.0;
> see [`LICENSE`](LICENSE). The upstream Python scripts are not vendored.
> `scripts/timebox.ps1` and `scripts/run_with_deadline.ps1` are the Windows
> ports, so read every `python3 scripts/timebox.py` example below as
> `pwsh -File scripts/timebox.ps1`, and the same for `run_with_deadline`.

Use this skill to keep agent work aligned with a wall-clock budget. `mode`
controls deadline enforcement; `intent` controls whether to finish early or
continue useful improvement work. Each session, agent, or app must have an
isolated `timebox_id` or `state_file` so concurrent work in the same workspace
cannot share a timer by accident. This skill is not a hard real-time
controller; hard stops require host or outer-supervisor support.
`scripts/run_with_deadline.ps1` can only control child commands launched
through it.

State lives in `%TEMP%\opencode\timebox\<id>\state.json` (override with
`$env:TIMEBOX_ROOT`). It never enters the repo.

## Start protocol

1. Create state before doing task work:
   ```powershell
   pwsh -File skills/timeboxed-work/scripts/timebox.ps1 start "45m" --mode soft --intent bounded --id "blackstudy-main-<task>"
   ```
   Use `--mode guarded` only when the user asks for guarded deadline behavior.
   Use `--mode hard` only when the user explicitly says time is priority, must
   stop exactly on time, hard deadline, or equivalent.
2. Use `--intent stretch` when the user asks to work, spend or use the full
   time, keep improving until the deadline, or when a fixed-duration request
   clearly means sustained effort rather than just an upper bound.
3. Read the absolute `deadline_at` from the JSON output. Do not estimate the
   current time from memory.
4. Save the returned `state_file` and `timebox_id`. Use that exact
   `state_file`, or the same `--id`, for every later `check`, `summary`, and
   wrapped command.
5. If the request is ambiguous, choose a conservative interpretation and state
   it: default soft mode, bounded intent, isolated generated id, wall-clock
   time counts while waiting, work may finish early.

If no stable session, thread or agent id is available, omit `--id` on `start`;
the script generates a unique `timebox_id`. After that, reuse the returned
`state_file`. Do not use bare `check` or `summary` in a multi-session
workspace.

## Isolation

- Treat each user-assigned timebox as separate state, even when multiple
  agents work in the same repository.
- Prefer a stable id from the host, such as a thread id, subagent name, app
  name plus task id, or handoff id.
- If a user starts two timeboxes in the same app or session, use different ids
  for each task.
- Do not infer one session's remaining time from another session's state file.
- Pass the same state file to `scripts/run_with_deadline.ps1 --state` for
  guarded or hard commands in that specific session.

## Planning protocol

Before substantive work, make a time-aware scope plan:

- Identify `must`, `should`, and `could` outcomes.
- Reserve the finalization buffer before allocating work time.
- Allocate rough time slices to the first useful `must` items, then `should`,
  then `could`.
- Set a checkpoint cadence: `min(15 minutes, max(5 minutes, remaining work
  time / 4))`, or every phase boundary for short timeboxes.
- State the interpretation briefly: mode, intent, deadline, finalization
  buffer, and whether waiting counts. Waiting counts by default.

At each checkpoint, compare progress with the plan. If behind, cut `could`
first, then `should`, and protect a small verified `must` result plus handoff
over a larger unfinished change.

## Intent

- `bounded` (default): finish when the useful requested task is complete. Do
  not fill time with unrelated work. If work finishes early, report completion
  and stop.
- `stretch`: keep working until the timebox reaches finalization, as long as
  there is useful, low-risk improvement work. Do not invent unrelated work just
  to consume time. If no valuable stretch work remains, finish early and say
  why.

Useful stretch work follows this order:

1. correctness, safety, failing edge cases, and regressions
2. focused tests or validation gaps
3. cleanup that reduces real complexity without broad rewrites
4. documentation, examples, or handoff quality
5. small usability, performance, or polish improvements grounded in the task

In `stretch` intent, choose improvements that fit the remaining safe window.
Do not start broad refactors or risky changes near the finalization buffer.

## Checkpoints

Run `scripts/timebox.ps1 check` before each phase:

- reading or exploring code
- editing files
- running tests, builds, or long scripts
- selecting stretch improvements
- cutting scope because progress is behind
- committing, pushing, or other handoff-sensitive actions
- writing the final summary

When `status` is `finalizing`, do not start broad new changes, even in
`stretch` intent. Focus on validation, cleanup, notes, and handoff. When
`status` is `expired`, stop starting work and produce a concise handoff.

Default finalization buffer:

- duration under 10 minutes: 1-2 minutes
- otherwise: `max(5 minutes, min(10 minutes, duration * 10%))`

## Modes

- `soft` (default): treat time as a high-priority constraint, but do not wrap
  ordinary commands and do not kill running commands. At the deadline, stop
  starting new work and summarize as soon as practical.
- `guarded`: use `scripts/run_with_deadline.ps1` only for commands that may
  exceed the remaining safe window, such as full test suites, builds, large
  migrations, or long data scripts. Do not wrap normal short commands.
- `hard`: for explicit hard-deadline requests only. Long commands must run
  through `scripts/run_with_deadline.ps1` so the child process can be
  terminated at the deadline.

If `run_with_deadline.ps1` stops a command, the final report must name the
stopped command, say how much time remained or how far past deadline it
stopped, and list validations or work that did not finish. Read
[`references/stop-policy.md`](references/stop-policy.md) when handling a
stopped command or expired timebox.

## Completion cleanup

Clean up state only after the final answer or handoff no longer needs it:

- If the task is complete, verification is done, no user acceptance is
  pending, no wrapper command was stopped, and the user did not ask to keep
  records, run `scripts/timebox.ps1 cleanup` for the current state.
- If user acceptance is required, keep the state until acceptance passes.
- If the timebox expired, a wrapped command timed out, validation is
  incomplete, or another session needs the state for handoff, keep the state
  and report its path.
- Never manually delete or sweep the timebox directory. Use the cleanup
  command so only the current `state_file` and its empty current timebox
  directory can be removed.

If cleanup is run, mention it in the final report. If cleanup is skipped, say
why when the state matters for continuation.

## Script usage

Start examples:

```powershell
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 start "45m" --intent stretch --id "blackstudy-main-reader"
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 start "3h15m" --mode guarded --intent stretch --id "blackstudy-agent-a"
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 start "1h20m"
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 start "until 18:30" --mode hard --id "review-session"
```

Check and summarize:

```powershell
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 check --state "<state_file from start>"
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 summary --id "blackstudy-main-reader"
pwsh -File skills/timeboxed-work/scripts/timebox.ps1 cleanup --state "<state_file from start>"
```

Wrap a long command only in `guarded` or `hard` mode:

```powershell
pwsh -File skills/timeboxed-work/scripts/run_with_deadline.ps1 --state "<state_file>" -- bun run verify
```

Waiting for approvals or external input counts against wall-clock time unless
the user says otherwise.
