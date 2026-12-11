---
title: "ADR-004: A double-click is two selects of one element within 450 ms"
status: accepted
created: 2026-12-10
---

# ADR-004: A double-click is two selects of one element within 450 ms

## Context
The owner asked for a double-click on a box or arrow. A click selects the element, and `select()` calls `render()`, which replaces every box and arrow. The second click lands on a new element, so the browser never reports a double-click. This was seen in the prototype.

## Options Considered

### Option A: the browser's `dblclick` event
- **Cons:** does not fire, for the reason above.

### Option B: stop replacing elements on select (mark the selected one in place)
- **Pros:** the browser's event would work.
- **Cons:** changes how selection, stepping and polling redraw the whole map; far wider than this change.

### Option C: count two pointer selects of the same element within 450 ms
- **Pros:** about 5 lines; works for boxes, arrows and group headers alike; a drag is never a select, so it never counts.
- **Cons:** the 450 ms is the page's, not the reader's system setting.

## Decision
Option C. The flag and the link do not depend on timing.

## Consequences
- **Positive:** no change to how the map redraws.
- **Negative:** a reader whose double-click is slower than 450 ms gets two selects and no pop-up.
- **Risks:** two unhurried clicks on one box open a pop-up nobody asked for; one more click closes it.
