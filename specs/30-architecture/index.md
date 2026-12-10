---
title: "Architecture Spec: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Architecture Spec: change detail on flagged boxes

The change detail is one optional object, `changeDetail`, on a box or arrow of `model.json`. `live/model.mjs` checks it at two levels: the read level, used wherever a stored model is opened, checks only that a detail that is present has the shape the page can draw; the strict level, used by the check run on its own and by `publish.mjs` on a draft, also checks the caps and the status rules and requires a detail on every `changed` and `proposed` element. The page (`live/graph.html`, still one file, no library) draws the detail in one element of its own, `#chg`, placed beside the box; three small functions draw the three forms from the same object. No server route is added and no command line changes; three outputs gain text (the server's 503 body, the command line check's last line, `publish.mjs`'s fault lines). The read-only copy and the pictures get the field through the model they already embed.

**Confidence:** LOW, as upstream (`../20-product/requirements.md`). Decisions marked provisional are looked at again when the measurement window closes.

No architecture research file exists for this change: the code to change is five small scripts and one page, all read for this spec, and the pop-up's code was tried in a prototype in phase 3.

## Documents

| File | Contents |
|------|----------|
| `components.md` | The parts that change, what each does, the flows through them, "consider the opposite" |
| `data-models.md` | `changeDetail` in `model.json`, the page's state, what the browser keeps |
| `api-contracts.md` | `validate`, the scripts' outputs, the page's functions and the places they hook in |
| `../40-decisions/` | ADR-001 to ADR-005 |
