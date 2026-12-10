---
title: "Interface Contracts: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Interface Contracts

No HTTP route changes. The contracts below are the module functions, the scripts' outputs and the page's internal functions with the places they hook into today's code (`live/graph.html` line numbers are those of the feature branch at `9f7d601`).

## `live/model.mjs`

```
validate(model, {strict = false} = {})
  Throws Error with one line per fault, as now.
  Both levels: for every node and edge, changeDetail(at, element, errs)
    - on existing / uncertain            → "<at>: change detail is not allowed on an <status> element"
    - not an object, why missing, rows not 1–4, a cap broken, a row's text missing for the status,
      steps or open malformed            → "<at>: change detail: <part> …" (wordings: spec-proof.md, part 2)
  strict only:
    - changed / proposed without one     → "<at>: a <status> element needs change detail (a why and 1 to 4 rows)"

missingDetail(model) → string[]
  The "node <id>" / "edge <id>" names of changed and proposed elements without changeDetail.

snapshot(file) → {model, version}
  Unchanged: reads, parses, validate(model) at the read level.

CLI: node model.mjs <model.json>
  Reads, parses, validate(model, {strict: true}); prints "valid" or the faults; exit 0 or 1.
```

Callers and their level:

| Caller | Level |
|---|---|
| `node model.mjs <file>` (the build step of `SKILL.md`) | strict |
| `publish.mjs`, the draft | strict |
| `publish.mjs`, the current model; `server.mjs` at start and per request; `page.mjs` (so `snapshot.mjs`, `flow-images.mjs`); `flow-mermaid.mjs` | read |

## Scripts' outputs

| Script | New output |
|---|---|
| `server.mjs` | at start, when `missingDetail` is not empty, one line after `FEEDBACK …`: `N changed or proposed elements have no change detail; the next revision needs it` |
| `snapshot.mjs` | the same line after `wrote …` |
| `publish.mjs` | none; a draft without a detail fails with the strict faults |

## `live/graph.html`

Markup: one element at the end of `<body>`, outside the map and the side panel, so hiding the panel or redrawing the map does not touch it:

```html
<div id="chg" class="chg" role="dialog" tabindex="-1" hidden></div>
<button id="mini-chg" class="chg-link" type="button" hidden>Today → Planned ▸</button>   <!-- in the head row, after #mini-step -->
```

Functions (all inside the page's one script, all model text through `textContent`):

| Function | Does |
|---|---|
| `detailOf(type, id)` | the element's `changeDetail`, or undefined; undefined in a flow picture (`IMAGE`) |
| `tap(type, id, flag, ev)` | called after a pointer select. `flag` true → open. Otherwise: same element as `lastTap` within 450 ms → open; else remember it |
| `openChange(type, id, ev, kb)` | stops Play; brings the element into view if it is not; sets `chg`; `drawChange()`; when `kb`, focuses `#chg`. If the pop-up of this element was open when the pointer went down, it stays closed (the flag and the link toggle) |
| `drawChange()` | fills `#chg`: head (name, status tag, ✕ with `aria-label="Close"`), "Why", the form switch (`aria-pressed`; "Small flow" `disabled` with `title` and `aria-description` when the element has no steps), the body from `rowsForm`, `flowForm` or `sentencesForm`, the "Open" lines; sets `aria-label` to "Today → Planned: " and the name; then `placeChange()` |
| `rowsForm(d, status)` | a `<table>` with the heads "Today" and "Planned"; "Not there" / "Gone" for an absent text |
| `flowForm(d, status)` | two columns of step boxes joined by "↓"; a marked step gets a tag with the word and a class for its border |
| `sentencesForm(d)` | two paragraphs, "Today: …" and "Planned: …" |
| `anchorOf(chg)` | the screen rectangle to sit beside: a box → its element, or the element of `rep(id)` when it is inside a closed group; an arrow → the click point, or its middle from `geo`, or the box that stands for both its ends; null when nothing is drawn |
| `placeChange()` | width `min(430, innerWidth − 24)`; right of the anchor with a 12 px gap, else left, else clamped; top level with the anchor, clamped to a 12 px margin; `max-height: 80vh`, `overflow: auto`, `overscroll-behavior: contain` |
| `closeChange(focusBack)` | hides `#chg`, clears `chg`; when `focusBack`, focuses the link of the selected element if it is still there |

Hooks into today's code:

| Where (line) | Change |
|---|---|
| `HIDE` / `hideStatus` (124–125) and their four uses (132, 142, 144, 249) | a helper that takes the element: hidden by status, except an `uncertain` element with a `source` in the Today view (FR-015) |
| box badge (232) | class `has-change` and `title="Today → Planned"` when `detailOf` is defined; a padded hit area |
| `dragNode` pointerdown / pointerup (264, 266) | remember whether the pointer went down on the flag; after `select('node', id)` call `tap('node', id, flag, ev)` |
| group header (225) | after `select`, `tap('node', id, false, ev)` |
| arrow hit (255) | after `select('edge', id)`, `tap('edge', id, false, ev)` |
| `wires()` (249) | keep `geo` |
| `renderSide()` mini step (311) | show `#mini-chg` when the panel is hidden and the selected element has a detail that can be anchored |
| `renderInspector()` (334) | for a `changed` element with a detail, the label "Today" before the description; after the description "Why: …" and the link (`.chg-link`); for a `changed` / `proposed` element without one, "Change detail was not written for this map." |
| `go()` (354), `setView()` (362), `setZoom()` (283) | `closeChange()` |
| `#viewport` scroll, window scroll | `closeChange()`, except within 150 ms of `openChange` (its own bring-into-view) |
| `document` pointerdown, capture phase | outside `#chg` → `closeChange()`; the event goes on to its target |
| `window` keydown | Esc → `closeChange(true)` |
| `#chg` keydown | Tab on the last control → close, focus the first control after the link; Shift+Tab on the first → close, focus the link |
| `load()` (392) | pop-up open: element and detail still there → `drawChange()`; else `closeChange()` |
| `INTRO` (371–375) and `introKey()` (375) | the new sentence in all three texts; the key `dfw-intro2-…` |
| styles | `.chg*` rules built from the page's variables (`--panel`, `--line`, `--muted`, `--soft`, the status colours); `.image .chg, .image .chg-link {display: none}` |

The link's click tells keyboard from pointer by `event.detail === 0`.

## `SKILL.md` and `references/model.md`

| File | Gains |
|---|---|
| `references/model.md` | `changeDetail` in the optional fields of nodes and edges; a section with each part, its cap, the example and the writing rules FR-001.7–10; the "what goes where" list of FR-014; the `explain`-mode meaning of Today and Planned |
| `SKILL.md`, research step | establish today's behaviour, the planned behaviour and the reason for each element to be flagged; part unknown → open line; nothing known → `uncertain`, with `source` when it exists today |
| `SKILL.md`, build step | the check line stays; one sentence that it now requires the detail |
| `SKILL.md`, feedback step | correct the detail when a question shows it was unclear |

## Tests and the workflow

```
tests/design-flow-walkthrough/model.test.mjs   node:test — the example passes strict; each refusal of spec-proof.md, part 2; the read level accepts a missing detail; missingDetail counts
tests/design-flow-walkthrough/page.test.mjs    node:test — each frozen wording is in graph.html; page.mjs still finds its markers; the embedded copy holds changeDetail
.github/workflows/test.yml                     on pull_request and push to main: Node 22, `node --test tests/`
```

No dependency is installed: `node:test` and `node:assert` ship with Node.
