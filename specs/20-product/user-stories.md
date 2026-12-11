---
title: "User Stories: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# User Stories

## Personas

- **Reader:** the person reviewing a map live, with Claude watching the page. In the research this is the owner.
- **Teammate:** a person reading the read-only copy. They cannot send anything to Claude. The owner coming back to a map later reads it the same way.
- **Author:** Claude, writing `model.json` by following `SKILL.md` and `references/model.md`.

## Stories

Sources: F = finding in `../10-research/product-research.md`; H = hypothesis in `../10-research/hypotheses.md`; V = `../10-research/validation-results.md`.

### P0 — Must Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-001 | As a reader, I want to see what changes on a flagged element as short Today → Planned rows so that I can say what changes without asking. | F2: about 11 of 31 questions ask what exactly. H1. |
| US-002 | As a reader, I want one sentence that says why it changes and which existing way it replaces so that I can judge whether the change is needed. | F2: about 9 of 31 questions ask why. F3: the reason is on 4 of 80 `changed` boxes. H4. |
| US-003 | As a reader, I want every text about a flagged element to say whether it is Today or Planned so that I never take one for the other. | F3: 45 of 80 `changed` descriptions carry no version word. H5. |
| US-004 | As a reader, I want to open the detail from the element itself, with no message to Claude and no wait, so that I get through every flagged element of a map. | F4: 138 of 181 flagged boxes have the short description only. H8. |
| US-005 | As a reader, I want the detail in a small pop-up beside the element that I close with a click outside, ✕ or Esc so that I keep my place on the map. | H8; the owner's description. |
| US-006 | As a teammate, I want the same detail in the read-only copy so that I can read a change without asking the author. | SP4; the copy shows only what the model holds. |
| US-007 | As a reader, I want no element to be shown as changed or proposed without its detail so that a flag always means "the detail is here". | H12 validated: 32 of 32 written. F6: a field that is not required stays empty. |
| US-008 | As an author, I want the skill to tell me what the detail holds, how long each part may be and where each statement comes from so that I write it while researching, not after. | Risk "the before is wrong"; V: the trial's awkward points. |

### P1 — Should Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-009 | As a reader, I want a small Today and Planned flow of the element's inner steps, with the differing steps marked, so that I can check how it changes. | H2 partially validated: fits 6 of 23 elements. Exploratory. |
| US-010 | As a reader, I want to switch between rows, small flow and sentences, and have the page remember my choice, so that I read each change in the form that suits it. | V: the owner asked to keep all three. |
| US-011 | As a reader, I want to see what the design leaves open on an element so that a gap is not hidden behind a complete-looking detail. | V: 12 of 23 elements had one; the owner chose "Open" lines. |
| US-012 | As a reader of a map written before this change, I want it to open as before, and a flagged element without detail to say so, so that old maps stay usable and a missing detail never looks like "nothing changes". | The owner's choice (2026-12-10, `requirements.md`): open as is, require on the next revision. |
| US-013 | As a reader using the keyboard, I want to open and close the detail without a mouse, for every element the keyboard can select today (boxes, and arrows on a step), so that the detail is not mouse-only. | F: a second level needs a visible, labelled way in. |
| US-014 | As an author answering "Explain this" on a flagged element, I want the rule to say that I fix the detail when the question shows it was unclear so that the next reader does not ask again. | F1: half of the questions are a repeat on the same element. |

### P2 — Nice to Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-015 | As a reader, I want a `removed` element to be able to carry a why and rows so that I see why it goes. | The owner's choice: allowed, not required. |
| US-016 | As a reader of the written design doc, I want it to list each flagged element's change. | Not in this build (the owner's choice); a follow-up after the first maps. |
