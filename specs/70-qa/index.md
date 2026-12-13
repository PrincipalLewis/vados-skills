---
title: "QA: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# 70-qa

The map recheck run: the test strategy written in phase 5. No test has run yet. CI tests check the server's two listeners, the two new scripts, the agent files and every frozen wording; phase 7 first probes whether the session can start the readers from the shipped agent definitions, then runs the recheck on copies of the cart example. Phase 7 adds `map-recheck-test-plan.md` and `map-recheck-test-results.md` here.

| File | What |
|---|---|
| [map-recheck-test-strategy.md](map-recheck-test-strategy.md) | Recheck of a new map: CI tests, how phase 7 starts the readers, phase 7 runs with pass lines, ship gates, phase 9 criteria, project checks, coverage, questions and answers |
| [map-recheck-plants/](map-recheck-plants/index.md) | Recheck of a new map: the gate and probe copies' plants (diffs on the cart example), the recorded viewport, what each plant needs to count as named, what the probe measures (phase 5) |
