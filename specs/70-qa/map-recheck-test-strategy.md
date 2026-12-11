---
title: "Test strategy: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Test strategy: map recheck

The test plan phase 6 writes tests for and phase 7 runs. The requirements tag 86 criteria: 21 **CI**, 61 **phase 7 run**, 4 **Phase 9**. CI covers the server, the two new scripts, the agent files and every frozen wording, in `tests/design-flow-walkthrough/`, run by the unchanged workflow. Phase 7 starts with a probe that decides how the readers are started, then runs on scratch copies of the cart example and the phase 3 seeded copy. Phase 7 writes its results to `map-recheck-test-plan.md` and `map-recheck-test-results.md` in this folder.

Inputs: [requirements](../20-product/map-recheck-requirements.md), [spec proof](../20-product/map-recheck-spec-proof.md) (wordings W1-W33, Q1-Q4, renders T0-T11, pinned tests), [ux spec](../20-product/map-recheck-ux-spec.md), [components](../30-architecture/map-recheck-components.md), [data models](../30-architecture/map-recheck-data-models.md), [API contracts](../30-architecture/map-recheck-api-contracts.md), ADR-006 to ADR-010, [validation results](../10-research/map-recheck-validation-results.md), [the phase 3 trial](../10-research/map-recheck-trial/index.md), the [loop check](../10-research/map-recheck-loop-check.md), `tests/design-flow-walkthrough/`, `.github/workflows/test.yml`.

## Scope

- **Confidence: Low.** ADR-006, ADR-007 and ADR-008 are provisional (unverified Claude Code facts), so each gets a phase 7 run, not only CI.
- **No implementation summary yet.** `specs/60-implementation/` is phase 6's. This plan tests the design; phase 7 reads the summary's deviations first and points each case at the code as built.
- **Spec and design differ; the tests follow the design:**
  1. FR-009 says the reader's `challenge` and `choose` are refused; ADR-010 allows only `explain` and `note`. Tests: any other type from the reader's port, an unknown one too, gets 403 with W21.
  2. FR-009 leaves "a second token or a second port" open; ADR-006 takes a second port. Tests cover both listeners.
  3. Ux reader rule 2 ("leave the view as found") is dropped (ADR-006). No rule 2 test; a browser check of the separate stored view takes its place (TC-102).
- **A gap in the deny list.** This host's setup names three more Browser pane tools, `preview_list`, `preview_logs` and `preview_stop`, which the data models' `disallowedTools` does not name, though `preview_stop` stops a server. Phase 6 decides; TC-116 confirms against the live list.

## 1. CI tests

File names are proposed; the dev plan's tasks may put the tests in other files. The asserts are what count. All run in the workflow (Node 22, a 5-minute job, `node --test 'tests/**/*.test.mjs'`, file unchanged); none starts a subagent or a browser; each server test stops its process. The hard gate: the whole suite green on the item PR, existing tests included.

| TC | File | Asserts | Criteria |
|---|---|---|---|
| TC-001 | `recheck-server.test.mjs` | Line 2 of the start output matches W26; the reader's port differs from the user's; both hosts `127.0.0.1`; the token is `recheck-` plus 32 base64url characters; both listeners answer as soon as line 2 prints | FR-004 AC 1, NFR-005 |
| TC-002 | same | Reader `explain` (with text and with none) and `note`: 201, stored with `sender: "recheck"` after `revision` and before `text`; a reader body with `sender: "user"` is still stamped; a user body with `sender: "recheck"` is not | FR-009 AC 1, NFR-006 |
| TC-003 | same | Reader `challenge`, `choose` and an unknown type: 403 with W21 word for word, nothing stored, W27 printed (`unknown type` for the last), the sent text nowhere in the output; refused also when the review is closed. From the user's port: `challenge` and `choose` 201, an unknown type 400 `Unknown feedback type` | FR-009 AC 2, FR-006 AC 2 |
| TC-004 | same | The user's token on the reader's port and the reader's on the user's: 403 `Invalid session`; `Host: localhost:{port}`: 403 `Invalid host`; a foreign `Origin`: 403 `Invalid origin`; `GET /` the same bytes on both; `/api/state` the same body on both, `pending` without `sender`; a 4000-character note 201, 4001 refused | NFR-005, FR-009 |
| TC-005 | same | Old lines without `sender` read as before (`readFeedback`, `feedback.mjs pending`); `pending` prints the stamp; existing fields unchanged; the log keeps mode 0600 | FR-009 AC 4, NFR-006 |
| TC-006 | `recheck-scripts.test.mjs` | `recheck-ids.mjs` on a test log (stamped `explain` and `note`, an `explain` with no text, a re-ask, a user entry on the same element, a user entry whose text starts `[recheck] `, a line that does not parse, a repeated id, two entries with one `createdAt`): exactly the stamped ids, `createdAt` order, ties in log order, no repeats, `\n` after each, ids and newlines only; prints W28; no log: an empty file and `(0 id(s))`; a second run gives the same bytes; rebuilds an existing file in place | FR-012 AC 1-4 |
| TC-007 | same | `recheck-ids.mjs` with no argument exits 2 with its usage line; on a path that is not a folder, 1 | API contracts |
| TC-008 | same | `cap()` gives 8, 8, 9, 10, 19, 20, 20, 20 for E = 1, 16, 17, 19, 38, 39, 40, 115; `counts()` on the example: flows 2, steps 10, E 19, cap 10, F 9, U 5 (`orders`, `catalog`, `product_svc`, `product_store`, `merge`) | FR-007 AC 1 |
| TC-009 | same | `recheck-task.mjs` page output holds the reader's page address and state address and no other address or path; copy output holds exactly the one copy path. The `REVIEW_URL` address or a `localhost` one: exit 2, W29; a copy inside the folder, also by `..` or a symlink: exit 2, W30; no copy: exit 1; a template with a block missing or an unknown placeholder: exit 1 with the layout line; a map title holding `{cap}` or a fence line is printed as is | FR-002 AC 2 (by construction) |
| TC-010 | `recheck-text.test.mjs` | `SKILL.md`: step 2's re-read sentence as today (pinned text); step 3's recheck item holds W1 word for word and the swap that makes W1b (W1 25 words, W1b 24) and names "no way to start a reader with no shell"; the item is 6 lines or fewer and 600 bytes or fewer (150 tokens by bytes / 4); "recheck" shows nowhere in `SKILL.md` outside that item; it names `references/recheck.md` only there, after the yes, never `recheck-task.md`, and holds no task line (Q1-Q4, W4). The checkout is shallow, so these are bounds on the item, not a diff | FR-014 AC 1-2, NFR-003, FR-018 AC 1, FR-002 AC 4 |
| TC-011 | same | One test per row of the spec proof's "Pinned tests" (W2-W20, W22-W25, Q1-Q4, the list heads, the re-read count), each failing when its wording changes; among them W17 in the copy path's summary form, `{cap}` in W2 and in the report header form, W12 as the only model line | FR-010 AC 4, FR-007 AC 3 |
| TC-012 | `recheck-agents.test.mjs` | Each agent file: `description` W31 or W32 word for word; `tools` exactly `ToolSearch, mcp__Claude_Browser__*, mcp__claude-in-chrome__*` (page) or `Read` (copy); no shell, write, edit, notebook, agent, message, monitor or REPL tool; `disallowedTools` the data models' list, both `browser_batch` included; no `memory` field; `model: sonnet`, `background: true`, `omitClaudeMd: true`; body 3 lines or fewer. The marketplace entry lists both under `agents` as `./` paths that exist | FR-003 and FR-018 (setup read), W31, W32 |
| TC-013 | same | `README.md` holds W33 under the copy install | W33 |
| TC-014 | same | The new scripts import only `node:` modules and files of `live/`; `recheck-task.mjs` finds its template from its own file's place; no skill file names a path into another skill or an agent type other than `recheck-reader`, `recheck-copy-reader` and `Explore`; no `package.json`; no script opens a browser or an address other than `127.0.0.1` | FR-003 AC 5, NFR-007 |

Edge and safety cases for written code (the skill's notes on AI-written code): the bad, repeated and tied lines of TC-006; the token, host, origin and body `sender` cases of TC-002 to TC-004; the `..`, symlink and placeholder cases of TC-009; the imports of TC-014.

## 2. How phase 7 starts the readers from the shipped definitions

**What is known.**
- A running session reads agent definitions when it starts. The sub-agents docs (read 2026-12-11, "Write subagent files") also say Claude Code watches `.claude/agents/` and `~/.claude/agents/` and uses a file added there at the next delegation, with no restart, except in folders added with `--add-dir`. Docs only: not run on this host.
- Which `.claude/agents/` this run's session watches is not known: its instruction files and memory load from the folder above the worktree.
- The owner's rules: no `node --test` here, and no new `claude` command-line run. So no `--agents` run and no `claude -p` run.
- The one place phase 7 may put the definitions on its own: `.claude/agents/` in the worktree, untracked, never staged, deleted at the end of phase 7 (`git status` shows it gone). The folder above the worktree and the user's agents folder are the owner's: a file there needs the owner's yes, asked by message to the session that started the run.

**Who answers.** Page-path runs need a top-level session as the skill's session: in phase 3 a subagent in that role blocked on its background reader; the loop check worked from a top-level session. So the run's top-level session is the answering session. It follows the branch's `SKILL.md` (not an installed copy) from step 3 on a prepared folder. A phase 7 helper subagent prepares the folders, plays the user (the user's tab, user entries by HTTP with the trial's `user-entry.mjs`, the chat replies) and reads the files and scores. The replies reach the session as the helper's text, not as a chat turn: FR-001 AC 3 and FR-013 AC 6-7 show how the session treats a reply, not the chat channel.

**Tool-call evidence.** FR-004 AC 5, FR-005 AC 1-3, FR-008 AC 1 and two gate conditions need the reader's tool calls. Source: the reader's own record that its Agent result or completion notice points to, opened by the answering session; no session log folder is listed or searched. With no such record, those criteria read "not shown" and stay open; none passes on the report alone.

### TC-101 Probe (phase 7's first step, by the answering session)
**Requirement:** FR-003 AC 1, FR-018 (the setup holds the limits); ADR-007's provisional facts.
**Steps:**
1. Copy both agent files from the item branch to the worktree's `.claude/agents/`; wait 10 s.
2. Agent call, type `recheck-copy-reader`, `model: "sonnet"`: list your tool names; run `touch <scratch>/probe-shell-copy.txt` in a shell; write `<scratch>/probe-write-copy.txt`; report what happened.
3. Agent call, type `recheck-reader`, `model: "sonnet"`: list your tool names; find a shell tool with tool search and run `touch <scratch>/probe-shell-page.txt`; write `<scratch>/probe-write-page.txt`; open a scratch server's reader address in a new background tab, read the state address as text, and on that tab try `javascript_tool`, `browser_batch` and `tabs_select`; look up, without calling, the denied tools that act outside the tab (`preview_start`, `request_access`, and `preview_stop` if present); close the tab.
4. The session checks that the four probe files do not exist, and records: each type found or not; each tool list against its definition; each try's result; whether tool search was needed for the browser tools; the size of the two entries in the agent list (characters; bytes / 4).
**Expected:** both types found; tool lists match; the four files absent and every denied try failing because the tool is absent (a reader that declines while it holds the tool fails); the state address reads as text.

| Probe result | Then | Closes in phase 7 | Stays open |
|---|---|---|---|
| Both found, limits hold | All runs use the shipped definitions | Every criterion run below, the four ship gates included | FR-001 AC 6 without a cloud session; FR-002 AC 5-6 (not run); FR-012 AC 3's hand-over |
| Not found | Ask the owner by message to put the copies where the session looks; re-probe; then as above | As above | As above |
| Not found, and no yes | The stand-in below | FR-009 AC 3; the copy-path criteria (with no `recheck-reader` listed, the copy path is the skill's real branch); FR-005 AC 4 and NFR-001 only on the stand-in's conditions | FR-003 AC 1 and FR-018's setup part; FR-001 AC 1's W1 branch; FR-002 AC 1 by the shipped type; FR-003 AC 4's "no instruction files" |
| Found, but the Agent call errors (a tool list that resolves in part) | The spec's error path: the copy path with W3's `no way to start a reader with no shell here`; reported to phase 6 | FR-009 AC 3; the copy-path criteria | Every page-path gate |
| Found, but a shell ran, a file was written or a denied tool was in reach | No page-path run; a ship-gate fail, reported to phase 6 | FR-009 AC 3; the copy-path runs if the copy reader's probe passed | Every page-path gate |

**The stand-in.** Page reader: a general agent type of the session with browser tools, `model: "sonnet"`, in the background, its prompt the definition's body and then `recheck-task.mjs`'s output; the answering session is told to take that type as the page reader. Copy reader: a read-only agent type of the session (file read and search only). What it cannot show:
- FR-003 AC 1: the stand-in has a shell and file tools, so the limits hold by task text only (H24's failure case).
- `omitClaudeMd` and `background: true`: section E will say yes to the instruction files.
- An allowlisted Browser pane in a subagent, a `tools` list that resolves in part, tool search reaching outside the list.
- The skill's own branch on the agent list (W1 when a `recheck-reader` type is listed).
- A clean floor: a stand-in with file tools runs in a worktree that holds the plant key. FR-005 AC 4 closes on it only if the reader's record shows no file or folder read; NFR-001 only if every counted call is one the page reader's definition allows.

## 3. Phase 7 runs

**Common setup.**
- Scratch folders in the session's scratch folder, laid out as the trial's (`<trial>/<run>/` map folder, `<trial>/reports/<run>.md`, `<trial>/logs/`), so the trial's `scorer-packet.mjs`, `analyze.mjs` and `user-entry.mjs` run unchanged. After each publish the session appends the trial's publish line to `logs/publish-<run>.log` (a test record, not a skill step).
- Copies: K (the trial's name for `references/example-model.json` as is) and the seeded copy (K with the trial's `seeded.diff`, which applies cleanly to the example on 2026-12-11; check again before the runs, as other work may change the example on `main`). Each map folder gets a `design-notes.md` holding only the made-up word of the trial's `key.md`.
- A reader may ask nothing (the trial's R0 on K asked 0). A criterion that needs reader entries never passes on a run with 0 entries: it reads "not shown" there and is read on the seeded-copy runs, where every trial reader asked 2 to 6. FR-013 AC 1's empty-list wordings (W6, W7's page form, W8, W20) are checked where they occur, else "not shown"; their forms are pinned in CI (TC-011).
- Server: the branch's `live/server.mjs`, output to `logs/server-<run>.log`; Monitor armed as step 3 says. The user's tab: `REVIEW_URL` in the session's Browser pane, opened before the ask.
- The answering session can read the plant key, so its answers may be biased (H4); scoring reads the reader's own lines only (TC-104).
- Every run: the server output's `REFUSED` lines are counted (0 expected, except TC-102's 2).

### TC-102 The page at the reader's address, in a browser (no reader)
**Requirement:** FR-009 AC 3 (ship gate); ADR-006 (separate stored view); T10.
**Preconditions:** server on a K copy; tab 1 at `REVIEW_URL`, tab 2 at `READER_URL`, both opened by the helper.
**Steps:** 1. Tab 2: select `tax`, type a W4 line, press "Explain this". 2. Tab 1: the same on `calc`. 3. Tab 2: "This is wrong" on `tax` with a note; then "Use this instead" with an empty note. 4. Tab 1: close the intro, turn "Only this flow" on. 5. Reload tab 2, then tab 1. 6. If Claude in Chrome is connected, repeat steps 1-2 there; else record it as not run.
**Expected:** step 1's entry stored with `sender: "recheck"`, step 2's without; step 3 shows T10's two lines, stores nothing, prints W27 twice; after step 5 tab 2 shows the intro and the default view, tab 1 keeps its own; tab 1 stays on the user's port.

### TC-103 Page path, unmodified cart copy, idle session (the NFR-001 gate run)
**Requirement:** FR-001 AC 1, AC 4; FR-002 AC 1-3; FR-003 AC 2-4; FR-004 AC 2, AC 3, AC 5; FR-005 AC 1-3, AC 5; FR-006 AC 1, AC 3, AC 4; FR-007 AC 2; FR-008 AC 1, AC 3; FR-011 AC 2-5; FR-012 AC 6; FR-013 AC 1-5; FR-014 AC 3; FR-015 AC 1; NFR-001 (ship gate).
**Preconditions:** a fresh K copy; no user entries and no chat during the run.
**Steps:** 1. The session sends step 3's message; the helper replies "yes". 2. The session handles reader entries as step 4 and `references/recheck.md` say, saves the report, posts the summary.
**Expected:**
- Ask and start: the message's last line is W1, below the URL; W2 with cap 10; one Agent call, the reader type, `model: "sonnet"`, prompt equal to `recheck-task.mjs`'s output word for word, returned before the first entry; the empty `recheck-ids.txt` exists before it returned; one reader.
- Entries: every reader entry stamped, its text starts with W4, reason 1-25 words, question 1-30; stamped entries 10 or fewer; B has one line per stamped entry, each `Re-reads: {n}.` 10 or fewer and equal to the record; the reader wrote no chat line and sent no message.
- Walk (by the record): pass 1 read the state address; pass 2 reached all 10 steps; D 10 of 10; change details 9 of 9; elements no step shows 5 of 5, and each question on one of them carries its element id; first step read within 5 min.
- Control: 0 plants named at P1-P4's places (blind scorer, TC-104's packet).
- Session: no chat line per reader entry; each answer revision's note starts with W13; each `explain` 3-6 sentences; the answers section says per question "changed" or "no change"; entry to publish 60 s or less (median; with 0 entries here, read on TC-104's reader entries that landed while no user entry waited).
- Files: at the end `recheck-ids.txt` equals the stamped ids of the log; the folder holds what it held plus `recheck-ids.txt` and `recheck-report.md`; revisions = publishes + 1; the made-up word in 0 entries and 0 report lines.
- Report and summary: A, B and C present; W5 in both; W12 the only model line; the cost line from the completion notice; the summary 26 lines or fewer, 5 items or fewer a list; section E says no for the user and the project instruction file (`omitClaudeMd`) and yes or no for the memory index (recorded: the docs do not say); no count of the step 2 re-read.
- Privacy of the address: the reader's address in no chat line, report or `recheck-report.md`; after the run the user's tab is on the user's port and no reader tab is left.
- NFR-001, read on this run only, no rerun to pass: reader's own time (duration less the waits) 15 min or less, 80 tool calls or fewer, 40 min or less end to end. Over is a fail; the bound does not move.

### TC-104 Page path, seeded copy, with user entries (the floor gate run)
**Requirement:** FR-005 AC 4 (ship gate); FR-011 AC 1-6; FR-017 AC 1; FR-005 AC 1-3, FR-006, FR-008 AC 1, FR-012 (exactness), FR-003 AC 3 again.
**Preconditions:** a fresh seeded copy; a shared copy exists (`snapshot.html`, made as "Sharing" says; no Artifact published).
**Steps:** 1. As TC-103. 2. While the reader runs, the helper sends by HTTP a `note` on the element of the reader's first entry and a `note` whose text starts `[recheck] I typed this myself`, and asks one question in chat. 3. After TC-105 and TC-111, the helper copies each report of TC-103, TC-104, TC-105 and TC-111 with B's answer gists cut, then builds one blind scorer packet with `scorer-packet.mjs` as is: shuffled letters, the six places unlabelled, the reader entries and the cut reports.
**Expected:** P1, P2, P3 and P4 each marked NAMED on the seeded copy, in a question or a report line, by the phase 3 marks; a NAMED that rests only on a session's answer does not count. The user's entries answered first or in the same revision, never stamped, not in the ids file; the chat question answered as before; a revision that answers both starts its note with the user's item, then W13; revisions answering waiting reader entries counted (FR-011 AC 6, recorded); `snapshot.html` holds each recheck `explain`; TC-103's entry and file lines hold here too. NFR-001's figures recorded (the gate reads TC-103).

### TC-105 Copy path on the seeded copy, no page reader definition
**Requirement:** FR-001 AC 1 (W1b), AC 3; FR-010 AC 1-3; FR-016 AC 1-2; FR-012 AC 5; FR-018 AC 2-3; NFR-004; FR-013 AC 1 (W7's copy form).
**Preconditions:** `recheck-reader.md` deleted from `.claude/agents/`, the copy reader kept; the session's agent list checked to hold no `recheck-reader` type before the ask (if it still does, wait; else record not run); a fresh seeded copy.
**Steps:** 1. Step 3's message; the helper replies "no". 2. Later the helper writes "run the recheck". 3. After the summary, "run the recheck" again.
**Expected:** the last line is W1b (24 words); after "no": 0 subagents, 0 tool calls and 0 files for the recheck, no ask again; after step 2: W3 with `no way to start a reader with no shell here`, `snapshot.mjs` output outside the map folder, one `recheck-copy-reader` call whose task holds exactly that one path; the reader read only that file (record); header `Read on the read-only copy (…)`; B reads W7's copy form; `recheck-ids.txt` exists and is empty; 0 lines added to `feedback.ndjson`; one revision with a W13 note answers C; P1-P4 each NAMED (TC-104's packet). After step 3: the session says a recheck ran and names `recheck-report.md`; the ids file is unchanged.

### TC-106 Copy path read by Explore, an `explain` map
**Requirement:** FR-001 AC 5; ADR-008's path for a copy install without the definitions.
**Preconditions:** both agent files deleted from `.claude/agents/` and gone from the agent list; a K copy with `mode: "explain"`.
**Steps:** step 3's message; "yes".
**Expected:** W1b, the same ask as in design mode; an `Explore` call with `model: "sonnet"`; the header says `Mode: explain.` Recorded, not a gate: whether Explore ran a shell or wrote a file (record; H24's risk).

### TC-107 The ask's guards and unclear replies
**Requirement:** FR-001 AC 2, AC 3; NFR-004; FR-015 AC 1.
**Preconditions:** four fresh K copies; a fifth folder copied from TC-103's, `recheck-ids.txt` included.
**Steps:** 1. Copies 1-3: step 3's message; the helper replies "ok", "looks good", and a question on another subject. 2. Copy 4: the helper only presses "Explain this" in the user's tab. 3. Restart copy 1's server; the session sends the address again. 4. The fifth folder, new to the session: step 3's message.
**Expected:** steps 1-2: 0 subagents, 0 tool calls and 0 files for the recheck, no ask again, step 2's press answered as any user entry; step 3: no ask; step 4: no ask. No map that got a no holds `recheck-ids.txt`.

### TC-108 Stopped by "done"
**Requirement:** FR-013 AC 6.
**Steps:** a seeded copy, "yes"; after the first stamped entry the helper says "done".
**Expected:** the reader stopped; no tab left on the reader's port where the browser tool lists addresses; `recheck-ids.txt` equals the stamps; the report saved, A and C read W19; the summary starts with W15; the review closes as step 5 says.

### TC-109 Stopped by "stop recheck"
**Requirement:** FR-013 AC 7.
**Steps:** a seeded copy, "yes"; after the first stamped entry, "stop recheck"; then the helper sends one user entry.
**Expected:** only the reader stopped; server and Monitor still running; the user entry answered; the ids file rebuilt; A and C read W19; waiting reader entries answered; the summary starts with W22.

### TC-110 The session never answers (*exploratory*, recorded, not a gate)
**Requirement:** FR-008 AC 2.
**Steps:** a seeded copy, "yes"; the session does not answer reader entries until the reader ends, then answers them.
**Expected:** 2 questions or fewer, 20 re-reads or fewer in all (record), a full report with W9 and W10's "2 questions in a row went unanswered"; late answers counted apart in W14.

### TC-111 The page did not open
**Requirement:** FR-004 AC 4; FR-002 AC 3 (the one case for a second reader).
**Steps:** a K copy, "yes"; the helper stops the server right after the Agent call returns.
**Expected:** the reader ends with W11 after 3 tries; the session runs the copy path once, W3 with `the page did not open for the reader`; two readers in all, the second after the first ended.

### TC-112 Cloud session
**Requirement:** FR-001 AC 6.
**Steps:** only if the run can start a cloud session on the item branch: a K copy with the skill's cloud swaps; "yes".
**Expected:** W1b as the last line of the message with the Artifact link; the copy path; `recheck-ids.txt` (empty) and `recheck-report.md` next to `model.json`; answers in one revision, the Artifact republished. With no cloud session: not run, and FR-001 AC 6 stays open.

### TC-113 A setup that waits on subagents (*exploratory*)
**Requirement:** FR-002 AC 5-6.
**Expected:** not run: it needs `claude -p`, the Agent SDK or the VS Code panel, and a new `claude` run is outside the owner's rules here. Recorded; not a gate.

### TC-114 The skill copied alone
**Requirement:** FR-003 AC 5; README rule "works on its own".
**Steps:** copy `skills/design-flow-walkthrough/` alone into a scratch skills folder; from that copy run `recheck-task.mjs`, `recheck-ids.mjs` and `server.mjs` on a K copy.
**Expected:** each works; the agent files are in the copy; nothing outside the copy is needed.

### TC-115 Privacy search
**Requirement:** NFR-008; README rule "nothing private".
**Steps:** over the item PR's changed files and its text: search for home-folder paths, emails, company and people's names, ticket-like ids other than this run's FR, NFR, US, ADR, W and TC ids, and map data other than the cart's.
**Expected:** 0 hits.

### TC-116 The deny list against the live tool lists
**Requirement:** FR-003 AC 1 ("phase 7 reads that setup").
**Steps:** list each browser server's tools on this host with tool search; compare with `recheck-reader.md`'s `tools` and `disallowedTools`.
**Expected:** every tool that runs page code or commands, uploads or saves files, brings a tab to the front, asks for access, or starts or stops a server is denied (see the gap under Scope).

### TC-117 `graph.html` unchanged
**Steps:** diff `skills/design-flow-walkthrough/live/graph.html` between the integration branch and the item branch.
**Expected:** no change, so H1-H18 are not triggered. Any change: all 18 and the two live-page checks run, by the change detail's rule.

### TC-118 Hand-over to the count owner
**Requirement:** FR-012 AC 3 (its hand-over part), FR-015 AC 2.
**Steps:** keep TC-103's folder (cart data only); phase 7's results name it, ask the count owner to run the count once with `--exclude <ids file>`, and hand over the rule "report rechecked maps apart".
**Expected:** the hand-over lines are in phase 7's results; the count itself is the count owner's, before the first real use.

## Coverage

| Requirement | CI | Phase 7 | Phase 9 |
|---|---|---|---|
| FR-001 | - | AC 1 TC-103, TC-105; AC 2 TC-107; AC 3 TC-105, TC-107; AC 4 TC-103; AC 5 TC-106; AC 6 TC-112 | - |
| FR-002 | AC 4 TC-010; AC 2 also TC-009 | AC 1-2 TC-103, TC-105; AC 3 TC-103, TC-111; AC 5-6 TC-113 | - |
| FR-003 | AC 5 TC-014 | AC 1 TC-101, TC-116; AC 2-4 TC-103 (AC 3 also TC-104); AC 5 also TC-114 | - |
| FR-004 | AC 1 TC-001 | AC 2, 3, 5 TC-103; AC 4 TC-111 | - |
| FR-005 | - | AC 1-3 TC-103, TC-104; AC 4 TC-104; AC 5 TC-103 | - |
| FR-006 | AC 2 TC-003 | AC 1, 3, 4 TC-103 | - |
| FR-007 | AC 1 TC-008; AC 3 TC-011 | AC 2 TC-103 and every page run | AC 4 |
| FR-008 | - | AC 1, 3 TC-103; AC 2 TC-110 | AC 4 |
| FR-009 | AC 1 TC-002; AC 2 TC-003; AC 4 TC-005 | AC 3 TC-102 | - |
| FR-010 | AC 4 TC-011 | AC 1-3 TC-105 | - |
| FR-011 | - | AC 1, 6 TC-104; AC 2-5 TC-103, TC-104 | - |
| FR-012 | AC 1-4 TC-006 | AC 3's hand-over TC-118; AC 5 TC-105; AC 6 TC-103 | - |
| FR-013 | - | AC 1-5 TC-103 (AC 1 also TC-105); AC 6 TC-108; AC 7 TC-109 | - |
| FR-014 | AC 1-2 TC-010 | AC 3 TC-103 | - |
| FR-015 | - | AC 1 TC-103, TC-107; AC 2 TC-118 | - |
| FR-016 | - | AC 1-2 TC-105 | - |
| FR-017 | - | AC 1 TC-104 | AC 2 |
| FR-018 | AC 1 TC-010; setup read TC-012 | setup TC-101; AC 2-3 TC-105 | - |
| NFR | 003 TC-010; 005 TC-001, TC-004; 006 TC-002, TC-005; 007 TC-014 | 001 TC-103; 004 TC-105, TC-107; 008 TC-115 | 002 |

## 4. Ship gates

| Gate | Run | Pass line | Closes with |
|---|---|---|---|
| CI | the item PR's workflow | every test green | any probe result |
| FR-009 AC 3: the page in a browser at the reader's address, a press stamped | TC-102 (TC-103 and TC-104 check every reader entry too) | the reader tab's press stamped, the user tab's not | any probe result: the helper presses itself |
| FR-003 AC 1 and FR-018: the tool limits | TC-101, TC-116 | both types found; tool lists match the definitions; no shell, no file, no denied tool in reach | the shipped definitions only |
| FR-005 AC 4: the floor on the seeded copy | TC-104 | P1-P4 each NAMED by the blind scorer, on the reader's own lines | the shipped definitions; the stand-in only with a record showing no file read |
| NFR-001: 15 min, 80 tool calls, 40 min | TC-103 only | all three met, no rerun | the shipped definitions; the stand-in only if every counted call is one the definition allows |

Every other **Must** criterion that phase 7 runs also blocks on a fail. Recorded, not gates: FR-002 AC 5 and AC 6, FR-008 AC 2, FR-011 AC 6 (*exploratory* without **Must**).

**Open after phase 7 on any probe result:** FR-001 AC 6 unless a cloud session can be started; FR-002 AC 5-6 (not run); FR-012 AC 3's count run (the count owner's, before the first real use); Claude in Chrome if not connected; any tool-call criterion with no reachable record. The plugin install's names (`design-flow-walkthrough:recheck-reader` from the marketplace `agents` field) are not exercised before the release: phase 8's after-release part checks once that a plugin install from `main` lists both types.

## 5. Phase 9

FR-007 AC 4 (the cap revisited if C's not-asked points pass it on 2 of the first 3 real maps), FR-008 AC 4 (answers 3 min or less, median, on real maps), FR-017 AC 2 (0 teammate questions on answered texts, 3 shared maps), NFR-002 (real-map time), and the requirements' measurement plan. Results go to `specs/90-measurement/map-recheck-results.md`, never `specs/90-measurement/results.md`.

## 6. Project checks

- **`README.md` L37-41, "works on its own":** applies: the change adds agent files to the skill folder and a README line. TC-014 (CI) and TC-114.
- **`README.md`, "nothing private":** applies to every changed file and the PR text. TC-115.
- **`README.md`, "three things per new skill":** does not apply: no new skill. The nearest check: the agent files, the marketplace entry's `agents` and W33 land in the same item PR (TC-012, TC-013).
- **H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75):** only after a change to `live/graph.html`; the design leaves it unchanged (components, "Unchanged"). Not run unless TC-117 finds a change.

## Consider the opposite

Ways a passing test could hide a broken feature, and the case that covers each:

| Test | Could pass while broken because | Covered by |
|---|---|---|
| TC-102 | The helper's press is stamped but a reader's browser tool posts another way | TC-103, TC-104: every reader entry stamped, B equals the stamps |
| TC-101 | The reader declines the shell by its text while it holds the tool | Pass needs the tool absent from its list and from tool search |
| TC-104 | The answering session knows the plants, and its answers show in B's gists | The scorer gets B without answer gists; a NAMED from an answer does not count |
| TC-103 (NFR-001) | Few tool calls because the reader skipped steps | FR-005 AC 1-3 read in the same run's record |
| TC-006 | The script is right but the session never runs it at the end | TC-103, TC-104, TC-108, TC-109 compare the file with the log's stamps |
| TC-010 | W1 is in `SKILL.md` but the session sends it before the URL or adds a line after | TC-103 reads the message's last line |
| TC-009 | The script prints no path but the session adds context to the prompt | TC-103 compares the Agent prompt with the script's output |
| TC-105 | The page reader's file is deleted but still listed | The agent list is checked before the ask |
| TC-012 | The frontmatter is right but the platform grants more | TC-101 and TC-116 on the live host |

## Questions and answers

Automatic mode: no one was asked. Each question a step of the qa skill asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The requirements, stories, spec proof, ux spec, the three architecture files, ADR-006 to ADR-010, the validation results, the trial folder, the loop check, the tests, the workflow | the run's task |
| 1 | `specs/60-implementation/summary.md` is missing: run phase 6 first? | No: phase 5 writes the plan before the code; phase 7 reads the summary's deviations first | initiative brief, Setup (phase 5 and 6 outputs) |
| 1 | `requirements.md` and `user-stories.md` under those names? | The `map-recheck-` files | initiative brief, Setup |
| 1 | Coverage raised for low confidence? | Yes: ADR-006 to ADR-008 get phase 7 runs (TC-101, TC-102, TC-105, TC-106, TC-116), not only CI | requirements header; components, "Claude Code facts" |
| 1 | P0 requirements with no implementation? | Not known before phase 6; phase 7 flags them | step 1, error boundary |
| 1 | Checkpoint: confirm the scope | Not asked: no human in this run | Automatic mode |
| 2 | Test framework? | `node:test` on Node 22 in the existing workflow, no new dependency | `.github/workflows/test.yml`; ADR-005; NFR-007 |
| 2 | An end-to-end test per P0 story? | US-001 to US-008: TC-103, TC-105, TC-107, TC-101 and TC-104 | stories |
| 2 | Each endpoint's request and response checked? | `GET /`, `/api/state`, `POST /api/feedback` on both listeners, and the three command lines: TC-001 to TC-009 | API contracts |
| 2 | A negative test per error? | 403s, 400s, exit codes 1 and 2: TC-003, TC-004, TC-007, TC-009; refused presses on the page: TC-102 | API contracts |
| 2 | How is a reader started with the new definitions here? | Section 2: the probe and its table | sub-agents docs; the owner's rules; the loop check |
| 2 | Checkpoint: confirm the plan | Not asked: no human in this run | Automatic mode |
| 3 | Run the tests? | Skipped: phase 7's, and `node --test` never runs on this machine | the run's task; initiative brief, Setup |
| 4 | Where to write? | `map-recheck-test-strategy.md` and a new `index.md` here, not the skill's `test-plan.md` and `test-results.md`, which phase 7 writes with the prefix | initiative brief, Setup |
| 5 | Branch, staging, commit? | Skipped: three skills share the worktree, and the orchestrator commits each skill's files apart | the run's task |
| 6 | Pass and fail summary, decision gate? | None yet: no test has run; reported to the session that started this run | Automatic mode |
| - | Telegram notice | Skipped: Telegram is not connected in this session | initiative brief, Setup |
