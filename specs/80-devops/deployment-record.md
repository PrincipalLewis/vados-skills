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
| Date | 2026-12-11: prepared. Released when the owner merges the main pull request |
| Strategy | Direct: one merge into `main`, by the owner |
| Environment | `main` of this repo, which the README's install lines read |
| Status | Ready for release; not released |

## Readiness

- QA (`../70-qa/test-results.md`): 35 of 36 cases pass. The one failure, TC-022 (a pop-up can cover part of its box in a window both narrow and short), was taken as a limit at the phase 7 gate, and FR-003.4 now says so. No other failure.
- Workflow: 152 tests, 152 pass on the feature branch's last phase head (run 48694234733).
- `main` (`710102a`) is an ancestor of the feature branch, so the merge has no conflict.

## Changes Deployed

### Infrastructure
- None.

### Database
- None. A map's `model.json` gains an optional `changeDetail` on a flagged box or arrow. Maps written before open as they are; their next revision needs the detail (FR-012).

### Application
- `skills/design-flow-walkthrough/`: the pop-up and its ways in (`live/graph.html`); the model check's two levels (`live/model.mjs`) and its callers (`live/publish.mjs`, `live/server.mjs`, `live/snapshot.mjs`); the example model and `references/model.md`; a few sentences in `SKILL.md`.
- `tests/design-flow-walkthrough/`: four test files, two fixtures. `README.md`: two lines.

### Configuration
- `.github/workflows/test.yml` (new): runs the tests on every pull request and on each push to `main`. Its two actions are pinned by commit; it reads the repo only.
- The initiative brief's front-matter key that recorded the skills library's commit is dropped (the owner's decision, 2026-12-11).

## Deployment Steps

| # | Step | Status | Notes |
|---|------|--------|-------|
| 1 | Drop the brief's library key | Done | phase 8 pull request |
| 2 | Open the main pull request as a draft | Done | the owner reads it in full before anything merges |
| 3 | Merge the main pull request | The owner's | the release; the run does not merge into `main` |
| 4 | Check `main` after the merge | After the release | the workflow's run on the merge commit; the Setup's test command on `main`'s example model |
| 5 | Phase 9 setup (`/measure`) | After the release | `specs/90-measurement/`, in the pull request after the release |

## Rollback Plan

**Trigger conditions:** a map that opened before the release no longer opens; the server refuses at start a map it took before; the owner finds the pop-up gets in the way of reading the map; a guardrail of the measurement plan alerts (`../20-product/requirements.md`, "Guardrail Metrics").
**Steps:**
1. Revert the merge commit on `main` through a pull request (`git revert -m 1 <merge commit>`); the owner merges it.
2. Users who installed through the marketplace update the plugin; those who copied the folder run the README's copy lines again.

**Data:** maps written with a detail keep it. `main`'s model check has no rule against unknown fields, so such maps should still open after a revert, without the pop-up. Not tested.
**Communication:** the owner only; the repo has no other release channel.

## Monitoring

| Metric | Baseline | Current | Status |
|--------|----------|---------|--------|
| Tests on `main` (the workflow) | none: `main` has no workflow yet | after the release | not run yet |
| Questions on flagged elements, per 150 | about 10 | after the release, over about 6 maps | phase 9 |

The skill sends nothing anywhere, so there are no events to instrument. Every metric and guardrail of the measurement plan is counted from each map's `feedback.ndjson` and `model.json`, or read by the owner; phase 9 sets that up.

## Post-Deployment Notes

- Not checked before the release: the owner's walk on a real map with the real server, other browsers, a screen reader, dark on the artifact host (`../70-qa/test-results.md`).
- A plugin installed through the marketplace changes only when its user updates it; `marketplace.json` carries no version to raise.
