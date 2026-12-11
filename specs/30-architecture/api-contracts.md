---
title: "Interface Contracts: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Interface Contracts

No HTTP route is added or removed. Three outputs change: the server's 503 body gains the stored model's faults, the command line check may end with a pointer line, and `publish.mjs` says which file a fault is in. The contracts below are the module functions, the scripts' outputs and the page's internal functions with the places they hook into today's code (`live/graph.html` line numbers are those of the feature branch at `9f7d601`).

## `live/model.mjs`

```
validate(model, {strict = false} = {})
  Throws Error with one line per fault, as now.
  Read level (default) — can the page draw it. For every node and edge that has a changeDetail:
    - not an object; why not non-empty text; rows not a non-empty list of objects with a non-empty
      what and, where present, non-empty today / planned text; steps not {today: [], planned: []} of
      {text}; open not a list of non-empty text
                                         → "<at>: change detail …" (the shape wordings of spec-proof.md, part 2)
  Strict level adds — is it right:
    - changed / proposed without one     → "<at>: a <status> element needs change detail (a why and 1 to 4 rows)"
    - one on existing / uncertain        → "<at>: change detail is not allowed on an <status> element"
    - a count or word cap broken, a row's text missing for the status, a mark that is not allowed
                                         → "<at>: change detail: <part> …" (the cap wordings of spec-proof.md, part 2)
  Text is tested for non-empty before its words are counted.

missingDetail(model) → string[]
  The "node <id>" / "edge <id>" names of changed and proposed elements without changeDetail.

snapshot(file) → {model, version}
  Unchanged: reads, parses, validate(model) at the read level.

CLI: node model.mjs <model.json>
  Reads, parses, validate(model, {strict: true}); prints "valid" or the faults; exit 0 or 1.
  When a fault is about change detail, one last line: "See references/model.md, changeDetail."
```

Callers and their level:

| Caller | Level |
|---|---|
| `node model.mjs <file>`: the build step of `SKILL.md`; in a cloud session also before each rebuild of the copy | strict |
| `publish.mjs`, the draft | strict |
| `publish.mjs`, the current model; `server.mjs` at start and per request; `page.mjs` (so `snapshot.mjs`, `flow-images.mjs`); `flow-mermaid.mjs` | read |

The read level never tests a cap, so a cap changed later cannot stop a stored map from opening (ADR-002).

## Scripts' outputs

| Script | New output |
|---|---|
| `server.mjs` | at start, when `missingDetail` is not empty, one line after `FEEDBACK …`: `N changed or proposed elements have no change detail; the next revision needs it`. When a request finds the stored model faulty, the faults are printed once per change of the file, and the 503 body carries them, so the page can show them instead of "Local session unavailable" |
| `snapshot.mjs` | the count line after `wrote …` |
| `publish.mjs` | a draft's faults are prefixed `draft: `, the current model's `current model: `; a strict fault about change detail ends with the pointer to `references/model.md` |

## `live/graph.html`

Markup: one element at the end of `<body>`, outside the map and the side panel, so hiding the panel or redrawing the map does not touch it:

```html
<div id="chg" class="chg" role="dialog" tabindex="-1" hidden></div>
<button id="mini-chg" class="chg-link" type="button" hidden>Today → Planned ▸</button>   <!-- in the head row, after #mini-step; the rule `.mini-step:not([hidden])+.spacer` becomes `~ .spacer` so the spacer still goes -->
```

Functions (all inside the page's one script, all model text through `textContent`):

| Function | Does |
|---|---|
| `detailOf(type, id)` | the element's `changeDetail` when its status is `changed`, `proposed` or `removed`; undefined otherwise and in a flow picture (`IMAGE`) |
| `tap(type, id, flag, ev)` | called after a pointer select. `flag` true → open. Otherwise: same element as `lastTap` within 450 ms → open; else remember it |
| `openChange(type, id, ev, kb)` | stops Play; brings the element into view if it is not; sets `chg`; `drawChange()`; when `kb`, focuses `#chg`. If the pop-up of this element was open when the pointer went down, it stays closed (the flag and the link toggle) |
| `drawChange()` | fills `#chg`: head (name from `changeName(type, x)`: a box's label, or an arrow's two ends and its label; status tag, ✕ with `aria-label="Close"`), "Why", the form switch (`aria-pressed`; when the element has no steps "Small flow" stays focusable with `aria-disabled="true"`, `title` and `aria-describedby` giving the reason, and does nothing), the body from `rowsForm`, `flowForm` or `sentencesForm`, the "Open" lines; sets `aria-label` to "Today → Planned: " and the name; then `placeChange()` |
| `rowsForm(d, status)` | a `<table>` with the heads "Today" and "Planned"; "Not there" / "Gone" for an absent text |
| `flowForm(d, status)` | two columns of step boxes joined by "↓"; a marked step gets a tag with the word and a class for its border |
| `sentencesForm(d)` | two paragraphs, "Today: …" and "Planned: …" |
| `anchorOf(chg)` | the screen rectangle to sit beside: a box → its element, or the element of `rep(id)` when it is inside a closed group; an arrow → the click point while the arrow keeps the path it was clicked on, else its middle from `geo`, or the box that stands for both its ends; null when nothing is drawn |
| `placeChange()` | no-op when closed; `anchorOf` null → `closeChange()`; else width `min(430, innerWidth − 24)`; right of the anchor with a 12 px gap, else left, else clamped; top level with the anchor, clamped to a 12 px margin; `max-height: 80vh`, `overflow: auto`, `overscroll-behavior: contain` |
| `closeChange(focusBack)` | hides `#chg`, clears `chg`; when `focusBack` and the pop-up had the focus (opened by keyboard, or focus inside it), focuses the link of the selected element if it is still there, without scrolling when the pointer opened it |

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
| `renderInspector()` (334) | for any element with a detail: after the description "Why: …" and the link (`.chg-link`); for a `changed` one also the label "Today" before the description; for a `changed` / `proposed` element without a detail, "Change detail was not written for this map." |
| `go()` (354), `setView()` (362), `setZoom()` (283) | `closeChange()` |
| end of `render()` (238); window `resize`; `scroll` of `#viewport` and of the window | `placeChange()`: the pop-up follows its element when the page moves it (a group opens, a box is moved by keys, the panel hides, a smooth scroll runs on) and closes when the element is no longer drawn |
| `wheel` on the page outside `#chg` (without Ctrl / ⌘); a scroll key (arrows, Page Up / Down, Home, End, Space) that the page did not handle itself and whose target is not a control (so not Shift+Arrow on a box, not Space on a button or the link, not a key in a text field or inside `#chg`) | `closeChange()`: the reader's own scrolling closes it. A pan or a scrollbar drag starts with a pointer down outside, which closes it already |
| box keydown Enter / Space (267) | after `select`, focus the redrawn box, as the Shift+Arrow branch does, so the keyboard path to the link is not lost |
| `poll()` (400) | on a 503, show the faults the server sent |
| `document` pointerdown, capture phase | outside `#chg` → `closeChange()`; the event goes on to its target |
| `window` keydown | Esc → `closeChange(true)` |
| `#chg` keydown | Tab on the last control → close, focus the first control after the link; Shift+Tab on the first → close, focus the link |
| `load()` (392) | pop-up open: element and detail still there → `drawChange()`; else `closeChange()` |
| `INTRO` (371–375) and `introKey()` (375) | the new sentence in all three texts; the key `dfw-intro2-…` |
| one constant, `CHG_TEXT` | every new wording of the page in one object literal, so a test can read it |
| styles | `.chg*` rules built from the page's variables (`--panel`, `--line`, `--muted`, `--soft`, the status colours); `.chg table {font: inherit}`, since the copy is shown without a doctype by one of its hosts; `.image .chg, .image .chg-link {display: none}` |

The link's click tells keyboard from pointer by `event.detail === 0`.

## `SKILL.md` and `references/model.md`

| File | Gains |
|---|---|
| `references/model.md` | `changeDetail` in the optional fields of nodes and edges; a section with each part, its cap, the example and the writing rules FR-001.7–10; the "what goes where" list of FR-014; the `explain`-mode meaning of Today and Planned |
| `SKILL.md`, research step | establish today's behaviour, the planned behaviour and the reason for each element to be flagged; part unknown → open line; nothing known → `uncertain`, with `source` when it exists today |
| `SKILL.md`, build step | the check line stays; one sentence that it now requires the detail; what to do when the server prints the count line (write the missing details before showing the map) |
| `SKILL.md`, cloud section | run the check before each rebuild of the copy, since no `publish.mjs` runs there |
| `SKILL.md`, feedback step | correct the detail when a question shows it was unclear; on a map written before this change, tell the user in chat before the first publish that N elements need a detail first and about how long that takes |
| `README.md`, Layout | `tests/` and `.github/` |

## Tests and the workflow

```
tests/design-flow-walkthrough/model.test.mjs     the check at both levels, each refusal by its wording, missingDetail, the command line
tests/design-flow-walkthrough/example.test.mjs   the example passes strict and follows FR-014
tests/design-flow-walkthrough/scripts.test.mjs   publish, snapshot, flow-mermaid, the server started on port 0, flow-images where a browser is found
tests/design-flow-walkthrough/page.test.mjs      CHG_TEXT equals the frozen wordings; the page's script parses; no outside file; the copy's escaping
tests/design-flow-walkthrough/fixtures/          caps/ and old-map/ (made-up)
.github/workflows/test.yml
```

The workflow, in full:

- `on: pull_request` and `push` to `main`. Never `pull_request_target`: the job runs the pull request's code.
- `permissions: {}` at the top; the one job has `contents: read`.
- `actions/checkout` and `actions/setup-node` pinned by commit, `persist-credentials: false`, Node 22, `timeout-minutes: 5`.
- One step: `node --test 'tests/**/*.test.mjs'` (quoted, so Node expands it).
- No secret, no cache, no upload.

No dependency is installed: `node:test`, `node:assert` and `node:vm` ship with Node.
