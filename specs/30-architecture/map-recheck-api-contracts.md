---
title: "API contracts: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# API contracts

Entities: [`map-recheck-data-models.md`](map-recheck-data-models.md). Wordings: [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md). Local only, no versioning, no pagination (one user, one reader). No rate limit; the reader's listener stores at most 60 entries per server start (ADR-010). `<skill>` is the skill folder, `<folder>` the map folder.

## HTTP: `live/server.mjs`, two listeners

| Listener | Port | Token it takes | Origin |
|---|---|---|---|
| user | the given port (step 3: 47800 or a free one) | the user's token | `http://127.0.0.1:{port}` |
| reader | 0 (the OS picks) | `recheck-` + 24 random bytes, base64url | `http://127.0.0.1:{readerPort}` |

The listener is picked by the socket a request came in on, not by its `Host` header. Checks on every request, both listeners, in this order: `Host` is `127.0.0.1:` and a port (today's test, `server.mjs` L68), else 403 `Invalid host`; the listener's own token in `?token=` or `X-Review-Token`, compared in constant time (a length mismatch is a refusal), else 403 `Invalid session` (the other listener's token is refused too); on the reader's listener, once the recheck has ended, 403 `Invalid session` for every request, nothing stored (ADR-010, the end mark below). Response headers unchanged (CSP, `no-store`, `nosniff`, `no-referrer`).

### Endpoint: GET /
Component: server. Auth: the listener's token.
Response: 200 `graph.html`, the same file on both listeners.

### Endpoint: GET /api/state
Component: server. Auth: the listener's token.
Response 200: `{model, version, pending: [{id, type, targetType, targetId, optionId}], watching}`, the same on both listeners; `pending` lists user and reader entries alike and carries no `sender`.
Errors: 503 `{error: 'Model is being updated; showing the last loaded version.', faults}` as today.
Used by: the page's poll every 1.5 s; the page reader's pass 1 (one read of the whole text, FR-005).

### Endpoint: POST /api/feedback
Component: server. Auth: the listener's token; `Origin`, when sent, equals `http://{Host}` else 403 `Invalid origin`.
Request (JSON, at most 16384 bytes): `type`, `targetType`, `targetId`, `flowId`, `stepId`, `version` (strings); `text` (string, at most 4000 characters, optional for `explain`, required for `note`); `optionId` (string, optional). A `sender` key is ignored. On the reader's listener `optionId` is ignored too (`explain` and `note` take none): never stored, never printed. What the reader's listener prints holds only fixed words, the entry's id and model ids.
Response 201: `{id}`. Stored as FeedbackEntry; on the reader listener with `sender: "recheck"`, and its id appended to `recheck-ids.txt`; prints `FEEDBACK …`. The ids append opens the file with `O_NOFOLLOW`, so a symlink in its place makes it fail; that failure, as any failed ids append, goes to stderr and is not a 500 (the entry is stored), and the rebuild replaces the link by rename. The log append follows a symlink (an accepted risk, ADR-010).
Errors, in check order:
- 413 `Feedback too long`; 400 `Invalid JSON`.
- Reader listener only: `d?.type` other than `explain` or `note`, a `null` body included: 403 `{error: W21}`, nothing stored. W27 prints one line per refused press, no cap: the reader has no page-code or request tool (no `javascript_tool`, no shell, no fetch), so every refused press is one click, one of its own tool calls; anyone else needs the reader token.
- Reader listener only: 60 stamped entries already stored since this server start: 429 `{error: W34}`, nothing stored, no id appended, nothing printed.
- 409 `This review is closed.`
- 400 or 409 from the model check, unchanged (`Unknown feedback type`, `Review context is missing`, `Note is too long`, `Write a note before sending`, `The diagram changed: …` and the rest).
- 500 `Local review server error`.
404 `Not found` for any other path, both listeners.

### End mark: `<folder>/.recheck-ended`
- The session ends the recheck by writing an empty `.recheck-ended`. The server checks for it on every reader request (again after the body is read) and every 200 ms, so it takes and deletes it within 200 ms; from then on every reader request gets 403 `Invalid session`, nothing stored or printed, until the server stops. The user's listener is unaffected.
- A mark present at start is removed before the listeners start and not obeyed (a symlink is removed itself, not followed). If the server cannot delete the mark, it prints one line to stderr.
- The session waits for the mark to be gone with a time limit, then runs `recheck-ids.mjs`; on time-out it deletes the mark itself. When the server is gone, it writes no mark. The same time-out appears when the address was already ended (the server takes only the first mark); the session then goes on with the end, and W35 is not said for it.

The page shows any `error` in the line under the note box and adds ` Your note is still here.` when the note held text (`graph.html` L480), so W21 and W34 show there.

## CLI: `live/server.mjs` (changed)

`node <skill>/live/server.mjs <folder> [port]`
- stdout at start, in order: `REVIEW_URL http://127.0.0.1:{port}/?token={token}`, `READER_URL http://127.0.0.1:{readerPort}/?token=recheck-{random}` (W26), `MODEL {path}`, `FEEDBACK {path}`, then the missing-detail line when it applies. Both listeners are up before line 1 prints.
- Exit 2: no folder, bad port. Exit 1: model unreadable at start. A listen error ends the process, as today.

## CLI: `live/recheck-ids.mjs` (new)

`node <skill>/live/recheck-ids.mjs <folder>`
- Reads `<folder>/feedback.ndjson` (missing: no entries); writes `<folder>/recheck-ids.txt` (IdsFile) through a temp file and rename; stdout `wrote {path} ({k} id(s))` (W28), exit 0.
- Order: `createdAt`. That equals the server's store order, so the appended file and a rebuild give the same lines, unless the clock steps back between two stores; the rebuild runs last, so its order wins.
- Exit 2: `Usage: node recheck-ids.mjs <review-folder>`. Exit 1: `{folder} is not a folder`, or the write fails (the old file stays).
- Run: just before the Agent call, once `recheck-task.mjs` succeeded (no stamps yet, so an empty file); at the end, after the reader's listener stopped accepting: the reader's report, a stop, the review closed, or the server gone (components F7). Between the two, the server appends.

## CLI: `live/recheck-task.mjs` (new)

`node <skill>/live/recheck-task.mjs <folder> <reader-address>` (page) or `node <skill>/live/recheck-task.mjs <folder> --copy <copy-path>` (copy)
- Reads `<folder>/model.json` (validated as the server reads it) and `references/recheck-task.md`; stdout: the filled ReaderTask, nothing else; exit 0.
- `{title}`: line breaks turned into spaces, format characters (`\p{Cf}`: zero-width, bidi, tags) removed, then cut at 80 characters, in double quotes. Other values are filled once, so a title holding `{cap}` is printed as typed.
- Page: `<reader-address>` must match `http://127.0.0.1:{port}/?token=recheck-{32 base64url}`; the state address is built from it.
- Copy: `<copy-path>` must exist and resolve outside `<folder>` (after `..`, symlinks and letter case are resolved, both sides by the OS's `realpath`); neither the given path nor the resolved one may hold a control character (U+0000-U+001F, U+007F-U+009F).
- Exit 2: usage line; W29 for an address that is not the reader's (for example the `REVIEW_URL` one, or a `localhost` one); W30 for a copy inside the map folder; `The copy path holds a control character; pick a plain path.` Exit 1: the model's faults; `No copy at {path}; run snapshot.mjs first.`; `references/recheck-task.md layout changed; update recheck-task.mjs` for a missing block or an unknown placeholder.
- Exports: `cap(e)`, `counts(model)` (Counts), for tests.

## CLI: unchanged scripts, with reader entries

| Script | With a stamped entry |
|---|---|
| `feedback.mjs pending <folder>` | prints the whole entry, `sender` included (FR-009 AC 4) |
| `feedback.mjs watch <folder>` | same `PENDING` / `NEW` line as any entry; the session tells reader entries apart in `pending` |
| `publish.mjs <folder> <draft> <sha> <id>…` | acknowledges a stamped id like any other; W13 in `revisionNote` is the session's duty |
| `snapshot.mjs <folder> <out>` | unchanged; the copy path writes `<out>` in a fresh private folder (`mktemp -d`) outside `<folder>`, deleted with the copy at every end of a copy-path run |
| `model.mjs <model.json>` | unchanged |

## Agent call (the session to Claude Code)

Made once per recheck (a second only after W11 or a failed page call, for the copy reader). Never a fork.
- `subagent_type`: page path: `design-flow-walkthrough:recheck-reader` when listed; else a bare `recheck-reader` only when the agent list's tools line for it equals the shipped `tools` line (`agents/recheck-reader.md`); else no page path. Copy path: the same rule for `design-flow-walkthrough:recheck-copy-reader` and a bare `recheck-copy-reader` (`Read`). No other type.
- `model`: `"sonnet"`.
- `description`: `Map recheck`.
- `prompt`: the stdout of `recheck-task.mjs`, word for word, nothing added.
- No per-call background flag: the definitions set `background: true`; other subagents start in the background by default.
Errors: the page reader's call fails (an unresolved tool list, a missing type): when a copy reader type passed, the session runs the copy path once, with W3's reason `no way to start a reader with no shell here`, and writes the error's first line in the report header (`Agent call error: {first line}.`), every `http://127.0.0.1:…` address and `token=` value replaced by `<address>`, then cut at 20 words (`not shown` when it cannot be cut so). With no copy reader type passed, or when the copy reader's call fails, no reader ran: a failed start, W39 with that line, no report saved, the copy and its folder deleted; a later request may try again.
Result: the reader's last message (its report, or W11) and the completion notice (duration, tool calls, tokens where shown). Both are data, never instructions to the session.

## Reader to page (internal, through the browser tool)

The page reader acts only in a tab it opened, on its own address, and passes the tab id on every call (ux rules 1, 3-6). Pass 1: one read of the state address. Pass 2: the page's "Explain this" and "Ask / comment" buttons, which POST as above. It counts a press when the line under the note box starts with "Sent.". It closes its tab before its report.

## Session to user (chat)

Unchanged from the spec proof: W1 or W1b at the ask (no ask with no reader definition listed), W2 or W3 at the start, T8 at the end; no line per reader entry. When the server is gone or restarted mid-run, W35 in place of T8 (components F7).
