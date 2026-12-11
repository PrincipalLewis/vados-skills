---
title: "Product Spec: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# 20-product

The map recheck run: on yes at the first map's ask, one Sonnet reader with no context reads the model text, then walks the live page (or, without the desktop Browser pane, reads the read-only copy; with no reader definition installed, no recheck is offered), asks through "Explain this" and "Ask / comment" with a reason, and reports what was unclear, what it asked and what is still unclear.

| File | What |
|---|---|
| [map-recheck-user-stories.md](map-recheck-user-stories.md) | Recheck of a new map: personas and 15 stories (8 P0, 5 P1, 2 P2) |
| [map-recheck-requirements.md](map-recheck-requirements.md) | Recheck of a new map: the decisions (reach, fallback, model, sender, cap, limits, window maps), 18 functional and 8 non-functional requirements tagged CI, phase 7 run or phase 9, cost and time, measurement plan, questions and answers, review changes |
| [map-recheck-spec-proof.md](map-recheck-spec-proof.md) | Recheck of a new map: frozen wordings, shown values, exact outputs on the cart map, length checks, pinned tests |
| [map-recheck-ux-spec.md](map-recheck-ux-spec.md) | Recheck of a new map: the reader in its own tab through the same buttons, no page change and one server change; the ask, start and end lines, the user's page while the reader works, the reader's page rules, the refused press (W21), decisions D1-D8 |
| [map-recheck-ui-spec.md](map-recheck-ui-spec.md) | Recheck of a new map: no new colour, type or component; the page's existing waiting signals with measured contrast (the arrow halo 1.74:1, existing), the chat outputs' form and an unchecked Markdown risk for T8, options that would change `graph.html` and their hand checks |
