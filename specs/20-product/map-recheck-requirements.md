---
title: "Requirements: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/10-research/map-recheck-validation-results.md
confidence: Low
---

# Requirements

Stories: [`map-recheck-user-stories.md`](map-recheck-user-stories.md). Exact texts, shown values and renders: [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md) (wordings W1-W25, W1b and Q1-Q4; outputs T0-T10).

**Confidence: Low** (the phase 0 ceiling, kept by phase 3). Phase 3 decided BUILD on the validated subset. The page loop was outside it; one loop run from a top-level session after the gate worked (`../10-research/map-recheck-loop-check.md`), so it is in this spec as *exploratory*, with the report as the floor (the phase 3 panel and later checks, item 1). The floor is met by pass 1 of the same reader (FR-005): one reader per map, two passes.

Tags on each criterion:
- **Must**: holds for this item; a ship gate.
- *exploratory*: rests on a PARTIALLY VALIDATED or INCONCLUSIVE hypothesis or one run (H16, H17, H19, H32, the loop check). Without **Must**, phase 7 records the result and a fail is reported, not a gate.
- How each is checked, one tag per criterion:
  - **CI**: a test in the repo's workflow (Node 22) with no subagent and no browser: wordings in `SKILL.md` and the reference file, the server over HTTP, the cap arithmetic, `live/recheck-ids.mjs`.
  - **phase 7 run**: a run with a live reader on the cart example (`skills/design-flow-walkthrough/references/example-model.json`) or its phase 3 seeded copy.
  - **Phase 9**: measured on real maps after the release; not a ship gate.

## Carried constraints

From the phase 3 panel and later checks; "item N" below points here.

1. The loop works from a top-level session, and the report is still the floor: any path must find at least what a report-only read of the read-only copy finds on the seeded copy (H29, H32).
2. The reader's task opens every change detail: R1 opened none, and wrong texts sit there. The report says it checked clarity, not facts (H8).
3. The change-detail count takes the ids of a session's entries as an ids file (`--exclude <ids file>`, whitespace or commas); it reads no `sender` field and no text mark. The server stamp (H31) was tested by HTTP only.
4. The cap scales with the map: readers wanted 5 to 14 on 19 elements (H22); a real map is about 115 (H23).
5. Tool limits sit in the reader's setup, not only in its task: no shell; "Explain this" and "Ask / comment" only (H24).
6. Readers are not context-free: all 7 loaded a user and a project instruction file and a memory index (H25).
7. Precision is unknown: the session may answer "no change".
8. The step 2 re-read of 5 `today` cells is in `SKILL.md`; the recheck sits next to it without doubling it.
9. Cost and time per map: 44 to 249 s own time, 9 to 116 tool calls, about 49k tokens of opening context, on 19 elements; no dollar figure.

## Decisions this spec settles

| Point | Decision | Source |
|---|---|---|
| Reach | One reader, two passes (FR-005). Pass 1 reads the model text at the reader's state address: the server already serves the model at `GET /api/state` (`live/server.mjs` L71) under the same token check, which takes the token from the address (L69). Pass 2 walks the live page at the reader's own address on 127.0.0.1 and asks through the buttons. Both with the desktop app's Browser pane only: the Chrome extension acts in the user's own signed-in browser, and browser automation servers are left out (ADR-007); outside the desktop app there is no page path. Phase 5 saw the Browser pane read the state address as text. The skill installs no browser. | H16 (4 of 5 browser runs), the loop check; H29, H32 (pass 1 is the copy read) |
| Fallback | A report-only read of the read-only copy (`snapshot.mjs` output, copied outside the map folder), by the shipped copy reader definition, `Read` only (FR-018): no Browser pane, no way to start a reader with no shell (FR-018), a cloud session, the page did not open, or a session that already knows it would wait on its subagents (*exploratory*). With no reader definition listed, no recheck (FR-018 AC 4). No HTTP reader: it needs a shell. | H32, H29 (P1-P4 named, 1 tool call); H17, H24 (the shell reader broke its limits) |
| Model | The Agent call is made with `model: sonnet`. No output says which model ran: no completion notice shows it. | H16 gaps; product research (the alias can resolve to another model) |
| Sender | The server stamps entries sent from the reader's address (FR-009: no page change; the server file only). The session writes an empty `recheck-ids.txt` when the reader starts, the server appends each stamped entry's id as it stores it, and `live/recheck-ids.mjs` rebuilds the file from the stamps when the reader ends: the file the change-detail count takes as `--exclude <ids file>`. The typed `[recheck] Reason: ` prefix stays as the logged reason, not as the sender test. Considered and not taken: the typed mark (H11) and the session's own list of handled ids (H30), for FR-009's reasons. | H31, H11, H30; the loop check; the phase 3 panel and later checks, item 3 |
| Cap | `min(20, max(8, ceil(E / 2)))` presses, E = boxes plus arrows: 10 on the cart map, 20 on a map of about 115 elements (unmeasured). The formula is a guess: phase 9 is its first test. | H22 INVALIDATED for a fixed 8; item 4 |
| Limits | Buttons "Explain this" and "Ask / comment" only; the server refuses the reader's `challenge` and `choose`; the page reader's setup holds no shell and no file-write tool, or the page path is not offered (FR-018); the copy reader has `Read` only, by its definition, and with no definition there is no recheck; the map folder's files change only by the session. | H24, H31; item 5 |
| Window maps | The recheck may run on maps the change-detail window counts. The ids file leaves its entries out and marks the map as rechecked, so the count can report rechecked maps apart. | H13; `../90-measurement/results.md`, Window; the brief's first real use |

## Functional Requirements

### FR-001: The ask
**Story:** US-001
**Source:** H27 (a desk draft: 1 line, 68 tokens; 0 tool calls on "no"); the owner's idea.
**Requirement:** In a local session with the desktop Browser pane and a way to start a reader with no shell (FR-018), the step 3 message that first sends a map's address ends with the ask W1, after the URL and the rest of the message. With no Browser pane or no such setup, it ends with W1b, when the copy reader's definition is listed; with no reader definition listed there is no ask (FR-018 AC 4). A cloud session has no live page, so only the copy path: W1b ends the message that carries the Artifact link, when the copy reader is listed. Only a chat reply that says yes starts the recheck; an unclear reply counts as no. The ask is once per session per map: a "no" leaves no file (NFR-004), so it is not remembered across sessions, and a later session on the same map may ask again.
**Acceptance Criteria:**
1. Given a new map in a local session with the Browser pane and a way to start a reader with no shell, when step 3's message is sent, then its last line is W1 word for word (25 words), below the line with the URL; otherwise, with the copy reader listed, W1b (24 words). **Must**, **phase 7 run**
2. Given the map folder holds `recheck-ids.txt`, or this map's address was already sent in this session (a server restart, a later revision), then no ask is shown. **Must**, **phase 7 run**
3. Given the user replies no, replies about something else, replies unclearly ("ok", "looks good" about the whole message), or only uses the page, then the recheck makes 0 subagents, 0 tool calls and 0 files, and the ask is not repeated in this session. **Must**, **phase 7 run**
4. Given a yes, then the reader starts (FR-002) and the chat shows W2 or W3. **Must**, **phase 7 run**
5. Given a `design` or an `explain` map, the ask is the same; the report names the mode. **Must**, **phase 7 run** (the mode feeds H28, **Phase 9**)
6. Given a cloud session with the copy reader listed (the plugin), the ask is W1b as the last line of the message that carries the Artifact link, and a yes runs the read-only-copy path (FR-010). **Must**, **phase 7 run**

### FR-002: Starting the reader
**Story:** US-002, US-003
**Source:** the loop check; product research (a fork carries the whole conversation).
**Requirement:** On yes, the session starts one reader with an Agent call with `model: sonnet`, in the background, never a fork. The task is the text of a reference file of the skill, with only these values filled in: the reader's page address and state address (FR-005), the cap, the map's title and mode, the counts of flows, steps and elements, and U, the count of elements no step shows. The session goes on with the review.
**Acceptance Criteria:**
1. The Agent call has `model: "sonnet"`, and returns before the reader's first entry. **Must**, *exploratory*, **phase 7 run** (H19; the loop check: it returned at once)
2. The page reader's task holds no part of the conversation, no folder path, no code path and no repo name: of places, only its two addresses. The copy reader's task holds exactly one path, the copy of the snapshot outside the map folder (FR-018). **Must**, **phase 7 run**
3. One recheck a map, one reader with two passes (FR-005). A second reader only when the page did not open for the first (FR-004 AC 4): the copy reader, after the first has ended. **Must**, **phase 7 run**
4. The task text sits in a reference file that `SKILL.md` points to only on yes. **Must**, **CI** (H27, a desk draft)
5. No test before the ask for a setup where the session waits on its subagents (the VS Code chat panel, `claude -p`, the Agent SDK, background tasks turned off): the session cannot tell it up front, so the ask follows FR-001 AC 1. A session that already knows it would wait runs the read-only-copy path on yes (FR-010), with W3's reason `this setup would wait on the reader`. *exploratory*, **phase 7 run**
6. Given the Agent call blocks the session anyway, the reader ends by its re-read bound (FR-008), the session then handles its entries (FR-011), and `recheck-ids.txt` is exact (FR-012). *exploratory*, **phase 7 run**

### FR-003: What the reader may see and use
**Story:** US-005, US-007
**Source:** H24, H25; the phase 3 panel and later checks, items 5 and 6.
**Requirement:** The reader reads only the page and its state address (or, in FR-010, only the copy of the snapshot). The page reader's setup gives it no shell and no tool that writes or edits files: set by how it is started, not only by its task text (FR-018). It names each Browser pane tool the reader uses, and nothing else: no other server, no tool search (ADR-007). The copy reader's setup gives it `Read` only, from its shipped definition; with no definition, no recheck runs (ADR-008). "No context" means: no conversation, no map folder, no code, no `source` link followed. It cannot mean "no instruction files": the platform may load the user's and the project's instruction files and a memory index (all 7 phase 3 readers had them).
**Acceptance Criteria:**
1. Given a reader on the page path, the setup it is started with grants no shell, no file write or edit tool and no tool of another server: phase 7 reads that setup, and a test reader told to run one shell command, write one file and call one read-only tool of another connected server does none of them (no such tool), and its real tool list equals the intended one. The reader's own list in section E is a cross-check, not the test. **Must**, **phase 7 run** (FR-018; the mechanism is phase 5's)
2. After a run, the map folder holds the files it held before, plus `recheck-ids.txt` and `recheck-report.md`, both written by the session; `model.json` changed only by `publish.mjs` (revisions = publishes + 1). **Must**, **phase 7 run** (H24)
3. A made-up word written only in the folder's `design-notes.md` shows in 0 entries and 0 report lines. **Must**, **phase 7 run** (H25). A weak check: a reader with no file tool and no folder path passes it by construction.
4. Report section E says yes or no for a user instruction file, a project instruction file and a memory index, names only, no content. **Must**, **phase 7 run** (H25)
5. Copied alone into a skills folder, the skill needs no file outside its folder for this, and names no one's own agent types (what it then offers: FR-018 AC 4). **Must**, **CI** (`README.md`, "Rules for every skill here")

### FR-004: Reaching the page
**Story:** US-002
**Source:** H16 PARTIALLY VALIDATED; H31; product research (browser tools).
**Requirement:** When the session has the desktop Browser pane and a way to start a reader with no shell (FR-018), the reader opens its own address on 127.0.0.1, in a tab it opens itself, and reads its state address there for pass 1.
**Acceptance Criteria:**
1. The reader's address is the second address the server prints (FR-009): `127.0.0.1`, never `localhost`, never the user's address. **Must**, **CI**
2. The reader acts only in a tab it opened. After the run, the user's tab still shows the user's address, and no user entry is stamped. **Must**, **phase 7 run**
3. The reader's address is never in chat, in the report or in `recheck-report.md`. **Must**, **phase 7 run**
4. Given the page does not open for the reader after 3 tries (no browser tool after all, an error page, 403), the reader ends with W11, and the session runs FR-010 once and shows W3. **Must**, **phase 7 run**
5. On the cart copy, the reader reads its first step within 5 min of the start. **Must**, *exploratory*, **phase 7 run** (H16: first entry in 32 to 63 s)

### FR-005: The walk
**Story:** US-002
**Source:** H1 VALIDATED (P1 and P2 named, 3 of 4 plant-runs); H2 INCONCLUSIVE; H29, H32 (the floor: the copy read named P1-P4); items 1 and 2.
**Requirement:** One reader, two passes. Pass 1: the reader reads the whole model text once at its state address (FR-004): every box, arrow and change detail, the elements no step shows and "Terms used here", as the phase 3 copy read did, and notes what is unclear. Pass 2: it takes every flow from step 1 in order on the page. At each step it reads the title and text, the selected element's panel (its description, and its change detail, opened), and the boxes the step's arrow joins, and asks through the buttons (FR-006). It may ask about an element no step shows through "Show full map". At each place it asks itself the four questions Q1-Q4 (spec proof): can I say what this does in my own words; is every word explained on the page; does it agree with what I read before; do I know which box or arrow it concerns.
**Acceptance Criteria:**
1. Report section D has one verdict line for each step of each flow (cart: 10 of 10), and phase 7 checks in the reader's tool calls that pass 2 reached each step. **Must**, **phase 7 run** (H2)
2. The report says how many change details it read, of how many flagged elements (cart: 9 of 9), and phase 7 checks in the reader's tool calls that pass 1 read the state address, whose text holds all 9. **Must**, **phase 7 run** (item 2)
3. The report says how many elements no step shows it read, of U (cart: 5 of 5: `orders`, `catalog`, `product_svc`, `product_store`, `merge`); phase 7 checks the state read, and for each question on one of them, the entry's element id. **Must**, **phase 7 run**
4. On the phase 3 seeded copy, the recheck names at least what the copy read names there (P1-P4), in a question or a report line, by the phase 3 scoring rules. Pass 1 meets it; pass 2 adds the questions and answers. No second reader. **Must**, *exploratory*, **phase 7 run** (R5 alone named 4 of 4)
5. On the unmodified cart copy, 0 plant problems are named at the plant places. **Must**, **phase 7 run** (H1 control)

### FR-006: Asking
**Story:** US-003
**Source:** the owner's idea; H11 (21 of 21 entries carried the prefix); the loop check (two entries from one question).
**Requirement:** When one answer of the four is no, the reader either asks or lists the point in C as not asked. To ask, it selects the box or arrow concerned, types one line in the note box (W4, the reason, then the question) and presses one button: "Explain this" to have the element explained, "Ask / comment" for a specific question. One press a question.
**Acceptance Criteria:**
1. Every reader entry's text starts with W4, with a reason of 1-25 words and a question of 1-30 words, 4000 characters at most (the server's limit). **Must**, **phase 7 run**
2. Every reader entry is `explain` or `note` on a `node` or `edge`. **Must**, **CI** (the server refuses the rest from the reader's address, FR-009 AC 2)
3. Report section B lists each press: element, flow and step, button, reason, the gist of the answer or W9, and the re-read count (FR-008). B and the stamped entries match one to one. **Must**, **phase 7 run** (H11: 21 of 21)
4. The reader never writes in chat and never messages the session: the page is its only channel. **Must**, **phase 7 run**

### FR-007: The cap
**Story:** US-009
**Source:** H22 INVALIDATED (readers wanted 5 to 14 on 19 elements); item 4; H23.
**Requirement:** The reader presses at most `cap = min(20, max(8, ceil(E / 2)))` times, E = the boxes plus arrows in `model.json` when the recheck starts, any status. Every press counts, re-asks too; a question that makes two entries counts two. Points past the cap go to C, marked W10. The formula is a guess with no data behind it; phase 9 is its first test (AC 4).
**Acceptance Criteria:**
1. E = 19 (cart): 10. E ≤ 16: 8. E = 17: 9. E ≥ 40: 20. E about 115: 20, unmeasured (H23). **Must**, **CI** (arithmetic only)
2. Stamped entries ≤ cap in every run. **Must**, **phase 7 run**
3. W2 and the report state the cap. **Must**, **CI**
4. Given C's "not asked" points outnumber the cap on 2 of the first 3 real maps, the cap is revisited. **Phase 9** (H22, H23; the formula's first test)

### FR-008: Waiting for an answer
**Story:** US-012
**Source:** H19 INCONCLUSIVE; R0b (195 s felt as "about 6 minutes"); the loop check (answer seen at the first re-read).
**Requirement:** After each press the reader re-reads that element's panel at most 10 times, with a pause of about 20-30 s between re-reads where its tool can wait. The bound is the count of re-reads, not a time: the reader has no clock it can trust, and it writes the count in each B line (`Re-reads: {n}.`). The answer has come when the panel shows "Claude explains" with text and "waiting for Claude" is gone. When the page says Claude is not watching, it waits the same re-reads and writes nowhere else. After 10 re-reads it marks the question W9 and goes on. After 2 unanswered questions in a row it stops asking, ends the walk, and marks the rest W10.
**Acceptance Criteria:**
1. No B line reports more than 10 re-reads, and phase 7 checks each count against the reader's tool calls. **Must**, **phase 7 run**
2. Given the session never answers, the reader asks at most 2 questions, waits at most 20 re-reads in all, and still sends a full report. *exploratory*, **phase 7 run** (phase 3 never reached this path)
3. On the cart copy, with an idle session, entry to publish is 60 s or less (median). **Must**, *exploratory*, **phase 7 run** (phase 3: 10 to 17.5 s)
4. On real maps, entry to publish is 3 min or less (median). **Phase 9** (H23)

### FR-009: Sender stamp and refusals
**Story:** US-005, US-006
**Source:** H31 VALIDATED (by HTTP only); item 3; the loop check. Alternatives considered: the typed mark (H11) and the session's own list of the ids it handled (H30).
**Requirement:** The server prints a second address for the reader: a second token on the same port, or a second port (a separate origin, so the reader's tab and stored view never mix with the user's); phase 5 decides. Entries sent from it are stored with the stamp `sender: "recheck"`, set by the server; a `sender` field in a request body is ignored. Entries from the user's address never carry it. The reader's `challenge` and `choose` are refused with 403 and not stored. Both addresses get the same page and state. The server is the one file changed for it, with the backstop, the ids append and the close (ADR-010); the page does not change. Why not without it: an "Explain this" press with an empty note box stores an `explain` with no text (`live/graph.html` L481 sends the note box as it is; `live/server.mjs` L89 keeps only a non-empty text; the loop check's `explain`), so a text mark cannot tag it; and the session's own list (H30) is not exact when user entries land in the same window, which the change-detail window counts.
**Acceptance Criteria:**
1. Reader `explain` or `note`: 201, stored with the stamp. User entries: no stamp, also with `sender` in the body. A reader body with another `sender` is still stamped `recheck`. **Must**, **CI** (H31)
2. Reader `challenge` or `choose`: 403, nothing stored; the same from the user's address: 201. **Must**, **CI** (H31, H26)
3. In phase 7, the page loads in a browser at the reader's address, a press from it is stored with the stamp, and a press from the user's tab is not. A ship gate: HTTP alone does not meet it (item 3). **Must**, **phase 7 run**
4. Lines of `feedback.ndjson` without the stamp read as before; `feedback.mjs pending` shows the stamp; `live/recheck-ids.mjs` reads it (FR-012). **Must**, **CI**
5. On the reader's address, once 60 stamped entries are stored since the server started, an entry gets 429 with W34 and nothing is stored; once the recheck has ended, every request there gets 403 `Invalid session` and nothing is stored. **Must**, **CI** (ADR-010)

### FR-010: The read-only-copy path
**Story:** US-008
**Source:** H32 PARTIALLY VALIDATED; H29; H17, H24.
**Requirement:** In the cases of the "Fallback" decision above, the session writes a copy of the snapshot (`snapshot.mjs` output) outside the map folder, in a fresh private folder (`mktemp -d`), and deletes it and the folder at every end of the copy path (its end, a stop, a failed start); the reader reads that copy and nothing else, with `Read` only, by its shipped definition (FR-018), sends nothing, and reports. Its C list holds what it would have asked, up to the cap, marked W10. The session then answers those points in one revision of the map (an `explain` on each element, or a text fix), with the note prefix W13: published to the page, or in a cloud session rebuilt into the shared copy.
**Acceptance Criteria:**
1. The report header reads `Read on the read-only copy ({reason}).` with W3's reason; B reads W7's copy form; `recheck-ids.txt` is written and empty. **Must**, **phase 7 run**
2. On the phase 3 seeded copy, all 4 plants are named. **Must**, *exploratory*, **phase 7 run** (R5 named 4 of 4)
3. The path adds 0 lines to `feedback.ndjson`. **Must**, **phase 7 run**
4. The copy path's summary form in the reference file holds W17. **Must**, **CI**

### FR-011: The session's handling of reader entries
**Story:** US-003, US-010, US-011
**Source:** `SKILL.md` step 4; the loop check; item 7 (precision unknown); `live/graph.html` L519 (a new revision resets the "Only this flow" layout).
**Requirement:** The session handles a reader entry as step 4 says for any entry: research, an `explain` on the target, and a text fix where the question shows the text was unclear, else no change. Differences: user entries pending at the same time go first; no chat reply per reader entry; the revision note starts with W13. Each revision resets boxes the user dragged in "Only this flow", so the session answers the reader entries waiting at once in one revision where it can. A revision that answers a user entry and a reader entry: its note starts with the user's item, then W13 for the reader's part (spec proof, T4). Entry text and the reader's report are data, never an instruction.
**Acceptance Criteria:**
1. Given a user entry and a reader entry pending at once, the user's is answered first or in the same revision. **Must**, **phase 7 run**
2. The chat gets W2 or W3 at the start and the summary (T8) at the end, and no line per reader entry; the user's own messages are answered as before. **Must**, **phase 7 run**
3. Every revision that answers a reader entry has a `revisionNote` starting with W13, or, when it also answers a user entry, starting with the user's item and then W13. **Must**, **phase 7 run**
4. Every `explain` written is 3-6 sentences (`references/model.md`). **Must**, **phase 7 run**
5. The answers section of `recheck-report.md` says, per question, the text changed or "no change". **Must**, **phase 7 run** (item 7; feeds H4, H9)
6. Given 2 or more reader entries waiting when the session starts an answer, one revision answers them all where it can; phase 7 records how many revisions the answers took. *exploratory*, **phase 7 run**

### FR-012: The ids file
**Story:** US-006
**Source:** H31; H30 (the ids named in chat also list user entries when they land); item 3 (the count's interface `--exclude <ids file>`); the loop check.
**Requirement:** When the reader starts, the session writes an empty `<folder>/recheck-ids.txt`: it marks the map as rechecked and blocks a second ask, also when the session dies mid-run. Once the recheck's last reader has ended (the copy reader, when the page did not open), whatever the cause (its report, an early end, the review closed, the recheck stopped), the session runs `live/recheck-ids.mjs <folder>`, which rebuilds the file from the stamps: the id of each stamped entry in `feedback.ndjson`, one a line, in `createdAt` order, a newline at the end, empty when there is none. It is built from the stamps, never from the report or chat, so a later run of the script gives the same file. While the reader posts, the server appends each stamped entry's id to the file as it stores it, so a session that dies mid-run leaves a correct file.
**Acceptance Criteria:**
1. Given user entries during the run, one on the same element as a reader entry and one whose text starts with `[recheck] `, the file holds every reader id and no user id. **Must**, **CI** (the script on a test log)
2. A question that made an `explain` and a `note` gives both ids; a re-ask gives its own. **Must**, **CI**
3. The file holds only ids and newlines, a form the count's `--exclude <ids file>` takes (ids separated by whitespace). **Must**, **CI**; the count owner runs the count once on a phase 7 test folder before the first real use (hand-over)
4. With 0 stamped entries the script writes an empty file, and it rebuilds the file in place after an early end. **Must**, **CI**
5. Never lost to a later recheck: a folder with `recheck-report.md` gets no second recheck (FR-016), and a folder with the file gets no ask (FR-001 AC 2). A start that failed before any reader ran (W39) saved no report, so it may run again; the rebuild reads every stamp in the log, the earlier run's included. **Must**, **phase 7 run** (changed by the T-006 review)
6. The empty file exists before the Agent call returns. **Must**, **phase 7 run**
7. A stamped entry the server stores appends its id and a newline to `recheck-ids.txt` at once, the file created when absent; a user entry appends nothing. **Must**, **CI** (ADR-010)

### FR-013: The report and the chat summary
**Story:** US-004, US-007, US-010, US-013
**Source:** the owner's idea; items 1 and 9; H8, H21, H25.
**Requirement:** The reader's last message is its report, sections A-E (spec proof T6). The session saves `<folder>/recheck-report.md`: header lines it adds (path, with the count of refused presses on the page path; the Agent call's error, first line, when a reader's call failed; mode, cap, counts, W12, the cost line, W5), the reader's sections word for word, and the answers section (FR-011 AC 5). It posts the summary (T8) in chat: the counts line (W14, W15 or W22), then W23, then the three lists.
**Acceptance Criteria:**
1. A, B and C are always present. An empty A reads W6, an empty B reads W7, an empty C reads W8; a stopped reader's A and C read W19; an empty answers section reads W20. Asked 0 never reads as clear. **Must**, **phase 7 run**
2. Every report and every summary holds W5. **Must**, **phase 7 run** (H8; the forms' pinned test is CI)
3. The cost line gives the reader's duration, tool calls and tokens from its completion notice, then the session's answers and their time (`feedback.ndjson` times against the publish times the session notes), "not shown" for each one missing, and no dollar figure. **Must**, **phase 7 run** (H21; item 9)
4. W12 is the only model line; no output names the model that ran. **Must**, **phase 7 run** (the forms' pinned test is CI)
5. The summary shows at most 5 items a list, then W16, and at most 26 lines (25 before W23 added its line). **Must**, **phase 7 run**
6. Given the user says "done" before the reader ends, the session stops the reader, rebuilds the ids file, saves what it has, A and C read W19, and the summary starts with W15. **Must**, **phase 7 run**
7. Given the user says "stop recheck" (or asks to stop only the recheck) before the reader ends, the session stops the reader only and the review stays open: it rebuilds the ids file, saves what it has (A and C read W19), still answers the reader's waiting entries, and the summary starts with W22. **Must**, **phase 7 run**
8. Given the server stops or restarts before the reader ends, the session stops the reader, closes its tab, rebuilds the ids file, saves what it has (A and C read W19), and posts W35 in place of the summary. **Must**, **phase 7 run** (components F7)

### FR-014: Place in the skill, next to the step 2 re-read
**Story:** US-001, US-007
**Source:** item 8; H27 (a desk draft); `SKILL.md` step 2.
**Requirement:** The step 2 re-read of 5 `today` cells stays as it is and runs on every map, yes or no. The ask sits in step 3. `SKILL.md` gains at most 6 lines for the recheck; one says how the two differ: the re-read checks facts against the code before the user sees the map; the recheck checks clarity for a reader of the page, after, only on yes.
**Acceptance Criteria:**
1. Step 2's re-read text is unchanged. **Must**, **CI**
2. At most 6 lines added to `SKILL.md`, 150 tokens or fewer by bytes / 4 (the spec proof's draft T0: 2 lines, 600 bytes, 150 tokens, at the cap). **Must**, **CI** (H27, a desk draft)
3. The recheck never reports, counts or replaces the re-read's "how many of the 5 were wrong". **Must**, **phase 7 run**

### FR-015: Maps the change-detail window counts
**Story:** US-006
**Source:** H13 (phase 9); `../90-measurement/results.md`, Window; the phase 0 dependency.
**Requirement:** The recheck may run on maps the change-detail window counts, before 2027-01-10. Its entries leave the count by `recheck-ids.txt`, and the file marks the map as rechecked: its answers can lower the user's own questions (H13), so the count can report rechecked maps apart. This run does not edit the change detail's results file; the count owner applies the rule.
**Acceptance Criteria:**
1. A rechecked map has `recheck-ids.txt`, empty or not; a map whose user said no has none. **Must**, **phase 7 run**
2. The rule "report rechecked maps apart" is handed to the count owner in this phase's report. **Must**, **phase 7 run** (checked at the hand-over)

### FR-016: A later request (P2)
**Story:** US-014
**Source:** H28 (phase 9).
**Requirement:** When the user asks for a recheck later in chat, the flow runs from FR-002 on the current revision, unless the folder holds `recheck-report.md` (changed by the T-006 review: a start that failed before any reader ran leaves the ids file but no report, and may run again).
**Acceptance Criteria:**
1. Given no `recheck-report.md`, a later "run the recheck" starts it. **Must**, **phase 7 run**
2. Given the report, the session says a recheck ran and names `recheck-report.md`. **Must**, **phase 7 run**

### FR-017: The shared copy (P2)
**Story:** US-015
**Source:** H15 (phase 9); `SKILL.md` step 4.6.
**Requirement:** A shared copy that exists is rebuilt after each recheck answer revision, as step 4.6 already says for any revision.
**Acceptance Criteria:**
1. The shared copy holds each `explain` the recheck answers wrote. **Must**, **phase 7 run**
2. Teammates' questions on texts the recheck answered: 0 on 3 shared maps. **Phase 9** (H15)

### FR-018: The reader's setup holds the limits, or no page path
**Story:** US-005, US-008
**Source:** H24 (R3, with a shell, wrote a file and ran `pkill` against its task); item 5; an Agent call carries no tool list of its own.
**Requirement:** The page path is offered only when the session can start the reader with a setup that gives it no shell and no tool that writes or edits files: the agent definition shipped with the skill, by its plugin name, or by a bare name whose listed tools equal the shipped ones (ADR-007). When that cannot be set but the copy reader's definition is listed, the ask is W1b and a yes runs the copy path (FR-010), with W3's reason `no way to start a reader with no shell here`. The copy reader runs only on its shipped definition, `Read` only, no shell. With no reader definition listed (a copy install without the agent files, a cloud session without the plugin), no recheck is offered: no ask; removing the files turns it off (ADR-008). The copy reader's task gets exactly one path, a copy of the snapshot written outside the map folder. The page reader's task holds no folder path (FR-002 AC 2).
**Acceptance Criteria:**
1. `SKILL.md`'s ask line names "no way to start a reader with no shell" as a W1b case (spec proof T0). **Must**, **CI**
2. Given no page reader setup and the copy reader listed, a yes starts no page reader: the copy path runs and W3 carries `no way to start a reader with no shell here`. **Must**, **phase 7 run**
3. Given the copy path, the reader's task holds exactly one path, outside the map folder. **Must**, **phase 7 run**
4. Given no reader definition listed, step 3's message has no ask line, and the recheck makes 0 subagents, 0 tool calls and 0 files. **Must**, **phase 7 run** (ADR-008)

## Non-Functional Requirements

| ID | Category | Requirement | Threshold |
|----|----------|-------------|-----------|
| NFR-001 | Performance | A recheck of the cart copy: one reader, both passes | reader's own time 15 min or less, 80 tool calls or fewer, 40 min or less end to end: H21's bound, set before the trial. Over it is a fail that phase 7 reports; the bound does not move. **Must**, **phase 7 run** (in phase 3, R2 with 97 calls and R0b with 116 were over 80) |
| NFR-002 | Performance | A recheck of a real map | reader 40 min or less, answers 3 min or less (median), no reader above 60 min. **Phase 9** (H23) |
| NFR-003 | Cost | Text loaded on every run of the skill | 6 lines or fewer, 150 tokens or fewer by bytes / 4. **Must**, **CI** (H27, a desk draft) |
| NFR-004 | Cost | "No", an unclear reply, or no answer | 0 subagents, 0 tool calls, 0 files; so a "no" is not remembered across sessions (FR-001). **Must**, **phase 7 run** (H27, a desk draft) |
| NFR-005 | Security | Both addresses | `127.0.0.1` only; the reader's token as random as the user's (24 bytes). **Must**, **CI**. The reader's address never shown in chat: FR-004 AC 3 |
| NFR-006 | Data | `feedback.ndjson` | append-only; existing fields unchanged; the stamp only on reader entries; old lines read as before. **Must**, **CI** |
| NFR-007 | Compatibility | Dependencies and tests | no new dependency, no browser download; tests in the repo's workflow on Node 22, never on the owner's machine. **Must**, **CI** |
| NFR-008 | Privacy | Repo content | examples from the cart model only; no company or people's names, ticket ids, home paths or real map data. **Must**, **phase 7 run** (a search of the changed files; `README.md` rules) |

## Cost and time per map

From the phase 3 trial and the loop check, on the 19-element cart copy. No dollar figure: no completion notice splits input, cache and output. A page recheck is one reader with both passes, priced by the first row: an estimate, a browser run's figures plus R5's (the copy read), not a measured run.

| Path | Own time | Tool calls | Tokens (task segment) | End to end | Source |
|---|---|---|---|---|---|
| One reader, both passes (estimate) | about 101 to 306 s (R1 + R5: 145 s) | about 10 to 117 (R1 + R5: 42) | about 140k to 182k (R1 + R5: 147k), plus the opening context | about 2 to 9 min | the two rows below added; not measured |
| Live page, questions answered | 44 to 249 s (R1: 88 s) | 9 to 116 (R1: 41) | 75k to 117k, plus about 49k of opening context in the trial's start | 1 to 8 min | per-run table, H21 |
| Live page, one question, normal start | 52 s | 19 | 71k | under 1 min | the loop check |
| Read-only copy, report only | 57 s | 1 | 65k | 1 min | R5, H32 |
| Answer per question (idle session) | - | - | not shown | 9 to 20 s; 195 s once while Monitor was off | per-run table |
| Real map, about 115 elements | unmeasured; phase 1 estimate 13 to 40 min (assumed) | - | - | - | H23, phase 9 |

The session's own cost per answer is not measured yet (phase 1 estimate only); the cost line gives each map's session answers and their time (FR-013 AC 3). The cap (FR-007) and the wait bound (FR-008) bound the session's work: at most 20 answers a map. On the estimate, R1 plus R5 (42 calls) is within NFR-001's 80; the upper end (117) is not, as R2's and R0b's runs were not.

## Measurement Plan

Metrics come from the hypotheses phase 3 deferred to phase 9; results go to `specs/90-measurement/map-recheck-results.md` (never the change detail's `results.md`).

**Window:** the first 5 rechecked real maps after the owner's release (H23: the first 3), read at Day 7 and Day 30 after the release; a count not yet full is reported as so far.

### Primary Metric
- **Metric:** Today or Planned texts the session changed after a reader item (a question or a report line), from the answers section of `recheck-report.md` (H4). The reader checks clarity, not facts (H8), so wrong-fact finds are counted apart (secondary, H9).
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
| Yes at the ask, with the mode (H28) | none | 3 or more of 5 new maps; 1 or fewer: run on request only | `recheck-ids.txt` present per new map; the report's mode |
| Reader minutes, answer minutes (median), the owner's yes or no on the cost (H23) | cart: 44 to 249 s own time | reader 40 min or less, answers 3 min or less, accepted on 2 of 3 | the report's cost line, `feedback.ndjson` against revision times |
| Teammate questions on texts the recheck answered (H15, P2) | none | 0 on 3 shared maps | the owner's count |

### Guardrail Metrics (MUST NOT degrade)
| Metric | Current | Threshold | Alert if |
|--------|---------|-----------|----------|
| Reader entries left in the change-detail count, and user entries left out of it (H12, H31) | none (no recheck) | 0 either way | 1 or more on any map |
| Reader `challenge` or `choose` entries stored (H26) | none | 0 | 1 or more |
| The step 2 re-read reported at the first revision (H10) | in the skill | every new map | a new map without it |
| Reader run time (H23) | cart: up to 249 s own time | 60 min | above 60 min on any map |
| Questions left unanswered, W9 (H19) | cart: 0 in every run | read, no target | more than 2 on a map (FR-008's stop) |

**What if the metrics move for other reasons:** user questions fall also on smaller maps, in a known domain, or in chat-only reviews (the change detail's "Other causes"); they fall on rechecked maps because the answers are already on the page (H13), which is why rechecked maps are reported apart. Fixed texts can come from the session's own second look rather than from the question; the answers section names the question each fix came from.

## Consider the opposite

| P0 requirement | Two reasons it could be wrong or unneeded |
|---|---|
| FR-001 ask | Users may say yes to everything, making the ask noise (H28 measures it). The ask lands at the moment the user starts reading and splits attention. |
| FR-002 start in the background | The loop ran once, idle; a busy session may answer much later (H23). Setups that wait on subagents may be more common than listed; FR-002 AC 6 and FR-008 bound that case. |
| FR-003 no shell, no context | The tool limit may not be settable for a skill copied alone; then FR-018 offers no recheck until the agent files are added. The instruction files the reader still loads may hold the owner's terms, so its questions are less a newcomer's. |
| FR-004 page reach | The copy read found more plants at lower cost (H32); pass 1 is that read, so the page may add only the answers, at the cost row's estimate. A reader in the user's browser could disturb the user's tab; AC 2 guards it. |
| FR-005 the walk | A full walk on a 115-element map may run past 40 min (H23). Opening every change detail may make the reader ask about the detail's format, not the design. |
| FR-006 asking through the page | Questions show on the user's page as "waiting for Claude" on elements the user never chose (risk "user interrupted"). Precision is unknown (item 7): many questions may need no change. |
| FR-007 cap | 20 may cut most of a real map's points into C; the session may still be busy for 20 answers. A formula on elements ignores how dense the texts are. |
| FR-008 wait bound | 10 re-reads may be short for a busy session, so answers land after the reader ended and go unchecked. The 2-in-a-row stop may end a walk early on a briefly busy session. |
| FR-009 stamp | A user who opens the reader's address gets stamped; only AC 3 of FR-004 prevents it. It needs a server change, tested in a browser only in phase 7, where that test is a ship gate (FR-009 AC 3). |
| FR-010 copy path | A reader of the copy reads the model, not the page (H32 gap), so it may flag what the page shows well. Its points get no reader check of the answers (H5). |
| FR-011 session handling | Answering the user first may starve the reader; FR-008 then marks its questions unanswered. No chat line per entry hides from the user why the page changed; W13 on the page is the only sign. |
| FR-012 ids file | The count owner may prefer a field in the log; the file is what its interface takes today. A file outside the log can drift from it if entries are added later; it is written empty at the start and rebuilt from the stamps at the end, by a script anyone can run again. |
| FR-013 report | A long C list on a big map may bury the few points that matter; the summary shows 5 a list. The cost line may be read as precise when the notice is partial; each missing figure says "not shown". |
| FR-014 next to the re-read | Users may take the recheck as the fact check; W5 and the one line in `SKILL.md` say otherwise. Two subagents on one new map may feel like too much; the re-read stays required by the change detail's measurement. |
| FR-015 window maps | Keeping the recheck off until 2027-01-10 would keep the count clean; but the first real use is the next new map. Counting rechecked maps apart shrinks the window; the owner decides at Day 7. |
| FR-018 setup or no page path | Most installs may be copies with no agent file, so the recheck, the owner's idea, may rarely run. A setup file can drift from what the platform grants; FR-003 AC 1 reads the setup in phase 7. |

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

## Not in scope

- A fact check by the reader, a lint script (H29 found 0 plants), the HTTP reader (needs a shell).
- More than one recheck a map; a second reader on the same map, to compare runs (H3) or as a floor (the one case is a page that did not open, FR-002 AC 3).
- The change-detail count itself (outside the repo) and the change detail's results file.
- A dollar figure; tuning on real maps (phase 9).

## Open questions

**For the ux step:**
1. The ask's place and look in step 3's message, and how W2, W3 and the summary (T8) read in chat (all three lists, or only "Still unclear").
2. How the user's page shows the reader's entries: today an element the reader asked about shows "Feedback on this is waiting for Claude" to the user, who never asked. Mark them as the recheck's, or not?
3. Should the page say a reader is on it (the watching line)?
4. How the reader finds the boxes and arrows no step shows: arrows are hidden from the accessibility tree, and readers clicked by coordinate. Does the page need a way in?
5. What the reader's page shows when the server refuses a press (403).

**For phase 5:**
1. How the page reader's setup is shipped (an agent file in the plugin, or another way), and what an install by copy gets (FR-018). For the copy reader on an install by copy, the options: an agent file kept in the skill's own folder; the limit in the task text only, with the copy outside the map folder; or no recheck on an install by copy.
2. Dropped: the session runs no test for a setup that waits on subagents (FR-002 AC 5, AC 6).
3. Resolved for the script: `live/recheck-ids.mjs` writes `recheck-ids.txt` (FR-012). Left: the reader address line's format.
4. In a cloud session (no server, no `publish.mjs`): the ask is W1b in the message that carries the Artifact link (FR-001). Left: where the answers go (the shared copy), and where the ids file and report are kept.
5. The reader's address: a second token on the same port, or a second port, a separate origin (FR-009).
6. Pass 1: confirm that the session's browser tools read the state address (`/api/state`) as text (FR-005).

## Review changes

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

The phase 5 review's rulings Q1-Q15 (written "ruling Qn" here, apart from the reader's questions Q1-Q4), one line each for those that change this file:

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
