---
title: "Implementation: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# Implementation: recheck of a new map by a reader with no context

The map recheck run, phase 6: eight tasks in six PRs (#51-#56) into `feature/map-recheck`. The server gains a second listener for the reader with its own token, the stamp, the refusals, a 60-entry backstop, the ids append and an end mark; two scripts print the reader's task and rebuild the ids file; two agent definitions set the readers' tools; `references/recheck.md` holds the session's procedure after a yes; `SKILL.md` step 3 gains the ask (2 lines, 595 bytes); the plugin's manifest lists the two agent files. `graph.html` is unchanged.

## Documents

| File | Contents |
|------|----------|
| [map-recheck-summary.md](map-recheck-summary.md) | Implementation summary, deviations, file manifest, open items, questions and answers |
| [map-recheck-session-log.md](map-recheck-session-log.md) | Session log: what phase 6 completed and decided, and what is next |
