---
title: "Deployment Record: change detail on flagged boxes"
status: draft
created: 2026-12-11
---

# Deployment Record

## Overview

| Field | Value |
|-------|-------|
| Feature | Change detail on flagged boxes, in the design-flow-walkthrough skill |
| Date | 2026-12-11: prepared; released at 09:00Z, merge commit `42c3414` |
| Strategy | Direct: one merge of the main pull request (#31) into `main`. The session merged it on the owner's explicit approval in chat; the orchestrator's steps leave that merge to the owner |
| Environment | `main` of this repo, which the README's install lines read |
| Status | Released: success |

## Readiness

- QA (`../70-qa/test-results.md`): 35 of 36 cases pass. The one failure, TC-022 (a pop-up can cover part of its box in a window both narrow and short), was taken as a limit at the phase 7 gate, and FR-003.4 now says so. No other failure.
- Workflow: 152 tests, 152 pass on the feature branch's last phase head (run 48694234733). After the fixes below the feature branch had 90 tests, 90 pass (#34 cut 153 to 90).
- `main` (`710102a`) is an ancestor of the feature branch, so the merge has no conflict.

## Changes Deployed

### Infrastructure
- None.

### Database
- None. A map's `model.json` gains an optional `changeDetail` on a flagged box or arrow. Maps written before open as they are; their next revision needs the detail (FR-012).

### Application
- `skills/design-flow-walkthrough/`: the pop-up and its ways in (`live/graph.html`); the model check's two levels (`live/model.mjs`) and its callers (`live/publish.mjs`, `live/server.mjs`, `live/snapshot.mjs`); the example model and `references/model.md`; a few sentences in `SKILL.md`.
- `tests/design-flow-walkthrough/`: four test files, two fixtures. `README.md`: two lines.
- Merged into the feature branch after phase 7. From the owner's walk on a real map: #32, the arrow's label in the pop-up title and three writing rules (a cell reads on its own; a `proposed` element leaves Today out instead of "none" or "0"; the revision note has no number); #33, the rule for rows about a measure. On the owner's separate ask: #34, the tests cut from 153 to 90, one per code branch.

### Configuration
- `.github/workflows/test.yml` (new): runs the tests on every pull request and on each push to `main`. Its two actions are pinned by commit; it reads the repo only.
- The initiative brief's front-matter key that recorded the skills library's commit is dropped (the owner's decision, 2026-12-11).

## Deployment Steps

| # | Step | Status | Notes |
|---|------|--------|-------|
| 1 | Drop the brief's library key | Done | phase 8 pull request |
| 2 | Open the main pull request as a draft | Done | the owner reads it in full before anything merges |
| 3 | Merge the main pull request | Done | 2026-12-11T09:00Z, merge commit `42c3414`; merged by the session on the owner's explicit approval |
| 4 | Check `main` after the merge | Done | run 48749965318 on `42c3414` (push): 90 tests, 90 pass, 0 skipped. The Setup's test command on `main`'s example: the model check prints `valid`; `snapshot.mjs` writes the copy (revision 1, no count line); `flow-images.mjs` writes `main.png` and `degraded.png` |
| 5 | Phase 9 setup (`/measure`) | Done | `../90-measurement/results.md`, in the pull request after the release |
| 6 | Update the skill installed on the owner's machine | The owner's | a copy installed before the release writes maps without a detail; such maps do not count in the measurement window (`../90-measurement/results.md`, "Window") |

## Rollback Plan

**Trigger conditions:** a map that opened before the release no longer opens; the server refuses at start a map it took before; the owner finds the pop-up gets in the way of reading the map; a guardrail of the measurement plan alerts (`../90-measurement/results.md`, "Metrics").
**Steps:**
1. Bring back the skill as it was before the release, through a pull request the owner merges: `git checkout 710102a -- skills/design-flow-walkthrough README.md`, then `git rm -r tests/design-flow-walkthrough .github/workflows/test.yml` (the tests fail on the old skill). The release changed only existing files of the skill, so nothing new is left behind. `specs/` stays: the run's proof and the measurement read it. Not `git revert -m 1 42c3414`: `main` before the release had no `specs/`, `tests/` or `.github/`, so that revert deletes them all.
2. Users who installed through the marketplace update the plugin; those who copied the folder run the README's copy lines again.

**Data:** maps written with a detail keep it. The model check before the release (`710102a`) has no rule against unknown fields, so such maps should still open after the rollback, without the pop-up. Not tested.
**Communication:** the owner only; the repo has no other release channel.

## Monitoring

| Metric | Baseline | Current | Status |
|--------|----------|---------|--------|
| Tests on `main` (the workflow) | none: `main` had no workflow | 90 of 90 on the merge commit (run 48749965318) | OK |
| Questions on flagged elements, per 150 | about 10 | after the release, over about 6 maps | phase 9 |

The skill sends nothing anywhere, so there are no events to instrument. Every metric and guardrail of the measurement plan is counted from each map's `feedback.ndjson` and `model.json`, or read by the owner; phase 9 sets that up.

## Post-Deployment Notes

- A walk on one real map with the real server, after phase 8's first part: 23 details on the map. It found 2 wrong texts (a wrong method name under Today, a figure measured on a smaller setup under Planned), corrected in the map's next revisions, and led to four reader fixes (#32) and one writing rule (#33). Along the way this session sent 6 questions through the page's "Ask / comment" on the owner's request, each logged with its reason and each answered in about a minute. A session sent them, not the reader, so they are not a reading of the primary metric. The map's text stays out of this repo.
- Still not checked: other browsers, a screen reader, dark on the artifact host (`../70-qa/test-results.md`).
- The owner decided on 2026-12-11 to cut `specs/` to a short form (the ADRs, one page for the feature with the hand checks, the measurement results) once this run closes; until then the run's proof needs every file at its path.
- A plugin installed through the marketplace changes only when its user updates it; `marketplace.json` carries no version to raise.
