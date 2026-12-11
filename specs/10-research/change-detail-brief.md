---
title: "Discovery Brief: change detail on flagged boxes"
status: define-complete
created: 2026-12-10
confidence: Low
depth: Quick
source: /define
project_focus: quality of review, speed of review, sharing with others (the owner named all three)
---

# Discovery Brief: change detail on flagged boxes

**Date:** 2026-12-10
**Confidence:** Low — one reader, one real map, the skill's own files; no external data yet
**Depth:** Quick — problem decomposition from existing context
**Project focus:** the owner named all three aims (quality of review, speed of review, sharing with others), so evidence and reach decide the order below

## Research Overview

**Scope:** what a reader of the design-flow-walkthrough map learns from a box whose status is `changed` or `proposed`, and what they cannot learn.

**Sources consulted:**
- `skills/design-flow-walkthrough/references/model.md` — a box has `description` (2 short sentences at most) and `explain` (the skill asks for it only in answer to an "Explain this" click); a step has a one-sentence `change`; a flow can name its planned version in `pair`. No field holds a box's before, why or how.
- `skills/design-flow-walkthrough/live/graph.html` — a click on a box shows its label, level, status, description, `explain` when present, and a source link. The Today / Planned / Compare switch chooses which boxes and arrows are drawn by status; it never hides or alters a `changed` box and does not touch what a box says.
- `skills/design-flow-walkthrough/live/page.mjs`, `snapshot.mjs` — the read-only copy embeds the model and hides the feedback box, so nothing can be asked from it.
- `skills/design-flow-walkthrough/SKILL.md` — `explain` is written in answer to a click: one round trip to Claude per box.
- One real design map from the owner's work (not in this repo), at its second revision: 28 boxes, 9 flagged (4 `changed`, 5 `proposed`); 28 arrows, 14 flagged; 56 steps, 9 with a `change` line; 2 of 8 flows paired.
- The owner's answers to four questions on 2026-12-10 (paraphrased below).
- **Gap:** no record of what other readers asked about a flagged box; no measured wait time for "Explain this"; the repo states no current focus.

## Evidence & Impact Summary

Counts across sub-problems:
- 🟢 Observed: 3
- 🟡 Proxy: 1
- 🔴 Speculation: 0

**Gate result:** PASS — mix of evidence. Limit: every observation comes from one reader and one map.

## Sub-Problems (ranked by focus × evidence × impact)

### #1 — SP1: The flag says it changed; what, why and how are missing

**Priority rank:** 1 of 4
**Rank rationale:** serves all three aims, observed, bites at every flagged box.

**Who:** every reader of the map: the owner reviewing live, a teammate on the read-only copy, the owner coming back later.
**When / workflow:** on opening a flagged box to judge whether the change is right.
**What breaks / cost:** the reader sees a status and one or two sentences, and has to read the code or the doc, or ask, to learn what changed, why and how. Time per box unknown — would need data.

**Evidence grade:** 🟢 Observed
**Evidence:** in the real map, 9 of 9 flagged boxes carry no why and at most one sentence about the change; 0 of 9 have `explain`. `model.md` has no field for it. The owner: the page already says something changed, so the detail should already be there.
**Impact:** every reader × every flagged box (9 of 28 in the real map).

**Focus alignment:** on-focus — quality, speed and sharing.

### #2 — SP2: I cannot tell which version the box text describes

**Priority rank:** 2 of 4
**Rank rationale:** observed, quality of review, and SP1 depends on it.

**Who:** every reader of the map.
**When / workflow:** on reading the description of a `changed` box.
**What breaks / cost:** the reader cannot tell whether the text is today's behaviour, the planned one, or both, and can take one for the other. Rate of wrong readings unknown.

**Evidence grade:** 🟢 Observed
**Evidence:** the owner said they were not sure what the box shows at all: the new version, the edited one, or something else. In the real map, 4 of 4 `changed` boxes put a today sentence and a "New: …" sentence in one description. `model.md`'s rule for `description` does not say which version it describes.
**Impact:** every reader × every `changed` box (4 of 28 in the real map).

**Focus alignment:** on-focus — quality.

### #3 — SP3: To get more I must press a button and wait, box by box

**Priority rank:** 3 of 4
**Rank rationale:** observed, but only the live reader, and the cost is not measured.

**Who:** the owner reviewing live.
**When / workflow:** at each flagged box, when the description is not enough.
**What breaks / cost:** one round trip to Claude per box, and the answer is 3–6 sentences of prose. With 9 flagged boxes that is up to 9 waits. Wait time not measured.

**Evidence grade:** 🟢 Observed
**Evidence:** the owner asked why an extra click and a wait are needed when the page already knows the box changed. In the real map's review, "Explain this" was pressed 0 times on 9 flagged boxes.
**Impact:** one reader × up to every flagged box per review.

**Focus alignment:** on-focus — speed.

### #4 — SP4: On the read-only copy there is no way to get more

**Priority rank:** 4 of 4
**Rank rationale:** proxy evidence only.

**Who:** a teammate reading the shared read-only copy.
**When / workflow:** at any flagged box.
**What breaks / cost:** the teammate gets the same one or two sentences and cannot ask; they go to the author. Frequency unknown.

**Evidence grade:** 🟡 Proxy
**Evidence:** the read-only copy hides the feedback box (`graph.html`, `.snapshot #feedback-box`). The owner named this reader. No teammate has reported it.
**Impact:** every reader of a shared copy × every flagged box.

**Focus alignment:** on-focus — sharing.

## Dropped During Gate

- **Coming back later, I forget the reasoning** — merged into #1: the same missing content at a later moment.

## Constraints

- **The read-only copy has no channel to Claude** — whatever a reader sees there must already be in `model.json` when it is written.
- **The page draws model text as plain text** — one HTML file, no libraries, no build; a snippet or a small picture needs new drawing code.
- **Claude writes the model** — more content per flagged box means more research per model and a bigger file (the real map is 44 KB).
- **`model.mjs` validates every field and `publish.mjs` refuses an invalid draft** — new content needs a validation rule, a line in `model.md` and a case in the example model.
- **Arrows carry the same statuses** — 14 of 28 arrows are flagged in the real map, and steps already have `change`.
- **A box already answers pointer and keys** — click selects, drag moves, a group has "+ open", Enter and Space select.
- **The page already has words for before and after** — Today, Planned, Compare.
- **Public repo** — nothing private; the skill works when copied alone (`README.md`, "Rules for every skill here").
- **Dependency** — SP2 before SP1: detail added to a text whose version is unclear inherits the confusion.

## Ambiguities

- Does the same pain hold for flagged arrows? The owner spoke about boxes.
- What form of detail reads fastest: before / now text, a snippet of the logic, a small picture? The owner named all three as candidates and left it open.
- How long does one "Explain this" round trip take?

## Evidence Map

### Evidence For
- 9 of 9 flagged boxes in a real map carry no why — *the owner's map, 2026-12-09*
- 4 of 4 `changed` boxes mix today and plan in one description — *same map*
- No field for before, why or how on a box — *`references/model.md`*
- The version switch leaves `changed` boxes untouched — *`live/graph.html`, `HIDE` and `hidden()`*

### Evidence Against
- For a `proposed` box the version switch already shows the before: the box is absent in Today — *`live/graph.html`*
- "Explain this" exists and can hold the detail, at the cost of a click and a wait — *`SKILL.md`, step 4*
- A step's `change` line already says what a step changes; 9 of 56 steps use it — *`references/model.md`, the owner's map*

### Confidence Assessment
Low — one reader, one map, the skill's own files. Phase 1 adds prior art on showing a change inside a diagram.

<!-- Sections below are pending — /discovery or /research will fill these -->

## User Job Hypothesis

*Pending — phase 1.*

## Competitive Landscape

*Pending — needs web research.*

## Key Insights

1. The page marks a change and withholds its content; the content exists only if someone asks for it, box by box.
2. A `changed` box has two versions and one text, and nothing says which version the text is.
3. The version switch covers boxes that appear or go away; it leaves boxes that stay but behave differently, which is what `changed` means.

## Open Questions

- Which form of detail does a reader get the change from fastest and with fewest wrong readings?
- How much authoring time does the detail add per flagged box?
- Do arrows need it too?

## Recommendation

**Needs discovery extension** — the sub-problems are problem-shaped and observed, but from one reader. Phase 1 adds prior art; phases 2–3 test forms of detail on a real flagged box.

---

*This brief was created by `/define` from the skill's files and the owner's answers.*
