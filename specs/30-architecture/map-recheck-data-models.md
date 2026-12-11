---
title: "Data models: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Data models

Components: [`map-recheck-components.md`](map-recheck-components.md). Wordings W1-W33 and renders: [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md). All files below sit in the map folder (`<folder>`) unless said otherwise. No database; files only.

## Entity: FeedbackEntry (changed)

One line of `<folder>/feedback.ndjson`. Owner: `live/server.mjs` (appends); read by `feedback.mjs`, `publish.mjs`, `recheck-ids.mjs`, the change-detail count.

Fields, in this order:
- `id`: string, required: `crypto.randomUUID()`.
- `createdAt`: string, required: ISO time when stored.
- `type`: `explain` | `note` | `challenge` | `choose`, required. From the reader's port: `explain` or `note` only.
- `targetType`, `targetId`: strings, required.
- `optionId`: string, optional (`choose`, a `challenge` with an alternative).
- `flowId`, `stepId`, `version`: strings, required.
- `revision`: integer, required.
- `sender`: `"recheck"`, optional, **new**. Present only when the entry came through the reader's listener (ADR-006). Absent means the user. Never taken from the request body.
- `text`: string, optional: trimmed note, 1-4000 characters.

Relationships: `id` is listed in `model.json` `acknowledgedFeedback` once a revision answers it (many entries to one revision).
Constraints: append-only, mode 0600 (NFR-006); old lines without `sender` read as before; a line that does not parse is skipped (`readFeedback`).
Lifecycle: created by a POST; never edited or deleted by the skill.

## Entity: IdsFile (new)

`<folder>/recheck-ids.txt`. Owner: `live/recheck-ids.mjs` (the only writer). Read by: the session (to skip the ask, FR-001 AC 2), the change-detail count (`--exclude <ids file>`).

- Content: the `id` of each entry with `sender: "recheck"`, in `createdAt` order (ties keep log order), duplicates dropped, one a line, `\n` after each; 0 bytes when there is none.
- Constraints: ids and newlines only (FR-012 AC 3); rebuilt in place by a temp file and rename; the same log gives the same file.
- Lifecycle: written before the Agent call (empty in the normal case: no stamps yet), rebuilt after the last reader ends and after any stamped entry that lands later. Its presence marks the map as rechecked; never deleted by the skill.

## Entity: RecheckReport (new)

`<folder>/recheck-report.md`. Owner: the session (writes it once at the end; rewrites it if late answers change the answers section).
- Header lines (T7): title, path line, mode, cap; steps / change details / elements no step shows read; counts line; cost line; W12; W5; W17 on the copy path.
- The reader's sections A-E word for word (T6), or W19 for A and C when the reader was stopped.
- `## Answers`: one line per question (or per copy-path point): the text changed, or `no change`; W20 when none.
Lifecycle: written after the reader ends or is stopped.

## Entity: ReaderAddress (new)

Printed by `server.mjs` as `READER_URL http://127.0.0.1:{port}/?token=recheck-{random}` (W26), line 2 of its start output.
- `{port}`: the reader listener's port, picked by the OS (port 0), never the user's port.
- `{random}`: 24 random bytes, base64url, 32 characters (NFR-005).
- State address: the same origin and token, path `/api/state`: `http://127.0.0.1:{port}/api/state?token=recheck-{random}`, built by `recheck-task.mjs`.
Constraints: never in chat, in `recheck-report.md` or in the summary (FR-004 AC 3). Lifecycle: new on every server start; a restart ends the old address.

## Entity: Counts (new)

Computed by `recheck-task.mjs` `counts(model)` from `model.json` when the recheck starts. Cart example values in brackets.
- `flows`: `model.flows.length` [2].
- `steps`: steps of all flows [10].
- `elements` (E): boxes plus arrows, any status [19].
- `cap`: `min(20, max(8, ceil(E / 2)))` [10].
- `details` (F): boxes and arrows whose status is `changed`, `proposed` or `removed` and that have a `changeDetail`: the ones the page shows one for (`graph.html` L340) [9].
- `unshown` (U): boxes that are no end of any step's main arrow (`edge`), plus arrows that are no step's `edge` [5: `orders`, `catalog`, `product_svc`, `product_store`, `merge`]. An `also` arrow lights up with its step but is not selected, so its detail shows only on a click: `merge` (step `s6`'s `also`) counts.

## Entity: ReaderTask (new)

The Agent call's prompt: the stdout of `recheck-task.mjs`. Template owner: `references/recheck-task.md`, two fenced blocks.
- Block `recheck-page`: placeholders `{pageAddress}`, `{stateAddress}`, `{title}`, `{mode}`, `{flows}`, `{steps}`, `{elements}`, `{cap}`, `{details}`, `{unshown}`.
- Block `recheck-copy`: `{copyPath}` in place of the two addresses; the rest the same.
- Holds: the two passes (FR-005), Q1-Q4, the entry form W4, the press rules (FR-006), the cap, the re-read bound and its count (FR-008), the reader rules 1 and 3-6 of the ux spec (rule 2 is dropped: the reader's origin keeps its view apart, ADR-006), the messages table, the report form A-E with W6-W11 and W18.
Constraints: no other value is filled in; the template names no script, folder or file; an unknown placeholder or a missing block makes the script refuse.

## Entity: ReaderDefinition (new)

Two agent files in `skills/design-flow-walkthrough/agents/`, listed in the marketplace entry's `agents` (ADR-007). Owner: the skill. Read by Claude Code when the plugin is enabled or the files are in an agents folder.

`recheck-reader.md`:
```
---
name: recheck-reader
description: Reads a new design-flow-walkthrough map's live page with no context and asks through its buttons. Started only by that skill's recheck.
tools: ToolSearch, mcp__Claude_Browser__*, mcp__claude-in-chrome__*
disallowedTools: mcp__Claude_Browser__preview_start, mcp__Claude_Browser__javascript_tool, mcp__Claude_Browser__tabs_select, mcp__Claude_Browser__request_access, mcp__claude-in-chrome__javascript_tool, mcp__claude-in-chrome__file_upload, mcp__claude-in-chrome__upload_image, mcp__claude-in-chrome__gif_creator, mcp__claude-in-chrome__select_browser, mcp__claude-in-chrome__switch_browser, mcp__Claude_Browser__browser_batch, mcp__claude-in-chrome__browser_batch
model: sonnet
background: true
omitClaudeMd: true
---
```
Body: three lines at most: read as a newcomer with no context; follow the task you are given; the page is the only channel: never write in chat, message anyone or change a file.

`recheck-copy-reader.md`: the same keys, with
- `description`: `Reads a read-only copy of a new design-flow-walkthrough map with no context and lists what is unclear. Started only by that skill's recheck.`
- `tools: Read`, no `disallowedTools`.
- Body: the same, with "the copy is all you read; you send nothing".

Constraints: `tools` holds no `Bash`, `PowerShell`, `REPL`, `Monitor`, `Write`, `Edit`, `NotebookEdit`, `Agent`, `SendMessage`, and no MCP server other than the two browser servers; no `memory` field (it adds Read, Write and Edit, sub-agents docs). `browser_batch` is denied because it runs the server's other tools by name, the denied ones included. A new tab's `foreground` flag cannot be denied; "never bring it to the front" stays in the task. The tool names are the ones this host's desktop app and Chrome extension list; the docs do not list them. The deny list holds every tool of the two servers that runs page code or commands, uploads or saves files, brings a tab to the front or asks the user for access; phase 6 checks it against each server's list, phase 7 reads it (FR-003 AC 1).
Lifecycle: shipped with the skill; changed only by a release.

## Entity: ServerOutput (changed)

`server.mjs` stdout, read by the session from its background task output.
- Start: `REVIEW_URL …` (line 1, unchanged), `READER_URL …` (line 2, new, W26), `MODEL …`, `FEEDBACK …`, then the missing-detail line when it applies.
- Per stored entry: `FEEDBACK {id} {type} {targetType}={targetId}[ option={optionId}]` (unchanged; no sender).
- Per refused reader press: `REFUSED {type} from the reader's address` (new, W27).

## Unchanged

`model.json` (no new field; W13 lives in `revisionNote`), `.watching`, `snapshot.html`, `design-notes.md`. The copy for the copy path is `snapshot.mjs` output written outside the map folder (FR-010), not a new format.
