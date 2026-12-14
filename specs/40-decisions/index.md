---
title: "Decisions"
status: draft
created: 2026-12-10
---

# Decisions

| ADR | Decision | Status |
|-----|----------|--------|
| [001](001-change-detail-field.md) | The change detail is one object, `changeDetail`, on the box or arrow | accepted, provisional |
| [002](002-check-levels.md) | The model check has a read level and a strict level; read is the default | accepted |
| [003](003-pop-up-own-element.md) | The pop-up is an element of the page's own, not the browser's pop-over or dialog | accepted, provisional |
| [004](004-two-select-double-click.md) | A double-click is two selects of one element within 450 ms | accepted |
| [005](005-tests-in-a-workflow.md) | Tests with Node's own runner, run by a workflow on pull requests | accepted |
| [006](006-reader-second-port.md) | The map recheck reader's address is a second port with its own token | accepted, provisional |
| [007](007-reader-agent-definitions.md) | The readers' limits sit in two agent definitions in the skill folder | superseded by ADR-011 |
| [008](008-install-by-copy-reader.md) | An install without the reader definitions gets no recheck | superseded by ADR-011 |
| [009](009-reader-task-script.md) | A script fills the reader's task from a task-only reference file | accepted; amended 2026-12-13 after the requirement change: one block, no copy path |
| [010](010-stamp-refusals-ids.md) | The stamp is one field set by the server; refusals by type list; a fixed backstop, not the cap, in the server | accepted; amended 2026-12-14: no press limit, the 400 stays |
| [011](011-reader-general-purpose.md) | The reader is a general-purpose Sonnet subagent; its limits are its task's | accepted |
| [012](012-browser-pane-only.md) | Only the desktop Browser pane counts; the session checks its tool names before the ask | accepted |
| [013](013-real-click-not-taken.md) | No real-click check; `graph.html` stays unchanged | accepted |
| [014](014-numbers-from-the-probe.md) | The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound | accepted (probe walk 2026-12-13); amended after the phase 5 panel: a second probe; amended after probe 2: 15 min, 506 calls, 16 min; amended 2026-12-14: the cap no longer holds |
| [015](015-folder-check-script.md) | The folder check is a script the session runs before and after the reader | accepted |
| [016](016-send-back-once.md) | The session sends a short reader back once, by the reader's own D counts | accepted; amended 2026-12-14: the cost line after a send-back; amended 2026-12-14: no press limit |
| [017](017-readers-at-once.md) | On a big map the user picks per-flow readers one after another or all at once | accepted |
| [018](018-reread-every-claim.md) | Step 2's re-read checks every claim, split by element, counted by a script | accepted |
| [019](019-no-press-limit.md) | The reader has no press limit; the server's runaway stop names no number | accepted |

The requirement ids ADR-001 to ADR-005 cite (FR-001 and others) are listed in `../change-detail-on-flagged-boxes.md`, "Decisions"; ADR-006 to ADR-017 and ADR-019 cite the map recheck's, in [`../map-recheck.md`](../map-recheck.md), "Decisions". ADR-018 changes step 2's re-read and cites none.
