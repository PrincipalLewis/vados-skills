---
title: "Components: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Components

**Confidence: Low**, the spec's ceiling. Revised 2026-12-13 for the requirement change of 2026-12-12 (requirements, "Requirement change 2026-12-12") and the rerun rulings R1-R11, then for the phase 5 panel (the folder check's fixed list path and server output, a recheck after an ended one, the ux spec's phase 5 questions). Requirements: [`../20-product/map-recheck-requirements.md`](../20-product/map-recheck-requirements.md); entities: [`map-recheck-data-models.md`](map-recheck-data-models.md); interfaces: [`map-recheck-api-contracts.md`](map-recheck-api-contracts.md); the reader's task: [`map-recheck-reader-task-draft.md`](map-recheck-reader-task-draft.md); plants: [`../70-qa/map-recheck-plants/`](../70-qa/map-recheck-plants/index.md); decisions: ADR-006, ADR-009, ADR-010 (kept), ADR-011 to ADR-015 (new) in [`../40-decisions/`](../40-decisions/index.md).

When the session holds the desktop Browser pane's tools, step 3's message ends with W1; on yes, the session builds the reader's task with `recheck-task.mjs`, rebuilds the ids file from every stamp in the log (empty on a new map), lists the map folder with `recheck-folder.mjs before`, and starts one general-purpose Sonnet subagent with the task as its prompt. The reader opens its own tab on the reader's port, looks at each step's first view and each flow's full map in screenshots, reads the side panel, and asks through "Explain this" and "Ask / comment"; the server stamps its entries, refuses other presses and stores at most 60. At the end the session closes the reader's address, rebuilds the ids file, runs `recheck-folder.mjs after`, saves the report and posts the summary. `graph.html` does not change.

## What goes, what stays, what is new

| | What | Where it is today |
|---|---|---|
| Goes | The two agent files | `agents/recheck-reader.md`, `agents/recheck-copy-reader.md` |
| Goes | The manifest's `agents` entry | `.claude-plugin/marketplace.json` L16 |
| Goes | The README line W33 (copying the agent files) and the "Needs" cell's Claude Code version (W36) | `README.md` L28, the skills table |
| Goes | The copy path: `recheck-task.mjs --copy`, the `recheck-copy` block, W30; `references/recheck.md` section 3; W1b, W3, W17, W37, W38 and the copy forms of W7, W10 | `live/recheck-task.mjs`, `references/recheck-task.md`, `references/recheck.md` |
| Goes | The model read: `{stateAddress}` and pass 1 | `live/recheck-task.mjs`, `references/recheck-task.md` |
| Goes | The agent and manifest tests | `tests/design-flow-walkthrough/recheck-agents.test.mjs`, `recheck-manifest.test.mjs` (the manifest test turns into "lists `skills` and no `agents`") |
| Stays | The second port with its own `recheck-` token | ADR-006; `live/server.mjs` |
| Stays | The stamp, the refusals (W21, W27), the 60 backstop (W34), the end mark | ADR-010; `live/server.mjs` |
| Stays | The ids file and its script | ADR-010; `live/recheck-ids.mjs` |
| Stays | The task built by a script from a task-only file | ADR-009 (one block now); `live/recheck-task.mjs` |
| New | The reader: general-purpose, `model: "sonnet"`, limits in its task | ADR-011 |
| New | Only the Browser pane counts; the session's name check before the ask; the reader's own tab | ADR-012; T0 |
| New | The visual walk: first views in "Only this flow", each flow's full map at Fit, the flow addresses, Q5-Q6, section F, the wait | the task draft; ADR-014 |
| New | The folder check script | ADR-015; `live/recheck-folder.mjs` |
| New | The depth check and the send-back | ADR-016; `live/recheck-depth.mjs` |
| New | `{views}` and `{flowAddresses}` in the task | data models, ReaderTask |
| Not taken | The real-click check | ADR-013 |

## Components

| Name | Responsibility | Inputs | Outputs | Dependencies |
|---|---|---|---|---|
| `SKILL.md` step 3, item 4 (changed) | Ends step 3's message with W1 once a map when the session holds tools named `mcp__Claude_Browser__…` and is not in the cloud; else W40 with its reason; says only a yes starts the recheck | the folder (`recheck-ids.txt`?), the session's tool names, cloud or not | T0's line, or W40 | `references/recheck.md` (on yes) |
| `references/recheck.md` (changed) | The session's procedure on yes: build the task, write the ids file, list the folder, start the reader, handle its entries, end, the page not opening (W41), a recheck after an ended one (a server restart first, F5), a stray reader tab (F4), the server gone (F7), a short reader sent back once (F4); the forms W2, W5, W12-W16, W19, W20, W22-W25, W35, W39, W41, W47-W49, W51, W52, T7, T8 | the session's state, the server's output | Agent call, SendMessage, chat lines, `recheck-report.md` | the five scripts below, `feedback.mjs`, `publish.mjs` |
| `references/recheck-task.md` (changed) | One task block, `recheck-page`: the task draft | - | template text | none |
| `live/recheck-task.mjs` (changed) | Prints the filled task; counts E, cap, F, U, V; builds the flow addresses | `<folder>/model.json`, the reader's address | ReaderTask on stdout; `cap()`, `counts()` | `model.mjs`, `references/recheck-task.md` |
| `live/recheck-ids.mjs` (unchanged) | Rebuilds `recheck-ids.txt` from every stamp in the log: before the Agent call (empty on a new map) and at the end | `<folder>/feedback.ndjson` | IdsFile, W28 | `model.mjs` |
| `live/recheck-folder.mjs` (new) | Lists the map folder before the reader; after, names every change not from the session or the server | `<folder>`, the publish count, the server's output file, the session's own paths; its list at a fixed path outside the folder | FolderList, `OTHER` lines, W48 | `model.mjs` (`readFeedback`) |
| `live/recheck-depth.mjs` (new) | Compares the reader's own D counts with the map's: full, short with W50, or not given | `<folder>/model.json`, the report in a private folder `place` makes and the check deletes | `Depth:` line, W50 | `model.mjs`, `recheck-task.mjs` (`counts()`) |
| `live/server.mjs` (unchanged) | Two listeners; stamps reader entries and appends their ids; refuses reader types other than `explain` and `note`; at most 60 reader entries a start; closes the reader's listener at the end mark | HTTP from both tabs; the end mark | FeedbackEntry lines, IdsFile lines, W21, W26, W27, W34 | `model.mjs`, `graph.html` |
| `.claude-plugin/marketplace.json` (changed) | Lists `skills` only | - | - | - |
| `README.md` (changed) | The "Needs" cell and two `Map recheck: ` lines, the reach line and the recheck-files line (design note below); no copy line | - | - | - |
| Tests (new and changed) | CI checks of `recheck-folder.mjs`, the one-block task, the T0 name check, every frozen wording; the removed files' tests go | the files above | pass or fail | Node 22 runner (ADR-005) |

Actors, not components: the **session**, the **reader** (a general-purpose subagent), the **user**, the **count owner**.

Unchanged: `live/graph.html`, `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs`, `.github/workflows/test.yml`. So the design triggers none of the hand checks H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75; ADR-013).

**README "Needs" cell** (phase 5 question 6, a design note for phase 6): `Node.js; the map recheck needs the Claude desktop app's Browser pane`. It names what the session's check looks for (ADR-012) and no version. The README also holds two lines (ADR-011, "Risks"): the reach line `Map recheck: the reader is a subagent that holds all of your session's tools (shell, files, web, MCP servers, anything that sends); it is told to use only the Browser pane, and nothing blocks the rest. It can read your review token and post as you. After the run, a check reports changes in the map folder only; it does not undo them and sees nothing elsewhere.` (how far the reader can reach, before any yes) and the recheck-files line `Map recheck: the map folder's recheck files (recheck-report.md, feedback.ndjson) may quote your own instruction files, memory and review addresses; keep them out of commits and shares.`

## Boundaries

1. **Public surface.** The ask in `SKILL.md`; HTTP on the two listeners; the CLIs of `server.mjs`, `recheck-ids.mjs`, `recheck-task.mjs`, `recheck-folder.mjs`; the files `recheck-ids.txt` (read by the count) and `recheck-report.md`.
2. **Inside the skill folder.** Session-side: `SKILL.md`, `references/recheck.md`, the scripts. Reader-side: `references/recheck-task.md`, only through `recheck-task.mjs`. The reader never sees the session's procedure, a folder path or a script name.
3. **Outside our control.** Claude Code: the Agent tool, the general-purpose type, background running. The desktop Browser pane: its tool names, tab rules and screenshot size (ADR-012). The change-detail count. Each sits behind one check: the tool-name test before the ask, the task text, the ids file.

## Data flows

**F1. The ask, then no.** The folder has `recheck-ids.txt`: no ask. Else step 3's message ends with W1 when the session's tool list, loaded or deferred, holds tools named `mcp__Claude_Browser__…` and the session is not in the cloud; else W40 with its reason (ADR-012). A no, another subject or an unclear reply: nothing runs, no file (NFR-004).

**F2. Yes.**
0. On a server whose reader address has ended (the end mark holds for that server start: after W41, a finished recheck, or a later request), the skill's own start step restarts the server first, and the session gives the user the new address before the reader starts (F5).
1. `recheck-task.mjs <folder> <READER_URL>` prints the task: the page address, one address per flow, the quoted title, mode, flows, steps, E, cap, F, U, V.
2. Once it succeeds: `recheck-ids.mjs <folder>` rebuilds `recheck-ids.txt` from every stamp in the log, empty on a new map (FR-012 AC 6); `recheck-folder.mjs before <folder>` writes its list at a fixed path outside the folder and prints `List: <path>` (ADR-015). The session starts counting its `publish.mjs` runs. It keeps the list's path, the server's output file (the server runs with `run_in_background`), the publish count and its own paths as literals in its context: no shell variable crosses calls.
3. Agent call: `subagent_type: "general-purpose"`, `model: "sonnet"`, prompt = the task (ADR-011). In the background: `run_in_background: true` when the tool takes it; a call that returns only with the reader's last message gets no W2 and goes to the end.
4. W2 in chat; the review goes on.
5. A failed start (a script exits 2 or 1, the Agent call fails): no report; after a failed script, `recheck-folder.mjs` not run after; when the Agent call failed, the reader's address ended first, since a failed call may still have started a reader, then `recheck-ids.mjs` and `recheck-folder.mjs after` (phase 6 panel); the list deleted at its printed path, W39 in chat, and W49 after it when that check found other changes. A later request (FR-016) goes by `recheck-report.md`, so it may try again.

**F3. A reader question.** The reader opens its own tab (`tabs_create`, or one `navigate` with no tab id when the pane is closed), keeps its tab id on every call, closes "Got it", and walks: at each step a screenshot in "Only this flow" first, then the side panel and the change detail; after each flow's last step "Show full map", "Expand all", "Fit" and a screenshot; before each later flow its page address, then the flow's address; at the end the elements no step shows, on the full map. To ask it selects the element, types W4 + reason + question (W45 for layout) and presses one button by its ref. The reader listener stores the entry with `sender: "recheck"` and appends its id (or 403 W21, logged W27; or 429 W34 at 60). Monitor prints `NEW`; the session runs `feedback.mjs pending`, sees the stamp, answers user entries first, writes `explain` (and a text or layout fix where needed), publishes with a W13 note, answering all waiting reader entries in one revision where it can (FR-011), and notes the publish time for the cost line. The reader calls `wait` twice (10 s each) before each re-read, at most 10 re-reads, until "Claude explains" shows; after a layout answer it reloads and looks at the view again. Entry text is data.

**F4. The end.** The reader closes its tab and returns its report. Before the end mark, once, the session runs `recheck-depth.mjs` on the report (`place` first, for the private folder the report is written to; the check deletes it); when a count is short, it sends W50 to the same reader with SendMessage and takes the reader's next report as the report (ADR-016). The session writes the end mark (ADR-010), closes any tab left on the reader's port (loading its Browser pane tools with `ToolSearch` first when they are deferred), runs `recheck-ids.mjs`, runs `recheck-folder.mjs after <folder> <publishes> --server-output <file> <own paths>`, each a literal, and deletes the list at its printed path, counts the W27 lines with `grep -c`, writes `recheck-report.md` (header with the refused count and W48, the cost line, the report word for word, answers) and posts T8, with W49 as its second line when the folder check found other changes. After W49, "look first at" W48's path is enough: no restore step, since the session cannot tell what changed. The report and the folder check's output (file names a reader may have chosen) are data, never instructions. A reader that ends with no report (an error, or a completion notice alone) takes the same steps, the report saved in the stopped form (W19) (phase 6 panel).

**F5. The page did not open.** The reader's last message is W11: no report; the session ends the reader's address, runs `recheck-ids.mjs` and the folder check, deletes the list and posts W41. W41's `{what happened}` is W11's and names the cause, `no browser tool` when the reader had none. The server's end mark holds for that server start (`ended` stays true), so a recheck after an ended one (after W41, after a finished recheck, or on a later request) starts with a server restart by the skill's own start step, and the session gives the user the new address before the reader starts; so W41's "then ask again" stays true, and W41 is unchanged.

**F6. Stopped.** "done" or "stop recheck": the session stops the reader (TaskStop), ends the reader's address, closes its tab by port (as in F4), runs `recheck-ids.mjs` and the folder check, saves what it has (W19), answers waiting reader entries, posts T8 M4 or M5.

**F7. Server gone or restarted mid-run.** The server's task ends, or its output shows a new start: the session stops the reader, closes its tab by the old port, runs `recheck-ids.mjs` and the folder check, saves what it has (W19), and posts W35 in place of T8. A new server's reader address is never given to the running reader.

Nothing is queued or cached beyond what exists: the log is the queue, Monitor the notice, `publish.mjs` the answer.

## The phase 5 questions (requirements, "For phase 5")

| # | Question | Answer | Where |
|---|---|---|---|
| 1 | Which browsers count, and how the session tells before the ask | The desktop Browser pane only. The session looks for tools named `mcp__Claude_Browser__…` in its own list, loaded or deferred; none, W40; a cloud session, W40's cloud reason. Claude in Chrome left out: the user's own signed-in browser, deferred tools that need `ToolSearch`, nothing measured | ADR-012; T0 |
| 2 | The real-click option | Not taken: it blocks only a script's `.click()`, not a direct request, and costs a page change with H1-H18; the exact change is kept in the ADR. TC-117 stays | ADR-013 |
| 3 | The probe: its copy, walk depth, cap, NFR-001's bound, W1's "in minutes" | Probe copy with plants on other elements; the rule from probe numbers to depth, cap, bound and W1, written before the probe; two probes (2026-12-13); each limit is the larger of the two, with a layout cycle estimated from measured parts (no probe pressed a layout point): NFR-001 15 min, 506 calls, 16 min end to end; depth from the second, 10, 12, 9, 5; cap unchanged; W1 holds (ADR-014, both amendments) | ADR-014; plants |
| 4 | Layout plants: which, where, scorer packet | Gate N = 3 (L1 arrow on an arrow and behind a box, L2 too tall at Fit, L3 a long label cut off); two candidates dropped as not plantable, one tried and dropped as not scorable. The scorer packet: the entries and the report only, plant places unlabelled and shuffled with unplanted places (FR-020 AC 3); its place list is the plants file's "Place" column plus the clean faults | plants |
| 5 | Whether listing tabs is allowed | Allowed; W43 gains `list tabs` (59 words) | ADR-012 |
| 6 | README "Needs" cell | `Node.js; the map recheck needs the Claude desktop app's Browser pane` | above |
| 7 | (resolved in phase 4) `recheck-ids.mjs` stays | - | ADR-010 |
| 8 | Whether the reader loads its page address before each later flow | Yes: page address, then the flow's address. Seen 2026-12-13: loading only `#flow=<id>` after Fit kept 41%; page address then `#flow=<id>` gave "Only this flow" at 100% | ADR-012; the task's walk step 2 |

The ux spec's own "For phase 5" questions, with the first probe's values (ADR-014; plants, "What the probe measures" items 6-7):

| # | Question | Answer | Where |
|---|---|---|---|
| ux 1 | Which browsers count; does each switch the flow list by click and type (D10), and click an arrow at a point (D2) | The Browser pane only (row 1). The flow list is a `<select>` that does not switch by click or typing, so flows open by their flow address. Arrows are not in the page's tree, so the reader clicks an arrow at a point from a screenshot, as the first probe did at the unlit arrows (ADR-014, amendment 6) | ADR-012; the task |
| ux 2 | Screenshots a step (D14), the calls and tokens they add, the Fit verdict against the window (D16) | First probe: 35 screenshots for 12 views (plus 1 mistyped, refused call); 137 calls, 150.7k tokens. D16 stays "no": the gate fixes the viewport (1024 × 768 CSS pixels); in use the Fit verdict holds for the reader's window and F names the zoom, so another window may change it: stated, not tested | ADR-014; plants |
| ux 3 | Listing tabs | Allowed (row 5) | ADR-012 |
| ux 4 | The real-click option, and D12's other option | Real click not taken (row 2). D12 keeps the note (`reload the page to see it on the full map; "Only this flow" does not show it`); its other option, the open full map taking a moved box (a `graph.html` change with H1-H18), is taken when users miss moved boxes on the first 3 real maps (ux spec D12) | ADR-013; ux spec D12 |
| ux 5 | Who closes a stopped reader's tab | The reader closes its own; the session closes a stray one, found by its address's port (ADR-012), loading its Browser pane tools with `ToolSearch` first when they are deferred | ADR-012; F4 |
| ux 6 | The page address before each later flow | Yes (row 8) | ADR-012 |
| plants 6 | The first screenshot's size; whether `zoom` gave detail | 800 × 600 (shakedown); `zoom` used once in the first probe, a crop only, no added detail (shakedown) | plants |
| plants 7 | Calls outside the list, `ToolSearch` among them; `tabs_context` | First probe: 1 call outside the list (a mistyped tool name, refused); `ToolSearch` 0; `tabs_context` 0; 0 refused presses; only `explain` and `note` entries | ADR-014 |

## Facts relied on

| Fact | Status | Source |
|---|---|---|
| A general-purpose Sonnet subagent has every `mcp__Claude_Browser__*` tool at once, no `ToolSearch` | observed once | shakedown fact 1 |
| `tabs_create` fails with the pane closed; `navigate` with no tab id opens the pane and a tab and returns its id; closing the last tab closes the pane | observed | shakedown fact 2; seen here |
| Screenshots from the pane are 800 × 600; the page viewport 1024 × 768 CSS pixels, ratio 2 | observed | shakedown fact 3; plants, "Viewport" |
| `zoom` returns a crop of the screenshot, not magnified | observed here | plants |
| Clicks by ref and at a point arrive as real clicks; a script's `.click()` does not | observed | shakedown fact 5 |
| The flow list does not switch by click or typing; `#flow=<id>` does | observed | shakedown fact 6; ux local check 2 |
| Loading only `#flow=<id>` keeps the zoom; the page address first resets it to 100%; "Only this flow" or the full map is stored per address and kept across loads | observed here; read in `graph.html` (`dfw-only-flow`, the `hashchange` handler, `zoom` set only at load) | plants |
| Every pane call's result lists the tabs with addresses, the token as `REDACTED` | observed here | - |
| After a navigate, a click at a point is refused until a new screenshot | observed here | plants |
| `find` misses "Got it" and "Show full map" by those names | observed here | plants |
| The reader's transcript is its record; a batch's actions count one by one | requirements, "The reader's record" | shakedown fact 4 |
| A subagent with a forced model (`CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1`) ignores `model` | verified in the docs (first pass) | sub-agents, "Choose a model" |
| The pane's tool names | observed in this host's list; not in the docs | - |

Not Claude Code: browser storage is kept per origin, and the port is part of the origin (web platform rule); ADR-006 rests on it.

## Requirements trace

| Requirement | Met by |
|---|---|
| FR-001, FR-014, FR-018 | `SKILL.md` item 4 (T0) with ADR-012's name check |
| FR-002 | `recheck.md` (Agent call, ADR-011), `recheck-task.mjs`, `recheck-task.md`; AC 4: the task text is in no file `SKILL.md` loads before a yes |
| FR-003 | the task (W43, W44, rules 3-6); AC 2: `recheck-folder.mjs` (ADR-015); AC 5: no file outside the skill folder; AC 7, AC 8: the record and section E, phase 7 |
| FR-004 | server's reader listener (W26); W11 → W41 (F5) |
| FR-005, FR-006, FR-008, FR-019 | the task draft; ADR-014 (depth, wait) |
| FR-007 | `recheck-task.mjs` `cap()`; ADR-014 rule 3 |
| FR-009, NFR-005, NFR-006 | `server.mjs`; ADR-006, ADR-010 |
| FR-011, FR-013, FR-015, FR-016 | `recheck.md` (FR-013 AC 8: F7) |
| FR-012 | `recheck-ids.mjs`; `server.mjs` |
| FR-020 | plants (gate and probe copies, viewport, N); ADR-014 |
| NFR-001 | ADR-014 rule 1 and its amendment after probe 2: reader 15 min and 506 calls, 16 min end to end |
| NFR-003 | T0: 2 lines, 578 bytes, 144.5 tokens by bytes / 4 |
| NFR-007 | no dependency; tests in the workflow (ADR-005) |
| NFR-009 | the record (phase 7); the folder check |

## Consider the opposite

| Decision | Two reasons it could be wrong |
|---|---|
| General-purpose reader (ADR-011) | It holds every tool the session has while it reads text that may hold an injected instruction; the folder check and the record find a break only after it happened. One run in the shakedown is all that shows the pane's tools are there with no `ToolSearch`. |
| Browser pane only (ADR-012) | Terminal and Chrome-only users never get a recheck. The pane's tool names are not documented; a rename silently turns every ask into W40. |
| No real-click check (ADR-013) | In the shipped skill a script press is stored like a click and only phase 7 would see it. The page change is small and the check is cheap at run time. |
| Rule before numbers (ADR-014) | One probe run may be fast or slow by chance; a factor of 1.5 may fail a gate reader for noise, or pass a runaway one. |
| Folder check script (ADR-015) | It sees only the map folder, and a reader with a shell can change the list file too. Counting publishes and naming its own writes puts more on the session. |
| Gate N = 3 | L1 and L2 come from one move, so one reader sentence may name both or neither; a long label at step 1 is the first thing every reader sees, which may make L3 too easy. |

## Risks and open items

- **Listing tabs**: closed by the phase 5 panel: W43, FR-003's allowed list, its AC 7 and decision "Limits" all name it.
- **The probe** (ADR-014, 2026-12-13): the first probe ran none of the task's changes after it (task draft, "Changed after the probe"); the second ran changes 1-6 on the probe copy (ADR-014, amendment). Both waited 20 s before each re-read: the record's call times are send times, and calls sent in one message run one after the other (first read as a 10 s wait; corrected after probe 2). Changes 7-9 came after probe 2 and no probe ran them: TC-128 on a probe copy is their first run, before the gate. The layout cycle in NFR-001's limits is an estimate: no probe pressed a layout point.
- **Probe and gate plants share the move kind** (a box moved far to make a map too big at Fit), on different boxes and axes (gate: tall; probe: wide). PL1 lies on the arrows of the gate's P2 and P3 (plants file, "Probe copy").
- **A reused port** keeps its stored view in the pane's profile: the task checks the button text and "Got it" is closed only when shown.
- **Draft files in the map folder**: SKILL.md does not say where drafts go; the session names any it keeps in the folder to `recheck-folder.mjs after`, or keeps them outside (a design note for phase 6's `recheck.md`).
- **The X render** (spec proof T6, T7, T8) uses a box cut off at the right edge as a fixable fault; at this viewport that is not plantable and, in "Only this flow", it is the page's own (W46). Left as an example; noted for the ui and qa phases.
- **Cart counts**: flows 2, steps 10, E 19, cap 10, F 9, U 5, V 12.

## Turning it off

No switch is added: with no Browser pane the ask is W40 and nothing runs; a no, or no answer, runs nothing; the ask comes once a map.

## Not changed here

All three done since; checked 2026-12-13 (phase 6 panel).
- Requirements FR-003 and decision "Limits": listing tabs: done by the phase 5 panel (requirements, "Review changes").
- The ux spec and the user stories: done; the ux spec's "Rerun 2026-12-12" removes the copy path and the agent files, and US-008 is removed.
- The test strategy's TC-101 to TC-106 and section 7, and the dev plan: done; TC-101 and TC-105 removed, TC-106 rewritten (test strategy, "Scope"), section 7 names neither; the dev plan's T-009 to T-013 follow this design.

## Spec proof edits (2026-12-13)

1. T0: "a browser tool that opens and screenshots this page in its own tab" became the Browser pane's tool prefix, and W40's first reason became `this session has no Browser pane to open the map's page`: 578 bytes (was 599); T0's note, part 1's `why` row, the M1 renders and the length rows follow.
2. W43 gains `list tabs;` (59 words, was 57); part 3's length row.
3. W48 (new): `Folder check: {result}.` at the end of the report's path line; part 1 row; the T7 renders' path lines; length and pinned-test rows.
4. W49 (new): `Look first at: the folder check, {k} other change(s).` in place of W23 when the folder check finds other changes; length and pinned-test rows.
5. T6 note: the tool names in E are the Browser pane's (ADR-012). O's Fit zoom 92% became the measured 66%. O's section E counts follow the new walk (3 navigates, two waits a re-read); X's navigates 3 became 5 (the reload before its layout look).
7. T8: a short render of W48's other form and W49 as the summary's second line.
6. The intro of the spec proof names phase 5's rerun.
8. Phase 5 panel: W10 gains `: page layout`, the C mark of a W46 line; X's report and summary C lines follow (20 words, was 18); the pinned test reads "W10 in its 4 forms".

## Questions and answers

Automatic mode: no one was asked. Each question a step of the architect skill asks, answered from the briefs and docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The requirements (requirement change, rerun rulings, "For phase 5"), ux spec, spec proof; the change brief and rulings; the shakedown facts; the skill's code; ADR-006 to ADR-010 | the run's task |
| 1 | The architecture research file the skill expects is missing: run research first? | No: this run has none; the shakedown and this phase's render stand in | the run's task |
| 1 | Confidence ceiling? | Low; ADR-014 accepted after the probe walk | requirements header |
| 1 | Does the direction meet every FR; conflicts? | Yes (trace); one gap: FR-003's list and listing tabs, closed by the phase 5 panel | requirements |
| 1 | Checkpoint: confirm the direction | Not asked: no human in this run | Automatic mode |
| 2 | Components, boundaries, flows, consider the opposite? | Tables above | this file |
| 2 | External integrations behind one check? | The Browser pane behind the name test and the task; the count behind `recheck-ids.txt` | Boundaries |
| 2 | Checkpoint: confirm the design | Not asked: no human in this run | Automatic mode |
| 3 | Entities, contracts, errors, rate limits, versioning? | Data models and API contracts files; local only, no versioning, no rate limit | those files |
| 3 | Checkpoint | Not asked | Automatic mode |
| 4 | Which decisions need an ADR; numbering? | Five, ADR-011 to ADR-015; ADR-007 and ADR-008 superseded by a status line; next number 016 | the run's task; `specs/index.md` |
| 4 | Checkpoint | Not asked | Automatic mode |
| 5 | Where to write? | `specs/30-architecture/map-recheck-*.md` revised in place, the task draft new; ADRs in `specs/40-decisions/`; plants in `specs/70-qa/map-recheck-plants/`; index rows added | the run's task |
| 5 | Front matter `status`? | `draft` for the architecture files; ADRs `accepted` (ADR-014 after the probe walk), ADR-007 and ADR-008 `superseded` | step 5; existing ADRs |
| 6 | Branch, staging, message? | This run's branch, files staged by path, in place of the skill's default branch and `git add -A` | the run's task; run rules |
| 7 | Approval? | Reported to the session that started this run | Automatic mode |

## First pass review rulings, after the rerun

| Ruling | Now |
|---|---|
| Q1, Q2, Q3, Q4, Q8 (Browser pane in an agent definition, exact names, no Explore, name rule, manifest task) | gone with the agent files; the Browser pane choice carried into ADR-012 |
| Q5, Q6, Q7, Q11, Q15 (backstop and end, ids append, server gone, `Host` check, T4 heading) | hold |
| Q9, Q10, Q13 (teardown, done lists, wording rules) | hold, for the qa and dev plan phases |
| Q12 (title cut, report as data, the user's token, no cookie) | holds; the copy reader part gone |
| Q14 (error line in the header, README version, refused count, cost line, copy folder) | the refused count and cost line hold; the copy reader and README version parts gone |
