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
| [007](007-reader-agent-definitions.md) | The readers' limits sit in two agent definitions in the skill folder | accepted, provisional |
| [008](008-install-by-copy-reader.md) | An install without the reader definitions gets no recheck | accepted, provisional |
| [009](009-reader-task-script.md) | A script fills the reader's task from a task-only reference file | accepted |
| [010](010-stamp-refusals-ids.md) | The stamp is one field set by the server; refusals by type list; a fixed backstop, not the cap, in the server | accepted |

The requirement ids ADR-001 to ADR-005 cite (FR-001 and others) are listed in `../change-detail-on-flagged-boxes.md`, "Decisions"; ADR-006 to ADR-010 cite the map recheck's, in `../20-product/map-recheck-requirements.md`.
