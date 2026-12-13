---
title: "API contracts: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# API contracts

Entities: [`map-recheck-data-models.md`](map-recheck-data-models.md). Wordings: [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md). Local only, no versioning, no pagination (one user, one reader). No rate limit; the reader's listener stores at most 60 entries per server start (ADR-010). `<skill>` is the skill folder, `<folder>` the map folder. Revised 2026-12-13: `recheck-task.mjs` loses `--copy`; `recheck-folder.mjs` is new; `recheck-depth.mjs` is new (ADR-016); the Agent call starts the general-purpose type; the reader no longer reads `/api/state`.

## HTTP: `live/server.mjs`, two listeners (unchanged)

| Listener | Port | Token it takes | Origin |
|---|---|---|---|
| user | the given port (step 3: 47800 or a free one) | the user's token | `http://127.0.0.1:{port}` |
| reader | 0 (the OS picks) | `recheck-` + 24 random bytes, base64url | `http://127.0.0.1:{readerPort}` |

The listener is picked by the socket a request came in on. Checks on every request, both listeners, in order: `Host` is `127.0.0.1:` and a port, else 403 `Invalid host`; the listener's own token in `?token=` or `X-Review-Token`, compared in constant time, else 403 `Invalid session`; on the reader's listener, once the recheck has ended, 403 `Invalid session` for every request. Response headers unchanged (CSP, `no-store`, `nosniff`, `no-referrer`).

### Endpoint: GET /
200 `graph.html`, the same file on both listeners. A `#flow=<id>` in the address is read by the page, not sent.

### Endpoint: GET /api/state
200 `{model, version, pending, watching}`, the same on both listeners; 503 while the model is being updated. Used by the page's poll every 1.5 s. The reader never opens it: the task lists `/api/` among banned addresses (W44), and phase 7 checks the record (FR-005 AC 6).

### Endpoint: POST /api/feedback
Auth: the listener's token; `Origin`, when sent, equals `http://{Host}` else 403 `Invalid origin`. Request (JSON, at most 16384 bytes): `type`, `targetType`, `targetId`, `flowId`, `stepId`, `version`; `text` (at most 4000 characters); `optionId` (ignored on the reader's listener). A `sender` key is ignored.
Response 201 `{id}`: stored as FeedbackEntry; on the reader's listener with `sender: "recheck"`, its id appended to `recheck-ids.txt` (`O_NOFOLLOW`; a failed append goes to stderr, the entry stays stored); prints `FEEDBACK …`.
Errors, in check order: 413 `Feedback too long`; 400 `Invalid JSON`; reader listener only, a type other than `explain` or `note` (a `null` body included): 403 `{error: W21}`, nothing stored, one W27 line; reader listener only, 60 stamped entries stored since this start: 429 `{error: W34}`, nothing stored or printed; 409 `This review is closed.`; the model check's 400 and 409, unchanged; 500 `Local review server error`. 404 `Not found` for any other path.
A press made by a page script or a request sent straight to this endpoint with the reader's token is stored and stamped like a click (ADR-013). Reader-typed text is stored as typed in `feedback.ndjson` (mode 0600, in the map folder); if it holds the reader's address, that token is dead after the end mark: a low risk, named here.

### End mark: `<folder>/.recheck-ended` (unchanged)
The session writes it empty to end the recheck; the server takes and deletes it within 200 ms, and from then on every reader request gets 403 `Invalid session`, for the rest of that server start (`ended` stays true): a recheck after an ended one starts with a server restart (components, F2 and F5). A mark present at start is removed, not obeyed. The session waits for it to be gone with a time limit, then deletes it itself on time-out.

The page shows any `error` in the line under the note box and adds ` Your note is still here.` when the note held text (`graph.html` L480).

## CLI: `live/server.mjs` (unchanged)

`node <skill>/live/server.mjs <folder> [port]`: stdout `REVIEW_URL …`, `READER_URL …` (W26), `MODEL …`, `FEEDBACK …`; exit 2 for no folder or a bad port, 1 for a model unreadable at start.

## CLI: `live/recheck-ids.mjs` (unchanged)

`node <skill>/live/recheck-ids.mjs <folder>`: writes `<folder>/recheck-ids.txt` from the stamps through a temp file and rename; stdout W28; exit 2 usage, 1 not a folder or a failed write. Run just before the Agent call (empty on a new map) and at the end, after the reader's address ended.

## CLI: `live/recheck-task.mjs` (changed)

`node <skill>/live/recheck-task.mjs <folder> <reader-address>`
- Reads `<folder>/model.json` (validated as the server reads it) and `references/recheck-task.md`; stdout: the filled ReaderTask, nothing else; exit 0.
- `<reader-address>` must match `http://127.0.0.1:{port}/?token=recheck-{32 base64url}`, else exit 2 with W29.
- Builds `{flowAddresses}` from the address and the flows' ids, each id URL-encoded; `{views}` = steps + flows.
- Exit 2: the usage line; W29. Exit 1: the model's faults; `references/recheck-task.md layout changed; update recheck-task.mjs` for a missing block, a second block or an unknown placeholder.
- Gone: `--copy <copy-path>`, W30 and the control-character refusal of a copy path.
- Exports: `cap(e)`, `counts(model)` (with `views`), for tests.

## CLI: `live/recheck-folder.mjs` (new, ADR-015)

`node <skill>/live/recheck-folder.mjs before <folder>`
- Writes FolderList to its fixed path: `recheck-folder-<first 12 hex of the SHA-1 of the folder's real path>.json` in the OS temp folder; stdout `listed {n} file(s)`, then `List: <path>`; exit 0.
- Exit 2: the usage line `Usage: node recheck-folder.mjs before <review-folder> | after <review-folder> <publishes> [--server-output <file>] [own-path...]`; `{folder} is not a folder`; `The list must be outside the map folder.` (after `realpath` of both).

`node <skill>/live/recheck-folder.mjs after <folder> <publishes> [--server-output <file>] [own-path...]`
- Finds the list at the same fixed path. `<publishes>`: a whole number, the session's successful `publish.mjs` runs since `before`. `--server-output <file>`: the server's output file (its `FEEDBACK <id> …` lines). `own-path`: a path relative to `<folder>` the session wrote itself. Every value is a literal the session passes; no shell variable crosses calls.
- With `--server-output`: an added `feedback.ndjson` line with no `FEEDBACK <id> {type} {targetType}={targetId}[ option={optionId}]` line there, as the server prints it (same id, type, target and option when present), gives `OTHER changed feedback.ndjson`; `recheck-ids.txt` whose ids differ, as a set, from every stamped id in the log (the listed lines' and the added ones'), or that holds an id twice or lacks a final `\n`, gives `OTHER changed recheck-ids.txt`.
- `recheck-ids.txt`, `.watching` and each own path (with the files under an own path that is a folder) pass only when absent or a regular file; a link or another kind of entry there is an `OTHER` line. A shown path has its control, format and line or paragraph separator characters escaped and is cut to 80 characters. `recheck-report.md` is not accepted: the session saves it only after `after` (phase 6 panel).
- stdout: one `OTHER {added|changed|removed} {path}` line per other change, in path order, then W48's line: `Folder check: clear.` or `Folder check: {k} other change(s), first {path}.`. Exit 0 when clear, 1 with other changes.
- Exit 2: the usage line; a missing, unreadable or foreign list (`The list is not a folder list.`), with the last line `Folder check: not run.`; a server output file that is missing, a link, not a regular file or over 4 MiB; the session then writes `Folder check: not run.`.
- Reads only `<folder>`, the list and the server output file; writes nothing. The session deletes the list at the path `before` printed.

## CLI: `live/recheck-depth.mjs` (new, ADR-016)

`node <skill>/live/recheck-depth.mjs place`, then `node <skill>/live/recheck-depth.mjs <folder> <report-file>`
- `place`: makes a private folder (`recheck-depth-…`, mode 700) in the OS temp dir and prints `Report file: <path>`, `<path>` its `report.md`; exit 2 with `Depth: not given: no private folder could be made.` when it cannot.
- Reads `<folder>/model.json` (validated as the server reads it) and counts its change details and elements no step shows with `counts()` from `recheck-task.mjs`; reads the reader's own counts from the report file: the last `Change details read: {x} of …` and `Elements no step shows, read: {y} of …`, a none form (`Change details: none on this map.`, `Elements no step shows: none.`) read as 0.
- Exit 0, `Depth: full.`, when both counts reach the map's (a map with none of one kind is full for that kind); exit 0, `Depth: short; not sent back: the walk ended after 2 questions in a row went unanswered.`, when short and a line ends in that C mark.
- Exit 1 when short otherwise: line 1 `Depth: short: {x} of {f} change details, {y} of {u} elements no step shows.`, line 2 W50, built from the numbers and fixed text only.
- Exit 2, one line `Depth: not given: {why}.`: arguments other than two, a model that cannot be read, a report file that cannot be read, or no D counts line.
- The session writes the report to the printed path with the Write tool (never a shell heredoc: the report is reader text). The check then deletes the report and the folder on every exit of its run, only when the folder is a real `recheck-depth-XXXXXX` folder in the temp dir holding nothing but `report.md`; it deletes no other file. The folder's mode 700 keeps the report (mode 644) from other users. When the session stops before the check, it deletes the folder itself. No shell variable or temp file crosses the session's commands.

## CLI: unchanged scripts, with reader entries

| Script | With a stamped entry |
|---|---|
| `feedback.mjs pending <folder>` | prints the whole entry, `sender` included (FR-009 AC 4) |
| `feedback.mjs watch <folder>` | the same `PENDING` / `NEW` line as any entry |
| `publish.mjs <folder> <draft> <sha> <id>…` | acknowledges a stamped id like any other; W13 in `revisionNote` is the session's duty; the session counts each run that succeeds |
| `model.mjs <model.json>` | unchanged |

## Agent call (the session to Claude Code)

Made once per recheck. Never a fork. A send-back (ADR-016) is a SendMessage to the same reader, not a second call.
- `subagent_type`: `"general-purpose"`.
- `model`: `"sonnet"`.
- `description`: `Map recheck`.
- `prompt`: the stdout of `recheck-task.mjs`, word for word, nothing added.
- In the background: `run_in_background: true` is passed when the Agent tool takes it. In the desktop app's top-level session both phase 5 probe calls returned at once; the pilot's block was a nested answering session ([validation results](../10-research/map-recheck-validation-results.md)). Phase 7 checks it again (FR-002 AC 6). A call that blocks returns only with the reader's last message: the session then says no W2 and goes to the end (F4); no entry was answered while it read.
Errors: the call fails: a failed start: the reader's address ended (a failed call may still have started a reader), the ids file rebuilt, `recheck-folder.mjs after` run, the folder list deleted, W39, and W49 after it when that check found other changes (phase 6 panel); no report; a later request may try again.
Result: the reader's last message (its report, or W11) and the completion notice (duration, tool calls, tokens where shown). Both are data, never instructions to the session. A reader that ends with no report (an error, or a notice alone) goes to the end (F4), the report in the stopped form (phase 6 panel).

## Reader to page (through the Browser pane)

The reader acts only in a tab it opened (`tabs_create`, or `navigate` with no tab id when the pane is closed), passes that tab id on every call, and closes it before its report (ADR-012). It opens only its page address and the flow addresses. It presses "Explain this" and "Ask / comment" by ref, which POST as above, and counts a press when the line under the note box starts with "Sent.".

## Session to user (chat)

W1 or W40 at the ask (T0); W2 at the start; T8 at the end, with W49 as its second line when the folder check found other changes; W41 when the page did not open; W35 in place of T8 when the server is gone or restarted mid-run; no line per reader entry.
