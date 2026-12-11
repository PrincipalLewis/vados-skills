---
title: "Test plan: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-12
source: specs/70-qa/map-recheck-test-strategy.md
---

# Test plan: map recheck

Phase 7's plan. The cases, steps and pass lines are the [test strategy](map-recheck-test-strategy.md)'s (TC-001 to TC-120); its Coverage table is this plan's coverage matrix, unchanged. This file adds what phase 6 changed, the run order, what is not run, and checks the strategy missed. Results: [map-recheck-test-results.md](map-recheck-test-results.md).

Under test: `feature/map-recheck` at `6c3b755` (PR #57 merged, all eight tasks). The qa branch adds `c1f8a29`: fixes from the session's whole-change code review, in 6 files.

## Scope

- 90 criteria: 23 **CI**, 63 **phase 7 run**, 4 **Phase 9** (requirements, tags). Phase 9's are out of scope (strategy section 6).
- No P0 without code: eight of eight tasks done (summary, Completed Tasks).
- Confidence Low: ADR-006 to ADR-008 get live runs (TC-101, TC-102, TC-105, TC-106, TC-116), not only CI.
- Spec and design differ; tests follow the build (strategy, Scope): the reader may send only `explain` and `note` (ADR-010); a second port, not a second token (ADR-006); ux reader rule 2 dropped, TC-102 checks the separate stored view.
- Phase 6 deviations that change a case (summary, Deviations):
  - End signal `.recheck-ended`; a mark present at start is removed (TC-004, TC-108, TC-109, TC-111, TC-119).
  - Start order: `recheck-task.mjs`, then `recheck-ids.mjs` just before the Agent call; a later request keys on `recheck-report.md` (TC-103, TC-105 step 3).
  - W37-W39 added: no reader installed, a bare type's tools line differs, a failed start (pinned in TC-011; seen in TC-106 step 2, TC-111).
  - The copy in a fresh `mktemp -d` folder, deleted at every end of a copy-path run (TC-105, TC-111).
  - Readers treat page and copy text as data; TC-101 also probes `file://` and a browser-internal address.
- Phase 6 open items for phase 7 (summary, Open Items): the whole-change code review (the session's, on `6c3b755`; results, run section); TC-101's open facts; whether the reader's presses show on the user's open page (TC-102); whether `Read` cuts the copy's one-line model (added to TC-105, section 3).

## 1. CI tests

TC-001 to TC-017 as the strategy's section 1, in 8 files of `tests/design-flow-walkthrough/`. They run only in the repo's `test` workflow (Node 22) on a pull request; `node --test` never runs on this machine (initiative brief, Setup). Pass line: the whole suite green, existing tests included. Phase 7 reads the runs (`gh run list`, `gh run view <id> --log`) and maps each CI criterion to its file, test and run (results, section 1).

`c1f8a29` changes inputs of TC-010 (`SKILL.md` item 3), TC-013 (W33 in `README.md` and its test constant), TC-014 (every skill file) and TC-015 (`references/recheck-task.md`) after the last run. The phase 7 PR's run reads them.

## 2. Phase 7 runs

Run by the top-level session as the answering session, a helper playing the user (strategy section 2, "Who answers"); not by this plan's writer.

**The agent list.** The session does not see the worktree's `.claude/agents/`: TC-101 step 1 got "Agent type 'recheck-copy-reader' not found"; the session watches the folder it started in, above the worktree. The shipped definitions there need the owner's yes, asked by message, the copies deleted at the end of phase 7 (strategy section 2, "What is known"). Without the yes, the strategy's stand-in runs: each state below is what the session is told to take as each reader, and FR-003 AC 1 and FR-018's setup part stay open (strategy, probe table, "Not found, and no yes").

**Order, by the agent-list state.** Files are only added (none, then the copy reader, then both), so the "deleted" preconditions of TC-105 (no `recheck-reader` listed) and TC-106 step 2 (no reader listed) hold by "not yet added", with no wait for a removed file to leave the list (TC-105's precondition). TC-102 and TC-114 to TC-117 need no reader.

| # | State | Cases, in order | Why here |
|---|---|---|---|
| 1 | none | TC-117, TC-116, TC-114, TC-115, TC-102, TC-106 step 2 | No reader needed; TC-106 step 2 needs none listed |
| 2 | copy reader only | TC-101 steps 1-2 (copy type), TC-101 step 3, TC-105 | The copy probe before any copy-reader run; TC-105 needs no `recheck-reader` listed |
| 3 | both | TC-101 steps 1-2 (page type) and 4-6; TC-103, TC-104 steps 1-2, TC-111; TC-104 step 3; TC-106 step 1, TC-107, TC-108, TC-109, TC-110, TC-119 | Steps 4-6 gate every page-path run; TC-104 step 3's blind packet needs the reports of TC-103, TC-104, TC-105 and TC-111; TC-107 step 4 needs TC-103's folder |
| 4 | end | Teardown (strategy section 5) | Servers, Monitors, tabs, ports, scratch copies, `.claude/agents/` copies |

**Not run:**
- TC-112: needs a cloud session on the item branch with the plugin; FR-001 AC 6 stays open.
- TC-113: needs `claude -p`, the Agent SDK or the VS Code panel, a new `claude` run outside the owner's rules; FR-002 AC 5-6 open, not a gate.
- TC-118's count: the count owner's, before the first real use; phase 7's results hold the hand-over lines only.
- TC-120: the owner's, before the item PR merges into `main`; phase 8 carries it to the item PR.

## 3. Consider the opposite: additions

Beyond the strategy's table:

| Could pass while broken | Check |
|---|---|
| CI green on a tree other than the head under test | The run's checkout tree equals the head's (`git log -1 --format=%T`); a head with no run waits for its PR's run |
| A test counted that never ran | The log's `# skipped 0` and `# todo 0`; every named test of the 8 files has an `ok` line |
| The copy reader's `Read` cuts the copy's one-line model (cart: 7,605 characters), so the copy path reads part of the map with no sign | TC-105: the reader's record shows the model line read whole; else a fail reported to phase 6 |
| An agent list left from the previous state | The list checked before each state's first ask |
| A fix after the last run breaks a pinned text | `c1f8a29`: no test pins a replaced string (grep over `tests/`); its files re-run on the phase 7 PR |

## Questions and answers

Automatic mode: no one was asked. Each question the qa skill's steps ask, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Inputs? | Requirements, stories, the implementation summary, API contracts, data models, the test strategy, the tests, the workflow | qa step 1; initiative brief, Setup |
| 1 | `requirements.md` and `summary.md` under those names? | The `map-recheck-` files | initiative brief, Setup, output paths |
| 1 | P0 with no code? | None | summary, Completed Tasks |
| 1 | Deviations? | Tested as built; listed in Scope | summary, Deviations |
| 1 | Coverage raised for low confidence? | Yes: live runs for ADR-006 to ADR-008 | strategy, Scope |
| 1 | Checkpoint: confirm the scope? | Not asked: automatic mode; questions go to the session that started the run | initiative brief, front matter; Setup, notifications and asks |
| 2 | Notes on AI-written code? | Edge, safety and import cases in TC-002 to TC-009 and TC-014; the live limits in TC-101 | the skill's testing notes; strategy section 1 |
| 2 | Framework? | `node:test` on Node 22 in the existing workflow | `.github/workflows/test.yml` |
| 2 | An end-to-end case per P0 story? | TC-101, TC-103, TC-104, TC-105, TC-107 | strategy, Questions and answers |
| 2 | Consider the opposite? | The strategy's table plus section 3 | strategy; this file |
| 2 | Checkpoint: confirm the plan? | Not asked: automatic mode | initiative brief, front matter |
| 3 | Run the tests here? | No: CI runs only in the GitHub workflow, read by `gh`; the live runs are the top-level session's | initiative brief, Setup, test; strategy section 2 |
| 3 | Write test code? | No: written in phase 6; qa fixes nothing | summary, File Manifest; qa, Non-Goals |
| 4 | Where to write? | This file, `map-recheck-test-results.md`, two rows in `index.md` | initiative brief, Setup, output paths |
| 5 | Branch and staging? | `phase/map-recheck/qa`, staged by path, not `git add -A` | the run's task |
| 6 | Report and decision gate? | Reported to the session that started the run; the ship decision waits for the live runs | initiative brief, Setup |
