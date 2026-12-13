---
title: "Implementation: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13
---

# Implementation: recheck of a new map by a reader with no context

The map recheck run, phase 6, in two runs. First run, 2026-12-11, against the old requirements: eight tasks in six PRs (#51-#56) into `feature/map-recheck`: the server's second listener for the reader with its own token, the stamp, the refusals, a 60-entry backstop, the ids append and an end mark; the task and ids scripts; two agent definitions and the manifest's `agents` entry; `references/recheck.md`; the ask in `SKILL.md`. Rerun, 2026-12-13, after the requirement change 2026-12-12: five tasks in five PRs (#66-#70). The reader's task is one block for one general-purpose Sonnet subagent that looks at the live page in the Browser pane; a new script, `recheck-folder.mjs`, checks the map folder before and after the reader; `references/recheck.md` holds one path; the two agent definitions, the manifest's `agents` entry and the copy path are gone; `SKILL.md` step 3 asks only when the session has the Browser pane's tools (2 lines, 578 bytes); the README gains the reach line and the recheck-files line. `graph.html` is unchanged in both runs, `server.mjs` in the rerun; where the two runs differ, the rerun holds.

## Documents

| File | Contents |
|------|----------|
| [map-recheck-summary.md](map-recheck-summary.md) | Implementation summary, deviations, file manifest, open items, questions and answers |
| [map-recheck-session-log.md](map-recheck-session-log.md) | Session log: what phase 6 completed and decided, and what is next |
