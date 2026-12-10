---
title: "Test Strategy: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Test Strategy

Written in phase 5; no test is written or run here. **Confidence:** LOW, as upstream.

## Three kinds of check

| Kind | What | Where it runs | Covers |
|---|---|---|---|
| **A** automatic | `node --test tests/` (`model.test.mjs`, `example.test.mjs`, `scripts.test.mjs`, `page.test.mjs`) | the workflow, on every pull request | the model check at both levels, the scripts, the example, the frozen wordings, that the page stays one file |
| **H** by hand | the script below, on read-only copies opened as files in a browser | phase 7, no server | the pop-up: ways in, forms, placement, closing, keyboard and focus, themes, the version switch, an old map |
| **R** by reading | the pull request's diff against the requirement, line by line | the task's pull request and phase 7 | the writing rules in `model.md` and `SKILL.md` |
| **L** later | the measurement plan and the guardrails | phase 9, after release | whether questions fall; wrong Today texts; time and size |

Not covered before release, said plainly: the live page's redraw of an open pop-up on a new revision (FR-009.6) and a click on the feedback buttons closing it need the live server, which phase 7 does not start. They are checked on the first real map after release and reported in phase 8's post-release part.

## Fixtures (made-up, under `tests/design-flow-walkthrough/fixtures/`)

| Folder | Model | For |
|---|---|---|
| `caps/` | one `changed` box at every cap, with 5 steps a side and 2 open lines; one `proposed` arrow without Today; one `removed` box without Planned; one `uncertain` box with a `source` and one without | A (accepted), H (extreme renders, "Gone", Today view) |
| `old-map/` | the example as it is before this change: flagged elements, no detail | A (read level accepts, count line), H ("not written") |
| built in the tests | small models, one fault each | A (each refusal) |

The example itself is the ordinary case.

## Automatic tests

| File | Cases |
|---|---|
| `model.test.mjs` | each refusal of `spec-proof.md` part 2, by exact wording; several faults come out together; read level accepts a `changed` and a `proposed` element without detail and still refuses a malformed one; detail refused on `existing` and `uncertain`; `removed` passes with and without; a `proposed` row without Today and a `removed` row without Planned pass; a `changed` row without either fails; word counting at the cap and one over; `missingDetail` names the right elements; the command line check is strict (exit code and output) |
| `example.test.mjs` | the example passes strict; every `changed` and `proposed` element has a detail; one has steps, one an open line; no arrow's rows equal a row of a box at its ends |
| `scripts.test.mjs` | in a temporary folder: `snapshot.mjs` on `old-map` writes the copy and prints the count line; on the example prints no count; `publish.mjs` refuses a draft without detail on top of `old-map`, publishes one with detail, and still refuses a stale draft; `flow-mermaid.mjs` reads `old-map` |
| `page.test.mjs` | each frozen wording of the page is in `graph.html`; the old link wording "What changes ▸" is not; `graph.html` has no `src=` or `href=` to another file and no `import`; `page.mjs` finds its markers and the copy built from the example contains `changeDetail`; `innerHTML` is not used with the detail |

The server's count line at start is not tested automatically (it would need the server started); it shares `missingDetail` with `snapshot.mjs`, which is.

## Trace: requirement → check

| Requirement | Check |
|---|---|
| FR-001.1–6 caps and statuses | A `model.test.mjs` |
| FR-001.7–10 writing rules | R (`model.md`) |
| FR-002.1–6 strict level | A `model.test.mjs`, `scripts.test.mjs` |
| FR-002.7 example | A `example.test.mjs` |
| FR-003.1 order of parts | H3 |
| FR-003.2–3 size, height at caps | H9 (measured, written into the results) |
| FR-003.4–5 placement, off screen, not drawn | H4, H10 |
| FR-003.6–7 one pop-up, map not dimmed, size fixed under zoom | H5, H11 |
| FR-004 rows | H3, H9; wordings A |
| FR-005 small flow, tags, disabled choice | H6, H7; wordings A |
| FR-006 sentences | H6; wordings A |
| FR-007 switch, remembered form | H6, H7 |
| FR-008.1–5 ways in | H2, H3, H4, H8 |
| FR-008.6 intro | H1; wording A |
| FR-008.7, NFR-003 keyboard reach | H13 |
| FR-009.1–3 ways out | H5 |
| FR-009.4 focus | H13 |
| FR-009.5 scroll, zoom, step, flow, view; Play stops | H11, H12 |
| FR-009.6 redraw on a new revision | first real map after release |
| FR-010.1 the copy | every H step runs on a copy |
| FR-010.2 pictures unchanged | A (`page.test.mjs`: the picture mode hides the pop-up's styles); H15 |
| FR-011 side panel | H2, H14; wordings A |
| FR-012.1–4 read level, count, strict draft | A `model.test.mjs`, `scripts.test.mjs` |
| FR-012.5 old map on the page | H14 |
| FR-013, FR-014 what the skill tells the author | R |
| FR-015 Today view and `uncertain` | H12 |
| NFR-001 one file, no library | A `page.test.mjs` |
| NFR-002 text shown as text | A (no `innerHTML`), H9 (a detail holding `<b>` in `caps`) |
| NFR-004 not colour alone | H6 |
| NFR-005 light and dark | H16 |
| NFR-006 existing gestures | H17 |
| NFR-007 model growth | the size note in T-002's pull request |
| NFR-008 version switch | H12 |
| Measurement plan, guardrails | L (phase 9) |

## Hand-check script (phase 7)

Before: build three copies with `node live/snapshot.mjs <folder> <out.html>` from the example, `caps` and `old-map`, into a scratch folder; open each as a file in a browser, window 1280 × 800. No server is started. Each step passes when what is seen matches; anything else is written down with a screenshot.

| Step | Do | Pass when |
|---|---|---|
| H1 | Open the example's copy in a browser with no stored state | the intro holds the new sentence; after closing it and reloading, it stays closed |
| H2 | Click `CartService` once | selected; side panel: "Today" over the description, "Why: …", the link "Today → Planned ▸"; no pop-up |
| H3 | Double-click `CartService` | pop-up beside the box, not over it: name, `changed`, ✕, "Why", the switch, rows with "Today" and "Planned", the open line; the box stays outlined |
| H4 | Close; click the box's flag; close; use the link; then double-click a `proposed` arrow | each opens the pop-up; the arrow's sits beside the click, shows "Not there" under Today |
| H5 | Close by a click on empty map, by ✕, by Esc; close by clicking another box | each closes; the other box becomes selected by that same click; never two pop-ups |
| H6 | Switch to "Small flow", then "Sentences" | the pop-up redraws in place; marked steps carry the words "new" / "changed" and differ in border; two sentences start "Today:" and "Planned:" |
| H7 | With "Small flow" chosen, open an element without steps; then one with steps | "Small flow" is greyed with its reason and the rows show; on the next element the small flow is back; after a reload the choice is kept |
| H8 | Hide the side panel (`[`), select a flagged arrow by stepping | the link is in the head row and opens the pop-up; a flag click and a double-click still work |
| H9 | `caps` copy: open the box at every cap in each form | no text is cut; the `<b>` shows as characters; heights are measured and written down; within 80% of the window or scrolling inside without moving the map |
| H10 | Zoom in, scroll the box out of view, use the link; close a group and use the link of a box inside it | the box is brought into view first; for the closed group the pop-up sits beside the group's box |
| H11 | With a pop-up open: scroll the map, zoom, scroll the window | each closes it; at 50% zoom a newly opened pop-up has the same size as at 100% |
| H12 | With a pop-up open: Next, pick another flow, switch Today / Planned / Compare; press Play then open a pop-up. In Today on `caps`: look for the two `uncertain` boxes | each change closes it; Play stops; the `uncertain` box with a source is on the map, the one without is not |
| H13 | Keyboard only: Tab to a box, Enter, Tab to the link, Enter; Tab through; Esc; open again and Tab past ✕; open again and Shift+Tab from the first control | focus enters the pop-up; Esc returns it to the link; Tab past the end closes and lands on the control after the link; Shift+Tab closes and lands on the link; a screen reader, if at hand, reads the dialog's name and the pressed form |
| H14 | `old-map` copy: select a `changed` and a `proposed` element, a `removed` one, an `existing` one | the first two show "Change detail was not written for this map.", no "Today" label, no link, plain flag, no pop-up by any way in; the others show nothing new |
| H15 | Open the example's copy with `#image=1` | no pointer on flags, no pop-up, no link |
| H16 | Set the page to dark and repeat H3 and H6 | every text of the pop-up is readable; borders and tags visible |
| H17 | Drag a box, drag a group, open and close a group, pan, zoom with the buttons, press `[` | all as before; a drag never opens a pop-up |

## What counts as pass

- **Automatic:** the workflow is green on the feature branch's last commit.
- **By hand:** all 17 steps pass, or a failed step has a fix merged and is run again. A step that could not be run is reported as not run, with the reason.
- **By reading:** every line of FR-013 and FR-014 is found in `model.md` or `SKILL.md`.
- **Release is not blocked** by the two live-page points named above; they are reported as open.
