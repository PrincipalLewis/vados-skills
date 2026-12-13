---
title: "Product Spec: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# Product Spec: map recheck

The map recheck run: on yes at the first map's ask, one general-purpose reader on Sonnet with no context walks the live page as a user does, in a browser tab it opened and through the browser only: it looks at each step as the page first shows it and at the full map at Fit once per flow (text as laid out and the graph), reads no file, asks through "Explain this" and "Ask / comment" with a reason, and reports what was unclear, what it asked and what is still unclear. With no browser that opens the page, no recheck is offered and step 3's message says why; when the page does not open, the session says the recheck did not run (requirement change 2026-12-12).

## Documents

| File | What |
|---|---|
| [map-recheck-user-stories.md](map-recheck-user-stories.md) | Recheck of a new map: personas and 17 active stories (10 P0, 5 P1, 2 P2; US-008 removed 2026-12-12) |
| [map-recheck-requirements.md](map-recheck-requirements.md) | Recheck of a new map: the requirement change 2026-12-12, the decisions (reach, no fallback, model, sender, cap, limits, visual check, layout questions, pass lines, real-click option, window maps), functional requirements FR-001 to FR-020 (FR-010 and FR-018 removed) and 9 non-functional ones tagged CI, phase 7 run or phase 9, cost and time, measurement plan, questions and answers, review changes |
| [map-recheck-spec-proof.md](map-recheck-spec-proof.md) | Recheck of a new map: frozen wordings (W40-W45, Q5-Q6 added, the copy and agent-file wordings removed 2026-12-12; W46-W47 added 2026-12-13), shown values, exact outputs on the cart map with report sections E (tool counts) and F (layout), length checks, pinned tests |
| [map-recheck-ux-spec.md](map-recheck-ux-spec.md) | Recheck of a new map: the reader in its own tab through the same buttons, browser only; the visual walk (each step's first view in "Only this flow", the full map at Fit once per flow, the side panel, zoom in region by region), layout questions, page layout points and the look after a reload, the flows by their addresses; the ask or W40, the start line or W41, the user's page while the reader works, the refused press (W21); two local checks on the cart render; decisions D1-D17; no `graph.html` change taken |
| [map-recheck-ui-spec.md](map-recheck-ui-spec.md) | Recheck of a new map: no new colour, type or component and no `graph.html` change (ADR-013); the page's waiting signals with measured contrast (the arrow halo 1.74:1, existing); what the user's page shows during a recheck (rings, answers, a moved box, "Only this flow"); the reader's screenshot scale; T8's 27 lines with W47, where W40, W41, W46-W49 and section F show; an unchecked Markdown risk; the forms against the probe's report (revised 2026-12-13) |
