---
title: "Dev Plan"
status: draft
created: 2026-12-11
revised: 2026-12-13
---

# Dev Plan: map recheck

The map recheck run. First pass: eight task PRs into `feature/map-recheck`, done. Requirement change 2026-12-12: five more. The reader's task with its script comes first, the new folder check script beside it (merged after it: one shared test file); then the session's procedure for one general-purpose reader on the live page; then the agent files and their manifest entry go; the new ask in `SKILL.md` comes last, so reverting it is the rollback. `graph.html` and `server.mjs` do not change.

## Documents

| File | What |
|---|---|
| [map-recheck-tasks.md](map-recheck-tasks.md) | Recheck of a new map: the first pass's tasks (done) and the requirement change's tasks, with files, dependencies, parallel groups, estimates, CI done criteria, what goes, risks, design gaps, questions and answers; revised after the phase 5 panel (the folder check's fixed list path and log check, the restart after an ended reader address, the README's recheck line) |
