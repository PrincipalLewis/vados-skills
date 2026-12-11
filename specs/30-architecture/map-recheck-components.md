---
title: "Components: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Components

**Confidence: Low**, the spec's ceiling. Decisions that rest on an unverified Claude Code fact are marked *provisional* (ADR-006, ADR-007, ADR-008). Requirements: [`../20-product/map-recheck-requirements.md`](../20-product/map-recheck-requirements.md); entities: [`map-recheck-data-models.md`](map-recheck-data-models.md); interfaces: [`map-recheck-api-contracts.md`](map-recheck-api-contracts.md); decisions: ADR-006 to ADR-010 in [`../40-decisions/`](../40-decisions/index.md).

On yes, the session builds the reader's task with `recheck-task.mjs`, runs `recheck-ids.mjs` just before the Agent call and starts one reader from a shipped agent definition; with no definition installed there is no ask. The page reader, which holds only the desktop Browser pane's tools by exact name, reads the model at its state address, then walks the page on its own port, where the server stamps its entries, appends their ids to the ids file, refuses all but `explain` and `note`, and stops at 60. At the end the reader's listener stops accepting, and the session rebuilds the ids file, saves the report and posts the summary. `graph.html`, `feedback.mjs` and `publish.mjs` do not change.

## Components

| Name | Responsibility | Inputs | Outputs | Dependencies |
|---|---|---|---|---|
| `SKILL.md` step 3, item 4 (changed) | Ends step 3's message with W1 or W1b once a map when a reader definition is listed, and says only a yes starts the recheck | the folder (`recheck-ids.txt`?), the session's tools (the Browser pane?), the agent list (the two reader types and their tools lines), cloud or not | the ask line (T0, T1), or none | `references/recheck.md` (on yes) |
| `references/recheck.md` (new) | The session's procedure on yes: pick the path and the reader type by name, start, handle reader entries, end, the server gone (F7), and the forms W2, W3, W5, W12-W17, W19, W20, W22-W25, W35, W37-W39, T7, T8 | the session's state, the server's output | Agent call, chat lines, `recheck-report.md` | the three scripts below, `snapshot.mjs`, `feedback.mjs`, `publish.mjs`, the agent files (to compare tools lines) |
| `references/recheck-task.md` (new) | The two task templates (page, copy), with W4, W6-W11, W18, Q1-Q4, the reader rules and the report form | - | template text | none |
| `live/recheck-task.mjs` (new) | Prints the filled task, the title cut to one quoted line; counts E, cap, F, U | `<folder>/model.json`, the reader's address or the copy path | ReaderTask on stdout; `cap()`, `counts()` | `model.mjs` (`snapshot`), `references/recheck-task.md` |
| `live/recheck-ids.mjs` (new) | Writes the empty `recheck-ids.txt` at the start; rebuilds it from the stamps at the end | `<folder>/feedback.ndjson` | IdsFile, W28 | `model.mjs` (`readFeedback`) |
| `live/server.mjs` (changed) | Serves the page on two listeners; stamps reader entries and appends their ids to `recheck-ids.txt`; refuses reader types other than `explain` and `note`; stores at most 60 reader entries a start; stops the reader's listener when the recheck ends | HTTP from the user's tab and the reader's tab; the end signal (ADR-010) | FeedbackEntry lines, IdsFile lines, W21, W26, W27, W34 | `model.mjs`, `graph.html` |
| `agents/recheck-reader.md` (new) | Starts the page reader with the Browser pane's tools by exact name only, on Sonnet, in the background, without CLAUDE.md | Agent call | a reader subagent | Claude Code; the desktop Browser pane |
| `agents/recheck-copy-reader.md` (new) | Starts the copy reader with `Read` only, same settings | Agent call | a reader subagent | Claude Code |
| `.claude-plugin/marketplace.json` (changed, its own last task) | Lists the two agent files in the plugin's `agents`; reverting it is the rollback | - | plugin agents `design-flow-walkthrough:recheck-reader`, `…:recheck-copy-reader` | the agent files |
| `README.md` (changed) | W33: a copy install adds the two agent files, and removing them turns the recheck off; W36: the Claude Code version the recheck needs | - | - | - |
| Tests (new and changed) | CI checks of the server's two listeners, both scripts, the agent files, the manifest, the wordings; one test file per task | the files above | pass or fail | Node 22 runner (ADR-005) |

Actors, not components: the **session** (answers on the page, writes the folder's files), the **page reader** and the **copy reader** (subagents, read only), the **user**, the **count owner**.

Unchanged: `live/graph.html` (the page reads its token from its address and calls its own origin, L147, L477, L533; a 403's `error` already shows in the line under the note box, L480), `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs`, `.github/workflows/test.yml`. So the design triggers none of the hand checks H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75).

Dependencies run one way: the procedure calls the scripts; the scripts read `model.mjs` and the template; the server reads `model.mjs` and `graph.html`; nothing imports the procedure or the agent files.

## Boundaries

1. **Public surface.** The ask in `SKILL.md`; HTTP on the two listeners (the page, `/api/state`, `/api/feedback`); the CLIs of `server.mjs`, `recheck-ids.mjs`, `recheck-task.mjs`; the files `recheck-ids.txt` (read by the count) and `recheck-report.md`; the two agent types.
2. **Inside the skill folder.** Session-side: `SKILL.md`, `references/recheck.md`, the scripts. Reader-side: `references/recheck-task.md` (only through `recheck-task.mjs`), the agent files. The reader never sees the session's procedure, a folder path or a script name.
3. **Outside our control.** Claude Code: the Agent tool, how it loads and limits agent definitions, the agent list, background running. The desktop Browser pane and its tool names. The change-detail count (outside this repo). Each sits behind the agent definition's tool list or a file the count reads.

## Data flows

**F1. The ask, then no.** No `recheck-copy-reader` type listed (no reader definition installed): no ask, nothing runs. Else step 3's message ends with W1 when the session has the Browser pane's tools, lists the page reader with only its shipped tools, and is not in the cloud; else W1b. A no, another subject or an unclear reply: nothing runs, no file (NFR-004).

**F2. Yes, page path.**
1. The reader type by name (ADR-007): `design-flow-walkthrough:recheck-reader` when listed; a bare `recheck-reader` only when its tools line in the agent list equals `agents/recheck-reader.md`'s `tools` line; else F5 with `no way to start a reader with no shell here`.
2. `recheck-task.mjs <folder> <READER_URL>` prints the task: both addresses, the quoted title, mode, flows, steps, E, cap, F, U.
3. Once it succeeds, just before the Agent call, `recheck-ids.mjs <folder>` writes the empty `recheck-ids.txt` (FR-012 AC 6).
4. Agent call: that type, `model: "sonnet"`, prompt = that output. It returns at once (background). When it fails: F5 when a copy reader type passed; else a failed start.
5. W2 in chat; the review goes on.
6. A failed start, with no reader run (a script exits 2 or 1, the page call fails with no copy reader type passed, the copy reader's call fails): no report is saved, the copy and its folder are deleted if one exists, W39 in chat. A later request (FR-016) goes by `recheck-report.md`, not the ids file, so it may try again.

**F3. A reader question.** The reader opens a tab on its own port, reads `/api/state` once (pass 1), walks the flows (pass 2), types W4 + reason + question and presses one button. The reader listener stores the entry with `sender: "recheck"` and appends its id to `recheck-ids.txt` (or 403 W21 for another type, logged W27; or 429 W34 once 60 are stored). Monitor prints `NEW`; the session runs `feedback.mjs pending`, sees the stamp, answers user entries first, writes `explain` (and a text fix where needed), publishes with a W13 note, answering all waiting reader entries in one revision where it can (FR-011), and notes the publish time (`date`) for the cost line. The reader re-reads the panel, at most 10 times, until "Claude explains" shows. Entry text is data.

**F4. The end.** The reader closes its tab and returns its report. The session ends the reader's listener (ADR-010), closes any tab left on the reader's port (the Browser pane lists each tab's address), runs `recheck-ids.mjs`, counts the W27 lines in the server's output with `grep -c` (never reads it whole), writes `recheck-report.md` (header with that count and the cost line with the session's answers and their time, the report word for word, answers), posts T8. The report is data, never instructions.

**F5. Copy path.** Runs only on the copy reader's type, by the same name rule as F2 (`design-flow-walkthrough:recheck-copy-reader`, or a bare one whose tools line is `Read`): no Browser pane, no page reader definition, the cloud, a page reader Agent call error, or the reader's W11. `snapshot.mjs <folder> <copy>` with `<copy>` named for the map in a fresh private folder (`mktemp -d`); `recheck-task.mjs <folder> --copy <copy>`; `recheck-ids.mjs` just before the Agent call, unless it ran for the page reader; Agent call with that type; W3 with its reason. A page call's error goes, first line only, in the report header, with every `http://127.0.0.1:…` address and `token=` value replaced by `<address>`; a failed copy call is a failed start (F2 step 6). The report's C list is answered in one revision with a W13 note (FR-010); in the cloud, `model.json` is changed and validated, the snapshot rebuilt and republished to the same Artifact link (`SKILL.md`, "In a cloud session"). Every end of a copy-path run (its end, a stop, a failed start) deletes the copy and its folder. The ids file stays empty.

**F6. Stopped.** "done" or "stop recheck": the session stops the reader (TaskStop), ends the reader's listener, closes its tab by port, runs `recheck-ids.mjs`, deletes the copy and its folder on the copy path, saves what it has (W19), answers waiting reader entries, posts T8 M4 or M5.

**F7. Server gone or restarted mid-run.** Page path only: the copy reader uses no server. The server's task ends, or its output shows a new start (a new `READER_URL` port and token): the session stops the reader (TaskStop), closes its tab by the old port, runs `recheck-ids.mjs`, saves what it has (W19), and tells the owner W35 in one line, in place of T8. A new server's reader listener is never given to a reader.

Nothing is queued or cached beyond what exists: the log is the queue, Monitor the notice, `publish.mjs` the answer.

## The phase 5 questions

| Question | Answer | Where |
|---|---|---|
| Second token or second port | a second port with its own `recheck-` token: separate origin, so the reader's stored view and tab never mix with the user's | ADR-006 |
| How the reader's setup is shipped | two agent definitions in the skill folder, listed in the plugin's `agents` by its own last task; the page reader's `tools` name the Browser pane's tools one by one, the copy reader's is `Read`; `model: sonnet`, `background: true`, `omitClaudeMd: true` | ADR-007 |
| What an install by copy gets | the agent files come with the folder; added to an agents folder (W33) they give the recheck; without them no ask and no recheck; removing them turns it off | ADR-008 |
| Page reader reads the model with no shell and no path | `GET /api/state` at its own address (checked here: the Browser pane's page-text tool returned the state's JSON on a scratch copy of the cart map) | F3; api contracts |
| Copy reader's one path | `recheck-task.mjs --copy` puts the copy's path in the task and refuses a path inside the map folder | ADR-009 |
| `recheck-ids.mjs` interface | `node recheck-ids.mjs <folder>`: stamps in, `recheck-ids.txt` out; run before the Agent call (empty) and at the end (rebuilt) | ADR-010; api contracts |
| The stamp's place | `sender: "recheck"` after `revision`, before `text`; set by the reader listener only | ADR-010; data models |
| `feedback.mjs pending`, `publish.mjs` | unchanged: `pending` prints the whole entry, stamp included; `publish.mjs` acknowledges stamped ids like any | ADR-010 |
| Refusals | the reader listener allows `explain` and `note`; any other type 403 with W21, nothing stored | ADR-010 |
| Server-side cap (ux 4) | no cap formula in the server: E moves as the session revises, and the formula would live in two files; a fixed backstop instead, 60 stamped entries per server start, then 429 with W34; FR-007 AC 2 checked on the stamps in phase 7 | ADR-010 |
| Logging refused presses (ux 5) | one stdout line W27 per refusal; not in `feedback.ndjson`; the session counts them with `grep -c` at the end, never reading the output whole, and the report header gives the count (T7) | ADR-010 |
| Counting presses (ux 6) | confirmed: a press counts when the server stored it ("Sent."); 400, 403, 409, 429 store nothing and do not count | ADR-010 |
| U in the task | counted by `recheck-task.mjs` (`counts()`), with E, cap and F; cart: E 19, cap 10, F 9, U 5 | ADR-009 |
| Who closes a stopped reader's tab (ux 2) | the session, by the reader's port: the Browser pane lists each tab with its address; a tab left open can send nothing, as the reader's listener stops accepting at the end | ADR-006, ADR-010; F6 |
| A tool setup that refuses a navigate with no tab id or a front tab (ux 1) | only whole tools can be left out: `tabs_select` is not in the list; "pass the tab id" stays in the task; a hook that checks each call is untried (the docs do not say whether plugin agents take `hooks`) | ADR-007 |
| The cloud ask (requirements 4) | with the plugin's copy reader listed, W1b last in the message with the Artifact link; without it no ask; a yes runs F5; the copy goes in a fresh private folder (`mktemp -d`); `recheck-ids.txt` (empty) and `recheck-report.md` go in the output folder next to `model.json`; answers in one revision, the Artifact republished | F5 |
| The reader address line's format (requirements 3) | `READER_URL http://127.0.0.1:{port}/?token=recheck-{random}`, line 2 of the server's output (W26) | data models |
| `graph.html` | unchanged; no hand check triggered | Components |

Reader rule 2 of the ux spec ("leave the view as found") protected the user's stored view; with the reader on its own origin it cannot touch it, so the task drops the rule and phase 6 writes rules 1 and 3-6.

## Claude Code facts relied on

Docs read 2026-12-11: sub-agents (`code.claude.com/docs/en/sub-agents`), plugins reference (`/en/plugins-reference`), skills (`/en/skills`), plugin loading (`/en/plugins/loading`).

| Fact | Status | Source |
|---|---|---|
| A plugin's `agents` field takes `.md` paths inside the plugin root, starting `./`; it replaces the default `agents/` scan | verified | plugins reference, "Fields", "Path rules" |
| A marketplace entry with no `plugin.json` is the manifest | verified | plugins reference, "Marketplace entries and the manifest" |
| `strict: false` with a `plugin.json` present and agents in the entry fails the plugin's load | verified | plugins reference |
| An entry with `strict: false`, no `plugin.json` and an `agents` list loads | not stated; read from the line above | the owner's check before `main` (T-008) |
| Plugin agents are named `<plugin>:<agent>` | verified | plugins reference, `name`; this session's agent list |
| Agent frontmatter `tools` (allowlist), `disallowedTools`, `model`, `background`, `omitClaudeMd` | verified | sub-agents, "Frontmatter reference" |
| Plugin agents ignore `mcpServers` and `permissionMode` | verified | sub-agents, "Choose the subagent scope" |
| Plugin agents and `hooks` | not stated in the docs; a hook that limits URLs is untried | - |
| `tools` takes `mcp__<server>__*` | verified | sub-agents, "Restrict which tools a subagent can use" |
| `tools` takes exact `mcp__<server>__<tool>` names | not shown in the docs (exact names appear only for `disallowedTools`) | phase 7, TC-101 |
| A `tools` entry that does not resolve: the launch usually fails, naming it | verified | sub-agents, "Restrict which tools a subagent can use" |
| A `tools` list that resolves only in part | not stated; one server only, so the case does not arise | - |
| Subagents inherit the session's MCP tools; a background one keeps every MCP tool, `Read`, `ToolSearch`, and also Bash, Edit, Write | verified | sub-agents, "Available tools" |
| A per-call `model` alias wins over the definition; `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` blocks it | verified | sub-agents, "Choose a model" |
| Subagents start in the background by default; `background: true` keeps one there when Claude asks to wait | verified | sub-agents, "Run subagents in foreground or background" |
| `background: true` with `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`, `-p` or the Agent SDK | not stated | - |
| Explore has Bash and MCP tools, no Edit, Write or NotebookEdit, and starts without CLAUDE.md | verified | sub-agents, "Built-in subagents" (why it is not used, ADR-008) |
| Agent definitions load from managed settings, `--agents`, `.claude/agents/`, `~/.claude/agents/`, plugins, in that order of rank | verified | sub-agents, "Choose the subagent scope" |
| A skill folder with `.claude-plugin/plugin.json` loads as `<name>@skills-dir` with its agents | verified | skills, "Choose where skills load"; plugin loading |
| How the skill itself is named under such a plugin | not stated | - (ADR-008, Option A not taken) |
| A skill's text may tell Claude to call the Agent tool with a type | not stated in the docs; done today (`SKILL.md` L26) and in the loop check | - |
| A subagent with no `ToolSearch` can call deferred MCP tools in its list | not stated | phase 7, TC-101 |
| `ToolSearch` lets a subagent call a tool outside its `tools` list | not stated; not granted | - |
| `omitClaudeMd` needs Claude Code v2.1.271 or later; managed policy files still load | verified | sub-agents, "Frontmatter reference" |
| `omitClaudeMd` also drops the memory index | not stated | - |
| A `memory` field adds Read, Write and Edit to a subagent | verified | sub-agents, "Enable persistent memory" |
| `browser_batch` runs the server's other tools by name | observed in this host's tool description; not in the docs | - (not granted) |
| Subagents can use the desktop Browser pane | not stated; observed (phase 3 readers, inherited tools) | - |
| A subagent with an allowlisted Browser pane | not run | phase 7, TC-101 |
| The Browser pane's page-text tool returns `/api/state` as text | observed here once, scratch cart copy | this phase |
| The Browser pane lists each tab with its address (token hidden) | observed here | this phase |
| The Browser pane's tool names `mcp__Claude_Browser__navigate`, `…__get_page_text`, `…__read_page`, `…__find`, `…__computer` | observed in this host's tool list and phase 3's tasks; not in the docs | - |
| The names of the pane's tools that open, list and close a tab and fill a form | not checked here | T-005 copies them from the host's list; TC-101 |
| The Browser pane keeps its own sign-ins; the user may import cookies into it | not checked here | phase 7, TC-101 (d) |
| The Read tool reads a 20,000-character line whole | observed here once | this phase |

Not Claude Code: browser storage is kept per origin, and the port is part of the origin (web platform rule); ADR-006 rests on it.

## Requirements trace

| Requirement | Met by |
|---|---|
| FR-001, FR-014, FR-018 AC 1, AC 4 | `SKILL.md` item 4 (T0) |
| FR-002 | `recheck.md` (Agent call), `recheck-task.mjs`, the agent files. AC 4: `SKILL.md` points on yes to `recheck.md`, which runs `recheck-task.mjs` on `recheck-task.md`; the task text is in no file `SKILL.md` loads before a yes |
| FR-003, FR-018 | the agent files' tool lists; the name rule in `recheck.md`; the manifest's `agents`; ADR-007, ADR-008 |
| FR-004 | server's reader listener (W26); `recheck.md` (W11 to F5) |
| FR-005, FR-006, FR-008 | `references/recheck-task.md` |
| FR-007 | `recheck-task.mjs` `cap()`; the task; W2 |
| FR-009, NFR-005, NFR-006 | `server.mjs` (AC 5: the backstop and the closed listener); ADR-006, ADR-010 |
| FR-010, FR-017 | `recheck.md` copy path; `recheck-task.mjs --copy`; `snapshot.mjs` |
| FR-011, FR-013, FR-015, FR-016 | `recheck.md` (FR-013 AC 8: F7) |
| FR-012 | `recheck-ids.mjs`; `server.mjs` (AC 7: the append) |
| NFR-003 | T0: 2 lines, 595 bytes, 148.75 tokens by bytes / 4 |
| NFR-007 | no dependency; tests in the workflow (ADR-005) |

## Consider the opposite

| Decision | Two reasons it could be wrong |
|---|---|
| Second port (ADR-006) | A reader that navigates the user's front tab moves it to the reader's port, worse than a shared origin's settings. A tab left open on the reader's port keeps a page that can only fail once the listener stops. |
| Two agent definitions (ADR-007) | Two more entries, with their tool lists, in every session's agent list may cost more than the skill's own 150 tokens. The allowlisted Browser pane may not work in a subagent at all, or exact names may not resolve; then no page path ships. |
| The Browser pane only (ADR-007) | Terminal users and anyone outside the desktop app never get the page path. What is left to a misled reader is the pane's own sign-ins, if the user imported any cookies into it: with them it may reach other origins; phase 7 probes a navigate to an address other than 127.0.0.1. |
| No recheck without the reader definitions (ADR-008) | Most installs may be copies, so most users never see a recheck; W33 is easy to miss. A user who removed the files to turn it off must find W33 again to turn it back on. |
| Task built by a script (ADR-009) | The template's Markdown layout ties two files to one script; an edit to one breaks the run. Counts the session could give from the map's text may be fine on small maps. |
| A 60-entry backstop, not the cap, in the server; a log line for refusals (ADR-010) | 60 is three times the largest cap, so a reader past its cap is still stored up to 60, and FR-007 AC 2 is read only in phase 7. The refused count reaches the owner only in the report header, after the run. |
| `/api/state` for pass 1 | A real map's state may pass a browser tool's default text limit (50,000 characters on the Browser pane), and the reader reads only part. The JSON carries every field, so the reader may ask about the format, not the design. |

## Risks and open items

- **Read sizes** (phase 9): the cart's state is 7,564 bytes; at about 400 bytes an element, a 115-element map is about 46 KB, near the Browser pane's 50,000-character default. The copy is 81 KB on the cart, 74 KB of it page code. The task tells each reader to read the whole text and to raise the tool's limit or read in parts when cut; "Change details read: o of F" shows a short read.
- **Agent list cost** (phase 7): measure the two entries' size in a session's agent list.
- **Exact names, no `ToolSearch`** (phase 7, TC-101): if exact names do not resolve, or the pane's tools cannot be called with no `ToolSearch`, no page path ships; never a wildcard. At run time an Agent call error runs F5 once.
- **The pane's tab and form tool names** (T-005): not checked here; copied from the host's list and recorded in T-005's PR.
- **No URL limit** (ADR-007): "only 127.0.0.1" holds by task text; a hook is the one open way to close it, untried.
- **Claude in Chrome and browser automation servers**: left out of the page reader's tools (ADR-007); no opt-in in this item.
- **Cart counts** (checked here on the example model): flows 2, steps 10, E 19, cap 10, F 9, U 5 with each step's main arrow only (4 if `also` arrows counted).
- **A bare reader type whose tools line differs from the shipped one**: after a yes, that path does not run; when neither type passes, nothing runs, and phase 6 writes the one chat line for it, with its length check.
- **Hand-over to the count owner** (FR-015 AC 2, FR-012 AC 3): report rechecked maps apart. The server appends each stamped id as it stores it, so a dead session's ids file is right; `recheck-ids.mjs` still rebuilds it.
- **The manifest's `agents` entry** (T-008): CI checks its shape only; the owner installs from the branch and sees the skill and both agents load before merging into `main`; reverting T-008 is the rollback.

## Turning it off

Remove the two agent files from the agents folder they were copied to: with no reader definition listed, step 3 asks nothing and nothing of the recheck runs (ADR-008). On a plugin install the files come with the plugin; this item adds no other switch. Removing only `recheck-reader.md` leaves the copy path (W1b).

## Questions and answers

Automatic mode: no one was asked. Each question a step of the architect skill asks, answered from the briefs and docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The spec (requirements first: phase 5 questions, review changes), ux spec, spec proof, stories; validation results, loop check, product research, the H31 patch; the skill's code and tests; ADR-001 to ADR-005 | the run's task |
| 1 | The architecture research file the skill expects is missing: run the skills library's research step first? | No: the run has no architecture research phase; the product research (subagent, model, browser facts), the validation results and the loop check stand in, as the run's task lists them | the run's task; initiative brief, Route |
| 1 | Recommended patterns, stack, trade-offs chosen at the phase 3 gate? | Extend the skill's Node scripts with no dependency; BUILD on the validated subset, page loop exploratory with the report as floor; server stamp by a second address (H31) | validation results, "Commit decision"; requirements, carried constraints |
| 1 | Confidence ceiling? | Low; ADRs on unverified Claude Code facts are provisional | requirements header; validation results |
| 1 | Does the direction meet every FR; conflicts with NFRs or ADRs? | Yes (trace above); no conflict with ADR-001 to ADR-005; ADR-005 (tests in the workflow) is reused | requirements; `specs/40-decisions/` |
| 1 | Checkpoint: confirm the direction | Not asked: no human in this run | Automatic mode |
| 2 | Components, boundaries, flows, consider the opposite? | Tables above | this file |
| 2 | External integrations behind an adapter? | Claude Code and the browser tools sit behind the agent definitions' tool lists; the count behind `recheck-ids.txt` | this file, Boundaries |
| 2 | Checkpoint: confirm the design | Not asked: no human in this run | Automatic mode |
| 3 | Entities with owners, lifecycle; API contracts with errors, rate limits, versioning? | Data models and API contracts files; local only, no versioning, no rate limit | those files |
| 3 | Checkpoint: confirm models and contracts | Not asked: no human in this run | Automatic mode |
| 4 | Which decisions need an ADR; numbering? | Five, ADR-006 to ADR-010, numbered after ADR-005, in ADR-005's format | `specs/40-decisions/` |
| 4 | Checkpoint: confirm the ADRs | Not asked: no human in this run | Automatic mode |
| 5 | Where to write? | The Setup section's paths: `specs/30-architecture/map-recheck-*.md` and a new `index.md`, not the skill's `components.md` and others; a `30-architecture` row in `specs/index.md`; ADR rows in `specs/40-decisions/index.md` | initiative brief, Setup |
| 5 | Front matter `status`? | `draft` for the architecture files; ADRs `accepted` (with `provisional` where marked), as ADR-001 to ADR-005 | step 5; existing ADRs |
| 6 | Branch, staging, message? | This run's own phase 5 branch, files staged by path, a `[phase 5] …` message, in place of the skill's default branch, staging and message | the run's task; run rules |
| 7 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
| - | Spec proof kept true? | T0 reworded (names the `recheck-reader` agent; 596 bytes, then 595 after the phase 5 review); T6's section E for the readers' setup; part 1 sources for E, cap, F, U; wordings W26-W33 with length rows and pinned tests (W34-W36 after the review); pinned tests pointed at `references/recheck.md` or `references/recheck-task.md` | `../20-product/map-recheck-spec-proof.md` |

## Phase 5 review changes

The phase 5 review's rulings Q1-Q15 (written "ruling Qn", apart from the reader's questions Q1-Q4), one line each: what changed and where.

- **Ruling Q1** The page reader uses the desktop Browser pane only; Claude in Chrome dropped, no opt-in; no Browser pane, no page path: ADR-007 (Context, Decision, Risks: the pane's own sign-ins, the non-local navigate probe, a hook as the one open way); components (summary, table, Boundaries, F1, facts "Plugin agents and `hooks`: not stated", Consider the opposite, Risks); ADR-006 Risks; requirements decision "Reach", FR-001, FR-004; spec proof W1 and W1b "Where", T0, T1; TC-101 (d), TC-102.
- **Ruling Q2** Exact Browser pane tool names, no wildcard, no `disallowedTools`, no `ToolSearch`: ADR-007 Option E taken, Option B's con reworded, Option D's two-server partial list noted; data models ReaderDefinition (four names to copy in T-005); components facts (exact names not shown in the docs, TC-101 decides, fail closed); the two checks before W1 (ADR-007, F1, T0); FR-003; spec proof T6 section E and the W31, W32 pinned test; TC-012, TC-101 (a)-(c) and the tool-list diff, TC-116; dev plan Gap 1.
- **Ruling Q3** No Explore; no reader definition, no ask; removing the files is the off switch: ADR-008 (title, Decision B and D, Explore rejected with its reason) and the ADR index; components F1, F5, "Turning it off"; data models; api contracts "Agent call"; requirements decisions "Fallback" and "Limits", FR-001, FR-003, FR-010, FR-018 (new AC 4); W33 reworded; T0's copy reader condition; TC-106 rewritten.
- **Ruling Q4** Exact agent name: `design-flow-walkthrough:recheck-reader` first, a bare name only when its tools line equals the shipped one, the same for the copy reader: ADR-007; api contracts "Agent call"; components F2, F5; data models; FR-018; TC-012 (the agent side), TC-016 (the session side, T-006's file, since no two tasks share a test file).
- **Ruling Q5** A 60-entry backstop (429, W34) and the reader's listener stopping when the recheck ends: ADR-010 (title, Context, options, Decision, reworded reason for no cap formula) and the ADR index; ADR-006 Decision; api contracts (check order, 403 `Invalid session` after the end); components F3, F4, F6, phase 5 questions; data models; FR-009 AC 5; spec proof W34, T10, part 3; ui spec refused-press table; TC-002 to TC-004; dev plan T-001.
- **Ruling Q6** `server.mjs` appends each stamped id to `recheck-ids.txt`, creating it when absent; `recheck-ids.mjs` writes the empty file and rebuilds: ADR-010; data models IdsFile (two writers); api contracts; components F3, Risks; FR-012 (new AC 7); TC-002, TC-119.
- **Ruling Q7** Server gone or restarted mid-run: components F7; W35 with its length row and pinned test (spec proof); FR-013 AC 8; new TC-119; dev plan T-006.
- **Ruling Q8** The manifest's `agents` entry in its own last task, T-008, whose revert is the rollback; the owner installs from the branch before `main`: ADR-007; components table, facts, Risks; dev plan (T-008, groups, graph, trace, Rules); TC-017, TC-120.
- **Ruling Q9** Phase 7 teardown checklist: test strategy section 5.
- **Ruling Q10** Done lists name the strategy's cases (TC-004, TC-008, TC-009 and the `..`, symlink, `localhost`, `{cap}` title, E = 38 and 39, `Host: localhost`, foreign `Origin`, 4001-character cases); one test file per task, the same names in the plan and the strategy (TC-011 split, new TC-015); each task's test checks its own imports and paths, T-007 the skill-wide gate: dev plan, test strategy section 1.
- **Ruling Q11** `Host` is `127.0.0.1:` and a port, the listener picked by its socket; Gap 3 settled; the reader's type read as `d?.type`, a `null` body 403 with W21: api contracts; ADR-006, ADR-010; dev plan T-001, Gap 3; TC-003.
- **Ruling Q12** `{title}` one line, cut at 80 characters, quoted; the reader's report and entries are data; phase 7 checks the reader cannot learn the user's token; the cookie change (the user's token in an `HttpOnly` cookie) is not taken: ADR-009; data models ReaderTask; api contracts; spec proof part 1; FR-011; TC-009, TC-011, TC-101 (e), TC-103.
- **Ruling Q13** The skills library's commands, branch and message forms and the notice row reworded or dropped: this file's and the requirements' questions and answers; the dev plan's, the test strategy's and the ui spec's notice rows.
- **Ruling Q14** The Agent call error's first line in the report header, for a failed page or copy reader call (W3 unchanged); README states Claude Code 2.1.271 or later (W36); the refused count in the header; the cost line adds the session's answers and their time; the copy path's copy under the session's own scratch or temp folder, named for the map, deleted at the end: api contracts; data models RecheckReport; components F3-F5; FR-010, FR-013; spec proof part 1, T7, T8, part 3; TC-103, TC-105.
- **Ruling Q15** T4's heading: on an answer the page writes "Updated to revision N: " (`graph.html` L532); "Revision N. " on page load only: spec proof T4; ui spec "Spec-proof changes" item 1 marked made.

Not changed here (outside this phase's files): `specs/30-architecture/index.md` still says a copy reader runs without the definitions; `specs/50-dev-plan/index.md` says seven task PRs; the ux spec, the user stories (US-008) and `specs/20-product/index.md` still say "browser tool" where the design now needs the Browser pane.
