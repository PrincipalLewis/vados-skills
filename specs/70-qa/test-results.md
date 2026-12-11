---
title: "Test Results: change detail on flagged boxes"
status: draft
created: 2026-12-11
---

# Test Results

Phase 7. The cases are in `test-plan.md`. **Confidence:** LOW, as upstream: one session wrote the page and checked it, in one browser.

What ran, and on what:
- **Commit under test:** `b87277a`, the last one that touches the skill or its tests. The review round's fixes are in it.
- **Workflow:** run 48676079270 on that commit: 152 tests, 152 pass, none skipped; the picture case ran.
- **By hand:** copies built from that commit with `snapshot.mjs` (the example 79,425 bytes, `caps` 76,680, `old-map` 76,995), opened as files in a Chromium browser at 1280 × 800. Real pointer, wheel and key events; positions, sizes, focus and texts read from the page by read-only helpers appended to the check copies (the helpers are not in the repository).
- **By helper sessions:** the pictures, the project checks and two reading lines (one session); the copy on the artifact host, in a signed-in Chrome, judged by screenshots (another). Where a helper reported a gap, the requirement's line was read again; two helpers agree on the two lines of TC-029.

## Summary

| Type | Pass | Fail | Skip | Total |
|------|------|------|------|-------|
| Unit | 3 | 0 | 0 | 3 |
| Integration | 1 | 0 | 0 | 1 |
| E2E | 25 | 1 | 0 | 26 |
| Reading | 6 | 0 | 0 | 6 |
| **Total** | **35** | **1** | **0** | **36** |

No whole case was skipped; four parts of cases were not run (see "Skipped").

Five passing cases are judged against the build where phase 6 built it differently from the requirement's text (the deviations in `../60-implementation/summary.md`; the plan marks each): TC-010, TC-017, TC-023, TC-024, TC-025. TC-022 is of the same family and is reported as a failure, because there the reader sees the difference. Judged against the text, each of the five would be a failure of the same kind; that judgement is the owner's.

## Results by case

| Case | Verdict | What was seen |
|------|---------|---------------|
| TC-001 to TC-004 | PASS | the workflow run above: 152 of 152, none skipped |
| TC-005 | PASS | the intro ends "Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned."; closing hides it |
| TC-006 | PASS | one click on `CartService`: selected, no pop-up; "Today" over the description, "Why: " and the why, the link; the step block still "What changes" |
| TC-007 | PASS | pop-up 430 × 397 px, its left at 799 = the box's right 787 + 12, tops level at 292; parts in the required order; role dialog, name "Today → Planned: CartService"; the map not dimmed |
| TC-008 | PASS | the flag and the link open it; a `proposed` arrow double-clicked at (562, 384) gets it at (574, 384), from the link beside the arrow's middle; "Not there" under Today, no "Today" label |
| TC-009 | PASS | empty map, ✕, Esc and another box each close it; never two |
| TC-010 | PASS | small flow: 2 and 5 steps, three tagged "new" (dashed), one "changed" (solid); sentences start "Today:" and "Planned:"; focus stays on the chosen button |
| TC-011 | PASS | an element without steps: "Small flow" greyed, a Tab stop, "No inner steps for this element.", rows shown; the next element with steps opens in the small flow |
| TC-012 | PASS | the head-row link shows only for an element with a detail and opens it; flag and double-click still work |
| TC-013 | PASS | at every cap: 430 × 640 px (80% of 800); the content, 644 px, scrolls inside (wheel: pop-up 6.5 px, map 0, window 0); small flow 613 px, sentences 505 px; no text cut; `<b>`, `<script>` and `<!--` show as characters and make no element; `removed` box: "Gone", "Planned: gone."; `proposed` arrow: "Not there", "Today: not there."; the empty column of the small flow says the same |
| TC-014 | PASS | at 156% the link brings the box into view (top 197) with the pop-up beside it (left 720); in a closed group the pop-up stands beside the group's box (left 475 = box right 463 + 12) |
| TC-015 | PASS | wheel over the map, an arrow key, zoom by keyboard, wheel over the header: each closes it. `[`, the window 1280 → 1100 → 1280, Shift+Arrow three times (75 px), "Expand all", closing the group: it stays beside its box, then beside the group's box. 430 px wide at 125% and at 156% |
| TC-016 | PASS | Next, another flow, Today, Planned, Compare: each closes it; opening one stops Play (4 s later still on the same step); one opens in each view; `caps`, full map: Today draws the `uncertain` box with a source and not the one without |
| TC-017 | PASS | Enter on a box selects it, Enter on the link opens, focus on the pop-up with the page's ring (3 px); Tab order ✕, Rows, Small flow, Sentences; Esc: focus on the link; Tab past the end closes it and focus goes on; Shift+Tab closes it, focus on the link; the pressed form and the disabled choice's description are there for assistive technology |
| TC-018 | PASS | `changed` box, `proposed` box, `proposed` arrow: "Change detail was not written for this map.", no "Today" label, no link, a plain flag (no underline, no tooltip); a flag click, a double-click on the box and on the arrow open nothing; `uncertain` and `existing` boxes show nothing new |
| TC-019 | PASS | the head's script and `main`'s write the same three pictures from the same model (1760 × 1352, 2216 × 1344, 2180 × 1302), byte for byte; no underline, pop-up or link in them |
| TC-020 | PASS | with the page's dark colours the lowest contrast of a text in the pop-up is 5.6 to 1 (the name), in each form |
| TC-021 | PASS | a box dragged 48 × 32 px, also when the drag starts on its flag, and no pop-up; a group dragged by its header 40 px; pan 48 px; zoom buttons 100% and 125%; `[` |
| TC-022 | FAIL | 800 × 900: under the box. 800 × 600: it covers 46% of the box on the example, 75% on `caps` |
| TC-023 | PASS | an arrow inside the open group: clicked at (616, 274), pop-up at (628, 274); on its step number (654, 270), pop-up at (666, 270); the header selects and drags, the button folds, empty map inside the frame pans 48 px |
| TC-024 | PASS | the flag is 58 × 16 px drawn and 59 × 26 px clickable, with a pointer and the tooltip "Today → Planned"; a second click on it closes; a double-click on it ends open; two clicks a second apart open nothing |
| TC-025 | PASS | the old map's intro ends "Nothing here is sent anywhere.", without the new sentence |
| TC-026 | PASS | on the host: intro sentence, click, double-click, flag, the three forms as on the file page; after a reload the intro stays closed and the pop-up opens in "Sentences" |
| TC-027 | PASS | a new revision redraws the open pop-up (new why, 4 rows) beside its box; a revision without the detail closes it and the panel says the detail was not written; three faults: "The model file has faults; showing the last loaded version." with the first fault and "(+2 more)", the map stays, then "Reconnected."; a click on "Explain this" or into the note field closes the pop-up and does its own job (one request sent; the field has the cursor) |
| TC-028 | PASS | flag then Esc: no focus moved, no scroll; focus inside then Esc: focus on the link, the page not scrolled; ✕: focus on the link |
| TC-029 | PASS | 19 of 21 lines found outright, 2 in part (below) |
| TC-030 | PASS | `references/model.md` gives each of the five its own job |
| TC-031 | PASS | pull request #20 records 5,714 → 8,374 bytes (+47%) for 9 details |
| TC-032 | PASS | imports: Node's own modules and the skill's own files; the page asks only for `/api/state` and `/api/feedback`; the workflow uses two GitHub actions pinned by commit |
| TC-033 | PASS | 4,146 added lines: no secret, address, home folder, person or ticket id; two research files name public tools they compare |
| TC-034 | PASS | no skill is added; the marketplace entry and the README row are unchanged and still right |
| TC-035 | PASS | open group: the header click selects it (with "Today", the why and the link), the double-click opens the pop-up beside the header; closed group: the flag opens and closes it, the double-click opens it beside the box; it opens in Today and in Planned |
| TC-036 | PASS | an arrow double-clicked at (446, 362): pop-up at (458, 362); after an end box moved, at (574, 374), beside the arrow's new middle (562, 374) |

The two lines of TC-029 found in part:
- **FR-013.4.** `references/model.md` tells the author to read each Today text of a `changed` element in the code and to cite `source`. No sentence says the made-up example needs none; the file's opening calls the example illustrative.
- **FR-013.8.** The rule is in `README.md` ("Rules for every skill here"), the place the requirement names. `SKILL.md` and `references/model.md` do not repeat it.

## Failures

### TC-022
**Expected:** FR-003.4: the pop-up "covers its own box only when the window is narrower than box plus pop-up", about 612 px.
**Actual:** in a window of 800 × 600, with the box in the middle (x 363 to 533, y 398 to 468), the example's rows form (430 × 397 px) stands at left 12, top 191 and covers 79 × 70 px of the box, 46%. On `caps` (430 × 480 px) it covers 127 × 70 px, 75%. At 800 × 900 the same box gets the pop-up under it (top 480), clear of the box.
**Analysis:** spec drift, known since phase 6 (`../60-implementation/summary.md`). At 800 × 600 no place in the window is clear of the box: to the right the pop-up would end at 975 px, to the left it would start before 0, under the box it would end at 877 px, over it it would start before 0. The page tries right, left, under, over, then the place that needs the smaller move. The requirement's limit is too low: beside the box the pop-up needs 1,078 px of width (2 × 430 + 170 + 4 × 12) wherever the box stands, or height for under or over. The reader can still close the pop-up, drag the box or widen the window. For the owner: take it as a limit and word FR-003.4 so, or ask for another behaviour (for one, the map scrolls the box clear of the pop-up).

## Skipped

### TC-015, step 3 at 50%
**Reason:** the width was measured at 125% and at 156% (430 px both), not at 50%.
**Needed:** one look at 50%.

### TC-019, the page itself in picture mode
**Reason:** a page opened as a file loses `#image=1` in the browser at hand.
**Needed:** nothing more for FR-010.2: the pictures were compared instead.

### TC-023, the group's issue mark
**Reason:** the example's group carries no issue mark.
**Needed:** a map whose group has one (the owner's walk L1).

### TC-026, step 3: dark on the host
**Reason:** the browser was in light mode, and no system setting is changed for a check.
**Needed:** one look at the shared copy with the system in dark.

## Seen and not failed

- **Three quick clicks.** A click followed within 450 ms by a double-click (three clicks) leaves the pop-up closed. Seen on a box.
- **A wheel right after the opening click.** Once the pop-up stayed open and was placed again; with a second between the two it closed every time. Taken as the order in which the browser tool sent the events.
- **"Only this flow".** In that mode, the default, a flow's own steps are drawn in every view, as before this change. So FR-015 shows on the full map only.
- **A faulty model at first load** (the stand-in only): the status reads "showing the last loaded version" over an empty map. The real server stops at start on a faulty model, so this needs the file to turn faulty between the server's start and the page's first request.
- **Dark, plain steps of the small flow:** their border is 1.4 to 1 against the card; the marked steps carry their word.
- **FR-003.3:** the rows form at every cap is 646 px, not the 615 px the requirement expected; its own clause holds (the caps stay, the pop-up scrolls).
- **FR-009.5's last sentences** can be read two ways; the build closes the pop-up on a step, flow or view change (TC-016).
- **One helper's remark was wrong:** it reported a line-separator character in the example; no tracked file holds one.

## Not checked

- The owner's walk L1 on a real map with the real server.
- Other browsers, and a keyboard-made click there.
- A screen reader: names and states were read from the page, not heard.
- The system's dark theme.
- The measurement plan and the guardrails (phase 9).

## Recommendation

Release is not blocked by a defect of the build. One decision is open: TC-022, the limit of FR-003.4 in a narrow and short window. The owner decides.
