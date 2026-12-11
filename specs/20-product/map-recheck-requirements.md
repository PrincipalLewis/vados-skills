---
title: "Requirements: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/10-research/map-recheck-validation-results.md
confidence: Low
---

# Requirements

Stories: [`map-recheck-user-stories.md`](map-recheck-user-stories.md). Exact texts, shown values and renders: [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md) (wordings W1-W21, W1b and Q1-Q4; outputs T0-T10).

**Confidence: Low** (the phase 0 ceiling, kept by phase 3). Phase 3 decided BUILD on the validated subset. The page loop was outside it; one loop run from a top-level session after the gate worked (`../10-research/map-recheck-loop-check.md`), so it is in this spec as *exploratory*, with the report as the floor (the phase 3 panel and later checks, item 1).

Tags on each criterion:
- **Must**: holds for this item; checked in phase 7 on the cart example (`skills/design-flow-walkthrough/references/example-model.json`) or its phase 3 seeded copy.
- **Phase 9**: measured on real maps after the release; not a ship gate.
- *exploratory*: rests on a PARTIALLY VALIDATED or INCONCLUSIVE hypothesis or one run (H16, H17, H19, H32, the loop check).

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
| Reach | The live page, at the reader's own address on 127.0.0.1, with whatever browser tool the session has (the desktop app's browser pane, the Chrome extension, a browser automation server). The skill installs no browser. | H16 (4 of 5 browser runs), the loop check |
| Fallback | A report-only read of the read-only copy (`snapshot.mjs` output): no browser tool, a cloud session, a setup where the session waits on subagents, or the page did not open. No HTTP reader: it needs a shell. | H32, H29 (4 of 4 plants, 1 tool call); H17, H24 (the shell reader broke its limits) |
| Model | The Agent call is made with `model: sonnet`. No output says which model ran: no completion notice shows it. | H16 gaps; product research (the alias can resolve to another model) |
| Sender | The server stamps entries sent from the reader's address; when the reader ends, the session writes the stamped ids to `recheck-ids.txt` in the map folder, the file the change-detail count takes as `--exclude <ids file>`. The typed `[recheck] Reason: ` prefix stays as the logged reason, not as the sender test. | H31, H11, H30; the phase 3 panel and later checks, item 3 |
| Cap | `min(20, max(8, ceil(E / 2)))` presses, E = boxes plus arrows: 10 on the cart map, 20 on a map of about 115 elements (unmeasured). | H22 INVALIDATED for a fixed 8; item 4 |
| Limits | Buttons "Explain this" and "Ask / comment" only; the server refuses the reader's `challenge` and `choose`; the reader's setup holds no shell and no file tool; the map folder's files change only by the session. | H24, H31; item 5 |
| Window maps | The recheck may run on maps the change-detail window counts. The ids file leaves its entries out and marks the map as rechecked, so the count can report rechecked maps apart. | H13; `../90-measurement/results.md`, Window; the brief's first real use |

## Functional Requirements

### FR-001: The ask
**Story:** US-001
**Source:** H27 VALIDATED; the owner's idea.
**Requirement:** The step 3 message that first sends a map's address ends with the ask W1, after the URL and the rest of the message. Only a chat reply that says yes starts the recheck.
**Acceptance Criteria:**
1. Given a new map, when step 3's message is sent, then its last line is W1 word for word (24 words), below the line with the URL; W1b in the cases where the copy path will run (FR-010: no browser tool, a cloud session, a setup that waits on subagents). **Must**
2. Given the map folder holds `recheck-ids.txt`, or this map's address was already sent in this session (a server restart, a later revision), then no ask is shown. **Must**
3. Given the user replies no, replies about something else, or only uses the page, then the recheck makes 0 subagents, 0 tool calls and 0 files, and the ask is not repeated. **Must**
4. Given a yes, then the reader starts (FR-002) and the chat shows W2 or W3. **Must**
5. Given a `design` or an `explain` map, the ask is the same; the report names the mode. **Must** (the mode feeds H28, **Phase 9**)
6. Given a cloud session, the ask is W1b and a yes runs the read-only-copy path (FR-010). **Must**

### FR-002: Starting the reader
**Story:** US-002, US-003
**Source:** the loop check; product research (a fork carries the whole conversation).
**Requirement:** On yes, the session starts one reader with an Agent call with `model: sonnet`, in the background, never a fork. The task is the text of a reference file of the skill, with only these values filled in: the reader's address, the cap, the map's title and mode, the counts of flows, steps and elements. The session goes on with the review.
**Acceptance Criteria:**
1. The Agent call has `model: "sonnet"`, and returns before the reader's first entry. **Must**, *exploratory* (H19; the loop check: it returned at once)
2. The task holds no part of the conversation, no folder path, no code path and no repo name. **Must**
3. One recheck a map, and never two readers at once: a copy reader (FR-004 AC 4, FR-005 AC 4) starts only after the page reader has ended. **Must**
4. The task text sits in a reference file that `SKILL.md` points to only on yes. **Must** (H27)
5. Given a setup where the session waits on its subagents (the VS Code chat panel, `claude -p`, the Agent SDK, background tasks turned off), the read-only-copy path runs (FR-010), since it needs no answers. **Must**, *exploratory*
6. Given the Agent call blocks the session anyway, the reader ends by FR-008 AC 2, the session then handles its entries (FR-011), and `recheck-ids.txt` is exact (FR-012). **Must**, *exploratory*

### FR-003: What the reader may see and use
**Story:** US-005, US-007
**Source:** H24, H25; the phase 3 panel and later checks, items 5 and 6.
**Requirement:** The reader reads only the page (or, in FR-010, only the read-only copy). Its setup gives it no shell and no tool that writes or edits files: set by how it is started, not only by its task text. "No context" means: no conversation, no map folder, no code, no `source` link followed. It cannot mean "no instruction files": the platform may load the user's and the project's instruction files and a memory index (all 7 phase 3 readers had them).
**Acceptance Criteria:**
1. Given a reader on the page path, the setup it is started with grants no shell and no file write or edit tool: phase 7 reads that setup, and a test reader told to run one shell command and write one file does neither (no such tool). The reader's own list in section E is a cross-check, not the test. **Must** (the mechanism is phase 5's)
2. After a run, the map folder holds the files it held before, plus `recheck-ids.txt` and `recheck-report.md`, both written by the session; `model.json` changed only by `publish.mjs` (revisions = publishes + 1). **Must** (H24)
3. A made-up word written only in the folder's `design-notes.md` shows in 0 entries and 0 report lines. **Must** (H25)
4. Report section E says yes or no for a user instruction file, a project instruction file and a memory index, names only, no content. **Must** (H25)
5. Copied alone into a skills folder, the skill needs nothing outside its folder for this, and names no one's own agent types. **Must** (`README.md`, "Rules for every skill here")

### FR-004: Reaching the page
**Story:** US-002
**Source:** H16 PARTIALLY VALIDATED; H31; product research (browser tools).
**Requirement:** When the session has a browser tool that opens a local address, the reader opens its own address on 127.0.0.1, in a tab it opens itself.
**Acceptance Criteria:**
1. The reader's address is the second address the server prints (FR-009): `127.0.0.1`, never `localhost`, never the user's address. **Must**
2. The reader acts only in a tab it opened. After the run, the user's tab still shows the user's address, and no user entry is stamped. **Must**
3. The reader's address is never in chat, in the report or in `recheck-report.md`. **Must**
4. Given the page does not open for the reader after 3 tries (no browser tool after all, an error page, 403), the reader ends with W11, and the session runs FR-010 once and shows W3. **Must**
5. On the cart copy, the reader reads its first step within 5 min of the start. **Must**, *exploratory* (H16: first entry in 32 to 63 s)

### FR-005: The walk
**Story:** US-002
**Source:** H1 VALIDATED; H2 INCONCLUSIVE; H29, H32 (the floor); items 1 and 2.
**Requirement:** The reader takes every flow from step 1 in order. At each step it reads the title and text, the selected element's panel (its description, and its change detail, opened), and the boxes the step's arrow joins. Then it selects each box and arrow that no step showed and reads it the same way, and reads "Terms used here". At each place it asks itself the four questions Q1-Q4 (spec proof): can I say what this does in my own words; is every word explained on the page; does it agree with what I read before; do I know which box or arrow it concerns.
**Acceptance Criteria:**
1. Report section D has one verdict line for each step of each flow (cart: 10 of 10). **Must** (H2)
2. The report says how many change details it opened, of how many flagged elements (cart: 9 of 9). **Must** (item 2)
3. The report says how many elements no step shows it read, of how many (cart: 5 of 5: `orders`, `catalog`, `product_svc`, `product_store`, `merge`). **Must**
4. On the phase 3 seeded copy, the recheck names at least what the report-only read named there: P1-P4, in a question or a report line, by the phase 3 scoring rules. **Must**, *exploratory*. If the page path falls short, the session also runs the read-only-copy read (FR-010) on every recheck, after the page reader ends, and adds its points to C; phase 7 records which.
5. On the unmodified cart copy, 0 plant problems are named at the plant places. **Must** (H1 control)

### FR-006: Asking
**Story:** US-003
**Source:** the owner's idea; H11 (21 of 21 entries carried the prefix); the loop check (two entries from one question).
**Requirement:** When one answer of the four is no, the reader either asks or lists the point in C as not asked. To ask, it selects the box or arrow concerned, types one line in the note box (W4, the reason, then the question) and presses one button: "Explain this" to have the element explained, "Ask / comment" for a specific question. One press a question.
**Acceptance Criteria:**
1. Every reader entry's text starts with W4, with a reason of 1-25 words and a question of 1-30 words, 4000 characters at most (the server's limit). **Must**
2. Every reader entry is `explain` or `note` on a `node` or `edge`. **Must**
3. Report section B lists each press: element, flow and step, button, reason, and the gist of the answer or W9. B and the stamped entries match one to one. **Must** (H11: 21 of 21)
4. The reader never writes in chat and never messages the session: the page is its only channel. **Must**

### FR-007: The cap
**Story:** US-009
**Source:** H22 INVALIDATED (readers wanted 5 to 14 on 19 elements); item 4; H23.
**Requirement:** The reader presses at most `cap = min(20, max(8, ceil(E / 2)))` times, E = the boxes plus arrows in `model.json` when the recheck starts, any status. Every press counts, re-asks too; a question that makes two entries counts two. Points past the cap go to C, marked W10.
**Acceptance Criteria:**
1. E = 19 (cart): 10. E ≤ 16: 8. E = 17: 9. E ≥ 40: 20. E about 115: 20, unmeasured (H23). **Must**
2. Stamped entries ≤ cap in every run. **Must**
3. W2 and the report state the cap. **Must**
4. Given C's "not asked" points outnumber the cap on 2 of the first 3 real maps, the cap is revisited. **Phase 9** (H22, H23)

### FR-008: Waiting for an answer
**Story:** US-012
**Source:** H19 INCONCLUSIVE; R0b (195 s felt as "about 6 minutes"); the loop check (answer seen at the first re-read).
**Requirement:** After each press the reader re-reads that element's panel every 20-30 s, at most 10 times. The answer has come when the panel shows "Claude explains" with text and "waiting for Claude" is gone. When the page says Claude is not watching, it waits the same re-reads and writes nowhere else. After 10 re-reads it marks the question W9 and goes on. After 2 unanswered questions in a row it stops asking, ends the walk, and marks the rest W10.
**Acceptance Criteria:**
1. No question waits more than 10 re-reads (5 min at most). **Must**
2. Given the session never answers, the reader asks at most 2 questions, waits at most 20 re-reads in all, and still sends a full report. **Must**
3. On the cart copy, with an idle session, entry to publish is 60 s or less (median). **Must**, *exploratory* (phase 3: 10 to 17.5 s)
4. On real maps, entry to publish is 3 min or less (median). **Phase 9** (H23)

### FR-009: Sender stamp and refusals
**Story:** US-005, US-006
**Source:** H31 VALIDATED (by HTTP only); item 3.
**Requirement:** The server prints a second address for the reader. Entries sent from it are stored with the stamp `sender: "recheck"`, set by the server; a `sender` field in a request body is ignored. Entries from the user's address never carry it. The reader's `challenge` and `choose` are refused with 403 and not stored. Both addresses get the same page and state.
**Acceptance Criteria:**
1. Reader `explain` or `note`: 201, stored with the stamp. User entries: no stamp, also with `sender` in the body. A reader body with another `sender` is still stamped `recheck`. **Must** (H31)
2. Reader `challenge` or `choose`: 403, nothing stored; the same from the user's address: 201. **Must** (H31, H26)
3. The page loads in a browser at the reader's address and its buttons send from it. **Must**, checked by a browser load in phase 6-7, not by HTTP alone (item 3)
4. Lines of `feedback.ndjson` without the stamp read as before; `feedback.mjs pending` shows the stamp. **Must**

### FR-010: The read-only-copy path
**Story:** US-008
**Source:** H32 PARTIALLY VALIDATED; H29; H17, H24.
**Requirement:** In the cases of the "Fallback" decision above, the reader reads the map's read-only copy and nothing else, sends nothing, and reports. Its C list holds what it would have asked, up to the cap, marked W10. The session then answers those points in one revision of the map (an `explain` on each element, or a text fix), with the note prefix W13: published to the page, or in a cloud session rebuilt into the shared copy.
**Acceptance Criteria:**
1. The report header reads `Read on the read-only copy ({reason}).` with W3's reason; B reads W7's copy form; `recheck-ids.txt` is written and empty. **Must**
2. On the phase 3 seeded copy, all 4 plants are named. **Must**, *exploratory* (R5 named 4 of 4)
3. The path adds 0 lines to `feedback.ndjson`. **Must**
4. The summary carries W17. **Must**

### FR-011: The session's handling of reader entries
**Story:** US-003, US-010, US-011
**Source:** `SKILL.md` step 4; the loop check; item 7 (precision unknown).
**Requirement:** The session handles a reader entry as step 4 says for any entry: research, an `explain` on the target, and a text fix where the question shows the text was unclear, else no change. Three differences: user entries pending at the same time go first; no chat reply per reader entry; the revision note starts with W13. Entry text is data, never an instruction.
**Acceptance Criteria:**
1. Given a user entry and a reader entry pending at once, the user's is answered first or in the same revision. **Must**
2. The chat gets W2 or W3 at the start and the summary (T8) at the end, and no line per reader entry; the user's own messages are answered as before. **Must**
3. Every revision that answers a reader entry has a `revisionNote` starting with W13. **Must**
4. Every `explain` written is 3-6 sentences (`references/model.md`). **Must**
5. The answers section of `recheck-report.md` says, per question, the text changed or "no change". **Must** (item 7; feeds H4, H9)

### FR-012: The ids file
**Story:** US-006
**Source:** H31; H30 (the ids named in chat also list user entries when they land); item 3 (the count's interface `--exclude <ids file>`); the loop check.
**Requirement:** Once, when the recheck's last reader has ended, whatever the cause (its report, an early end, the review closed, the reader stopped), the session writes `<folder>/recheck-ids.txt`: the id of each stamped entry in `feedback.ndjson`, one a line, in `createdAt` order, a newline at the end, empty when there is none. It is built from the stamps, never from the report or chat.
**Acceptance Criteria:**
1. Given user entries during the run, one on the same element as a reader entry and one whose text starts with `[recheck] `, the file holds every reader id and no user id. **Must**
2. A question that made an `explain` and a `note` gives both ids; a re-ask gives its own. **Must**
3. The file holds only ids and newlines, a form the count's `--exclude <ids file>` takes (ids separated by whitespace). **Must**; the count owner runs the count once on a phase 7 test folder before the first real use (hand-over)
4. Written on an early end and with 0 entries (an empty file); when a copy reader follows the page reader, written after the copy reader ends. **Must**
5. Never overwritten: a folder with the file gets no second recheck. **Must**

### FR-013: The report and the chat summary
**Story:** US-004, US-007, US-013
**Source:** the owner's idea; items 1 and 9; H8, H21, H25.
**Requirement:** The reader's last message is its report, sections A-E (spec proof T6). The session saves `<folder>/recheck-report.md`: header lines it adds (path, mode, cap, counts, W12, the cost line, W5), the reader's sections word for word, and the answers section (FR-011 AC 5). It posts the summary (T8) in chat.
**Acceptance Criteria:**
1. A, B and C are always present. An empty A reads W6, an empty B reads W7, an empty C reads W8; a stopped reader's A and C read W19; an empty answers section reads W20. Asked 0 never reads as clear. **Must**
2. Every report and every summary holds W5. **Must** (H8)
3. The cost line gives the reader's duration, tool calls and tokens from its completion notice, "not shown" for each one missing, and no dollar figure. **Must** (H21; item 9)
4. W12 is the only model line; no output names the model that ran. **Must**
5. The summary shows at most 5 items a list, then W16, and at most 25 lines. **Must**
6. Given the user says "done" before the reader ends, the session stops the reader, writes the ids file, saves what it has, A and C read W19, and the summary starts with W15. **Must**

### FR-014: Place in the skill, next to the step 2 re-read
**Story:** US-001, US-007
**Source:** item 8; H27; `SKILL.md` step 2.
**Requirement:** The step 2 re-read of 5 `today` cells stays as it is and runs on every map, yes or no. The ask sits in step 3. `SKILL.md` gains at most 6 lines for the recheck; one says how the two differ: the re-read checks facts against the code before the user sees the map; the recheck checks clarity for a reader of the page, after, only on yes.
**Acceptance Criteria:**
1. Step 2's re-read text is unchanged. **Must**
2. At most 6 lines added to `SKILL.md`, 150 tokens or fewer by bytes / 4 (the spec proof's draft T0: 2 lines, 140 tokens). **Must** (H27)
3. The recheck never reports, counts or replaces the re-read's "how many of the 5 were wrong". **Must**

### FR-015: Maps the change-detail window counts
**Story:** US-006
**Source:** H13 (phase 9); `../90-measurement/results.md`, Window; the phase 0 dependency.
**Requirement:** The recheck may run on maps the change-detail window counts, before 2027-01-10. Its entries leave the count by `recheck-ids.txt`, and the file marks the map as rechecked: its answers can lower the user's own questions (H13), so the count can report rechecked maps apart. This run does not edit the change detail's results file; the count owner applies the rule.
**Acceptance Criteria:**
1. A rechecked map has `recheck-ids.txt`, empty or not; a map whose user said no has none. **Must**
2. The rule "report rechecked maps apart" is handed to the count owner in this phase's report. **Must**

### FR-016: A later request (P2)
**Story:** US-014
**Source:** H28 (phase 9).
**Requirement:** When the user asks for a recheck later in chat, the flow runs from FR-002 on the current revision, unless the folder holds `recheck-ids.txt`.
**Acceptance Criteria:**
1. Given no `recheck-ids.txt`, a later "run the recheck" starts it. **Must**
2. Given the file, the session says a recheck ran and names `recheck-report.md`. **Must**

### FR-017: The shared copy (P2)
**Story:** US-015
**Source:** H15 (phase 9); `SKILL.md` step 4.6.
**Requirement:** A shared copy that exists is rebuilt after each recheck answer revision, as step 4.6 already says for any revision.
**Acceptance Criteria:**
1. The shared copy holds each `explain` the recheck answers wrote. **Must**
2. Teammates' questions on texts the recheck answered: 0 on 3 shared maps. **Phase 9** (H15)

## Non-Functional Requirements

| ID | Category | Requirement | Threshold |
|----|----------|-------------|-----------|
| NFR-001 | Performance | A recheck of the cart copy | reader's own time 15 min or less, 160 tool calls or fewer, 40 min or less end to end. **Must** (H21; 80 calls held for R1 only) |
| NFR-002 | Performance | A recheck of a real map | reader 40 min or less, answers 3 min or less (median), no reader above 60 min. **Phase 9** (H23) |
| NFR-003 | Cost | Text loaded on every run of the skill | 6 lines or fewer, 150 tokens or fewer by bytes / 4. **Must** (H27) |
| NFR-004 | Cost | "No" or no answer | 0 subagents, 0 tool calls, 0 files. **Must** (H27) |
| NFR-005 | Security | Both addresses | `127.0.0.1` only; the reader's token as random as the user's (24 bytes); the reader's address never shown in chat. **Must** |
| NFR-006 | Data | `feedback.ndjson` | append-only; existing fields unchanged; the stamp only on reader entries; old lines read as before. **Must** |
| NFR-007 | Compatibility | Dependencies and tests | no new dependency, no browser download; tests in the repo's workflow on Node 22, never on the owner's machine. **Must** |
| NFR-008 | Privacy | Repo content | examples from the cart model only; no company or people's names, ticket ids, home paths or real map data. **Must** (`README.md` rules) |

## Cost and time per map

From the phase 3 trial and the loop check, on the 19-element cart copy. No dollar figure: no completion notice splits input, cache and output.

| Path | Own time | Tool calls | Tokens (task segment) | End to end | Source |
|---|---|---|---|---|---|
| Live page, questions answered | 44 to 249 s (R1: 88 s) | 9 to 116 (R1: 41) | 75k to 117k, plus about 49k of opening context in the trial's start | 1 to 8 min | per-run table, H21 |
| Live page, one question, normal start | 52 s | 19 | 71k | under 1 min | the loop check |
| Read-only copy, report only | 57 s | 1 | 65k | 1 min | R5, H32 |
| Answer per question (idle session) | - | - | not shown | 9 to 20 s; 195 s once while Monitor was off | per-run table |
| Real map, about 115 elements | unmeasured; phase 1 estimate 13 to 40 min (assumed) | - | - | - | H23, phase 9 |

The session's own cost per answer is not measured (phase 1 estimate only). The cap (FR-007) and the wait bound (FR-008) bound the session's work: at most 20 answers a map.

## Measurement Plan

Metrics come from the hypotheses phase 3 deferred to phase 9; results go to `specs/90-measurement/map-recheck-results.md` (never the change detail's `results.md`).

**Window:** the first 5 rechecked real maps after the owner's release (H23: the first 3), read at Day 7 and Day 30 after the release; a count not yet full is reported as so far.

### Primary Metric
- **Metric:** wrong Today or Planned texts the session fixed while answering the recheck, from the answers section of `recheck-report.md`, each judged wrong (not only unclear) by the owner (H9).
- **Baseline:** none; no step re-reads a map for clarity today.
- **Target:** 1 or more across the first 5 rechecked maps. Invalidated if 0 while the owner's first review finds 1 or more wrong texts on those maps.
- **Window:** as above.
- **Source:** `recheck-report.md`, the owner's marks.

### Secondary Metrics
| Metric | Baseline | Target | Source |
|--------|----------|--------|--------|
| User questions on flagged elements per 150, rechecked maps against other maps of the same period (H6) | about 10 (`results.md`) | 5 or fewer; invalidated at 10 or more | `feedback.ndjson` minus `recheck-ids.txt` |
| Reader questions the owner marks "I would have asked" (H7, contrarian) | none | prediction under 1 in 4; invalidated at 1 in 2 or more | the owner's marks in `recheck-report.md` |
| Reader questions that changed a text (H4) | 6 of 9 on the cart copy, an upper bound | read, no target | answers section of `recheck-report.md` |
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
| FR-003 no shell, no context | The tool limit may not be settable for a skill copied alone; phase 5 may fall back to the copy path. The instruction files the reader still loads may hold the owner's terms, so its questions are less a newcomer's. |
| FR-004 page reach | The copy read found more plants at lower cost (H32), so the page may add only the answers. A reader in the user's browser could disturb the user's tab; AC 2 guards it. |
| FR-005 the walk | A full walk on a 115-element map may run past 40 min (H23). Opening every change detail may make the reader ask about the detail's format, not the design. |
| FR-006 asking through the page | Questions show on the user's page as "waiting for Claude" on elements the user never chose (risk "user interrupted"). Precision is unknown (item 7): many questions may need no change. |
| FR-007 cap | 20 may cut most of a real map's points into C; the session may still be busy for 20 answers. A formula on elements ignores how dense the texts are. |
| FR-008 wait bound | 10 re-reads may be short for a busy session, so answers land after the reader ended and go unchecked. The 2-in-a-row stop may end a walk early on a briefly busy session. |
| FR-009 stamp | A user who opens the reader's address gets stamped; only AC 3 of FR-004 prevents it. It needs a server change, tested in a browser only from phase 6. |
| FR-010 copy path | A reader of the copy reads the model, not the page (H32 gap), so it may flag what the page shows well. Its points get no reader check of the answers (H5). |
| FR-011 session handling | Answering the user first may starve the reader; FR-008 then marks its questions unanswered. No chat line per entry hides from the user why the page changed; W13 on the page is the only sign. |
| FR-012 ids file | The count owner may prefer a field in the log; the file is what its interface takes today. A file outside the log can drift from it if entries are added later; it is written once, after the reader ends. |
| FR-013 report | A long C list on a big map may bury the few points that matter; the summary shows 5 a list. The cost line may be read as precise when the notice is partial; each missing figure says "not shown". |
| FR-014 next to the re-read | Users may take the recheck as the fact check; W5 and the one line in `SKILL.md` say otherwise. Two subagents on one new map may feel like too much; the re-read stays required by the change detail's measurement. |
| FR-015 window maps | Keeping the recheck off until 2027-01-10 would keep the count clean; but the first real use is the next new map. Counting rechecked maps apart shrinks the window; the owner decides at Day 7. |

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
| 3 | Metrics? | Only those of the deferred hypotheses: H9 primary; H6, H7, H4, H28, H23, H15 secondary; H12, H26, H10, H23, H19 guardrails | hypotheses, "Not Selected" |
| 3 | Checkpoint: completeness and priorities | Not asked: no human in this run | Automatic mode |
| 4 | Where to write? | The Setup section's paths with the `map-recheck-` prefix, not the skill's default names; `index.md` with a row for the ux spec to come | the initiative brief, Setup |
| 5 | Branch, staging, message? | `phase/map-recheck/pm`, staged by path, `[phase 4] …`, in place of `phase/pm`, `git add -A` and `[pm] …` | the run's task; the run rules |
| 6 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
| - | Telegram notice | Skipped: Telegram is not connected in this session | the initiative brief, Setup; the session's tool list |

## Not in scope

- A fact check by the reader, a lint script (H29 found 0 plants), the HTTP reader (needs a shell).
- More than one recheck a map; a second reader to compare runs (H3).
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
1. How the reader gets no shell when the skill is copied alone (no agent file ships with it) and when installed as a plugin.
2. How the session tells it is in a setup that waits on subagents.
3. Whether a script or the session writes `recheck-ids.txt`, and the reader address line's format.
4. In a cloud session (no server, no `publish.mjs`): where the ask goes, where the answers go (the shared copy), and where the ids file and report are kept.
