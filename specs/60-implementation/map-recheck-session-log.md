---
title: "Session Log"
status: active
created: 2026-12-11
---

# Session Log

Chronological log of development sessions. Read this first when resuming work.

## Session: 2026-12-11T17:25Z

Phase 6 of the map recheck run, started 15:33Z. Eight tasks in six PRs into `feature/map-recheck` (head `c815516`); the `test` workflow passed on each.

### Completed
- T-005: reader definitions and README lines (#51) — page reader with 9 exact Browser pane tool names, copy reader with `Read`; both `model: sonnet`, `background: true`, `omitClaudeMd: true`
- T-001: server reader listener (#52) — second listener on port 0, picked by socket, own `recheck-` token; `sender: "recheck"` stamp; W21 refusals; 60-entry backstop (W34); ids append; end mark `.recheck-ended`
- T-002: ids script (#52) — rebuilds `recheck-ids.txt` from the stamps, in `createdAt` order, by temp file and rename
- T-003: reader's task template (#53) — blocks `recheck-page` and `recheck-copy`, frozen wordings word for word
- T-004: task script (#53) — prints the filled block; `cap(e)`, `counts(model)`; refuses the user's address (W29) and a copy inside the map folder (W30)
- T-006: session's procedure on yes (#54) — `references/recheck.md`: path and reader pick, start, handling, end, stop, server gone, copy path, report and summary forms
- T-007: the ask in `SKILL.md` (#55) — step 3 item 4, 2 lines, 595 bytes; skill-wide allowlist checks
- T-008: manifest (#56) — `agents` lists the two reader files; last PR, its revert is the rollback

### Decisions Made
- End signal: the `.recheck-ended` mark, taken within 200 ms; a mark present at start removed, not obeyed (#52) — the plan left the pick to phase 6; a stale mark ended the new reader
- W27 stays one line per refused press (#52) — the wording and the `Refused presses` count need each press; each refusal is one reader click
- Task script first, ids script just before the Agent call; a later request keys on `recheck-report.md`; W39 for a failed start (#54) — a failed start leaves nothing that blocks a retry
- The copy in a fresh `mktemp -d` folder, deleted with it at every end (#54) — no predictable name in a shared temp folder
- The title quoted, format characters removed, marked as data; the copy check by `realpathSync.native` (#53) — review majors
- Skill-wide checks as fixed allowlists (#55) — a public test cannot list the types it forbids (dev plan, gap 5)
- ADR-006 to ADR-010 stand; ADR-007 to ADR-010 updated in place by the review fixes

### Research
- None: `specs/10-research/` unchanged since phase 5; ADR-006 to ADR-010 were pre-approved in each PR

### Next Up
- No task left: T-001 to T-008 merged, the dependency graph done
- Phase 7 (qa): TC-101 first, then the phase 7 runs on the merged feature branch; writes `specs/70-qa/map-recheck-test-plan.md` and `map-recheck-test-results.md`

### Open Issues
- TC-101: exact tool names in `tools`, the pane's tools with no tool search, the `file://` and browser-internal probe, (e) whether the tab list shows a token, step 6 a press in the user's tab, section E's instruction files (`omitClaudeMd`); on a fail the page reader does not ship
- TC-102: whether the reader's presses show on the user's open page
- The read-only copy holds the map on one line (7,605 characters on the cart example); whether the copy reader's `Read` takes it whole is not yet seen
- TC-120's four observations, by the owner, before the item PR merges into `main`
- A title made only of format characters prints `""`
- Issues #43-#50 still open, though each PR that names them merged into `feature/map-recheck`
