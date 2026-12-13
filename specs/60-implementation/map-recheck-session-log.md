---
title: "Session Log"
status: active
created: 2026-12-11
---

# Session Log

Chronological log of development sessions. Read this first when resuming work.

## Session: 2026-12-13T06:40Z

Phase 6 rerun of the map recheck run (requirement change 2026-12-12), started 04:23Z. Five tasks in five PRs into `feature/map-recheck` (head `600d3a5`), merged 04:55Z-06:32Z; then `feature/map-recheck` merged into `phase/map-recheck/dev` (`d26137a`). Each PR was reviewed once by two subagents on Sonnet (architecture, security), fixed, passed the `test` workflow and merged.

### Completed
- T-009: the reader's task (#66) — one block, `recheck-page`, the draft's byte for byte; `{flowAddresses}` one quoted line a flow, `{views}`; `--copy`, the state address and W30 gone
- T-010: the folder check script (#67) — `recheck-folder.mjs before` and `after`; the list at a fixed path in the OS temp folder; one `OTHER` line per other change, then W48's line
- T-011: the session's procedure (#68) — `references/recheck.md`, one path for one general-purpose Sonnet reader on the live page; the copy path, the agent pick, W3, W17, W37 and W38 gone
- T-012: the agent files removed (#69) — both files, `recheck-agents.test.mjs`, the manifest's `agents` key and the W33 line gone; the manifest equals `main`'s
- T-013: the new ask (#70) — step 3 item 4 is T0 (2 lines, 578 bytes); the "Needs" cell; the README's reach line and recheck-files line; the last PR, its revert is the rollback

### Decisions Made
- Flow titles quoted, control characters removed (#66) — they sat unquoted in the list of addresses the reader may open
- The ids rule compares, as a set, every stamped id in the log (#67) — `recheck-ids.mjs` rebuilds the file from every stamp
- Accepted names and own paths pass only when absent or a regular file; an added log line matches its `FEEDBACK` line's id, type, target and option; shown paths escaped and cut at 80 characters (#67) — review majors and minors
- The stamp is not cross-checked and `server.mjs` stays unchanged (#67) — the plan keeps the server as it is; ADR-015, Risks names the gap
- `run_in_background: true` when the Agent tool takes it; a call that returns only with the reader's last message gets no W2 and goes to the end (#68) — "the default for subagents" named no setting; phase 7 checks it again
- Every piece of reader text cut of addresses and tokens before any use; tabs closed only on the reader's port; a failed Agent call ends the reader's address; on `not taken` a gone server goes to section 7, the report kept when it has arrived (#68) — review majors and minors
- The README's reach line in the ruling's words, and the recheck-files line widened to review addresses and shares (#69, #70) — the removed W33 line was the only statement of the reader's reach, and the first reach wording was wrong
- W1 unchanged: the reach is stated in the README only, recorded in ADR-011 (#70) — W1 is the owner's words
- No line for earlier installs (#70) — the agent files never reached `main`
- ADR-011 to ADR-015 stand; ADR-010, ADR-011 and ADR-015 updated in place by the review fixes

### Research
- None: `specs/10-research/` unchanged in this phase

### Next Up
- No task left: T-009 to T-013 merged, the dependency graph done
- Phase 7 resumes on PR #58 (`phase/map-recheck/qa`): the cases with no reader, the other reader cases on probe copies, TC-128 on a probe copy, then one gate run on each gate copy, scored blind

### Open Issues
- TC-128 is the first run of the task's changes 7-9; a shortfall is fixed in the task text and TC-128 runs again on a probe copy, never a gate copy
- FR-002 AC 6: whether the Agent tool takes `run_in_background` and returns at once
- Nested-session reach: open from T-013's security review
- ADR-015, Risks: the stamp not cross-checked; one recheck at a time per folder; empty folders and file modes not listed
- A server restart mid-run may show a user entry stored after it as `OTHER changed feedback.ndjson`
- Issues #61-#65 still open, though each PR that closes them merged into `feature/map-recheck`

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
