---
title: "Components: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Components

All paths are under `skills/design-flow-walkthrough/` unless they start with `tests/` or `.github/`.

## What changes

| Part | File | Responsibility in this change | Depends on |
|---|---|---|---|
| Model check | `live/model.mjs` | Read level: checks the shape of a `changeDetail` that is present. Strict level: also the caps, which statuses may carry one, and that `changed` and `proposed` elements have one. Counts the flagged elements without one | nothing |
| Publisher | `live/publish.mjs` | Checks the draft at the strict level; reads the current model at the read level, as now | Model check |
| Server | `live/server.mjs` | At start prints the count of flagged elements without a detail; prints a stored model's faults and sends them to the page | Model check |
| Snapshot | `live/snapshot.mjs` | After writing the copy prints the same count | Model check, `page.mjs` |
| Page | `live/graph.html` | Draws the flag as a way in, the side panel lines, the link, and the pop-up in three forms; keeps `uncertain` elements that cite `source` in the Today view | the model it is given |
| Writing rules | `SKILL.md`, `references/model.md` | Tell the author when and how to write the detail and what each text is for | — |
| Example | `references/example-model.json` | Carries a detail on each flagged element; passes the strict level | Model check |
| Tests | `tests/design-flow-walkthrough/*.test.mjs`, `.github/workflows/test.yml` | Pin the check's refusals and the page's frozen wordings, parse the page's script, run the scripts and the server; on every pull request | Model check, the scripts, the page's text |

Not changed: `live/page.mjs` (it embeds the whole model, so the copy gets the field), `live/flow-images.mjs`, `live/flow-mermaid.mjs`, `live/feedback.mjs`, the server's routes. Changed in passing, because the read level adds ways for a stored model to be faulty: the server's 503 carries the faults and the page shows them; after Enter on a box, focus stays on the box.

## Boundaries

- **What others rely on:** the shape of `model.json` and the scripts' command lines. `changeDetail` is a new optional field; no existing field changes meaning; no command line changes.
- **Inside the page:** the pop-up is one element outside the map and the side panel, with its own state. It reads the model and the selection; it writes neither. The map's `render()` does not redraw it; it only asks it to take its place again beside its element.
- **Outside our control:** the browser, and the Artifact host that shows the read-only copy. The page uses only `position: fixed`, pointer and key events and `localStorage` in a `try`, as it does today.

## Flows

1. **A new map (US-007, US-008).** The author writes `model.json` with `changeDetail` on each flagged element → the build step runs `node live/model.mjs <file>` (strict) → `valid`, or one line per fault → the server starts (read level) → the page shows flags that open the pop-up.
2. **A reader opens a detail (US-001 to US-005).** Click on a box → `select()` → `render()`; the side panel shows "Today", the description, "Why: …" and the link. A second click within 450 ms, a click on the flag, or the link → `openChange()` → `drawChange()` fills `#chg` from the element's `changeDetail` in the remembered form → `placeChange()` puts it beside the box. A click outside, ✕, Esc, the reader's own scroll or zoom, a step, flow or view change → `closeChange()`. When the page itself moves the map (a redraw, a resize, a smooth scroll), `placeChange()` runs again and closes the pop-up only if its element is no longer drawn.
3. **A revision (US-014).** The author edits a draft → `publish.mjs` checks the draft at the strict level → the model file is replaced → the page's poll loads it → an open pop-up is drawn again from the new detail, or closed if the element or its detail is gone.
4. **A map written before this change (US-012).** The server and the scripts read it at the read level, so it opens; the server prints how many flagged elements have no detail; the side panel says "Change detail was not written for this map." on those. The first `publish.mjs` after this change checks the draft at the strict level, so that revision carries every detail.
5. **The read-only copy (US-006).** `snapshot.mjs` → `page.mjs` embeds the model → the same page code runs with no server; the pop-up needs nothing sent.

Nothing is asynchronous or cached beyond what exists: the page polls the server every 1.5 s as now.

## Consider the opposite

- **One object on the element (ADR-001).** (1) A detail that belongs to two elements at once, a call and the box that makes it, has no shared home, so the author may write it twice; FR-014 gives each its job but nothing checks it. (2) The object makes `model.json` about 36–40% larger, and the whole model is polled every 1.5 s; on a very large map that may matter.
- **Two levels, read by default (ADR-002).** (1) A caller added later gets the read level without thinking and may publish something unchecked. Only `publish.mjs` writes models today. (2) A new map whose author skips the build step opens without detail; the printed count and the first publish catch it, not the server.
- **A pop-up of the page's own (ADR-003).** (1) The browser's pop-over would give click-outside and Esc for free and stay correct as browsers change. (2) Hand-written focus handling is where accessibility defects hide; it is checked by hand, not by a test.
- **Two selects within 450 ms (ADR-004).** (1) Two slow single clicks on one box open a pop-up the reader did not ask for. (2) A reader with a slower double-click never gets it; the flag and the link are there for that.
- **Tests that read the page's text (ADR-005).** (1) A pinned wording proves the words are in the file, not that the page shows them at the right moment. (2) A workflow file is one more thing in a repository that had none.
