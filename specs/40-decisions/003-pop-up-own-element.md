---
title: "ADR-003: The pop-up is an element of the page's own"
status: accepted
created: 2026-12-10
---

# ADR-003: The pop-up is an element of the page's own

## Context
The pop-up sits beside a box, is not modal, closes on a click outside, ✕ and Esc, and also when the map scrolls or zooms or the step, flow or view changes; the click that closes it must still do its own work (FR-003, FR-009). The page is one file with no library and also runs inside the host that shows the read-only copy.

## Options Considered

### Option A: a `div` with `position: fixed`, shown and hidden by the page (the prototype)
- **Pros:** every closing rule is the page's own; tried by the owner in phase 3; needs nothing beyond what the page uses today.
- **Cons:** focus handling and Esc are written by hand, about 60 lines in all.

### Option B: the browser's pop-over (`popover="auto"`)
- **Pros:** click-outside and Esc come with it; it sits above everything.
- **Cons:** it still needs the page's own placement and the extra closing rules; its return of focus goes to the element that opened it, which the side panel redraws; one more browser feature the copy's host must allow.

### Option C: a non-modal `<dialog>`
- **Pros:** the right role with no attribute.
- **Cons:** no click-outside; the same hand-written rest as Option A.

## Decision
Option A, with `role="dialog"` and a name. Provisional: Option B becomes the better choice if the hand-written closing or focus rules turn out wrong in use.

## Consequences
- **Positive:** the map's `render()` never touches the pop-up, so polling and selection leave it open.
- **Negative:** the focus rules are checked by hand in phase 7, not by a test.
- **Risks:** a later change that adds a way to move the map must remember to close the pop-up.
