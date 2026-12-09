---
name: todo-tracker
description: Mandatory first step before code. Records what changes, why, how, scope, estimate and owner in TODO.md, then tracks it to done. Use when starting any task, when asked "what is left", or when closing work.
---

# TODO tracker

This is the first half of the repo's hard gate (`AGENTS.md` §0). No code is
written until the task has one line in `TODO.md` and a running timebox.

`TODO.md` lives in the repo root and is gitignored. It is a working pad, not a
document. Do not commit it.

## Entry format

One task per line, written so a fresh agent can pick it up:

```text
- [ ] <what changes> | why: <reason> | how: <approach> | scope: <files or surfaces> | est: <minutes> | owner: <agent> | timebox: <id> (added: YYYY-MM-DD)
```

- **what**: the change in one clause, not the whole plan.
- **why**: the user request, bug or gate it serves.
- **how**: the chosen approach, including the skill you will follow.
- **scope**: files, routes or surfaces expected to move.
- **est**: a number in minutes. If it is over 90, split the line.
- **owner**: the agent or person who will do it.
- **timebox**: the `timebox_id` returned by `skills/timeboxed-work`.

If a line already exists for the task, extend it. Do not open a duplicate.

## Commands

Run from the repo root. The script is PowerShell, writes UTF-8 without a BOM,
and never touches the network.

```powershell
# add (priority: high, medium, low)
pwsh -File skills/todo-tracker/scripts/todo.ps1 add high "text ... (added: ...)"

# mark the first matching open item done
pwsh -File skills/todo-tracker/scripts/todo.ps1 done "short unique text"

# delete matching open items
pwsh -File skills/todo-tracker/scripts/todo.ps1 remove "short unique text"

# list everything, or one section
pwsh -File skills/todo-tracker/scripts/todo.ps1 list
pwsh -File skills/todo-tracker/scripts/todo.ps1 list high

# counts and stale items for a handoff
pwsh -File skills/todo-tracker/scripts/todo.ps1 summary
```

Set `TODO_FILE` to use another path. Default is `TODO.md` in the current
directory.

## Lifecycle

1. At task start: add the line, then start the timer.
2. At each phase boundary: check the timer, keep the line truthful.
3. At handoff: mark done, or leave it open with the exact next step.
4. At review: a PR whose task is not in `TODO.md` is a process bug.

Do not mark an item done because time ran out. Done means verified.
