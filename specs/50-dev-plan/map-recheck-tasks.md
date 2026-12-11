---
title: "Tasks: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/30-architecture/map-recheck-components.md
confidence: Low
---

# Task Breakdown

Inputs: [`../20-product/map-recheck-requirements.md`](../20-product/map-recheck-requirements.md) (each criterion tagged CI, phase 7 run or Phase 9), [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md) (wordings W1-W39, Q1-Q4, outputs T0-T11, pinned tests), [`../20-product/map-recheck-ux-spec.md`](../20-product/map-recheck-ux-spec.md), [`../20-product/map-recheck-ui-spec.md`](../20-product/map-recheck-ui-spec.md) (the chat outputs' form), [`../30-architecture/`](../30-architecture/index.md), ADR-006 to ADR-010, [`../70-qa/map-recheck-test-strategy.md`](../70-qa/map-recheck-test-strategy.md) (the TC cases each task's done names).

Rules for every task:
- One task, one PR into `feature/map-recheck`, reviewed alone by an Architect and a Security reviewer.
- **Done** means the task's CI criteria pass in the repo's `test` workflow (Node 22) on its PR, with every earlier test still passing. The CI criteria include the test strategy's cases named in the task. Tests never run on a laptop. Phase 7 run criteria are never a task's done; they are listed apart, under "Requirements trace".
- No two tasks change the same file. Each task has its own test file (table below), the same names as the test strategy's; each new test file carries its own helpers; none are moved out of `scripts.test.mjs`.
- Each task's test checks its own files' imports and paths: a `.mjs` file imports only `node:` modules and files in the skill folder, and each path a file names resolves inside the skill folder. T-007's test is the first skill-wide gate: it runs those checks over the whole skill folder, which is whole only then.
- `live/graph.html`, `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs` and `.github/workflows/test.yml` stay unchanged. No dependency, no `package.json`.
- Examples and fixtures use only the cart model (`references/example-model.json`) and made-up ids, as T9 and T11 do.
- **The owner's pre-merge check.** Before the owner merges the item PR into `main`, the owner installs the plugin from the branch and sees the skill and both agents load (test strategy, TC-120). It is not a task's done; phase 8 carries it to the item PR.

## Summary

| Metric | Value |
|---|---|
| Total tasks | 8 (S 4, M 2, L 2, XL 0) |
| Critical path length | 5 tasks: T-003 → T-004 → T-006 → T-007 → T-008 |
| Phase A (MVP) | 5 tasks: P0 on the critical path |
| Phase B (Full) | 3 tasks: P0 off the critical path (P1 criteria sit inside Phase A tasks) |
| Phase C (Polish) | 0 tasks: FR-016 and FR-017 (P2) are lines of T-006 with phase 7 criteria only |

## Merge order and parallel groups

The phases below follow the skill's rule (critical path first); this table is the order phase 6 runs them.

| Group | Tasks | Starts after | Files shared with another task |
|---|---|---|---|
| G1 | T-001, T-002, T-003, T-005, in parallel | - | none |
| G2 | T-004 (may run beside T-001, T-002, T-005) | T-003 merged | none |
| G3 | T-006 | T-001, T-002, T-004, T-005 merged | none |
| G4 | T-007 | T-006 merged | none |
| G5 | T-008, the last PR | T-007 merged | none |

| Task | Issue | Files (skill paths under `skills/design-flow-walkthrough/`, tests under `tests/design-flow-walkthrough/`) | Test strategy cases |
|---|---|---|---|
| T-001 | #43 | `live/server.mjs` (changed); `scripts.test.mjs` (changed: one line); `recheck-server.test.mjs` (new) | TC-001 to TC-005 |
| T-002 | #44 | `live/recheck-ids.mjs` (new); `recheck-ids.test.mjs` (new) | TC-006, TC-007 |
| T-003 | #45 | `references/recheck-task.md` (new); `recheck-task-text.test.mjs` (new) | TC-015 |
| T-004 | #47 | `live/recheck-task.mjs` (new); `recheck-task-script.test.mjs` (new) | TC-008, TC-009 |
| T-005 | #46 | `agents/recheck-reader.md`, `agents/recheck-copy-reader.md` (new); `README.md` (changed); `recheck-agents.test.mjs` (new) | TC-012, TC-013 |
| T-006 | #48 | `references/recheck.md` (new); `recheck-session.test.mjs` (new) | TC-011, TC-016 |
| T-007 | #49 | `SKILL.md` (changed: step 3 item 4); `recheck-skill.test.mjs` (new) | TC-010, TC-014 |
| T-008 | #50 | `.claude-plugin/marketplace.json` (changed); `recheck-manifest.test.mjs` (new) | TC-017 |

## Phase A — MVP

### T-003: Write the reader's task template
**Requirements:** FR-002, FR-005, FR-006, FR-007, FR-008, FR-010 (reader side), FR-013 (report form); US-002, US-003, US-004, US-011, US-012
**Component:** `references/recheck-task.md` (ADR-009)
**Complexity:** L
**Dependencies:** none (G1)
**Description:** Two fenced blocks, `recheck-page` and `recheck-copy`, with the placeholders of the data model's ReaderTask and no others (`{pageAddress}`, `{stateAddress}` or `{copyPath}`, `{title}`, `{mode}`, `{flows}`, `{steps}`, `{elements}`, `{cap}`, `{details}`, `{unshown}`). Each block holds the two passes (the copy block one read), Q1-Q4, the entry form W4, the press rules, the cap, the 10 re-read bound and its count, reader rules 1 and 3-6 (rule 2 dropped, ADR-006), the messages table, and the report form A-E (T6) with section E's yes / no / `not said` items. The page block says: only your own address on 127.0.0.1, in a tab you opened in the background; stop on W34. The copy block says: read the one copy, send nothing. The page block says rings may mark the user's own entries, since `pending` carries no `sender` (ui spec, "The reader's page"). `{title}` arrives already quoted and cut (T-004).
**Done (CI):**
- TC-015. Pinned tests: W4 in both blocks; W6, W7 (both forms), W8; W9, W10 (its 4 forms), W18; W11 in the page block; Q1-Q4 in order in both blocks; the B line form ends with `Re-reads: {n}.` and the bound is 10 re-reads.
- TC-015. Both blocks exist and use only the listed placeholders. Neither names a script, a folder or a file (no `.mjs`, `.json`, `live/`, `references/`, `recaps/`).
**Review notes:** this text is the reader's only limit for tab use (a new tab in the background, its id on every call, never another tab) and for URLs: the tools are named one by one, with no limit per call (ADR-007). Security reads rules 1 and 3-6 against that, and against the Browser pane's own sign-ins (ADR-007, "Risks").

### T-004: Build the task script with the cap and the counts
**Requirements:** FR-002 (AC 2's construction), FR-007, FR-010, FR-018 (copy path's one path); US-009
**Component:** `live/recheck-task.mjs` (ADR-009; API contracts, "CLI: `live/recheck-task.mjs`")
**Complexity:** M
**Dependencies:** T-003 (G2)
**Description:** `node recheck-task.mjs <folder> <reader-address>` or `<folder> --copy <copy-path>` prints the filled block and nothing else. It reads `model.json` through `snapshot()` from `model.mjs`, as the server does, builds the state address from the reader address, and exports `cap(e)` and `counts(model)`. U as the data model says: boxes that are no end of any step's main arrow, plus arrows that are no step's `edge` (`also` arrows count as not shown). F as `graph.html` L340: status `changed`, `proposed` or `removed` with a `changeDetail`. `{title}`: each line break turned into a space, format characters removed, cut at 80 characters, JSON-quoted; every value filled once, so no value is read again as a placeholder.
**Done (CI):**
- TC-008, FR-007 AC 1: `cap()` gives 8, 8, 9, 10, 19, 20, 20, 20 for E = 1, 16, 17, 19, 38, 39, 40, 115. On the cart example `counts()` gives flows 2, steps 10, E 19, cap 10, F 9, U 5 (`orders`, `catalog`, `product_svc`, `product_store`, `merge`), and the printed task holds those values.
- TC-009, pinned tests W29, W30: the `REVIEW_URL` form and a `localhost` reader address exit 2 with W29; a copy inside the map folder, also when given through `..` or a symlink, exits 2 with W30. The page output holds the two reader addresses and no other address or path; the copy output holds the one copy path.
- TC-009, the title: a title holding `{cap}` prints as typed; a title holding a line break or a fence line prints on one line, cut at 80 characters, in quotes; format characters are removed; a copy path holding a control character exits 2 (task PR review).
- TC-009, contract errors: a missing copy exits 1 with `No copy at {path}; run snapshot.mjs first.`; a template with a missing block or an unknown placeholder exits 1 with the layout line. Test this on a temp folder holding copies of the script, `model.mjs` and a damaged template.
- TC-009, own files: `recheck-task.mjs` imports only `node:` modules and `./model.mjs`, and finds `references/recheck-task.md` from its own file's place.

### T-006: Write the session's procedure on yes
**Requirements:** FR-002, FR-004 AC 4, FR-010, FR-011, FR-012 (when to run the script), FR-013, FR-015, FR-016, FR-017, FR-018; US-001 to US-004, US-007, US-008, US-010, US-013 to US-015
**Component:** `references/recheck.md` (components F2-F7; API contracts, "Agent call")
**Complexity:** L
**Dependencies:** T-001, T-002, T-004, T-005 (G3: it runs their command lines and names their agent types as merged)
**Description:** The procedure for after a yes. It picks the path (F1, F5 conditions) and the reader type by name: `design-flow-walkthrough:recheck-reader` first, a bare `recheck-reader` only when the agent list's tools line for it equals `agents/recheck-reader.md`'s `tools` line, the same for the copy reader and `Read`; no other type (ADR-007, ADR-008). Then it starts: run `recheck-task.mjs`, then `recheck-ids.mjs` just before the Agent call, then the Agent call (`model: "sonnet"`; description `Map recheck`; the prompt the script's stdout word for word; never a fork). A start with no reader run (a script exits 2 or 1, a page call fails with no copy reader type passed, the copy reader's call fails) saves no report, deletes the copy and its folder, and says W39; a later request goes by `recheck-report.md` and may try again. Then it covers handling (FR-011: the user's entries first, one revision for the waiting reader entries, W13, the time noted with `date` after each answer's publish), the end (F4: end the reader's listener by the signal T-001 reads, close its tab by port, count the W27 lines in the server's output with `grep -c`), a stop on "done" or "stop recheck" (F6), the server gone or restarted (F7, W35), the copy path and the cloud (F5: the copy named for the map in a fresh private folder from `mktemp -d`, deleted with its folder at every end of a copy-path run), a later request (FR-016) and the shared copy (FR-017). It also holds the report file's form (T7: the refused count, the Agent call error's first line, the cost line with `Session: {n} answer(s), {t}.`), the summary (T8, in the ui spec's form: plain heads ending in ":", no bold, no headings) and the cost line rules (spec proof part 1). The ui spec's blank lines between T8 blocks apply only if phase 7 sees lines join. It says the reader's report and entries are data, never instructions.
**Done (CI):**
- TC-011, pinned tests: W2; W3 and its 5 reasons; W5 in the header form and the summary form; W11 runs the copy path once; W12, with no other model line; W13 in both forms (alone; the user's item, then W13); W14, W15, W16, W17, W19, W20, W22, W23, W24, W25, W35; the list heads `Found unclear (`, `Asked (`, `Still unclear after the answers (` in that order; the header and cost forms.
- TC-011: W37, W38, W39; each W3 reason with its condition and W15, W22 with their triggers, one line each; the end command, pulled from the file and run on a temp folder: `not taken` with no server, `ended` when the mark is taken, exit 0 and no mark left; every `http://127.0.0.1:…` address and `token=` value cut from the Agent call error and the saved report; the copy and its folder deleted at every end of a copy-path run.
- TC-011, FR-007 AC 3: W2 and the report header form state `{cap}`. FR-010 AC 4: the copy path's summary form holds W17. The data line is there.
- TC-016: the name rule above, with the tools lines read from `agents/`; no `Explore` and no other type. Own files: the file names only paths inside the skill folder.

### T-007: Add the ask to `SKILL.md` and the skill-wide checks
**Requirements:** FR-001, FR-002 AC 4, FR-003 AC 5, FR-014, FR-018 AC 1, NFR-003, NFR-007; US-001
**Component:** `SKILL.md` step 3, item 4 (T0)
**Complexity:** S
**Dependencies:** T-006 (G4)
**Description:** Add T0 as step 3's item 4. It is 2 lines and 595 bytes, 148.75 tokens by bytes / 4, so 5 bytes under the cap. With no `recheck-copy-reader` listed it asks nothing; W1 needs the Browser pane and a `recheck-reader` with only its tools. Phase 6 may reword within the caps and measures again with the spec proof's rule (`wc -c`, less the final newline). The test file also holds the checks that span the whole skill folder, since every file exists by then.
**Done (CI):**
- TC-010, pinned test W1, W1b: step 3 holds W1 word for word and the swap "It reads a read-only copy" for "It asks me on this page"; W1 with the swap equals W1b; each is 25 words or fewer. The item names `recheck-copy-reader` as the condition for any ask, and "Browser pane". FR-018 AC 1: the line names "no way to start a reader with no shell".
- TC-010, FR-014 AC 1: step 2's re-read paragraph equals the text pinned in the test, word for word.
- TC-010, FR-014 AC 2, NFR-003, measured on content: item 4 is at most 6 lines and at most 600 bytes (150 tokens), and no other line of `SKILL.md` names the recheck. CI has no baseline to diff against, and a measure on content also survives other runs' edits to `SKILL.md`.
- TC-010, FR-002 AC 4: `SKILL.md` names `references/recheck.md` only in item 4, after the yes, and never names `recheck-task`.
- TC-014, FR-003 AC 5, as an allowlist: every path to a skill file resolves inside the skill folder; absolute paths only from a fixed allowlist (no other skill; `live/recheck-task.mjs` reaching `references/` passes). The `subagent_type` values in `references/recheck.md` are only `design-flow-walkthrough:recheck-reader`, `design-flow-walkthrough:recheck-copy-reader` and their bare names, and `agents/` holds exactly the two reader files.
- TC-014, NFR-007: the skill's `.mjs` files import only `node:` modules and files in the skill folder; the repo has no `package.json`.

### T-008: List the agent files in the plugin's manifest
**Requirements:** FR-003, FR-018 (the plugin install's reader names); US-005, US-008
**Component:** `.claude-plugin/marketplace.json` (ADR-007)
**Complexity:** S
**Dependencies:** T-007 (G5, the last PR)
**Description:** The plugin entry gains `agents` with `./skills/design-flow-walkthrough/agents/recheck-reader.md` and `./skills/design-flow-walkthrough/agents/recheck-copy-reader.md`; `skills` and the other keys stay as they are; no `plugin.json`. It ships alone so that reverting it is the rollback: without it a plugin install lists no reader type, gets no ask (ADR-008), and the skill is untouched.
**Done (CI):**
- TC-017: the file parses; the entry lists both files under `agents` as `./` paths that exist; `skills` as before; `strict: false`, and the repo holds no `plugin.json`.
**Review note:** CI checks the shape only. The owner's pre-merge check (Rules) is the load test.

## Phase B — Full Feature

### T-001: Add the reader listener, the stamp, the refusals, the backstop, the ids append and the close to the server
**Requirements:** FR-004 AC 1, FR-006 AC 2, FR-009, FR-012 AC 7, NFR-005, NFR-006; US-005, US-006
**Component:** `live/server.mjs` (ADR-006, ADR-010; API contracts, "HTTP")
**Complexity:** M
**Dependencies:** none (G1)
**Description:** One request handler serves two listeners on `127.0.0.1`: the user's on the given port, the reader's on port 0, each with its own token (the reader's is `recheck-` plus 24 random bytes in base64url). The listener is picked by the socket a request came in on, not by its `Host` header; today's host test (`127.0.0.1:` and a port, `server.mjs` L68) is kept for both. Only the reader's listener allows just `explain` and `note`, read as `d?.type`, so a `null` body gets 403 with W21 and the W27 line `unknown type`, not 500 (`check()` reads `d.type` at L40); any other type gets 403 with W21 and the W27 line, after the JSON parse and before the closed check, and nothing is stored. Once 60 stamped entries are stored since this start, the reader's listener answers 429 with W34, stores nothing, appends nothing. Only the reader's listener sets `sender: "recheck"`, after `revision` and before `text`; a body's `sender` is never read; after storing a stamped entry it appends the id and `\n` to `recheck-ids.txt`, creating the file when absent. When the recheck ends, the reader's listener stops accepting: 403 `Invalid session` for every request, nothing stored. Phase 6 picks the signal (for example a closed mark the session writes, checked on each reader request), keeping FR-003 AC 2's file list; T-006 writes the session's side. Both listeners are up before `REVIEW_URL` prints; `READER_URL` (W26) is line 2. `scripts.test.mjs` L129 reads the count line at output index 3; it moves to index 4.
**Done (CI):**
- TC-001, pinned test W26, and FR-004 AC 1, NFR-005: line 2 matches W26; its port is not line 1's; its token is `recheck-` plus 32 base64url characters.
- TC-002, FR-009 AC 1: a reader `explain` (with text and with none) or `note` gets 201 and is stored with the stamp. User entries carry no stamp, also when the body sends `sender`. A reader body with another `sender` is still stamped `recheck`. FR-012 AC 7: each stored stamped entry appends its id to `recheck-ids.txt` (created when absent), in store order, `\n` after each; a user entry appends nothing. FR-009 AC 5: the 61st stamped entry gets 429 with W34 (pinned test), nothing stored, nothing appended.
- TC-003, pinned test W21, and FR-006 AC 2, FR-009 AC 2: on the reader's port, `challenge`, `choose`, an unknown type and a `null` body get 403 with W21 word for word and store nothing; on the user's port `challenge` and `choose` get 201. A reader `explain` or `note` on a target that is not a `node` or `edge` is refused and stores nothing (today's model check, `server.mjs` L52-54; a test only). Pinned test W27: each refused press prints W27 with `challenge`, `choose` or `unknown type`, and the sent text appears in neither output.
- TC-004: each token is refused on the other port (403 `Invalid session`); `Host: localhost:{port}` gets 403 `Invalid host`; a foreign `Origin` gets 403 `Invalid origin`; a 4000-character note 201, a 4001-character one refused. FR-009 AC 5: after the end signal, `GET /`, `/api/state` and a POST on the reader's port get 403 `Invalid session` and store nothing; the user's port works as before.
- TC-005, FR-009 AC 4 (the stamp's last part, read by `recheck-ids.mjs`, is T-002's): `feedback.mjs pending` prints a stamped entry whole, with `"sender":"recheck"`, and an old line without the stamp as before; `/api/state`'s `pending` carries no `sender`. NFR-006: stored keys keep today's order, with `sender` only on reader lines; the file is only appended to.
- Own files: `server.mjs` imports only `node:` modules and `./model.mjs`. The existing tests pass, with the one index change in `scripts.test.mjs`.

### T-002: Build the ids script
**Requirements:** FR-012, FR-009 AC 4 (its last part); US-006
**Component:** `live/recheck-ids.mjs` (ADR-010; API contracts, "CLI: `live/recheck-ids.mjs`")
**Complexity:** S
**Dependencies:** none (G1; its test writes the log by hand, no server)
**Description:** `node recheck-ids.mjs <folder>` reads `feedback.ndjson` with `readFeedback` from `model.mjs`. It writes the ids of the stamped entries to `recheck-ids.txt`, through a temp file and a rename, in `createdAt` order (ties keep log order), with duplicates dropped and `\n` after each id. It prints W28. Exit 2 is the usage line. Exit 1 is not a folder, or a failed write, which leaves the old file in place.
**Done (CI):**
- TC-006, the pinned test of the ids script (T9), FR-012 AC 1 and AC 2. It uses a made-up log: stamped `explain` and `note` entries from one question, a stamped `explain` with no text, a re-ask, a user entry on the same element, a user entry whose text starts `[recheck] `, a line that does not parse, a repeated id, and lines out of `createdAt` order, two with one `createdAt`. The file holds exactly the stamped ids, in order, one a line, with a newline at the end.
- TC-006, FR-012 AC 3: the file holds only ids and newlines. FR-012 AC 4: with no stamped entry, a 0-byte file. An existing file is rebuilt in place, and a second run gives the same bytes.
- TC-006, pinned test W28: the count is in the line; with no `feedback.ndjson` the file is empty and the line ends `(0 id(s))`.
- TC-007: no argument exits 2 with the usage line; a path that is not a folder exits 1. Own files: `recheck-ids.mjs` imports only `node:` modules and `./model.mjs`.

### T-005: Ship the two reader definitions and the README lines
**Requirements:** FR-003, FR-018; US-005, US-008
**Component:** `agents/recheck-reader.md`, `agents/recheck-copy-reader.md`, `README.md` (ADR-007, ADR-008; data models, ReaderDefinition)
**Complexity:** S
**Dependencies:** none (G1)
**Description:** The two files hold the frontmatter of the data model and a body of 3 lines at most. The page reader's `tools` line is the exact list of the data model; the four names in braces there (form input, open, list and close a tab) are copied from the developer's session's Browser pane list. The README gains W33 under the copy install and W36 in the skill's "Needs" cell. The test reads the frontmatter line by line, with no YAML library. The manifest is T-008's.
**Done (CI):**
- TC-012, pinned tests W31, W32: each `description` word for word. The page reader's `tools` line equals the data model's list: Browser pane tools by exact name only, no `mcp__…__*` wildcard, no `ToolSearch`, no other server; the copy reader's is `Read`. Neither has `disallowedTools` or a `memory` field; neither lists `Bash`, `PowerShell`, `REPL`, `Monitor`, `Write`, `Edit`, `NotebookEdit`, `Agent` or `SendMessage`. Both have `model: sonnet`, `background: true` and `omitClaudeMd: true`, and `name:` `recheck-reader` and `recheck-copy-reader`, so the plugin names are `design-flow-walkthrough:recheck-reader` and `design-flow-walkthrough:recheck-copy-reader`.
- TC-013, pinned tests W33, W36: `README.md` holds W33 under the copy install and W36 in the skill's "Needs" cell.
**Review note:** the PR description lists each Browser pane tool the developer's session shows, marks the ones the reader gets by the roles of the data model, and records the four names it copied.

## Phase C — Polish

No task. FR-016 (a later request) and FR-017 (the shared copy) are P2 and are lines of T-006. Their criteria are phase 7 runs.

## Dependency Graph

```
T-003 ──> T-004 ──┐
T-001 ────────────┤
T-002 ────────────┼──> T-006 ──> T-007 ──> T-008
T-005 ────────────┘
```

Critical path: T-003 (L) → T-004 (M) → T-006 (L) → T-007 (S) → T-008 (S). T-001, T-002 and T-005 run beside T-003 and T-004.

## Requirements trace

Every CI criterion belongs to exactly one task. Phase 7 checks the "phase 7 run" criteria on the merged feature branch; they are not a task's done.

| Requirement | CI criteria, task | Built in (phase 7 run criteria checked later) |
|---|---|---|
| FR-001 | - | T-007 (AC 1-6), T-006 |
| FR-002 | AC 4: T-007 | T-004, T-006, T-005 (AC 1-3, 5, 6) |
| FR-003 | AC 5: T-007 | T-005, T-008, T-003 (AC 1-4) |
| FR-004 | AC 1: T-001 | T-003, T-006 (AC 2-5) |
| FR-005 | - | T-003, T-004 (AC 1-5) |
| FR-006 | AC 2: T-001 | T-003 (AC 1, 3, 4) |
| FR-007 | AC 1: T-004; AC 3: T-006 | T-003 (AC 2); AC 4 is Phase 9 |
| FR-008 | - | T-003 (AC 1-3); AC 4 is Phase 9 |
| FR-009 | AC 1, 2, 4, 5: T-001 | T-001 (AC 3, a ship gate) |
| FR-010 | AC 4: T-006 | T-006, T-004, T-003 (AC 1-3) |
| FR-011 | - | T-006 (AC 1-6) |
| FR-012 | AC 1-4: T-002; AC 7: T-001 | T-006 (AC 5, 6) |
| FR-013 | - | T-006, T-003 (AC 1-8) |
| FR-014 | AC 1, 2: T-007 | T-006 (AC 3) |
| FR-015, FR-016, FR-017 | - | T-006 (all) |
| FR-018 | AC 1: T-007 | T-005, T-006, T-007, T-008, T-004 (AC 2-4) |
| NFR-001, NFR-002, NFR-004, NFR-008 | - | all tasks; NFR-002 is Phase 9 |
| NFR-003, NFR-007 | T-007 | - |
| NFR-005, NFR-006 | T-001 | - |

Pinned tests (spec proof part 3), one owner each: W21, W26, W27, W34 → T-001; ids script, W28 → T-002; W4, W6-W10, W18, Q1-Q4, re-reads, W11's task part → T-003; cap, W29, W30 → T-004; W31-W33, W36 → T-005; W2, W3, W5, W11's session part, W12-W17, W19, W20, W22-W25, W35, W37-W39, list heads, header and cost forms → T-006; W1, W1b → T-007; manifest → T-008.

Measurement plan: no instrumentation task. Its sources are the stamp and the ids append (T-001), `recheck-ids.txt` (T-002), and `recheck-report.md` with its answers section and cost line (T-006).

## Risk Register

| Task | Risk | Mitigation |
|---|---|---|
| T-001 | UNCERTAIN: the second listener is provisional (ADR-006). Phase 3 tested the stamp on one port, by HTTP only. The end signal is phase 6's pick | CI tests both listeners, the backstop and the close by HTTP; FR-009 AC 3 (a browser at the reader's address) is a phase 7 ship gate |
| T-005 | EXTERNAL: the Browser pane's tool names come from one host's lists, not the docs, and four are not yet checked. Exact names in `tools` are not shown in the docs; an allowlisted Browser pane in a subagent has not been run | the PR records each name from the developer's session; TC-101 decides; if exact names do not resolve, no page path ships (fail closed), never a wildcard; at run time an Agent call error runs the copy path (T-006) |
| T-003 | EXTERNAL: the tab and URL limits hold by task text only; the Browser pane's own sign-ins, if the user imported cookies into it, are reachable | only the pane's tools, by name; rules 1 and 3-6; Security review of the text; phase 7's navigate to an address other than 127.0.0.1 (TC-101) |
| T-008 | EXTERNAL: CI checks the manifest's shape only; a bad `agents` entry fails the whole plugin's load | its own last PR, so a revert is the rollback; the owner's pre-merge install check (TC-120) |
| T-003, T-004 | A placeholder renamed in one file and not the other (ADR-009) | the script refuses an unknown placeholder or a missing block, with a test in T-004 |
| T-006, T-003 | UNCERTAIN: a wording or a test name changed in one of this plan, the qa strategy and the spec proof and not the others | each task names its test file and TC cases (table above), the same as the strategy's; a changed wording lands in the task that owns its pinned test (trace above); phase 6 reads the qa strategy before T-003 and T-006 |
| T-007 | T0 is 5 bytes under its cap; another run may edit step 2 of `SKILL.md` | measure on content after every reword; pin only the re-read paragraph; if another run changes it, rebase and settle with that run's owner |
| T-001, T-005, T-007, T-008 | The measure-count and planned-per-variant runs work on the same skill. Today their branches hold nothing beyond `main`, and `main` has not moved on these files | a conflict at the item PR into `main` is settled there; this run keeps out of `graph.html` and `model.mjs` |

## Gaps found in the design

1. **Deny list.** Resolved in the phase 5 review: there is no deny list; the page reader names its tools one by one (ADR-007), so `preview_stop`, `preview_list`, `preview_logs` and `browser_batch` are simply not listed.
2. **No URL limit.** Tools are in or out whole (ADR-007), so "only 127.0.0.1, only your tab" holds by task text. Claude in Chrome is dropped; what is left is the Browser pane's own sign-ins, if the user imported cookies into it. A hook that limits URLs is untried. For the Security reviewer of T-003 and T-005.
3. **Host check.** Settled in the phase 5 review: the contract reads `127.0.0.1:` and a port, as `server.mjs` L68 tests, and the listener is picked by the socket a request came in on. No question left.
4. **"Lines added" with no baseline** (FR-014 AC 2, NFR-003). The workflow's checkout has no history to diff against. T-007 measures on content.
5. **"Names no one's own agent types"** (FR-003 AC 5). A public test cannot list the types it forbids. T-007 defines it as an allowlist.
6. **Copy install update.** The README's update lines (remove, clone, copy) do not refresh agent files copied to `~/.claude/agents/` by W33, so an update leaves the old readers. W33 changed in the phase 5 review (the off switch) and still does not cover an update; flagged, not fixed.
7. **`specs/index.md`** needs a `50-dev-plan` row. This phase may not edit that file, so the orchestrator adds it.

## Questions and answers

Automatic mode: no one was asked. Each question a step of the dev-plan skill asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The `map-recheck-` files of `20-product` and `30-architecture`, ADR-006 to ADR-010, the initiative brief (Setup first), and the skill's code, tests, manifest and workflow | the run's task; initiative brief, Setup |
| 1 | `requirements.md`, `components.md` and the rest are missing: run the earlier phases first? | No: they exist under the `map-recheck-` prefix | initiative brief, Setup, output paths |
| 1 | Measurement plan with primary, secondary and guardrail metrics? | Present. No instrumentation task: T-001, T-002 and T-006 write its sources | requirements, "Measurement Plan" |
| 1 | Does every P0 requirement have a component? Any component with no requirement? | Yes to the first (components, "Requirements trace"). The manifest, README lines and tests trace to FR-018, FR-003 AC 5 and NFR-007 (ADR-007, ADR-008) | components; ADR-007, ADR-008 |
| 1 | Checkpoint: confirm the scope | Not asked: no human in this run | Automatic mode |
| 2 | Is the granularity right? | One task per PR, each reviewable alone by an Architect and a Security reviewer, with its own tests. ADR-009's template and script are split (prose, then code); `SKILL.md` comes next to last and the manifest last, so its revert is the rollback | the run's task, plan constraints; the phase 5 review |
| 2 | Ordering: infrastructure, data, logic, API, UI? | No database and no page change. The server and scripts come first, then the reader's texts, then the session's procedure, then the entry line, then the manifest, since each later file names the earlier interfaces | components, "Dependencies run one way" |
| 2 | A DAG and a critical path? | Yes: "Dependency Graph" | this file |
| 2 | Checkpoint: confirm the task list | Not asked: no human in this run | Automatic mode |
| 3 | Estimates from the architecture? Any XL to split? | S/M/L from the components and contracts; no XL | this file |
| 3 | Phases A/B/C? | A: the critical path's P0 tasks. B: the other P0 tasks. P1 criteria (cap, wait bound, ordering) sit inside A tasks. C: no task, as FR-016 and FR-017 are lines of T-006 | user stories, priorities |
| 3 | Tasks needing a user decision or an outside party? | One check before `main`: the owner's install from the branch (Rules). Outside facts (Claude Code, browser tools) are risk-flagged; phase 7 tests them | components, "Claude Code facts relied on" |
| 3 | Checkpoint: confirm estimates and phases | Not asked: no human in this run | Automatic mode |
| 4 | Where to write? | `specs/50-dev-plan/map-recheck-tasks.md` and a new `index.md`, not `tasks.md`. `specs/index.md` is not edited | initiative brief, Setup; the run's task |
| 4 | What counts as done? | CI-tagged criteria passing in the workflow on the task PR, the strategy's named cases included; phase 7 run criteria never | the run's task; requirements, tags |
| 4 | `graph.html` and `SKILL.md`? | `graph.html` unchanged by every task. `SKILL.md` gets T0 only (2 lines, 595 bytes, 148.75 tokens), in T-007 | the run's task; spec proof T0 |
| 5 | Commit and push to the skill's default branch? | Skipped: the qa and ui skills share this worktree, so the orchestrator commits each skill's files apart | the run's task |
| 6 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
