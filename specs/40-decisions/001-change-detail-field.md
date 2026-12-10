---
title: "ADR-001: The change detail is one object, changeDetail, on the box or arrow"
status: accepted
created: 2026-12-10
---

# ADR-001: The change detail is one object, `changeDetail`, on the box or arrow

## Context
Every `changed` and `proposed` box and arrow must carry a why, rows, and optionally steps and open lines (FR-001). The trial in phase 3 used a field named `change` with step marks written as a prefix in the step's text ("+ ", "~ ", "- "). A flow step already has a field named `change`: one line of text.

## Options Considered

### Option A: `change` on the element, steps as prefixed strings (the trial's shape)
- **Pros:** shortest to write; smallest file.
- **Cons:** `change` would be a string on a step and an object on a box, and the check's messages could not tell them apart; a step whose text starts with "- " reads as marked.

### Option B: `changeDetail` on the element, steps as `{text, mark?}`
- **Pros:** one name, one meaning; a mark is a value the check can test; the page needs no parsing.
- **Cons:** about 10 bytes more per step.

### Option C: a top-level list of details keyed by element id
- **Pros:** elements stay small.
- **Cons:** a second place to keep in step with the elements; a detail can outlive its element; the author edits two places.

## Decision
Option B. The detail lives on the element it describes, under a name no other field uses, with marks as values. Provisional: the shape was tried on one real map (23 elements).

## Consequences
- **Positive:** the page reads `item.changeDetail`; the read-only copy and the server need no change.
- **Negative:** `model.json` grows by about 36–40% on a map like the trial's.
- **Risks:** a fact that belongs to a call and to the box that makes it may be written twice; FR-014 is a writing rule, not a check.
- **Rule for later changes:** a cap, once released, is only ever loosened, and a new part is optional, so no stored map stops passing the strict level because the check moved.
