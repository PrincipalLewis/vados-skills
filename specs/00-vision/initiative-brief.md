---
title: "Change detail on flagged boxes"
status: active
created: 2026-12-10
route: Full Cycle
phases: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
mode: manual
igorflow: 1b303de156fc81d20f5871904c79231a85ebfd28
---

# Change detail on flagged boxes

## Problem

In the design-flow-walkthrough map, a box whose status is `changed` or `proposed` does not tell the reader what changed and why. A click shows the status and one or two sentences, and for a `changed` box it is unclear whether that text is today's behaviour or the planned one. More detail exists only after an "Explain this" click and a wait, box by box, and not at all on the read-only copy.

The owner's idea: a second view of a flagged box (a double-click opens a pop-up) with a compact account of what changed, why and how: short before / now content or a small visual, not a paragraph. What the pop-up shows, and where its content comes from, is open.

The split into four problems, with evidence: [`../10-research/change-detail-brief.md`](../10-research/change-detail-brief.md).

## Route

Full Cycle: Phases 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
Skipped: none. The solution is open, so no hypothesis is confirmed. The owner accepted the route on 2026-12-10.

## Context

- The Today / Planned / Compare switch (merged in #6) chooses which boxes and arrows are drawn by status. It covers boxes that appear or go away. It never hides or alters a `changed` box and does not touch what a box says. This work is the per-box detail on top of it and uses its words (Today, Planned).
- Measured on one real design map from the owner's work (not in this repo): 28 boxes, 9 flagged (4 `changed`, 5 `proposed`), 0 with a why or an `explain`; 4 of 4 `changed` boxes mix a today sentence and a "New: …" sentence in one description.
- The owner's aims: quality of review, speed of review, sharing with others; all three count.
- Examples in this run use `skills/design-flow-walkthrough/references/example-model.json`. No company names, ticket ids or private data in any file of the run (`README.md`, "Rules for every skill here").
- The first real use: the owner's next design map, where each flagged box is read without an "Explain this" click.

## Setup

- setup: local; rows applied: none (`knowledge/setup-rules.md` at 18dc56e)
- integration branch: `main` (the base of every merged PR of this repo, #1–#6)
- feature branch: `feature/change-detail-on-flagged-boxes`
- item: none
- production: `main` of this repo; the README's install lines read the skill from it (`README.md` L16-17, L24-25). It is reached only by merging the item PR, which the owner does: a release the owner gates.
- project docs: product none; decisions none; plan none; checks `README.md` L37-39 (works on its own, nothing private, three things per new skill); risky areas none; test `node skills/design-flow-walkthrough/live/model.mjs skills/design-flow-walkthrough/references/example-model.json`, then `snapshot.mjs` and `flow-images.mjs` on a folder holding that model
- output paths: 0: `specs/00-vision/initiative-brief.md`; 1: `specs/10-research/product-research.md`; 2: `specs/10-research/hypotheses.md`; 3: `specs/10-research/validation-results.md`; 4: `specs/20-product/`; 5: `specs/30-architecture/`, `specs/40-decisions/`, `specs/50-dev-plan/`; 6: `specs/60-implementation/`; 7: `specs/70-qa/`; 8: `specs/80-devops/`; 9: `specs/90-measurement/`
- phase log: `specs/00-vision/phase-log.md`
- project lines recorded, not applied: none
- board: none (no board is configured for this repo)
- ci: none (the repo has no CI workflow on `main`)
