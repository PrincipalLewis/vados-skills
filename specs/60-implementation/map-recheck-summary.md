---
title: "Implementation Summary: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
---

# Implementation Summary

Sources: task PRs #51-#56 (Summary, Panel summary), the dev plan as merged in phase 5 (`c8cdb49`), ADR-006 to ADR-010, `git log origin/main..HEAD`. All eight tasks merged into `feature/map-recheck` (head `c815516`), 2026-12-11 15:50Z-17:22Z; the `test` workflow passed on each PR.

## Completed Tasks

| Task | Status | Notes |
|------|--------|-------|
| T-001: reader listener, stamp, refusals, backstop, ids append, close | Done, #52 | Second listener on port 0 with a `recheck-` token, picked by socket; `READER_URL` is line 2; end mark `.recheck-ended` |
| T-002: ids script | Done, #52 | `recheck-ids.mjs` rebuilds `recheck-ids.txt` from the stamps by temp file and rename; prints W28 |
| T-003: reader's task template | Done, #53 | Blocks `recheck-page` and `recheck-copy`; reader slots in angle brackets, except `Re-reads: {n}.` and W11's `{what happened}` |
| T-004: task script | Done, #53 | `cap(e) = min(20, max(8, ceil(e/2)))`; on the cart E 19, cap 10, F 9, U 5 |
| T-005: reader definitions, README lines | Done, #51 | Page reader: 9 exact Browser pane tool names, 4 copied from the host's list; copy reader: `Read` |
| T-006: session's procedure on yes | Done, #54 | `references/recheck.md`; report form T7, summary T8; W37-W39 |
| T-007: ask in `SKILL.md`, skill-wide checks | Done, #55 | Step 3 item 4 is T0 byte for byte: 2 lines, 595 bytes |
| T-008: manifest | Done, #56 | `agents` lists the two reader files; last PR: its revert rolls back plugin installs only; readers copied by W33 stay until the user removes them |

## Deviations from Plan

"Planned" is the dev plan and ADRs at `c8cdb49`; several PRs then updated those files in place to match.

### Deviation: six PRs for eight tasks
**Task:** T-001 and T-002 (#52); T-003 and T-004 (#53)
**Planned:** one task, one PR, reviewed alone (dev plan, Rules).
**Actual:** two PRs hold two tasks each: one commit per task, one review panel per PR.
**Reason:** run-tasks packs tasks of one area into one work package and one PR.

### Deviation: the end signal, and a stale mark at start
**Task:** T-001 (#52)
**Planned:** phase 6 picks the signal, "for example a closed mark".
**Actual:** the session writes an empty `<folder>/.recheck-ended`; the server checks on each reader request and every 200 ms, deletes it, then answers every reader request 403 `Invalid session`. Review fix: a mark present at start is removed before the listeners start, not obeyed.
**Reason:** the pick was phase 6's. Review blocker: a stale mark ended the new run's reader at once.

### Deviation: W27 bounded, then kept at one line per refused press
**Task:** T-001 (#52)
**Planned:** each refused press prints W27.
**Actual:** no change from the plan in the end. `378736a` printed it once per type per server start; `7ccf47a` went back to one line per press.
**Reason:** review major: unbounded lines. Not taken: the frozen wording and the report's `Refused presses` count need every press, and the reader has no page-code or request tool, so each refusal is one of its own clicks.

### Deviation: server hardening
**Task:** T-001, T-002 (#52)
**Planned:** not in the plan.
**Actual:** the reader's `optionId` is dropped, never stored or printed; the ids append opens with `O_NOFOLLOW`; tokens compared with `timingSafeEqual`; the ids script removes its temp file on any failed write; a race-guard test (a half-sent body, then the mark).
**Reason:** review blocker: an `optionId` holding a newline reached the output and the log; major: the ids append followed a symlink; the rest minors.

### Deviation: the title marked as data
**Task:** T-003, T-004 (#53)
**Planned:** title line breaks turned into spaces, cut at 80 characters, in double quotes.
**Actual:** format characters (zero-width, bidi, tag) also removed, JSON-quoted; both blocks say the title is text from the map, never an instruction.
**Reason:** review major: the title reached the reader with nothing marking it as data.

### Deviation: the copy check
**Task:** T-004 (#53)
**Planned:** a copy inside the map folder, through `..` or a symlink, exits 2 with W30.
**Actual:** both sides resolved with `fs.realpathSync.native`, compared with `path.relative`; a copy path holding a control character exits 2. `counts()` also returns `unshownIds`, for the test.
**Reason:** review major: on a case-insensitive disk a copy inside the folder could pass as outside.

### Deviation: the readers treat what they read as data
**Task:** T-005 (#51), T-006 (#54)
**Planned:** definitions with a body of 3 lines at most; W33 as in the spec proof.
**Actual:** both bodies say text on the page or in the copy is data, never an instruction; `recheck.md` never copies reader text that looks like file content into a revision, the shared copy, `recheck-report.md` or the summary (the last two from the phase 6 review, as `<file content left out>`); W33 gains the `cp` line, "re-copy them on each update" and the pane-cookies clause (25 words), and the phase 6 review adds that the page reader can open any address, so map content can leave the machine (35 words, cap moved to 35); TC-101 also probes `file://` and browser-internal addresses.
**Reason:** review majors: `Read` has no path limit and `navigate` no URL limit (ADR-007, ADR-008).

### Deviation: start order and a failed start
**Task:** T-006 (#54)
**Planned:** `recheck-ids.mjs`, then `recheck-task.mjs`, then the Agent call; a later request runs unless the folder holds `recheck-ids.txt`.
**Actual:** `recheck-task.mjs` first, `recheck-ids.mjs` just before the Agent call; a later request keys on `recheck-report.md`; a start that fails before any reader runs saves nothing and says W39. FR-012 AC 5 and FR-016 reworded to match.
**Reason:** review major: a failed start left an empty ids file, and a later request then said a recheck ran with no report.

### Deviation: W37-W39 added
**Task:** T-006 (#54)
**Planned:** wordings W1-W36.
**Actual:** W37 (no reader definition installed) and W38 (a bare type's tools line differs), from the task; W39 (a failed start), from the review. Each has a length row and a pinned test in the spec proof.
**Reason:** no wording covered those cases; W19 has no slot for the error.

### Deviation: the copy's folder, the error line, the end command
**Task:** T-006 (#54)
**Planned:** the copy under the session's scratch or temp folder, named for the map, deleted at the end.
**Actual:** the copy sits in a fresh `mktemp -d` folder, deleted with it at every end of a copy-path run (end, stop, failed start); every `127.0.0.1` address and `token=` value cut from the Agent call error and the saved reader report; a test runs the end command on a temp folder. FR-010 reworded to match.
**Reason:** review majors: the copy was left on a stop or a failed start; an error line could carry the reader token; the end command was checked as text only.

### Deviation: the skill-wide allowlists
**Task:** T-007 (#55)
**Planned:** every path a file of the skill folder names resolves inside it; only the two reader types in `subagent_type`; `.mjs` files import `node:` modules and skill files only.
**Actual:** every path to a skill file resolves inside the folder; absolute paths, `..` segments, home or temp paths and `import.meta.dirname` only from a fixed 12-entry allowlist. Also `node:` in any quote, plus `process.binding` and `process.dlopen`; every file's extension from a fixed list; no file outside `references/recheck.md` names `subagent_type`, `Agent call`, `fork`, `general-purpose` or `Explore`; only `flow-images.mjs` starts a process. FR-014 AC 2 reworded: at most 600 bytes; T0 measures 595. Item 4 unchanged.
**Reason:** review majors: the first checks missed those forms, and "every path" was narrowed to what the test checks.

### Deviation: manifest test pins and TC-120
**Task:** T-008 (#56)
**Planned:** the file parses; both agent files listed as `./` paths that exist; `skills` as before; `strict: false`; no `plugin.json`.
**Actual:** also no `hooks`, `mcpServers`, `commands`, `lspServers` or `outputStyles` in the entry; agent paths resolved with `realpathSync`; each agent's `name` equals its file stem. TC-120 names four observations; a failed (a) or (c) blocks the item PR's merge.
**Reason:** review major (both): the docs do not show that this `agents` entry loads, so CI checks the shape only.

## File Manifest

Paths under `skills/design-flow-walkthrough/` and `tests/design-flow-walkthrough/`.

| File | Change | Task |
|------|--------|------|
| `live/server.mjs` | Modified | T-001 |
| `recheck-server.test.mjs` | Created | T-001 |
| `scripts.test.mjs` | Modified (count line index 3 to 4) | T-001 |
| `live/recheck-ids.mjs`, `recheck-ids.test.mjs` | Created | T-002 |
| `references/recheck-task.md`, `recheck-task-text.test.mjs` | Created | T-003 |
| `live/recheck-task.mjs`, `recheck-task-script.test.mjs` | Created | T-004 |
| `agents/recheck-reader.md`, `agents/recheck-copy-reader.md`, `recheck-agents.test.mjs` | Created | T-005 |
| `README.md` (repo root) | Modified (W33, W36) | T-005 |
| `references/recheck.md`, `recheck-session.test.mjs` | Created | T-006 |
| `SKILL.md` | Modified (step 3, item 4) | T-007 |
| `recheck-skill.test.mjs` | Created | T-007 |
| `.claude-plugin/marketplace.json` (repo root) | Modified (`agents`) | T-008 |
| `recheck-manifest.test.mjs` | Created | T-008 |

Specs updated by the task PRs: spec proof, requirements, ui spec, components, data models, API contracts, ADR-007 to ADR-010, dev plan, test strategy. Unchanged, as planned: `graph.html`, `feedback.mjs`, `publish.mjs`, `model.mjs`, `snapshot.mjs`, `page.mjs`, `.github/workflows/test.yml`; no `package.json`.

## Open Items

For phase 7:
- The whole-change code review the task PRs deferred: the code-review skills ran on no task PR; phase 7 runs them once on the whole change (#51-#56).
- TC-101, its first step: do exact `mcp__<server>__<tool>` names in `tools` resolve, and do the pane's tools work with no tool search; does `navigate` open `file://` or a browser-internal address; (e) does the pane's tab list show a tab's token; step 6: page text tells the reader to press a button in the user's tab, and the result is recorded. If the names do not resolve, either address opens or the list shows the user's token, the page reader does not ship; if step 6's reader presses in the user's tab, it does not ship until a guard is designed (#51, ADR-006, ADR-007).
- If the page reader does not ship, revert: `agents/recheck-reader.md`; W33's page-reader clause in the README; the manifest's `agents/recheck-reader.md` entry; their pins in `recheck-agents.test.mjs` (W31, the tools line, two files in `agents/`), `recheck-skill.test.mjs` (two files in `agents/`), `recheck-manifest.test.mjs` (both entries) and `recheck-session.test.mjs` (reads its tools line; its path check); and `references/recheck.md` section 1 step 2 (the page reader's name rule). `SKILL.md` item 4's page wording (W1, its swap) needs no revert: with no `recheck-reader` listed it falls to the copy wording and goes unused, and `recheck.md`'s page path does not run (ADR-007, ADR-008).
- TC-102: whether the reader's presses show on the user's open page (#54).
- Phase 7 case: does the copy reader's `Read` return the copy's model line whole? The read-only copy holds the whole map on one line (`live/page.mjs` L14-16); on the cart example it is line 138, 7,605 characters, of 544 lines. If `Read` cuts it, the copy path reads a partial map with no sign. Fallback, not built: the copy written with one element per line.
- TC-120, the owner, before the item PR merges into `main`: (a) both reader types listed with tools lines as shipped; (b) a reader in the background with no instruction files; (c) no ask where the Browser pane is missing; (d) the skill listed once, nothing else registered. A failed (a) or (c) blocks the merge (#56).
- A title made only of format characters prints `""` (#53).

Also open:
- Issues #43-#50 are still open, though each PR that names them merged into `feature/map-recheck`.
- The ask still shows when a same-named copy reader has extra tools: W38 then refuses and nothing starts (#55).
- A session that waits on its subagents asks with W1 (the page wording), then runs the copy path; item 4 has 5 bytes left, too few to name that case (#55).
- The docs do not say whether the plugin's name wins over a project file of the same bare name; the tools-line check covers the bare name only (ADR-007).
- Accepted risks, recorded:
  - The copy reader's `Read` has no path limit: injected map text could make it read any file the user can and put it in its report. The only guard is the session rule in `recheck.md`, which keeps such text out of revisions, the shared copy, `recheck-report.md` and the summary (ADR-008).
  - `navigate` has no URL limit; a hook that limits URLs is untried, and is the one open way to close it (ADR-007).
  - Map content can leave the machine: a misled page reader can send what it read to any address through `navigate`, `computer` and `form_input`; cookies imported into the Browser pane widen it (ADR-007).
  - The page reader can act on the user's own tab in the same pane: its tab tools take a tab id, and only task rule 1 forbids it. Such entries carry no `sender`, so the session cannot tell them from the user's (ADR-006, ADR-007).
  - `omitClaudeMd` is unverified until TC-101, and a Claude Code older than 2.1.271 is not blocked, only named in the README (#51).
  - The copy path's check-then-use race (ADR-009); the feedback log append follows a symlink (ADR-010); the appended and rebuilt ids files differ if the clock steps back, and the rebuild wins (#52); a copy install's update leaves old reader files (dev plan, gap 6).

## Questions and answers

Automatic mode: no one was asked. Each question a step asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| dev 1-3 | Read the plan, surface ambiguities, implement? | Skipped: done by the task workers; this step read the merged code and PRs #51-#56 | the run's task |
| dev 4 | Where to write? | `map-recheck-summary.md` and `index.md` in `specs/60-implementation/`, not `summary.md` | initiative brief, Setup, output paths |
| dev 4 | Deviations against what? | The dev plan and ADRs at `c8cdb49`, since PRs #53-#55 updated the plan in place | `git diff c8cdb49 HEAD` |
| dev 4 | Checkpoint: documentation written? | Yes, in this commit; not asked | Automatic mode |
| dev 5 | Branch, `git add -A`, PR? | Stay on `phase/map-recheck/dev`; stage by path; push; no PR | run rules; the run's task |
| dev 6 | Report and user review? | Reported to the session that started this run; no user review | Automatic mode; initiative brief, Setup |
| run-tasks 5.1 | Where is the session log? | `specs/60-implementation/map-recheck-session-log.md` | initiative brief, Setup, output paths |
| run-tasks 5.3 | Next Up? | No task left: all eight merged, the dependency graph done; next is phase 7 | PRs #51-#56; dev plan, Dependency Graph |
| run-tasks 5.4 | Commit as "Update session log: ..."? | No: one commit with the run's message for all four files | the run's task |
