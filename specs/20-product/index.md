---
title: "Product Spec: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Product Spec: change detail on flagged boxes

Every box and arrow of a design-flow-walkthrough map whose status is `changed` or `proposed` carries a change detail, written when the map is written and checked by the model check: one sentence for the why, one to four Today → Planned rows, and, where the element has inner steps, a small Today and Planned flow. A small pop-up beside the element shows it, in three forms the reader can switch between. The reader no longer has to ask what changed, and the read-only copy shows the same.

**Confidence:** LOW. The spec rests on one reader's reviews and one sitting with a mock (`../10-research/validation-results.md`: 1 hypothesis validated, 5 partially). Requirements marked exploratory need a second look after the first two maps.

**Words:** a *flagged element* is a box or arrow whose status is `changed` or `proposed`. *Change detail* is the content this spec adds to it. *Today* and *Planned* are the words of the page's version switch. In a design map Today is the code as it is and Planned is the design; in a map that explains PRs, Today is the code before the PRs and Planned is the code with them. The *model check* is `live/model.mjs`; its *strict level* runs when a map is written or revised, its *read level* when a stored map is opened. The *read-only copy* is the page `live/snapshot.mjs` writes.

## Documents

| File | Contents |
|------|----------|
| `user-stories.md` | User stories with personas and priorities |
| `requirements.md` | Functional and non-functional requirements with acceptance criteria, the measurement plan, and "consider the opposite" |
| `spec-proof.md` | Shown values, expected outputs and renders of the pop-up and the check's messages |
| `ux-spec.md` | The interaction design of the pop-up (written by `/ux`) |
| `ui-spec.md` | How the pop-up and the link look, in the page's existing colours and type (written by `/ui` in phase 5) |
