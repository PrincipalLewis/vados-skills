---
title: "API contracts: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# API contracts

Entities: [`map-recheck-data-models.md`](map-recheck-data-models.md). Wordings: [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md). Local only, no versioning, no pagination, no rate limit (one user, one reader). `<skill>` is the skill folder, `<folder>` the map folder.

## HTTP: `live/server.mjs`, two listeners

| Listener | Port | Token it takes | Origin |
|---|---|---|---|
| user | the given port (step 3: 47800 or a free one) | the user's token | `http://127.0.0.1:{port}` |
| reader | 0 (the OS picks) | `recheck-` + 24 random bytes, base64url | `http://127.0.0.1:{readerPort}` |

Checks on every request, both listeners, in this order: `Host` is `127.0.0.1:{port}` else 403 `Invalid host`; the listener's own token in `?token=` or `X-Review-Token` else 403 `Invalid session` (the other listener's token is refused too). Response headers unchanged (CSP, `no-store`, `nosniff`, `no-referrer`).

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
Request (JSON, at most 16384 bytes): `type`, `targetType`, `targetId`, `flowId`, `stepId`, `version` (strings); `text` (string, at most 4000 characters, optional for `explain`, required for `note`); `optionId` (string, optional). A `sender` key is ignored.
Response 201: `{id}`. Stored as FeedbackEntry; on the reader listener with `sender: "recheck"`; prints `FEEDBACK …`.
Errors, in check order:
- 413 `Feedback too long`; 400 `Invalid JSON`.
- Reader listener only: `type` other than `explain` or `note`: 403 `{error: W21}`, nothing stored, prints W27.
- 409 `This review is closed.`
- 400 or 409 from the model check, unchanged (`Unknown feedback type`, `Review context is missing`, `Note is too long`, `Write a note before sending`, `The diagram changed: …` and the rest).
- 500 `Local review server error`.
404 `Not found` for any other path, both listeners.

## CLI: `live/server.mjs` (changed)

`node <skill>/live/server.mjs <folder> [port]`
- stdout at start, in order: `REVIEW_URL http://127.0.0.1:{port}/?token={token}`, `READER_URL http://127.0.0.1:{readerPort}/?token=recheck-{random}` (W26), `MODEL {path}`, `FEEDBACK {path}`, then the missing-detail line when it applies. Both listeners are up before line 1 prints.
- Exit 2: no folder, bad port. Exit 1: model unreadable at start. A listen error ends the process, as today.

## CLI: `live/recheck-ids.mjs` (new)

`node <skill>/live/recheck-ids.mjs <folder>`
- Reads `<folder>/feedback.ndjson` (missing: no entries); writes `<folder>/recheck-ids.txt` (IdsFile) through a temp file and rename; stdout `wrote {path} ({k} id(s))` (W28), exit 0.
- Exit 2: `Usage: node recheck-ids.mjs <review-folder>`. Exit 1: `{folder} is not a folder`, or the write fails (the old file stays).
- Run: before the Agent call; after the last reader ends, is stopped, or the review closes; after any stamped entry that lands later.

## CLI: `live/recheck-task.mjs` (new)

`node <skill>/live/recheck-task.mjs <folder> <reader-address>` (page) or `node <skill>/live/recheck-task.mjs <folder> --copy <copy-path>` (copy)
- Reads `<folder>/model.json` (validated as the server reads it) and `references/recheck-task.md`; stdout: the filled ReaderTask, nothing else; exit 0.
- Page: `<reader-address>` must match `http://127.0.0.1:{port}/?token=recheck-{32 base64url}`; the state address is built from it.
- Copy: `<copy-path>` must exist and resolve outside `<folder>`.
- Exit 2: usage line; W29 for an address that is not the reader's (for example the `REVIEW_URL` one); W30 for a copy inside the map folder. Exit 1: the model's faults; `No copy at {path}; run snapshot.mjs first.`; `references/recheck-task.md layout changed; update recheck-task.mjs` for a missing block or an unknown placeholder.
- Exports: `cap(e)`, `counts(model)` (Counts), for tests.

## CLI: unchanged scripts, with reader entries

| Script | With a stamped entry |
|---|---|
| `feedback.mjs pending <folder>` | prints the whole entry, `sender` included (FR-009 AC 4) |
| `feedback.mjs watch <folder>` | same `PENDING` / `NEW` line as any entry; the session tells reader entries apart in `pending` |
| `publish.mjs <folder> <draft> <sha> <id>…` | acknowledges a stamped id like any other; W13 in `revisionNote` is the session's duty |
| `snapshot.mjs <folder> <out>` | unchanged; the copy path writes `<out>` outside `<folder>` |
| `model.mjs <model.json>` | unchanged |

## Agent call (the session to Claude Code)

Made once per recheck (a second only after W11, for the copy reader). Never a fork.
- `subagent_type`: page path: the listed type that ends in `recheck-reader`; copy path: the one that ends in `recheck-copy-reader`, else `Explore`.
- `model`: `"sonnet"`.
- `description`: `Map recheck`.
- `prompt`: the stdout of `recheck-task.mjs`, word for word, nothing added.
- No per-call background flag: the definitions set `background: true`; other subagents start in the background by default.
Errors: the call fails (an unresolved tool list, a missing type): the session runs the copy path once, with W3's reason `no way to start a reader with no shell here`.
Result: the reader's last message (its report, or W11) and the completion notice (duration, tool calls, tokens where shown).

## Reader to page (internal, through the browser tool)

The page reader acts only in a tab it opened, on its own address, and passes the tab id on every call (ux rules 1, 3-6). Pass 1: one read of the state address. Pass 2: the page's "Explain this" and "Ask / comment" buttons, which POST as above. It counts a press when the line under the note box starts with "Sent.". It closes its tab before its report.

## Session to user (chat)

Unchanged from the spec proof: W1 or W1b at the ask, W2 or W3 at the start, T8 at the end; no line per reader entry.
