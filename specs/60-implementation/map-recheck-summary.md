---
title: "Implementation Summary: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (rerun: T-009 to T-013; phase 6 review fixes)
---

# Implementation Summary

## Completed Tasks

### Rerun 2026-12-13: the visual, browser-only recheck (T-009 to T-013)

Sources: task PRs #66-#70 (Summary), their reviews and the session's rulings, the dev plan's part "Requirement change 2026-12-12: tasks T-009 to T-013" (its "What goes"), ADR-010 to ADR-015, `git log 9811113..HEAD`. All five tasks merged into `feature/map-recheck` (head `600d3a5`), one PR each, 2026-12-13 04:55Z-06:32Z. Each PR was reviewed once by two subagents on Sonnet (architecture, security), fixed, passed the `test` workflow and merged.

| Task | Status | Notes |
|------|--------|-------|
| T-009: the reader's task, one block, and its new values | Done, #66 | `recheck-page` is the draft's block byte for byte, with its nine changes after the probe; the script fills 11 values, `{flowAddresses}` one quoted line a flow and `{views}` (V 12 on the cart); `--copy`, the state address and W30 go; `cap()` unchanged |
| T-010: the folder check script | Done, #67 | `live/recheck-folder.mjs`: `before` writes the folder list to a fixed path in the OS temp folder and prints `List: <path>`; `after` finds it, prints one `OTHER` line per other change, then W48's line; an added log line must be the server's exact JSON form with an id new to the log |
| T-011: the session's procedure for one general-purpose reader on the live page | Done, #68 | `references/recheck.md` holds one path: check, start, while it reads, the end, the page did not open, stopped, server gone, the report and summary forms (T8 at most 27 lines); the copy path, the agent pick, W3, W17, W37 and W38 go |
| T-012: remove the agent files and what they brought | Done, #69 | Both agent files and `recheck-agents.test.mjs` deleted; the manifest's `agents` key goes, so the manifest equals `main`'s again; the W33 line goes |
| T-013: the new ask in `SKILL.md` and the README | Done, #70 | Step 3 item 4 is T0: 2 lines, 578 bytes; the "Needs" cell names the Browser pane; the README's reach line and recheck-files line; the last PR: its revert is the rollback |

### First run 2026-12-11 (T-001 to T-008), against the old requirements

The rerun above supersedes this part where they differ.

Sources: task PRs #51-#56 (Summary, Panel summary), the dev plan as merged in phase 5 (`c8cdb49`), ADR-006 to ADR-010, `git log origin/main..HEAD`. All eight tasks merged into `feature/map-recheck` (head `c815516`), 2026-12-11 15:50Z-17:22Z; the `test` workflow passed on each PR.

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

**Rerun 2026-12-13: the visual, browser-only recheck (T-009 to T-013)**

"Planned" is the dev plan and ADRs as phase 6 started (`ae527c0`); the task PRs then updated them, and the spec proof, API contracts, data models, components and test strategy, in place to match.

### Deviation: flow titles quoted and cleaned
**Task:** T-009 (#66)
**Planned:** each flow line `- {flow title}: {pageAddress}#flow={flow id}`, the flow title cleaned and cut as the title but not quoted; the title's cleaning turns line breaks into spaces and removes format characters (`\p{Cf}`).
**Actual:** each flow title cleaned, cut and JSON-quoted as the title: `- "{flow title}": …`. The title and flow titles also turn a tab into a space and lose control characters (`\p{Cc}`); a test puts an address in a flow title and finds it only inside its quotes.
**Reason:** security review major: flow titles sat unquoted in the list of addresses the reader may open, and control characters passed.

### Deviation: the ids rule compares all stamps in the log
**Task:** T-010 (#67), with spec lines in T-011 (#68)
**Planned:** the ids in `recheck-ids.txt` equal the stamped ids among the added log lines; `recheck-ids.mjs` "writes the empty" ids file before the Agent call.
**Actual:** the ids equal, as a set, every stamped id in the log, the listed lines' and the added ones', with no id twice and `\n` after each; a test with a stamp already in the listed log. ADR-010, ADR-015, the API contracts, data models (FolderList, IdsFile), components and test strategy now say `recheck-ids.mjs` rebuilds the file from every stamp in the log, empty on a new map.
**Reason:** architecture review major, confirming the author's note: the script rebuilds from every stamp, so a log that already held stamps gave a false `OTHER changed recheck-ids.txt`.

### Deviation: links at accepted names
**Task:** T-010 (#67)
**Planned:** `recheck-ids.txt`, `recheck-report.md`, `.watching` and each own path accepted, with no rule on the kind of entry there.
**Actual:** each passes only when absent or a regular file, and so does each file under an own path that is a folder; a link or another kind of entry there is an `OTHER` line; CI cases for `recheck-report.md`, `.watching` and an own path made a link.
**Reason:** security review major: a symlink at an accepted name passed as clear, and the session then writes through it.

### Deviation: the FEEDBACK field match
**Task:** T-010 (#67)
**Planned:** with `--server-output`, each added log line's id appears in a `FEEDBACK <id>` line; an unreadable output file exits 2.
**Actual:** each added line matches its `FEEDBACK <id> {type} {targetType}={targetId}[ option={optionId}]` line: the same id, type, target, and option when present. The output file is read with no link following, at most 4 MiB; a missing, linked, not regular or larger file exits 2. The stamp is not checked (Open items).
**Reason:** security review major: a reader could rewrite its own stored line (type, target, text, the stamp) and keep its id; minor: the output read had no size cap and followed links. `server.mjs` stays unchanged by the plan, so the `FEEDBACK` line gains no sender.

### Deviation: capped shown names
**Task:** T-010 (#67)
**Planned:** one `OTHER {added|changed|removed} {path}` line per change; W48 names the first.
**Actual:** a shown path has its control, format and line or paragraph separator characters escaped (U+2028, U+2029 included) and is cut to 80 characters.
**Reason:** security review minor: U+2028 and U+2029 passed, and a shown name had no length cap.

### Deviation: the background call and its fallback line
**Task:** T-011 (#68)
**Planned:** the Agent call runs in the background, "the default for subagents" (ADR-011, API contracts).
**Actual:** the session passes `run_in_background: true` when the Agent tool takes it. When the call returns only with the reader's last message, it says no W2 and goes to the end: no entry was answered while the reader read. ADR-011 and the API contracts give the measure and say phase 7 checks it again (FR-002 AC 6); CI pins both lines. A first review fix named no option, on the reading that the host's Agent tool refuses unknown keys; the ruling replaced it.
**Reason:** architecture review blocker: "the default for subagents" names no setting, and a call that blocks answers every entry late. Measured: in the desktop app's top-level session both phase 5 probe calls with the option returned at once; the pilot's block was a nested answering session.

### Deviation: the cut of every piece of reader text
**Task:** T-011 (#68)
**Planned:** every `127.0.0.1` address and `token=` value cut from the Agent call error and the saved report, as in the first run.
**Actual:** the reader's last message, its entries and the completion notice are reader text. Before any use of it (the report, the summary, a revision note, an answer, a text fix, W41's line) every `http://127.0.0.1:…` address, `token=` value, `127.0.0.1:{port}` address with no scheme and bare `recheck-` token (`recheck-` and the 32 characters after it) becomes `<address>`; said once in the data paragraph.
**Reason:** security review major: entry text reached the B lines, the summary's Asked lines and the session's answers and revision notes uncut.

### Deviation: the tab close by port
**Task:** T-011 (#68)
**Planned:** close any tab on the reader's port.
**Actual:** close only the tabs whose address has the reader's port, never the review tab or any other: at the end, when the page did not open, on a stop and when the server is gone; a test row.
**Reason:** security review major: the step must not touch the user's review tab or any other tab in the pane.

### Deviation: a failed start ends the address
**Task:** T-011 (#68)
**Planned:** a failed start (a script exits 2 or 1, or the Agent call fails), with no reader run: no report, no `after`, the list deleted, W39. W39's `{error}` is `recheck-task.mjs`'s line or the Agent call error.
**Actual:** when the Agent call failed, the session first ends the reader's address, since a failed call may still have started a reader; a later request then restarts the server. W39's `{error}` is the failed script's line: `recheck-task.mjs`, `recheck-ids.mjs` or `recheck-folder.mjs before`.
**Reason:** security review question: a failed Agent call that already started a reader. Architecture review major: the spec proof's W39 and error rows named only the task script.

### Deviation: the report kept on a late jump to section 7
**Task:** T-011 (#68)
**Planned:** stopped (F6) and server gone (F7) as in the first run; F7 saves the report in the stopped form.
**Actual:** on `not taken` at the end or the stop, the session checks whether the server's task still runs and goes to section 7 when it does not. There the report is saved in full (section 8) when the reader's last message has arrived, else in the stopped form. Section 7 also says a user entry stored after a server restart may show as `OTHER changed feedback.ndjson`; when unsure whether the reader's address has ended, the session restarts the server.
**Reason:** security review minor: `not taken` alone did not tell a gone server, and the new jump from the end can come after the report arrived, which the stopped form would drop. Architecture review: a restart mid-run (major), "when unsure, restart" (minor).

### Deviation: spec rows matched to the session file
**Task:** T-011 (#68)
**Planned:** the spec proof's "Removed 2026-12-12" row and TC-019: `SKILL.md`, the session file and the task file name no agent type; on an ended address, the new address goes to the user "before the ask".
**Actual:** `SKILL.md` and the task file name no agent type, and the session file names only `general-purpose`; the new address goes to the user before the reader starts (plan, components F2 and F5, test strategy).
**Reason:** architecture review major and minor: the session file's Agent call must name `general-purpose`, and a later request has no ask.

### Deviation: the README check covers any agents folder wording
**Task:** T-012 (#69)
**Planned:** the README names no agent file and no copy into an agents folder.
**Actual:** the check fails on any `agents/`, `/agents` or "agents folder" in the README.
**Reason:** architecture review minor: the first check was narrower than the done line.

### Deviation: the README reach line rewritten and the recheck-files line widened
**Task:** T-013 (#70), from a T-012 (#69) ruling
**Planned:** one README line: `the map folder's recheck files may quote your own instruction files and memory; keep them out of commits`. The reach line came from T-012's ruling, not the plan: the reader has the session's tools and nothing limits them but the page's own limits and the folder check after.
**Actual:** two `Map recheck: ` lines, each pinned word for word. The reach line: the reader holds all of the session's tools and is told to use only the Browser pane, and nothing blocks the rest; it can read the review token and post as the user; the check after the run reports changes in the map folder only, undoes nothing and sees nothing elsewhere. The recheck-files line names `recheck-report.md` and `feedback.ndjson`, adds review addresses, and says "commits and shares". ADR-011 quotes both; components, the dev plan rows and TC-013 name both.
**Reason:** T-012's security review: the removed W33 line was the only statement to the user of the reader's reach. T-013's security review blocker: the first reach wording was wrong: the check only reports, the page's limits bind only the reader's port, and it said nothing of the token. The recheck files may quote review addresses too.

### Deviation: README-only disclosure (W1 kept)
**Task:** T-013 (#70)
**Planned:** item 4 is T0, W1 word for word; ADR-011's Risks name the reader's reach, with no word to the user.
**Actual:** W1 unchanged; the reach is stated in the README only (the reach line), and ADR-011 records README-only disclosure as accepted.
**Reason:** security review major asked for a pointer in W1; not taken: W1 is the owner's words, decided.

### Deviation: the earlier-installs line dropped
**Task:** T-013 (#70), from a T-012 (#69) ruling
**Planned:** not in the plan. A T-012 ruling first gave T-013 a README line telling earlier installs to delete the two copied agent files from the user's agents folder.
**Actual:** no such line; the session that started the run dropped it.
**Reason:** the agent files never reached `main` (no `agents/` in its tree or history), so no install copied them.

### Deviation: review items not taken
**Task:** T-009 to T-013
**Planned:** not in the plan; asked by the task reviews.
**Actual:** not taken, by the session's rulings:
- T-009: a CI diff of the block against the draft: the reviewer diffed them equal, and the text tests pin each change word for word. Task rules 2 and 5 against the user's token: rule 2 already bars direct requests and a shell, and the owner accepted a bar by instruction (ADR-011). `recheck.md`'s `--copy` line broken between T-009 and T-011: the plan accepts it.
- T-010: a server change to check the stamp: `server.mjs` stays unchanged by the plan (ADR-015, Risks). Empty folders and file modes not listed, and one recheck at a time per folder: stated in ADR-015, not built. The `.watching` removal half covered: no change.
- T-011: no script change for a server restart mid-run, said in section 7 instead; the README reach line left to T-013.
- T-012: every manifest value pinned: brittle, the diff shows only the `agents` line gone, and the review checked the manifest equals `main`'s. The `FR-003 AC 5:` test title prefix kept: `recheck-ids.test.mjs` titles its tests the same way.
- T-013: a pointer in W1 (above). "loaded or deferred" in item 4: T0 is pinned word for word, the check fails closed, the case is rare. T0 pinned whole: its caps and parts are pinned. Nested-session reach: open (Open items).
**Reason:** as given on each line.

### Deviation: Phase 6 review fixes
**Task:** after T-013, on `phase/map-recheck/dev` (PR #71's review: two subagents on Sonnet, architecture and security, once)
**Planned:** a failed start runs no folder check after; reader text is the last message, the entries and the completion notice; `recheck-folder.mjs` accepts `recheck-report.md`; ADR-009 still describes the copy path.
**Actual:**
- After a failed Agent call, the session ends the reader's address, rebuilds the ids file, runs `after` and deletes the list; a clear or not-run check adds nothing, other changes add W49 after W39. A failed script still runs no `after`.
- The folder check's output (its `OTHER` lines and last line, which carry file names a reader may have chosen) is reader text: the same data rule and cut.
- A reader that ends with no report (an error, or a completion notice alone) goes to the end, the report in the stopped form, the summary with section 6's heads and look line.
- `recheck-report.md` is no longer accepted by `after`: the session saves it only after the check, and no recheck starts once it exists; a CI case for it added. `.watching` stays accepted.
- ADR-009 amended (one block, no copy path) and its index row; ADR-012 records the probes' first browser calls; ADR-015's Risks add `model.json` checked by `revision` only; components' "Not changed here" marked done; the dev plan's pre-merge check marked removed; the manifest test's `READERS` renamed `REMOVED_READERS`.
- Not taken: `not run` keeping W23 (a reader within its 506-call limit cannot fill the 4 MiB output by presses; a shell flood is in ADR-011's "What nothing catches"); ADR-006's provisional status and a server restart with the Monitor (outside the rerun; the start step re-arms its own watch).
**Reason:** security review: a failed call may start a reader that nothing checked; file names in the check's output reached the report uncut; an error end had no named path; the report name could pass as clear. Architecture review: ADR-009 still described the removed copy design; stale lines in components, the dev plan and the manifest test.

**First run 2026-12-11 (T-001 to T-008), against the old requirements**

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

### Rerun 2026-12-13: the visual, browser-only recheck (T-009 to T-013)

Paths under `skills/design-flow-walkthrough/` and `tests/design-flow-walkthrough/`.

| File | Change | Task |
|------|--------|------|
| `references/recheck-task.md` | Modified (one block, `recheck-page`) | T-009 |
| `live/recheck-task.mjs` | Modified (`{flowAddresses}`, `{views}`; `--copy` and the state address gone) | T-009 |
| `recheck-task-text.test.mjs`, `recheck-task-script.test.mjs` | Modified | T-009 |
| `live/recheck-folder.mjs`, `recheck-folder.test.mjs` | Created | T-010 |
| `references/recheck.md` | Modified (one path, one general-purpose reader) | T-011 |
| `recheck-session.test.mjs` | Modified | T-011 |
| `agents/recheck-reader.md`, `agents/recheck-copy-reader.md`, `recheck-agents.test.mjs` | Deleted | T-012 |
| `.claude-plugin/marketplace.json` (repo root) | Modified (`agents` key gone) | T-012 |
| `recheck-manifest.test.mjs` | Modified | T-012 |
| `README.md` (repo root) | Modified (W33 line gone; the "Needs" cell, the reach line, the recheck-files line) | T-012, T-013 |
| `SKILL.md` | Modified (step 3, item 4) | T-013 |
| `recheck-skill.test.mjs` | Modified | T-009 to T-013 |

Specs updated by the task PRs: spec proof (T-009, T-011), API contracts (T-010, T-011), components (T-011, T-013), data models (T-009 to T-011), reader task draft (T-009), ADR-009 (phase 6 review fixes), ADR-010 (T-011), ADR-011 (T-011, T-013), ADR-015 (T-010), dev plan (T-009 to T-011, T-013), test strategy (T-009, T-011, T-013). Unchanged, as planned: `graph.html`, `server.mjs`, `recheck-ids.mjs`, `feedback.mjs`, `publish.mjs`, `model.mjs`, `snapshot.mjs`, `page.mjs`, `.github/workflows/test.yml`, `recheck-server.test.mjs`, `recheck-ids.test.mjs`, `scripts.test.mjs`; no `package.json`.

### First run 2026-12-11 (T-001 to T-008), against the old requirements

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

### Rerun 2026-12-13: the visual, browser-only recheck (T-009 to T-013)

For phase 7:
- TC-128 and the gate: the task's changes 7-9 ran in no probe; TC-128 on a probe copy is their first run, before the gate (steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5). A shortfall is fixed in the task text and TC-128 runs again on a probe copy, never a gate copy; the gate is one run on each gate copy, no rerun to pass (FR-020). The plants and the gate are phase 7's.
- The `run_in_background` check (FR-002 AC 6): whether the Agent tool in the session that runs the recheck takes the option and returns at once. Both phase 5 probe calls did, in the desktop app's top-level session; a T-011 review-fix commit read the host's tool as refusing unknown keys. A call that blocks answers no entry while the reader reads.
- Nested-session reach: open from T-013's security review.
- The reader's deferred tools: the task never names `ToolSearch`. In both phase 5 probes the reader's first browser call went straight to a Browser pane tool, with no `ToolSearch` (ADR-012, Risks); phase 7 checks the tools still come loaded.

Also open:
- One recheck at a time per folder: a second `before` on the same folder replaces the list (ADR-015, Risks).
- A session that dies between `before` and the list's deletion leaves the list file in the OS temp folder; nothing removes it, and the next `before` on that folder replaces it.
- The stamp is not cross-checked: the `FEEDBACK` line has no sender, so a reader that rewrites its own stored line to drop the stamp is caught only by phase 7's record, never by the shipped skill. Empty folders and file modes are not listed either (ADR-015, Risks).
- A server restart mid-run: a user entry stored after it is not in the old output file, so the folder check may show it as `OTHER changed feedback.ndjson`; the report says so (section 7); no script change.
- Issues #61-#65 are still open, though each PR that closes them merged into `feature/map-recheck`.

### First run 2026-12-11 (T-001 to T-008), against the old requirements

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

## Questions and answers (first run 2026-12-11, T-001 to T-008)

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
