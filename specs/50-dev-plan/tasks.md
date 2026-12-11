---
title: "Tasks: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Task Breakdown

Paths are under `skills/design-flow-walkthrough/` unless they start with `tests/` or `.github/`. Requirements: `../20-product/requirements.md`. Contracts: `../30-architecture/api-contracts.md`. Each task is one pull request into the feature branch; "Checked by" is what must be green or shown in that pull request.

## Summary

| Metric | Value |
|--------|-------|
| Total tasks | 9 |
| Critical path length | 6 tasks (T-001 → T-002 → T-005 → T-006 → T-007 → T-008) |
| Phase A (MVP) | 7 tasks |
| Phase B (Full) | 2 tasks |
| Phase C (Polish) | 0 tasks |

## Phase A — MVP

### T-001: Model check: `changeDetail`, two levels, tests and the workflow
**Requirements:** FR-001.1–6, FR-002.1–5, FR-012.1–2; ADR-001, ADR-002, ADR-005
**Component:** Model check, Tests
**Files:** `live/model.mjs`, `tests/design-flow-walkthrough/model.test.mjs`, `tests/design-flow-walkthrough/fixtures/caps/model.json`, `.github/workflows/test.yml`, `README.md` (Layout)
**Complexity:** M
**Dependencies:** none
**Description:** Add the `changeDetail` check for boxes and arrows: the read level (shape only) as the default of `validate(model, {strict})`, the strict level (caps, status rules, required on `changed` and `proposed`), `missingDetail(model)`, the strict level and the pointer line in the command line check. Write the tests with `node:test` on small models built in the test and on the `caps` fixture: every refusal of `spec-proof.md` part 2 by its exact wording, empty text refused, the read level accepting a missing detail and a broken cap, the status rules, the count. Add the workflow as `api-contracts.md` spells it out (`node --test 'tests/**/*.test.mjs'`, read-only permission, pinned actions) and the two folders to the README's Layout.
**Checked by:** the workflow's run on this pull request.

### T-002: Example model with a detail on every flagged element
**Requirements:** FR-002.7, FR-014.6, FR-013.8, NFR-007
**Component:** Example, Tests
**Files:** `references/example-model.json`, `tests/design-flow-walkthrough/example.test.mjs`
**Complexity:** S
**Dependencies:** T-001
**Description:** Give `cart_svc` rows and steps, the two `proposed` boxes and the six `proposed` arrows their rows, one of them an open line; rewrite `cart_svc`'s description to say today only; arrows do not repeat their boxes' rows. The test: the example passes the strict level, and every flagged element has a detail. Note the file's size before and after in the pull request.
**Checked by:** the workflow.

### T-003: Scripts: strict draft in `publish.mjs`, the count in `server.mjs` and `snapshot.mjs`
**Requirements:** FR-002.1, FR-002.6, FR-012.1, FR-012.3, FR-012.4
**Component:** Publisher, Server, Snapshot, Tests
**Files:** `live/publish.mjs`, `live/server.mjs`, `live/snapshot.mjs`, `tests/design-flow-walkthrough/scripts.test.mjs`, `tests/design-flow-walkthrough/fixtures/old-map/model.json`
**Complexity:** S
**Dependencies:** T-001
**Description:** `publish.mjs` checks the draft at the strict level and still reads the current model at the read level. The server at start and `snapshot.mjs` after writing print the count line when flagged elements lack a detail; the server prints a stored model's faults once per change of the file and sends them in its 503; `publish.mjs` says which file a fault is in. `old-map` is the example as it is before T-002. The test runs the scripts on a temporary folder: `old-map` opens as a copy and prints the count; a draft without detail is refused; a draft with detail publishes; `flow-mermaid.mjs` reads `old-map`; the server, started on port 0, prints the count line and answers 503 with the faults after the model is damaged; `flow-images.mjs` writes its pictures where a browser is found, and is skipped where not.
**Checked by:** the workflow.

### T-004: Page: Today view keeps `uncertain` with a source; the intro
**Requirements:** FR-015, FR-008.6, FR-012 (faults shown)
**Component:** Page
**Files:** `live/graph.html`
**Complexity:** S
**Dependencies:** none (first of the page's tasks)
**Description:** Replace the four uses of the status-only hide test by a helper that takes the element and keeps an `uncertain` element with a `source` in the Today view. Add the new sentence to the three intro texts and move the intro's key to `dfw-intro2-…`. Start the `CHG_TEXT` constant with the intro sentence. On a 503 from the poll, show the faults the server sent.
**Checked by:** the workflow (nothing else may break); by hand in phase 7.

### T-005: Page: the pop-up, its three forms, placement and closing
**Requirements:** FR-003, FR-004, FR-005, FR-006, FR-007.1–2, FR-009.1–3, FR-009.5–6, FR-010, NFR-001, NFR-002, NFR-005, NFR-008; ADR-003
**Component:** Page
**Files:** `live/graph.html`
**Complexity:** L
**Dependencies:** T-004 (same file), T-002 (a model to try it on)
**Description:** Add `#chg`, its styles from the page's variables, the state, `detailOf`, `openChange`, `drawChange` with `rowsForm`, `flowForm`, `sentencesForm`, the form switch kept in `dfw-chg-form`, `anchorOf`, `placeChange`, `closeChange`; the closing hooks: pointer down outside, ✕, Esc, the reader's wheel and scroll keys, zoom, step, flow and view change; `placeChange()` at the end of `render()`, on resize and on scroll, closing when the element is no longer drawn; the redraw or close on a new revision. Every wording comes from `CHG_TEXT`; `.chg table {font: inherit}`. Nothing in a flow picture. For this task alone the pop-up is opened by a temporary call from the box's flag; T-006 replaces it.
**Checked by:** the workflow; screenshots of the three forms on the example's read-only copy in the pull request, light and dark.

### T-006: Page: ways in and the side panel
**Requirements:** FR-008.1–5, FR-008.7, FR-011, FR-012.5, FR-003.5; ADR-004
**Component:** Page
**Files:** `live/graph.html`
**Complexity:** M
**Dependencies:** T-005
**Description:** The flag as a way in (class, tooltip, hit area, pointer-down memory in `dragNode`), `tap()` for two selects within 450 ms on boxes, arrows and group headers, the link in the side panel and in the head row when the panel is hidden, the toggle when the pop-up of that element is open, bringing an off-screen element into view, the stand-in box for an element that is not drawn. In the side panel: "Why: …" and the link for every element with a detail (`changed`, `proposed`, `removed`), "Today" over the description for a `changed` one, and the "not written" line for a `changed` or `proposed` element without a detail. The head row's spacer rule changes from `+` to `~` so the link can sit after the step text.
**Checked by:** the workflow; a short screen recording or screenshots of each way in on the example's copy in the pull request.

### T-009: Writing rules in `model.md` and `SKILL.md`
**Requirements:** FR-001.7–10, FR-013, FR-014
**Component:** Writing rules
**Files:** `references/model.md`, `SKILL.md`
**Complexity:** M
**Dependencies:** T-001 (the field's final shape)
**Description:** `model.md`: `changeDetail` among the optional fields, a section with each part, its cap, the example and the writing rules, the "what goes where" list, Today and Planned in `explain` mode. `SKILL.md`: the research step, the build step (the check now requires the detail; what to do on the count line), the cloud section (run the check before each rebuild of the copy), the feedback step (fix an unclear detail; on a map written before this change, tell the user what the first publish needs). Keep both laconic; nothing private.
**Checked by:** read against FR-013 and FR-014 line by line in the pull request; the workflow.

## Phase B — Full Feature

### T-007: Page: keyboard, focus and what assistive technology reads
**Requirements:** FR-009.4, FR-007.1 (focus stays), FR-007.3, FR-004.1, FR-005.2, FR-005.4, NFR-003, NFR-004
**Component:** Page
**Files:** `live/graph.html`
**Complexity:** M
**Dependencies:** T-006
**Description:** After Enter or Space selects a box, focus goes to the redrawn box (today it is lost). Focus moves to the pop-up when opened by keyboard; Tab and Shift+Tab at its ends close it and go on; Esc and ✕ return focus to the link, found again after a redraw; the form switch keeps focus; the dialog's name, the pressed form, "Small flow" focusable with `aria-disabled` and its reason, the rows as a table, the step tags as text.
**Checked by:** the workflow; by hand with the keyboard only in phase 7, steps listed in the pull request.

### T-008: Tests that pin the page's wordings
**Requirements:** `spec-proof.md` part 3; NFR-001; ADR-005
**Component:** Tests
**Files:** `tests/design-flow-walkthrough/page.test.mjs`
**Complexity:** S
**Dependencies:** T-007
**Description:** `CHG_TEXT`, read out of `graph.html`, equals the frozen wordings; the page's script parses (`node:vm`); the page names no outside file (no script or stylesheet source, no `@import`, no request beyond `/api/`), and uses no HTML sink, `eval` or `new Function`; `page.mjs` still finds its markers; the copy built from `caps`, which holds `</script><script>`, `<!--`, `$&` and U+2028 in a detail, has none of them raw inside the embedded model and gives the same strings back.
**Checked by:** the workflow.

## Phase C — Polish

None.

## Dependency Graph

```
T-001 ──┬── T-002 ──┐
        ├── T-003   │
        └── T-009   │
T-004 ──────────────┴── T-005 ── T-006 ── T-007 ── T-008
```

Critical path: T-001 → T-002 → T-005 → T-006 → T-007 → T-008. In parallel after T-001: T-002, T-003, T-009, and T-004 from the start. The four page tasks never overlap: they share `live/graph.html`.

## Risk Register

| Task | Risk | Mitigation |
|------|------|-----------|
| T-001 | UNCERTAIN: the workflow is the repository's first; the owner may not want one | It holds no secret, reads the code only and runs only tests; if refused, the tests stay and are run by hand |
| T-001 | `node --test` with a folder failed on Node 24 in the review; the quoted pattern was not run on Node 22 | The first pull request's run shows it; the pattern is the documented form |
| T-005 | The measured height (476 / about 615 px) came from the mock; the real styles may differ | Measure again in the pull request; if taller than 80% of the window, the pop-up scrolls, the caps stay |
| T-005, T-006 | A closing rule missed: some way to move the map leaves the pop-up adrift | The list in `api-contracts.md`; phase 7 tries each by hand |
| T-006 | Two slow clicks open a pop-up nobody asked for (450 ms) | The owner's report at the second look; the window is one constant |
| T-007 | Hand-written focus rules are easy to get wrong and have no automatic test | Keyboard-only walk in phase 7, step by step |
| T-009 | The author's rules grow long and are skimmed | Keep to the lines FR-013 and FR-014 name |
