---
title: "Architecture Spec: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# Architecture Spec: map recheck

The map recheck run, revised 2026-12-13: on yes, the session builds the reader's task with a script, lists the map folder, and starts one general-purpose Sonnet subagent with the task as its prompt. The reader uses only the desktop Browser pane, in a tab of its own on a second port: it looks at each step's first view and each flow's full map in screenshots and asks through "Explain this" and "Ask / comment"; the server stamps its entries and refuses the rest. At the end the session checks the map folder for changes not its own or the server's. No agent files, no copy path; `graph.html` does not change.

## Documents

| File | What |
|---|---|
| [map-recheck-components.md](map-recheck-components.md) | Recheck of a new map: what goes, stays and is new; components, boundaries, data flows, answers to the phase 5 questions, facts with their status, requirements trace, spec proof edits, questions and answers |
| [map-recheck-data-models.md](map-recheck-data-models.md) | Recheck of a new map: the feedback entry's stamp, the ids file, the folder list, the report, the reader's address, counts, task, server output |
| [map-recheck-api-contracts.md](map-recheck-api-contracts.md) | Recheck of a new map: HTTP on the two listeners, the scripts' command lines, the folder check, the Agent call |
| [map-recheck-reader-task-draft.md](map-recheck-reader-task-draft.md) | Recheck of a new map: the reader's task as phase 6 ships it, with its placeholders; the probe walk runs it |
