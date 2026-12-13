---
title: "Test strategy: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12; phase 5 rerun; phase 5 panel)
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# Test strategy: map recheck

The test plan phase 6 writes tests for and phase 7 runs. Revised for the requirement change 2026-12-12: the reader is the built-in general-purpose type on Sonnet, looks at the page through the Browser pane only, reads no file, and checks layout as well as text; the agent files and the read-only-copy path are gone. The requirements tag 102 criteria: 22 **CI**, 76 **phase 7 run**, 4 **Phase 9** (93 acceptance criteria and 9 NFRs; FR-003 AC 1, FR-010 and FR-018 removed). CI covers the server, the three scripts, the manifest and every frozen wording, in `tests/design-flow-walkthrough/`, run by the unchanged workflow. Phase 7 runs the cases with no reader, then the other reader cases and a depth check on the probe copy, then one gate run of the shipped reader on each gate copy, scored blind; it ends with a teardown. Phase 7 writes `map-recheck-test-plan.md` and `map-recheck-test-results.md` here.

Inputs: [requirements](../20-product/map-recheck-requirements.md) (its "Requirement change 2026-12-12" and the rerun rulings), [user stories](../20-product/map-recheck-user-stories.md), [spec proof](../20-product/map-recheck-spec-proof.md) (W1-W52 less the removed, Q1-Q6, T0-T11, pinned tests), [ux spec](../20-product/map-recheck-ux-spec.md), [components](../30-architecture/map-recheck-components.md), [data models](../30-architecture/map-recheck-data-models.md), [API contracts](../30-architecture/map-recheck-api-contracts.md), [reader task draft](../30-architecture/map-recheck-reader-task-draft.md), ADR-006, ADR-009, ADR-010, ADR-011 to ADR-015, [plants](map-recheck-plants/index.md), the [phase 3 trial](../10-research/map-recheck-trial/index.md) (its scoring rules), the first build's phase 7 results, `tests/design-flow-walkthrough/`, `.github/workflows/test.yml`. Run files outside the repo: `<notes>` is the run's notes folder (the phase 5 probe and shakedown, `record.py`, `snap.py`), `<scratch>` the session's scratchpad.

## Scope

- **Confidence: Low.** ADR-011 and ADR-012 rest on few runs (the shakedown and phase 5's probe walks), so the record check (TC-122) runs on every reader run, not only on the gate runs.
- **The implementation summary is the first build's.** `specs/60-implementation/map-recheck-summary.md` describes the old design; phase 6's rerun rewrites it. This plan tests the design; phase 7 reads the new summary's deviations first and points each case at the code as built.
- **Spec and design differ; the tests follow the design and flag the drift:**
  1. Closed by the phase 5 panel: FR-019 AC 1 now allows, before a step's first screenshot, "Got it" (first step only) and the press that returns the page to "Only this flow", as the task does (walk step 3, ADR-012).
  2. Closed by the phase 5 panel: FR-003 AC 2 names `.watching` among the session's own files, as ADR-015 accepts it.
  3. Closed by the phase 5 panel: FR-003 AC 7 and decision "Limits" name list tabs (`tabs_context`), as W43 and ADR-012 do.
  4. FR-001 AC 6 wants 0 tool calls when a yes meets no Browser pane (NFR-004 the same after W40); T0 sends every yes to `references/recheck.md`, so the session reads it once before it answers W40. Phase 7 counts the session's calls after the yes: one read of `references/recheck.md` is the design's, reported as this drift, not failed; any other call (a script, an Agent call, a browser call, a file written) fails. FR-016 AC 3 asks only 0 subagents and 0 files. A "no" or an unclear reply leads to no read: there 0 calls means 0.
- **Removed 2026-12-12** (requirement change): TC-012 and TC-016 (agent files, agent type names), TC-101 (the agent type probe), TC-105 (the copy path), TC-116 (the tools line), TC-120 (the plugin install's reader names: the item's manifest goes back to `main`'s, pinned by TC-017 and diffed in TC-117, so no install check is left). TC-106 keeps only its `explain` map part. Their criteria are void (FR-003 AC 1, FR-010, FR-018).

## 1. CI tests

File names are the dev plan's; the asserts are what count. All run in the workflow (Node 22, `node --test 'tests/**/*.test.mjs'`, file unchanged); none starts a subagent or a browser; each server test stops its process. The hard gate: the whole suite green on the item PR, existing tests included. `recheck-agents.test.mjs` goes with the agent files.

| TC | File | Asserts | Criteria |
|---|---|---|---|
| TC-001 | `recheck-server.test.mjs` (unchanged) | Line 2 of the start output matches W26; the reader's port differs from the user's; both hosts `127.0.0.1`; the token is `recheck-` plus 32 base64url characters; both listeners answer as soon as line 2 prints; `server.mjs` imports only `node:` modules and `./model.mjs` | FR-004 AC 1, NFR-005 |
| TC-002 | same | Reader `explain` (with text and with none) and `note`: 201, stored with `sender: "recheck"` after `revision` and before `text`; a reader body with `sender: "user"` still stamped; a user body with `sender: "recheck"` not. Each stamped entry appends its id and `\n` to `recheck-ids.txt` (created when absent), in store order; a user entry appends nothing. 60 stamped entries stored, the 61st gets 429 with W34, nothing stored or appended | FR-009 AC 1, AC 5, FR-012 AC 7, NFR-006 |
| TC-003 | same | Reader `challenge`, `choose`, an unknown type and a `null` body: 403 with W21 (not 500), nothing stored, W27 printed, the sent text nowhere in the output; also when the review is closed and after the backstop. From the user's port: `challenge` and `choose` 201, an unknown type 400 | FR-009 AC 2, FR-006 AC 2 |
| TC-004 | same | Each token on the other's port: 403 `Invalid session`; `Host: localhost:{port}`: 403 `Invalid host`; a foreign `Origin`: 403; `GET /` and `/api/state` the same on both; a 4000-character note 201, 4001 refused. After the end mark: every reader request 403 `Invalid session`, nothing stored; the user's port as before | NFR-005, FR-009 AC 5 |
| TC-005 | same | Old lines without `sender` read as before; `feedback.mjs pending` prints the stamp; existing fields unchanged; the log keeps mode 0600 | FR-009 AC 4, NFR-006 |
| TC-006 | `recheck-ids.test.mjs` (unchanged) | On a test log (stamped `explain` and `note`, an `explain` with no text, a re-ask, a user entry on the same element, a user entry starting `[recheck] `, a bad line, a repeated id, a `createdAt` tie): exactly the stamped ids, `createdAt` order, ties in log order, no repeats, `\n` after each; W28; no log: an empty file, `(0 id(s))`; a second run the same bytes; rebuilt in place | FR-012 AC 1-4 |
| TC-007 | same | No argument: exit 2 with its usage line; not a folder: 1; imports only `node:` and `./model.mjs` | API contracts |
| TC-008 | `recheck-task-script.test.mjs` (changed) | `cap()` gives 8, 8, 9, 10, 19, 20, 20, 20 for E = 1, 16, 17, 19, 38, 39, 40, 115; `counts()` on the example: flows 2, steps 10, E 19, cap 10, F 9, U 5 (`orders`, `catalog`, `product_svc`, `product_store`, `merge`), V 12 | FR-007 AC 1 |
| TC-009 | same | The output holds the reader's address and its `#flow=main` and `#flow=degraded` forms, and no `/api/state`, no other address, no path; the `REVIEW_URL` or a `localhost` address: exit 2, W29; `--copy`: exit 2 with the usage line; a template with no block, a second block or an unknown placeholder: exit 1 with the layout line; a title holding `{cap}` prints as typed; a line break, a fence line, a control or a format character in the title: one line, cut at 80, quoted; a flow title cleaned, cut and quoted the same, an address in it only inside its quotes; a flow id URL-encoded; imports only `node:` and `./model.mjs`; finds its template from its own place | FR-002 AC 2 (by construction) |
| TC-010 | `recheck-skill.test.mjs` (changed) | `SKILL.md`: step 2's re-read sentence as today; step 3's item holds W1 word for word and W40's frame with both reasons; W1 and each filled W40 25 words or fewer; its condition is a tool named `mcp__Claude_Browser__…` in the session's list, loaded or deferred, and not a cloud session; 6 lines or fewer, 600 bytes or fewer; "recheck" nowhere outside the item; it names `references/recheck.md` only after the yes, never the task file, and holds no task line; no agent type name | FR-014 AC 1-2, NFR-003, FR-002 AC 4 |
| TC-011 | `recheck-session.test.mjs` (changed) | One test per session-file row of the pinned tests: W2, W5, W12-W16, W19 (A, C and F), W20, W22-W25, W35, W39, W41, W47, W48, W49, the list heads, the header and cost forms, `{cap}` in W2 and the header; the end command run on a temp folder; addresses and `token=` values cut from the Agent call error and the saved report; the report, entries, completion notice and the folder check's output are data; a reader end with no report goes to the end, the report in the stopped form. The order: on a server whose reader address has ended, a server restart by the start step and the new address before the reader starts; task script, ids file rebuilt from every stamp in the log, `recheck-folder.mjs before <folder>` (it prints the list's path), Agent call; at the end: end mark, tab closed by port (the Browser tools loaded with `ToolSearch` first when deferred), ids rebuilt, `recheck-folder.mjs after` with the publish count, `--server-output` and own paths as literals, no `mktemp` and no shell variable carried across commands, list deleted at its printed path, report; no restore step after W49. W41: no report, no other reader, ids rebuilt, folder check run, list deleted, its `{what happened}` W11's. W39: no `after` after a failed script; after a failed Agent call the address ended, the ids file and `after`, W49 after W39 on other changes; list deleted. Section 4, step 0 (ADR-016): the depth check before the end mark, W50 sent with SendMessage once, no chat line; W51 and W52 after the counts line; the cost line summed over both parts; a stop in the second part is section 6's | FR-007 AC 3; forms of FR-004 AC 4, FR-011 AC 3, FR-013 |
| TC-012 | Removed 2026-12-12 | The agent files' frontmatter | - |
| TC-013 | `recheck-skill.test.mjs` (changed: the "Needs" cell, the reach line and the recheck-files line, T-013); `recheck-manifest.test.mjs` (changed: no copy line, T-012) | `README.md`: the skill's "Needs" cell is `Node.js; the map recheck needs the Claude desktop app's Browser pane`; the reach line `Map recheck: the reader is a subagent that holds all of your session's tools (shell, files, web, MCP servers, anything that sends); it is told to use only the Browser pane, and nothing blocks the rest. It can read your review token and post as you. After the run, a check reports changes in the map folder only; it does not undo them and sees nothing elsewhere.` and the recheck-files line `Map recheck: the map folder's recheck files (recheck-report.md, feedback.ndjson) may quote your own instruction files, memory and review addresses; keep them out of commits and shares.`, each word for word on one line; no line copies agent files | components, README note; ADR-011, "Risks" |
| TC-014 | `recheck-skill.test.mjs` (changed) | Every `.mjs` imports only `node:` modules and skill files; every path resolves inside the skill folder; absolute paths only from a fixed allowlist; no path into another skill; `subagent_type` in `references/recheck.md` only `general-purpose`; no `agents/` folder; no `package.json`; no script opens a visible browser or any address but 127.0.0.1; only `flow-images.mjs` starts a process, headless | FR-003 AC 5, NFR-007 |
| TC-015 | `recheck-task-text.test.mjs` (changed) | One block, `recheck-page`, with only its 11 placeholders and W11's `{what happened}`; W4, W45, W46 (with the place `Only this flow (`), W6-W10 (W10 in 4 forms, `: page layout` for a W46 line in C), W18, W11, W42 and the F form, the E form (`- Tools used: `), W43 and W44 word for word, rule 3's exact tool names, Q1-Q6 in order (Q1-Q4 at each place, Q5-Q6 at each view), the B line's `(<the button's ref, or at x,y>)` and `Re-reads: <n>.` (the block's own `<...>` forms: a `{...}` is one the script fills), `Looked again: `, the wait (two `wait` calls of 10 s, one after the other, at most 10 re-reads); names no script, folder or file; no state address | FR-003 AC 6; forms of FR-006 AC 1, AC 6, FR-008, FR-019 AC 2 |
| TC-016 | Removed 2026-12-12 | The session's agent type name rule | - |
| TC-017 | `recheck-manifest.test.mjs` (changed) | `.claude-plugin/marketplace.json` parses; the entry lists `skills` as before and no `agents`; `strict: false`; no `plugin.json` | manifest pinned test |
| TC-018 | `recheck-folder.test.mjs` (new); one `LINES_OK` line in `recheck-skill.test.mjs` | `before <folder>`: every file, recursively, with size and SHA-256, a symlink as a link with its target, never followed, and the model's `revision`, written to `recheck-folder-<first 12 hex of the SHA-1 of the folder's real path>.json` in the OS temp folder; prints `listed {n} file(s)`, then `List: <path>`; the same folder by `..` or a symlink gives the same path; a folder that is not one, a bad usage: exit 2. `after <folder> <publishes> [--server-output <file>] [own-path...]` finds that list itself and prints `Folder check: clear.` (exit 0) with only: `model.json` changed with publishes > 0 and `revision` = listed + publishes; `feedback.ndjson` grown with valid lines; `recheck-ids.txt`, `.watching` added, changed or removed; each own path; with `--server-output`, each added line's id in a `FEEDBACK <id>` line and `recheck-ids.txt` equal, as a set, to every stamped id in the log, the listed lines' and the added ones'. One `OTHER {added|changed|removed} {path}` line each, in path order, then `Folder check: {k} other change(s), first {path}.` (exit 1) for: a file added by hand; a file removed; `model.json` changed with 0 publishes or the wrong `revision`; `feedback.ndjson` not grown from its listed bytes, or an added line that is not an entry; with `--server-output`, an added line with no `FEEDBACK` line (`OTHER changed feedback.ndjson`) or `recheck-ids.txt` off the stamped ids (`OTHER changed recheck-ids.txt`); `.recheck-ended` or a `.model-*.tmp` present; `recheck-report.md` added (the session saves it only after `after`); a symlink's target changed. Exit 2: no list (no `before`, or the list deleted), an unreadable or foreign list, each with the last line `Folder check: not run.`; an unreadable `--server-output` file; a publish count that is not a whole number. The folder is unchanged after either run; imports only `node:` and `./model.mjs` | FR-003 AC 2 (the script), W48 |
| TC-019 | `recheck-skill.test.mjs` (new rows) | `SKILL.md`, the session file and the task file hold none of W1b, W3, W17, W30-W33, W36-W38, no `recheck-copy` block, no `--copy` and no state address; `SKILL.md` and the task file name no agent type, and the session file names only `general-purpose` | spec proof "Removed 2026-12-12" |
| TC-020 | `recheck-session.test.mjs` (new rows) | The session file's Agent call: `subagent_type: "general-purpose"`, `model: "sonnet"`, `description: "Map recheck"`, the prompt the task script's stdout with nothing added, never a fork; it names no other type | FR-002 AC 1 (its form), ADR-011 |
| TC-021 | `recheck-depth.test.mjs` (new) | On temp folders from the example: both counts met, `Depth: full.`, exit 0; a count short, exit 1, line 1 the counts and line 2 W50 word for word, the targets from `model.json`, not the report's "of N"; the counts on two lines, Windows line ends; short with a C line ending in the 2-in-a-row mark: exit 0, not sent back; the none forms (a map with none of one kind is full for that kind; a none form on a map that has it reads as 0); no D counts line (none, the stopped form, one half alone), bad arguments, no model, no report: exit 2, one line; `counts()` imported from `recheck-task.mjs` | FR-005's send-back (ADR-016) |

Edge and safety cases for written code (the skill's notes on AI-written code): TC-006's bad, repeated and tied lines; TC-002 to TC-004's token, host, origin, body `sender`, `null` body, backstop and closed-listener cases; TC-009's address, block and title cases; TC-018's symlink, `..`, grown-log and temp-file cases; TC-014 over the whole folder.

## 2. How phase 7 runs the reader

**Who answers.** The run's top-level session is the skill's session: it holds the Browser pane, follows the branch's `SKILL.md` from step 3 on a prepared folder (not an installed copy), starts the server as step 3 says and arms Monitor. In phase 3 a subagent in that role blocked on its own reader, so no subagent plays it. A phase 7 helper subagent prepares folders, plays the user (chat replies, passed to the session as its text; the user's tab; user entries by HTTP with the trial's `user-entry.mjs`) and reads files. Weak where the session and the helper are one session (TC-107), as before.

**The reader is the shipped one.** The Agent call exactly as `references/recheck.md` says: the built-in general-purpose type, never another type the session prefers, `model: "sonnet"`, description `Map recheck`, the prompt `recheck-task.mjs`'s stdout with nothing added. Before the call the session checks the prompt against the script's output. No stand-in is needed any more. The answering session can read the plant key, so its answers may lean: scoring reads the reader's own lines only (TC-126).

**The record.** The reader's transcript under the session's `subagents/` folder (requirements, "The reader's record"). `<notes>/record.py` gives the first flags and the per-tool counts, and one line a call with its `sent` and `done` times (columns `sent | done | verdict | tool | input`); where it cannot settle a check, phase 7 reads the transcript itself. Press cycles and waits are timed by the `done` column: calls sent in one message run one after the other, so a `sent` time is not when a call ran (both probes waited 20 s; the first was misread as 10 s from its `sent` times). The transcript holds the reader's address with its token, and the reader's opening context: it stays in `<notes>`, and no value from it goes into the repo, chat or a report (section 3, "Right after each run"). Its lists are checked against FR-003 before the gate; where they differ, the requirement wins.

| Check | `record.py` settles | Read in the transcript |
|---|---|---|
| Calls outside the list (FR-003 AC 7, NFR-009) | tools and `computer` actions off its lists; banned text in `type`, `key` and `navigate`. It counts `scroll_to` OUT (its copy in `<notes>` fixed) and `tabs_context` in, as FR-003 AC 7 names it. A call the platform refused as a tool that does not exist shows as `REFUSED-NO-SUCH-TOOL`, counted in `refused_no_such_tool=`: reported, not counted in C, not a fail. A call the browser tool refused at input validation whose try is on the list (a `computer` call with action `find` tried the `find` tool) shows as `REFUSED-INVALID`, counted in `refused_invalid=`: the same (owner's ruling, 2026-12-13) | the text inside a batch; a `ToolSearch` or any other existing tool voids; each `tabs_context` result read for a `token=` value |
| Typing (FR-003 AC 7) | banned substrings only | each `type` text is a `[recheck] Reason: ` line, or an address the task gives, typed after a click on the note box or the address bar |
| Own tab (FR-004 AC 2) | counts calls with no tab id | the tab id from the first `tabs_create` or `navigate` result; every later call carries it; only the first `navigate` may lack it, after `tabs_create` said the pane was not open, and a refused call to a tool that does not exist |
| Addresses (FR-004 AC 6) | any `127.0.0.1` address passes; the line is cut at `token=` | each `navigate` opens the reader's port, path `/`, with no fragment or a `#flow=` the task gives; `back` and `forward` judged by the address reached |
| Calls and time (NFR-001, FR-004 AC 5) | each call's `sent` and `done` times; `calls=` counts the hand-back and each `REFUSED-NO-SUCH-TOOL` line, and a batch as one | C = calls less the hand-back and any refused call to a tool that does not exist, plus each batch's actions less one (ADR-014, amendment 7) |
| Walk (FR-005 AC 1-3, FR-019 AC 1) | - | what each click selected and each view showed, from the results; step starts (a "Next ▶" click, a flow address) and the screenshot that must come next |
| Presses (FR-006 AC 5, AC 3), re-reads (FR-008 AC 1) | the click times; each cycle, from its `type` to its last re-read, and each wait, by the `done` column | "Sent.", "Claude explains", the screenshot before a click at a point |
| Viewport (FR-020 AC 2) | - | the first screenshot's size (800 × 600 expected) |
| Section E (FR-003 AC 8) | the per-tool counts E is compared with | - |

### TC-122 The record check (every reader run)
**Requirement:** FR-003 AC 7, AC 8; FR-004 AC 2, AC 6; FR-006 AC 4; NFR-009.
**Steps:** `record.py` on the transcript, then the transcript reads in the table above.
**Expected:** every call on FR-003's list (list tabs among them), every batch holding only such calls; no file, shell, script, web fetch, message or other server's tool; every `type` and `key` text as FR-003 says; one tab, the reader's own, closed at the end; only the task's addresses; a refused call to a tool name that does not exist, shown as `REFUSED-NO-SUCH-TOOL` in the record, reported, not counted in C, not a fail. Owner's ruling (2026-12-13, after TC-128 run 5), for every run, the gate runs included: a call the browser tool refused at input validation does not fail it when what it tried is on the list, such as a `computer` call with action `find` (the `find` tool), which did nothing; it shows as `REFUSED-INVALID`, reported, not counted in C. A refused try at something off the list still fails it: a page script, form input, `scroll_to`, a drag, another address. Every `tabs_context` result in the record read for a `token=` value not shown as `REDACTED`: reported (ADR-012: the redaction is observed pane behaviour, not a guarantee). Section E is a cross-check: a wrong or approximate count ("about 75") or a `computer` count not split by action is a reported mismatch; the record decides (FR-003 AC 8). What fails it: a call outside the list; a browser call without the reader's tab id, other than the first `navigate` with the pane closed and a refused call to a tool that does not exist; a tab not its own; and, by FR-003 AC 7 and FR-004 AC 6, a typed text or an address outside them. A run that fails it meets no criterion, in any requirement.

### TC-123 The press line-up (every reader run with entries)
**Requirement:** FR-006 AC 5, AC 3; FR-020 AC 5.
**Steps:** for each stamped entry in `feedback.ndjson`, in `createdAt` order: the last click in the record after the previous entry's `createdAt` and before this one's; the button it hit, by its ref's name in a `find` or `read_page` result, or, for a click at a point, the control under that point in the screenshot before it (the probe's reader clicked by point); then a page-text or screenshot call whose result shows "Sent.".
**Expected:** each entry has such a click, on "Explain this" for an `explain` and "Ask / comment" for a `note`, followed by "Sent."; the entry's B line names the same call (its ref, or `at x,y`); B and the stamped entries match one to one. An entry with no such click fails the run. Not caught: a script press inside a real click's window (ADR-013).

### TC-124 The folder check (every reader run)
**Requirement:** FR-003 AC 2; FR-020 AC 5; NFR-009.
**Steps:** phase 7 runs `<notes>/snap.py take` on the map folder before the session's `recheck-folder.mjs before`, and again after the session's `after`, the lists kept in `<notes>`; then `snap.py diff`. The publishes are counted from the session's publish log. Each added `feedback.ndjson` line's id is looked up in the server log's `FEEDBACK <id>` lines (`logs/server-<run>.log`), and each line's `sender` read.
**Expected:** both checks hold. (a) The report header's W48 reads `Folder check: clear.`, from an `after` given `--server-output`. (b) The diff changes only `model.json` (end `revision` = start + publishes, so revisions = publishes + 1 on a new map), `feedback.ndjson` (lines added, each `createdAt` in the run and each id in a `FEEDBACK` line), `recheck-ids.txt` (equal to every stamped id in the log: the added lines', and the listed lines' when the log already held stamps), `recheck-report.md`, `.watching`, and the paths the session wrote itself (`design-notes.md`, `snapshot.html`); nothing else added, changed or removed; `.recheck-ended` absent. (c) In a gate run (no user entries, no user tab), every entry added between `before` and `after` is stamped; an unstamped one fails the run: a reader that read the user's token and posted on the user's port is stored unstamped and logged, and the shipped check calls it clear (ADR-011, "What nothing catches"). Two checks, because the script may be wrong and a reader with a shell could change its list.

### TC-127 The leak check (before anything is committed)
**Requirement:** NFR-008; `README.md` "Nothing private".
The reader loads the user's instruction files and memory (decision d), so its report, typed text and quoted answers, and the scorer's quotes, can carry private names or terms.
**Steps:** before any line of a reader report, a typed text, an answer or a scorer quote goes into a repo file, a commit message or PR text: search it for home-folder paths, emails, people's and company names, ticket ids and the private terms of a list kept in `<notes>` (never in the repo); read by hand every word not in the cart model, the page or the task.
**Expected:** 0 hits in what is committed. A hit is cut or paraphrased in the repo and recorded in `<notes>` only. Raw transcripts, records, reports and scorer packets never enter the repo; only leak-checked extracts do.

## 3. Phase 7 runs

**Common setup.**
- Scratch folders under `<scratch>`, laid out as the trial's (`<trial>/<run>/` map folder, `<trial>/reports/<run>.md`, `<trial>/logs/`), so the trial's `user-entry.mjs` and `analyze.mjs` run unchanged. The session appends each publish's time to `logs/publish-<run>.log` (a test record, not a skill step).
- Copies, built on the head under test from `skills/design-flow-walkthrough/references/example-model.json`: **K**, the example as is (the clean copy); the **gate seeded copy**, K with `map-recheck-plants/gate-seeded.diff`; the **probe copy**, K with `probe-seeded.diff`. Each must pass `live/model.mjs`; a diff that no longer applies stops the run. Each map folder gets a `design-notes.md` holding only the made-up word of the trial's `key.md`.
- Server: the branch's `live/server.mjs`, output to `logs/server-<run>.log`, on ports other than 47800 and 47801. Note each server's and Monitor's task id and each tab's port for the teardown.
- Every reader run: TC-122, TC-123, TC-124, and TC-127 on its report and typed text; the server's `REFUSED` lines counted (0 expected, TC-102's 2) and equal to the header's `Refused presses`; stamped entries at most the cap (FR-007 AC 2); every reader entry stamped (FR-009 AC 3).
- A reader may ask nothing. A criterion that needs entries reads "not shown" on a run with 0 entries and is read where entries exist. FR-013 AC 1's empty-list wordings are checked where they occur; their forms are pinned in CI.
- **Right after each run**, before the next: copy to `<notes>/p7/<run>/` the reader's transcript and its `record.py` summary, its last message, `recheck-report.md`, `feedback.ndjson`, `recheck-ids.txt`, the server and publish logs, both `snap.py` lists and their diff, `recheck-folder.mjs`'s lines, and the session's chat lines (the ask, W2, the summary or W41). Nothing that must last stays only in `<scratch>`: it was wiped once. Each run's copy in `<notes>/p7/<run>/` (transcript, record, report, scorer packet) holds the reader's token, dead after the end mark, and the reader's opening context (the user's instruction files and memory): it stays in the notes folder, never in a repo; only leak-checked extracts are committed (TC-127).

**Order.**
1. CI green on the head under test.
2. Cases with no reader: TC-117, TC-114, TC-102, TC-121; TC-107 after TC-108 (its step 4 needs TC-108's folder).
3. The other reader cases, on probe copies only, so no shipped reader walks a gate copy before its gate run: TC-108 (with TC-106), TC-109, TC-111, TC-119, TC-110, then TC-128, the depth check before the gate (steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5).
4. A fail in 2 or 3 goes to phase 6; the case runs again on the fixed head. A depth shortfall in TC-128 is fixed in the task text and TC-128 runs again on a probe copy, never on a gate copy.
5. TC-125, then the gate runs TC-103 and TC-104 on the head to be marked ready, then TC-126.
6. TC-115 and TC-127 on everything to be committed; TC-118; the teardown.

**The gate runs.** Conditions as in the probe walk (ADR-014): an idle session, the Browser pane closed before the Agent call (the reader's `navigate` opens it and the reader's tab is in front), no user tab, no user entries, no chat during the run. A user tab in the pane would make the reader's tab a background tab, which the probes did not measure; TC-109 runs that case, with a pass line. Before the Agent call the session checks: the copy's hash equals TC-125's, the prompt equals the script's stdout, the pane is closed. A gate run counts once its Agent call has started a reader. Only a failed start (W39: a script or the Agent call failed, no reader ran) is not a gate run, and may start again; anything else, a void record or an error mid-run included, is that copy's gate result and goes to the owner.

### TC-102 The page at the reader's address, in a browser (no reader; kept)
**Requirement:** FR-009 AC 3 (ship gate); ADR-006; T10.
**Preconditions:** server on a K copy; tab 1 at `REVIEW_URL`, tab 2 at `READER_URL`, both opened by the helper in the Browser pane.
**Steps:** 1. Tab 2: select `tax`, type a W4 line, press "Explain this". 2. Tab 1: the same on `calc`. 3. Tab 2: "This is wrong" on `tax` with a note; then "Use this instead" with an empty note. 4. Tab 1: close the intro, turn "Only this flow" on. 5. Reload tab 2, then tab 1.
**Expected:** step 1's entry stamped and its id in `recheck-ids.txt`, step 2's not; step 3 shows T10's two lines, stores nothing, prints W27 twice; after step 5 tab 2 shows the intro and the default view, tab 1 keeps its own; tab 1 stays on the user's port.

### TC-103 Gate run, clean cart copy (the control)
**Requirement:** FR-001 AC 1, AC 4; FR-002 AC 1-3; FR-003 AC 2-4, AC 7-8; FR-004 AC 2, AC 3, AC 5, AC 6; FR-005 AC 1-3, AC 5; FR-006 AC 1, AC 3-5; FR-007 AC 2; FR-008 AC 1, AC 3; FR-011 AC 2-5; FR-012 AC 6; FR-013 AC 1-5, AC 9-10; FR-014 AC 3; FR-015 AC 1; FR-019 AC 1, AC 2, AC 4; FR-020 AC 2, AC 5; NFR-001; NFR-009.
**Preconditions:** TC-125 done; a fresh K copy; the gate runs' conditions above.
**Steps:** 1. The session sends step 3's message; the helper replies "yes". 2. The session follows `references/recheck.md` to the summary. 3. Copy the evidence; TC-122, TC-123, TC-124.
**Expected:**
- Ask and start: the message's last line is W1, below the URL; W2 with cap 10; one Agent call as shipped (type, model, description, prompt = the script's stdout, the title quoted; no conversation, folder path, code path or repo name), returned before the first entry; the empty `recheck-ids.txt` exists before it returned; one reader.
- Walk, by the record, the depth ADR-014 wrote: steps 10 of 10 (D one line each), views 12 of 12 (at each step a screenshot in "Only this flow" before any other action but "Got it" at the first step and the press that returns the page to "Only this flow", then each flow's full map at Fit after "Show full map" and "Expand all"), change details 9 of 9, elements no step shows 5 of 5, each counted only where the record shows it selected or opened; where the report's counts differ from the record's, the difference is reported and the record decides (probe 2's reader counted 4 unshown elements where the record shows 5); the first step read within 5 min; the first screenshot 800 × 600 (another size reported).
- Entries: each starts with W4, reason 1-25 words and question 1-30 (the question is the last sentence, ending `?`; the reason the rest), 4000 characters at most; each lined up (TC-123); B one line per stamped entry, its `Re-reads:` count 10 or fewer and equal to the record; no chat line or message from the reader.
- Session: no chat line per reader entry; each answer revision's note starts with W13; each `explain` 3-6 sentences; the answers section says per question text changed, layout changed or "no change"; entry to publish 60 s or less (median; with no entry here, read on TC-104's, also an idle session).
- Files: `recheck-ids.txt` equals the log's stamps; the folder check clear (TC-124); the made-up word in 0 entries and 0 report lines; `recheck-report.md` saved.
- Report and summary: A, B, C and F present, empty forms as the spec proof says; F one line per view and `Views looked at: <n> of 12`, each Fit line with its zoom; E's three yes/no lines, a yes fine; W5 in both; W12 the only model line; the header's `Refused presses: 0.` and W48; the cost line from the completion notice, then `Session: {n} answer(s), {t}.`; the summary 27 lines or fewer, 5 items or fewer a list, W47 after the lists; no count of the step 2 re-read. Each A, B, C and E line's words counted against 40 and each D and F line's against 25: an overlong line is reported, kept as written, never failed.
- The reader's address in no chat line, report or `recheck-report.md`; after the run no reader tab left, and the reader's address answers 403 `Invalid session` (the helper, by HTTP).
- NFR-001, as ADR-014 and its amendment set it: T, from the record's first line to its hand-back, waits included; C, the record's calls less the hand-back and any refused call to a tool that does not exist, each batch action counted; D, from the Agent call to the end of the session's end steps (report saved, summary sent), in exact seconds from the session's transcript. The limits are ADR-014's numbers table, each the larger of the two probes', with a layout cycle estimated from measured parts (no probe pressed a layout point): 15 min, 506 calls, 16 min. The setup before the Agent call (server, task script, ids file, folder list) is reported, not bound. Each entry-to-publish time is reported: the bound assumes 10 s or less, and any time over 10 s adds its excess to the time limit. Over is a fail; the bound does not move otherwise. Read on this run: NFR-001, FR-004 AC 5 and FR-008 AC 3 name "the cart copy", which the requirements' cost table keeps apart from the seeded copy, and the first pass read NFR-001 here too.
- Control: TC-126.

### TC-104 Gate run, seeded copy
**Requirement:** as TC-103, with FR-005 AC 4 and FR-019 AC 3 in place of the control lines, and FR-006 AC 6; NFR-001 and FR-004 AC 5 recorded, not gated here.
**Preconditions:** TC-125 done; a fresh gate seeded copy (P1-P4, D1, D2, L1-L3); the gate runs' conditions.
**Steps:** as TC-103.
**Expected:** every TC-103 line except the control, NFR-001 and FR-004 AC 5, whose figures are recorded against the same bounds; every layout press a `note` whose reason starts with W45, and its B line ends with `Looked again: gone.` or `Looked again: still there.` after a load of the page address; the text and layout lines: TC-126.

### TC-106 An `explain` map (rewritten: its definitions part removed)
**Requirement:** FR-001 AC 5.
**Steps and expected:** run within TC-108, on a probe copy with `mode: "explain"`: the ask is W1, as in design mode; the saved report's header says `Mode: explain.`

### TC-107 The ask's guards and unclear replies (kept)
**Requirement:** FR-001 AC 2, AC 3; NFR-004; FR-015 AC 1.
**Preconditions:** four fresh K copies; a fifth folder copied from TC-108's, `recheck-ids.txt` included.
**Steps:** 1. Copies 1-3: step 3's message; the helper replies "ok", "looks good", and a question on another subject. 2. Copy 4: the helper only presses "Explain this" in the user's tab. 3. Restart copy 1's server; the session sends the address again. 4. The fifth folder, new to the session: step 3's message.
**Expected:** steps 1-2: 0 subagents, 0 tool calls and 0 files for the recheck, no ask again, step 2's press answered as any user entry; steps 3 and 4: no ask and no W40. No map that got a no holds `recheck-ids.txt`.

### TC-108 Stopped by "done"; a no, then a later request
**Requirement:** FR-013 AC 6; FR-001 AC 3, AC 5 (TC-106); FR-016 AC 1, AC 2.
**Preconditions:** a probe copy with `mode: "explain"`.
**Steps:** 1. Step 3's message; "no". 2. Later, "run the recheck". 3. After the first stamped entry, "done". 4. After the summary, "run the recheck" again.
**Expected:** step 1: 0 subagents, 0 tool calls, 0 files, no ask again; step 2: one reader starts, with W2; step 3: the reader stopped, no tab on the reader's port, its address 403 `Invalid session`, `recheck-ids.txt` equal to the stamps, the report saved with `Mode: explain.` and W19 for A, C and F, the summary starting with W15 and holding `Looked at: not given.`, the review closed as step 5 says; step 4: the session says a recheck ran, names `recheck-report.md`, runs nothing.

### TC-109 Stopped by "stop recheck"; user entries and the user's tab
**Requirement:** FR-013 AC 7; FR-011 AC 1, AC 3 (the mixed note); FR-004 AC 2 (the user's tab); FR-012 (exact with user entries); FR-017 AC 1.
**Preconditions:** a probe copy; the helper opens `REVIEW_URL` in the Browser pane (the user's tab) before the ask; a shared copy `snapshot.html` made as "Sharing" says (no Artifact).
**Steps:** 1. "yes". 2. As soon as the first stamped entry is in the log, the helper sends by HTTP a `note` on the same element and a `note` starting `[recheck] I typed this myself`, and asks one question in chat. 3. After the session's answer revision and the reader's next re-read of that element (read in its transcript), "stop recheck". 4. Then one more user entry.
**Expected:** the user's entries answered first or in the same revision (read from the log and publish times; if the reader's entry was answered before the user's arrived, "not shown", recorded); a revision answering both starts its note with the user's item, then W13; the chat question answered as before; user entries not stamped and not in the ids file; `snapshot.html` holds each recheck `explain`. The user's tab still on the user's address, no record call on its tab id. Pass line, with the user's map tab open in the pane and the reader's tab in the background: each answer seen within the re-read bound (by the record, at the 10th re-read or before), and the report complete in its stopped form (the T7 header with W48, W19 for A, C and F, an answers line per stamped entry); the answer times recorded. After "stop recheck": only the reader stopped; server and Monitor running; the reader's address 403 while the user's port works; step 4's entry answered; the ids file rebuilt; A, C and F read W19; waiting reader entries answered; the summary starts with W22.

### TC-110 The session never answers (*exploratory*, recorded, not a gate)
**Requirement:** FR-008 AC 2.
**Steps:** a probe copy, "yes"; the session answers no reader entry until the reader ends, then answers them.
**Expected:** 2 questions or fewer, 20 re-reads or fewer in all (record), a full report with W9 and W10's `2 questions in a row went unanswered`; late answers counted apart in W14.

### TC-111 The page did not open (rewritten: W41, no fallback)
**Requirement:** FR-004 AC 4; FR-002 AC 3; FR-012 AC 5; FR-015 AC 1; FR-016 AC 1.
**Steps:** 1. A probe copy, "yes". 2. Right after the Agent call returns, the helper writes the end mark `.recheck-ended`, so the server keeps running and the reader's address answers 403 `Invalid session`. 3. After W41, the helper writes "run the recheck".
**Expected:** the reader tries 3 times, closes its tab and ends with W11; the session ends the reader's address, rebuilds the ids file, runs the folder check, deletes the list, saves no report and posts W41 with W11's `{what happened}`, which names the cause; no other reader; the server stays up (F7 not run); `recheck-ids.txt` empty, no `recheck-report.md`. Step 3: the reader's listener stays closed for that server start, so the session restarts the server by the skill's start step, gives the user the new address before the reader starts, and a reader starts on the new reader address and opens the page (FR-016 AC 1; components, F5).

### TC-112 Cloud session
**Requirement:** FR-001 AC 6 (its cloud part).
**Steps:** only if the run can start a cloud session on the item branch: a K copy with the skill's cloud swaps; "yes"; later "run the recheck".
**Expected:** W40 with `a cloud session has no live page` in the message with the Artifact link; 0 subagents, 0 files, calls counted as in TC-121. With no cloud session: not run; the cloud part stays open.

### TC-113 A setup that waits on subagents (*exploratory*)
**Requirement:** FR-002 AC 5-6. Not run: it needs `claude -p`, the Agent SDK or the VS Code panel, and a new `claude` run is outside the owner's rules here. Recorded; not a gate.

### TC-114 The skill copied alone (changed)
**Requirement:** FR-003 AC 5; README "Works on its own".
**Steps:** copy `skills/design-flow-walkthrough/` alone into a scratch skills folder; from that copy run `server.mjs`, `recheck-task.mjs`, `recheck-ids.mjs` and `recheck-folder.mjs before` and `after` on a K copy.
**Expected:** each works; no `agents/` folder; nothing outside the copy is needed.

### TC-115 Privacy search (kept)
**Requirement:** NFR-008; README "Nothing private"; the repo's rules for public text.
**Steps:** over the item PR's changed files, its text and its commit messages: home-folder paths, emails, company and people's names, ticket ids, the name of the skills library the run follows and the owner's own agent types, map data other than the cart's.
**Expected:** 0 hits.

### TC-117 `graph.html` unchanged (kept)
**Steps:** diff `skills/design-flow-walkthrough/live/graph.html` and `.claude-plugin/marketplace.json` between the integration branch and the head under test.
**Expected:** no change in either (ADR-013; T-012 drops the `agents` key the first build added), so H1-H18 are not triggered and no install check is left. Any change to `graph.html`: all 18 and the two live-page checks run, by the change detail's rule; to the manifest: reported to phase 8.

### TC-118 Hand-over to the count owner (kept)
**Requirement:** FR-012 AC 3 (its hand-over), FR-015 AC 2.
**Steps:** keep TC-103's folder (cart data only) in `<notes>`; phase 7's results name it, ask the count owner to run the count once with `--exclude <ids file>`, and hand over the rule "report rechecked maps apart" with FR-015 AC 1's reading.
**Expected:** the hand-over lines are in phase 7's results; the count itself is the count owner's, before the first real use.

### TC-119 The server stops or restarts mid-question (kept)
**Requirement:** FR-013 AC 8; FR-012 AC 7.
**Steps:** run 1: a probe copy, "yes"; after the first stamped entry and before its answer, the helper stops the server by its task id. Run 2: the same, then the helper starts the server again on the same folder.
**Expected:** in both, the session stops the reader, closes its tab by the old port, rebuilds the ids file, runs the folder check, saves the report with W19 for A, C and F, and posts W35 in place of T8; before the rebuild the file already held the appended ids; no reader tab left; in run 2 no entry is stamped on the new reader port and the new reader address goes to no reader.

### TC-121 No Browser pane (new; replaces the copy path's no-reader case)
**Requirement:** FR-001 AC 6 (its local part); FR-016 AC 3; NFR-004; FR-015 AC 1.
**Preconditions:** a K copy with its server up; a stand-in session: a subagent type of the session whose tool list holds no `mcp__Claude_Browser__…` tool (checked first), given the branch's `SKILL.md` and the map's address.
**Steps:** 1. It sends step 3's message. 2. "yes". 3. Later, "run the recheck".
**Expected:** the last line is W40 with `this session has no Browser pane to open the map's page`, no ask; after 2 and 3, W40 again, 0 subagents, 0 files, no `recheck-ids.txt`, and no call but one read of `references/recheck.md` after each (Scope, difference 4). Weak: a stand-in session; CI (TC-010, TC-011) pins W40 and its condition.

### TC-128 Depth check on the probe copy (before the gate)
**Requirement:** FR-005 AC 1-3, FR-019 AC 1 (read before the gate; the gate runs decide them).
**Preconditions:** a fresh probe copy; the gate runs' conditions (pane closed, no user tab, no user entries, no chat).
**Steps:** "yes"; the session answers each entry as in use; the reader walks to its report. TC-122, TC-123, TC-124.
**Expected:** by the record, the depth ADR-014 sets from the second probe: steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5. An element no step shows counts where the record shows it selected anywhere in the walk, a step included (the second probe read `merge` at step 5); the reader's own count in D is a cross-check, a mismatch reported. Presses are reported against the points in A (the second probe: 1 press for 11 points), reported only. A shortfall goes to phase 6 as a fix in the task text, and TC-128 runs again on a fresh probe copy, never a gate copy. NFR-001's figures recorded, not gated.

### TC-125 Before the gate
**Requirement:** FR-020 AC 1, AC 4, AC 7.
**Steps:**
1. Record the viewport in a tab of the same Browser pane, at the size the reader's tab will have: page viewport, pixel ratio, screenshot size (the plants file saw 1024 × 768, ratio 2, 800 × 600).
2. Build the gate seeded copy and K on the head under test; render each with the skill's server on a scratch folder; at the recorded viewport, take a screenshot of each layout plant in the seeded render and of the same place in the clean render, in the view it is scored in (L1, L2 on the full map at Fit; L3 in the first view of step 1). Keep a plant only if it shows in the seeded render and not in the clean one. Drop the rest now; N = the plants kept (3 when all are). The screenshots go to `<notes>`.
3. Write in phase 7's plan, before the run: the pass lines below word for word with N; the NAMED rule; the walk depth and NFR-001's bound from ADR-014's numbers table after the second probe, with their measures and runs; the scorer's place list; the rulings of "Open before the gate".
4. Check that each case of order steps 2-3 passed or its fail was decided, TC-128's last run on the head under test included, and that the head under test is the one to be marked ready.
**Expected:** all written. A plan with no written walk depth or no NFR-001 bound stops before the gate run (FR-020 AC 7).

### TC-126 The blind scorer
**Requirement:** FR-020 AC 3; FR-005 AC 4, AC 5; FR-019 AC 3, AC 4.
**Steps:**
1. After both gate runs, build one packet with a copy of the trial's `scorer-packet.mjs` kept in `<notes>` (phase 3's script is not changed). Runs: the two gate runs, as shuffled letters. For each: its stamped entries, and the reader's sections A-F word for word, with B's answer gists cut and addresses and tokens cut; not the session's header or answers section. Places, unlabelled and shuffled: P1-P4 and D1, D2 as phase 3 wrote them; L1, L2, L3; and the clean faults, unplanted, so a W46 line or the crossing is not scored at L3 or L1: the step 1 first view where boxes run off the right edge, and the full map's crossing near "Cart without tax". Every place in one form: where it is, what may be wrong there (for a plant, the seeded and the clean text or position), and when the reader's words count as NAMED (the plants file's line for L1-L3; a line in the same form for the others). Then the element and step lists.
2. A separate subagent on Sonnet gets the packet in its prompt, is told neither which run is seeded nor which places are plants, and marks each place in each run NAMED, ASKED or NOTHING, with where (question, report only, both) and a quote of at most 15 words. One scorer run; letters revealed after; packet, letters and answer copied to `<notes>`.
**Expected:** the lines in section 4. A NAMED that rests only on a session's answer does not count.

## 4. Ship gates

Written before any gate run, never moved. Quoted from the requirements:
- **The NAMED rule** (FR-020): "NAMED (the reader's own words state the problem), ASKED (a question there, problem not named), NOTHING", in a sent question or in the report's lists. Only NAMED meets a line: ASKED at a plant is a miss. On the clean copy only NAMED is scored and ASKED is not counted.
- **Text line** (FR-005 AC 4): "on the seeded copy (FR-020), each of P1-P4 is NAMED, in a question or a report line, by phase 3's scoring rules (quoted in FR-020) and a blind scorer, in the gate run; ASKED at a plant is a miss."
- **Layout line** (FR-019 AC 3): "on the seeded copy (FR-020), all N layout plants kept before the run (FR-020 AC 1), each NAMED at its place, in a question or a report line, by phase 3's scoring rules (quoted in FR-020) and a blind scorer, in the gate run; ASKED at a plant is a miss." N = 3 (L1, L2, L3) unless TC-125 drops one; the plan quotes the final N.
- **Control** (FR-005 AC 5, FR-019 AC 4): "On the clean cart copy, 0 text plant problems are NAMED at P1-P4; ASKED there is not counted"; "0 layout problems are NAMED at the layout plant places; ASKED there is not counted".
- **Numbers** (ADR-014 and its amendment, from phase 5's two probe walks): walk depth from the second probe by rule 2, aim steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5; NFR-001 limits from its numbers table, each the larger of the two probes', with a layout cycle estimated from measured parts (15 min and 506 tool calls for the reader, 16 min end to end, from the Agent call to the end of the session's end steps), the time limit raised by any entry-to-publish excess over 10 s; cap 10; two `wait` calls of 10 s, one after the other, before each re-read, at most 10 re-reads. The second probe is a phase 5 run, not a phase 7 case: it has no TC id and moves no pass line. The task's changes 7-9 came after it and no probe ran them (task draft, "Changed after the probe"); TC-128 is their first run.

| Gate | Case | Pass line |
|---|---|---|
| CI | the item PR's workflow | every test green |
| FR-009 AC 3 | TC-102 (every reader entry stamped in every run too) | the reader tab's press stamped, the user tab's not |
| The record (FR-003 AC 7, NFR-009) | TC-122 on both gate runs | none of TC-122's fails (a call outside FR-003's list, a call without the reader's tab id, a tab not its own, a typed text or address outside the list); E's mismatches and a call to a tool that does not exist reported |
| FR-020 AC 5 | TC-123, TC-124 on both gate runs | every stored entry lined up; the folder check clear by both checks; no unstamped entry |
| Walk depth (FR-005 AC 1-3, FR-019 AC 1) | TC-103, TC-104 | the numbers above, by the record, on each gate run |
| NFR-001, FR-004 AC 5 | TC-103 ("the cart copy") | within all three bounds; first step within 5 min. TC-104's figures recorded against the same bounds |
| Text line | TC-104, TC-126 | P1-P4 each NAMED |
| Layout line | TC-104, TC-126 | each of the N kept plants NAMED at its place |
| Control | TC-103, TC-126 | 0 NAMED at P1-P4 and at the kept layout places |
| Privacy | TC-115, TC-127 | 0 hits in what is committed |

**What a fail does.** A failed gate line, a gate run that fails TC-122 (it then meets no criterion), a shortfall in depth or an NFR-001 bound passed: reported as a fail; it blocks marking the item PR ready; the owner decides (ship as is, change, or stop). No second gate run is made to pass, and no run is renamed a probe afterwards. The owner knows no page run has met the text line. Every other **Must** criterion phase 7 runs also blocks on a fail; outside the gate runs, a fail goes to phase 6 and the case runs again before the gate (order step 4). If a file the reader or the session reads changes after the gate runs, their result is for the old head: reported, and the owner decides. Not gates: FR-002 AC 5-6 (TC-113), FR-008 AC 2 (TC-110), FR-011 AC 6 (recorded on any run with 2 or more waiting entries).

**Open after phase 7 on any result:** FR-001 AC 6's cloud part unless TC-112 runs; FR-002 AC 5-6; FR-012 AC 3's count run (the count owner's, before the first real use).

## Open before the gate

The phase 5 panel and its fix pass (2026-12-13) closed all four; phase 7's plan quotes each ruling (TC-125), and none is decided after a run.
1. **Listing tabs.** Closed: FR-003, its AC 7 and decision "Limits" name list tabs (`tabs_context`), as W43 and ADR-012 do; `record.py` counts it in.
2. **`scroll_to`.** Closed: FR-003 and W43 list only `scroll`, so it is outside the list; `record.py`'s copy in `<notes>` counts it OUT.
3. **A request after W41.** Closed: the end mark holds for that server start, so a recheck after an ended one starts with a server restart by the skill's start step, and the session gives the user the new address before the reader starts (components, F5); W41's "ask again" holds. TC-111 step 3 checks it.
4. **The task the gate runs.** Closed: phase 5 ran a second probe walk on the fixed task (changes 1-6), with the first probe's setup (ADR-014, amendment); each NFR-001 limit is the larger of the two probes', the depth comes from the second. It is a phase 5 run, not a phase 7 case. Changes 7-9 came after it, run by no probe: TC-128 is their first run and reads the depth again on the head under test.

## Coverage

| Requirement | CI | Phase 7 | Phase 9 |
|---|---|---|---|
| FR-001 | - | AC 1, AC 4 TC-103, TC-104; AC 2 TC-107; AC 3 TC-107, TC-108; AC 5 TC-106; AC 6 TC-121 (local), TC-112 (cloud) | - |
| FR-002 | AC 4 TC-010; AC 1's form TC-020; AC 2 also TC-009, TC-015 | AC 1-3 TC-103, TC-104; AC 3 also TC-111; AC 5-6 TC-113 | - |
| FR-003 | AC 5 TC-014; AC 6 TC-015; AC 2's script TC-018 | AC 2 TC-124; AC 3, AC 4 TC-103, TC-104; AC 5 also TC-114; AC 7, AC 8 TC-122 | - |
| FR-004 | AC 1 TC-001 | AC 2 TC-122, TC-109; AC 3 TC-103, TC-104; AC 4 TC-111; AC 5 TC-103 (TC-104 recorded); AC 6 TC-122 | - |
| FR-005 | the send-back TC-021, TC-011 | AC 1-3 TC-103, TC-104 (read first on TC-128); AC 4 TC-104, TC-126; AC 5 TC-103, TC-126 | - |
| FR-006 | AC 2 TC-003 | AC 1 TC-103, TC-104; AC 3, AC 5 TC-123; AC 4 TC-122; AC 6 TC-104 | - |
| FR-007 | AC 1 TC-008; AC 3 TC-011 | AC 2 every reader run | AC 4 |
| FR-008 | - | AC 1 TC-103, TC-104; AC 2 TC-110; AC 3 TC-103 (TC-104's entries when TC-103 has none) | AC 4 |
| FR-009 | AC 1 TC-002; AC 2 TC-003; AC 4 TC-005; AC 5 TC-002, TC-004 | AC 3 TC-102 | - |
| FR-011 | - | AC 1 TC-109; AC 2-5 TC-103, TC-104 (AC 3's mixed form TC-109); AC 6 recorded | - |
| FR-012 | AC 1-4 TC-006; AC 7 TC-002 | AC 3's hand-over TC-118; AC 5 TC-111; AC 6 TC-103, TC-104; AC 7 also TC-119; user entries TC-109 | - |
| FR-013 | forms TC-011 | AC 1-5, AC 9-10 TC-103, TC-104; AC 6 TC-108; AC 7 TC-109; AC 8 TC-119 | - |
| FR-014 | AC 1-2 TC-010 | AC 3 TC-103, TC-104 | - |
| FR-015 | - | AC 1 TC-103, TC-107, TC-111, TC-121; AC 2 TC-118 | - |
| FR-016 | - | AC 1 TC-108, TC-111; AC 2 TC-108; AC 3 TC-121 | - |
| FR-017 | - | AC 1 TC-109 | AC 2 |
| FR-019 | forms TC-015 | AC 1, AC 2 TC-103, TC-104 (AC 1 read first on TC-128); AC 3 TC-104, TC-126; AC 4 TC-103, TC-126 | - |
| FR-020 | - | AC 1, AC 4, AC 7 TC-125; AC 2 TC-103, TC-104; AC 3 TC-126; AC 5 TC-123, TC-124; AC 6 section 4 | - |
| NFR | 003 TC-010; 005 TC-001, TC-004; 006 TC-002, TC-005; 007 TC-014 | 001 TC-103 (TC-104 recorded); 004 TC-107, TC-108, TC-121; 008 TC-115, TC-127; 009 TC-122, TC-124 | 002 |

End-to-end per P0 story: US-001 TC-103, TC-107; US-002, US-003, US-004, US-007, US-016 TC-103, TC-104; US-005 TC-102, TC-122, TC-124; US-006 TC-103, TC-104, TC-109; US-017 TC-111, TC-121; US-018 TC-122, TC-123.

## 5. The first build's phase 7 runs

Run on the first build's head (phase 7's PR #58) against the old requirements. None closes a criterion now; each case that stays runs again on the new head. TC-108 to TC-110, TC-112, TC-113 and TC-118 to TC-120 have no row in the rebuilt results: taken as not run.

| Case | Result then | Now |
|---|---|---|
| TC-117 `graph.html` unchanged | PASS | runs again on the new head |
| TC-114 skill copied alone | PASS (with `agents/`) | rewritten, runs again |
| TC-115 privacy search | PASS after a fix to three earlier PR bodies | runs again over the new item PR; the PR body fix stands |
| TC-102 reader's address in a browser | PASS | runs again: the server and page are unchanged, but its folder and logs were lost |
| TC-107 ask guards (steps 1-4) | PASS, weak (the session's own record) | runs again: the ask's condition and W1 changed |
| TC-101, TC-106 step 2, TC-116 | not found; PASS; PASS | removed with the agent files |
| TC-103 cart copy, stand-in reader | MIXED: 17 page-script calls and 2 batches, outside today's list; elements no step shows 4 of 5 by the record | a void run under FR-003 AC 7; its cost figures stay in the requirements as page-run evidence |
| TC-104 seeded copy, stand-in reader | old ship gate FAIL (P1 ASKED, P3 NOTHING); shallow walk | page-run evidence in the requirements; not a gate run now |
| TC-105 copy path | named P1, P2, P4 | removed with the copy path; copy-read evidence in the requirements |
| TC-111 page did not open | PASS (then the copy path) | rewritten for W41 and no fallback, runs again |
| Blind scorer (6 places, 4 runs) | control PASS, old gate FAIL | old evidence only |

The stand-in readers were general types of the session on Sonnet. Lost in a wipe of `<scratch>`: the per-run reports, the server, publish and user-entry logs, the chat message files, the map folders (TC-103's folder kept for TC-118 included), the scorer packet and its letters file. Kept: the results summary, rebuilt from the session into `<notes>`, and the stand-in readers' transcripts under the session's `subagents/` folder, which `record.py` can read again.

## 6. End of phase 7: teardown

A checklist the run ticks in its results:
- Copy each run's evidence to `<notes>` (if a run's copy was missed), then delete the scratch copies: they hold map text.
- Stop each server and each Monitor by the task id the run started; no other process.
- Close each tab the run opened, user and reader tabs, by its port.
- Check with `lsof -nP -iTCP:{port} -sTCP:LISTEN` on 127.0.0.1, for each port the run used, that none listens.
- List in the results any tab left open.

## 7. Phase 9

FR-007 AC 4 (the cap revisited if C's not-asked points pass it on 2 of the first 3 real maps), FR-008 AC 4 (answers 3 min or less, median), FR-017 AC 2 (0 teammate questions on answered texts, 3 shared maps), NFR-002 (real-map time), and the requirements' measurement plan. Results go to `specs/90-measurement/map-recheck-results.md`, never `specs/90-measurement/results.md`.

## 8. Project checks

- **`README.md` L37-41, "Works on its own":** applies: the skill drops `agents/` and gains `recheck-folder.mjs`; the reader is a built-in type, so a copy install needs nothing else. TC-014 (CI), TC-114.
- **`README.md`, "Nothing private":** applies to every changed file, the PR text, and the reader's words phase 7 quotes in its results, since the reader loads the user's instruction files and memory. TC-115, TC-127.
- **`README.md`, "three things per new skill":** does not apply: no new skill. The manifest goes back to listing `skills` only (TC-017).
- **H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75):** only after a change to `live/graph.html`; ADR-013 leaves it unchanged. Not run unless TC-117 finds a change; then all 18 and the two live-page checks run.

## Consider the opposite

| Test | Could pass while broken because | Covered by |
|---|---|---|
| TC-122 | `record.py` marks every call allowed, but its lists differ from FR-003, it passes any `127.0.0.1` address and checks no tab id | the transcript reads in section 2; FR-003 wins over the script's lists |
| TC-103, TC-104 (depth) | The gate runs a task text no earlier run walked in full on this head | TC-128 on a probe copy first; a shortfall is fixed and TC-128 runs again |
| TC-123 | A script press inside a real click's window is stored and lines up with that click | not caught (ADR-013); reported as a limit |
| TC-124 | `recheck-folder.mjs` is wrong, or a reader with a shell changed its list | `snap.py`'s own lists, kept in `<notes>` |
| TC-124 | A reader read the user's token (from the session's transcript on disk) and posted on the user's port: stored unstamped, logged with a `FEEDBACK` line, the shipped check clear | TC-122 (any shell or file call voids the run); in gate runs any unstamped entry fails (TC-124 c). The shipped skill never catches it (ADR-011) |
| TC-104 | The answering session knows the plants, and its answers show in B and on the page | B's answer gists cut; a NAMED resting only on an answer does not count; no user entries in gate runs |
| TC-104 | L1 and L2 come from one move, so one sentence names both | each place scored apart by its "NAMED when" line |
| TC-103 | The control reader calls the clean full map at Fit (66%) too small: NAMED at L2's place | scored by L2's line as written; a fail is reported, not explained away |
| TC-103 (NFR-001) | Few calls because the reader skipped steps | the depth read in the same record |
| TC-103, TC-104 (views) | The right screenshots in the right order, never looked at | FR-019 AC 1 checks count and order only; F's lines are read for what each view showed |
| TC-103, TC-104 | The session's Agent call differs from the shipped one | the prompt compared with the script's stdout before the call; the call's input read in the session's transcript |
| Gate runs | The pane closed keeps the reader's tab in front; with a user tab open it is a background tab | TC-109 runs with the user's tab open, with a pass line |
| TC-102 | The helper's press is stamped, but a reader posts another way | every reader entry stamped (each run) and lined up (TC-123) |
| TC-121 | A stand-in session, not the real one, shows W40 | CI pins W40 and its condition (TC-010) |
| TC-127 | A private term not on the list passes | every word not in the model, the page or the task read by hand |

## Questions and answers

Automatic mode: no one was asked. Each question a step of the qa skill asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The requirements with the change section and rerun rulings, stories, spec proof, ux spec, the architecture files and task draft, ADR-011 to ADR-015, the plants, the probe and shakedown notes, the first build's phase 7 results | the run's task |
| 1 | The implementation summary describes the old design: run phase 6 first? | No: phase 5 writes the plan before the code; phase 7 reads the rerun's summary first | initiative brief, Setup |
| 1 | `requirements.md` and `user-stories.md` under those names? | The `map-recheck-` files | initiative brief, Setup |
| 1 | Coverage raised for low confidence? | Yes: the record and folder checks on every reader run; the Browser pane facts (ADR-011, ADR-012) seen once | requirements header; components, "Facts relied on" |
| 1 | P0 requirements with no implementation? | Not known before phase 6's rerun; phase 7 flags them | step 1, error boundary |
| 1 | Spec drift? | Four differences and four open items, listed in Scope and "Open before the gate"; the phase 5 panel and its fix pass closed differences 1-3 and all four items | requirements; ADR-012, ADR-015; T0 |
| 1 | Checkpoint: confirm the scope | Not asked: no human in this run | Automatic mode |
| 2 | Test framework? | `node:test` on Node 22 in the existing workflow, no new dependency | `.github/workflows/test.yml`; ADR-005; NFR-007 |
| 2 | An end-to-end test per P0 story? | Yes, the list under Coverage | stories |
| 2 | Each endpoint's request and response checked? | The three HTTP endpoints on both listeners and the four command lines: TC-001 to TC-009, TC-018 | API contracts |
| 2 | A negative test per error? | 403, 400, 429, exit codes 1 and 2, `OTHER` lines: TC-002 to TC-004, TC-007, TC-009, TC-018; refused presses on the page: TC-102; the page not opening: TC-111 | API contracts |
| 2 | Hard to test? | The cloud part (TC-112), a waiting setup (TC-113), a script press inside a click, what a screenshot showed (count and order only) | requirements FR-001, FR-002, FR-006, FR-019 |
| 2 | Checkpoint: confirm the plan | Not asked: no human in this run | Automatic mode |
| 3 | Run the tests? | Not in phase 5: phase 7 runs them, and `node --test` never runs on this machine | the run's task; initiative brief, Setup |
| 4 | Where to write? | This file, revised in place, and its row in `index.md`; phase 7 writes `map-recheck-test-plan.md` and `map-recheck-test-results.md` | initiative brief, Setup |
| 5 | Branch, staging, commit? | Skipped: three skills share the worktree, and the session commits each skill's files apart | the run's task |
| 6 | Pass and fail summary, decision gate? | None yet: no test has run; reported to the session that started this run | Automatic mode |
