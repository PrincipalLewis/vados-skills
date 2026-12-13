---
title: "QA: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# QA: map recheck

The map recheck run: the test strategy written in phase 5, revised for the requirement change 2026-12-12. The first build's phase 7 runs were against the old requirements; none closes a criterion now. CI tests check the server's two listeners, the three scripts and every frozen wording; phase 7 runs the cases with no reader, then the other reader cases and a depth check on the probe copy, then one gate run of the shipped reader on each gate copy, scored blind. Phase 7's test plan and results are here; the first build's runs stay in them, marked against the old requirements.

## Documents

| File | What |
|---|---|
| [map-recheck-test-strategy.md](map-recheck-test-strategy.md) | Recheck of a new map (revised 2026-12-13, then after the phase 5 panel): CI tests, how phase 7 runs and checks the shipped reader (its record, the press line-up, the folder check with the server log, the leak check), the depth check on the probe copy (TC-128), the gate runs and blind scorer with the text and layout pass lines, ship gates, the items once open before the gate (all closed), the first build's runs, phase 9 criteria, project checks, coverage, questions and answers |
| [map-recheck-plants/](map-recheck-plants/index.md) | Recheck of a new map: the gate and probe copies' plants (diffs on the cart example), the recorded viewport, what each plant needs to count as named, what the two probes measure (phase 5) |
| [map-recheck-test-plan.md](map-recheck-test-plan.md) | Phase 7's plan: phase 6 deviations, the run order, what is not run, added checks |
| [map-recheck-test-results.md](map-recheck-test-results.md) | Phase 7's results for the rerun: the gate table with results, every case clause by clause with its head, findings, the hand-over and the teardown |
