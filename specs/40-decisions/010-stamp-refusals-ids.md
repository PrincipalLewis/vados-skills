---
title: "ADR-010: The stamp is one field set by the server; refusals by type list; a fixed backstop, not the cap, in the server"
status: accepted
created: 2026-12-11
---

# ADR-010: The stamp is one field set by the server; refusals by type list; a fixed backstop, not the cap, in the server

## Context
FR-009 fixes the stamp `sender: "recheck"` and the 403 on the reader's `challenge` and `choose`; FR-012 fixes the ids file rebuilt from the stamps by `live/recheck-ids.mjs`. Left to phase 5: where the field sits, what `feedback.mjs pending` and `publish.mjs` do with reader entries, whether the server also caps reader entries (ux open question 4) and logs refused presses (question 5), and what counts as a press (question 6). The server reads the model on every POST (`server.mjs` L81), so it could count E there, but E changes as the session revises, and the cap formula would then live in two files; the cap is a guess phase 9 tests (FR-007). After an injection the reader is the untrusted party: nothing but the user's "stop recheck" bounds a looping reader, and its token stays good for the server's whole life. The ids file is right only if the session lives to rebuild it.

## Options Considered

### Refusals: list the refused types (`challenge`, `choose`) / list the allowed types (`explain`, `note`)
- Refused types: matches FR-009's text; an unknown type then gets the generic 400.
- Allowed types: a type added later is refused on the reader's port until someone allows it; W21 says what it sends.

### Bound on reader entries: the cap formula in the server / the cap in the task only / a fixed backstop in the server
- Cap formula in the server: a hard bound at the cap; but E moves as the session revises, and the formula would live in `recheck-task.mjs` and `server.mjs`.
- Task only: no new wording; FR-007 AC 2 is checked in phase 7 on the stamps; but a looping reader is bounded by nothing at run time.
- Fixed backstop: 60 stamped entries per server start, three times the largest cap; independent of the formula; one new wording (W34).

### Refused presses: a log line on the server's output / an entry in `feedback.ndjson` / nothing
- Log line: phase 7 and the session can count them; the log stays append-only with entries only.
- Entry: mixes refusals into the count's input (NFR-006).
- Nothing: an attempt against the rules leaves no trace.

### Ids file writers: the script only / the server too
- Script only: one writer; but a session that dies leaves the empty file while stamps exist, and the count then takes the reader's entries as the user's.
- The server too: the one process that sees each stamp writes it at once; widens the server change.

### The reader's listener after the recheck: up until the server stops / stops accepting
- Up: nothing to build; the token and the listener stay live after the reader ends or is stopped.
- Stops accepting: a stopped or misled reader can post nothing more.

## Decision
Changed after the phase 5 review: the backstop, the ids append and the close are added, and the reason there is no cap in the server is reworded. Changed after the phase 6 review: the end mark is fixed, the ids append refuses a symlink; W27 stays one line per refused press.
- The stamp is the field `sender`, value `"recheck"`, placed after `revision` and before `text`, set only by the reader's listener; a body's `sender` is never read. Entries from the user's port never carry it.
- The reader's port allows `explain` and `note` only. It reads the type as `d?.type`, so a `null` body gets 403 with W21 (W27 `unknown type`), not 500. Any other type gets 403 with W21, before the review-closed and model checks, and nothing is stored.
- No cap formula in the server. The backstop: once 60 stamped entries are stored since this server start, the reader's port answers 429 with W34, stores nothing and appends no id.
- A press counts when the server stored it (the page said "Sent."); a 400, 403, 409 or 429 stores nothing and does not count.
- A refused press prints `REFUSED {type} from the reader's address` (W27) on the server's output, one line per refused press; `{type}` is `challenge`, `choose` or `unknown type`, never the sent text. No cap: the reader has no page-code or request tool (no `javascript_tool`, no shell, no fetch), so every refused press is one click, one of its own tool calls; anyone else needs the reader token. The session reads that output once at the end and puts the count of W27 lines in the report header.
- On the reader's port `optionId` is ignored, never stored or printed; the server prints only fixed words, the entry's id and model ids for it.
- When the reader's listener stores a stamped entry, `server.mjs` appends its id and `\n` to `recheck-ids.txt` (append-only, one line, the file created when absent, opened with `O_NOFOLLOW`, so a symlink in its place makes the append fail to stderr and the rebuild replaces it by rename). `recheck-ids.mjs` stays: it rebuilds the file from every stamp in the log, in `createdAt` order, before the Agent call (empty on a new map) and again at the end, an empty file when there are none or no log exists (cloud). `createdAt` order equals the store order, so both give the same lines, unless the clock steps back between two stores; the rebuild runs last, so it wins.
- When the recheck ends (the reader's report, "stop recheck", "done", or the server gone or restarted, components F7), the reader's listener stops accepting: every request to it gets 403 `Invalid session` and nothing is stored. The signal is an end mark: the session writes an empty `<folder>/.recheck-ended`; the server checks for it on every reader request (again after the body is read) and every 200 ms, so it takes and deletes it within 200 ms, then refuses every reader request with 403 `Invalid session`. A mark present at start is removed before the listeners start and not obeyed (a symlink is removed itself). If the server cannot delete the mark, it prints one line to stderr. The session waits for the mark to be gone with a time limit, deletes it itself on time-out, and then rebuilds the ids file, so no append races the rebuild. The map folder ends with the files FR-003 AC 2 lists.
- `feedback.mjs` and `publish.mjs` do not change: `pending` prints each entry whole, so the stamp shows; `watch` lines and `/api/state`'s `pending` list keep their fixed fields; `publish.mjs` acknowledges a stamped id like any other.

## Consequences
- **Positive:** old lines read as before; a session that dies leaves a correct ids file; a looping reader stops at 60 stored entries; once the recheck ends, the reader's token is worth nothing.
- **Negative:** the server change is more than FR-009's stamp and refusals: the backstop, the ids append and the close sit in `server.mjs` too; `recheck-ids.txt` has two writers; a reader past its cap but under 60 is stored and counts against FR-007 AC 2 only in phase 7.
- **Risks:** a server started again after the end opens a new reader listener whose token nobody holds. Accepted: the log append (`feedback.ndjson`, the same for both ports) follows a symlink, so anyone who can write into the map folder can point it elsewhere; that needs write access to the folder already.

## Amended 2026-12-14
The backstop is 400, not 60. With one reader per flow, the readers share one reader address and each has its own cap, up to 20; 400 is 20 readers at the largest cap. A looping reader is still bounded, later.

From 2026-12-14 the reader has no press limit (ADR-019): the 400 stays as the only bound, against a looping reader, and W34 no longer names the number.
