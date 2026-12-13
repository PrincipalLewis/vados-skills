---
title: "Deployment record: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-13
---

# Deployment record: map recheck

Before the release. The owner releases by merging the item PR into `main`; the run runs no step on `main`. After the merge, a resumed run writes the post-release part here and starts phase 9.

## Overview

| Field | Value |
|---|---|
| Feature | The optional recheck in `design-flow-walkthrough`: a Sonnet reader with no context walks the map's live page, asks through it, and reports |
| Date | 2026-12-13 (before the release) |
| Strategy | Direct: skill files only; the merge is the release |
| Environment | Production is `main` of this repo; the README's install lines read the skill from it |
| Head | `feature/map-recheck` at `14ef999`; skill tree `defa552`, the gate's (phase 7, added check 6) |
| Status | Not released. Blocked on the owner's decision: phase 7's text line failed |

## Readiness

| Check | Result |
|---|---|
| CI (`node --test` on Node 22, GitHub only) | Green on the qa head `5345bce` (335 of 335); the item PR's run is read on its head |
| Phase 7 gate | Depth, TC-122 to TC-124, NFR-001, layout line, control: PASS. **Text line: FAIL** (P1, P3 not named). It blocks marking the item PR ready; the owner decides ([results](../70-qa/map-recheck-test-results.md)) |
| Held for the owner | One-line procedure fixes S4, S6, S7 in `references/recheck.md`, not made after the gate |
| Privacy (TC-115, TC-127) | PASS |

## Changes deployed at the release

- **Application:** `skills/design-flow-walkthrough/`: `SKILL.md` (the ask), `references/recheck.md` (session procedure), `references/recheck-task.md` (reader task), `live/recheck-task.mjs`, `live/recheck-ids.mjs`, `live/recheck-folder.mjs`, `live/recheck-depth.mjs` (new), `live/server.mjs` (the reader's second port). `live/graph.html` unchanged.
- **Tests:** nine `recheck-*.test.mjs` files in `tests/design-flow-walkthrough/`, run by the existing workflow.
- **Docs:** `README.md`, the recheck lines.
- **Infrastructure, database, configuration:** none. The marketplace file is unchanged; no agent files ship (the reader is a built-in type).

## Release steps

| # | Step | Whose | Status |
|---|---|---|---|
| 1 | Open the item PR `feature/map-recheck` → `main` as a draft | the run | after this phase merges |
| 2 | Decide on the failed text line: ship as is, change, or stop | the owner | asked, pending |
| 3 | Mark the item PR ready and merge it | the owner | not the run's |
| 4 | Update an installed copy: `/plugin update`, or the README's copy lines | each user | after 3 |
| 5 | Resume the run with the release commit: check it is on `main`, read `main`'s CI, write the post-release part here, start phase 9 | the run | after 3 |

## Rollback

- **Trigger:** on a real map, a recheck that changes a file in the map folder other than its own (folder check not clear), a reader entry left in the change-detail count, a reader call outside its list, or the owner's call.
- **Steps:** a PR on `main` that reverts the item PR's merge commit (`git revert -m 1 <merge>`); users update their copy as in step 4.
- **Data:** maps already rechecked keep `recheck-ids.txt` and `recheck-report.md`; nothing reads them after the revert, and the count leaves the listed ids out.
- **Who to tell:** the owner, the only user of the shipped skill today.

## Monitoring

No service runs: the skill writes files in each map folder. Phase 9 reads the measurement plan's metrics and guardrails from them (`recheck-report.md`, `feedback.ndjson`, `recheck-ids.txt`) per rechecked map, at Day 7 and Day 30, into `specs/90-measurement/map-recheck-results.md`. The gate runs showed each file written as the plan reads it. No dashboard or alert: the owner reads the results.

## What was not tested

- A real map, larger than the cart example (NFR-002: phase 9).
- A cloud session (TC-112 not run) and a session with no Browser pane other than a stand-in (TC-121, weak).
- The reader holds all of the session's tools and is told to use only the Browser pane; nothing blocks the rest (README line).

## Post-release part

Not written yet: the resumed run fills it after the owner's merge.
