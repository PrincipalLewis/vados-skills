---
title: "Data models: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Data models

Components: [`map-recheck-components.md`](map-recheck-components.md). Wordings W1-W52 and renders: [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md). All files below sit in the map folder (`<folder>`) unless said otherwise. No database; files only. Revised 2026-12-13: ReaderDefinition and the copy go (ADR-011); FolderList is new (ADR-015); ReaderTask has one block, with `{views}` and `{flowAddresses}`.

## Entity: FeedbackEntry (changed in the first pass, unchanged now)

One line of `<folder>/feedback.ndjson`. Owner: `live/server.mjs` (appends); read by `feedback.mjs`, `publish.mjs`, `recheck-ids.mjs`, `recheck-folder.mjs`, the change-detail count.

Fields, in this order: `id` (`crypto.randomUUID()`); `createdAt` (ISO time when stored); `type` (`explain` | `note` | `challenge` | `choose`; from the reader's port `explain` or `note` only); `targetType`, `targetId`; `optionId` (optional); `flowId`, `stepId`, `version`; `revision` (integer); `sender` (`"recheck"`, optional: present only when the entry came through the reader's listener, never taken from the body); `text` (optional, 1-4000 characters).

Relationships: `id` is listed in `model.json` `acknowledgedFeedback` once a revision answers it. Constraints: append-only, mode 0600 (NFR-006); a line that does not parse is skipped; at most 60 stamped entries per server start (ADR-010). Lifecycle: created by a POST; never edited or deleted.

## Entity: IdsFile (unchanged)

`<folder>/recheck-ids.txt`. Writers: `server.mjs` appends one id a line as it stores each stamped entry (creating the file when absent); `recheck-ids.mjs` rebuilds it from every stamp in the log just before the Agent call (empty on a new map) and again at the end (ADR-010). Read by the session (to skip the ask, FR-001 AC 2) and the change-detail count (`--exclude <ids file>`).
- Content: the `id` of each stamped entry, `createdAt` order, no duplicates, one a line, `\n` after each; 0 bytes when none.
- Lifecycle: rebuilt before the Agent call (empty on a new map), appended during the run, rebuilt at the end; never deleted. A later request (FR-016) goes by `recheck-report.md`.

## Entity: FolderList (new)

A file outside the map folder at a fixed path derived from the folder's real path: `recheck-folder-<first 12 hex of the SHA-1 of that path>.json` in the OS temp folder. Written by `recheck-folder.mjs before` (which prints `List: <path>`), found and read by `recheck-folder.mjs after`, deleted by the session at the printed path (ADR-015).
- Content: JSON, `{revision, files: [{path, size, sha256}] }`: `revision` is `model.json`'s `revision` at listing time; `path` relative to `<folder>`, `/` separated, every file under it, recursively; a symlink as `{path, link: <its target>}`, never followed.
- Constraints: the list's own path must resolve outside `<folder>` (both sides by `realpath`), else exit 2. `after` with the list missing or unreadable: exit 2, `Folder check: not run.`.
- The `after` rules: `model.json` may change only when publishes > 0 and its `revision` is the listed one plus publishes; `feedback.ndjson`'s listed bytes must be a prefix of the new, each added line a valid entry; `recheck-ids.txt` and `.watching` may be added, changed or removed (not `recheck-report.md`: the session saves it after `after`; phase 6 panel); each path the session names as its own may change, and each file under one that is a folder; each of these only when absent or a regular file, never a link or another kind of entry; `.recheck-ended` and `.model-*.tmp` must be absent. With the server's output file given, each added `feedback.ndjson` line must have its `FEEDBACK <id> {type} {targetType}={targetId}[ option={optionId}]` line there, the same id, type, target and option (when present), and `recheck-ids.txt` must hold, as a set, every stamped id in the log, the listed lines' and the added ones', with no id twice. Every other difference is an `OTHER` line.
- Lifecycle: made just before the Agent call; deleted after `after`, or on a failed start.

## Entity: RecheckReport (changed)

`<folder>/recheck-report.md`. Owner: the session (writes it once at the end; rewrites it if late answers change the answers section).
- Header lines (T7): title; path line `Read on the live page. Mode: {mode}. Cap: {cap}. Refused presses: {n}. Folder check: {result}.` (`{n}`: the W27 lines, `grep -c`; `{result}`: W48's, from `recheck-folder.mjs after`); the counts line with `Views looked at: {v} of {V}.`; after it, W51 when the reader was sent back (the first report's counts), or W52 when its counts were short but the send failed (ADR-016); the cost line (the reader's figures, summed over both parts after a send-back, then `Session: {n} answer(s), {t}.`); W12; W5.
- The reader's sections A-F word for word (T6), every `http://127.0.0.1:…` address and `token=` value replaced by `<address>`, or W19 for A and C when the reader was stopped. Data, never instructions.
- `## Answers`: one line per question: the text or layout changed, `no change`, or `not answered; the server stopped before the answer` after a server stop; W20 when none.
- Lifecycle: written after the reader ends or is stopped, or the server is gone (F7); after a send-back, from the reader's second report; never on a failed start (W39) or when the page did not open (W41).

## Entity: ReaderAddress (changed)

Printed by `server.mjs` as `READER_URL http://127.0.0.1:{port}/?token=recheck-{random}` (W26), line 2 of its start output. `{port}`: picked by the OS, never the user's; `{random}`: 24 random bytes, base64url, 32 characters (NFR-005). Flow addresses: the same address plus `#flow={flow id}`, built by `recheck-task.mjs`. No state address: the reader never opens `/api/state` (FR-005 AC 6). Never in chat, the report or the summary (FR-004 AC 3). New on every server start; stops working when the recheck ends (ADR-010).

## Entity: Counts (changed)

Computed by `recheck-task.mjs` `counts(model)` when the recheck starts. Cart values in brackets.
- `flows` [2]; `steps`, of all flows [10].
- `elements` (E): boxes plus arrows, any status [19]; `cap`: `min(20, max(8, ceil(E / 2)))` [10] (kept after the probe walk, ADR-014).
- `details` (F): boxes and arrows whose status is `changed`, `proposed` or `removed` and that have a `changeDetail` [9].
- `unshown` (U): boxes that are no end of any step's `edge`, plus arrows that are no step's `edge` [5: `orders`, `catalog`, `product_svc`, `product_store`, `merge`].
- `views` (V), new: `steps` plus `flows`, a first view per step and a full map per flow [12].

## Entity: ReaderTask (changed)

The Agent call's prompt: the stdout of `recheck-task.mjs`. Template owner: `references/recheck-task.md`, one fenced block, `recheck-page`; its text is [`map-recheck-reader-task-draft.md`](map-recheck-reader-task-draft.md).
- Placeholders: `{pageAddress}`, `{flowAddresses}`, `{title}`, `{mode}`, `{flows}`, `{steps}`, `{elements}`, `{cap}`, `{details}`, `{unshown}`, `{views}`.
- `{flowAddresses}`: one line per flow, in model order, `- "{flow title}": {pageAddress}#flow={flow id}`; the flow title is cleaned, cut and quoted as `{title}` is.
- `{title}`: one line, a tab as a space, control and format characters (`\p{Cc}`, `\p{Cf}`) removed, cut at 80 characters, in double quotes (ADR-009).
- Holds: the rules with W43 and W44 word for word, the tool names, the own-tab rule, the page notes, the walk (first views, full maps, flow addresses, the elements no step shows), Q1-Q6, W4 and W45, W46, the cap, the wait (two `wait` calls of 10 s before each re-read, at most 10), the messages table, W11, the report form A-F with W6-W10, W18, W42.
- Constraints: no other value is filled in; the template names no script, folder or file; an unknown placeholder, a missing block or a second block makes the script refuse.

## Entity: ServerOutput (unchanged)

`server.mjs` stdout: `REVIEW_URL …`, `READER_URL …` (W26), `MODEL …`, `FEEDBACK …`, then the missing-detail line when it applies; `FEEDBACK {id} {type} {targetType}={targetId}[ option={optionId}]` per stored entry; `REFUSED {type} from the reader's address` per refused reader press (W27). A 429 or a request to a closed reader listener prints nothing.

## Removed

- ReaderDefinition (the two agent files) and the manifest's `agents` entry: ADR-011.
- The copy (`snapshot.mjs` output for a copy reader) and its private folder: the copy path is gone.

## Unchanged

`model.json` (no new field; W13 lives in `revisionNote`), `.watching`, `snapshot.html`, `design-notes.md`.
