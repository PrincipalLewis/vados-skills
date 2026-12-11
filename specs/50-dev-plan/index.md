---
title: "Dev Plan"
status: draft
created: 2026-12-11
---

# 50-dev-plan

The map recheck run: eight task PRs into `feature/map-recheck`. The server's reader listener, the ids script, the reader's task template and the agent definitions come first and can run in parallel. The task script, the session's procedure and the two lines in `SKILL.md` follow, in that order; the marketplace entry comes last on its own, so reverting it is the rollback. `graph.html` does not change.

| File | What |
|---|---|
| [map-recheck-tasks.md](map-recheck-tasks.md) | Recheck of a new map: tasks with files, dependencies, parallel groups, estimates, CI done criteria, risks, design gaps, questions and answers |
