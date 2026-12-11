---
title: "UX Design: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# UX Design: map recheck

The reader works in its own tab through the same two buttons a user has. The user's page shows its questions as any feedback waiting for Claude, and its answers as revisions marked W13. The chat gets one ask, one start line and one summary. No page change; one server change (the reader's stamped address, FR-009): `live/graph.html` does not change.

Wordings W1-W25 and renders T0-T10 are in [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md); requirements FR-001 to FR-018 in [`map-recheck-requirements.md`](map-recheck-requirements.md). Line numbers below are `live/graph.html` at this branch.

The feature has two human readers, often one person: the **owner in chat** (the ask, the start and end lines, the report) and the **user on the page** while the reader works. The **reader** (the subagent) uses the page too; its needs are in "The reader on the page".

## Problem

### Core problem
**Problem:** The map user gets a map that nobody but its author has read, and finds the unclear texts only while reviewing it. A reader who would ask about them works on the same page at the same time, so its questions and answers must not get in the user's way.

### Jobs to be done
1. **Primary:** When the skill hands me a new map, I want a newcomer to read it and ask where it is unclear, so I can review a map whose unclear texts are already answered or listed.
2. When the reader works on my page, I want to tell its questions and answers from my own, so I am not misled about what I sent or what changed.
3. When it ends, I want to know in a few lines what is still unclear and what changed, so I know where to look first.
4. (Count owner) When I count user questions, I want the reader's entries listed apart, so the count stays the user's.

### Mental model
- The user thinks of the recheck as a colleague who reads the same printout at the next desk and asks the author, not as a test or a fact check.
- Words they use: map, flow, step, box, arrow, "Explain this", "Ask / comment", "waiting for Claude", revision, done.
- Expected relations: a question shows on the element it is about; an answer replaces "waiting"; a revision note says what changed; their own clicks are theirs.

### Project goal
**Efficiency:** fewer questions the user must ask at the first review, and fewer unclear or wrong texts reaching the design doc (requirements, Measurement Plan: texts changed after a reader item primary; wrong-fact finds, H9, and H6 secondary). The UX must cost the user nothing on "no" and little attention on "yes".

## User journey

### Before
- **Context:** the session has drawn the map, run the step 2 re-read of 5 `today` cells, and started the server.
- **Trigger:** step 3's message: what the map is, its address, what to do first, the points that need the user, "done" ends the review, then the ask (W1 or W1b).
- **Today without the recheck:** the user is the map's first reader; the hand walk found 2 wrong texts this way.
- **Emotion:** eager to open the map; little patience for a long question.

### During

| Step | User's question | What happens | Emotion | Load |
|---|---|---|---|---|
| Ask | "Do I want this?" | reads the last line; replies yes, no, or opens the map | curious, busy | Low |
| Start | "What will it do to my page?" | W2 (or W3) in chat | reassured or wary | Low |
| While it works | "Did I send that? Why is this box ringed?" | rings and "waiting for Claude" on elements the reader asked about; "Recheck answer: …" in the status bar at each answer | possible confusion | Medium |
| Own clicks | "Is my question slowed?" | the user's entries are answered first when the session is free (FR-011); W2 does not promise it | confident | Low |
| End | "What is still unclear? What changed?" | the summary (T8) in chat | relief, or doubt | Medium |
| After | "Is the map right now?" | W5: clarity, not facts | must not over-trust | Low |

### After
- **Result:** answers on the page, fixed texts, `recheck-report.md` and `recheck-ids.txt` in the folder.
- **Follow-up:** the user reviews the "Still unclear" points, then says "done".
- **Success signal:** the user's first review needs fewer questions; the report's "texts changed" count.

### Opportunity points
1. Pain at the ask: it lands when the user starts reading (requirements, "Consider the opposite", FR-001).
2. Confusion on the page: rings on elements the user never chose, and lines that count the reader's items with the user's.
3. Disturbance: the reader shares the user's browser (tabs and stored view settings), found by the local check below.
4. Trust: a short or empty report read as "the map is right" (risks HIGH, phase 1).
5. Reader reach: arrows are not in the accessibility tree (L121); 0 of 5 browser readers in phase 3 named the plant on the arrow no step selects. Pass 1 reads it in the model text (FR-005).
6. Reader errors: a forbidden press, a gone element, a closed review.
7. Automation: no chat line per reader entry; the session answers on the page.

## UX research

Web searches were run for the problem types. The findings come from the search summaries; the pages were not opened. They add to phase 1's product research (curse of knowledge, cognitive walkthrough, one reader finds about a third).

### Interaction patterns
1. **Passive status, not interruptions.** Status that needs no action is shown in place and read when wanted; urgent, action-needed messages may interrupt (NN/g indicators, validations and notifications; Cedar status pattern, `role="status"`). Fits opportunities 2 and 7: rings and the status bar, no chat line per entry.
2. **Ask at the moment of need, after the user's own action.** Asking on load, with no context, blocks the task. Asking right after the thing it is about works better (web.dev permission UX; Chromium "You probably don't need a permission prompt"). Fits opportunity 1: the ask follows the map's delivery, as one line.
3. **Diagram parts reachable without a pointer.** Accessible diagrams give nodes and connections roles and names, often through one focusable container and `aria-activedescendant` (Telerik Diagram ARIA docs; W3C SVG-AAM). Lists of nodes and edges are easier to follow by their links than in a flat order (nonvisual data-structure study). Fits opportunity 5. It is not built here (decision D2).

### Behavioral insights
1. **Users must tell an agent's work from their own.** In shared canvases, seeing the agent's progress kept people in control. A probe that could not tell agent edits from user edits misread the user's work (concurrent human-agent workspace study). Applied: W2 says where the questions show; W13 starts every answer's note; the reader works in its own tab.
2. **Error messages say what happened and how to recover, near the source** (NN/g error message guidelines; Google error-message course). Applied: W21 names whose address it is and what it can send. It shows in the line under the note box.
3. **One reader finds only part; synthetic readers are favourable** (phase 1). Applied: W5 and W6 stay in every summary. An empty list never reads as "clear".

### Anti-patterns to avoid
1. **Interrupting for low-urgency events:** a chat line per reader entry.
2. **Asking with no context, or blocking the task:** an ask before the address, or a wait for the answer.
3. **Agent work that looks like the user's:** unmarked revisions; the reader acting in the user's tab.
4. **Generic errors:** the trial patch's `Not allowed for this link` says neither what was refused nor whose link it is.
5. **A clean report read as approval** (risk HIGH, phase 1).

### Local check (this host, the Browser pane, a scratch copy of the cart map)
| Check | Seen |
|---|---|
| Note box | found by its placeholder "Ask a question, or say what should change" |
| "Show full map" | not found by its visible text: the Browser pane's tree names it by its tooltip "Hide boxes and arrows the current flow does not use" (L119); Today, Planned and Compare by their tooltips too; the step list's buttons had no name; "Next ▶" had |
| Boxes, groups | box buttons and group headers ("DOMAIN · Orders") are in the tree; arrows are not (L121) |
| One arrow no step selects | on the full map after "Fit", one click at the middle of ProductService.Get → products DB selected it; the panel read "Selected connection", "ProductService.Get → products DB", "db existing load". One click by this step, not a reader run |
| A server error on the page | "Ask / comment" with an empty note: the line under the note box read "Write a note before sending"; `feedback.ndjson` stayed 0 bytes |
| Stored view | after "Show full map" in one tab, a new tab on the same address opened in the full map (`dfw-only-flow` = `0`) |
| Tabs | a navigate with no tab id acted on the tab in front |

### Sources
- [Indicators, Validations, and Notifications](https://nngroup.com/articles/indicators-validations-notifications) (NN/g): passive status against interruptions
- [Status notifications](https://cedar.rei.com/patterns/status) (REI Cedar): `role="status"` without interrupting
- [Permission UX](https://web.dev/articles/push-notifications-permissions-ux) (web.dev) and [You Probably Don't Need a Permission Prompt](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/docs/security/no-prompts-please.md) (Chromium): ask after the user's action, in context
- [Diagram WAI-ARIA support](https://www.telerik.com/kendo-react-ui/components/diagram/accessibility/wai-aria-support) (Telerik) and [SVG Accessibility API Mappings](https://www.w3.org/TR/2018/WD-svg-aam-1.0-20180510) (W3C): reaching nodes and connections
- [Nonvisual support for data structures](https://arxiv.org/pdf/2601.19168) (2026): edges followed by their links
- [Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/) (NN/g) and [Writing helpful error messages](https://developers.google.com/tech-writing/error-messages) (Google)
- [Concurrent human-agent interaction in shared workspaces](https://arxiv.org/pdf/2603.02050) (2026): telling agent edits from the user's
- Phase 1: [`../10-research/map-recheck-product-research.md`](../10-research/map-recheck-product-research.md)

## Concepts

### Concept A: the reader in its own tab, through the same buttons
**Core idea:** no page change; one server change (the reader's stamped address). The reader reads the model text once (pass 1), then asks with "Explain this" and "Ask / comment" from its own address and tab (pass 2). The user sees its questions as feedback waiting for Claude and its answers as marked revisions.
**Mental model:** a colleague at the next desk asks the author about the same printout.
**Flow:** yes in chat → W2 → rings appear where the reader asks → answers land with "Recheck answer: …" → T8 in chat.
**Techniques:** first principles (fewest new parts); separation in space (own tab and address, one map).
**Addresses:** 1, 2 (by W2 and W13), 6 (server refusal), 7.
**Trade-off:** the user's page shows signals the user did not cause. The reader reaches some arrows only by a click at a point on the screen.

### Concept B: the reader's questions kept off the user's page
**Core idea:** the server sends each address only its own waiting entries, so the user sees only the answers.
**Mental model:** a proofreader who hands back corrections, not questions.
**Flow:** yes → W2 (reworded) → no rings on the user's page → answers land with W13 → T8.
**Techniques:** inversion (show the result, not the process); separation in condition (by address).
**Addresses:** 2, 7.
**Trade-off:** answers arrive with no visible question. The user cannot see where the reader is asking and may ask the same. It needs a change to `/api/state`.

### Concept C: a list from the read-only copy, answered in one revision
**Core idea:** the reader reads the copy and reports, sending no questions. The session answers its list in one revision.
**Mental model:** a marked-up draft returned once.
**Flow:** yes → W3 → nothing on the page → one revision with W13 → T8 with W17.
**Techniques:** first principles (1 tool call, 0 entries, 1 revision: H32).
**Addresses:** 1, 2, 3, 5, 6 (nothing to press).
**Trade-off:** the reader never checks the answers (H5), and it is not the owner's "asks through the page's buttons". FR-004 to FR-008 choose the page. Its read is pass 1 of A's reader (FR-005), and alone it is FR-010's path.

## Evaluation

### Scorecard
| Heuristic | A | B | C |
|---|---|---|---|
| Cognitive load (user) | ~ rings the user did not cause, primed by W2 | + | + |
| Learnability | + the signals of the user's own clicks | ~ answers without a question | + |
| Efficiency | ~ up to cap more revisions | ~ the same | + one revision |
| Error prevention | ~ server refuses; tab and storage rules in task text only | ~ the same | + nothing sent |
| Feedback and status | + question, then answer, in place | - | ~ only at the end |
| Flexibility | + follow-up questions (H5) | + | - none |
| Accessibility | - arrows by a click at a point only, for keyboard users too (today) | - the same | + the copy holds the model |
| Goal alignment | + answers land where the user reads | ~ | ~ fallback |

### Project goal alignment
- A: answers sit on the elements the user will read, and the reader checks them (H5). The user's own review stays first.
- B: the same answers, less visible; risk of the user asking again.
- C: cheapest and calmest, but no loop. Its read is A's pass 1; alone it is the copy path.

### Anti-pattern risks
- A risks "agent work that looks like the user's": W2, W13 and the reader's own tab mitigate it. The "Claude handled N item(s)" line stays an accepted cost (below).
- A and B keep "diagram reachable only by pointer": D2.
- All risk "a clean report read as approval": W5 and W6 everywhere.

### Recommendation
**Concept A.** It is the owner's idea and the binding requirements' path, with no page change and one server change. The research point that agent work must be told apart from the user's is met by W2, W13 and the separate tab. C's read is pass 1 of A's reader (FR-005); alone it is the copy path (FR-010).

### Decisions (Automatic mode: each taken by the lean)
| Id | Decision | Options | Lean, taken | Choose the other if |
|---|---|---|---|---|
| D1 | Reader entries on the user's page | A show as waiting / B hide | A: visible, primed by W2, no change | on the first 3 real maps the user asks about rings or "Claude handled" lines they did not cause |
| D2 | Arrows no step selects | no change: full map, click at a point / arrows in the accessibility tree (`graph.html` change) | no change | phase 7's reader reads fewer than 5 of 5 on the cart copy, or the session's only browser tool cannot click at a point (Playwright MCP without its vision mode) |
| D3 | The summary's lists | all three, as T8 / "Still unclear" only | all three | the owner asks for a shorter summary at Day 7 |
| D4 | The page says a reader is on it | no (W2 in chat, W13 on the page) / a sentence in the watching line (`graph.html` change) | no | users open the page without reading chat and ask about the rings |
| D5 | Which reply is a yes | the user's next chat message after the ask / any later yes | next message; a later "run the recheck" is FR-016 | - |
| D6 | Tell the user their entries go first | yes, W2 + "Yours are answered first." / no | no: it fails when the Agent call blocks the session (FR-002 AC 6); W2 states only what holds on every path | the session can tell, before W2, that its Agent call will not block |
| D7 | Text of a refused press | W21 / the trial's `Not allowed for this link` | W21 | - |
| D8 | Stopping only the recheck | a "stop recheck" message stops the reader only, the review stays open, summary W22 / only "done", which ends the review too | stop the reader only; W2 tells the user how | - |

## Interaction design

### Core flow
| Step | User sees | User does | System responds | User's state |
|---|---|---|---|---|
| 1 | step 3's message, last line W1 (W1b on the copy path) | opens the map; replies, or not | nothing until a chat reply | reading |
| 2 | - | next chat message: a yes in any words | Agent call in the background; W2 or W3 | informed |
| 3 | rings and "waiting for Claude" where the reader asked | reviews; clicks; may say "stop recheck" | own entries answered first when the session is free; no chat line per reader entry | possibly curious |
| 4 | "Updated to revision N: Recheck answer: …" | reads on | `explain`, text fixes, W13 note | informed |
| 5 | T8 in chat | reads "Still unclear" | files written | knows where to look |

### The ask
- Local session with the desktop Browser pane and the page reader's definition (FR-018; phase 5 review: Browser pane only, no Chrome): W1, the last line of step 3's message, after "Saying "done" in chat ends the review." (T1). Otherwise, with the copy reader's definition, W1b there; with no reader definition, no ask (ADR-008). Cloud session with the definitions: W1b, the last line of the message that carries the Artifact link (FR-001). It is a question, so it is the thing to answer. The address comes first, so the user can open the map at once (US-001; H27, a desk draft; W1: 25 words). It says who asks (me, on this page), that it takes a few minutes, and what comes back.
- **The user's next chat message decides.** A yes in any words starts the recheck. A no, a message about something else, or an unclear reply is a no, and the ask is not repeated in this session (FR-001 AC 3). A no leaves no file, so a later session on the same map may ask again. Page clicks decide nothing. This rule must sit in `SKILL.md`, since the reference file is read only after yes. T0 reads "Only a yes in the next reply, or a later request, starts it; unclear counts as no" (600 bytes, 150 tokens, at the cap): a later request is FR-016.
- Not shown when the folder has `recheck-ids.txt` or the address was already sent this session (FR-001 AC 2).

### The start line
- W2 (page) or W3 (copy, with its reason), sent right after the Agent call returns, before the reader's first entry (FR-002 AC 1).
- W2 tells the user what they will see on the page, the cap, that answers may reset boxes they dragged, and how to stop the recheck alone ("stop recheck", D8). It does not say their entries go first: that fails when the Agent call blocks the session (D6). W2 is the only place the user learns about the rings.

### The user's page while the reader works (`graph.html` unchanged)
| Where | What | When | Accepted |
|---|---|---|---|
| The element on the map | a pink ring on a box (L48, L268), a halo on an arrow (L291) | from the reader's press to the answer, when drawn in the user's view | yes: W2 says so |
| Legend | " waiting for Claude" (L197) | while any entry waits | yes |
| Panel, when the user selects that element | "Claude is writing an answer…" (L467), "Feedback on this is waiting for Claude." (L473) | the same | yes |
| Status bar | "Updated to revision N: Recheck answer: …", then " k item(s) waiting for Claude." (L530-532); a revision that also answers the user's entry starts with the user's item, then W13 (T4) | each answer revision | yes: W13 names the source |
| Line under the user's note box | "Claude handled N item(s) in revision M." counting reader items (L515) | each answer revision | accepted cost: it can read as the user's own item; their own ring stays until theirs is answered |
| "Only this flow" layout | boxes the user dragged go back to the automatic layout (L519) | each new revision, so up to cap more than without the recheck | accepted cost, told in W2; the session answers all waiting reader entries in one revision where it can (FR-011 AC 6; T4 X) |
| Panel of an answered element | "Claude explains" and the answer (L466) | after the answer | yes: the value |
| Intro bar | hidden at the next revision if the reader pressed "Got it" (L509-510) | - | prevented by reader rule 2 |
| The page's next load | the reader's last view settings (L151, L153, L161) | after the run | prevented by reader rule 2; checked in phase 7 |

Rings always clear: every reader entry is answered, also after the reader has ended (FR-011; T7 M3). No ring stays on the user's page.

### The chat while the reader works
No line per reader entry (FR-011 AC 2). The user's own messages and clicks are answered as before, and first when the session is free. "stop recheck" stops the reader only (FR-013 AC 7). When Monitor has expired, both pages show the not-watching line. The user's chat message wakes the session, which answers the user, then the reader.

### The reader on the page
Rules for the reader's task (the reference file of FR-002; phase 5 places them, phase 6 writes them). Each comes from the local check or the code:
1. **Own tab.** Open a new tab in the background and pass its id on every call. Never bring it to the front, never act on another tab, and close it before the report. A navigate with no tab id took the front tab (local check). A reader tab left open is one the user could type into, and those entries would be stamped (FR-009 risk).
2. **Leave the view as found.** Never press "Got it" or `[`. Never switch Today / Planned / Compare or the pop-up's Rows / Small flow / Sentences. If you pressed "Show full map", press it again before you end. Tabs of one address share these settings (L151, L153, L161, L508-513; local check). The rule is task text only; a stopped reader may leave `dfw-only-flow` at `0`. Observed in the Browser pane only.
3. **Controls.** Find the note box by its placeholder "Ask a question, or say what should change". A tool may list "Show full map" by its tooltip "Hide boxes and arrows the current flow does not use". Step with "Next ▶".
4. **Elements no step selects** (FR-005 AC 3). The task gives U, the session's count from `model.json` (FR-002). Pass 1 has read them all in the model text; pass 2 may ask about one. After the last flow, press "Show full map", "Expand all", then "Fit". Select each box not yet read: boxes are buttons; select a group by the name in its header, never its "−". Then click the middle of each arrow not yet read: one with no step number on it, or one lit beside a step's own arrow, whose label shows at that step (L296-298). The panel then reads "Selected connection" and "A → B". Stop when U are read or every arrow was tried, and report r of U. On the cart map, 2 of the 5 are arrows that need a click at a point: `product_store`, clicked once in the local check, and the self-loop `merge`, not tried. The groups and `product_svc` have names in the tree.
5. **Counting.** A press counts toward the cap when the line under the note box starts with "Sent." (L479). Any other line means nothing was stored.
6. **Model text first (pass 1).** Before the first flow, open the state address once and read the model text whole: every box, arrow and change detail, and the elements no step shows (FR-005).

| The page shows | The reader |
|---|---|
| "Sent. Claude is watching and will answer here." or "Sent. Claude is not watching right now: …" | counts the press; re-reads the panel, at most 10 times, and writes the count in B (FR-008) |
| W21, with or without " Your note is still here." | does not press again; not counted, not in B |
| "Write a note before sending" | types the W4 line, presses again |
| "The diagram changed: …" | re-reads the step and the element; asks again only if the point still stands |
| "This review is closed." or "Review closed at revision …" | stops and sends its report |
| "Local session unavailable. …" | waits 2 re-reads; if it stays, sends its report |
| "Claude is not watching right now: …" (watching line) | waits as FR-008 says; writes nowhere else |

### A refused press
The server answers a reader `challenge` or `choose` with 403 and W21. The page shows it in the line under the note box, through the existing error path (L480), and adds " Your note is still here." when the note held text (T10). W21 has two readers: the reader, and a person who lands on the reader's address, whom it tells whose address this is. The local check showed a server error text reaching that line with no page change.

### The end
T8 as drafted: the counts line, then W23 "Look first at: Still unclear.", then the three lists in the owner's order under "Found unclear", "Asked" and "Still unclear after the answers", at most 5 items each, W5, the cost line and the two paths, at most 26 lines. The counts line says "answered while it read" and counts late answers apart. An answer with no text change reads W25, "answered on the page; text not changed", so it does not read as nothing done. The last line says what the ids file is for (W24). All three lists stay because the owner asked for these three, and because A carries W6 when empty: that line keeps a silent reader from reading as "clear" (risk HIGH). The cost is repeated points: in O, 5 points take 10 list lines.

### Copy path
W3 at the start; nothing on the page while the reader reads; one revision with a W13 note at the end (T4 M1); T8 M1 with W17.

### Edge cases
- No reply, or no: nothing (FR-001 AC 3; NFR-004).
- "done" while the reader runs: M4 (FR-013 AC 6).
- The user says "stop recheck": the reader stops, the review stays open, the session still answers the reader's waiting entries, and the summary starts with W22 (D8; FR-013 AC 7; T8 M5).
- The user reworks the map mid-run: the reader's press on a gone element gets "The diagram changed: …". The page keeps its step by id (L523).
- A person on the reader's address: their entries are stamped (FR-009). `challenge` and `choose` get W21. Rule 1 keeps that address out of the user's tabs.

### Information hierarchy
- **Chat:** first the counts line (W14, W15 or W22); then W23, which points to "Still unclear after the answers"; then the lists; then W5; then cost and paths.
- **User's page:** first the map and the user's own feedback; then the status bar's W13 notes; then the rings and "waiting" lines of reader entries.
- **Reader's page:** the selected element's panel and the line under the note box.

## Page changes and `graph.html`

| Change | Where | `graph.html` changes? |
|---|---|---|
| Reader's address and stamp (FR-009), a second token or a second port (phase 5) | `live/server.mjs`: the one server change | no: the page reads its token from its own address (L147) and sends it back (L477, L533); H31 left the page unchanged |
| Refused press, W21 | `live/server.mjs`, the 403 body | no: shown by the existing line under the note box (L480) |
| Reader entries on the user's page | none | no |
| A reader is on the page | none: W2 in chat | no |
| Answers | `model.json`: `revisionNote` with W13, `explain`, text fixes | no |
| Arrows no step selects | none: "Show full map" and a click at a point | no |
| Own tab, view left as found | the reader's task text | no |
| The ids file | `live/recheck-ids.mjs`, a new script (FR-012) | no |

**`graph.html` does not change, so this design triggers none of the hand checks H1-H18.** The one server change is FR-009's. If D2's other option is taken (arrows in the accessibility tree), the change-detail rule runs all 18. The ones that change can break are H2 and H8 (panel contents, with the panel shown and hidden), H4 and H5 (arrow pop-up place, selection), H13 (Tab order, the tight one), H14 (its "shows nothing new" must be re-baselined), H15 (`#image=1` draws nothing new) and H17 (drag, pan, zoom).

## Wording changes to the spec proof

From the ux step, as changed by the phase 4 review (requirements, "Review changes"), with their length checks:
- **W2**: `Recheck started: the reader asks on the page, at most {cap} questions, shown as waiting for Claude. Answers may reset boxes you dragged. Say "stop recheck" to end it.` 29 words at cap 10 and at cap 20, cap 30 (table, T2, part 3). "Yours are answered first." is dropped (D6).
- **W21** (new): `Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.` 17 words, or 22 with the page's " Your note is still here.", cap 25 (table, T10, part 3, pinned test reading `live/server.mjs`).
- **T0**: "Only a yes in the next reply, or a later request, starts it; unclear counts as no": 600 bytes, 150 tokens of 150.
- **Part 1**, elements no step shows: U is the session's count from `model.json`, given in the reader's task (FR-002).
- **W22-W25**, the T8 heads and the mixed revision note (T4): their rows in part 3.

## Design decisions

| Decision | Choice | Rationale |
|---|---|---|
| D1 reader entries on the user's page | shown as waiting | in place, primed by W2; no change; avoids double questions |
| D2 arrows no step selects | full map, click at a point | no `graph.html` change; 1 click worked locally (`product_store`; `merge` not tried); pass 1 reads them in the model text (FR-005) |
| D3 summary lists | all three | the owner's three; W6 against a silent pass |
| D4 reader on the page | not shown | chat W2 and W13; no change |
| D5 yes | the next chat message | a question is answered by the next reply; later via FR-016 |
| D6 the user first | not said in W2 | it fails when the Agent call blocks the session; W2 states only what holds on every path |
| D7 refusal | W21 | what happened and whose address, for both readers |
| D8 stop the recheck only | "stop recheck" stops the reader; the review stays open; W22 | user control without ending the review; W2 names the words |

## UX principles applied

| Principle | Application |
|---|---|
| Visibility of system status | rings while waiting, W13 in the status bar, W2 and T8 in chat |
| Match the user's words | "waiting for Claude", "Explain this", "Ask / comment", "revision", as the page shows them |
| User control | opt-in ask; "stop recheck" stops the reader only; "done" stops all; the user's entries first when the session is free |
| Error prevention | server refusal, not only task text (H24); reader rules on tabs and settings |
| Help recover from errors | W21 says what was refused and whose address it is; the reader's message table |
| Recognition over recall | the reader finds controls by visible names, placeholder and tooltip |
| Minimal design | no `graph.html` change; one line to ask, one to start, one summary |

## Anti-patterns avoided

| Anti-pattern | How |
|---|---|
| Interrupting for low-urgency events | no chat line per reader entry |
| Asking without context, or blocking | the ask is last, after the address; no wait |
| Agent work that looks like the user's | W2, W13, the reader's own tab |
| Generic error text | W21 |
| A clean report read as approval | W5 in every report and summary; W6 for an empty A |

## Questions and answers

Automatic mode: no one was asked. Each question a step asks the user, answered from the briefs and docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | What triggers the need, what do users do today, what goes wrong? | A new map; the user is its first reader; the hand walk found 2 wrong texts while reading | initiative brief, Problem; `results.md` via phase 1 |
| 1 | Checkpoint: is this the real problem? | Not asked; the problem adds the page user, as the run's task asks | the run's task |
| 2 | Does the journey match; steps missing? | One step added (the user's page while the reader works); two found by the local check (shared tabs and settings) | loop check; `graph.html`; local check |
| 3 | Findings that surprise or conflict? | Three conflict with "no effect on the user's page": shared view settings, a navigate taking the front tab, buttons named by tooltip; explored locally | local check |
| 4 | Which concepts fit; any unacceptable trade-off? | C's lack of page questions conflicts with the owner's idea and FR-004 to FR-008; kept as fallback | initiative brief; requirements |
| 5 | Decide the trade-offs | D1-D7 taken by the lean, each with when to choose the other | Automatic mode |
| 6 | Where to write; branch; staging; message? | `specs/20-product/map-recheck-ux-spec.md` (Setup), not `specs/25-ux/`; `phase/map-recheck/pm`; by path; `[phase 4] ux …`, not `phase/ux-design`, `git add -A`, `[ux] …` | initiative brief, Setup; run rules; the run's task |
| pm 1 | Ask's place; how W2, W3, T8 read | "The ask", "The start line", "The end"; D3, D5, D6 | this spec |
| pm 2 | How the user's page shows reader entries | as waiting for Claude, table above; D1 | this spec |
| pm 3 | Does the page say a reader is on it? | No; D4 | this spec |
| pm 4 | How the reader reaches arrows no step shows | reader rule 4; D2 | this spec; local check |
| pm 5 | What the reader sees on a refused press | W21 in the line under the note box (T10) | this spec |
| - | Telegram notice | Skipped: the Telegram server did not connect in this session | the session's tool list |

## Open questions

**For phase 5:**
1. Can the reader's tool setup refuse a navigate without a tab id, or a call that brings a tab to the front (rule 1), rather than leave it to task text?
2. A stopped reader's tab has the same origin as the user's, so the session cannot tell them apart by origin, unless phase 5 picks a second port (FR-009). Who closes it?
3. Decided in phase 4: "stop recheck" stops the reader only; W22, its render (T8 M5), length row and pinned test (D8; FR-013 AC 7).
4. Should the server also refuse reader entries past the cap, so FR-007 AC 2 holds by mechanism (H24)? If so, a refusal wording and its length row.
5. Should the server log refused presses, so the report can count them?
6. FR-007's "every press counts" is read here as stored entries (the page said "Sent."). Confirm.
7. Decided in phase 4: the task carries U (FR-002).

**For phase 7:** `dfw-*` keys in the user's browser equal before and after a run. The user's tab keeps its address and the reader's tab is closed. 5 of 5 elements no step selects on the cart copy, in the Browser pane, `merge` included. W21 at a browser load of the reader's address, and a press from it stored with the stamp (FR-009 AC 3, a ship gate).

**For phase 9:** users' questions about rings they did not cause (D1); remarks on the layout reset and the "Claude handled" line.

## Next steps

- Phase 5 `/architect`: the reference file's reader rules, the server's W21 and stamp (second token or second port), the reader setup (FR-018), `live/recheck-ids.mjs`, the open questions above.
- The ui step of phase 5: nothing to draw on the page; it may confirm D2 and D4 stay with no change.
