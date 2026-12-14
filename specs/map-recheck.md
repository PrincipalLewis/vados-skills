---
title: "Map recheck"
status: released
created: 2026-12-13
---

# Map recheck

Built and released on 2026-12-13 in the design-flow-walkthrough skill (#82, merge commit `632a3d2`); #84 then fixed wording and tests (`90464a0`). Measured until 2027-01-12 ([`90-measurement/map-recheck-results.md`](90-measurement/map-recheck-results.md)).

## What it is

- An optional step after a new map: a **reader** with no context looks at the map's page as a newcomer would, asks about what is unclear, and reports. A map is the skill's live graph of boxes and arrows (its **elements**) with flows of numbered steps; a `changed` or `proposed` element carries a **change detail**: what it is today and what is planned. The recheck checks clarity; step 2's re-read of 5 Today texts against the code still checks facts. W1, W40 and the like are frozen wordings, quoted under Decisions.
- **The ask.** Once a map, when the folder has no `recheck-ids.txt`, the session's first message with the map's address ends with W1 (`SKILL.md` step 3, item 4). Without the desktop app's Browser pane (tools named `mcp__Claude_Browser__…`), or in the cloud, it ends with W40 and nothing runs. Only a clear yes starts it (`references/recheck.md`).
- **The reader** is one background Agent call (on a big map one a flow, one after another or all at once, as the user picks: FR-021): the built-in general-purpose type, `model: "sonnet"`, never a fork. Its task is what `live/recheck-task.mjs` fills in from `references/recheck-task.md`: addresses, the map's title, mode and counts, the cap; no conversation, folder or code path. It holds every tool the session has; its task allows only the Browser pane (W43, W44).
- **Its own address:** a second port on 127.0.0.1 with its own token. The server stamps its entries `sender: "recheck"`, takes only "Explain this" and "Ask / comment" (W21), stores at most 400 (W34, a runaway stop: ADR-019), refuses everything once the recheck ends, and adds each stamped id to `recheck-ids.txt`, so the change-detail count (the owner's count of the user's own questions on maps) can leave them out.
- **On the page**, in a tab of its own, the reader walks every flow: at each step a screenshot in "Only this flow" (the view of that flow alone), the step's text, the side panel and the element's change detail; after each flow the whole map zoomed to fit; then each element no step shows. On an unclear text or layout it selects the element, types a `[recheck] Reason: …` line in the note box and presses a button, at most `min(20, max(8, ceil(E / 2)))` times (the cap; E is boxes plus arrows; 10 on the skill's example map, the cart example). It re-reads the panel for the answer at most 10 times, 20 s apart. The session answers by text fixes or moved boxes.
- **The folder check** (`live/recheck-folder.mjs`) lists the map folder before the reader and compares after: every change must come from the session or the server (W48, W49).
- **The send-back, once.** `live/recheck-depth.mjs` compares the report's counts of change details and elements no step shows read with the map's; when short, the session sends the reader W50 with SendMessage.
- **The report** has sections A to F: unclear, asked, still unclear, a line a step, its setup and tool counts (section E), layout a view. The session saves it as `recheck-report.md` with a header (counts, folder check, cost, W12) and its answers, and posts a summary in chat (W23 its second line).
- **The user sees** the ask; W2 on yes; the reader's questions on the page as "waiting for Claude", answered by revisions that put back boxes the user dragged; the summary. "stop recheck" ends it early. The README says what the reader can reach and that the recheck files may quote private text.
- Code: `SKILL.md`, the two references, `live/server.mjs` and four `live/recheck-*.mjs` scripts; `live/graph.html` unchanged. Tests: nine `recheck-*.test.mjs` files in `tests/design-flow-walkthrough/`, run by the existing workflow.

## Decisions

The thirteen ADRs (006 to 017, and 019) are in [40-decisions](40-decisions/index.md); 007 and 008 are superseded by 011. On 2026-12-12 the owner changed the requirements (the reader reads only the live page, is the general-purpose type on Sonnet, and checks layout too), and phases 4 to 7 ran again. Terms the ADRs use:
- phases by number: 3 validation, 4 spec, 5 technical design, 6 development, 7 verification, 8 release, 9 measurement;
- "AC n": a requirement's acceptance criterion n;
- the reader's **record**: the platform's transcript of its tool calls, read in tests only;
- a **plant**: a fault made on purpose in a copy of the cart example; the **seeded copy** holds them, the clean copy none.

Where an ADR names a run document (the ux spec, the dev plan, components, the test plan, a trial run R0 to R5), it is the file in the [`2047281`](https://github.com/PrincipalLewis/vados-skills/tree/2047281af936eca778e4c61c8abfefbcac79b65a/specs) tree. R5 in ADR-008 is a phase 3 trial run (a reader on a copy, with a shell, report only); "rerun ruling R5" in ADR-015 is the fifth of the owner's rulings for the 2026-12-12 rerun. T0 to T11 are the spec proof's text blocks: T0 the lines `SKILL.md` gains (the ask's prefix, 578 bytes), T6 the reader's report as saved in `recheck-report.md`.

They cite these ids:

### Requirements

| Id | What it says |
|---|---|
| FR-001 | The ask: W1, once a map per session, where the session has the Browser pane; only a clear yes starts it; a no leaves no file. AC 6: no such browser, or the cloud: W40, nothing runs |
| FR-002 | Starting the reader, as above. AC 1: the call returns before the first entry. AC 2: no conversation, folder path, code path or repo name in the task. AC 6: a call that blocks still ends by the re-read bound |
| FR-003 | The page only, by W43 and W44, held by the task, checked in the record. AC 1 (removed 2026-12-12): the setup holds the limits. AC 2: the reader changes no file in the map folder. AC 5: no file outside the skill folder. AC 7: one call off the list voids a run. AC 8: section E cross-checks; the record decides |
| FR-005 | The walk, as above; the aim is every change detail opened and every element no step shows read. AC 2, AC 3: those two counts, checked in the record |
| FR-006 | Asking: select the element, type one `[recheck] Reason: …` line, press "Explain this" or "Ask / comment"; layout points too. AC 5: each stored entry lines up with a press in the record |
| FR-007 | Removed 2026-12-14 (ADR-019): no press limit. Before, the cap: at most `min(20, max(8, ceil(E / 2)))` presses; with one reader per flow, each reader's own, E being its flow's boxes and arrows, and the map's cap their sum. AC 1: its arithmetic, in CI. AC 2: stamped entries never above the cap |
| FR-008 | No waiting (2026-12-14): after a press the reader goes on; it reads every answer once, at the end of its walk, and marks one not there yet `no answer in time`. Before: at most 10 re-reads, 20 s apart, and 2 unanswered in a row ended the walk |
| FR-009 | The reader's own address, the stamp, and 403 on its `challenge` and `choose`; no page change. AC 3: in a browser, the reader's tab's press is stamped, the user's is not |
| FR-012 | The ids file: `recheck-ids.txt`, the stamped ids one a line, appended by the server and rebuilt from the stamps by `live/recheck-ids.mjs` |
| FR-018 | Removed 2026-12-12: the page path only where the reader's setup (agent definitions) left out a shell and file tools; else the read-only-copy path |
| FR-020 | The gate: a probe walk (a measured run on a copy with other plants) sets the walk depth, cap and time bound; then one run on the seeded and the clean copy, scored blind against pass lines written before; a fail goes to the owner |
| FR-021 | Readers at once (2026-12-14): on a big map the user picks one reader per flow one after another, or all at once (W53, ADR-017). At once: every task first (`at-once` after the flow number), the Agent calls in one message, W58, no end mark while any reader runs; the report says which, and its cost line adds the wait. Never run on a real map at this change |
| NFR-001 | Time on the cart example, from the probe walks: the reader's own time at most 15 min and 506 tool calls, end to end at most 16 min; both parts after a send-back |
| NFR-006 | `feedback.ndjson` stays append-only: existing fields unchanged, the stamp only on reader entries, old lines read as before |

### Hypotheses and hand checks

| Id | What it says |
|---|---|
| H1 | Not a hypothesis here: the first of the 18 hand checks a change to `live/graph.html` triggers ("H1-H18", in the "Hand checks" section of [change-detail-on-flagged-boxes.md](change-detail-on-flagged-boxes.md)): the intro after a first open and a reload |
| H16 | A Sonnet subagent with a browser tool reaches the local page and presses its buttons. Phase 3: partly validated (4 of 5 runs within 5 min; no output shows the model) |
| H18 | The last of those hand checks: empty cells and the group pop-up on the `caps` fixture. ADR-013 keeps `graph.html` unchanged, so none of them runs |
| H24 | Told in its task, the reader keeps to its limits. Phase 3: validated for readers without a shell; the one with a shell broke "write no files" |
| H31 | A second token for the reader lets the server stamp the sender and refuse `challenge` and `choose`. Phase 3: validated by HTTP on a patched server copy, 11 lines |

### Wordings

Frozen wordings; braces are filled at run time.

| Id | What it says |
|---|---|
| W1 | `Run a recheck by a Sonnet subagent with no context? It reads the map, checks its layout, asks me on this page, reports in minutes.` |
| W2 | `Recheck started: the reader opens its own tab, asks its questions, shown as waiting for Claude. Answers move boxes you dragged back. Say "stop recheck" to end it.` Chat, on yes. Until 2026-12-14 it read "asks up to {cap} questions" |
| W3 | Removed 2026-12-12 (text from the tests and earlier history, not in the spec proof at `2047281`): `Recheck started on the read-only copy ({reason}): the reader sends no questions; I answer its list on the map when it ends.` One reason was `no way to start a reader with no shell here` |
| W11 | `Could not open the page: {what happened}.` The reader's last message |
| W12 | `Reader called with model: sonnet; the run does not show which model ran.` |
| W21 | `Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.` The reader port's 403 |
| W23 | `Look first at: Still unclear.` |
| W27 | `REFUSED {type} from the reader's address` Server output, a line per refused press |
| W29 | `Not the reader's address: pass the READER_URL line's address.` `recheck-task.mjs`, exit 2 |
| W30 | Removed 2026-12-12: `The copy must be outside the map folder.` The task script, copy path |
| W33 | Removed 2026-12-12 (text from the tests and earlier history, not in the spec proof at `2047281`): ``Map recheck: `cp /tmp/vados-skills/skills/design-flow-walkthrough/agents/*.md ~/.claude/agents/`; re-copy them on each update, remove them to turn it off; the page reader can open any address (map content can leave the machine), with any imported Browser pane cookies.`` The README, copy install |
| W34 | `Not sent: the recheck reader's address takes no more entries.` The 429; until 2026-12-14 it named the 400 (ADR-019) |
| W39 | `Recheck not started; nothing was saved, and you can ask again. {error}` |
| W40 | `No recheck offered: {why}.` `{why}`: `this session has no Browser pane to open the map's page`, or `a cloud session has no live page` |
| W43 | `Use only these, in a tab you opened yourself: navigate; screenshot, zoom, left_click, double_click, hover, type, key, scroll, wait; the page's text, its tree, find on it; list tabs; open and close your own tab. Type only in the note box, or your task's addresses in the address bar. A batch counts only if all its calls are these.` |
| W44 | `Never use: a script in the page, in any form; form input (type instead); a shell; a file read, write or edit; a web fetch; any direct request to the server; left_click_drag, right_click or scroll_to; a javascript:, view-source:, file:// or /api/ address; keys that open developer tools.` |
| W48 | `Folder check: {result}.` `{result}`: `clear`, `{k} other change(s), first {path}`, or `not run` |
| W49 | `Look first at: the folder check, {k} other change(s).` In W23's place |
| W50 | `Your report reads {x} of {f} change details and {y} of {u} elements no step shows: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then read what D still lacks, as walk steps 3 and 5 say, opening each change detail with "Today → Planned ▸". Ask as the task says; the cap counts the presses of both parts. Then read the answers of both parts, as "Reading the answers" says, and close your tab. Your last message is your whole report, in the same form, counting both parts.` The send-back |
| W51 | `Sent back once: its first report read {x} of {f} change details and {y} of {u} elements no step shows.` |
| W52 | `Not sent back: {why}.` `{why}`: `the send failed`, `this session has no SendMessage` or `the depth check did not run` |
| W53 | `This map has {views} views in {flows} flows; one reader may stop early on a map this big. Recheck with one reader per flow, one after another ({flows} readers; slower: each reads the answers it got, and each later reader sees the fixes made before it), or all at once (faster; an answer that comes after its reader ended is not read by it)? Or one reader for the whole map?` Asked when the plan line says `Offer one reader per flow: yes.` (above 20 views, 2+ flows); until 2026-12-14 it offered one after another only |
| W54 | `Recheck started: {n} readers, one a flow, one after another; each opens its own tab and asks its questions, shown as waiting for Claude. Answers move boxes you dragged back. Say "stop recheck" to end it.` W2 for one reader per flow |
| W55 | `Recheck: reader {i} of {n} started.` One after another only |
| W56 | `Not started: the recheck stopped first.` A later reader's part when the recheck stopped before it |
| W57 | `Rule breaks: {breaks}.` On the report's and the summary's reader line, after the session answers: each tool, computer action or banned thing the reader's E or report names against the task's rules 1 to 3, with its count; `none`, or `not given` |
| W58 | `Recheck started: {n} readers, one a flow, all at once; each opens its own tab and asks its questions, shown as waiting for Claude. Answers move boxes you dragged back. Say "stop recheck" to end it.` W54 for readers at once |

### Tests, tasks and plants

| Id | What it says |
|---|---|
| TC-101 | Removed 2026-12-12 with the agent files: the probe that checked each reader agent type's setup blocked a shell, file writes and banned browser tools. ADR-006's tab-list question went to TC-122 |
| TC-110 | The session never answers (exploratory): the reader asks at most 2 questions and 20 re-reads, and still reports. Passed; it read 9 of 9 change details. Ran under the old wait (FR-008 before 2026-12-14) |
| TC-117 | `live/graph.html` and the marketplace file unchanged against `main`, so no hand check runs. Passed |
| TC-122 | The record check, every reader run: each call on the allowed list, one tab of its own, only the task's addresses, every tab list checked for an unhidden token. A call outside the list fails the run |
| TC-128 | The depth check on a probe copy before the gate, by the record: steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5. Runs 1 to 4 failed on depth; run 5 passed |
| T-008 | Task before the requirement change: list the two reader agent files in the plugin's marketplace entry, in its own last PR. Superseded when the agent files went |
| T-013 | Task: the new ask (W1, W40) in `SKILL.md` step 3, the README's "Needs" cell and its two `Map recheck:` lines; shipped last |
| P3 | Text plant: the "marker" row of the `tax unavailable` arrow's change detail reads "one flag on each item; items carry no tax" (was "on the cart") |
| P4 | Text plant: the arrow from ProductService.Get to products DB, which no step shows, labelled "getCart(user)" (was "load"), another arrow's label |

## Gate result

One run of the shipped reader on each copy (the seeded one with 4 text and 3 layout plants), scored by a blind Sonnet scorer: NAMED (the reader's own words state the problem), ASKED (only a question there) or NOTHING; only NAMED meets a line.

- **Text line: failed, 2 of 4.** Named: P2 (step 3's text names a call its arrow does not make) and P4. Not named: P1 (step 6's text cut to "cart + tax."), which the reader called clear, and P3, where it noted only a wording difference in the CartService change detail, not the marker row.
- **Layout:** 3 of 3 named. **Control:** 0 named on the clean copy.
- **Depth:** full on both copies, by the record: 10 of 10 steps, 12 of 12 views, 9 of 9 change details, 5 of 5 elements no step shows. 0 calls outside the list; times within NFR-001 (reader 169 s and 313 s).
- **The owner's decisions:** "Ship as is" answered the failed text line only; the line stays failed. The risks at release and the fixes not yet made were a separate answer: "Merge, fix after", the risks accepted as the README states them. The fixes came in #84 (wording and tests), which the gate did not run.

So a report with few points does not show a map is clear, and the recheck is no fact check.

## Known limits and risks (built this way)

- The reader holds all of the session's tools (shell, files, web, MCP servers, anything that sends). Its task allows only the Browser pane; nothing blocks the rest.
- The task allows only the reader's own addresses (rule 5); nothing blocks `navigate` to another one, and such a tab carries any sign-ins or cookies the user imported into the Browser pane, so map content can leave the machine.
- The server's output file holds the user's address and token; a reader that reads it can post as the user, unstamped. So the stamp guardrails read "0 seen", not "0 happened".
- On a real map nothing records a call outside the list: the completion notice gives only a count, section E is the reader's own word, the refused count sees only the reader's port.
- `recheck-report.md` and the reader's entries may quote the user's instruction files, memory and review addresses, and stay in the map folder.
- The folder check sees only the map folder and `model.json`'s revision, not empty folders or file modes; it finds a careless change, not a planned one.
- The send-back trusts the reader's counts: one that claims more than it opened is not sent back.
- A press made by a page script on the reader's port is stamped and stored like a click (ADR-013).
- Only the desktop app's Browser pane counts: no recheck in a terminal or a cloud session.
- A rename of the pane's tools turns every ask into W40.
- The pane hides tokens in tab lists as `REDACTED`; that was observed, not promised.
- No output shows which model ran (W12).
- The time bound comes from one-part probe walks; a sent-back run may pass it.
- The second port opens for every map, rechecked or not.
- Not tested: a map larger than the cart example; a cloud session; a real session without the Browser pane; #84's wording in a reader run.

## Not built

- The real-click check: the page telling the server a press was a real click. Its exact change is kept in ADR-013.
- Limits set by the reader's setup: two agent definitions with a tool allowlist (ADR-007, ADR-008), built before the requirement change and removed before the release (ADR-011). A hook limiting the reader's addresses was never tried.
- Other browsers: Claude in Chrome, the cloud's linked pane (ADR-012).
- Any path without the live page: the read-only-copy and HTTP readers were removed on 2026-12-12.
- Counting change detail opens through the page, in place of the reader's counts (ADR-016).
- A press limit, in the task or in the server (ADR-019): only the fixed 400 runaway stop (ADR-010, amended). A server check that an entry kept its stamp (ADR-015).
- A fact check; more than one recheck a map; a dollar figure.

## Rollback

**Trigger:** any of these:
- a normal map review breaks: the server does not start, or the ask gets in the way;
- on a rechecked map: the folder check is not clear; a reader entry is left in the change-detail count, or a user entry left out; a reader `challenge` or `choose` is stored; the reader used a tool other than the Browser pane, or the user's port; a reader run over 60 minutes;
- the owner finds the risks above not acceptable;
- a guardrail of `90-measurement/map-recheck-results.md` alerts.

The owner watches each new map's summary and report. When a reader may have used the user's address: stop that map's server (a new start makes new tokens), leave its entries out of every count.

**Steps:**
1. A PR on `main` that restores the shipped paths and keeps `specs/`:
   - `git log 632a3d2..origin/main -- skills/design-flow-walkthrough tests/design-flow-walkthrough README.md` lists later commits on them. #84 changed only files the release added, so the restore undoes it too; a later commit is checked by hand;
   - `git restore --source=632a3d2^1 --staged --worktree -- skills/design-flow-walkthrough tests/design-flow-walkthrough README.md` (`632a3d2^1` is `37dc65b`);
   - then `git diff --stat 37dc65b -- <the three paths>` is empty.
2. CI green, then the owner merges it.
3. Copy installs run the README's copy lines again; whether `/plugin update` takes a change with no version field was not checked.

**Data:** rechecked map folders keep `recheck-ids.txt`, `recheck-report.md` and the stamped entries in `feedback.ndjson`; nothing in the skill reads them after the rollback, and the change-detail count still leaves those ids out. They may quote private text: delete them or keep them out of commits and shares.

## The run's documents

This trim dropped the run's 63 phase files: 53 of its own (the phase 3 trial's runs and scripts, and the gate's plants, among them) and 10 folder indexes. They hold research, hypotheses, validation, product and UX spec, spec proof, architecture, dev plan, implementation log, test plan and results, and the release record, kept as released at [`2047281`](https://github.com/PrincipalLewis/vados-skills/tree/2047281af936eca778e4c61c8abfefbcac79b65a/specs).

The PRs:
- #82, the item;
- #85, after the release;
- #83 and #84, follow-ups;
- phase PRs #39 (phases 1 to 3), #41 and #59 (4), #42 and #60 (5), #57 and #71 (6), #58 (7), #81 (8);
- task PRs #51 to #56, #66 to #70, #73, #75, #77, #78 and #80.
