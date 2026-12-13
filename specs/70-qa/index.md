---
title: "QA: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# 70-qa

The map recheck run: the test strategy written in phase 5, revised for the requirement change 2026-12-12. The first build's phase 7 runs were against the old requirements; none closes a criterion now. CI tests check the server's two listeners, the three scripts and every frozen wording; phase 7 runs the cases with no reader, then the other reader cases on the probe copy, then one gate run of the shipped reader on each gate copy, scored blind. Phase 7 adds `map-recheck-test-plan.md` and `map-recheck-test-results.md` here.

| File | What |
|---|---|
| [map-recheck-test-strategy.md](map-recheck-test-strategy.md) | Recheck of a new map (revised 2026-12-13): CI tests, how phase 7 runs and checks the shipped reader (its record, the press line-up, the folder check, the leak check), the gate runs and blind scorer with the text and layout pass lines, ship gates, items open before the gate, the first build's runs, phase 9 criteria, project checks, coverage, questions and answers |
| [map-recheck-plants/](map-recheck-plants/index.md) | Recheck of a new map: the gate and probe copies' plants (diffs on the cart example), the recorded viewport, what each plant needs to count as named, what the probe measures (phase 5) |
