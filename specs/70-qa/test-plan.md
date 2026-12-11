---
title: "Test Plan: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Test Plan

Phase 7. `test-strategy.md` (phase 5) stands: its kinds of check (A automatic in the workflow, H by hand on read-only copies, R by reading) and its hand script H1 to H18. This plan gives each check an id, maps every acceptance criterion of `../20-product/requirements.md` to one, and adds the cases that phase 6 and the review panel made necessary. **Confidence:** LOW, as upstream.

What is new against the strategy:
- **The deviations.** Phase 6 built 20 things differently from the plan (`../60-implementation/summary.md`). A case tests what was built and says so where the requirement reads otherwise.
- **A stand-in for the server.** The live page, unchanged, with a script in front that answers its two requests (`/api/state`, `/api/feedback`) from a value the check can change. It shows the page's side of FR-009.6 and FR-012.3 without starting the server. The real server's side is covered by `scripts.test.mjs`; the two together are still not the owner's walk L1 on a real map.
- **The host of the shared copy.** The example's copy published as a private artifact: what a page opened as a file cannot show (storage across a reload, the system's dark theme).

How the checks run:
- **Automatic:** only in the repository's workflow, on the phase's pull request (Node 22). Nothing is run on the machine the session works on.
- **By hand:** copies built with `snapshot.mjs` from the example, `caps` and `old-map`, wrapped with a doctype, opened as files in a Chromium browser at 1280 × 800 unless a case names another size. Pointer, wheel and key events are real ones; what is seen is read from the page (positions, sizes, focus, texts) and looked at in screenshots. Copies and screenshots stay outside the repository. Three cases run otherwise: TC-019 compares the pictures the skill writes, TC-026 is run by a helper session in a signed-in Chrome and judged by screenshots, TC-027 runs the live page with a stand-in for its server.
- **By reading:** the text of `SKILL.md` and `references/model.md` against each line of the requirement.

## Coverage Matrix

| Requirement | Test Cases | Type |
|-------------|-----------|------|
| FR-001.1–6 caps, rows, steps, open lines, statuses | TC-001 | Unit |
| FR-001.7–10 writing rules | TC-029; .10 also TC-004, TC-013 | Reading; Unit, E2E |
| FR-002.1 where the strict level runs | TC-001, TC-003, TC-029 | Unit, Integration, Reading |
| FR-002.2–5 what strict refuses and lets pass | TC-001 | Unit |
| FR-002.6 a failing draft is not published | TC-003 | Integration |
| FR-002.7 the example | TC-002 | Unit |
| FR-003.1 order of the pop-up's parts | TC-007 | E2E |
| FR-003.2–3 size; height at the caps | TC-013 | E2E |
| FR-003.4 placement | TC-007, TC-008, TC-022, TC-036 | E2E |
| FR-003.5 off screen; not drawn | TC-014, TC-035 | E2E |
| FR-003.6 one pop-up | TC-009 | E2E |
| FR-003.7 not dimmed; size fixed under zoom | TC-015 | E2E |
| FR-004.1–4 rows form | TC-007, TC-008, TC-013; wordings and scopes TC-004 | E2E; Unit |
| FR-005.1–3 small flow, tags, empty side | TC-010, TC-013; wordings TC-004 | E2E; Unit |
| FR-005.4 disabled choice | TC-011; wording TC-004 | E2E; Unit |
| FR-006.1–3 sentences | TC-010, TC-013; wordings TC-004 | E2E; Unit |
| FR-007.1 switch redraws in place, focus stays | TC-010, TC-017 | E2E |
| FR-007.2 the form is remembered | TC-011, TC-026 | E2E |
| FR-007.3 pressed for assistive technology | TC-017; TC-004 | E2E; Unit |
| FR-008.1 double-click | TC-007, TC-008, TC-023, TC-024, TC-035 | E2E |
| FR-008.2 the flag | TC-008, TC-024, TC-035 | E2E |
| FR-008.3 the link | TC-006, TC-008, TC-012; TC-004 | E2E; Unit |
| FR-008.4 click selects, drag moves | TC-006, TC-007, TC-021 | E2E |
| FR-008.5 no detail, no way in | TC-018 | E2E |
| FR-008.6 intro | TC-005, TC-025, TC-026; wording TC-004 | E2E; Unit |
| FR-008.7 keyboard reach | TC-017 | E2E |
| FR-009.1–3 ways out | TC-009, TC-027 | E2E |
| FR-009.4 focus | TC-017, TC-028 | E2E |
| FR-009.5 scroll, zoom, the page's own moves, step, flow, view; Play stops | TC-015, TC-016 | E2E |
| FR-009.6 redraw on a new revision | TC-027 (stand-in); the real server: L1 | E2E |
| FR-010.1 the copy | every E2E case from TC-005 to TC-026 runs on a copy | E2E |
| FR-010.2 pictures and diagrams unchanged | TC-003, TC-004, TC-019 | Integration, Unit, E2E |
| FR-011.1–2, .5 side panel of an element with a detail | TC-006, TC-008 | E2E |
| FR-011.3–4 without a detail | TC-018; wording TC-004 | E2E; Unit |
| FR-012.1–2 read level | TC-001, TC-003 | Unit, Integration |
| FR-012.3 the count, the faults | TC-003 (server, `snapshot.mjs`), TC-027 (the page shows them) | Integration, E2E |
| FR-012.4 the next revision is strict | TC-003, TC-029 | Integration, Reading |
| FR-012.5 an old map on the page | TC-018 | E2E |
| FR-012.6 known gap | not a test: ADR-002; TC-003 covers the count line that shows it | — |
| FR-013.1–10 what the skill tells the author | TC-029 | Reading |
| FR-014.1–5 what goes where | TC-030 | Reading |
| FR-014.6 the example follows it | TC-002 | Unit |
| FR-015.1–3 Today view and `uncertain` | TC-016; TC-004 | E2E; Unit |
| NFR-001 one file, no library | TC-004 | Unit |
| NFR-002 text shown as text | TC-004, TC-013 | Security |
| NFR-003 labelled dialog, keyboard | TC-017 | E2E |
| NFR-004 not colour alone | TC-010 | E2E |
| NFR-005 light and dark | TC-020, TC-026 | E2E |
| NFR-006 existing gestures | TC-021, TC-023 | E2E |
| NFR-007 model growth is known | TC-031 | Reading |
| NFR-008 the version switch | TC-016 | E2E |
| Project rules (`README.md`) | TC-032, TC-033, TC-034 | Reading |
| Measurement plan, guardrails | phase 9 | — |

## Test Cases

### TC-001: The model check at both levels
**Requirement:** FR-001.1–6, FR-002.1–5, FR-012.1–2
**Type:** Unit (workflow)
**Preconditions:** the phase's pull request is open; the workflow runs on its head.
**Steps:**
1. Read the run of `model.test.mjs` on the head commit.
**Expected:** every case passes: each refusal by its exact wording, several faults together, the read level accepting a flagged element without a detail and a detail over a cap, the strict command line, `missingDetail`, the `caps` fixture at every cap.

### TC-002: The example
**Requirement:** FR-002.7, FR-014.6
**Type:** Unit (workflow)
**Preconditions:** as TC-001.
**Steps:**
1. Read the run of `example.test.mjs`.
**Expected:** every case passes: strict, a detail on each flagged element, one with steps, one with an open line, no arrow repeating a row of a box at its ends.

### TC-003: The scripts and the server's outputs
**Requirement:** FR-002.1, FR-002.6, FR-010.2, FR-012.1, FR-012.3, FR-012.4
**Type:** Integration (workflow)
**Preconditions:** as TC-001.
**Steps:**
1. Read the run of `scripts.test.mjs`, and whether the picture test ran or was skipped.
**Expected:** every case passes and none is skipped: the count line of `snapshot.mjs` and `server.mjs`, the strict refusal of a draft that names the draft, the 503 with its faults, `flow-mermaid.mjs` on `old-map`, one picture per flow of the example.

### TC-004: The page's text
**Requirement:** NFR-001, NFR-002, FR-010.2, and the wordings of FR-004.2, FR-005.2–4, FR-006.2, FR-008.2–3, FR-008.6, FR-011.2–3
**Type:** Unit (workflow): most cases read the page's source; five run the page's own functions outside a browser (`viewHides`, `detailOf`, `sentencesForm`, `closeChange`, `openChange` with `anchorOf`)
**Preconditions:** as TC-001.
**Steps:**
1. Read the run of `page.test.mjs`.
**Expected:** every case passes: `CHG_TEXT` as a whole, the script parses, one file and no request but to `/api/`, no HTML sink, the copy's escaping, the pop-up and its link hidden in picture mode, and the five cases that run the page's functions.

### TC-005: The intro (H1)
**Requirement:** FR-008.6
**Type:** E2E (hand)
**Preconditions:** the example's copy; no stored state.
**Steps:**
1. Open the copy and read the intro.
2. Close the intro.
**Expected:** the intro ends with the new sentence; closing hides it. That it stays closed after a reload is TC-026: a page opened as a file has no storage.

### TC-006: A single click (H2)
**Requirement:** FR-008.3, FR-008.4, FR-011.1–2, FR-011.5
**Type:** E2E (hand)
**Preconditions:** the example's copy, Compare view.
**Steps:**
1. Click `CartService` once.
**Expected:** selected; no pop-up; side panel: "Today" over the description, "Why: " and the why, the link "Today → Planned ▸"; the step block still headed "What changes".

### TC-007: A double-click opens the pop-up (H3)
**Requirement:** FR-003.1, FR-003.4, FR-004.1, FR-004.3–4, FR-008.1, FR-008.4
**Type:** E2E (hand)
**Preconditions:** as TC-006.
**Steps:**
1. Double-click `CartService`.
2. Read the pop-up's parts, its place against the box, the Planned cells' colour, the table's roles.
**Expected:** beside the box, top edges level, not over it; top to bottom: name, `changed`, ✕, "Why", the switch with "Rows" pressed, the table headed "Today" and "Planned", the open line; the box stays selected.

### TC-008: The flag, the link, a proposed element, an arrow (H4)
**Requirement:** FR-003.4, FR-004.2, FR-008.1–3, FR-011.2
**Type:** E2E (hand)
**Preconditions:** as TC-006.
**Steps:**
1. Click the flag of `CartService`; close; use the side panel's link; close.
2. Double-click a `proposed` arrow; close. Select a `proposed` box and a `proposed` arrow and use each one's link.
**Expected:** each opens the pop-up. A `proposed` element has "Why: " and the link, no "Today" label, and "Not there" under Today. An arrow's pop-up stands beside the click, and beside the arrow's middle when opened from the link.

### TC-009: Ways out (H5)
**Requirement:** FR-003.6, FR-009.1–3
**Type:** E2E (hand)
**Preconditions:** a pop-up is open.
**Steps:**
1. Close by a click on empty map, by ✕, by Esc, by a click on another box.
2. With one open, open another element's pop-up.
**Expected:** each closes; the click on another box also selects it; never two pop-ups.

### TC-010: The three forms (H6)
**Requirement:** FR-005.1–3, FR-006.1–3, FR-007.1, NFR-004
**Type:** E2E (hand)
**Preconditions:** the pop-up of `CartService` (it has steps) is open.
**Steps:**
1. Choose "Small flow", then "Sentences", then "Rows".
**Expected:** the pop-up redraws without closing; a form that is no taller leaves it where it was (deviation), a taller one is placed again. Small flow: two columns headed "Today" and "Planned", down arrows, marked steps carry the word "new" or "changed" besides their border. Sentences: two, starting "Today:" and "Planned:", rows joined by "; ", a full stop at the end.

### TC-011: The disabled choice and the remembered form (H7)
**Requirement:** FR-005.4, FR-007.2
**Type:** E2E (hand)
**Preconditions:** "Small flow" chosen.
**Steps:**
1. Open an element without steps, then one with steps.
**Expected:** "Small flow" is greyed, still a Tab stop, gives "No inner steps for this element.", does nothing when pressed, and the rows show; on the next element the small flow is back. Kept across a reload: TC-026.

### TC-012: The link in the head row (H8)
**Requirement:** FR-008.3
**Type:** E2E (hand)
**Preconditions:** the example's copy.
**Steps:**
1. Press `[`. Step to a flagged arrow with Next.
2. Use the link at the end of the step line; then the flag of a box; then a double-click.
**Expected:** the link shows only for an element with a detail and opens its pop-up; the flag and the double-click still work.

### TC-013: A detail at every cap (H9)
**Requirement:** FR-003.2–3, FR-004.2, FR-005.3, FR-006.2, FR-001.10, NFR-002
**Type:** E2E (hand), Security
**Preconditions:** the `caps` copy.
**Steps:**
1. Open the box at every cap in each form; measure width and height.
2. Open the `removed` box and the `proposed` arrow in each form, the small flow with its empty side included.
**Expected:** no text cut; `<b>` and the other markup-like texts show as characters; width 430 px; height at most 80% of the window, taller content scrolls inside and the map does not move. Measured in phase 6: 646 px in the rows form, against the 615 px the requirement expected; the requirement says the caps stay and the pop-up scrolls. "Gone" under Planned and "Planned: gone." on the `removed` box; "Not there" and "Today: not there." on the `proposed` arrow; the empty column of the small flow says "Gone" or "Not there".

### TC-014: An element out of view or not drawn (H10)
**Requirement:** FR-003.5
**Type:** E2E (hand)
**Preconditions:** the example's copy.
**Steps:**
1. Zoom in, scroll `CartService` out of view, use its link.
2. Close the group it is in, use the link.
**Expected:** the box is brought into view with the pop-up beside it; for the closed group the pop-up stands beside the group's box.

### TC-015: Scrolling, zooming and the page's own moves (H11)
**Requirement:** FR-003.7, FR-009.5
**Type:** E2E (hand)
**Preconditions:** a pop-up is open.
**Steps:**
1. Scroll the map with the wheel; with the arrow keys; zoom; scroll the window.
2. With a pop-up open: press `[`; resize the window; move its box with Shift+Arrow; press "Expand all"; close its group.
3. At 50% zoom open a pop-up and measure it.
**Expected:** each of 1 closes it. In 2 it stays beside its box, and beside the group's box once the group is closed. In 3 it is as wide as at 100%; the map is not dimmed.

### TC-016: Steps, flows, the version switch, Play (H12)
**Requirement:** FR-009.5, FR-015.1–3, NFR-008
**Type:** E2E (hand)
**Preconditions:** the example's copy; then the `caps` copy.
**Steps:**
1. With a pop-up open: Next; pick another flow; switch Today, Planned, Compare.
2. Press Play, then open a pop-up.
3. In each of Today, Planned and Compare open the pop-up of a flagged element that view shows.
4. `caps`, the full map ("Show full map"), Today view: look for the two `uncertain` boxes.
**Expected:** each change of 1 closes it; Play stops; each view opens a pop-up; the `uncertain` box with a source is on the map in Today, the one without is not. In "Only this flow" a flow's own steps are never hidden, as before this change, so the rule shows on the full map. FR-009.5's last sentences can be read two ways (a step, flow or view change places the pop-up again, or closes it); the design of phase 5 and the build close it, and that is what this case tests.

### TC-017: Keyboard only (H13)
**Requirement:** FR-007.1, FR-007.3, FR-008.7, FR-009.4, NFR-003
**Type:** E2E (hand)
**Preconditions:** the example's copy; no pointer used.
**Steps:**
1. Tab to a box, Enter; Tab to the link, Enter.
2. Tab through the pop-up; choose a form with Enter; Esc.
3. Open again and Tab past the last control. Open again and Shift+Tab from the first control.
4. Read the dialog's role and name, the pressed form, the disabled choice's description.
**Expected:** after Enter the box keeps focus; focus enters the pop-up, which shows the page's focus ring; the chosen form keeps focus; Esc returns focus to the link; Tab past the end closes it and focus goes to the control after the link; Shift+Tab closes it and stays on the link. Tab order is the drawn order: ✕, Rows, Small flow, Sentences (deviation). No screen reader is at hand: the names and states are read from the page, not heard.

### TC-018: A map written before this change (H14)
**Requirement:** FR-008.5, FR-011.3–4, FR-012.5
**Type:** E2E (hand)
**Preconditions:** the `old-map` copy.
**Steps:**
1. Select a `changed` box, a `proposed` box, a `proposed` arrow, an `uncertain` box, an `existing` box.
2. Try each way in on the flagged ones.
**Expected:** the flagged ones show "Change detail was not written for this map.", no "Today" label, no link, a plain flag, and no way in opens anything; the others show nothing new.

### TC-019: Picture mode (H15)
**Requirement:** FR-010.2
**Type:** E2E (hand)
**Preconditions:** the pictures `flow-images.mjs` writes from the example, once with the head's script and once with `main`'s, on the same model. A page opened as a file loses `#image=1` in the browser at hand, so the page itself is not looked at in picture mode.
**Steps:**
1. Compare the two sets: names, pixel sizes, bytes.
2. Look at one picture of the head.
**Expected:** the same pictures byte for byte; no underline on a flag, no pop-up, no link.

### TC-020: Dark (H16)
**Requirement:** NFR-005
**Type:** E2E (hand)
**Preconditions:** the example's copy with the page's dark colours.
**Steps:**
1. Repeat TC-007 and TC-010; measure the contrast of each text of the pop-up against its background.
**Expected:** every text at 4.5 to 1 or more; borders and tags visible. On a page opened as a file the dark colours are applied by script from the page's own dark rule; the system's dark theme is TC-026.

### TC-021: The gestures that were there before (H17)
**Requirement:** FR-008.4, NFR-006
**Type:** E2E (hand)
**Preconditions:** the example's copy.
**Steps:**
1. Drag a box; drag a group by its header; open and close a group; pan the map; zoom with the buttons; press `[`.
**Expected:** each works as on `main`; a drag never opens a pop-up.

### TC-022: Placement when neither side has room
**Requirement:** FR-003.4 (deviation: under, over, then the smaller move)
**Type:** E2E (hand)
**Preconditions:** the example's copy and the `caps` copy; windows of 800 × 900 and 800 × 600.
**Steps:**
1. Scroll the map so the box stands in the middle of the window's width, where neither side has room, and open its pop-up at each size.
**Expected:** by FR-003.4 the pop-up does not cover its own box in a window this wide. Built (deviation): right, left, under, over, then the place that needs the smaller move. So 800 × 900: under the box. 800 × 600 with the box in the middle of the height: no place in the window is free of the box, and the case records how much of it is covered, as a failure against the text.

### TC-023: Arrows under an open group and under their step number
**Requirement:** FR-008.1, NFR-006 (deviation: these let the click through)
**Type:** E2E (hand)
**Preconditions:** the example's copy, its group open.
**Steps:**
1. Double-click an arrow inside the open group, away from its number, then on its number.
2. Click the group's header, its fold button and its issue mark; drag the group by its header; pan from empty map inside the group's frame.
**Expected:** 1 opens the arrow's pop-up both times. In 2 the header selects and drags, the button folds, the mark answers, and a press on empty map inside the frame pans as it does outside.

### TC-024: The flag and the double-click, at their edges
**Requirement:** FR-008.1, FR-008.2
**Type:** E2E (hand)
**Preconditions:** the example's copy.
**Steps:**
1. Measure the flag's clickable area; read its pointer and tooltip.
2. Click the flag twice slowly (open, then closed). Double-click on the flag.
3. Click a box twice, one second apart.
**Expected:** area at least 24 × 24 px, a pointer, the tooltip "Today → Planned"; a click on the flag of an open pop-up closes it; a double-click on the flag ends open (deviation); two clicks a second apart open nothing.

### TC-025: The intro of a map without a detail
**Requirement:** FR-008.6 (deviation: the sentence only where a detail exists)
**Type:** E2E (hand)
**Preconditions:** the `old-map` copy.
**Steps:**
1. Read the intro.
**Expected:** the intro as on `main`, without the new sentence. Spec drift: the requirement adds the sentence with no condition.

### TC-026: On the host of the shared copy
**Requirement:** FR-007.2, FR-008.6, FR-010.1, NFR-005
**Type:** E2E (hand)
**Preconditions:** the example's copy published as a private artifact, opened in its owner's browser; run by a helper session and judged by screenshots.
**Steps:**
1. Repeat TC-007, TC-010 and TC-013's rows form (on the example).
2. Close the intro, choose "Sentences", reload.
3. If the browser is in dark, repeat TC-007. No system setting is changed for the check.
**Expected:** as on the file page. After the reload the intro stays closed and the next pop-up opens in "Sentences", if the host gives the page storage; if it does not, that is reported as the host's limit. In dark every text of the pop-up is readable.

### TC-027: The live page with a stand-in for its server
**Requirement:** FR-009.1, FR-009.6, FR-012.3
**Type:** E2E (hand)
**Preconditions:** the live page, unchanged, with the stand-in script in front, holding the example as revision 1.
**Steps:**
1. Open the pop-up of `CartService`. Give the stand-in revision 2 with another why and one more row.
2. Give it revision 3 in which `CartService` has no detail.
3. Open a pop-up, then click "Explain this"; open one again and click into the note field.
4. Make the stand-in answer 503 with three faults; then answer well again.
**Expected:** 1: the open pop-up shows the new why and rows, beside its box. 2: it closes, and the side panel says the detail was not written. 3: the click closes the pop-up and does what it does without one (the request is sent; the field takes the cursor). 4: the status line reads "The model file has faults; showing the last loaded version.", the first fault and "(+2 more)", the map stays; then "Reconnected".

### TC-028: Focus when the pointer opened the pop-up
**Requirement:** FR-009.4
**Type:** E2E (hand)
**Preconditions:** the example's copy.
**Steps:**
1. Click a flag; press Esc. Read where focus is and whether the page scrolled.
2. Click a flag; Tab until focus is inside the pop-up; press Esc.
3. Click a flag; click ✕.
**Expected:** 1: the pop-up takes no focus and Esc moves none. 2: focus returns to the link and the page does not scroll (the review round's fix). 3: focus is on the link, since the click put it inside the pop-up.

### TC-029: What the skill tells the author
**Requirement:** FR-001.7–10, FR-002.1, FR-012.4, FR-013.1–10
**Type:** Reading
**Preconditions:** `SKILL.md` and `references/model.md` on the head commit.
**Steps:**
1. For each line of the requirement, find the sentence that says it.
**Expected:** every line found, with its place written into the results.

### TC-030: What goes where
**Requirement:** FR-014.1–5
**Type:** Reading
**Preconditions:** `references/model.md` on the head commit.
**Steps:**
1. Find the job of `description`, of a box's detail, of an arrow's detail, of a step's `change` and of `explain`.
**Expected:** each found; no two of them given the same job.

### TC-031: The model's growth is recorded
**Requirement:** NFR-007
**Type:** Reading
**Preconditions:** the pull request of T-002.
**Steps:**
1. Read the example's size before and after.
**Expected:** both sizes are in the pull request.

### TC-032: The skill works on its own
**Requirement:** project rule (`README.md`, "Rules for every skill here")
**Type:** Reading
**Preconditions:** the head commit.
**Steps:**
1. Read every `import` of the changed scripts and every address the page or the workflow names.
**Expected:** only Node's own modules and the skill's own files; no other skill, plugin or package.

### TC-033: Nothing private
**Requirement:** project rule
**Type:** Reading
**Preconditions:** the diff of the feature branch against `main`, specs included.
**Steps:**
1. Search it for secrets, addresses of people, company and product names, ticket ids, home folders and internal hosts.
**Expected:** none; every example is the made-up cart map.

### TC-034: Three things per new skill
**Requirement:** project rule
**Type:** Reading
**Preconditions:** the diff against `main`.
**Steps:**
1. Read whether the change adds a skill, and whether the skill's entry in the marketplace file and its row in the README still fit.
**Expected:** no skill is added; the entry and the row need no change, or are changed with it.

### TC-035: A flagged group (H18)
**Requirement:** FR-003.5, FR-008.1–3
**Type:** E2E (hand)
**Preconditions:** the `caps` copy; its group "Orders" is `changed` and carries a detail.
**Steps:**
1. Group open: click its header; double-click its header.
2. Close the group; click its flag twice; double-click its box.
3. In Today and in Planned open the group's pop-up from the link.
**Expected:** the header click selects the group, with the "Today" label, the why and the link in the side panel; the double-click opens the pop-up beside the header. On the closed group the flag opens and closes it, and the double-click opens it beside the box, the group staying closed. It opens in both views.

### TC-036: An arrow that moves under its pop-up
**Requirement:** FR-003.4, FR-009.5
**Type:** E2E (hand)
**Preconditions:** the example's copy.
**Steps:**
1. Double-click a flagged arrow away from its middle.
2. Move the box at one of its ends with Shift+Arrow.
**Expected:** 1: the pop-up stands beside the click. 2: it stands beside the arrow's new middle (the review round's fix).

## Not in this plan

- **L1, the owner's walk** on a real map with the real server (`test-strategy.md`): optional, before the item pull request is merged.
- **The measurement plan and the guardrails:** phase 9.
- **Other browsers.** Every hand case runs in one Chromium browser. Whether a keyboard-made click reports `detail` 0 elsewhere (the page tells a keyboard opening by it) is not checked.
- **A screen reader.** None is at hand.

## Consider the opposite

Two reasons a passing case could hide a broken feature, for the cases that carry the most:
- **TC-004 passes, the page is broken.** Its cases read the source; a pop-up that never opens would pass them. The behaviour rests on TC-005 to TC-028. And they are bound to the source's wording: a harmless rewrite can fail them.
- **TC-005 to TC-025 pass, a teammate's copy is broken.** A file page is not the host a copy is shared on (no storage, another frame); TC-026 repeats the core there. And one browser is not every browser.
- **TC-001 passes, an author is still stuck.** The refusals are exact, but whether an author can act on them is not a test: TC-029 reads that the pointer line and the writing rules say what to do.
- **TC-027 passes, the live page is broken.** The stand-in answers at once and never fails halfway; the real server's timing and its file watching are not in it. L1 is the check on the real thing.
- **The same session wrote the page and checks it.** The review panel ran on another model before the checks; the owner's own look at the gate is the other pair of eyes.
