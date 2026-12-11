---
title: "Implementation Summary: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Implementation Summary

Nine tasks, nine pull requests into `feature/change-detail-on-flagged-boxes`, each merged on a green run of the workflow the first task added (Node 22, `node --test 'tests/**/*.test.mjs'`); 147 tests at the end. The page tasks were also tried in a browser before each merge, on read-only copies opened as files, with real pointer, wheel and key events; each pull request says what was seen. The change is 16 files, 1,159 lines added and 56 removed; the page grows from 56,821 to 71,765 bytes and stays one file. **Confidence:** LOW, as upstream.

## Completed Tasks

| Task | Status | Notes |
|------|--------|-------|
| T-001: Model check at two levels | Done | PR #19. `validate(model, {strict})`, `missingDetail(model)`, a strict command line, the `caps` fixture, the workflow. 90 tests at merge. |
| T-002: Example with a detail on every flagged element | Done | PR #20. Nine details; the example grows from 5,714 to 8,374 bytes. 95 tests. |
| T-003: Scripts | Done | PR #21. `publish.mjs` checks the draft strictly, `server.mjs` and `snapshot.mjs` print the count line, a faulty stored model answers 503 with its faults. 104 tests. |
| T-009: Writing rules | Done | PR #22. The `changeDetail` section of `model.md`, five sentences in `SKILL.md`. 105 tests. |
| T-004: Page: Today view and intro | Done | PR #23. Today keeps an `uncertain` element that cites a source; the intro sentence; faults shown in the status line. 109 tests. |
| T-005: Page: the pop-up | Done | PR #24. `#chg`, three forms, placement, closing. 131 tests. |
| T-006: Page: ways in and the side panel | Done | PR #25. The double-click (`tap()`), the flag as a control, the link in the side panel and in the head row, the side panel lines. Also fixes T-005: an arrow's pop-up opened by a click stands at the click. 138 tests. |
| T-007: Page: keyboard and focus | Done | PR #26. Focus stays on a box after Enter or Space, goes into a pop-up opened by keyboard, back to the link on Esc and ✕; Tab leaves the pop-up at both ends. 143 tests. |
| T-008: Page tests | Done | PR #27. Four cases complete `page.test.mjs`: `CHG_TEXT` as a whole, the one-file rule, the link hidden in pictures, the copy's escaping. 147 tests. |

## Deviations from Plan

No frozen wording changes. Three places depart from a requirement as written and are named at the phase 7 gate: focus after a close (FR-009.4, the entry below; narrowed in phase 7), a box partly covered by its pop-up in a window under 1,078 px (FR-003.4, under Known limits) and the tallest pop-up at 646 px where FR-003.3 expected about 615 px (the same criterion lets it scroll). Each deviation was named in its pull request.

### Deviation: the intro sentence only on a map that has a detail
**Task:** T-004
**Planned:** FR-008.6 adds the sentence to the intro with no condition, under a new storage key.
**Actual:** The sentence and the new key (`dfw-intro2-<kind>`) apply only when at least one element carries a detail; a map written before this change keeps today's intro and key.
**Reason:** On such a map the sentence would promise a pop-up that no flag opens.

### Deviation: two refusals for an empty steps side
**Task:** T-001
**Planned:** `spec-proof.md` lists no refusal for a steps side that must not be empty.
**Actual:** `change detail: no Today steps; a <status> element needs one`, and the same for Planned, in the pattern of the row refusals.
**Reason:** FR-001.4 says which side may be empty; the other case needed words.

### Deviation: an empty `open` list is accepted
**Task:** T-001
**Planned:** `data-models.md` gives `open` 1 to 2 lines.
**Actual:** An empty list passes and means no open lines.
**Reason:** FR-001.5 says "at most 2".

### Deviation: the 503 body and the page's words for a faulty stored model
**Task:** T-003, T-004
**Planned:** FR-012.3 says the page shows the faults; no body field and no wording were written.
**Actual:** The 503 body gains `faults`, one fault per line. The page's status line reads "The model file has faults; showing the last loaded version." with the first fault and "(+N more)". The sentence is in `CHG_TEXT` and pinned by the page test; it is not in the frozen list of `spec-proof.md`.
**Reason:** The requirement needed a carrier and a wording.

### Deviation: `publish.mjs` names which model a fault is in
**Task:** T-003
**Planned:** The contract gives the refusals without a prefix.
**Actual:** Each fault line of the draft starts `draft: `, each of the stored model `current model: `; the pointer line to the writing rules comes once, last.
**Reason:** A refusal can now come from either file, and the author must know which to open.

### Deviation: the page's tests come before its code, task by task
**Task:** T-004 to T-008
**Planned:** `tasks.md` puts the page's tests in T-008.
**Actual:** Each page task adds its own assertions to `page.test.mjs` in a first commit (a red run), then the code (a green run). T-008 completes the file.
**Reason:** `/dev` writes no code before its test.

### Deviation: pictures shown in the session, not attached to pull requests
**Task:** T-005, T-006
**Planned:** `tasks.md` asks for screenshots in the pull request.
**Actual:** The pull request says what was seen in a browser and at which window sizes; the pictures went to the owner in the session.
**Reason:** The API cannot attach a picture, and a picture file has no place in this repository.

### Deviation: where the pop-up goes when neither side has room
**Task:** T-005
**Planned:** `api-contracts.md`: right of the element, else left, else clamped inside the window.
**Actual:** Right, else left, else under it, else over it, else the side that needs the smaller move (on a tie the left, which leaves the flag free).
**Reason:** At 800 × 600 the clamped card hid its own box, which FR-003.4 rules out. Limit that remains: in a window narrower than 1,078 px a box near the middle is partly covered when the card fits neither under nor over it.

### Deviation: the form switch keeps the card in place
**Task:** T-005
**Planned:** The contract redraws and places the card anew on every form change.
**Actual:** A form that is no taller than the one before leaves the card where it was; a taller one is placed anew.
**Reason:** The pointer is on the switch; on the `caps` fixture a form change moved the switch 27 px away from it.

### Deviation: spacing values the UI spec does not give
**Task:** T-005
**Planned:** `ui-spec.md` gives no value for three gaps.
**Actual:** 8 px between the head's parts, 6 px after "Open", 4 px under a small-flow column head.
**Reason:** A value was needed; each follows the page's existing 4 px steps.

### Deviation: arrows under an open group and under their step number take the click
**Task:** T-006
**Planned:** Nothing about the page's layers; FR-008.1 opens the pop-up by a double-click on the arrow.
**Actual:** Two style rules: an open group no longer takes the pointer on its whole area (its header and issue mark still do), and the numbered dot on an arrow lets the click through to the arrow.
**Reason:** As on `main`, a click on an arrow inside an open group or on an arrow's dot selected nothing, so FR-008.1 could not hold there; on the example the `add tax per item` arrow, which has a detail, could not be reached at all. This changes the existing page beyond the feature and is named at the phase 7 gate.

### Deviation: a double-click on the flag ends open
**Task:** T-006
**Planned:** `tap()` opens on a flag at once; a click on the flag of an open pop-up closes it.
**Actual:** Both hold, and the second tap of a double-click always opens, so a double-click that lands on the flag does not open and close.
**Reason:** FR-008.1: a double-click on the box opens the pop-up, and the flag is on the box.

### Deviation: bringing the element into view has its own function
**Task:** T-006
**Planned:** The contract's table names no function for it.
**Actual:** `showAnchor()` scrolls the map, then the window, by the least that shows the element with a 12 px margin, when the pop-up is opened from a link.
**Reason:** FR-003.5 asks for it; the contract left the how open.

### Deviation: focus goes back to the link only for a pop-up opened by keyboard
**Task:** T-007
**Planned:** FR-009.4: "Esc or ✕ returns focus to the link", with no condition; the same criterion ends "Opened with the pointer, the pop-up takes no focus."
**Actual:** Esc and ✕ return focus to the link when the pop-up was opened by keyboard. A pop-up opened with the pointer leaves focus where it is, also when the reader has tabbed into it since: there Esc drops focus to the page, which departs from the criterion's first sentence.
**Reason:** Returning focus after every close would scroll the page to the side panel's link on Esc after a flag click. What tells the cases apart is where focus is at the close, not how the pop-up was opened; that rule was not built in phase 6. Step H13 of phase 7 scores the case, and it is named at the gate.
**Phase 7:** the review round built the rule. Esc and ✕ return focus to the link when the pop-up was opened by keyboard or focus is inside it, the second without scrolling the page. A pop-up opened with the pointer, with focus still on the page, leaves it there.

### Deviation: Tab order inside the pop-up is the drawn order
**Task:** T-007
**Planned:** FR-009.4: Tab goes through the form switch and ✕.
**Actual:** ✕ first, then Rows, Small flow, Sentences, as they are drawn; "Small flow" without steps stays a stop.
**Reason:** The head with ✕ is drawn above the switch; a tab order against the drawn order would jump.

### Deviation: which texts the copy keeps from being raw
**Task:** T-008
**Planned:** `tasks.md`: the copy built from `caps` has none of `</script><script>`, `<!--`, `$&` and U+2028 raw inside the embedded model.
**Actual:** The test pins that `</script` and `<!--` are not raw and that every string comes back unchanged; `$&` and U+2028 stay raw.
**Reason:** `test-strategy.md` names only the first two, and only those two can end or break the embedding script; the other two are harmless there.

### Deviation: the workflow
**Task:** T-001, T-003
**Planned:** ADR-005 names the workflow and its command.
**Actual:** `package-manager-cache: false` is set on `setup-node`. The test of `flow-images.mjs` first checks that a browser starts on the runner and is skipped with the reason when none does.
**Reason:** `setup-node` caches by default when a `package.json` names a package manager; "no cache" should not rest on the repository having none. Pictures need a browser the runner may not have.

### Deviation: tests and texts added by the session after reading a task's diff
**Task:** T-001, T-002, T-009, T-005
**Planned:** One worker writes each task.
**Actual:** The session added: one case to `model.test.mjs` (no cap is tested on a detail that is not allowed); a rewording of six details of the example so that no arrow or outcome repeats a fact of its box; one case to `example.test.mjs` that the detail quoted in `model.md` is the one `cart_svc` carries; the narrower rule for the form switch.
**Reason:** Found when the diff was read against the requirement, before the merge.

### Deviation: two existing lines of `model.md` changed
**Task:** T-009
**Planned:** `model.md` only gains the `changeDetail` section.
**Actual:** The `description` row's second sentence is now optional, and the `pair` paragraph reads "(`proposed`, and `uncertain` without `source`)".
**Reason:** Both lines contradicted the new section and FR-015.

### Deviation: how task pull requests were merged, and their issues
**Task:** all
**Planned:** `/run-tasks` merges a task pull request without a human only on its fast lane; "Closes #n" closes the issue.
**Actual:** Every task pull request failed the fast lane at least on size. Each was merged into the feature branch on a green run after the session read its whole diff, on the owner's standing instruction; each says so. The issues #10 to #18 stay open until the item pull request, which lists them, is merged into `main`.
**Reason:** The owner's instruction for this run; an issue closes only from the default branch.

## File Manifest

| File | Change | Task |
|------|--------|------|
| `.github/workflows/test.yml` | Created | T-001 |
| `README.md` | Modified (two lines of the layout list: the tests folder, the workflow) | T-001 |
| `skills/design-flow-walkthrough/live/model.mjs` | Modified | T-001 |
| `skills/design-flow-walkthrough/live/publish.mjs` | Modified | T-003 |
| `skills/design-flow-walkthrough/live/server.mjs` | Modified | T-003 |
| `skills/design-flow-walkthrough/live/snapshot.mjs` | Modified | T-003 |
| `skills/design-flow-walkthrough/live/graph.html` | Modified | T-004, T-005, T-006, T-007 |
| `skills/design-flow-walkthrough/references/example-model.json` | Modified | T-002 |
| `skills/design-flow-walkthrough/references/model.md` | Modified | T-009 |
| `skills/design-flow-walkthrough/SKILL.md` | Modified | T-009 |
| `tests/design-flow-walkthrough/model.test.mjs` | Created | T-001 |
| `tests/design-flow-walkthrough/example.test.mjs` | Created | T-002, T-009 |
| `tests/design-flow-walkthrough/scripts.test.mjs` | Created | T-003 |
| `tests/design-flow-walkthrough/page.test.mjs` | Created | T-004 to T-008 |
| `tests/design-flow-walkthrough/fixtures/caps/model.json` | Created | T-001 |
| `tests/design-flow-walkthrough/fixtures/old-map/model.json` | Created | T-003 |
| `specs/10-research/task-T-001-T-005-research.md` | Created | before T-001 |
| `specs/60-implementation/index.md`, `session-log.md`, `summary.md` | Created | phase 6 |

Not changed: `live/page.mjs`, `live/flow-images.mjs`, `live/flow-mermaid.mjs`.

## Open Items

Checks that could not be run in phase 6, each tried again in phase 7 or named there:
- Picture mode (`#image=1`) was not seen by eye: the browser at hand cannot open a file with it. The workflow's test of `flow-images.mjs` ran, not skipped, in the last run (a browser started on the runner): it writes one picture per flow of the example. What a picture shows was not looked at.
- The status line for a faulty stored model and the redraw of an open pop-up on a new revision (FR-009.6) need the live page with its server: step L1 of `../70-qa/test-strategy.md`, or the first real map.
- What is kept across a reload (the closed intro, the chosen form): a page opened as a file has no storage in the browser at hand.
- Dark was seen only by applying the page's own dark colours by script (lowest text contrast 5.6).
- No screen reader was at hand.

Known limits of what was built:
- In a window narrower than 1,078 px a box near the middle is partly covered by its pop-up when the card fits neither under nor over it (seen on `caps` at 800 × 600). FR-003.4 holds from that width up.
- The tallest pop-up (`caps`, rows form) is 646 px, not the 615 px FR-003.3 expected; in an 800 px window it scrolls 6 px inside.
- A page opened while the stored model is already faulty says "showing the last loaded version" with nothing drawn.
- Every close other than Esc and ✕ leaves focus where it is, and a new revision's redraw drops focus that was on a control inside the pop-up. (The case of a pop-up opened with the pointer, tabbed into and closed by Esc was closed in phase 7, see the deviation.)
- The active arrow's label, the packet at its end and a group's header still lie over an arrow and take the click there.
- A triple click on the flag ends closed.

Left for later phases:
- The issues #10 to #18 close when the item pull request is merged into `main`.
- Whether the front-matter key of the initiative brief that records the skills library's commit should reach `main`: the owner's call before phase 8.

## Phase 7 review round

The review panel of phase 7 ran once; its fixes are on the phase 7 branch, tests first. Results of the checks: `../70-qa/test-results.md`.
- Page: focus goes back to the link whenever the pop-up had it (the deviation above); the pop-up of an arrow opened by a click keeps the click point only while the arrow keeps its path, and stands at the arrow's middle once the arrow has moved.
- Scripts: `model.mjs` holds the count line and the pointer line once; `server.mjs`, `snapshot.mjs`, `publish.mjs` and the command line use them. What they print is unchanged.
- Tests: five cases run the page's own functions (`viewHides`, `detailOf`, `sentencesForm`, `closeChange`, `openChange` with `anchorOf`); the picture case fails on the workflow's runner when no browser runs; the `caps` fixture gains a flagged group and steps with one empty side. 152 tests.
