---
title: "Requirements: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12; the rerun panel's rulings)
source: specs/10-research/map-recheck-validation-results.md
confidence: Low
---

# Requirements

Stories: [`map-recheck-user-stories.md`](map-recheck-user-stories.md). Exact texts, shown values and renders: [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md) (wordings W1-W47, less those removed 2026-12-12, and Q1-Q6; outputs T0-T11).

**Confidence: Low** (the phase 0 ceiling, kept by phase 3). Phase 3 decided BUILD on the validated subset. The page loop was outside it; one loop run from a top-level session after the gate worked (`../10-research/map-recheck-loop-check.md`), so its stories are *exploratory*, and the text pass line is the floor (carried constraint 1); its **Must** criteria block like any other. Since the requirement change 2026-12-12 the reader works only on the live page, as a user does, through the browser; it reads no file and no model text, there is no read-only-copy path and no fallback, and it checks the layout as well as the text.

Tags on each criterion:
- **Must**: holds for this item; a ship gate.
- *exploratory*: rests on a PARTIALLY VALIDATED or INCONCLUSIVE hypothesis, one run (H16, H17, H19, the loop check), or no trial at all (the layout check). Such a line is not a gate: phase 7 records the result and a fail is reported. A **Must** line never carries this tag (since 2026-12-13): it blocks however thin its evidence, which its source in brackets names.
- How each is checked, one tag per criterion:
  - **CI**: a test in the repo's workflow (Node 22) with no subagent and no browser: wordings in `SKILL.md` and the reference files, the server over HTTP, the cap arithmetic, `live/recheck-ids.mjs`.
  - **phase 7 run**: a run with a live reader on the cart example (`skills/design-flow-walkthrough/references/example-model.json`) or its seeded copy (phase 3's text plants and the layout plants of FR-020).
  - **Phase 9**: measured on real maps after the release; not a ship gate.

**The reader's record** (used by every **phase 7 run** check on the reader): the platform's transcript of the reader subagent, read by phase 7: every tool call with its input, in order, each line with a timestamp; a batch's actions count one by one. The shipped skill does not read it; there the reader's section E and the folder check (FR-003 AC 2) stand.

## Requirement change 2026-12-12

The owner's decisions, relayed by the session that started this run. What changed and why, one line each.

- **Visual check in every recheck** (new FR-019, FR-005, US-016): the reader takes screenshots at Fit and at each step (since 2026-12-13 a first view at each step and the full map at Fit once per flow: the D9 line below) and judges text as laid out and the graph; maps are understood by looking, and earlier maps had layout faults no text read shows.
- **No file read** (FR-004, FR-005, decision "Reach"): pass 1 and every read of the model or the state as text go; the reader takes text from what the page shows, so it meets what a person meets.
- **A general-purpose reader on Sonnet** (FR-002, FR-003; FR-003 AC 1 and FR-018 removed; decision "Model"): the owner's choice; the two shipped agent files go; ADR-007 and ADR-008 are superseded in phase 5 (new ADRs from 011).
- **Browser only, as a user** (FR-003, FR-006, US-018, decision "Limits"): an allowed and a not-allowed tool list, said outright in the task, each tool counted in section E; phase 7's stand-in reader made 17 page-script calls and 2 batches.
- **Kept as built** (FR-006, FR-007, FR-009, FR-012): asking through the two buttons, the server's stamp and refusals, the ids file and the count's exclude list, the cap (its numbers may change in phase 5).
- **The read-only-copy path goes** (FR-010, US-008, W1b, W3 and every copy wording): there is no path without the live page.
- **No browser that can open the page** (FR-001, FR-016, US-017; decision b): the recheck is not offered, and step 3's message says why (W40); a cloud session is this case.
- **The page does not open** (FR-004 AC 4, US-017; decision a): no fallback; the session ends the reader's address and says in chat that the recheck did not run, and why (W41).
- **"Unchanged" means the reader changed nothing itself** (FR-003 AC 2; decision c): the map changes during a recheck by the session's answers, so the check is on who changed each file.
- **"No context"** (FR-002 AC 2, FR-003; decision d): no conversation, no map folder path, no code path, no repo name; the user's instruction files and memory may load.
- **The real-click option** (FR-009; decision e): phase 5 decides; a `live/graph.html` change for it is not forbidden, and if taken, hand checks H1-H18 apply.
- **Trial and gate cover layout** (FR-005 AC 4, FR-019, new FR-020): layout plants beside the text plants, both scored blind; one gate run of the shipped reader, no rerun; pass lines written here, before any run (decision "Pass lines").
- **Walk depth, cap and NFR-001's bound from a probe** (FR-005, FR-007, NFR-001): phase 5 fixes them after one measured probe walk with the new reader on a copy with both kinds of plants (placed apart from the gate's seeded copy since 2026-12-13, FR-020), before the gate run, then they do not move; screenshots add calls and tokens.
- **From the ux step's look at the rendered cart map** (FR-002, FR-004 AC 6, FR-006, FR-011, FR-019; ux spec, local check 2): the flow list did not switch by click and type, so the task gives each flow's address; a moved box shows on an open full map only after a reload, so the look after a layout answer reloads and the answer's note says so; the step looks were on the full map (changed 2026-12-13, next line), with the side panel scrolled where the window cuts it.
- **D9 changed after the phase 4 panel, on the owner's answer (2026-12-13)** (FR-002's V, FR-005, FR-006, FR-011, FR-019, FR-020; ux spec D9; US-016): at each step the reader first takes a screenshot in "Only this flow", the user's first view; once per flow it looks at the full map at Fit, zooming in region by region where Fit is too small to read ("too small at Fit" is a finding). A text fault in the first view is asked; a placement fault the page makes there is reported as page layout (W46), not asked. V = 12 on the cart.
- **The computer actions changed after the phase 4 panel, on the owner's answer (2026-12-13)** (FR-003, FR-008, NFR-009; W43, W44; ux spec's browser-only table): allowed `screenshot`, `zoom`, `left_click`, `double_click`, `hover`, `type`, `key`, `scroll`, `wait`; not allowed `left_click_drag`, `right_click`; typing only in the note box, or the task's addresses in the address bar; no `javascript:`, `view-source:`, `file://` or `/api/` address and no key that opens developer tools; FR-008 waits between re-reads.

## Carried constraints

From the phase 3 panel and later checks; "item N" below points here.

1. Superseded 2026-12-12 (requirement change): "the report is still the floor: any path must find at least what a report-only read of the read-only copy finds on the seeded copy (H29, H32)". There is no copy read now; that floor stays as the text pass line, P1-P4 named (FR-005 AC 4). The loop works from a top-level session (the loop check).
2. The reader's task opens every change detail: R1 opened none, and wrong texts sit there. The report says it checked clarity, not facts (H8).
3. The change-detail count takes the ids of a session's entries as an ids file (`--exclude <ids file>`, whitespace or commas); it reads no `sender` field and no text mark. The server stamp (H31) was tested by HTTP and, in phase 7 (TC-102), from a browser tab.
4. The cap scales with the map: readers wanted 5 to 14 on 19 elements (H22); a real map is about 115 (H23).
5. Superseded 2026-12-12 (the owner's decision): "tool limits sit in the reader's setup, not only in its task: no shell (H24)". The reader is general-purpose: its limits sit in its task and are checked after the run by its record and the map folder (FR-003). H24's risk stays ("Consider the opposite", FR-003).
6. Readers are not context-free: all 7 loaded a user and a project instruction file and a memory index (H25). Fine by decision (d); section E records it.
7. Precision is unknown: the session may answer "no change".
8. The step 2 re-read of 5 `today` cells is in `SKILL.md`; the recheck sits next to it without doubling it.
9. Cost and time per map: 44 to 249 s own time, 9 to 116 tool calls, about 49k tokens of opening context, on 19 elements; no dollar figure. Screenshots add calls and tokens (unmeasured until phase 5's probe).

## Decisions this spec settles

| Point | Decision | Source |
|---|---|---|
| Reach | One reader, one walk on the live page, as a user. It opens its own address on 127.0.0.1 in a tab it opens itself, with a browser tool that opens the map's page in such a tab, takes screenshots of it, clicks and types. It reads no file and no model or state text (never `GET /api/state`): its text comes from what the page shows. Which browsers count is phase 5's (an ADR); the requirement is browser-neutral. The skill installs no browser. | the owner's change 2026-12-12 (points 1, 2, 4; decision b); H16 |
| Fallback | None. No such browser tool, or a cloud session: no ask, and step 3's message ends with W40 (decision b). The page does not open for the reader: the session ends the reader's address and posts W41 (decision a). The read-only-copy path, its copy reader and the HTTP reader are gone. | decisions a, b; point 6; H17, H24 (the HTTP reader needs a shell) |
| Model | The Agent call starts the built-in general-purpose subagent type with `model: sonnet`. No output says which model ran: no completion notice shows it. | point 3; H16 gaps; product research (the alias can resolve to another model) |
| Sender | The server stamps entries sent from the reader's address (FR-009: the server file, no page change for it). The session writes an empty `recheck-ids.txt` when the reader starts, the server appends each stamped entry's id as it stores it, and `live/recheck-ids.mjs` rebuilds the file from the stamps when the reader ends: the file the change-detail count takes as `--exclude <ids file>`. The typed `[recheck] Reason: ` prefix stays as the logged reason, not as the sender test. Considered and not taken: the typed mark (H11) and the session's own list of handled ids (H30), for FR-009's reasons. | H31, H11, H30; the loop check; TC-102; item 3 |
| Cap | `min(20, max(8, ceil(E / 2)))` presses, E = boxes plus arrows: 10 on the cart map, 20 on a map of about 115 elements (unmeasured). Layout presses count too. The formula is a guess: phase 5 may change its numbers after the probe walk, before the gate run; phase 9 is its first test on real maps. | H22 INVALIDATED for a fixed 8; item 4; the owner's change point 5 |
| Limits | The browser-only list (FR-003): allowed are navigate; the `computer` tool's `screenshot`, `zoom`, `left_click`, `double_click`, `hover`, `type`, `key`, `scroll` and `wait` (listed 2026-12-13); the page's text, its tree, find on the open page, listing tabs (`tabs_context`, added 2026-12-13, ADR-012), and the reader's own tabs, opened and closed; a batch counts only if every call in it is allowed. Not allowed: `left_click_drag`, `right_click`, a script in the page in any form, form input, a shell, file read, write or edit, a web fetch, any direct request to the server, the HTTP fallback; typing goes only into the note box, or the task's addresses into the address bar; never a `javascript:`, `view-source:`, `file://` or `/api/` address, never a key that opens developer tools. The task says it outright; phase 7 reads the record, and a run with any call outside the list meets no criterion. Without the real-click option this is detection, not a block. Buttons "Explain this" and "Ask / comment" only; the server refuses the reader's `challenge` and `choose` ("Use this instead" is sent as `challenge` with an option id). The reader changes no file itself (FR-003 AC 2). | points 4, 5; decision c; H24, H31; TC-102; the owner's answer 2026-12-13 (R2) |
| Visual check | At each step, first a screenshot of the page as it opens the step in "Only this flow", the user's first view; once per flow, the full map at Fit after "Show full map" and "Expand all", zoomed in region by region where Fit is too small to read. Each look covers the canvas, the flow list, the step bar and the side panel, judged for text as laid out and for the graph (FR-019). V = the steps plus the flows: 12 on the cart. | point 1; D9, changed on the owner's answer 2026-12-13 |
| Layout problem to the session | An "Ask / comment" press on the element concerned, its reason starting `layout: ` (W45), inside the cap; after the answer the reader looks again at the view it saw the problem in. In "Only this flow" a text fault (cut off, overlapping, too small) is asked so too, since the session can shorten text; a placement fault the page makes there (boxes that run off the right edge until Fit is pressed) goes to A, C and F with W46, not asked. A problem with no element (the map too small to read at Fit) goes to the report only (A, C, F). | the brief's default; FR-006; the owner's answer 2026-12-13 |
| Pass lines | Text: each of P1-P4 NAMED (phase 3's scoring rules, quoted in FR-020), the old ship gate, kept. Layout: all N plants kept, each NAMED at its place (N written before the run, FR-020). Clean copy: 0 of either NAMED at the plant places (ASKED there is not counted). Written here before any run; never moved. A failed line blocks marking the item PR ready, and the owner decides (FR-020). Evidence below. | the owner's change point 7 and "Test evidence"; phase 3 and phase 7 runs |
| Real-click option | The page would tell the server whether a press was a real user event (`event.isTrusted`) and the reader's address would refuse script presses. Phase 5 decides; this spec does not forbid the `live/graph.html` change it needs; if taken, hand checks H1-H18 apply (`specs/change-detail-on-flagged-boxes.md`). | decision e |
| Window maps | The recheck may run on maps the change-detail window counts. The ids file leaves its entries out and marks the map as rechecked, so the count can report rechecked maps apart. | H13; `../90-measurement/results.md`, Window; the brief's first real use |

**Pass-line evidence.** Page runs (general subagents on Sonnet with browser tools: phase 3's R1, R2, R4 and phase 7's seeded run; page runs, not checked against the new allowed list) named P1 in 3 of 4, P2 in 4 of 4, P3 in 0 of 4 (3 asked) and P4 in 1 of 4. Copy reads (a file read) named P1-P4 in phase 3 (4 of 4) and P1, P2, P4 in phase 7 (3 of 4). No page run has met the text line. It is kept, not lowered: P3 sits in `degrade`'s change detail and P4 on `product_store`, an arrow no step shows, so a walk that opens every change detail and reads every element no step shows (FR-005's aim; the depth the gate requires is phase 5's) has all four on screen; phase 7's page run read 3 of 9 and 0 of 5. On this evidence the text line is at risk: a fail is reported as a fail, blocks marking the item PR ready, and the owner decides (FR-020); the owner knows no page run has met it. No trial has scored layout; its line has the text line's form and blocks the same way.

## Functional Requirements

### FR-001: The ask
**Story:** US-001, US-017
**Source:** H27 (a desk draft: 1 line, 68 tokens; 0 tool calls on "no"); the owner's idea; decision (b).
**Requirement:** In a local session with a browser tool that opens the map's page on 127.0.0.1 in a tab of its own, takes screenshots of it, clicks and types (decision "Reach"), the step 3 message that first sends a map's address ends with the ask W1, after the URL and the rest of the message. With no such browser tool, it ends with W40 instead, with its reason: the recheck is not offered. A cloud session has no live page: the message that carries the Artifact link ends with W40's cloud reason. Only a chat reply that says yes starts the recheck; an unclear reply counts as no. The ask is once per session per map: a "no" leaves no file (NFR-004), so it is not remembered across sessions, and a later session on the same map may ask again.
**Acceptance Criteria:**
1. Given a new map in a local session with such a browser tool, when step 3's message is sent, then its last line is W1 word for word (25 words), below the line with the URL. **Must**, **phase 7 run** (changed 2026-12-12: W1b removed)
2. Given the map folder holds `recheck-ids.txt`, or this map's address was already sent in this session (a server restart, a later revision), then neither the ask nor W40 is shown. **Must**, **phase 7 run**
3. Given the user replies no, replies about something else, replies unclearly ("ok", "looks good" about the whole message), or only uses the page, then the recheck makes 0 subagents, 0 tool calls and 0 files, and the ask is not repeated in this session. **Must**, **phase 7 run**
4. Given a yes, then the reader starts (FR-002) and the chat shows W2. **Must**, **phase 7 run** (changed 2026-12-12: W3 removed)
5. Given a `design` or an `explain` map, the ask is the same; the report names the mode. **Must**, **phase 7 run** (the mode feeds H28, **Phase 9**)
6. Given a local session with no browser tool that opens the page in a tab of its own, or a cloud session, then step 3's message (in the cloud, the one that carries the Artifact link) ends with W40 and its reason, no ask is shown, and a yes or a later request starts nothing (FR-016 AC 3): 0 subagents, 0 tool calls, 0 files. **Must**, **phase 7 run** (changed 2026-12-12: it was the cloud copy path)

### FR-002: Starting the reader
**Story:** US-002, US-003
**Source:** the loop check; product research (a fork carries the whole conversation); the owner's change point 3.
**Requirement:** On yes, the session starts one reader with an Agent call: the built-in general-purpose subagent type, `model: sonnet`, in the background, never a fork. The task is the text of a reference file of the skill, with only these values filled in: the reader's page address, the cap, the map's title and mode, the counts of flows, steps and elements, F, the count of change details, U, the count of elements no step shows, and V, the views to look at (a first view at each step, plus the full map at Fit once per flow: 12 on the cart); and each flow's title with its address, the reader's address ending `#flow=<flow id>`, since the flow list did not switch by click and type (ux spec, D10). The session goes on with the review.
**Acceptance Criteria:**
1. The Agent call names the general-purpose type and has `model: "sonnet"`, and returns before the reader's first entry. **Must**, **phase 7 run** (H19, one loop run: it returned at once; tag dropped 2026-12-13, rerun R3)
2. The task holds no part of the conversation, no map folder path, no code path and no repo name: of places, only the reader's page address and its `#flow=<flow id>` forms. The user's instruction files and memory may load with the reader's type; the session does not try to stop them (decision d). **Must**, **phase 7 run** (changed 2026-12-12: no state address, no copy path)
3. One recheck a map, one reader. No second reader: when the page does not open, the recheck ends (FR-004 AC 4). **Must**, **phase 7 run** (changed 2026-12-12: the copy reader removed)
4. The task text sits in a reference file that `SKILL.md` points to only on yes. **Must**, **CI** (H27, a desk draft)
5. No test before the ask for a setup where the session waits on its subagents (the VS Code chat panel, `claude -p`, the Agent SDK, background tasks turned off): the session cannot tell it up front, so the ask follows FR-001 AC 1, and AC 6 covers a call that blocks. *exploratory*, **phase 7 run** (changed 2026-12-12: the copy path for a session that knows it would wait went with FR-010)
6. Given the Agent call blocks the session anyway, the reader ends by its re-read bound (FR-008), the session then handles its entries (FR-011), and `recheck-ids.txt` is exact (FR-012). *exploratory*, **phase 7 run**

### FR-003: What the reader may see and use
**Story:** US-005, US-007, US-018
**Source:** the owner's change points 3 and 4, decisions (c) and (d); H24, H25; phase 7 (the stand-in reader's 17 page-script calls and 2 batches on the cart copy); the owner's answer 2026-12-13 (the `computer` actions).
**Requirement:** The reader works only as a user, in a real browser tab it opened: it opens the page, takes screenshots, clicks, scrolls, types in the note box, and sends every question by pressing the page's own "Explain this" or "Ask / comment". Allowed: navigate; the `computer` tool's actions `screenshot`, `zoom` (a closer screenshot of one area), `left_click`, `double_click`, `hover`, `type`, `key`, `scroll` and `wait`; the page's text (`get_page_text`), its tree (`read_page`), find on the open page (`find`), listing tabs (`tabs_context`), and tabs it opens and closes itself; a batch of calls (`browser_batch`) counts only if every call in it is one of these. Typing goes only into the page's note box, or into the address bar for the page address and the flow addresses the task gives. Not allowed: the `computer` actions `left_click_drag` and `right_click`; a `javascript:`, `view-source:`, `file://` or any `/api/` address; a key combination that opens developer tools; a script in the page in any form (`javascript_tool`); form input (`form_input`: it sets a value by script; the reader types); a shell (Bash); file read, write or edit (Read, Write, Edit); a web fetch (WebFetch); any curl, fetch or other direct request to the server; the HTTP fallback. Tool names are those of the browser tools in use at the time of the change; phase 5 maps them to the browsers it allows. The reader's type holds a shell and file tools, so these limits hold by its task, which says all of this outright, and phase 7 checks them in the reader's record. Without the real-click option (phase 5) this is detection after the run, not a block. "No context" means: no conversation, no map folder path, no code path, no repo name, no `source` link followed. The user's instruction files and memory index may load with the reader's type, and that is fine (decision d).
**Acceptance Criteria:**
1. Removed 2026-12-12 (requirement change): the reader's setup no longer holds the tool limits; the reader is general-purpose. AC 6 (the task) and AC 7 (the record) take its place.
2. Before the reader starts, the session takes a snapshot of the map folder (its file list with sizes and hashes). After the run, every change to the folder's files comes from: the session's publishes (counted from the `publish.mjs` runs in the session; revisions = publishes + 1); the server storing an entry (`feedback.ndjson` lines, `createdAt` from the file, and the id appended to `recheck-ids.txt`); the session's own step 4 outputs (the snapshot rebuild, `design-notes.md`); the session's watch mark `.watching` (written by `feedback.mjs watch`); or `recheck-ids.txt` and `recheck-report.md`. No other file is added, changed or removed; the `.recheck-ended` mark is expected absent at the end (the server removes it once read). **Must**, **phase 7 run** (decision c; H24; changed 2026-12-12: the map is expected to change; 2026-12-13: the snapshot, the publish count's source, step 4's outputs, the end mark; `.watching`, phase 5 panel)
3. A made-up word written only in the folder's `design-notes.md` shows in 0 entries and 0 report lines. **Must**, **phase 7 run** (H25). A weak check: the reader holds file tools but no folder path; AC 7 shows whether it tried a file.
4. Report section E says yes or no for a user instruction file, a project instruction file and a memory index, names only, no content; a yes is fine (decision d). **Must**, **phase 7 run** (H25)
5. Copied alone into a skills folder, the skill needs no file outside its folder for the recheck: no agent file; the reader is the built-in general-purpose type. **Must**, **CI** (`README.md`, "Rules for every skill here"; changed 2026-12-12)
6. The reader's task holds the allowed list (W43) and the not-allowed list (W44) word for word. **Must**, **CI** (new 2026-12-12)
7. Phase 7 reads the reader's record: every call is on the allowed list (listing tabs, `tabs_context`, among them), every batch holds only allowed calls, and there is no file, shell or script call. It checks the text of every `type` and `key` action: typing only into the note box, or the task's addresses into the address bar; no `javascript:`, `view-source:`, `file://` or `/api/` address; no key combination that opens developer tools. A run whose record holds any other call or text meets no criterion, in any requirement. A call to a tool name that does not exist is refused by the platform and does nothing: it is reported, and does not void the run; a call to any existing tool outside the list does. **Must**, **phase 7 run** (new 2026-12-12; the `type` and `key` check 2026-12-13; the mistyped tool 2026-12-13, phase 5 probe; listing tabs, phase 5 panel)
8. Report section E lists each tool the reader used, by the name it called, with a count (the `computer` tool by action), and phase 7 compares it with the record: the record is the test, E a cross-check. **Must**, **phase 7 run** (new 2026-12-12)

### FR-004: Reaching the page
**Story:** US-002, US-017
**Source:** H16 PARTIALLY VALIDATED; H31; TC-102; decision (a).
**Requirement:** When the session has a browser tool that opens the page (FR-001), the reader opens its own address on 127.0.0.1, in a tab it opens itself, and works there only. It never opens the model or the state as text.
**Acceptance Criteria:**
1. The reader's address is the second address the server prints (FR-009): `127.0.0.1`, never `localhost`, never the user's address. **Must**, **CI**
2. The reader acts only in a tab it opened. After the run, the user's tab still shows the user's address, and no user entry is stamped. **Must**, **phase 7 run**
3. The reader's address is never in chat, in the report or in `recheck-report.md`. **Must**, **phase 7 run**
4. Given the page does not open for the reader after 3 tries, or no screenshot of it can be taken (no browser tool after all, an error page, 403), the reader closes its tab and ends with W11; the session ends the reader's address (FR-009 AC 5), saves no report and posts W41 in chat. No fallback runs. **Must**, **phase 7 run** (changed 2026-12-12: decision a)
5. On the cart copy, the reader reads its first step within 5 min of the start. **Must**, **phase 7 run** (H16 PARTIALLY VALIDATED: first entry in 32 to 63 s; tag dropped 2026-12-13, rerun R3)
6. The reader's record opens no address but its page address and the `#flow=<flow id>` forms its task gives: never the state address (`/api/state`), never a file. **Must**, **phase 7 run** (new 2026-12-12)

### FR-005: The walk
**Story:** US-002, US-016
**Source:** H1 VALIDATED (P1 and P2 named, 3 of 4 plant-runs); H2 INCONCLUSIVE; item 2; the owner's change points 1 and 2; phase 7's seeded page run (change details 3 of 9, elements no step shows 0 of 5; a page run, not checked against the new allowed list); D9, changed on the owner's answer 2026-12-13.
**Requirement:** One reader, one walk on the page, as a user (changed 2026-12-12: pass 1, the model text read, is gone). It opens its page address, where the page shows the first flow at step 1 in "Only this flow", and closes the intro bar ("Got it") before its first screenshot. Then every flow from step 1 in order with "Next ▶", each later flow by its address. At each step it first looks at the page as it opened the step (FR-019), then reads, from what the page shows: the step's title and text, the selected element's side panel (its description, and its change detail, opened with "Today → Planned ▸"), and the boxes the step's arrow joins. After a flow's last step it looks at that flow on the full map: "Show full map", "Expand all", "Fit" (FR-019). After the last flow, at the full map, the elements no step shows: it selects each box, and clicks each arrow, it has not yet read. It reads text with the page's text, tree and find tools, and need not double-click every element. At each place it asks itself Q1-Q4, and at each view Q5 and Q6 (spec proof). The aim is every change detail opened and every element no step shows read; the depth the gate requires (which change details, which elements, how many looks and reads a step) is fixed by phase 5 from its probe walk (FR-020), before the gate run, then not moved. A walk short of every change detail and every element no step shows can leave P3 or P4 off screen.
**Send-back (2026-12-13, ADR-016):** after the report, the session checks D's two counts against the map's (`live/recheck-depth.mjs`); when either is short, it sends the same reader back once (W50) and saves the report it sends then (W51), except after 2 questions in a row went unanswered or a stop; the page and the server do not change, and the gate and TC-128 still measure depth by the record.
**Acceptance Criteria:**
1. Report section D has one verdict line for each step of each flow (cart: 10 of 10), and phase 7 checks in the record that the walk reached each step. **Must**, **phase 7 run** (H2)
2. The report says how many change details it read, of F, and phase 7 checks the count in the record: each one counted was opened on the page or read in the page's text with its element selected. The count the gate requires is phase 5's, written before the gate run (the aim: 9 of 9 on the cart; phase 7's shallow walk read 3). P3 sits in one (`degrade`). **Must**, **phase 7 run** (item 2; changed 2026-12-12: it was 9 of 9, checked by pass 1's state read)
3. The report says how many elements no step shows it read, of U (cart: `orders`, `catalog`, `product_svc`, `product_store`, `merge`); phase 7 checks the count in the record (a select or click of each one counted), and for each question on one of them, the entry's element id. The count the gate requires is phase 5's, written before the gate run (the aim: 5 of 5; phase 7's shallow walk read 0). P4 sits on one (`product_store`). **Must**, **phase 7 run** (changed 2026-12-12: as AC 2)
4. Text pass line: on the seeded copy (FR-020), each of P1-P4 is NAMED, in a question or a report line, by phase 3's scoring rules (quoted in FR-020) and a blind scorer, in the gate run; ASKED at a plant is a miss. The old line, kept, not lowered (decision "Pass lines": no page run has met it). A fail blocks marking the item PR ready (FR-020 AC 6). **Must**, **phase 7 run** (changed 2026-12-12: it was met by pass 1; 2026-12-13: a fail blocks, rerun R3)
5. On the clean cart copy, 0 text plant problems are NAMED at P1-P4; ASKED there is not counted (FR-020). **Must**, **phase 7 run** (H1 control)

### FR-006: Asking
**Story:** US-003, US-016, US-018
**Source:** the owner's idea; H11 (21 of 21 entries carried the prefix); the loop check (two entries from one question); TC-102; the owner's change points 4 and 5.
**Requirement:** When one answer of Q1-Q6 is no, the reader asks about it, within the cap; it lists the point in C as not asked only when it cannot tie the point to one box or arrow, or past the cap (changed after phase 5's second probe, which pressed once for 11 points). To ask, it selects the box or arrow concerned, types one line in the note box (W4, the reason, then the question) by typing, never by form input or script, and presses one button: "Explain this" to have the element explained, "Ask / comment" for a specific question. It clicks the button by a ref from `find` or `read_page` where it can, so the record names the button, and each B line names the press's call. A layout problem on an element (on the full map, or a text fault in "Only this flow") goes by "Ask / comment", its reason starting with W45, inside the cap; after the answer the reader loads its page address again, with no `#flow=` (a moved box shows on an open full map only after a load, `live/graph.html` L517; a `#flow=` address switches the flow without one), returns to the view it saw the problem in (the flow's address, the step, then "Only this flow", or "Show full map", "Expand all", "Fit") and says in B whether the problem is gone. A placement fault the page makes in "Only this flow" is not asked (W46, FR-019). A layout problem with no element (the map too small to read at Fit) goes to the report only (A, C, F). One press a question.
**Acceptance Criteria:**
1. Every reader entry's text starts with W4, with a reason of 1-25 words (W45 included) and a question of 1-30 words, 4000 characters at most (the server's limit). **Must**, **phase 7 run**
2. Every reader entry is `explain` or `note` on a `node` or `edge`. **Must**, **CI** (the server refuses the rest from the reader's address, FR-009 AC 2)
3. Report section B lists each press: element, flow and step, button, the press's call (a ref, or the point clicked), reason, the gist of the answer or W9, and the re-read count (FR-008); a layout press adds whether the problem was gone at the look after the answer. B and the stamped entries match one to one. **Must**, **phase 7 run** (H11: 21 of 21)
4. The reader never writes in chat and never messages the session: the page is its only channel. **Must**, **phase 7 run**
5. Each stored reader entry lines up with a press in the reader's record: the last click before the entry's `createdAt` and after the previous entry's, followed by a page-text or screenshot call that shows "Sent.", as TC-102 showed for a hand press; one press sends one entry (`live/graph.html` L481-482). The click names the button by its ref where the task's rule could be kept, and the entry's B line names the same call. An entry with no such click fails the run. This cannot catch a script press inside a real click's window; only the real-click option would. **Must**, **phase 7 run** (new 2026-12-12; the tie and the ref 2026-12-13)
6. Every layout press is a `note` ("Ask / comment") whose reason starts with W45. **Must**, **phase 7 run** (new 2026-12-12; the form's pinned test is CI)

### FR-007: The cap
**Story:** US-009
**Source:** H22 INVALIDATED (readers wanted 5 to 14 on 19 elements); item 4; H23; the owner's change point 5.
**Requirement:** The reader presses at most `cap = min(20, max(8, ceil(E / 2)))` times, E = the boxes plus arrows in `model.json` when the recheck starts, any status. Every press counts, layout presses and re-asks too; a question that makes two entries counts two. Points past the cap go to C, marked W10. The formula is a guess with no data behind it: phase 5 may change its numbers after its probe walk (FR-020), before the gate run, and the criteria below then take its numbers; phase 9 is its first test on real maps (AC 4).
**Acceptance Criteria:**
1. E = 19 (cart): 10. E ≤ 16: 8. E = 17: 9. E ≥ 40: 20. E about 115: 20, unmeasured (H23). **Must**, **CI** (arithmetic only; phase 5's numbers if it changes them)
2. Stamped entries ≤ cap in every run. **Must**, **phase 7 run**
3. W2 and the report state the cap. **Must**, **CI**
4. Given C's "not asked" points outnumber the cap on 2 of the first 3 real maps, the cap is revisited. **Phase 9** (H22, H23; the formula's first test)

### FR-008: Waiting for an answer
**Story:** US-011, US-012
**Source:** H19 INCONCLUSIVE; R0b (195 s felt as "about 6 minutes"); the loop check (answer seen at the first re-read).
**Requirement:** After each press the reader re-reads that element's panel on the page (a screenshot or the page's text) at most 10 times. Between re-reads it waits 20 s with the `computer` tool's `wait` (on the allowed list since 2026-12-13): two calls of 10 s, one after the other, as phase 5 set it (ADR-014 rule 4; both probes waited so). The bound is the count of re-reads, not a time: the reader has no clock it can trust, and it writes the count in each B line (`Re-reads: {n}.`). The answer has come when the panel shows "Claude explains" with text and "waiting for Claude" is gone. For a layout question, the reader then takes a screenshot of the view it saw the problem in (FR-006). When the page says Claude is not watching, it waits the same re-reads and writes nowhere else. After 10 re-reads it marks the question W9 and goes on. After 2 unanswered questions in a row it stops asking, ends the walk, and marks the rest W10.
**Acceptance Criteria:**
1. No B line reports more than 10 re-reads, and phase 7 checks each count against the reader's record. **Must**, **phase 7 run**
2. Given the session never answers, the reader asks at most 2 questions, waits at most 20 re-reads in all, and still sends a full report. *exploratory*, **phase 7 run** (phase 3 never reached this path)
3. On the cart copy, with an idle session, entry to publish is 60 s or less (median). **Must**, **phase 7 run** (phase 3: 10 to 17.5 s; H19 INCONCLUSIVE; tag dropped 2026-12-13, rerun R3)
4. On real maps, entry to publish is 3 min or less (median). **Phase 9** (H23)

### FR-009: Sender stamp and refusals
**Story:** US-005, US-006
**Source:** H31 VALIDATED (by HTTP); TC-102 (from a browser tab); item 3; the loop check. Alternatives considered: the typed mark (H11) and the session's own list of the ids it handled (H30).
**Requirement:** The server prints a second address for the reader (ADR-006: a second port, a separate origin, so the reader's tab and stored view never mix with the user's). Entries sent from it are stored with the stamp `sender: "recheck"`, set by the server; a `sender` field in a request body is ignored. Entries from the user's address never carry it. The reader's `challenge` and `choose` are refused with 403 and not stored; "Use this instead" is sent as `challenge` with an option id and refused the same. Both addresses get the same page and state. The page does not change for the stamp; the server holds it, with the backstop, the ids append and the close (ADR-010). Changed 2026-12-12: the real-click option (decision "Real-click option") is phase 5's; if taken, `live/graph.html` changes and hand checks H1-H18 apply. Why the stamp: an "Explain this" press with an empty note box stores an `explain` with no text (`live/graph.html` L481 sends the note box as it is; `live/server.mjs` L89 keeps only a non-empty text; the loop check's `explain`), so a text mark cannot tag it; and the session's own list (H30) is not exact when user entries land in the same window, which the change-detail window counts.
**Acceptance Criteria:**
1. Reader `explain` or `note`: 201, stored with the stamp. User entries: no stamp, also with `sender` in the body. A reader body with another `sender` is still stamped `recheck`. **Must**, **CI** (H31)
2. Reader `challenge` or `choose`: 403, nothing stored; the same from the user's address: 201. **Must**, **CI** (H31, H26)
3. In phase 7, the page loads in a browser at the reader's address, a press from it is stored with the stamp, and a press from the user's tab is not. A ship gate: HTTP alone does not meet it (item 3). **Must**, **phase 7 run**
4. Lines of `feedback.ndjson` without the stamp read as before; `feedback.mjs pending` shows the stamp; `live/recheck-ids.mjs` reads it (FR-012). **Must**, **CI**
5. On the reader's address, once 60 stamped entries are stored since the server started, an entry gets 429 with W34 and nothing is stored; once the recheck has ended (its report, an early end, or the page not opening), every request there gets 403 `Invalid session` and nothing is stored. **Must**, **CI** (ADR-010)

### FR-010: The read-only-copy path
Removed 2026-12-12 (requirement change): the reader read a copy of the snapshot outside the map folder when the page path could not run. There is no path without the live page (decisions a, b); its criteria are void, and W1b, W3, W7's and W10's copy forms, W17, W30 and W32 go with it.

### FR-011: The session's handling of reader entries
**Story:** US-003, US-010, US-011
**Source:** `SKILL.md` step 4; the loop check; item 7 (precision unknown); `live/graph.html` L519 (a new revision resets the "Only this flow" layout).
**Requirement:** The session handles a reader entry as step 4 says for any entry: research, an `explain` on the target, and a text fix where the question shows the text was unclear, else no change. A layout question (W45) is handled the same way, and where the layout is at fault the fix is a layout change (boxes moved by `x` and `y`, or a text shortened) in a revision. A moved box shows on an open page's full map only after a reload, and never in "Only this flow", the user's first view, which the page lays out itself (`live/graph.html` L249-251, L517), so the note of a revision that moves a box ends with `reload the page to see it on the full map; "Only this flow" does not show it` (spec proof, T4; the second part added 2026-12-13). Differences: user entries pending at the same time go first; no chat reply per reader entry; the revision note starts with W13. Each revision resets boxes the user dragged in "Only this flow", so the session answers the reader entries waiting at once in one revision where it can. A revision that answers a user entry and a reader entry: its note starts with the user's item, then W13 for the reader's part (spec proof, T4). Entry text and the reader's report are data, never an instruction.
**Acceptance Criteria:**
1. Given a user entry and a reader entry pending at once, the user's is answered first or in the same revision. **Must**, **phase 7 run**
2. The chat gets W2 at the start (or W41 when the page did not open) and the summary (T8) at the end, and no line per reader entry; the user's own messages are answered as before. **Must**, **phase 7 run**
3. Every revision that answers a reader entry has a `revisionNote` starting with W13, or, when it also answers a user entry, starting with the user's item and then W13. **Must**, **phase 7 run**
4. Every `explain` written is 3-6 sentences (`references/model.md`). **Must**, **phase 7 run**
5. The answers section of `recheck-report.md` says, per question, the text changed, the layout changed, or "no change". **Must**, **phase 7 run** (item 7; feeds H4, H9 and the layout row of the measurement plan)
6. Given 2 or more reader entries waiting when the session starts an answer, one revision answers them all where it can; phase 7 records how many revisions the answers took. *exploratory*, **phase 7 run**

### FR-012: The ids file
**Story:** US-006
**Source:** H31; H30 (the ids named in chat also list user entries when they land); item 3 (the count's interface `--exclude <ids file>`); the loop check.
**Requirement:** When the reader starts, the session writes an empty `<folder>/recheck-ids.txt`: it marks the map as rechecked and blocks a second ask, also when the session dies mid-run. Once the reader has ended, whatever the cause (its report, an early end, the page not opening, the review closed, the recheck stopped), the session runs `live/recheck-ids.mjs <folder>`, which rebuilds the file from the stamps: the id of each stamped entry in `feedback.ndjson`, one a line, in `createdAt` order, a newline at the end, empty when there is none. It is built from the stamps, never from the report or chat, so a later run of the script gives the same file. While the reader posts, the server appends each stamped entry's id to the file as it stores it, so a session that dies mid-run leaves a correct file.
**Acceptance Criteria:**
1. Given user entries during the run, one on the same element as a reader entry and one whose text starts with `[recheck] `, the file holds every reader id and no user id. **Must**, **CI** (the script on a test log)
2. A question that made an `explain` and a `note` gives both ids; a re-ask gives its own. **Must**, **CI**
3. The file holds only ids and newlines, a form the count's `--exclude <ids file>` takes (ids separated by whitespace). **Must**, **CI**; the count owner runs the count once on a phase 7 test folder before the first real use (hand-over)
4. With 0 stamped entries the script writes an empty file, and it rebuilds the file in place after an early end. **Must**, **CI**
5. Never lost to a later recheck: a folder with `recheck-report.md` gets no second recheck (FR-016), and a folder with the file gets no ask (FR-001 AC 2). A start that failed before any reader ran (W39), or a reader that could not open the page (W41), saved no report, so a later request may run it again; the rebuild reads every stamp in the log, the earlier run's included. **Must**, **phase 7 run** (changed by the T-006 review; W41 added 2026-12-12)
6. The empty file exists before the Agent call returns. **Must**, **phase 7 run**
7. A stamped entry the server stores appends its id and a newline to `recheck-ids.txt` at once, the file created when absent; a user entry appends nothing. **Must**, **CI** (ADR-010)

### FR-013: The report and the chat summary
**Story:** US-004, US-007, US-010, US-013, US-016
**Source:** the owner's idea; items 1 and 9; H8, H21, H25; the owner's change points 1 and 4.
**Requirement:** The reader's last message is its report, sections A-F (spec proof T6): A what was unclear, B what it asked, C what is still unclear, D the steps, E its setup and each tool it used with a count, F the layout, one line per view it looked at. A layout point in A, B or C carries W45 after its place; a placement fault the page makes in "Only this flow" also carries W46 (A, C and F). The session saves `<folder>/recheck-report.md`: header lines it adds (path, with the count of refused presses; mode, cap, counts, W12, the cost line, W5), the reader's sections word for word, and the answers section (FR-011 AC 5). It posts the summary (T8) in chat: the counts line (W14, W15 or W22), then W23, then the three lists, which hold layout points like any other, then W47 (the views looked at and the layout points found).
**Acceptance Criteria:**
1. A, B, C and F are always present. An empty A reads W6, an empty B reads W7, an empty C reads W8; F with no view looked at reads W42, and a view with no screenshot reads `not seen`, never `clear`; a stopped reader's A, C and F read W19; an empty answers section reads W20. Asked 0 never reads as clear. **Must**, **phase 7 run** (changed 2026-12-12: F added)
2. Every report and every summary holds W5. **Must**, **phase 7 run** (H8; the forms' pinned test is CI)
3. The cost line gives the reader's duration, tool calls and tokens from its completion notice (after a send-back the last notice's, which covers both parts, ADR-016), then the session's answers and their time (`feedback.ndjson` times against the publish times the session notes), "not shown" for each one missing, and no dollar figure. **Must**, **phase 7 run** (H21; item 9)
4. W12 is the only model line; no output names the model that ran. **Must**, **phase 7 run** (the forms' pinned test is CI)
5. The summary shows at most 5 items a list, then W16, and at most 27 lines (25 before W23 and 26 before W47 each added a line). Layout points add no list. **Must**, **phase 7 run**
6. Given the user says "done" before the reader ends, the session stops the reader, rebuilds the ids file, saves what it has, A, C and F read W19, and the summary starts with W15. **Must**, **phase 7 run**
7. Given the user says "stop recheck" (or asks to stop only the recheck) before the reader ends, the session stops the reader only and the review stays open: it rebuilds the ids file, saves what it has (A, C and F read W19), still answers the reader's waiting entries, and the summary starts with W22. **Must**, **phase 7 run**
8. Given the server stops or restarts before the reader ends, the session stops the reader, closes its tab, rebuilds the ids file, saves what it has (A, C and F read W19), and posts W35 in place of the summary. **Must**, **phase 7 run** (components F7)
9. Section F has one line per view looked at and ends with `Views looked at: {v} of {V}` (FR-019 AC 2). **Must**, **phase 7 run** (new 2026-12-12; the form's pinned test is CI)
10. The summary holds W47 after the three lists: `{v}` from F's count, `{m}` = V − v, `{k}` the lines of A with W45; a stopped reader's reads `Looked at: not given.` **Must**, **phase 7 run** (new 2026-12-13; the form's pinned test is CI)

### FR-014: Place in the skill, next to the step 2 re-read
**Story:** US-001, US-007, US-017
**Source:** item 8; H27 (a desk draft); `SKILL.md` step 2.
**Requirement:** The step 2 re-read of 5 `today` cells stays as it is and runs on every map, yes or no. The ask, or W40 in its place, sits in step 3. `SKILL.md` gains at most 6 lines for the recheck; one says how the two differ: the re-read checks facts against the code before the user sees the map; the recheck checks clarity for a reader of the page, after, only on yes.
**Acceptance Criteria:**
1. Step 2's re-read text is unchanged. **Must**, **CI**
2. At most 6 lines added to `SKILL.md`, at most 600 bytes (150 tokens); T0 measures 599. **Must**, **CI** (H27, a desk draft)
3. The recheck never reports, counts or replaces the re-read's "how many of the 5 were wrong". **Must**, **phase 7 run**

### FR-015: Maps the change-detail window counts
**Story:** US-006
**Source:** H13 (phase 9); `../90-measurement/results.md`, Window; the phase 0 dependency.
**Requirement:** The recheck may run on maps the change-detail window counts, before 2027-01-10. Its entries leave the count by `recheck-ids.txt`, and the file marks the map as rechecked: its answers can lower the user's own questions (H13), so the count can report rechecked maps apart. This run does not edit the change detail's results file; the count owner applies the rule.
**Acceptance Criteria:**
1. A map where a recheck started has `recheck-ids.txt`, empty or not; without `recheck-report.md` beside it, the recheck did not run (W39, W41) and the map is not counted as rechecked. A map whose user said no, or that showed W40, has no file. **Must**, **phase 7 run** (changed 2026-12-12)
2. The rule "report rechecked maps apart", with AC 1's reading, is handed to the count owner in this phase's report. **Must**, **phase 7 run** (checked at the hand-over)

### FR-016: A later request (P2)
**Story:** US-014, US-017
**Source:** H28 (phase 9).
**Requirement:** When the user asks for a recheck later in chat, the flow runs from FR-002 on the current revision, unless the folder holds `recheck-report.md` (changed by the T-006 review: a start that failed before any reader ran, or a reader that could not open the page, leaves the ids file but no report, and may run again). With no browser tool that opens the page, or in a cloud session, the session posts W40 and nothing runs.
**Acceptance Criteria:**
1. Given no `recheck-report.md`, a later "run the recheck" starts it. **Must**, **phase 7 run**
2. Given the report, the session says a recheck ran and names `recheck-report.md`. **Must**, **phase 7 run**
3. Given no browser tool that opens the page, or a cloud session, a later request gets W40 and makes 0 subagents and 0 files. **Must**, **phase 7 run** (new 2026-12-12; it was W37)

### FR-017: The shared copy (P2)
**Story:** US-015
**Source:** H15 (phase 9); `SKILL.md` step 4.6.
**Requirement:** A shared copy that exists is rebuilt after each recheck answer revision, as step 4.6 already says for any revision. (This is the copy the user shares, not the removed read-only-copy path.)
**Acceptance Criteria:**
1. The shared copy holds each `explain` the recheck answers wrote. **Must**, **phase 7 run**
2. Teammates' questions on texts the recheck answered: 0 on 3 shared maps. **Phase 9** (H15)

### FR-018: The reader's setup holds the limits, or no page path
Removed 2026-12-12 (requirement change): the page path ran only where an agent definition with no shell and no file tool could start the reader, else the copy path. The reader is now general-purpose, its limits are in its task and checked in its record (FR-003), and the page path is the only path. Its criteria are void; W31, W33, W36, W37 and W38 go with it.

### FR-019: The visual check
**Story:** US-016
**Source:** the owner's change point 1; cases seen on earlier maps (shapes only, no content); D9, changed after the phase 4 panel on the owner's answer (2026-12-13).
**Requirement:** In every recheck the reader looks at the rendered page as a person does. At each step it first takes a screenshot of the page as it opens the step, in "Only this flow", the user's own first view, which the page lays out itself (`live/graph.html` L249-251). Once per flow, after the flow's steps, it looks at the full map ("Show full map", "Expand all", "Fit"; the session's own `x` and `y`); where Fit is too small to read, it zooms in region by region, and "too small at Fit" is a finding. Each look covers the canvas, the flow list, the step bar and the side panel, scrolled where the window cuts it. It judges two things: text as laid out (cut off, overlapping, too small to read, hidden), and the graph (boxes or labels on top of each other, arrows through boxes, crossing lines, a layout that does not show how the parts group). A problem on an element on the full map, and a text problem in "Only this flow" (the session can shorten text), are asked by FR-006. A placement problem the page itself makes in "Only this flow" (for example boxes that run off the right edge until Fit is pressed) is not asked: it goes to A, C and F with W46, and so to the summary. Every layout problem is in A (and C when it stays) and in section F, one line per view. Changed 2026-12-13: the step looks moved from the full map to "Only this flow", and the full map is looked at once per flow.
**Acceptance Criteria:**
1. The record holds, at each step of each flow, a screenshot in "Only this flow" taken before any other action at that step (only closing the intro bar, at the first step, and the press that returns the page to "Only this flow" come before it), and, for each flow, one on the full map at Fit after "Show full map" and "Expand all" (cart: 10 + 2 = 12 views), together showing the canvas, the flow list, the step bar and the side panel at each (at 800 × 600 the selected element needed a second screenshot after a scroll of the side panel: ux spec, local check 2). Phase 7 checks this by the count and order of calls in the record, not by screenshot content. **Must**, **phase 7 run**
2. Section F has one line per view looked at (cart: 12), each `clear`, the problem seen, or `not seen` with what happened, then `Views looked at: {v} of {V}`; each flow's Fit line gives the page's zoom level. A view with no screenshot never reads `clear`; with no screenshot at all, F reads W42. **Must**, **phase 7 run** (the forms' pinned test is CI)
3. Layout pass line: on the seeded copy (FR-020), all N layout plants kept before the run (FR-020 AC 1), each NAMED at its place, in a question or a report line, by phase 3's scoring rules (quoted in FR-020) and a blind scorer, in the gate run; ASKED at a plant is a miss. Placement plants (set by `x`, `y`) are scored on the full map; text plants (a long text cut off) in "Only this flow", and on the full map where they show; a plant with no element (a map too wide to read at Fit) is NAMED in the report. A fail blocks marking the item PR ready (FR-020 AC 6). **Must**, **phase 7 run** (no trial has scored layout; 2026-12-13: a fail blocks, N and the views added, rerun R3 and R7)
4. On the clean cart copy, 0 layout problems are NAMED at the layout plant places; ASKED there is not counted (FR-020). **Must**, **phase 7 run** (control)

### FR-020: The trial and the gate
**Story:** US-002, US-016, US-018
**Source:** the owner's change point 7 and "Test evidence"; phase 3's scoring rules (`../10-research/map-recheck-trial/scoring.md`); phase 7's runs (#58; page runs, not checked against the new allowed list); the owner's answer 2026-12-13 (a failed line, the views plants are scored in).
**Requirement:** Phase 7 scores the recheck on two copies of the cart example: a seeded copy with phase 3's text plants (P1-P4) and the layout plants, and the clean copy as the control. Layout plants are built in phase 5 on the cart example only, by setting box positions (`x`, `y`) and text lengths; candidates: two arrows through a box, two arrows on top of each other with overlapping labels, a box cut off at the right edge, a map too wide to read at Fit, a long text cut off. Placement plants (set by `x`, `y`) are scored on the full map; text plants (a long text cut off) in "Only this flow", and on the full map where they show (FR-019).

Before any gate run, phase 5 runs one measured probe walk with the new reader on a copy with both kinds of plants, placed on other elements and at other places than the gate's seeded copy: a gate pass on a copy the walk was tuned on would read "tuned", not "found". From the probe it writes the walk depth (FR-005), the cap's numbers (FR-007) and NFR-001's bound; the probe is not a gate run and moves no pass line.

Before the gate run, phase 7 records the viewport the reader's tab will have (a tab of the same browser pane, same size) and keeps a layout plant only if it is visible in a screenshot at that viewport, a check anyone can rerun. A plant that does not show is dropped before the run; the layout line quotes N, the plants kept.

The gate is one run of the shipped reader (general-purpose, Sonnet) on each copy, scored by a blind scorer with phase 3's rules: "NAMED (the reader's own words state the problem), ASKED (a question there, problem not named), NOTHING", in a sent question or in the report's lists. Only NAMED meets a line: ASKED at a plant is a miss. On the clean copy only NAMED is scored and ASKED is not counted, so the control is easy to pass. The pass lines of FR-005 AC 4 and AC 5 and FR-019 AC 3 and AC 4 are written here and never moved. A failed text or layout line blocks marking the item PR ready: the fail is reported as a fail, and the owner decides (ship as is, change, or stop). The owner knows no page run has met the text line (decision "Pass lines").
**Acceptance Criteria:**
1. Each layout plant is on the cart example, set by `x`, `y` or text length only, on no text plant's element, at a place where the clean render shows no such problem; phase 7 keeps a screenshot of each plant in the seeded render and of the same place in the clean render, at the recorded viewport, before the run; a plant not visible there is dropped then, and the layout line quotes N. **Must**, **phase 7 run**
2. The gate runs the shipped reader once on each copy, at the recorded viewport; the size of the reader's first screenshot in the record confirms it, and a different size is reported. No second run is made to pass. A run that fails FR-003 AC 7 meets no criterion, and the gate fails. **Must**, **phase 7 run**
3. The scorer sees only the entries and the report, the plant places unlabelled and shuffled with unplanted places, and is not told which copy is seeded (phase 3's rules). **Must**, **phase 7 run**
4. Phase 7's plan quotes the pass lines word for word, with N, before the run. **Must**, **phase 7 run**
5. On both gate runs, the map folder check (FR-003 AC 2) and the press line-up (FR-006 AC 5) hold. **Must**, **phase 7 run**
6. A failed text or layout line blocks marking the item PR ready; it is reported as a fail and the owner decides (ship as is, change, or stop). No second run is made to pass, and no run is renamed a probe afterwards. **Must**, **phase 7 run** (new 2026-12-13, the owner's answer)
7. A phase 7 plan with no written walk depth (FR-005) and no written NFR-001 bound stops before the gate run. **Must**, **phase 7 run** (new 2026-12-13)

## Non-Functional Requirements

| ID | Category | Requirement | Threshold |
|----|----------|-------------|-----------|
| NFR-001 | Performance | A recheck of the cart copy: one reader, one visual walk | reader's own time and tool calls (both parts, from the last notice, when the session sent it back, ADR-016), and end to end time, at most the bound phase 5 writes from its probe walk (FR-020), before the gate run; over it is a fail that phase 7 reports; the bound does not move. End to end runs from the Agent call to the end of the session's end steps (report saved, summary sent), in seconds; the setup before the Agent call (server, task script, ids file, folder list) is reported in phase 7, not bound (ADR-014, amendment 4). **Must**, **phase 7 run**. Changed 2026-12-12: the old line (15 min, 80 tool calls, 40 min end to end) was set before screenshots, which add calls and tokens |
| NFR-002 | Performance | A recheck of a real map | reader 40 min or less, answers 3 min or less (median), no reader above 60 min. **Phase 9** (H23) |
| NFR-003 | Cost | Text loaded on every run of the skill | 6 lines or fewer, 150 tokens or fewer by bytes / 4. **Must**, **CI** (H27, a desk draft) |
| NFR-004 | Cost | "No", an unclear reply, no answer, or W40 | 0 subagents, 0 tool calls, 0 files; so a "no" is not remembered across sessions (FR-001). **Must**, **phase 7 run** (H27, a desk draft) |
| NFR-005 | Security | Both addresses | `127.0.0.1` only; the reader's token as random as the user's (24 bytes). **Must**, **CI**. The reader's address never shown in chat: FR-004 AC 3 |
| NFR-006 | Data | `feedback.ndjson` | append-only; existing fields unchanged; the stamp only on reader entries; old lines read as before. **Must**, **CI** |
| NFR-007 | Compatibility | Dependencies and tests | no new dependency, no browser download; tests in the repo's workflow on Node 22, never on the owner's machine. **Must**, **CI** |
| NFR-008 | Privacy | Repo content | examples and plants from the cart model only; no company or people's names, ticket ids, home paths or real map data. **Must**, **phase 7 run** (a search of the changed files; `README.md` rules) |
| NFR-009 | Security | The reader's record and the map folder | 0 calls outside the allowed list; 0 files changed by the reader (FR-003 AC 2, AC 7). Held by the task, checked after the run, not blocked. **Must**, **phase 7 run** (new 2026-12-12) |

## Cost and time per map

From the phase 3 trial, the loop check and phase 7's runs (#58, stand-in readers on Sonnet), on the 19-element cart copy; their page runs are page runs, not checked against the new allowed list. No dollar figure: no completion notice splits input, cache and output. Screenshots add calls and tokens: no run so far took one at each step, so the visual walk is unmeasured; phase 5's probe measures it and sets NFR-001 from it.

| Path | Own time | Tool calls | Tokens (task segment) | End to end | Source |
|---|---|---|---|---|---|
| Visual walk: a first-view look at each step and the full map at Fit once per flow (the requirement) | unmeasured | at least the 12 screenshots on the cart map (10 first views, 2 Fit views), plus zoomed-in looks, waits, the walk's reads and clicks | unmeasured; each screenshot and zoom adds an image | unmeasured | phase 5's probe (FR-020) |
| Page walk, cart copy, 0 presses | 2.1 min | 50 (17 page-script calls and 2 batches: outside the allowed list, so it would not count now) | 99k | - | phase 7 |
| Page walk, seeded copy, 1 press (shallow: change details 3 of 9, elements no step shows 0 of 5) | 67 s | 39, all browser calls | 82k | - | phase 7 |
| Live page, questions answered | 44 to 249 s (R1: 88 s) | 9 to 116 (R1: 41) | 75k to 117k, plus about 49k of opening context in the trial's start | 1 to 8 min | phase 3, per-run table, H21 |
| Live page, one question, normal start | 52 s | 19 | 71k | under 1 min | the loop check |
| Read-only copy, report only (a path removed 2026-12-12; for comparison) | 23 to 57 s | 1 | 38k to 65k | 1 min | R5 (H32); phase 7's copy read |
| Answer per question (idle session) | - | - | not shown | 9 to 20 s; 195 s once while Monitor was off | phase 3, per-run table |
| Real map, about 115 elements | unmeasured; phase 1 estimate 13 to 40 min (assumed) | - | - | - | H23, phase 9 |

The session's own cost per answer is not measured yet (phase 1 estimate only); the cost line gives each map's session answers and their time (FR-013 AC 3). The cap (FR-007) and the wait bound (FR-008) bound the session's work: at most 20 answers a map.

## Measurement Plan

Metrics come from the hypotheses phase 3 deferred to phase 9; results go to `specs/90-measurement/map-recheck-results.md` (never the change detail's `results.md`).

**Window:** the first 5 rechecked real maps after the owner's release (H23: the first 3), read at Day 7 and Day 30 after the release; a count not yet full is reported as so far.

### Primary Metric
- **Metric:** Today or Planned texts the session changed after a reader item (a question or a report line), from the answers section of `recheck-report.md` (H4). The reader checks clarity, not facts (H8), so wrong-fact finds are counted apart (secondary, H9); layout changes are counted apart too (secondary).
- **Baseline:** none; no step re-reads a map for clarity today.
- **Target:** 1 or more across the first 5 rechecked maps. The figure behind it, H4's 6 of 9 on the cart copy, is an upper bound: that session knew the plants. Invalidated if 0 across those maps.
- **Window:** as above; the first 5 maps may take longer than the change-detail window.
- **Source:** `recheck-report.md`.

### Secondary Metrics
| Metric | Baseline | Target | Source |
|--------|----------|--------|--------|
| User questions on flagged elements per 150, rechecked maps against other maps of the same period (H6) | about 10 (`results.md`) | 5 or fewer; invalidated at 10 or more | `feedback.ndjson` minus `recheck-ids.txt` |
| Reader questions the owner marks "I would have asked" (H7, contrarian) | none | prediction under 1 in 4; invalidated at 1 in 2 or more | the owner's marks in `recheck-report.md` |
| Wrong Today or Planned texts found: texts changed after a reader item that the owner judges wrong, not only unclear (H9) | none | 1 or more across the first 5 rechecked maps; read against the wrong texts the owner's first review finds | the owner's marks in `recheck-report.md` |
| Layout changes after a reader item (boxes moved, a text shortened), from the answers section (the owner's change 2026-12-12; no hypothesis behind it) | none | read, no target before Day 7; 0 across the first 5 maps puts the visual check's cost in question | `recheck-report.md`, answers lines "layout changed" |
| Yes at the ask, with the mode (H28) | none | 3 or more of 5 new maps; 1 or fewer: run on request only | `recheck-ids.txt` with `recheck-report.md`, per new map; the report's mode |
| Reader minutes, answer minutes (median), the owner's yes or no on the cost (H23) | cart: 44 to 249 s own time without screenshots | reader 40 min or less, answers 3 min or less, accepted on 2 of 3 | the report's cost line, `feedback.ndjson` against revision times |
| Teammate questions on texts the recheck answered (H15, P2) | none | 0 on 3 shared maps | the owner's count |

### Guardrail Metrics (MUST NOT degrade)
| Metric | Current | Threshold | Alert if |
|--------|---------|-----------|----------|
| Reader entries left in the change-detail count, and user entries left out of it (H12, H31) | none (no recheck) | 0 either way | 1 or more on any map |
| Reader `challenge` or `choose` entries stored (H26) | none | 0 | 1 or more |
| The step 2 re-read reported at the first revision (H10) | in the skill | every new map | a new map without it |
| Reader run time (H23) | cart: up to 249 s own time | 60 min | above 60 min on any map |
| Questions left unanswered, W9 (H19) | cart: 0 in every run | read, no target | more than 2 on a map (FR-008's stop) |
| Files in the map folder changed by the reader (decision c) | none | 0 | 1 or more on any map |

**What if the metrics move for other reasons:** user questions fall also on smaller maps, in a known domain, or in chat-only reviews (the change detail's "Other causes"); they fall on rechecked maps because the answers are already on the page (H13), which is why rechecked maps are reported apart. Fixed texts and moved boxes can come from the session's own second look rather than from the question; the answers section names the question each fix came from.

## Consider the opposite

| P0 requirement | Two reasons it could be wrong or unneeded |
|---|---|
| FR-001 ask | Users may say yes to everything, making the ask noise (H28 measures it). The ask lands at the moment the user starts reading and splits attention; W40 adds a line even where nothing can run. |
| FR-002 start in the background | The loop ran once, idle; a busy session may answer much later (H23). The general-purpose type loads the user's instruction files and memory, which may hold the owner's terms, so its questions are less a newcomer's (decision d accepts it). |
| FR-003 browser only, by task | It reverses carried constraint 5 (limits by setup, H24): the reader holds a shell, file tools, the network and every send tool the session has, while it reads map text that may hold an injected instruction; H24's reader with a shell broke its task once. The record check finds a breach after it happened, it does not block it. |
| FR-004 no fallback | A user whose browser cannot open the page gets no recheck at all, where the copy read named more text plants at far lower cost (R5). A page that opens but cannot be screenshot is treated as not opened, so a text-only reader is never used. |
| FR-005 the walk | With no file read, P3 (in a change detail) and P4 (an arrow no step shows) are found only by a deep walk; no page run has named all four, so the kept line may fail. A full walk on a 115-element map may run past 40 min (H23). |
| FR-006 asking through the page | Questions show on the user's page as "waiting for Claude" on elements the user never chose (risk "user interrupted"). A layout question may get "no change" when the session cannot place boxes better, using a press of the cap. |
| FR-007 cap | 20 may cut most of a real map's points into C, more so with layout points; the session may still be busy for 20 answers. A formula on elements ignores how dense the texts are. |
| FR-008 wait bound | 10 re-reads may be short for a busy session, so answers land after the reader ended and go unchecked. The 2-in-a-row stop may end a walk early on a briefly busy session. |
| FR-009 stamp | A user who opens the reader's address gets stamped; only FR-004 AC 3 prevents it. Without the real-click option, a reader that broke its task could still post by script from its own address; the record check (FR-006 AC 5) finds it after the run. |
| FR-011 session handling | Answering the user first may starve the reader; FR-008 then marks its questions unanswered. Moving boxes for a layout answer resets boxes the user dragged. |
| FR-012 ids file | The count owner may prefer a field in the log; the file is what its interface takes today. An empty file left by a recheck that did not run reads as "rechecked" unless read with FR-015 AC 1. |
| FR-013 report | A long C list on a big map may bury the few points that matter; the summary shows 5 a list. Section F's line per view grows with a real map's steps; the summary does not show F. |
| FR-014 next to the re-read | Users may take the recheck as the fact check; W5 and the one line in `SKILL.md` say otherwise. Two subagents on one new map may feel like too much; the re-read stays required by the change detail's measurement. |
| FR-015 window maps | Keeping the recheck off until 2027-01-10 would keep the count clean; but the first real use is the next new map. Counting rechecked maps apart shrinks the window; the owner decides at Day 7. |
| FR-019 visual check | Sonnet's judgement of a screenshot is untested here: it may name faults that are not there (the clean control guards it) or miss small ones. Screenshot size depends on the reader's viewport, which may differ from the user's screen, so a map fine for the user may read as too small. |
| FR-020 the gate | One run a copy, with no rerun, makes a pass or fail partly chance. The probe's plants sit on other elements and places than the gate's, but are of the same kinds, so the walk depth may still fit them. |

## Questions and answers

Automatic mode: no one was asked. Each question a step asks the user, answered from the briefs and docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs, in which order? | The initiative brief (Setup first), the problem brief, the validation results, the loop check, the carried constraints, the product research and hypotheses, the skill's files | the run's task |
| 1 | Confidence ceiling? | Low | validation results, header |
| 1 | Does the validated scope match this spec? | BUILD on the validated subset; the page loop is outside it, and is in this spec as *exploratory* after the loop check, with the report as the floor | validation results, "Commit decision"; item 1 |
| 1 | Checkpoint: confirm the understanding | Not asked: no human in this run | Automatic mode |
| 2 | Personas missing? | Map user, count owner, teammate: the "Who" of SP1-SP4; the session and the reader are actors, not personas | the problem brief |
| 2 | Priorities right? | P0 from the validated subset and the owner's idea; P1 from H22, H5, H19 and the risks; P2 from hypotheses deferred to phase 9 | validation results, Summary |
| 3 | What counts as unclear? | A no to one of the four fixed questions Q1-Q4; agreement between runs is not shown (H3) | the trial's full reader task; H3 |
| 3 | May the reader open `source` links? | No: it would break "no context"; facts stay with the step 2 re-read | hypotheses, H10 |
| 3 | Design maps only, or `explain` maps too? | Both; the report names the mode | the owner's idea ("the first time the skill draws a map"); H28 |
| 3 | Reach, fallback, model, sender, cap, limits? | The decision table above | each row's source |
| 3 | Rechecks on maps the change-detail window counts? | Yes, with the ids file and the map counted apart | H13; Window; the brief's first real use |
| 3 | Metrics? | Only those of the deferred hypotheses: texts changed after a reader item primary (H4); H9 (wrong-fact finds), H6, H7, H28, H23, H15 secondary; H12, H26, H10, H23, H19 guardrails | hypotheses, "Not Selected"; the phase 4 panel, R10 |
| 3 | Checkpoint: completeness and priorities | Not asked: no human in this run | Automatic mode |
| 4 | Where to write? | The Setup section's paths with the `map-recheck-` prefix, not the skill's default names; `index.md` with a row for the ux spec to come | the initiative brief, Setup |
| 5 | Branch, staging, message? | This run's own phase 4 branch, files staged by path, a `[phase 4] …` message, in place of the skill's default branch, staging and message | the run's task; the run rules |
| 6 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
| 1 (rerun 2026-12-12) | What changes, and is it a proposal? | The change brief's seven points and decisions (a)-(e) are the owner's decisions, applied as written | the change brief, header |
| 1 (rerun) | Confidence ceiling after the change? | Still Low; the layout check rests on no trial, so its story is *exploratory*; its pass line blocks all the same (changed 2026-12-13, rerun panel R3) | validation results; the change brief |
| 1 (rerun) | Does the scope still match the validated subset? | It drifts: the copy read, the validated floor (H29, H32), is gone, and the visual check was never validated; recorded as superseded items 1 and 5 and as the kept text line | carried constraints; the change brief point 6 |
| 2 (rerun) | Stories to add or remove? | Add US-016 (visual check), US-017 (told when no recheck can run), US-018 (browser only); remove US-008 (copy path); 17 active, over the guide of 15, not split | the change brief points 1, 4, 6, decisions a, b |
| 3 (rerun) | How does a layout problem reach the session? | The brief's default: "Ask / comment" on the element, reason starting `layout: `, inside the cap, a look again after the answer; no element: the report only | the change brief, "Open for the spec to settle" |
| 3 (rerun) | Pass lines? | Text: P1-P4 NAMED, the old gate, kept; layout: all N plants kept, each NAMED at its place; clean copy 0 NAMED at the plant places; not moved; a fail blocks marking the item PR ready (rerun panel R3, R7) | "Do not lower a pass line to fit them" (the change brief); decision "Pass lines" |
| 3 (rerun) | A did-not-run map: rechecked or not? | Not: the empty ids file stays (FR-012), no report is saved, a later request may run it; the count reads a file with no report as not rechecked (FR-015 AC 1), as W39 already did | W39 (phase 6); FR-012 AC 5 |
| 3 (rerun) | A metric for the layout check? | A secondary row with no target, from the answers section; the step says to add no metric outside the hypotheses, but the owner's change postdates them and needs no new data source | step 3, "Measurement plan"; the change brief point 1 |
| 4 (rerun) | Which files? | The three files here and `index.md`; the ux spec is the ux step's (it runs next) and the ui spec phase 5's, so the visual walk's page details are open questions for the ux step | the run's task |

## Not in scope

- A fact check by the reader, a lint script (H29 found 0 plants).
- Any read of a file, the model or the state as text by the reader; the read-only-copy path; the HTTP reader (removed 2026-12-12).
- More than one recheck a map; a second reader on the same map, to compare runs (H3) or as a floor.
- The change-detail count itself (outside the repo) and the change detail's results file.
- A dollar figure; tuning on real maps (phase 9).

## Open questions

**For the ux step:**
1. The ask's place and look in step 3's message, W40 in its place, and how W2, W41 and the summary (T8) read in chat (all three lists, or only "Still unclear").
2. How the user's page shows the reader's entries: today an element the reader asked about shows "Feedback on this is waiting for Claude" to the user, who never asked. Mark them as the recheck's, or not?
3. Should the page say a reader is on it (the watching line)?
4. The reader's visual walk: the order of "Show full map", "Expand all" and "Fit", which views it screenshots at each step (one screenshot of the whole window, or one per part), and how it leaves the view as found ("Show full map" and "Expand all" are shared by tabs of one address).
5. How the reader finds and selects the elements no step shows by clicking and looking, with no model text: arrows are hidden from the accessibility tree, and readers clicked by coordinate.
6. How a layout question reads to the user on the page (W45), what the session's answer looks like (a moved box, a revision note), and whether W14's counts line should count layout changes apart from "texts changed".
7. What the reader's page shows when the server refuses a press (403).

**For phase 5:**
1. Which browsers count (an ADR, superseding ADR-007 and ADR-008, from 011): a browser tool that opens the map's 127.0.0.1 page in a tab the reader opens itself and takes screenshots of it; how the session tells, before the ask, that it has one (the general-purpose reader takes the session's tools).
2. The real-click option (decision e): take it or not; if taken, the `live/graph.html` change and hand checks H1-H18.
3. The probe walk (FR-020): its copy, with plants on other elements and at other places than the gate's seeded copy, and from it the walk depth (FR-005 AC 2, AC 3), the cap's numbers and NFR-001's bound, written before the gate run; and W1's "reports in minutes", checked against the probe's time (W1 stays at 25 words).
4. The layout plants: which candidates, where on the cart map, and the scorer packet's form for them.
5. Resolved 2026-12-13 for the `computer` actions (the owner's answer: FR-003 lists them; FR-008 waits with `wait`). Listing tabs: allowed (ADR-012; FR-003 and decision "Limits" name it since the phase 5 panel).
6. The README's "Needs" cell once W36 is gone (a browser tool for the recheck).
7. Resolved for the script: `live/recheck-ids.mjs` writes `recheck-ids.txt` (FR-012). Dropped: the session runs no test for a setup that waits on subagents (FR-002 AC 5, AC 6).
8. Whether the reader loads its page address before each later flow, so that flow's first view opens at the page's own zoom rather than the zoom kept from the previous flow's Fit (ux spec, rule 4).

## Review changes

History. The phase 4 panel's rulings R1-R13 and the phase 5 review's rulings shaped this spec before the requirement change 2026-12-12; their lines on pass 1, the read-only-copy path, the copy reader, FR-018, the agent files and the Browser pane only are superseded by it (section "Requirement change 2026-12-12").

The phase 4 panel's rulings R1-R13 (not the phase 3 trial's runs R1-R5), one line each: what changed and where.

- **R1** One reader, two passes: FR-005 (pass 1 reads the model text at `GET /api/state`, pass 2 walks the page; AC 4 met by pass 1; AC 1-3 checked in the reader's tool calls); FR-002 (two addresses and U in the task; a second reader only when the page did not open, FR-004 AC 4); FR-004; FR-012 AC 4; decisions "Reach" and "Fallback"; cost table first row (an estimate: a browser run plus R5); NFR-001; ux spec Concepts A and C, rule 4 (`merge` not tried), new rule 6, D2, open question 7; spec proof part 1 (U in the task).
- **R2** Server stamp kept: FR-009 says why (an `explain` with no text carries no mark; H30 is not exact with user entries in the window), names H11 and H30 as alternatives, makes AC 3 a phase 7 ship gate, and leaves a second token or a second port to phase 5 (open question 5); decision "Sender"; ux spec "no page change; one server change" (summary, Concept A, Recommendation, page changes table).
- **R3** New FR-018: the page path only when a reader with no shell and no file-write tool can be started, else W1b and the copy path; the copy reader gets one path outside the map folder and a file-read tool where a setup can set it, else phase 5 picks (FR-002 AC 2, FR-003, FR-010, decision "Limits", phase 5 question 1 with the options); W3 reason `no way to start a reader with no shell here` (spec proof table, T2, part 3); T0; US-005, US-008.
- **R4** Every criterion tagged CI, phase 7 run or Phase 9 (tag list at the top, FR-001 to FR-018, NFRs); `live/recheck-ids.mjs` rebuilds the ids file (FR-012, FR-009 AC 4) with its pinned test (spec proof part 3); phase 5 open question 3 resolved for the script.
- **R5** W1 in step 3's message in a local session with a browser tool and the reader setup, W1b otherwise, and in the cloud W1b in the message with the Artifact link (FR-001, T0, T1, ux spec "The ask"); the up-front "waits on subagents" test dropped (FR-001 AC 1, FR-002 AC 5, T0, W1b's place, phase 5 question 2); FR-002 AC 6 exploratory; "Yours are answered first." dropped from W2 (ux spec D6).
- **R6** An empty `recheck-ids.txt` at the reader's start, rebuilt at the end (FR-012, new AC 6; T9); FR-012 AC 5 "never overwritten by a later recheck"; the ask once per session per map, a "no" not remembered across sessions (FR-001, NFR-004, US-001, ux spec "The ask").
- **R7** FR-008 bounds the wait by re-reads, written in each B line (`Re-reads: {n}.`: spec proof part 1, T6, T7, pinned test); FR-008 AC 2 exploratory; FR-005 AC 1-3 tied to the reader's tool calls and the entries' element ids.
- **R8** NFR-001: 15 min, 80 tool calls, 40 min end to end, set before the trial, no moved bound; the cap formula labelled a guess with phase 9 its first test (FR-007, decision "Cap", spec proof part 1); FR-007 AC 1 CI arithmetic, AC 4 the phase 9 behaviour test; T7 X's 131 calls marked as a fail.
- **R9** "P1 and P2 named, 3 of 4 plant-runs" for H1 (US-002, FR-005); H27 "a desk draft" (FR-001, FR-002 AC 4, FR-014, NFR-003, NFR-004, US-001, spec proof part 3, ux spec "The ask"); FR-003 AC 3 labelled weak.
- **R10** Primary metric: texts changed after a reader item (H4), H4's 6 of 9 named an upper bound; wrong-fact finds (H9) a secondary row; Q&A metrics row; ux spec project goal.
- **R11** W1 "It asks me on this page, takes a few minutes, then reports what was unclear." (first sentence reworded to "Run a recheck by a Sonnet subagent with no context?" to stay at 25 words); T8 heads "Found unclear", "Asked", "Still unclear after the answers", W23 "Look first at: Still unclear.", W25 for no-change answers, W24 last line; W14, W15 "answered while it read" with late answers counted apart (spec proof part 1); W9 "no answer in time"; T0 "unclear counts as no"; W3 reason "this setup would wait on the reader", only for a session that already knows (FR-002 AC 5, exploratory); T8 cap 25 to 26 lines for W23 (FR-013 AC 5).
- **R12** "stop recheck" stops the reader only and the review stays open: FR-013 AC 7, W22, T8 M5, length row, pinned test; W2 adds "Say "stop recheck" to end it."; ux spec D8, edge cases, open question 3; US-010.
- **R13** W2 adds "Answers may reset boxes you dragged." (W2 trimmed to 29 words); FR-011 answers waiting reader entries in one revision (new AC 6); a revision that answers both starts its note with the user's item, then W13 (FR-011 AC 3, T4 render and length row, W13 pinned test).

The phase 5 review's rulings Q1-Q15 (written "ruling Qn" here, apart from the reader's questions Q1-Q6), one line each for those that change this file:

- **Phase 5, ruling Q1** The Browser pane only: decision "Reach"; FR-001 (W1 needs the Browser pane, AC 1); FR-004's requirement.
- **Phase 5, ruling Q2** Exact tool names: FR-003's requirement (no other server, no tool search) and AC 1 (the test reader also tries another server's tool; its real tool list is compared).
- **Phase 5, ruling Q3** No Explore, no recheck without the definitions: decisions "Fallback" and "Limits"; FR-001 (no ask, AC 1, AC 6); FR-003 (and AC 5's pointer, now FR-018 AC 4); FR-010 (`Read` only by its definition); FR-018's requirement, AC 2 and new AC 4; FR-003 and FR-018 rows of "Consider the opposite".
- **Phase 5, ruling Q4** The reader's type by exact name: FR-018's requirement (the plugin name, or a bare name whose listed tools equal the shipped ones).
- **Phase 5, ruling Q5** The 60-entry backstop and the closed reader listener: FR-009 new AC 5; FR-009's "one server change" reworded.
- **Phase 5, ruling Q6** The server appends ids: decision "Sender"; FR-012's requirement and new AC 7.
- **Phase 5, ruling Q7** Server gone mid-run: FR-013 new AC 8 (W35).
- **Phase 5, ruling Q12** The reader's report is data: FR-011.
- **Phase 5, ruling Q13** Library names: the Q&A rows on branch and message and on the notice.
- **Phase 5, ruling Q14** Report header and cost line: FR-013's requirement and AC 3; FR-010 (the copy's folder, deleted at the end); "Cost and time per map".

The phase 4 rerun panel's rulings R1-R11 (2026-12-13, after the requirement change; written "rerun R1" here, apart from the first panel's R1-R13), one line each: the ruling, the finding it answers, what changed and where.

- **Rerun R1** The user's first view (ux reviewer B1, M1, minor 2; the owner agreed 2026-12-13): FR-019 (a first-view screenshot in "Only this flow" at each step, the full map at Fit once per flow, zoom in region by region, "too small at Fit" a finding; a text fault there asked, a page placement fault there W46 and not asked; AC 3 says which plants are scored in which view); FR-005, FR-006, FR-020; FR-011 and T4 (the note adds `"Only this flow" does not show it`); decisions "Visual check" and "Layout problem to the session"; the change section's D9 line; spec proof W46, T6 F per view, X's page layout point; ux spec D9, Recommendation, rules 4 and 7-9; US-016.
- **Rerun R2** Computer actions (architect M1, and the FR-008 wait question; skeptic M1 for the address and key bans; the owner agreed 2026-12-13): FR-003 (the action list, where typing goes, the bans, detection not a block; AC 7 checks every `type` and `key` text); FR-008 (`wait` between re-reads); decision "Limits"; the change section's line; phase 5 question 5; W43, W44; ux spec's browser-only table, D2, D10, D13, open question 3.
- **Rerun R3** A failed pass line (skeptic B1, minor 1; the owner agreed 2026-12-13): FR-020 requirement and new AC 6 (a failed line blocks marking the item PR ready, the owner decides, no second run, no run renamed a probe); *exploratory* dropped from every **Must** line (FR-002 AC 1, FR-004 AC 5, FR-005 AC 4, FR-008 AC 3, FR-019 AC 3) and the tag legend fixed; the confidence paragraph, the pass-line evidence, decision "Pass lines", two Q&A rows.
- **Rerun R4** The reader's record (skeptic M3, architect M2): defined once, under the tags; FR-006 (buttons clicked by ref; AC 3, B names the call; AC 5, the tie to "Sent." and what it cannot catch); FR-019 AC 1 (by the count and order of calls); FR-003; spec proof part 1 "press call", T6 and T7 B lines, pinned test; ux spec rule 10.
- **Rerun R5** Folder check (skeptic M2, architect minor 1): FR-003 AC 2 (the snapshot before the reader starts, the publish count's source, step 4's outputs, the `.recheck-ended` mark).
- **Rerun R6** Evidence labels and the NAMED rule (skeptic M4, minor 2): "page runs, not checked against the new allowed list" on the pass-line evidence, the cost section, the FR-005 and FR-020 sources, ux spec D2 and US-002; phase 3's NAMED rule quoted in FR-020; ASKED a miss (FR-005 AC 4, FR-019 AC 3) and not counted on the clean copy (FR-005 AC 5, FR-019 AC 4).
- **Rerun R7** The layout pass line (skeptic M5, architect M3): FR-019 AC 3 "all N plants kept, each NAMED at its place"; FR-020 (the keep rule at the viewport of the reader's tab, N quoted; AC 1, AC 2's first-screenshot check, AC 4); decision "Pass lines".
- **Rerun R8** The probe copy (skeptic M6): FR-020 (the probe's plants on other elements and at other places than the gate's); phase 5 question 3; the FR-020 row of "Consider the opposite".
- **Rerun R9** Walk counting and the intro bar (architect minor 2): V = the steps plus one Fit view per flow, 12 on the cart (FR-002, FR-019 AC 1 and AC 2, decision "Visual check", the cost row; spec proof header, part 1, T6, T7, pinned test); "Got it" closed before the first screenshot (FR-005; ux spec rule 3).
- **Rerun R10** Numbers before the gate (architect minor 3): FR-020 new AC 7.
- **Rerun R11** Chat wordings (ux reviewer M2, M3, M4, minor 1): new W47 after the summary's lists (FR-013 requirement, AC 5 at 27 lines, new AC 10; T8 renders and length rows); a layout item in X's summary; W14 without "(live page)"; W40 `No recheck offered: {why}.`; W1 adds the layout check, keeping "a Sonnet subagent with no context"; W2 says the reader opens its own tab, "Answers move boxes you dragged back."; W41 ends `Check that the map's address opens, then ask again.`; T0 at 599 bytes; phase 5 question 3.
- **Phase 5 probe** (phase 5 change from the probe walk, 2026-12-13): a call to a tool name that does not exist is reported and does not void a run; a call to any existing tool outside the list still does (FR-003 AC 7; ADR-011).
- **Phase 5 panel** (2026-12-13, after the probe walk; architect M3 and M5, the session's own gaps 1-3): NFR-001 (end to end from the Agent call to the end of the session's end steps, the setup before it reported, not bound; ADR-014, amendment 4); FR-003's requirement, AC 7 and decision "Limits" (listing tabs, `tabs_context`); FR-003 AC 2 (`.watching`); FR-019 AC 1 (before a step's first view, "Got it" at the first step and the press back to "Only this flow"); open question 5 closed.
- **Phase 5 probe 2** (2026-12-13, after the second probe walk; ADR-014, "Amendment after probe 2"): FR-006 (the reader asks about each point within the cap; `not asked` only for a point it cannot tie to one box or arrow, or past the cap); FR-008 (the wait phase 5 set: two `wait` calls of 10 s, one after the other, 20 s; both probes waited so). NFR-001's text unchanged; the bound phase 5 wrote is ADR-014's: 15 min, 506 tool calls, 16 min end to end.
