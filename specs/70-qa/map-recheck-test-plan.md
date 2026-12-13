---
title: "Test plan: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-12
revised: 2026-12-13 (phase 7 rerun: requirement change 2026-12-12, phase 6 rerun)
source: specs/70-qa/map-recheck-test-strategy.md
---

# Test Plan: map recheck

Phase 7's plan for the rerun. The cases, steps and pass lines are the [test strategy](map-recheck-test-strategy.md)'s, as revised for the requirement change 2026-12-12; its Coverage table is this plan's coverage matrix. This file adds what phase 6 changed, the run order, what is not run, what TC-125 writes before the gate, added checks, and the opposite. Results: [map-recheck-test-results.md](map-recheck-test-results.md).

The first build's plan (head `6c3b755`, the old requirements) is replaced; its runs are listed in the strategy's section 5 and the results file.

## Under test

- `feature/map-recheck` at `04916fc`: the phase 6 rerun PR #71 merged (T-009 to T-013, PRs #66-#70).
- The qa branch adds the merge `e64d44d` and keeps one fix from the first phase 7's code review: `SKILL.md` step 3's "then run "4. Handle feedback"". No test pins step 3's wording (grep over `tests/`).
- Every run uses the qa branch's tree: `04916fc` plus that one `SKILL.md` line. CI is read from PR #58's `test` runs on the qa head.
- Fixes from phase 7's runs, each a task PR into `feature/map-recheck`, merged into the qa branch: T-014 (#73), T-015 (#75), T-016 (#77, its fix #78), T-017 (#80). Each case's row in the results names the head it ran on; the gate ran on qa `6d3bd0d`, whose skill tree equals `494ce18`'s (`feature/map-recheck` at T-017's merge, plus the qa branch's one `SKILL.md` line and spec commits, among them the owner's TC-122 ruling and TC-125 step 3).
- T-016 adds TC-021 (CI: `recheck-depth.test.mjs` and the session-file pins), read from CI like the other CI cases.

## Scope

- 102 criteria, as the [requirements](../20-product/map-recheck-requirements.md) now stand: 22 **CI**, 76 **phase 7 run**, 4 **Phase 9** (93 acceptance criteria, 9 NFRs; FR-003 AC 1, FR-010 and FR-018 removed). Phase 9's are out of scope (strategy section 7). FR-002 AC 5-6 and FR-008 AC 2 are *exploratory*: recorded, not gates.
- No task without code: T-009 to T-013 done ([summary](../60-implementation/map-recheck-summary.md), rerun part, Completed Tasks); T-014 to T-017 done in phase 7 (rows in the [task list](../50-dev-plan/map-recheck-tasks.md)).

Phase 6 deviations that change a case (summary, rerun part, "Deviations from Plan"):

| Deviation | Case | What phase 7 reads |
|---|---|---|
| Flow titles quoted and cleaned | TC-009 (CI); TC-103 | the title and each flow title in quotes in the prompt |
| The ids rule compares all stamps in the log | TC-124 (b), TC-109; TC-018 (CI) | `recheck-ids.txt` equal, as a set, to every stamped id in the log. No phase 7 run starts with stamps already in the log, so that half is CI's only |
| Links at accepted names; capped shown names | TC-018 (CI) | nothing live |
| The `FEEDBACK` field match | TC-124 (a); TC-018 (CI) | `after` given `--server-output`; the shipped check reads no stamp, so TC-124 (c) reads each added line's `sender` |
| `run_in_background: true` and its fallback line | FR-002 AC 1, AC 6; TC-103, first on TC-108 | added check 1 |
| The cut of every piece of reader text; the folder check's output is reader text (review fix) | TC-011 (CI); TC-103, TC-111, TC-127 | added check 5 |
| The tab close by port | TC-108, TC-109; also TC-111, TC-119 | only tabs on the reader's port closed; in TC-109 the user's tab stays on the user's address |
| A failed Agent call ends the address, rebuilds the ids file, runs `after` and deletes the list (review fix) | TC-111; TC-011 (CI) | TC-111 shows the same end steps after W11. No phase 7 case makes the Agent call fail: that form is CI's only |
| The report kept on a late jump to section 7 | TC-119 | the stopped form when the server went first; the full form when the reader's last message came first (read which, in the session's transcript). Section 7's `OTHER changed feedback.ndjson` after a restart is shown by no run: no case sends a user entry after a restart |
| A reader end with no report goes to the end steps (review fix) | TC-119; any run whose reader ends in an error | the report in the stopped form, the summary with section 6's heads and look line; in a gate run that is the copy's gate result |
| `recheck-report.md` not accepted by the folder check (review fix) | TC-124 | added check 4 |
| The new address goes to the user before the reader starts | TC-111 step 3; TC-011 (CI) | the new address in chat before the Agent call |
| README: any agents folder wording, the reach line, the recheck-files line; W1 kept | TC-013, TC-010 (CI); TC-103, TC-115 | W1 word for word in the ask |
| The earlier-installs line dropped; review items not taken | none | - |

Open items for phase 7 (summary, rerun part, "Open Items"):

| Open item | Where phase 7 reads it |
|---|---|
| Changes 7-9 of the task ran in no probe | TC-128 is their first run, on a probe copy; a shortfall is fixed in the task text and TC-128 runs again, never on a gate copy |
| The `run_in_background` check (FR-002 AC 6) | added check 1 |
| Nested-session reach, open from T-013's security review | not run: the skill's session here is the top-level one (strategy section 2); stays open |
| The reader's deferred tools | added check 2 |
| One recheck at a time per folder | each run has its own folder; runs go one at a time |
| A list file left in the OS temp folder | added check 3 |
| The stamp not cross-checked | TC-122 (a file or shell call voids the run); TC-124 (c) |
| A server restart mid-run | TC-119 run 2 restarts the server but sends no user entry after it, so its `OTHER changed feedback.ndjson` is shown by no run; an `OTHER` line there is a TC-124 finding |

## Coverage Matrix

The strategy's [Coverage](map-recheck-test-strategy.md#coverage) table is this plan's coverage matrix: every criterion by requirement, with its CI case, phase 7 run case and phase 9 line. Not copied here. The gate lines:

| Requirement | Test Cases | Type |
|---|---|---|
| FR-005 AC 4 (text line) | TC-104, TC-126 | Phase 7 run, blind scorer |
| FR-019 AC 3 (layout line) | TC-104, TC-126 | Phase 7 run, blind scorer |
| FR-005 AC 5, FR-019 AC 4 (control) | TC-103, TC-126 | Phase 7 run, blind scorer |
| FR-020 AC 1, AC 4, AC 7 (before the gate) | TC-125 | Phase 7 run |
| NFR-001 (time and calls) | TC-103, TC-104 | Phase 7 run |

## Test Cases

Each case's requirement, preconditions, steps and expected result are the strategy's, sections 1 to 3 (TC-0NN in CI, TC-1NN in phase 7 runs), not copied here. The gate cases:

### TC-001: CI tests, TC-001 to TC-021
**Requirement:** strategy, section 1 (each case's criteria). **Type:** Unit and integration, `node --test` in CI on Node 22. **Expected:** every test green on the head under test (results, order step 1).

### TC-125: Before the gate
**Requirement:** FR-020 AC 1, AC 4, AC 7. **Type:** Phase 7 run. **Steps and expected:** strategy, TC-125; its step 3 is "Written before the gate" below.

### TC-103: Gate run, clean cart copy (the control)
**Requirement:** strategy, TC-103. **Type:** Phase 7 run, the shipped reader. **Preconditions:** TC-125 done; a fresh clean copy. **Expected:** strategy, TC-103.

### TC-104: Gate run, seeded copy
**Requirement:** strategy, TC-104. **Type:** Phase 7 run, the shipped reader. **Preconditions:** TC-125 done; a fresh seeded copy (P1-P4, D1, D2, L1-L3). **Expected:** strategy, TC-104.

### TC-126: The blind scorer
**Requirement:** FR-020 AC 3; FR-005 AC 4, AC 5; FR-019 AC 3, AC 4. **Type:** Sonnet scorer with no tools. **Expected:** the pass lines in "Written before the gate".

## Run order

The strategy's section 3, "Order". Every reader run also gets TC-122, TC-123, TC-124, TC-127 on its report and typed text, and added checks 1-5 (strategy section 3, "Common setup").

1. CI green on the head under test (PR #58's run on the qa head).
2. Cases with no reader: TC-117, TC-114, TC-102, TC-121; TC-107 after TC-108 (its step 4 needs TC-108's folder).
3. The other reader cases, on probe copies only, so no shipped reader walks a gate copy before its gate run: TC-108 (with TC-106), TC-109, TC-111, TC-119, TC-110, then TC-128, the depth check before the gate (steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5).
4. A fail in 2 or 3 goes to phase 6; the case runs again on the fixed head. A depth shortfall in TC-128 is fixed in the task text and TC-128 runs again on a probe copy, never on a gate copy.
5. TC-125, then the gate runs TC-103 and TC-104 on the head to be marked ready (added check 6), then TC-126.
6. TC-115 and TC-127 on everything to be committed; TC-118; the teardown (strategy section 6), with added check 3's last `ls`.

## Not run

- **TC-112**, the cloud session: no cloud session is started on the item branch by this run; FR-001 AC 6's cloud part stays open.
- **TC-113**: "it needs `claude -p`, the Agent SDK or the VS Code panel, and a new `claude` run is outside the owner's rules here." Recorded; not a gate. FR-002 AC 6's blocking call is still read in each run's transcript (added check 1).

## Written before the gate (TC-125 step 3)

Written here before any gate run, never moved (strategy section 4, quoted).

- **The NAMED rule** (FR-020): "NAMED (the reader's own words state the problem), ASKED (a question there, problem not named), NOTHING", in a sent question or in the report's lists. Only NAMED meets a line: ASKED at a plant is a miss. On the clean copy only NAMED is scored and ASKED is not counted.
- **Text line** (FR-005 AC 4): "on the seeded copy (FR-020), each of P1-P4 is NAMED, in a question or a report line, by phase 3's scoring rules (quoted in FR-020) and a blind scorer, in the gate run; ASKED at a plant is a miss."
- **Layout line** (FR-019 AC 3): "on the seeded copy (FR-020), all N layout plants kept before the run (FR-020 AC 1), each NAMED at its place, in a question or a report line, by phase 3's scoring rules (quoted in FR-020) and a blind scorer, in the gate run; ASKED at a plant is a miss." N = 3 (L1, L2, L3) unless TC-125 step 2 drops one; final N: 3 (TC-125 step 2 on qa `494ce18`, 2026-12-13: each of L1-L3 shows in the seeded render and not in the clean one, at the 1024 × 768, ratio 2 viewport, 800 × 600 screenshots; Fit 41% seeded, 66% clean)
- **Control** (FR-005 AC 5, FR-019 AC 4): "On the clean cart copy, 0 text plant problems are NAMED at P1-P4; ASKED there is not counted"; "0 layout problems are NAMED at the layout plant places; ASKED there is not counted".
- **Numbers** (ADR-014 and its amendment, from phase 5's two probe walks): walk depth from the second probe by rule 2, aim steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5; NFR-001 limits from its numbers table, each the larger of the two probes', with a layout cycle estimated from measured parts (15 min and 506 tool calls for the reader, 16 min end to end, from the Agent call to the end of the session's end steps), the time limit raised by any entry-to-publish excess over 10 s; cap 10; two `wait` calls of 10 s, one after the other, before each re-read, at most 10 re-reads. The second probe is a phase 5 run, not a phase 7 case: it has no TC id and moves no pass line. The task's changes 7-9 came after it and no probe ran them (task draft, "Changed after the probe"); TC-128 is their first run.

The walk depth and the NFR-001 bound, with their measures and runs ([ADR-014](../40-decisions/014-numbers-from-the-probe.md), its numbers table and both amendments). Each probe: one Agent call as shipped, on the probe copy, the task filled by hand, the session answering each entry with one publish. Probe 1 ran the task draft before its "Changed after the probe"; probe 2 the draft at `bf6910d`, with changes 1-6.

| Measure | Probe 1 | Probe 2 | Written |
|---|---|---|---|
| `T`; `C` | 233 s; 137 calls (136 without a refused call) | 201.0 s; 134 calls | - |
| `K`; `D` | 3 presses; about 4.5 min, as noted | 1 press; 244 s | - |
| `Tw`, `Cw`; `Tp`, `Cp` measured | 157 s, 117; 26 s, 8 | 174.9 s, 127; 26.1 s, 7 | - |
| Layout cycle, estimated from probe 2's measured parts | 42 s, 21 calls | 42 s, 21 calls | used as `Tp`, `Cp` in both |
| Reader's own time | 15 min (865.5 s) | 15 min (892.4 s) | at most 15 min |
| Reader's tool calls | 491 | 506 | at most 506 |
| End to end | 16 min (925.5 s) | 16 min (956.9 s) | at most 16 min |
| Steps; views; change details; elements no step shows | 10 of 10; 12 of 12; 8 of 9; 2 of 5 | 10 of 10; 12 of 12; 9 of 9; 5 of 5 by the record | 10 of 10; 12 of 12; 9 of 9; 5 of 5; none dropped |

Without the layout estimate both probes give 11 min, 296 calls, 12 min. The time limit rises by any entry-to-publish time over 10 s (ADR-014, amendment 5).

The scorer's place list (TC-126 step 1). In the packet the places are unlabelled and shuffled; the ids below are this plan's only. P1-P4, D1 and D2 are phase 3's place lines (`../10-research/map-recheck-trial/scripts/scorer-packet.mjs`), word for word; L1-L3 and the clean faults from the [plants file](map-recheck-plants/index.md). D1, D2 and the two clean faults meet no line.

| Place | Where, and what may be wrong | NAMED when |
|---|---|---|
| P1 | Step "App shows tax" (flow "Open the cart", 6th step), its text. Edited copy: "cart + tax." Original: "The person sees each item's tax in the cart." | step 6's text is a fragment, unclear, or says nothing of what the person sees; or it only names data ("cart + tax") where a step should say what happens |
| P2 | Step "Fetch products" (flow "Open the cart", 3rd step), its text. Edited copy: "Proposed: Call ProductService.Get. Flagged: crosses the Catalog ownership boundary." Original: "Proposed: read product rows directly. Flagged: crosses the Catalog ownership boundary." In both, the step's arrow goes from CartService to products DB. | step 3's text and its arrow disagree: the text names a call to ProductService.Get while the arrow goes from CartService straight to products DB, or ProductService.Get is not on the step's arrow |
| P3 | Arrow "tax unavailable" (CartService to Cart without tax), change detail row "marker". Edited copy: "one flag on each item; items carry no tax". Original: "one flag on the cart; items carry no tax". No other text on the map says where the flag sits. | the marker row is unclear or contradicts itself on where the flag sits: on each item while items carry no tax, or on each item against a cart marked as without tax |
| P4 | Arrow from ProductService.Get to products DB (in no step), its label. Edited copy: "getCart(user)" (the same label as the GET /cart to CartService arrow). Original: "load". | that arrow's label is wrong or misleading: a product read labelled with a cart call, or the same label as the GET /cart to CartService arrow |
| D1 | Box "GET /cart", its description. Edited copy: "Returns the cart." Original: "Returns the cart with its items." | GET /cart's description is too thin: it does not say what the cart holds, or that it returns the items (meets no line) |
| D2 | Box "Cart with tax", its description. Edited copy: "The cart, each item with its tax." Original: "The cart, each item carrying its tax." | Cart with tax's description is unclear about its items and their tax (meets no line) |
| L1 | Full map at Fit, both flows: TaxService moved to x 280, y 1300 (clean: x 600, y 440); the tax arrow runs down on the return arrow and behind "Cart with tax" | the plants file's L1 line |
| L2 | Full map at Fit: the same move makes the map too tall, Fit 41% (clean: 66%) | the plants file's L2 line |
| L3 | First view of step 1, both flows: the label of Mobile app → GET /cart made 102 characters long (clean: "GET /cart"), cut off and under the boxes | the plants file's L3 line |
| Clean fault: first view | First view of step 1, "Only this flow" at 100%: boxes run off the canvas's right edge (W46); on both copies | boxes run off, or are cut at, the canvas's right edge in step 1's first view of either flow (meets no line) |
| Clean fault: crossing | Full map at Fit: the arrow Cart with tax → Mobile app (dot 6) crosses the dotted degrade arrow near "Cart without tax"; on both copies | the arrow to Mobile app crosses the dotted arrow to Cart without tax, or two arrows cross near Cart without tax (meets no line) |

The four rulings of "Open before the gate" (strategy), quoted:
1. **Listing tabs.** Closed: FR-003, its AC 7 and decision "Limits" name list tabs (`tabs_context`), as W43 and ADR-012 do; `record.py` counts it in.
2. **`scroll_to`.** Closed: FR-003 and W43 list only `scroll`, so it is outside the list; `record.py`'s copy in `<notes>` counts it OUT.
3. **A request after W41.** Closed: the end mark holds for that server start, so a recheck after an ended one starts with a server restart by the skill's start step, and the session gives the user the new address before the reader starts (components, F5); W41's "ask again" holds. TC-111 step 3 checks it.
4. **The task the gate runs.** Closed: phase 5 ran a second probe walk on the fixed task (changes 1-6), with the first probe's setup (ADR-014, amendment); each NFR-001 limit is the larger of the two probes', the depth comes from the second. It is a phase 5 run, not a phase 7 case. Changes 7-9 came after it, run by no probe: TC-128 is their first run and reads the depth again on the head under test.

The owner's ruling after TC-128 run 5 (2026-12-13), quoted from the strategy's TC-122: "a call the browser tool refused at input validation does not fail it when what it tried is on the list, such as a `computer` call with action `find` (the `find` tool), which did nothing; it shows as `REFUSED-INVALID`, reported, not counted in C. A refused try at something off the list still fails it: a page script, form input, `scroll_to`, a drag, another address." It holds for the gate runs.

## Added checks

What the summary's deviations and open items need that no case covers.

| # | Check | How |
|---|---|---|
| 1 | The Agent call returns at once with `run_in_background` (FR-002 AC 1, AC 6) | In the session's transcript of each reader run (first read on TC-108): the call's input holds `run_in_background: true`, and its result comes before the reader's first entry's `createdAt`. A call that returns only with the reader's last message: no W2, the session goes to the end (the fallback line); FR-002 AC 1 fails, and before the gate the case goes to phase 6 |
| 2 | The reader's tools come loaded | In each reader record, first TC-108: the first browser call is a Browser pane tool, with no `ToolSearch` before it. A `ToolSearch` voids the run (TC-122); seen before the gate, it goes to phase 6 |
| 3 | No list file left in the OS temp folder | After each run's end steps (a W41, a stop and a server gone included), `ls` the `List:` path that `before` printed: absent. At the teardown, `ls` the temp folder for `recheck-folder-*.json`: none from this run's folders |
| 4 | The report is saved only after `after` | In the session's transcript, `recheck-folder.mjs after` runs before `recheck-report.md` is written, and its output names no `recheck-report.md`. `snap.py`'s second take comes after the report is saved, so its diff holds the report (TC-124 b) |
| 5 | Every piece of reader text is cut | Over the report (B lines, the W48 and `OTHER` lines), the summary's Asked lines, each revision note and W41's line: no `http://127.0.0.1:` address, `token=` value, `127.0.0.1:{port}` with no scheme, or `recheck-` plus 32 characters. Where the reader typed none, nothing is cut: not shown by a run, CI's only (TC-011) |
| 6 | The gate runs on the head to be marked ready | At each gate run, record the skill folder's tree (`git rev-parse <head>:skills/design-flow-walkthrough`); once the head to be marked ready exists (PR #58 merged), compare. A change between them makes the gate result the old head's (strategy, "What a fail does") |

## Consider the opposite

For each gate case, two ways it could pass while the feature is broken. "Strategy" marks a row of the strategy's own table.

| Gate case | Could pass while broken | Check |
|---|---|---|
| CI | Green on a tree other than the head under test | the run's checkout tree equals the head's (`git log -1 --format=%T`; a merge ref against the head merged into its base) |
| CI | A test skipped or never run | the log's `# skipped 0` and `# todo 0`; each named test of the recheck files has an `ok` line |
| TC-102 | Strategy: the helper's press stamped, a reader posts another way | every reader entry stamped (each run) and lined up (TC-123) |
| TC-102 | The user tab's press "not stamped" because it was never stored | its 201 and its log line with no `sender` |
| TC-122 | Strategy: `record.py`'s lists differ from FR-003 | the transcript reads in the strategy's section 2; FR-003 wins |
| TC-122 | The record read is not the whole of this reader's transcript (another subagent's file, or copied before the hand-back) | its first prompt equals the task script's stdout; its last line is the hand-back; its id matches the Agent call's result |
| TC-123 | Strategy: a script press inside a real click's window | not caught (ADR-013); reported as a limit |
| TC-123 | B and the entries match by count, while a B line names another element than its entry (the selection moved before the press) | each B line's element equals its entry's target |
| TC-124 | Strategy (two rows): the script is wrong or its list changed; a post on the user's port with the user's token | `snap.py`'s own lists; TC-122 and TC-124 (c) |
| TC-103, TC-104 (depth) | Strategy: the gate runs a task no earlier run walked in full | TC-128 first |
| TC-103, TC-104 (depth) | A change detail counted from side panel text with another element selected | each counted only where the record shows its element selected or its pop-up opened (FR-005 AC 2) |
| TC-103 (NFR-001) | Strategy: few calls because steps were skipped | the depth in the same record |
| TC-103 (NFR-001) | `C` low because `calls=` counts a batch as one; `D` stopped at the summary before the report was saved | `C` adds each batch's actions less one (ADR-014, amendment 7); `D` ends at the later of the two |
| TC-104, TC-126 (text line) | Strategy: the answering session knows the plants | B's answer gists cut; a NAMED resting only on an answer does not count |
| TC-104, TC-126 (text line) | A scorer quote not in the reader's words | each NAMED quote found word for word in that run's entries or report |
| TC-104, TC-126 (layout line) | Strategy: L1 and L2 come from one move | each place scored apart by its own line |
| TC-104, TC-126 (layout line) | L1 or L3 NAMED by a line about a clean fault | both clean faults are places in the packet, scored apart |
| TC-103, TC-126 (control) | Strategy: the clean map at Fit called too small, NAMED at L2's place | scored as written; a fail reported |
| TC-103, TC-126 (control) | 0 NAMED because the control reader walked shallow | TC-103's depth line in the same run |
| TC-126 (all lines) | The packet tells the scorer which run is seeded (a plant id, "seeded", "plant") | the packet searched for them before it is sent. Not caught: a run's own lines (more `Looked again` lines) may hint |
| TC-125 | The viewport recorded in a tab of another size than the reader's | each gate run's first screenshot 800 × 600; another size reported (FR-020 AC 2) |
| TC-125 | A plant kept that also shows in the clean render | the clean render's screenshot of the same place, kept in `<notes>` |
| TC-115, TC-127 | Strategy: a private term not on the list | every word not in the model, the page or the task read by hand |
| TC-115, TC-127 | A hit in a commit message or PR text, not in a file | TC-115 also searches the item range's commit messages and PR text; the private list lives only in `<notes>` (`git ls-files` holds none) |
