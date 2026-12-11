---
title: "Components: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Components

**Confidence: Low**, the spec's ceiling. Decisions that rest on an unverified Claude Code fact are marked *provisional* (ADR-006, ADR-007, ADR-008). Requirements: [`../20-product/map-recheck-requirements.md`](../20-product/map-recheck-requirements.md); entities: [`map-recheck-data-models.md`](map-recheck-data-models.md); interfaces: [`map-recheck-api-contracts.md`](map-recheck-api-contracts.md); decisions: ADR-006 to ADR-010 in [`../40-decisions/`](../40-decisions/index.md).

On yes, the session runs `recheck-ids.mjs`, builds the reader's task with `recheck-task.mjs` and starts one reader from a shipped agent definition. The page reader reads the model at its state address, then walks the page on its own port, where the server stamps its entries and refuses all but `explain` and `note`. At the end the session rebuilds the ids file, saves the report and posts the summary. `graph.html`, `feedback.mjs` and `publish.mjs` do not change.

## Components

| Name | Responsibility | Inputs | Outputs | Dependencies |
|---|---|---|---|---|
| `SKILL.md` step 3, item 4 (changed) | Ends step 3's message with W1 or W1b once a map, and says only a yes starts the recheck | the folder (`recheck-ids.txt`?), the session's tools and agent list, cloud or not | the ask line (T0, T1) | `references/recheck.md` (on yes) |
| `references/recheck.md` (new) | The session's procedure on yes: pick the path, start, handle reader entries, end, and the forms W2, W3, W5, W12-W17, W19, W20, W22-W25, T7, T8 | the session's state | Agent call, chat lines, `recheck-report.md` | the three scripts below, `snapshot.mjs`, `feedback.mjs`, `publish.mjs` |
| `references/recheck-task.md` (new) | The two task templates (page, copy), with W4, W6-W11, W18, Q1-Q4, the reader rules and the report form | - | template text | none |
| `live/recheck-task.mjs` (new) | Prints the filled task; counts E, cap, F, U | `<folder>/model.json`, the reader's address or the copy path | ReaderTask on stdout; `cap()`, `counts()` | `model.mjs` (`snapshot`), `references/recheck-task.md` |
| `live/recheck-ids.mjs` (new) | Rebuilds `recheck-ids.txt` from the stamps | `<folder>/feedback.ndjson` | IdsFile, W28 | `model.mjs` (`readFeedback`) |
| `live/server.mjs` (changed) | Serves the page on two listeners; stamps reader entries; refuses reader types other than `explain` and `note` | HTTP from the user's tab and the reader's tab | FeedbackEntry lines, W21, W26, W27 | `model.mjs`, `graph.html` |
| `agents/recheck-reader.md` (new) | Starts the page reader with browser tools and tool search only, on Sonnet, in the background, without CLAUDE.md | Agent call | a reader subagent | Claude Code; the Browser pane or Claude in Chrome |
| `agents/recheck-copy-reader.md` (new) | Starts the copy reader with `Read` only, same settings | Agent call | a reader subagent | Claude Code |
| `.claude-plugin/marketplace.json` (changed) | Lists the two agent files in the plugin's `agents` | - | plugin agents `design-flow-walkthrough:recheck-reader`, `…:recheck-copy-reader` | the agent files |
| `README.md` (changed) | One line: a copy install adds the two agent files for the page path (W33) | - | - | - |
| Tests (new and changed) | CI checks of the server's two listeners, both scripts, the agent files, the manifest, the wordings | the files above | pass or fail | Node 22 runner (ADR-005) |

Actors, not components: the **session** (answers on the page, writes the folder's files), the **page reader** and the **copy reader** (subagents, read only), the **user**, the **count owner**.

Unchanged: `live/graph.html` (the page reads its token from its address and calls its own origin, L147, L477, L533; a 403's `error` already shows in the line under the note box, L480), `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs`, `.github/workflows/test.yml`. So the design triggers none of the hand checks H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75).

Dependencies run one way: the procedure calls the scripts; the scripts read `model.mjs` and the template; the server reads `model.mjs` and `graph.html`; nothing imports the procedure or the agent files.

## Boundaries

1. **Public surface.** The ask in `SKILL.md`; HTTP on the two listeners (the page, `/api/state`, `/api/feedback`); the CLIs of `server.mjs`, `recheck-ids.mjs`, `recheck-task.mjs`; the files `recheck-ids.txt` (read by the count) and `recheck-report.md`; the two agent types.
2. **Inside the skill folder.** Session-side: `SKILL.md`, `references/recheck.md`, the scripts. Reader-side: `references/recheck-task.md` (only through `recheck-task.mjs`), the agent files. The reader never sees the session's procedure, a folder path or a script name.
3. **Outside our control.** Claude Code: the Agent tool, how it loads and limits agent definitions, the agent list, background running. The browser tools (the desktop Browser pane, Claude in Chrome) and the user's browser. The change-detail count (outside this repo). Each sits behind the agent definition's tool list or a file the count reads.

## Data flows

**F1. The ask, then no.** Step 3's message ends with W1 when the session has a browser tool, lists an agent type ending in `recheck-reader`, and is not in the cloud; else W1b. A no, another subject or an unclear reply: nothing runs, no file (NFR-004).

**F2. Yes, page path.**
1. `recheck-ids.mjs <folder>` writes the empty `recheck-ids.txt` (FR-012 AC 6).
2. `recheck-task.mjs <folder> <READER_URL>` prints the task: both addresses, title, mode, flows, steps, E, cap, F, U.
3. Agent call: the `…recheck-reader` type, `model: "sonnet"`, prompt = that output. It returns at once (background).
4. W2 in chat; the review goes on.

**F3. A reader question.** The reader opens a tab on its own port, reads `/api/state` once (pass 1), walks the flows (pass 2), types W4 + reason + question and presses one button. The reader listener stores the entry with `sender: "recheck"` (or 403 W21 for another type, logged W27). Monitor prints `NEW`; the session runs `feedback.mjs pending`, sees the stamp, answers user entries first, writes `explain` (and a text fix where needed), publishes with a W13 note, answering all waiting reader entries in one revision where it can (FR-011). The reader re-reads the panel, at most 10 times, until "Claude explains" shows.

**F4. The end.** The reader closes its tab and returns its report. The session closes any tab left on the reader's port (where its browser tool lists tabs), runs `recheck-ids.mjs`, writes `recheck-report.md` (header, the report word for word, answers), posts T8.

**F5. Copy path.** No browser tool, no reader definition, the cloud, an Agent call error, or the reader's W11: `recheck-ids.mjs`; `snapshot.mjs <folder> <copy>` with `<copy>` outside the folder (the session's scratch or temp folder); `recheck-task.mjs <folder> --copy <copy>`; Agent call with the `…recheck-copy-reader` type, else `Explore`; W3 with its reason. The report's C list is answered in one revision with a W13 note (FR-010); in the cloud, `model.json` is changed and validated, the snapshot rebuilt and republished to the same Artifact link (`SKILL.md`, "In a cloud session"). The ids file stays empty.

**F6. Stopped.** "done" or "stop recheck": the session stops the reader (TaskStop), closes its tab by port, runs `recheck-ids.mjs`, saves what it has (W19), answers waiting reader entries, posts T8 M4 or M5.

Nothing is queued or cached beyond what exists: the log is the queue, Monitor the notice, `publish.mjs` the answer.

## The phase 5 questions

| Question | Answer | Where |
|---|---|---|
| Second token or second port | a second port with its own `recheck-` token: separate origin, so the reader's stored view and tab never mix with the user's | ADR-006 |
| How the reader's setup is shipped | two agent definitions in the skill folder, listed in the plugin's `agents`; allowlisted tools, `model: sonnet`, `background: true`, `omitClaudeMd: true` | ADR-007 |
| What an install by copy gets | the agent files come with the folder; added to an agents folder they give the page path; without them W1b, and the copy path read by Explore on Sonnet | ADR-008 |
| Page reader reads the model with no shell and no path | `GET /api/state` at its own address (checked here: the Browser pane's page-text tool returned the state's JSON on a scratch copy of the cart map) | F3; api contracts |
| Copy reader's one path | `recheck-task.mjs --copy` puts the copy's path in the task and refuses a path inside the map folder | ADR-009 |
| `recheck-ids.mjs` interface | `node recheck-ids.mjs <folder>`: stamps in, `recheck-ids.txt` out; run before the Agent call (empty) and at the end (rebuilt) | ADR-010; api contracts |
| The stamp's place | `sender: "recheck"` after `revision`, before `text`; set by the reader listener only | ADR-010; data models |
| `feedback.mjs pending`, `publish.mjs` | unchanged: `pending` prints the whole entry, stamp included; `publish.mjs` acknowledges stamped ids like any | ADR-010 |
| Refusals | the reader listener allows `explain` and `note`; any other type 403 with W21, nothing stored | ADR-010 |
| Server-side cap (ux 4) | not built: the server does not know E at the start, a fixed 20 binds only maps of 39 elements or more; FR-007 AC 2 checked on the stamps in phase 7; revisit if a run goes past its cap | ADR-010 |
| Logging refused presses (ux 5) | one stdout line W27 per refusal; not in `feedback.ndjson`; the report does not count them (no change to T6-T8) | ADR-010 |
| Counting presses (ux 6) | confirmed: a press counts when the server stored it ("Sent."); 400, 403, 409 store nothing and do not count | ADR-010 |
| U in the task | counted by `recheck-task.mjs` (`counts()`), with E, cap and F; cart: E 19, cap 10, F 9, U 5 | ADR-009 |
| Who closes a stopped reader's tab (ux 2) | the session, by the reader's port, where its browser tool lists tabs with their address (the Browser pane does); else it stays and can only send stamped `explain` and `note` | ADR-006; F6 |
| A tool setup that refuses a navigate with no tab id or a front tab (ux 1) | only whole tools can be left out (a specifier removes the whole tool; plugin agents ignore hooks): `tabs_select` is left out; "pass the tab id" stays in the task | ADR-007 |
| The cloud ask (requirements 4) | W1b last in the message with the Artifact link; a yes runs F5; the copy goes in the session's scratch folder; `recheck-ids.txt` (empty) and `recheck-report.md` go in the output folder next to `model.json`; answers in one revision, the Artifact republished | F5 |
| The reader address line's format (requirements 3) | `READER_URL http://127.0.0.1:{port}/?token=recheck-{random}`, line 2 of the server's output (W26) | data models |
| `graph.html` | unchanged; no hand check triggered | Components |

Reader rule 2 of the ux spec ("leave the view as found") protected the user's stored view; with the reader on its own origin it cannot touch it, so the task drops the rule and phase 6 writes rules 1 and 3-6.

## Claude Code facts relied on

Docs read 2026-12-11: sub-agents (`code.claude.com/docs/en/sub-agents`), plugins reference (`/en/plugins-reference`), skills (`/en/skills`), plugin loading (`/en/plugins/loading`).

| Fact | Status | Source |
|---|---|---|
| A plugin's `agents` field takes `.md` paths inside the plugin root, starting `./`; it replaces the default `agents/` scan | verified | plugins reference, "Fields", "Path rules" |
| A marketplace entry with no `plugin.json` is the manifest | verified | plugins reference, "Marketplace entries and the manifest" |
| Plugin agents are named `<plugin>:<agent>` | verified | plugins reference, `name`; this session's agent list |
| Agent frontmatter `tools` (allowlist), `disallowedTools`, `model`, `background`, `omitClaudeMd` | verified | sub-agents, "Frontmatter reference" |
| Plugin agents ignore `hooks`, `mcpServers`, `permissionMode` | verified | sub-agents, "Choose the subagent scope" |
| `tools` takes `mcp__<server>__*` | verified | sub-agents, "Restrict which tools a subagent can use" |
| A `tools` list that resolves to nothing: the Agent call errors | verified | same |
| A `tools` list that resolves only in part | not stated | - |
| Subagents inherit the session's MCP tools; a background one keeps every MCP tool, `Read`, `ToolSearch`, and also Bash, Edit, Write | verified | sub-agents, "Available tools" |
| A per-call `model` alias wins over the definition; `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` blocks it | verified | sub-agents, "Choose a model" |
| Subagents start in the background by default; `background: true` keeps one there when Claude asks to wait | verified | sub-agents, "Run subagents in foreground or background" |
| `background: true` with `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`, `-p` or the Agent SDK | not stated | - |
| Explore has Bash and MCP tools, no Edit, Write or NotebookEdit, and starts without CLAUDE.md | verified | sub-agents, "Built-in subagents" |
| Agent definitions load from managed settings, `--agents`, `.claude/agents/`, `~/.claude/agents/`, plugins | verified | sub-agents, "Choose the subagent scope" |
| A skill folder with `.claude-plugin/plugin.json` loads as `<name>@skills-dir` with its agents | verified | skills, "Choose where skills load"; plugin loading |
| How the skill itself is named under such a plugin | not stated | - (ADR-008, Option A not taken) |
| A skill's text may tell Claude to call the Agent tool with a type | not stated in the docs; done today (`SKILL.md` L26) and in the loop check | - |
| Deferred MCP tools in a subagent need `ToolSearch` | not stated | - |
| `ToolSearch` lets a subagent call a tool outside its `tools` list | not stated | phase 7 |
| `omitClaudeMd` needs Claude Code v2.1.271 or later; managed policy files still load | verified | sub-agents, "Frontmatter reference" |
| `omitClaudeMd` also drops the memory index | not stated | - |
| A `memory` field adds Read, Write and Edit to a subagent | verified | sub-agents, "Enable persistent memory" |
| `browser_batch` runs the server's other tools by name | observed in this host's tool description; not in the docs | - |
| Subagents can use the desktop Browser pane | not stated; observed (phase 3 readers, inherited tools) | - |
| A subagent with an allowlisted Browser pane | not run | phase 7 |
| The Browser pane's page-text tool returns `/api/state` as text | observed here once, scratch cart copy | this phase |
| The Browser pane lists each tab with its address (token hidden) | observed here | this phase |
| The browser tool names `mcp__Claude_Browser__*`, `mcp__claude-in-chrome__*` | observed in this host's tool list; not in the docs | - |
| Claude in Chrome opens `127.0.0.1` | not checked | phase 7 |
| The Read tool reads a 20,000-character line whole | observed here once | this phase |

Not Claude Code: browser storage is kept per origin, and the port is part of the origin (web platform rule); ADR-006 rests on it.

## Requirements trace

| Requirement | Met by |
|---|---|
| FR-001, FR-014, FR-018 AC 1 | `SKILL.md` item 4 (T0) |
| FR-002 | `recheck.md` (Agent call), `recheck-task.mjs`, the agent files. AC 4: `SKILL.md` points on yes to `recheck.md`, which runs `recheck-task.mjs` on `recheck-task.md`; the task text is in no file `SKILL.md` loads before a yes |
| FR-003, FR-018 | the agent files' tool lists; ADR-007, ADR-008 |
| FR-004 | server's reader listener (W26); `recheck.md` (W11 to F5) |
| FR-005, FR-006, FR-008 | `references/recheck-task.md` |
| FR-007 | `recheck-task.mjs` `cap()`; the task; W2 |
| FR-009, NFR-005, NFR-006 | `server.mjs`; ADR-006, ADR-010 |
| FR-010, FR-017 | `recheck.md` copy path; `recheck-task.mjs --copy`; `snapshot.mjs` |
| FR-011, FR-013, FR-015, FR-016 | `recheck.md` |
| FR-012 | `recheck-ids.mjs` |
| NFR-003 | T0: 2 lines, 596 bytes, 149 tokens |
| NFR-007 | no dependency; tests in the workflow (ADR-005) |

## Consider the opposite

| Decision | Two reasons it could be wrong |
|---|---|
| Second port (ADR-006) | A reader that navigates the user's front tab moves it to the reader's port, worse than a shared origin's settings. Some browser tools list tabs without addresses, so the port does not help close them. |
| Two agent definitions (ADR-007) | Two more entries, with their tool lists, in every session's agent list may cost more than the skill's own 150 tokens. The allowlisted Browser pane may not work in a subagent at all, leaving only the copy path. |
| Copy path by Explore on a copy install (ADR-008) | Explore has a shell, the very tool H24 showed a reader misuses. Most installs may be copies, so the owner's page path may rarely run. |
| Task built by a script (ADR-009) | The template's Markdown layout ties two files to one script; an edit to one breaks the run. Counts the session could give from the map's text may be fine on small maps. |
| No server cap, a log line for refusals (ADR-010) | A runaway reader ties the session up to its 10-re-read bound per press. A log line on the server's output is read by nobody unless phase 7 does. |
| `/api/state` for pass 1 | A real map's state may pass a browser tool's default text limit (50,000 characters on the Browser pane), and the reader reads only part. The JSON carries every field, so the reader may ask about the format, not the design. |

## Risks and open items

- **Read sizes** (phase 9): the cart's state is 7,564 bytes; at about 400 bytes an element, a 115-element map is about 46 KB, near the Browser pane's 50,000-character default. The copy is 81 KB on the cart, 74 KB of it page code. The task tells each reader to read the whole text and to raise the tool's limit or read in parts when cut; "Change details read: o of F" shows a short read.
- **Agent list cost** (phase 7): measure the two entries' size in a session's agent list.
- **Allowlisted Browser pane, partial `tools`, `ToolSearch`** (phase 7): the page path's first run tells; an Agent call error runs F5.
- **Browser automation servers**: left out of the page reader's tools (ADR-007); add one by exact tool names if wanted.
- **Cart counts** (checked here on the example model): flows 2, steps 10, E 19, cap 10, F 9, U 5 with each step's main arrow only (4 if `also` arrows counted).
- **A dead session's empty ids file**: rebuilt by anyone with `recheck-ids.mjs`; the count owner runs it before a count (hand-over).
- **Hand-over to the count owner** (FR-015 AC 2, FR-012 AC 3): report rechecked maps apart; run `recheck-ids.mjs` before a count.

## Questions and answers

Automatic mode: no one was asked. Each question a step of the architect skill asks, answered from the briefs and docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The spec (requirements first: phase 5 questions, review changes), ux spec, spec proof, stories; validation results, loop check, product research, the H31 patch; the skill's code and tests; ADR-001 to ADR-005 | the run's task |
| 1 | `specs/10-research/arch-research.md` is missing: run `/arch-research` first? | No: the run has no architecture research phase; the product research (subagent, model, browser facts), the validation results and the loop check stand in, as the run's task lists them | the run's task; initiative brief, Route |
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
| 6 | Branch, staging, message? | `phase/map-recheck/architect`, staged by path, `[phase 5] architect …`, in place of `phase/architect`, `git add -A` and `[architect] …` | the run's task; run rules |
| 7 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
| - | Telegram notice | Skipped: Telegram is not connected in this session | initiative brief, Setup |
| - | Spec proof kept true? | T0 reworded (names the `recheck-reader` agent; 596 bytes); T6's section E for the readers' setup; part 1 sources for E, cap, F, U; wordings W26-W33 with length rows and pinned tests; pinned tests pointed at `references/recheck.md` or `references/recheck-task.md` | `../20-product/map-recheck-spec-proof.md` |
