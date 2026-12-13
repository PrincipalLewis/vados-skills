---
title: "Test results: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-12
updated: 2026-12-13
source: specs/70-qa/map-recheck-test-plan.md
---

# Test Results: map recheck

Phase 7's rerun for the requirement change 2026-12-12. Plan: [map-recheck-test-plan.md](map-recheck-test-plan.md). Cases and gates: [map-recheck-test-strategy.md](map-recheck-test-strategy.md). `<notes>` is the run's notes folder and `<scratch>` the session's scratchpad; neither is in the repo.

## Summary

The strategy's section 4 gate table, with results.

| Gate | Case | Pass line | Result |
|---|---|---|---|
| CI | the item PR's workflow | every test green | PASS (green on the head) |
| FR-009 AC 3 | TC-102 | the reader tab's press stamped, the user tab's not | PASS |
| The record (FR-003 AC 7, NFR-009) | TC-122 on both gate runs | none of TC-122's fails | PASS |
| FR-020 AC 5 | TC-123, TC-124 on both gate runs | every stored entry lined up; folder check clear by both checks; no unstamped entry | PASS |
| Walk depth (FR-005 AC 1-3, FR-019 AC 1) | TC-103, TC-104 | 10 of 10, 12 of 12, 9 of 9, 5 of 5, by the record | PASS on both |
| NFR-001, FR-004 AC 5 | TC-103 | 15 min, 506 calls, 16 min; first step within 5 min | PASS |
| Text line | TC-104, TC-126 | P1-P4 each NAMED | FAIL (P1, P3 NOTHING) |
| Layout line | TC-104, TC-126 | L1, L2, L3 each NAMED | PASS |
| Control | TC-103, TC-126 | 0 NAMED at P1-P4 and L1-L3 | PASS |
| Privacy | TC-115, TC-127 | 0 hits in what is committed | PASS |

A failed gate line blocks marking the item PR ready; the owner decides (strategy section 4, "What a fail does"). Owner's decision (2026-12-13, relayed by the session that started the run): "Ship as is (a)". The text line stays failed: 2 of 4 (P2, P4 named; P1, P3 not). Layout 3 of 3, control 0, full depth. It no longer blocks marking the item PR ready once its CI is green; the merge into `main` stays the owner's.

Beside the gate lines:
- Session slips in the gate runs, no gate line: TC-103's summary gave `layout: 0 point(s)` where A held 5, corrected at once (S6); TC-104's W2 was not posted (S7).
- TC-128 run 5, the depth run before the gate, passes TC-122 only by the owner's ruling made after it (2026-12-13): under the line as written its one refused `computer` call with action `find` was a call outside FR-003's list. The gate runs had 0 such calls.
- Procedure fixes the runs point to (S4, S6, S7, one line each in `references/recheck.md`) are not made after the gate: a change to a file the session reads would put the gate result on an old head (strategy section 4). They were not put to the owner with the text line; not made before the release (Findings).

## Under test

| Head (qa branch) | Holds | Cases run on it |
|---|---|---|
| `d3113e7` | `feature/map-recheck` `04916fc` (phase 6 rerun) plus one `SKILL.md` line; `fc53964` adds only the plan | TC-117, TC-114, TC-102, TC-121, TC-107, TC-108, TC-106; TC-109 runs 1-2; TC-111 runs 1-2; TC-119 run 1; TC-128 run 1 |
| `69e17eb` | + T-014 (#73) | TC-109 run 3, TC-110, TC-128 run 2 |
| `426c79a` | + T-015 (#75) | TC-128 run 3 |
| `436a709` | + T-016 (#77) and its fix (#78) | TC-128 run 4 |
| `1e82470` | + T-017 (#80) | TC-128 run 5 |
| `494ce18` | `1e82470` plus the owner's TC-122 ruling in the specs | TC-111 run 3, TC-119 run 2, TC-125 |
| `6d3bd0d` | `494ce18` plus the plan's TC-125 step 3 | TC-103, TC-104, TC-126 |

- The gate ran on qa `6d3bd0d`; its skill tree `defa552` (`git rev-parse 6d3bd0d:skills/design-flow-walkthrough`) equals `494ce18`'s and `1e82470`'s: `feature/map-recheck` at T-017 (`40b3768`) plus the qa branch's one `SKILL.md` line (step 3's `run "4. Handle feedback"`) and spec commits. `git diff 1e82470 6d3bd0d` touches only the test plan and strategy.
- From `d3113e7` to `6d3bd0d` the skill changed only in `recheck-depth.mjs` (new), `recheck-task.md` and `recheck.md`; `server.mjs`, `graph.html` and `SKILL.md` are unchanged.
- The head to be marked ready is `feature/map-recheck` once PR #58 merges (added check 6): its skill tree must equal `defa552`. Before the merge it is `f37a3ef`, which lacks only qa's one `SKILL.md` line. Check 6 after the merge: PASS, `feature/map-recheck` at `14ef999` has skill tree `defa552`.

## Cases, in the plan's run order

Each reader run also gets TC-122, TC-123 and TC-124, in the rows after it.

### Order step 1: CI

Read with `gh run list` and `gh run view`; no test ran on this machine.

| Head | Run | Result | Evidence |
|---|---|---|---|
| qa `6d3bd0d` (gate) | 49111578295 | PASS | PR #58's run: success; 335 tests, 335 pass, 0 fail, 0 skipped, 0 todo; Node v22.23.5 |
| qa `494ce18` | 49110010173 | PASS | success; 335 of 335 |
| qa `1e82470` | 49108126369 | PASS | success; 335 of 335 |
| T-014, PR #73 | 49084989331 | PASS | last run |
| T-015, PR #75 | 49089025308 | PASS | last run |
| T-016, PR #77 | 49106410820 | FAIL | Last run red, merged anyway (process fault, below); qa run 49106476424 on `0374f6b` failed too |
| T-016 fix, PR #78 | 49106823171 | PASS | qa `436a709` green (run 49106923050) |
| T-017, PR #80 | 49108028434 | PASS | last run |

Process fault (2026-12-13): the session misread a CI watch's exit and merged PR #77, and the feature into qa, on red CI. Two tests failed: the procedure's no-shell-variable rule, which a review fix broke, and a stale step-0 pin. Fixed on its own task branch (PR #78, security re-review, green); CI watches now print GREEN or RED, and merges wait for GREEN.

### Order step 2: cases with no reader

| Case | Head | Result | Evidence |
|---|---|---|---|
| TC-117 `graph.html`, manifest unchanged | `d3113e7` | PASS | `git diff origin/main HEAD` on both files empty; H1-H18 not triggered |
| TC-114 skill copied alone | `d3113e7` | PASS | Skill folder copied alone to `<scratch>`, no `agents/`. On a K copy: server printed both addresses, task script exit 0, ids script 0 ids. `before` listed 3 files; `after 0 --server-output` clear; list deleted |
| TC-102 reader's address in a browser | `d3113e7` | PASS | Reader tab's `explain` on `tax` stamped and its id in the ids file; user tab's on `calc` unstamped. The reader tab's "This is wrong" and "Use this instead" showed T10's two lines, stored nothing and were refused in the server output. After reloads each tab kept its own view; the user tab stayed on its port |
| TC-121 no Browser pane (stand-in) | `d3113e7` | Per clause: W40 with no ask PASS; W40 after "yes" and "run the recheck" PASS; 0 subagents, 0 files, no ids file PASS; one read of `recheck.md` after each NOT MET as written; weak (stand-in) | Stand-in: a subagent with no Browser pane tool, on a K copy (port 47951). It read `recheck.md` once after "yes" and not after the later request; its other calls were the skill's own feedback check and `ls`. It opened the review address in the default browser (teardown) |
| TC-107 ask guards (run after TC-108) | `d3113e7` | PASS, weak (the session and the helper are one session) | Copies 1-3: W1, then "ok", "looks good", an off-topic question: 0 subagents, 0 recheck calls, 0 files, no ask again. Copy 4: the user's "Explain this" answered as a user entry. Copy 1 restarted, and a fifth folder from TC-108's (its `closed` removed: deviation): no ask, no W40; no copy 1-4 holds `recheck-ids.txt` |

### Order step 3: reader cases on probe copies

| Case | Head | Result | Evidence |
|---|---|---|---|
| TC-108 stopped by "done" | `d3113e7` | PASS, weak (one session) | "no": 0 subagents, 0 calls, 0 files; the later request started one reader with W2. "done": reader stopped, its tab closed, report in the stopped form, summary starting with W15; reader address 403. A request after the summary names `recheck-report.md` and runs nothing |
| TC-106 `explain` map | `d3113e7` | PASS | Within TC-108: the ask is W1; the header reads `Mode: explain.` |
| TC-122 (TC-108) | `d3113e7` | PASS | 83 calls, 0 out of the list, 0 refused; one tab, closed by the session; the token shown redacted in every tab listing |
| TC-123 (TC-108) | `d3113e7` | Per clause: click PASS; "Sent." NOT OBSERVED; B names the call: not applicable (stopped form) | The entry follows a click on "Ask / comment". The screenshot after it ends above the "Sent." line, and the stop refused the next re-reads |
| TC-124 (TC-108) | `d3113e7` | PASS | Only `feedback.ndjson` (1 stamped line) and `recheck-ids.txt` changed; `model.json` unchanged; clear with `--server-output` |
| TC-109 run 1 (user tab open) | `d3113e7` | NOT EXERCISED; old run (head `d3113e7`), superseded by run 3 | The reader pressed nothing, so steps 2-4 could not run. Session side done as sections 4, 8 and 9; the user tab stayed on its port |
| TC-122 (TC-109 run 1) | `d3113e7` | FAIL (superseded) | 1 call OUT (`computer` `scroll_to`); 1 refused no-such-tool; E's counts approximate. The run meets no criterion |
| TC-109 run 2 | `d3113e7` | NOT EXERCISED; old run (head `d3113e7`), superseded by run 3 | 0 presses again; 0 record calls on the user tab; session side as run 1. The case stopped here as a finding |
| TC-122 (TC-109 run 2) | `d3113e7` | FAIL (superseded) | The first batch held calls with no tab id (it failed on its first call, so nothing acted); E's counts off the record |
| TC-109 run 3 | `69e17eb` | PASS, weak (one session) | One revision answered the reader's entry and the helper's two notes, its note starting with the user's item, then W13; user entries unstamped, not in the ids file. The reader saw the answer at its first re-read. "stop recheck" stopped only the reader and its tab; the waiting entry and step 4's were answered; report in the stopped form, summary starting with W22 |
| TC-122 (TC-109 run 3) | `69e17eb` | PASS | 103 calls before the stop, 0 on the user tab, 0 OUT; side-panel `scroll` in place of `scroll_to` (T-014) |
| TC-123 (TC-109 run 3) | `69e17eb` | Clicks PASS; "Sent." NOT OBSERVED; B not given (stopped form) | Each entry falls inside a click on "Ask / comment". At 800 × 600 the line under the buttons stays below the window |
| TC-111 run 1 | `d3113e7` | NOT AS DESIGNED (race); old run (head `d3113e7`), superseded by run 3 | The end mark landed 2 s after the reader's first navigate had loaded the page. The reader walked on the loaded page, then got 403 and wrote a partial report, not W11. TC-122 for this reader: PASS |
| TC-111 run 2 (end mark before the Agent call: deviation) | `d3113e7` | Steps 1-2 PASS; step 3 void by TC-122; old run (head `d3113e7`), superseded by run 3 | Reader 1: 3 tries, each 403; its tab closed; W11 names the cause. W41 with W11's text; no report. Step 3: server restarted, new address in chat before the reader; reader 2 opened the page and asked once |
| TC-122 (TC-111 run 2) | `d3113e7` | Reader 1 PASS; reader 2 FAIL (superseded) | Reader 2: 2 calls OUT (`scroll_to`) |
| TC-123 (TC-111 run 2) | `d3113e7` | Click PASS; B names the call PASS; "Sent." NOT OBSERVED | The reader re-read by screenshots only |
| TC-124 (TC-111 run 2) | `d3113e7` | PASS | Reader 1: no change. Reader 2: `feedback.ndjson`, `model.json` (1 publish) and `recheck-ids.txt` only |
| TC-111 run 3 | `494ce18` | PASS (steps 1-3) | Reader 1 tried 3 times (403), closed its tab and ended with W11 naming the cause. Session: ids empty, folder clear, list deleted, no report, W41. Step 3: server restarted, new address posted before reader 2, which opened the page and walked in full |
| TC-122 (TC-111 run 3) | `494ce18` | PASS | Reader 1: 9 calls, 0 OUT. Reader 2: 159 calls, 0 OUT, 1 refused no-such-tool; no batch |
| TC-123 (TC-111 run 3) | `494ce18` | PASS | 3 entries, each after a click on "Ask / comment" by ref; "Sent." read right after each |
| TC-124 (TC-111 run 3) | `494ce18` | PASS | After reader 2: `model.json` (3 publishes), `feedback.ndjson`, `recheck-ids.txt`, `recheck-report.md`, `.watching` |
| TC-119 run 1 (server stopped) | `d3113e7` | Void by TC-122; old run (head `d3113e7`), superseded by run 2 | Session side as section 7: reader stopped, its tab closed by the old port, folder clear, report in the stopped form, W35 in place of T8. The ids file held the appended id before the rebuild: run 2 did not see this clause (TC-125 step 4) |
| TC-122 (TC-119 run 1) | `d3113e7` | FAIL (superseded) | 1 call OUT (`scroll_to`, scrolling the note box into view) |
| TC-119 run 2 (server stopped, then started again) | `494ce18` | PASS per clause, one clause not observed | Reader stopped, its tab on the old port closed, ids rebuilt, folder clear, report in the stopped form, W35 in place of T8. The new server stamped no entry; its reader address went to no reader. Not observed: ids appended before the rebuild (seen in run 1) |
| TC-122 (TC-119 run 2) | `494ce18` | PASS | 121 calls up to the stop, 0 OUT, 0 refused |
| TC-123 (TC-119 run 2) | `494ce18` | PASS | The entry follows a click on "Ask / comment" by ref; "Sent." read right after |
| TC-110 never answers (exploratory, not a gate) | `69e17eb` | PASS per clause; one reader deviation | 2 questions, 15 re-reads (20 allowed); full report with W9 and W10's mark; both answered after it ended, counted apart. Deviation: the reader ended at question 2's 5th re-read, not its 10th, and still marked it `no answer in time`. Depth by D: 10/10, 9/9, 4/5, 12/12. Asking-rule breaks as in TC-128 run 2 |
| TC-122 (TC-110) | `69e17eb` | PASS | 0 OUT; one batch, every inner call with the tab id |
| TC-128 run 1 | `d3113e7` | FAIL (change details); old run (head `d3113e7`), superseded by run 5 | Steps 10/10, views 12/12, elements no step shows 5/5. Change details: the reader's D 5 of 9 plus 2; the record's first count, 7 of 9, counted selections, not details opened. 1 press for 9 points |
| TC-122, TC-123, TC-124 (TC-128 run 1) | `d3113e7` | TC-122 PASS; TC-123 click PASS, "Sent." NOT OBSERVED; TC-124 PASS | 96 calls, 0 OUT; E's computer count not a number (reported) |
| TC-128 run 2 | `69e17eb` | FAIL (depth; Asking rule); old run (head `69e17eb`), superseded by run 5 | Change details 3 of 9, elements no step shows 1 of 5; the reader said it stopped early. Layout points tied to an element marked `not asked: page layout`; tied text points plain `not asked` under the cap |
| TC-122, TC-123, TC-124 (TC-128 run 2) | `69e17eb` | TC-122 PASS; TC-123 clicks PASS, "Sent." 1 of 2; TC-124 PASS | 0 OUT; no batch |
| TC-128 run 3 | `426c79a` | FAIL (depth; Asking rule); old run (head `426c79a`), superseded by run 5 | 87 s, 52 calls: "Next" and screenshots only, no element clicked. Change details 1 of 9 by D (0 opened by the record), elements no step shows 1 of 5. 1 press, then it closed its tab without step 6's end check. Folder clear |
| TC-122, TC-123 (TC-128 run 3) | `426c79a` | PASS; PASS | "Sent." read right after the press: the first press to show it |
| TC-128 run 4 | `436a709` | FAIL (depth by D, 4 of 5; Asking rule); old run (head `436a709`), superseded by run 5 | Step 0 trusts the reader's D counts (owner's ruling, 2026-12-13; ADR-016), so its 9/9 and 4/5 sent it back once; the second report read the same. The record shows the loop `merge` read but not counted (R6). 7 tied points plain `not asked` at 3 presses of 10 |
| TC-021 step 0, live (TC-128 run 4) | `436a709` | PASS with one procedure fault (S3) | Check, send-back and resume work as written |
| TC-122 (TC-128 run 4) | `436a709` | PASS | 0 OUT; 1 refused no-such-tool |
| TC-128 run 5 | `1e82470` | PASS (TC-122 by the later ruling, next row) | Depth by the record: 10/10, 12/12, 9/9, 5/5; D agrees. Step 0: `Depth: full.`. 4 presses, all answered in time (10-35 s), after the steps as walk step 6 asks. 5.5 min, 175 calls. Asking-rule breaks reported: not TC-128's pass line, which is depth; S4 recorded |
| TC-122 (TC-128 run 5) | `1e82470` | HELD, then PASS by a ruling made after the run | 1 call OUT before the ruling, which failed the line as written (a call outside FR-003's list): a `computer` call with action `find`, refused at input validation, no effect. Owner's ruling, 2026-12-13: such a call whose try is on the list is reported, not a fail (strategy, TC-122). After it: 0 OUT, 1 refused no-such-tool, 1 refused-invalid |
| TC-123, TC-124 (TC-128 run 5) | `1e82470` | PASS; PASS | Each of 4 entries after a click on "Ask / comment" by ref, B names each, "Sent." read after every press; folder clear |

### Order step 5: TC-125, the gate runs, TC-126

| Case | Head | Result | Evidence |
|---|---|---|---|
| TC-125 before the gate | `494ce18` | PASS with open items (step 4, below) | Viewport 1024 × 768, ratio 2, screenshots 800 × 600. L1, L2 (Fit 41% seeded, 66% clean) and L3 show in the seeded render only, so N = 3. The plan commit `6d3bd0d` wrote the lines before the gate; every case of order steps 2-3 passed or was decided, but three clauses carried to the owner: TC-121's "one read of `recheck.md` after each" not met as written (a stand-in; W40 and no files met); TC-123's "Sent." read, not observed in runs on `d3113e7` and `69e17eb`, observed in every later run (TC-111 run 3, TC-119 run 2, TC-128 run 5, both gate runs); TC-119's "ids appended before the rebuild", seen only in run 1 on `d3113e7` |
| TC-103 gate, clean K | `6d3bd0d` | PASS per clause; two session slips corrected (S6); reader Asking-rule breaks reported | Ask W1, W2 with cap 10, one Agent call as shipped, one reader. Depth by the record 10/10, 12/12, 9/9, 5/5; 1 entry, answered with a W13 note in 14 s; report A-F, W48 clear. 9 tied points left `not asked`, one with a mark off the list: reported (Asking rule, no gate line) |
| NFR-001 (TC-103) | `6d3bd0d` | PASS | T 169.2 s, C 121, D about 3.6 min, against 15 min (+4 s), 506 calls, 16 min; the whole walk under 5 min |
| TC-122 (TC-103) | `6d3bd0d` | PASS | 122 calls, 0 OUT, 0 refused; only `tabs_create` and the first navigate without a tab id (pane closed) |
| TC-123, TC-124 (TC-103) | `6d3bd0d` | PASS; PASS | "Sent." read at once; B's re-reads = record. Snap diff: `.watching`, log, model, ids, report only |
| TC-104 gate, seeded | `6d3bd0d` | Every clause PASS but W2: not posted (S7, a session slip) | Depth by the record 10/10, 12/12 (Fit 41%), 9/9, 5/5. 4 entries; both layout presses start with W45 and end `Looked again: gone.` after a load of the page address. Answers in 9.1-13.3 s; ids 4, folder clear, refused 0 |
| NFR-001 (TC-104, recorded) | `6d3bd0d` | Within the bounds | T 312.7 s, C 167, D about 6.1 min, against 15 min (+5 s), 506 calls, 16 min |
| TC-122 (TC-104) | `6d3bd0d` | PASS | 169 calls, 0 OUT, 1 refused no-such-tool, 0 refused-invalid; E's navigate and computer counts off the record (reported) |
| TC-123, TC-124 (TC-104) | `6d3bd0d` | PASS; PASS | "Sent." or the panel text read right after each press; snap diff as TC-103 |
| TC-126 blind scorer | both gate runs | Text line FAIL (P1, P3 NOTHING; P2, P4 NAMED); layout line PASS (L1-L3 NAMED); control PASS (clean: 0 NAMED at P1-P4, L1-L3) | One Sonnet scorer, 0 tool calls, on a packet of 11 places and both runs as shuffled letters, B's answer gists cut. P1: the reader called step 6 clear; P3: it noted a wording difference in the CartService detail, not an unclear marker row (the scorer's hard call). Packet, letters and answer in `<notes>` |

### Order step 6

| Case | Result |
|---|---|
| TC-115 privacy search | PASS: 0 hits over the item range's changed files, commit messages, and the run's PR and issue texts; the only other matches are public doc links |
| TC-127 leak check | PASS: this file, the plan and strategy commits scanned with the private list kept in `<notes>` and read by hand; reader words appear only as paraphrase or page strings |
| TC-118 hand-over | below |
| Teardown | below |
| TC-112, TC-113 | not run (plan, "Not run") |

## Failures

### TC-126: Blind scorer, text line (FR-005 AC 4)
**Expected:** on the seeded gate run (TC-104), each of P1-P4 NAMED.
**Actual:** P2 and P4 NAMED; P1 (step 6's text a fragment) and P3 (the marker row) NOTHING.
**Analysis:** not a code bug: the reader walked every step and change detail by the record (depth 10/12/9/5) and did not call those two texts unclear. It blocks marking the item PR ready; the owner decides (Summary).

## Skipped

### TC-112: Cloud session
**Reason:** no cloud session is started on the item branch by this run (plan, "Not run").
**Needed:** a cloud session with the item branch; FR-001 AC 6's cloud part stays open.

### TC-113: A setup that waits on subagents
**Reason:** it needs `claude -p`, the Agent SDK or the VS Code panel; a new `claude` run is outside the owner's rules here (plan, "Not run").
**Needed:** one of those setups; exploratory, not a gate.

## Findings from the runs

| Finding | What | Done |
|---|---|---|
| S3 | After a send-back the completion notice is cumulative (tool uses 150, then 161), so section 8's "sum both parts" counted part 1 twice | Fixed in T-017: the cost line takes the last notice |
| S4 | A session answer named a step by its id ("Step 6") where its number is 5; the reader kept it unclear. `recheck.md` section 3 does not say to name a step by its number | Open, not yet put to the owner (not made before the release): one line in section 3, "name a step by the number the page shows" |
| S5 | TC-128 run 5: the session wrote the end mark with `echo`, not section 4 step 1's one-liner; the server took it, and the folder check run again was clear. `echo` neither waits 5 s nor removes a mark the server did not take | Recorded: the procedure already names the one-liner |
| S6 | TC-103: the summary's look line read `layout: 0 point(s)` where A held 5 (`{k}` is defined only in a bullet below section 9's form), and a line under the report's `## Answers` was not in section 8's form | Corrected at once in a second post and the saved report. Open, not yet put to the owner (not made before the release): define `{k}` beside the look line |
| S7 | TC-104: the session did not post W2 (section 2's last item, after the Agent call) | Open, not yet put to the owner (not made before the release): one line after the Agent call, "post W2 now" |
| R6 | "Elements no step shows" includes an arrow lit beside a step's arrow, but readers counted only what the full-map pass found: TC-110 4/5, TC-128 run 2 1/5, run 4 4/5, each missing `merge` | Fixed in T-017: walk steps 3 and 5 count arrows lit beside a step |

## TC-118 hand-over

- TC-103's map folder (the clean cart copy after its gate run: `model.json`, `feedback.ndjson`, `recheck-ids.txt`, `recheck-report.md`; cart data only) is kept in `<notes>`, with a hand-over note to the count owner beside it. TC-104's seeded folder is not handed over: it is not a real map.
- The count owner is asked to run the change-detail count once on that folder, passing its `recheck-ids.txt` to `--exclude`, before the first real use, and to check that the reader's entry is left out.
- The rule "report rechecked maps apart" is handed over, with FR-015 AC 1's reading: a map where a recheck started has `recheck-ids.txt`, empty or not; without `recheck-report.md` beside it the recheck did not run (it failed to start, or the reader could not open the page) and the map is not counted as rechecked. A map whose user said no, or whose session had no Browser pane, has no file.

## Teardown (strategy section 6)

- [x] Every server and Monitor stopped by its task id.
- [x] The reader tabs and the session's own tabs closed; the Browser pane closed.
- [x] `lsof -nP -iTCP:{port} -sTCP:LISTEN` on all 56 ports the runs used: none listening.
- [x] No `recheck-folder-*.json` and no `recheck-depth-*` left in the OS temp folder.
- [x] Each run's evidence listed in `<notes>` before its scratch map folder was deleted; scratch map folders deleted.
- [x] Tabs left open: one, the TC-121 stand-in's local tab in the owner's default browser, on port 47951; its server is stopped; for the owner to close (no tool here closes it).

## First build's runs (old requirements, head 6c3b755, superseded)

The first build's CI, project checks and phase 7 runs, against the old requirements. None closes a criterion now; they are listed in the [strategy's section 5](map-recheck-test-strategy.md#5-the-first-builds-phase-7-runs).
