---
title: "Test results: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-12
source: specs/70-qa/map-recheck-test-plan.md
---

# Test results: map recheck

Plan: [map-recheck-test-plan.md](map-recheck-test-plan.md). Sections 1 and 2: the CI part and the project checks. Section 3: the session's live runs, copied as the session had them; the session adds the rest.

## Summary

| Part | Pass | Fail | Open | Total |
|---|---|---|---|---|
| CI criteria, on `6c3b755`'s tree | 23 | 0 | 0 | 23 |
| CI tests, run 48840370714 | 257 | 0 | 0 skipped | 257 |
| Project checks, on `c1f8a29` | 4 | 0 | 0 | 4 |
| Phase 7 runs (the session's, in progress) | 7 rows (2 partial cases) | 0 | TC-101 steps 1-2 not found; the rest not yet run | TC-101 to TC-120 |

## 1. CI

Runs read with `gh run list --workflow test.yml` and `gh run view <id> --log`; no test ran on this machine.

- **PR #57's head `b045b63`:** run 48840370714, 2026-12-11 17:48Z, success. Checkout `refs/pull/57/merge` = `70424c1` (`b045b63` merged into `c815516`); Node v22.23.5; `# tests 257`, `# pass 257`, `# fail 0`, `# skipped 0`, `# todo 0`. Every named test of the 8 recheck files (134) has an `ok` line; so do the generated ones (Q1-Q4, W3's 5 reasons).
- **`feature/map-recheck` (`6c3b755`):** no run of its own: the workflow runs on pull requests and on pushes to `main` only (`test.yml` L2-5), and `gh run list --branch feature/map-recheck` is empty. `6c3b755`'s tree `3badf2d` equals `70424c1`'s, so run 48840370714 tested the feature head. `92658f0` (the qa start) has the same tree.
- **`c1f8a29` (qa head):** no run yet: the qa branch has no PR. It changes `README.md` (W33), `SKILL.md` item 3, `references/recheck-task.md`, two spec files and the W33 constant in `recheck-agents.test.mjs`: inputs of TC-010, TC-013, TC-014 and TC-015. No test pins a replaced string (grep over `tests/`); the phase 7 PR's run reads them.
- **Found, not fixed:** `c1f8a29` puts W33 over its cap. The spec proof's T11 row caps it at 1 line, 35 words, and still reads 35 words, 268 characters, pass yes; at `c1f8a29` the README line is 39 words, 297 characters (`wc -w`, `wc -m`). No test asserts the length.
- Each task PR's last run passed: #51 48817788963, #52 48822260619, #53 48820633351, #54 48829493901, #55 48833701008, #56 48835343238.

All 23 on run 48840370714, files in `tests/design-flow-walkthrough/`:

| Criterion | TC | File | Test (its `ok` line) | Verdict |
|---|---|---|---|---|
| FR-002 AC 4 | TC-010 | `recheck-skill.test.mjs` | "SKILL.md names references/recheck.md only in item 4, after the yes, never recheck-task, and holds no task line" | PASS |
| FR-003 AC 5 | TC-014 | `recheck-skill.test.mjs` | "every script imports only node: modules and files in the skill folder"; "every path to a skill file resolves inside the skill folder"; "outside references/recheck.md no file names an agent type, an Agent call or a fork; …" | PASS |
| FR-004 AC 1 | TC-001 | `recheck-server.test.mjs` | "W26: line 2 is the reader address on a port of its own, and both listeners answer once the start lines print" | PASS |
| FR-006 AC 2 | TC-003 | `recheck-server.test.mjs` | "TC-003, W21, W27: the reader address refuses every type but explain and note, …" (also `explain` on a choice and `note` on a flow: 400) | PASS |
| FR-007 AC 1 | TC-008 | `recheck-task-script.test.mjs` | "cap() gives 8, 8, 9, 10, 19, 20, 20, 20 for E = 1, 16, 17, 19, 38, 39, 40, 115"; "counts() on the cart example: flows 2, steps 10, E 19, cap 10, F 9, U 5" | PASS |
| FR-007 AC 3 | TC-011 | `recheck-session.test.mjs` | "W2: the page path start line, with the cap"; "the header forms: the cap, …" | PASS |
| FR-009 AC 1 | TC-002 | `recheck-server.test.mjs` | "TC-002: reader entries are stamped after revision and before text, whatever the body says; user entries never are" | PASS |
| FR-009 AC 2 | TC-003 | `recheck-server.test.mjs` | "TC-003, W21, W27: …" (from the user's port `challenge` and `choose` 201) | PASS |
| FR-009 AC 4 | TC-005, TC-006 | `recheck-server.test.mjs`, `recheck-ids.test.mjs` | "TC-005: old lines read as before, pending prints the stamp whole, …"; "T9, TC-006: the file holds exactly the stamped ids, …" | PASS |
| FR-009 AC 5 | TC-002, TC-004 | `recheck-server.test.mjs` | "TC-002, W34: past 60 stamped entries the reader address answers 429 and stores and appends nothing"; "TC-004: once the session writes the end mark, the server takes it and the reader address refuses everything; the user address works" | PASS |
| FR-010 AC 4 | TC-011 | `recheck-session.test.mjs` | "W17: in the copy path's summary and report forms, not the page path's" | PASS |
| FR-012 AC 1 | TC-006 | `recheck-ids.test.mjs` | "T9, TC-006: …" (the log holds a user entry on the same element and one starting `[recheck] `) | PASS |
| FR-012 AC 2 | TC-006 | `recheck-ids.test.mjs` | "T9, TC-006: …" (one question's `explain` and `note`, a re-ask) | PASS |
| FR-012 AC 3 | TC-006 | `recheck-ids.test.mjs` | "TC-006: a stamped line whose id holds whitespace is left out, so the file stays ids and newlines only" | PASS (CI part; the count run is TC-118's) |
| FR-012 AC 4 | TC-006 | `recheck-ids.test.mjs` | "FR-012 AC 4: with no stamped entry the file is 0 bytes, also over an existing file"; "FR-012 AC 4: an existing file is rebuilt in place, …" | PASS |
| FR-012 AC 7 | TC-002 | `recheck-server.test.mjs` | "TC-002: reader entries are stamped …" (ids appended in store order, none for a user entry); "TC-002: a recheck-ids.txt that is a symlink is not written through; …" | PASS |
| FR-014 AC 1 | TC-010 | `recheck-skill.test.mjs` | "step 2's re-read paragraph is unchanged" | PASS |
| FR-014 AC 2 | TC-010 | `recheck-skill.test.mjs` | "item 4 is 6 lines or fewer and 600 bytes or fewer (150 tokens by bytes / 4), …" | PASS |
| FR-018 AC 1 | TC-010 | `recheck-skill.test.mjs` | "the swap covers no Browser pane and no way to start a reader with no shell" | PASS |
| NFR-003 | TC-010 | `recheck-skill.test.mjs` | as FR-014 AC 2 | PASS |
| NFR-005 | TC-001, TC-004 | `recheck-server.test.mjs` | the W26 test (`127.0.0.1`, `recheck-` plus 32 base64url characters); "TC-004: each listener takes only its own token, the 127.0.0.1 host and its own origin, and both serve the same page and state" | PASS |
| NFR-006 | TC-002, TC-005 | `recheck-server.test.mjs` | "TC-005: … the log is only appended to and keeps mode 0600"; the TC-002 stamp test | PASS |
| NFR-007 | TC-014 | `recheck-skill.test.mjs` | "the repo has no package.json and no installed modules"; "no script reaches an address other than 127.0.0.1, and only flow-images.mjs starts a process, a headless browser"; the workflow unchanged, Node v22.23.5 | PASS |

## 2. Project checks

Each run once on the qa head `c1f8a29`, against `origin/main` at `37dc65b`, three-dot (from the merge base: this branch's changes only).

| Check | Head | Verdict | Evidence |
|---|---|---|---|
| Works on its own (`README.md`, "Rules for every skill here") | `c1f8a29` | PASS | `git archive c1f8a29 skills/design-flow-walkthrough`, alone, into `<scratch>`. From that copy on a cart copy: `recheck-ids.mjs` exit 0, a 0-byte file, `(0 id(s))`; `server.mjs` printed `REVIEW_URL` on line 1 and `READER_URL` on line 2, both `127.0.0.1`; `recheck-task.mjs` with that reader address exit 0, 74 lines; the server stopped, its port not listening (`lsof`). `agents/` holds both readers; no path into another skill |
| Nothing private (same rules) | `c1f8a29` | PASS | The 81 changed files (74 added, 7 modified) and the branch's commit messages, searched for home paths, emails, the owner's company and colleague names, the skills library's name, the owner's agent type names, the count script's name and ticket-like ids. Hits, each read: 2 public docs links holding `/users/` (product research L68-69); the dev plan's L212 names the two other runs by their branch names (runs, not files); the co-author trailer's email. Ids: only this run's FR, NFR, US, ADR, TC, a model name and line ranges. Not checked here: PR text and map data (TC-115, the session's) |
| Tests in the workflow only (Setup, test; `README.md`, Layout) | `c1f8a29` | PASS | `git diff origin/main...c1f8a29 -- .github/` empty: `test.yml` unchanged (pull requests and pushes to `main`, Node 22, `node --test 'tests/**/*.test.mjs'`); no `package.json`; run 48840370714 on Node v22.23.5; no test run here |
| The released change detail's files untouched (Setup, project docs) | `c1f8a29` | PASS | `git diff origin/main...c1f8a29 -- specs/change-detail-on-flagged-boxes.md specs/90-measurement/results.md` empty |

Do not apply: "three things per new skill" (no new skill: `SKILL.md` shows `M`, not `A`); H1-H18 (`live/graph.html` unchanged: `git diff origin/main...c1f8a29` and `git diff origin/main origin/feature/map-recheck` on it are empty).

## 3. Phase 7 runs (the session's)

Copied from the session's record; scratch paths written `<scratch>`, agent type names left out. Head under test: `feature/map-recheck` `6c3b755` (qa branch `92658f0`). Order (by agent-list state): none, copy reader only, both. TC-101 split: step 3 in the copy state, steps 4-6 in the both state.

| TC | Result | Evidence |
|---|---|---|
| TC-117 graph.html unchanged | PASS | `git diff origin/main origin/feature/map-recheck -- live/graph.html` empty; H1-H18 not triggered |
| TC-116 tools line vs live list | PASS | 9 shipped names all exist on this host's Browser pane server (20 tools listed); `computer` has a screenshot action; not granted: javascript_tool, browser_batch, tabs_select, resize_window, read_console_messages, read_network_requests, request_access, preview_start/stop/list/logs |
| TC-114 skill copied alone | PASS | skill folder copied alone to scratch: recheck-ids.mjs wrote the empty file (exit 0), server printed REVIEW_URL and READER_URL, recheck-task.mjs printed 74 lines (exit 0); agents/ holds both files |
| TC-115 privacy search | PASS after fix | 81 changed files: hits only the default port 47800 (pre-existing), uuids, a made-up token, a banned agent type name in tests. PR bodies #39, #41, #42 named agent types in their log lines: replaced by the cleaned phase log lines (edited 2026-12-11). Commit messages clean |
| TC-102 page at the reader's address (no reader) | PASS | scratch server on K, user tab and reader tab in the Browser pane. Step 1: reader-tab explain on `tax` stored with `sender: "recheck"`, id in recheck-ids.txt. Step 2: user-tab explain on `cart_svc` stored without sender, not in the ids file. Step 3: reader-tab "This is wrong" (typed note) and "Use this instead" (empty note) each showed T10's line (with / without "Your note is still here."), stored nothing, printed W27 twice (both `challenge`: the page sends "Use this instead" as a `challenge` with an option id); the typed text in neither the log nor the output. Step 5: after reloads the user tab kept its own view (intro closed, flow filter off), the reader tab showed the default (intro, filter on); user tab stayed on its port. Tab list shows `token=REDACTED` for both tabs |
| TC-106 step 2 (no definitions: no ask) | PASS | the session's agent list held no `recheck-reader` or `recheck-copy-reader` (none ever installed in this session); K copy, server started, step 3's message written (`<scratch>/logs/message-tc106b.md`): its last line is "Say done…", no ask line; 0 subagents, 0 tool calls and 0 files for the recheck (the folder gained only `feedback.ndjson`, which the server creates at start; no recheck-ids.txt). Monitor not armed for this check (no entries expected). No call of another agent type |
| TC-101 step 1-2 (find the types) | NOT FOUND in the worktree | `recheck-copy-reader.md` copied to the worktree's `.claude/agents/`, waited 10 s: Agent call error "Agent type 'recheck-copy-reader' not found" (the session watches the folder above the worktree). Asked the starting session (owner's stand-in) for a yes to copy both files into the project folder's `.claude/agents/`, to be deleted at the end of phase 7 |
| TC-107 steps 1-3 (stand-in ask rule) | PASS (session's own record) | 4 fresh K copies, servers on 47941-47944; step 3's message ended in W1 on each (`<scratch>/logs/message-tc107-{1..4}.md`). Replies "ok", "looks good", an off-topic question: each read as unclear = no; 0 subagents, 0 recheck tool calls, no recheck-ids.txt in any folder, no ask again. Copy 4: the helper's user-tab "Explain this" on cart_svc answered as a user entry (revision 2, 0 pending), no recheck. Copy 1's server restarted on 47941: the address sent again with no ask. Step 4 runs after TC-103 (needs its folder). Weak evidence: the session and the helper are the same session |

**Whole-change code review** (the session's; code-review skill, high, `origin/main...feature` `6c3b755`; 8 findings):
- Fixed in `c1f8a29`: (2) the walk adds "Expand all" before "Fit" (`recheck-task.md`, ux spec rule 4); (4) `SKILL.md` item 3 "then run "4. Handle feedback""; (5) W33 gains `mkdir -p ~/.claude/agents &&` (README, test constant, spec proof).
- To fix after the qa commit: (8) `specs/index.md` "from 006" to "from 011".
- Decided by a run: (6) the copy under `mktemp -d` (the system temp folder here) may prompt the background copy reader: TC-105 records it.
- Kept: (1) the reader acting on the user's tab: an accepted risk, TC-101 step 6 decides; (3) the refusal before the closed check: the reader's tools cannot send a `null` body, and a refused type is refused on a closed review too; (7) the ask keys on the copy reader by design (ADR-008: it is the path every setup has).
