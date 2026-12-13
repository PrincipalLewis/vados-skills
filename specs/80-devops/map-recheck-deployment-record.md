---
title: "Deployment record: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-13
---

# Deployment Record

Map recheck. Released 2026-12-13 by the owner's merge of #82 into `main` (merge commit `632a3d2`). The part before the release was written before the merge; the post-release part is at the end.

## Overview

| Field | Value |
|---|---|
| Feature | The optional recheck in `design-flow-walkthrough`: a Sonnet reader with no context walks the map's live page, asks through it, and reports |
| Date | 2026-12-13: record before the release; released 13:48:34Z |
| Strategy | Direct: skill files only; the merge is the release |
| Environment | Production is `main` of this repo; the README's install lines read the skill from it |
| Head | `origin/feature/map-recheck` at `14ef999` (read from origin 2026-12-13); skill tree `defa552`, the gate's (phase 7, added check 6). Read it again from origin before the release |
| Status | Released: #82 merged into `main` at `632a3d2`, its tested head `75334b6`. The owner's decisions: ship as is on the failed text line; the risks at release accepted as the README states them ("Merge, fix after") |

## Readiness

| Check | Result |
|---|---|
| CI (`node --test` on Node 22, GitHub only) | Green: run 49114746224 on qa `5345bce`, 335 of 335 (skill tree `defa552`); the item PR's run is read on its head |
| Phase 7 gate | **Text line failed: 2 of 4** (P2, P4 named; P1, P3 not). Layout 3 of 3, control 0, full depth; TC-122 to TC-124 and NFR-001 PASS ([results](../70-qa/map-recheck-test-results.md)). The owner's decision: "Ship as is (a)"; it no longer blocks marking the item PR ready |
| Not made; not put to the owner | One-line procedure fixes S4, S6, S7 in `references/recheck.md`; from the architect's review of #78, the step-0 `<folder>` wording, three depth-script tests and a step-0 pin. Follow-ups, unless the owner wants them before the merge |
| Privacy (TC-115, TC-127) | PASS for committed files, PR and issue texts. A check of what the repo holds, not of what the reader can reach at run time (next section) |

## Risks at release

What ships lets a reader do more than it is told. All of it is stated to users in the README (lines 11 and 13) and in ADR-015's Risks; these risks were not put to the owner as a separate question: the ship-as-is answer was to the failed text line.

- The reader is a subagent with all of the session's tools (shell, files, web, MCP servers, anything that sends). It is told to use only the Browser pane; nothing blocks the rest.
- The reader's own port does not contain it: the server prints the review address with the full-rights token next to the reader's address, in an output file a reader with a shell or file tools can read, and then use the main port as the user.
- Nothing on a real map detects a reader call outside its list. The gate saw calls only in the tool-call record of test runs; a real session has only the completion notice's call count. The refused count (`recheck.md` section 4, step 6) sees only the reader's port.
- The recheck files (`recheck-report.md`, the reader's `feedback.ndjson` entries) may quote the user's instruction files, memory and review addresses, and stay in the map folder.

## Changes Deployed

### Infrastructure
- None.

### Database
- None.

### Application
- New in `skills/design-flow-walkthrough/`: `references/recheck.md` (session procedure), `references/recheck-task.md` (reader task), `live/recheck-task.mjs`, `live/recheck-ids.mjs`, `live/recheck-folder.mjs`, `live/recheck-depth.mjs`.
- Changed: `SKILL.md` (the ask), `live/server.mjs` (the reader's second port; it starts for every map, rechecked or not). `live/graph.html` unchanged.
- Tests: nine new `recheck-*.test.mjs` files and one line in `scripts.test.mjs`, in `tests/design-flow-walkthrough/`, run by the existing workflow.
- Docs: `README.md`, the recheck lines.

### Configuration
- None. The marketplace file is unchanged and has no version field; no agent files ship (the reader is a built-in type).

## Deployment Steps

| # | Step | Whose | Status |
|---|---|---|---|
| 1 | Open the item PR `feature/map-recheck` → `main` as a draft | the run | after this phase merges |
| 2 | Decide on the failed text line: ship as is, change, or stop | the owner | done 2026-12-13: "Ship as is (a)" |
| 2a | Decide on the risks at release and the fixes not made (Readiness) | the owner | done 2026-12-13: "Merge, fix after"; risks accepted as the README states them; fixes in #84 |
| 3 | Mark the item PR ready once its CI is green | the run | after 1 |
| 3a | Merge the item PR into `main` | the owner | done: `632a3d2`, 2026-12-13T13:48:34Z |
| 4 | Update an installed copy: the README's copy lines (they always take `main`); whether `/plugin update` takes a change with no version field in the marketplace file is not checked | each user | after 3a |
| 5 | Done 2026-12-13 (this record's post-release part, phase 9's setup). Resume the run with the release commit: check it is on `main`, read `main`'s CI, write the post-release part here with the release date and the Day 7 and Day 30 read dates, start phase 9 | the run | after 3a |

## Rollback Plan

**Trigger conditions:**
- A normal map review breaks: the server does not start, or the ask gets in the way of a map with no recheck (every new map gets both).
- On a rechecked map: the folder check is not clear; a reader entry is left in the change-detail count or a user entry is left out; a reader `challenge` or `choose` entry is stored; a report, log or tool-call count shows the reader used a tool other than the Browser pane, or the main port; a reader run over 60 minutes.
- The owner decides the exposure in "Risks at release" is not acceptable.

**Who watches:** the owner, at each new map, from the recheck's summary in chat and `recheck-report.md`; a trigger seen there is acted on at once, without waiting for Day 7.

**Steps:**
1. A PR on `main` that puts back the shipped paths as they were before the release, keeping the specs: `git restore --source=632a3d2^1 --staged --worktree -- skills/design-flow-walkthrough tests/design-flow-walkthrough README.md` (`632a3d2^1` is `37dc65b`). Before it, `git log 632a3d2..origin/main -- skills/design-flow-walkthrough tests/design-flow-walkthrough README.md` lists later commits on these paths; #84 touched only files the restore removes, so a later one is checked by hand. After it, `git diff --stat 37dc65b -- <the three paths>` is empty.
2. CI green on that PR, then the owner merges it.
3. Users update their copy as in step 4.

**Data:** rechecked maps keep `recheck-ids.txt`, `recheck-report.md` and the reader's entries in `feedback.ndjson`; nothing in the skill reads them after the rollback, and the count leaves the listed ids out. They may quote private text (Risks at release): the owner deletes them or keeps them out of commits and shares.

**Who to tell:** the owner, the only user of the shipped skill today.

## Monitoring

No service runs: the skill writes files in each map folder. Phase 9 reads these per rechecked map, the first 5 after the release, at Day 7 and Day 30, into `specs/90-measurement/map-recheck-results.md`. The gate runs showed each repo-side file written as the plan reads it.

| Metric (measurement plan) | Baseline | Current | Status |
|---|---|---|---|
| Texts changed after a reader item; layout changes (`recheck-report.md` answers) | none | not released | read at Day 7 |
| Reader entries in, user entries out of the change-detail count (guardrail, 0) | none | not released | the owner runs the local count script outside the repo with `--exclude recheck-ids.txt` |
| Reader `challenge` or `choose` entries stored (guardrail, 0) | none | not released | `feedback.ndjson` |
| Reader run time (guardrail, 60 min); answer minutes | cart gate runs: 2.8 and 5.2 min | not released | the report's cost line; `feedback.ndjson` against revision times |
| Questions left unanswered, W9 (more than 2) | cart: 0 | not released | the report |
| Step 2 re-read at the first revision (every new map) | in the skill | not released | the session's chat, reported by the owner |
| Files changed by the reader (guardrail, 0) | none | not released | the report's folder check line |
| "I would have asked", wrong-fact marks, the owner's cost yes or no | none | not released | the owner's marks in `recheck-report.md` |

No dashboard or alert: the owner reads the results.

## Post-Deployment Notes

- Not tested: a real map larger than the cart example (NFR-002, phase 9); a cloud session (TC-112 not run); a session with no Browser pane other than a stand-in (TC-121).

### After the release (2026-12-13)

| Check | Result |
|---|---|
| Release on `main` | `632a3d2` is on `origin/main` (`git merge-base --is-ancestor`); first parent `37dc65b`, second the tested head `75334b6` |
| CI on `main` | Run 49117518822 on `632a3d2` (push): 335 of 335; run 49118142867 on `90464a0` (#84, push): 339 of 339 |
| What shipped | `632a3d2` shipped the skill tree `defa552`, the one the gate ran (phase 7, added check 6). `main` at `90464a0` is `221153a`: that plus #84's wording in `references/recheck.md` and its tests, which the gate did not run (the owner agreed none was needed) |
| The README's install lines | They read `main`, so a new install or copy now gets the recheck; installed copies get it after an update (step 4) |
| Production smoke test | None run by the session: the skill runs only inside a user's session, and the first real use is the owner's next new map (phase 9's window) |

- Release dates for phase 9: Day 7 read 2026-12-20, Day 30 read 2027-01-12, over the first 5 rechecked real maps ([measurement](../90-measurement/map-recheck-results.md)).
- Follow-up merged after the release: #84 (S4, S6, S7, step-0 wording, depth tests; wording and tests only), `90464a0`, 2026-12-13T13:54:56Z.
- The risks at release stand as listed above; the owner accepted them as the README states them.
