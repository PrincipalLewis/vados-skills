---
title: "Tasks: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12: tasks T-009 to T-013; phase 5 panel; phase 5 probe 2)
source: specs/30-architecture/map-recheck-components.md
confidence: Low
---

# Task Breakdown

Two parts. **First pass**, T-001 to T-008: done, merged into `feature/map-recheck` (issues in the table below); its sections are kept as written, and the table's last column says which later task changes each. **Requirement change 2026-12-12**, T-009 to T-013: the second part, [below](#requirement-change-2026-12-12-tasks-t-009-to-t-013). Where the two parts differ, the second wins.

Inputs: [`../20-product/map-recheck-requirements.md`](../20-product/map-recheck-requirements.md) (each criterion tagged CI, phase 7 run or Phase 9), [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md) (wordings W1-W39, Q1-Q4, outputs T0-T11, pinned tests), [`../20-product/map-recheck-ux-spec.md`](../20-product/map-recheck-ux-spec.md), [`../20-product/map-recheck-ui-spec.md`](../20-product/map-recheck-ui-spec.md) (the chat outputs' form), [`../30-architecture/`](../30-architecture/index.md), ADR-006 to ADR-010, [`../70-qa/map-recheck-test-strategy.md`](../70-qa/map-recheck-test-strategy.md) (the TC cases each task's done names).

Rules for every task:
- One task, one PR into `feature/map-recheck`, reviewed alone by an Architect and a Security reviewer.
- **Done** means the task's CI criteria pass in the repo's `test` workflow (Node 22) on its PR, with every earlier test still passing. The CI criteria include the test strategy's cases named in the task. Tests never run on a laptop. Phase 7 run criteria are never a task's done; they are listed apart, under "Requirements trace".
- No two tasks change the same file. Each task has its own test file (table below), the same names as the test strategy's; each new test file carries its own helpers; none are moved out of `scripts.test.mjs`.
- Each task's test checks its own files' imports and paths: a `.mjs` file imports only `node:` modules and files in the skill folder, and each path a file names resolves inside the skill folder. T-007's test is the first skill-wide gate: it runs those checks over the whole skill folder, which is whole only then.
- `live/graph.html`, `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs` and `.github/workflows/test.yml` stay unchanged. No dependency, no `package.json`.
- Examples and fixtures use only the cart model (`references/example-model.json`) and made-up ids, as T9 and T11 do.
- **The owner's pre-merge check (removed 2026-12-12).** Before the owner merges the item PR into `main`, the owner installs the plugin from the branch and sees the skill and both agents load. It is not a task's done; phase 8 carries it to the item PR. Removed 2026-12-12 with TC-120: the manifest goes back to `main`'s (TC-017, TC-117), so no install check is left.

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

| Task | Issue | Files (skill paths under `skills/design-flow-walkthrough/`, tests under `tests/design-flow-walkthrough/`) | Test strategy cases | Status |
|---|---|---|---|---|
| T-001 | #43 | `live/server.mjs` (changed); `scripts.test.mjs` (changed: one line); `recheck-server.test.mjs` (new) | TC-001 to TC-005 | done; unchanged by the change |
| T-002 | #44 | `live/recheck-ids.mjs` (new); `recheck-ids.test.mjs` (new) | TC-006, TC-007 | done; unchanged by the change |
| T-003 | #45 | `references/recheck-task.md` (new); `recheck-task-text.test.mjs` (new) | TC-015 | done; changed by T-009 |
| T-004 | #47 | `live/recheck-task.mjs` (new); `recheck-task-script.test.mjs` (new) | TC-008, TC-009 | done; changed by T-009 |
| T-005 | #46 | `agents/recheck-reader.md`, `agents/recheck-copy-reader.md` (new); `README.md` (changed); `recheck-agents.test.mjs` (new) | TC-012, TC-013 | done; superseded by T-012 (files removed) and T-013 (README cell) |
| T-006 | #48 | `references/recheck.md` (new); `recheck-session.test.mjs` (new) | TC-011, TC-016 | done; changed by T-011 |
| T-007 | #49 | `SKILL.md` (changed: step 3 item 4); `recheck-skill.test.mjs` (new) | TC-010, TC-014 | done; changed by T-013 (item 4) and, in its test file, by T-009, T-011, T-012 |
| T-008 | #50 | `.claude-plugin/marketplace.json` (changed); `recheck-manifest.test.mjs` (new) | TC-017 | done; superseded by T-012 |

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
| T-005 | EXTERNAL: the Browser pane's tool names come from one host's lists, not the docs, and four are not yet checked. Exact names in `tools` are not shown in the docs; an allowlisted Browser pane in a subagent has not been run | the PR records each name from the developer's session; the record check (TC-122) decides (TC-101 removed 2026-12-12); if exact names do not resolve, no page path ships (fail closed), never a wildcard; at run time an Agent call error runs the copy path (T-006) |
| T-003 | EXTERNAL: the tab and URL limits hold by task text only; the Browser pane's own sign-ins, if the user imported cookies into it, are reachable | only the pane's tools, by name; rules 1 and 3-6; Security review of the text; phase 7's record check of every `navigate` address (TC-122) |
| T-008 | EXTERNAL: CI checks the manifest's shape only; a bad `agents` entry fails the whole plugin's load | its own last PR, so a revert is the rollback; TC-017 and TC-117 (TC-120 removed 2026-12-12) |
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

# Requirement change 2026-12-12: tasks T-009 to T-013

Inputs: requirements, "Requirement change 2026-12-12" and "Review changes" (rerun R1-R11, the probe line); spec proof (W1-W49 less the removed, Q1-Q6, T0-T11, part 3's pinned tests); ux spec, "Interaction design"; [`../30-architecture/`](../30-architecture/index.md) (components, "What goes, what stays, what is new"; data models; API contracts; [`map-recheck-reader-task-draft.md`](../30-architecture/map-recheck-reader-task-draft.md)); ADR-011 to ADR-015, with ADR-006, ADR-009 and ADR-010 kept; the skill's code and tests on `feature/map-recheck`. The plants (`../70-qa/map-recheck-plants/`) and the gate are phase 7's: no task here.

## Rules for the change's tasks

- One task, one PR into `feature/map-recheck`, reviewed alone by an Architect and a Security reviewer.
- **Done** means the task's CI criteria pass in the repo's `test` workflow (Node 22) on its PR, with the whole suite green: the workflow runs every test on every PR, so each task leaves every test file passing. Tests never run on a laptop. Phase 7 run criteria are never a task's done ("Requirements trace").
- Tasks share a file only in a chain, merged one after another, never in parallel: `recheck-skill.test.mjs` (T-009, T-010, T-011, T-012, T-013) and `README.md` (T-012, T-013). Each edits only the checks its task names, rebased on the last merged one.
- Unchanged: `live/graph.html` (ADR-013; the hand checks H1-H18 are not triggered), `live/server.mjs`, `live/recheck-ids.mjs`, `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs`, `.github/workflows/test.yml`, and the tests `recheck-server.test.mjs`, `recheck-ids.test.mjs`, `scripts.test.mjs`. No dependency, no `package.json`.
- Examples and fixtures use only the cart model (`references/example-model.json`) and made-up ids.
- Between T-009 and T-013 the feature branch's recheck does not run end to end (the session file and the task script change in different PRs). Phase 7 starts after T-013.
- TC ids are the test strategy's, revised beside this plan with these test file names (table below). Done criteria also name the spec proof's pinned rows and FR criteria.
- The owner's pre-merge install check (first part's rules) has no agent file to load now; the test strategy removes it with TC-120: the manifest goes back to `main`'s (TC-017, TC-117).

## Summary

| Metric | Value |
|---|---|
| Total tasks | 5 (S 2, M 1, L 2, XL 0) |
| Critical path length | 4 tasks: T-009 → T-011 → T-012 → T-013 |
| Phase A (MVP) | 4 tasks: P0 on the critical path |
| Phase B (Full) | 1 task: T-010, P0 off the critical path |
| Phase C (Polish) | 0 tasks: FR-016 and FR-017 (P2) are lines of T-011 |

## What goes

| What goes | Where today | Pins that go with it | Task |
|---|---|---|---|
| The page reader's agent file | `agents/recheck-reader.md` | W31; its tools, model and name checks (`recheck-agents.test.mjs`) | T-012 |
| The copy reader's agent file | `agents/recheck-copy-reader.md` | W32; its `Read` check | T-012 |
| The manifest's `agents` entry | `.claude-plugin/marketplace.json` | "lists both reader files under `agents`", "name is its file stem" (`recheck-manifest.test.mjs`) | T-012 |
| The W33 install line | `README.md`, under the copy install | W33 (`recheck-agents.test.mjs`) | T-012 |
| The "Needs" cell's Claude Code version (W36) | `README.md`, skills table | W36 (`recheck-agents.test.mjs`, deleted by T-012) | T-013 writes the new cell |
| The check that `agents/` holds the two files | `recheck-skill.test.mjs` | that check | T-012 |
| The agent and README tests | `recheck-agents.test.mjs` | the whole file | T-012 |
| `--copy`, its inside check (W30), its control-character refusal and usage form | `live/recheck-task.mjs` | W30 and the copy tests (`recheck-task-script.test.mjs`); the `LINES_OK` line of the inside check (`recheck-skill.test.mjs`) | T-009 |
| The state address, `{stateAddress}` | `live/recheck-task.mjs`, `references/recheck-task.md` | "holds the two reader addresses" | T-009 |
| Pass 1, the `recheck-copy` block, W7's and W10's copy forms | `references/recheck-task.md` | the two-block and copy-block tests (`recheck-task-text.test.mjs`) | T-009 |
| The copy path (section 3), its report and summary forms, the cloud note, W3 and its 5 reasons, W17, W11 running the copy path | `references/recheck.md` | W3, W17, copy delete, W11 copy run (`recheck-session.test.mjs`) | T-011 |
| The reader type rules, W37, W38, the Claude Code version line | `references/recheck.md` | the type, tools-line, W37, W38 tests; the four names in `TYPES` (`recheck-skill.test.mjs`) | T-011 |
| W1b's swap, the `recheck-copy-reader` condition, the shell line | `SKILL.md` step 3 item 4 | W1b, swap, condition and shell tests (`recheck-skill.test.mjs`) | T-013 |

## Merge order and parallel groups

The phases below follow the skill's rule (critical path first); this table is the order phase 6 runs them.

| Group | Tasks | Starts after | Files shared with another task |
|---|---|---|---|
| G6 | T-009, then T-010 (built beside T-009, merged after it) | - | `recheck-skill.test.mjs` (allowlist lines: T-009's two, T-010's one) |
| G7 | T-011 | T-009, T-010 merged | `recheck-skill.test.mjs` (T-009, T-010, T-012, T-013) |
| G8 | T-012 | T-011 merged | `recheck-skill.test.mjs`; `README.md` (T-013) |
| G9 | T-013, the last PR | T-012 merged | `recheck-skill.test.mjs`; `README.md` |

| Task | Issue | Files (skill paths under `skills/design-flow-walkthrough/`, tests under `tests/design-flow-walkthrough/`) | Pinned rows (spec proof part 3) | Test strategy cases |
|---|---|---|---|---|
| T-009 | #61 | `references/recheck-task.md`, `live/recheck-task.mjs` (changed); `recheck-task-text.test.mjs`, `recheck-task-script.test.mjs` (changed); `recheck-skill.test.mjs` (changed: two allowlist lines) | W4, W45, W46; W6-W8; W9, W10, W18; W11 (task part); Q1-Q6; W42, F form; W43, W44; E form; re-reads, press call; cap; W29 | TC-008, TC-009, TC-015 |
| T-010 | #62 | `live/recheck-folder.mjs` (new); `recheck-folder.test.mjs` (new); `recheck-skill.test.mjs` (changed: one allowlist line) | W48 (the script's part) | TC-018 |
| T-011 | #63 | `references/recheck.md` (changed); `recheck-session.test.mjs` (changed); `recheck-skill.test.mjs` (changed: the `subagent_type` check) | W2, W5, W12, W13, W14, W15, W16, W19, W20, W22-W25, W35, W39, W41 (session part), W47, W48 (session form), W49; list heads; header and cost forms | TC-011, TC-020; TC-014's `subagent_type` row |
| T-012 | #64 | `agents/recheck-reader.md`, `agents/recheck-copy-reader.md`, `recheck-agents.test.mjs` (deleted); `.claude-plugin/marketplace.json`, `README.md`, `recheck-manifest.test.mjs`, `recheck-skill.test.mjs` (changed) | manifest | TC-017; TC-013's "no line copies agent files"; TC-014's "no `agents/` folder" |
| T-013 | #65 | `SKILL.md` (changed: step 3 item 4); `README.md` (changed: the "Needs" cell, the reach line and the recheck-files line); `recheck-skill.test.mjs` (changed) | W1, W40; Removed 2026-12-12 | TC-010, TC-019; TC-013's "Needs" cell, reach line and recheck-files line; TC-014's other rows, as today |
| T-014 | #72 | `references/recheck-task.md` (changed: rules 2 and 4, the side panel's scroll, walk step 3), `references/recheck.md` (changed: section 7, step 4); `recheck-task-text.test.mjs`, `recheck-session.test.mjs` (changed) | W44; W35's report (an entry never answered) | TC-011, TC-015 |
| T-015 | #74 | `references/recheck-task.md` (changed: the placement-fault paragraph, Waiting, walk step 6), `references/recheck.md` (changed: section 9's `{how it went}`); `recheck-task-text.test.mjs`, `recheck-session.test.mjs` (changed) | none changed; the draft's changes 14-19; the summary's `{how it went}` (a late answer that changed text) | TC-011, TC-015 |
| T-016 | #76 | `live/recheck-depth.mjs` (new), `references/recheck.md` (changed: section 4, step 0; section 6's opening; section 8's sent-back lines and cost line); `recheck-depth.test.mjs` (new), `recheck-session.test.mjs` (changed) | W50, W51, W52 | TC-011, TC-021 |
| T-017 | #79 | `references/recheck-task.md` (changed: walk steps 3 and 5 count arrows lit beside a step), `references/recheck.md` (changed: section 8's cost line after a send-back takes the last notice); `recheck-task-text.test.mjs`, `recheck-session.test.mjs` (changed) | none changed; the draft's changes 20-21 | TC-011, TC-021 |

Issues: opened when phase 6 starts the task, as in the first part.

## Phase A — MVP

### T-009: Replace the reader's task with the draft's one block, and fill its new values
**Requirements:** FR-002 (AC 2 by construction), FR-003 AC 6, FR-004 AC 6 (task side), FR-005, FR-006, FR-007 AC 1, FR-008, FR-013 (the report form A-F), FR-019 AC 2 (the F form); US-002 to US-005, US-016, US-018
**Component:** `references/recheck-task.md`, `live/recheck-task.mjs` (ADR-009 with one block, ADR-011, ADR-012, ADR-014; data models, ReaderTask and Counts; API contracts, "CLI: `live/recheck-task.mjs`")
**Complexity:** L
**Dependencies:** none (G6)
**Description:** One task, since the script refuses a template it does not know (`blocks()` exits 1 on a missing block or an unknown placeholder) and `recheck-task-script.test.mjs` runs the real script on the real template.
- Template: one fenced block, `recheck-page`, holding the block under "The task" in `specs/30-architecture/map-recheck-reader-task-draft.md` word for word. It already holds the nine changes listed there under "Changed after the probe": changes 1-6 run by phase 5's second probe (ADR-014's amendment), among them walk step 3 reads each other arrow a step lights, a loop by its line, with its change detail; walk step 5 zooms in first and clicks each group by its header name and each unnumbered arrow's line; "Asking" asks a layout problem on a box or arrow with "Ask / comment" and `layout: `, within the cap. Changes 7-9 came after probe 2 and no probe ran them (ADR-014, "Amendment after probe 2"): "Asking" asks about each point within the cap, and lists one in C as `not asked` only when it cannot be tied to one box or arrow, or past the cap; the opening count sentence says an arrow that only lights up beside a step's own arrow counts among the elements no step shows; C's mark list ends `No other mark is used.` The `recheck-copy` block, pass 1 and the state address go. Text outside the block names no script, folder or file.
- Script: fills `{pageAddress}`, `{flowAddresses}`, `{title}`, `{mode}`, `{flows}`, `{steps}`, `{elements}`, `{cap}`, `{details}`, `{unshown}`, `{views}`, once each; keeps `{what happened}` (W11) as written. `{flowAddresses}`: one line a flow, in model order, `- "{flow title}": {pageAddress}#flow={flow id}`, the id URL-encoded, the flow title cleaned, cut and quoted as `{title}`. `counts()` gains `views` = steps + flows. `cap()` stays (ADR-014 rule 3). `--copy`, `{stateAddress}`, W30, the control-character refusal and the inside check go; the usage line names only `<review-folder> <reader-address>`. The template path line stays as the skill-wide check reads it.
- `recheck-skill.test.mjs`: one `ABSOLUTE_OK` line for `references/recheck-task.md`'s `/api/` (a banned address in W44, not a file); the `LINES_OK` line of the removed inside check goes.
**Done (CI):**
- `recheck-task-text.test.mjs`, pinned rows: W4, W45 (the entry form and its layout form; `layout: ` after the place in A, B and C); W46 in A, C and F with the place `Only this flow (`, and not asked, C's mark `not asked: page layout`; W6, W7, W8; W9, W10 in its 4 forms (`: page layout` added), W18; W11; Q1-Q6 in order, Q1-Q4 at each place, Q5-Q6 at each view; W42 and the F form (`F. Layout`, `<flow title> <step number>`, `<flow title> at Fit (zoom <z>%)`, `clear`, `not seen: `, `Views looked at: `); W43 and W44 word for word, in the rules; rule 3's tool names as the block gives them; the E form (`- Tools used: `, each tool with its count); the B line names the press's call after the button and ends `Re-reads: <n>.`, its layout form holds `Looked again: `, and the wait is two `wait` calls of 10 s, one after the other, before each re-read, at most 10 re-reads.
- `recheck-task-text.test.mjs`: the file holds one block, `recheck-page`, and no `recheck-copy`; its placeholders are exactly the eleven filled ones and `{what happened}`; the block's text for each change the draft lists under "Changed after the probe", word for word; no `/api/state`, no `.mjs`, `.json`, `live/`, `references/` or `recaps/`.
- `recheck-task-script.test.mjs`, the cap row and FR-007 AC 1: `cap()` gives 8, 8, 9, 10, 19, 20, 20, 20 for E = 1, 16, 17, 19, 38, 39, 40, 115; on the cart `counts()` gives flows 2, steps 10, E 19, cap 10, F 9, U 5, V 12, and the printed task holds those values and the two lines `- "Open the cart": {address}#flow=main` and `- "Tax unavailable": {address}#flow=degraded`.
- `recheck-task-script.test.mjs`, W29: the `REVIEW_URL` form, a `localhost` address and a short token exit 2 with W29; the output holds the reader's page address and its `#flow=` forms and no other address or path; `<folder> --copy <path>` exits 2 with the usage line.
- `recheck-task-script.test.mjs`, the title and flow titles: `{cap}` and `$&` print as typed; a line break or a fence line prints on one line, cut at 80 characters; format characters are removed before the cut; a double quote cannot end the quoted title early; a flow id that needs it is URL-encoded.
- `recheck-task-script.test.mjs`, contract errors: a missing block, a second block, an unknown or a missing placeholder exit 1 with the layout line (a temp folder holding copies of the script, `model.mjs` and a damaged template); a model with faults exits 1. Own files: imports only `node:` modules and `./model.mjs`.
- The whole suite green, `recheck-skill.test.mjs` with its two allowlist lines.
**Review notes:** the reviewer diffs the shipped block against the draft's: no change. Security reads rules 1-7 against ADR-011, "What nothing catches".

### T-011: Rewrite the session's procedure for one general-purpose reader on the live page
**Requirements:** FR-001 AC 2-4, AC 6 (a yes or later request), FR-002, FR-003 AC 2 (when the check runs), FR-004 AC 3, AC 4, FR-007 AC 3, FR-011, FR-012 AC 5, AC 6, FR-013, FR-015, FR-016, FR-017, NFR-009 (the shipped check); US-001 to US-004, US-006, US-007, US-010, US-013 to US-015, US-017
**Component:** `references/recheck.md` (components F1-F7; API contracts, "Agent call" and "Session to user"; ADR-011, ADR-012, ADR-015)
**Complexity:** L
**Dependencies:** T-009 (the script's command line; `recheck-skill.test.mjs`), T-010 (the skill-wide check resolves each `.mjs` name a doc gives under `live/`, so `recheck-folder.mjs` must exist) (G7)
**Description:** The procedure after a yes or a later request, one path:
- **Check** (F1, FR-016): `recheck-report.md` there: say a recheck ran, name the file, run nothing. The ask key: tools named `mcp__Claude_Browser__…` in the session's list, loaded or deferred, and not a cloud session (ADR-012); else the whole reply is W40 with its reason, and nothing runs, no file. The ids file does not decide (a failed start or W41 leaves it with no report).
- **Start** (F2): on a server whose reader address has ended (the end mark holds for that server start: after W41 or any earlier recheck on it), first a server restart by the skill's own start step, and the new address to the user before the reader starts. Then `recheck-task.mjs <folder> <READER_URL>`; once it succeeds, `recheck-ids.mjs` (it rebuilds the ids file from every stamp in the log), `recheck-folder.mjs before <folder>` (it prints `List: <path>`, kept as a literal); from then on count each `publish.mjs` run that succeeds. The publish count, the own paths and the server's output file (the server runs with `run_in_background`) stay literals too in the session's context: no shell variable crosses calls. The Agent call as the API contracts give it: `general-purpose`, `model: "sonnet"`, `Map recheck`, the script's stdout word for word, in the background, never a fork. Then W2. A failed start (a script exits 2 or 1, the Agent call fails): no report; no `after` when a script failed; when the Agent call failed, the reader's address ended, then `recheck-ids.mjs` and `after` (phase 6 panel); the list deleted, W39 with the error cut as today, and W49 after it when that check found other changes.
- **While it reads** (F3, FR-011): the user's entries first; an `explain` on the target; a text fix, or for a W45 question a layout change (boxes moved by `x`, `y`, or a text shortened); waiting reader entries in one revision; the `revisionNote` starts with W13 (the user's item first when it answers both); a note that moves a box ends `reload the page to see it on the full map; "Only this flow" does not show it` (T4); `date` after each publish; per question, text changed, `layout changed: {what moved}`, or no change. Drafts go outside the map folder, or are named to `after` as the session's own paths (components, "Risks").
- **The page did not open** (F5, FR-004 AC 4): the reader's last message is W11: end the reader's address, close its tab, `recheck-ids.mjs`, `after`, delete the list, post W41; no report, no other reader. W41's `{what happened}` names the cause, `no browser tool` when the reader had none, within W41's cap; its "ask again" holds, since a later request starts with the restart above.
- **The end** (F4): the end mark (the end command as today), close any tab on the reader's port (its Browser tools loaded with `ToolSearch` first when they are deferred), `recheck-ids.mjs`, `recheck-folder.mjs after <folder> <publishes> --server-output <file> <own paths>`, each a literal, delete the list at the path `before` printed, the refused count by `grep -c`, answer waiting entries, save the report (T7: the path line ends `Refused presses: {n}. Folder check: {result}.`, W48, `not run` on exit 2; the counts line ends `Views looked at: {v} of {V}.`; the cost line; W12; W5; the report word for word, addresses and `token=` values cut; `## Answers` with `layout changed` lines), then T8 (W14 with no path; W23, or W49 when the check found other changes, with no restore step after it, since the session cannot tell what changed; the three lists, a layout answer reading `answered; layout changed`; W47; W5; the cost line; report and W24; at most 27 lines).
- **Stopped** (F6) and **server gone** (F7): as today, with `after` (F7 too: the list is found by the folder), the tab close as at the end, W19 for A, C and F, `Views looked at: not given.` and `Looked at: not given.`
- `after` always gets `--server-output` with the server's output file: without it the `FEEDBACK` match and the ids rule are skipped.
- `references/recheck.md`'s line saying `recheck-ids.mjs` "writes the empty" ids file is corrected: it rebuilds the file from every stamp in the log.
- Goes: everything in "What goes" for this file.
**Done (CI):**
- `recheck-session.test.mjs`, pinned rows: W2 (with `{cap}`); W5 in the report header and the summary; W12, the only model line; W13 in both forms, and the box-move note's ending (T4); W14 with no path; W15, W16, W19 (A, C and F), W20, W22, W23, W24, W25; W35 in place of the summary; W39 on the failed-start line, with the address and `token=` cut and `Agent call error: not shown.`; W41 after W11, the address ended, no report, no other reader, its `{what happened}` W11's; W47 after the three lists, and its stopped form; W48 right after `Refused presses: {n}.` with its three forms; W49 as the second line in W23's place; the list heads in order; the header and cost forms (`Refused presses: {n}.`, `Views looked at: {v} of {V}.`, `Session: {n} answer(s), {t}.`).
- `recheck-session.test.mjs`, FR-016 AC 3, FR-001 AC 6: W40's frame and both reasons as the reply to a yes or a later request without the ask key, with nothing run. FR-007 AC 3: W2 and the header form state `{cap}`.
- `recheck-session.test.mjs`, order: on an ended reader address, the server restart and the new address before the reader starts; the task script, the ids file, `before`, the Agent call; `after` once the address has ended and the ids file is rebuilt, before the report, given the publish count, the server's output file and the own paths, with no `mktemp` and no shell variable carried from one command to another; the list deleted at every end and on a failed start; before each tab close, the `ToolSearch` load of the Browser tools when deferred; no restore step after W49. The Agent call: `general-purpose`, `"sonnet"`, `Map recheck`, word for word, never a fork.
- `recheck-session.test.mjs`, as today: the end command pulled from the file and run on a temp folder (`not taken` with no server, `ended` when the mark is taken, exit 0, no mark left); the data line; reader text that looks like file content left out; the file names only paths inside the skill folder. None of W3, W17, W37, W38, no copy form, no `agents/` path, no reader type name.
- `recheck-skill.test.mjs`: the only `subagent_type` value in the skill is `general-purpose`, in `references/recheck.md`; outside it no file names an agent type (the check as today). The whole suite green.
**Review notes:** Security reads the data line, the address cut and the folder check's place against ADR-011, "What nothing catches".

### T-012: Remove the agent files and what they brought
**Requirements:** FR-003 AC 5; FR-010 and FR-018 (removed); US-005
**Component:** `agents/`, `.claude-plugin/marketplace.json`, `README.md` (ADR-011, superseding ADR-007 and ADR-008)
**Complexity:** S
**Dependencies:** T-011 (the old session file names `agents/…` and its test reads their tools lines; `recheck-skill.test.mjs`) (G8)
**Description:** Delete both agent files and `recheck-agents.test.mjs`; drop the plugin entry's `agents` key, the other keys as they are; drop the README line W33. The "Needs" cell is T-013's.
**Done (CI):**
- `recheck-manifest.test.mjs`, the manifest row: the file parses; the entry lists `skills` as before and no `agents` key; `strict: false` and the other keys as before; the repo holds no `plugin.json`. The README names no agent file and no copy into an agents folder.
- `recheck-skill.test.mjs`, FR-003 AC 5: the skill folder has no `agents/` folder.
- The whole suite green.
**Review note:** the manifest is the only plugin-load change; reverting this PR brings the files back, unused.

### T-013: Put the new ask in `SKILL.md` and the README's "Needs" cell
**Requirements:** FR-001 (W1, W40), FR-002 AC 4, FR-014 AC 1, AC 2, NFR-003, NFR-007 (the skill-wide checks); US-001, US-017
**Component:** `SKILL.md` step 3, item 4 (T0; ADR-012); `README.md`, the skills table's "Needs" cell (components, "README "Needs" cell") and the two `Map recheck: ` lines, the reach line and the recheck-files line (ADR-011, "Risks")
**Complexity:** S
**Dependencies:** T-012 (`README.md`, `recheck-skill.test.mjs`) (G9, the last PR)
**Description:** Item 4 becomes T0 as the spec proof gives it: 2 lines, 578 bytes, 144.5 tokens by bytes / 4. The cell reads `Node.js; the map recheck needs the Claude desktop app's Browser pane`. The README gains two lines, in ADR-011's words. The recheck-files line: `Map recheck: the map folder's recheck files (recheck-report.md, feedback.ndjson) may quote your own instruction files, memory and review addresses; keep them out of commits and shares.` (the reader loads the instruction files and memory, and its report and notes land in `recheck-report.md` and `feedback.ndjson`). A review ruling adds the reach line, so the user knows before any yes how far the reader can reach (ADR-011, "What nothing catches"): `Map recheck: the reader is a subagent that holds all of your session's tools (shell, files, web, MCP servers, anything that sends); it is told to use only the Browser pane, and nothing blocks the rest. It can read your review token and post as you. After the run, a check reports changes in the map folder only; it does not undo them and sees nothing elsewhere.` No doc sets their place in the README; the test finds each anywhere there. No chat wording changes. It ships last: reverting it is the rollback, since the old item 4 asks only when `recheck-copy-reader` is listed, and nothing ships one after T-012.
**Done (CI):**
- `recheck-skill.test.mjs`, the W1, W40 row: item 4 holds W1 word for word and W40's frame with both reasons; W1 and each filled W40 are 25 words or fewer; the item names `mcp__Claude_Browser__`, and no agent type, `recheck-copy-reader` or swap.
- `recheck-skill.test.mjs`, as today: FR-014 AC 1, step 2's re-read paragraph unchanged; FR-014 AC 2 and NFR-003, the item at most 6 lines and 600 bytes, and no other line names the recheck; FR-002 AC 4, `references/recheck.md` named only in item 4, after the yes, no `recheck-task`, no task line.
- `recheck-skill.test.mjs`, the "Removed 2026-12-12" row: `SKILL.md`, `references/recheck.md` and `references/recheck-task.md` hold none of W1b, W3, W17, W30-W33, W36-W38, no `recheck-copy` block, no `--copy`, no state address and none of the four reader type names (the `agents/` part is T-012's check).
- `recheck-skill.test.mjs`: the README's "Needs" cell for the skill is the line above, word for word, with no Claude Code version; the README holds the reach line and the recheck-files line above, each word for word with its `Map recheck: ` prefix, on one line. The skill-wide checks as today (imports, paths, allowlists, file types, no `package.json`, 127.0.0.1 only).

## Phase B — Full Feature

### T-010: Build the folder check script
**Requirements:** FR-003 AC 2, NFR-009 (the shipped check), FR-013 (W48's line); US-005
**Component:** `live/recheck-folder.mjs` (ADR-015; data models, FolderList; API contracts, "CLI: `live/recheck-folder.mjs`")
**Complexity:** M
**Dependencies:** none for its build (G6); it merges after T-009, since both add a line to `recheck-skill.test.mjs`'s allowlists
**Description:** `before <folder>` writes FolderList (every file under the folder, recursively, with size and SHA-256; a symlink as its target, never followed; `model.json`'s `revision`) to a fixed path outside the folder, found from the folder's real path: the OS temp folder, `recheck-folder-<first 12 hex of the SHA-1 of the real path>.json`; it prints `listed {n} file(s)`, then `List: <path>`. `after <folder> <publishes> [--server-output <file>] [own-path...]` finds the same list itself, so no shell variable crosses calls. It applies ADR-015's rules; accepted names and own paths pass only when absent or a regular file; with `--server-output`, each added `feedback.ndjson` line must match its `FEEDBACK <id> …` line in that file (id, type, target, and option when present), else `OTHER changed feedback.ndjson`, and the ids in `recheck-ids.txt` must equal, as a set, every stamped id in the log (the listed lines' and the added ones'), else `OTHER changed recheck-ids.txt`. It prints one `OTHER {added|changed|removed} {path}` line per other change, in path order, then W48's line; exit 0 clear, 1 with other changes, 2 on the usage line, `{folder} is not a folder`, `The list must be outside the map folder.`, a server output file that is missing, a link, not a regular file or over 4 MiB, or a missing, unreadable or foreign list (`The list is not a folder list.`), with the last line `Folder check: not run.`. It reads only the folder, the list and the server's output file; only `before` writes, the list. The session deletes the list at the path `before` printed.
**Done (CI):**
- `recheck-folder.test.mjs`, W48 (the script's part of its row): on a scratch copy of the cart folder, `before`, then only the session's and the server's changes (2 publishes with `revision` + 2, entries appended to `feedback.ndjson` and `--server-output` holding their `FEEDBACK <id>` lines, `recheck-ids.txt` holding the stamped ones, `.watching` added and removed, a named own path changed): `Folder check: clear.`, exit 0; the same with a stamp already in the listed log, its id kept in `recheck-ids.txt` beside the new one. One file added by hand: `OTHER added {path}` and `Folder check: 1 other change(s), first {path}.`, exit 1.
- `recheck-folder.test.mjs`, each rule alone gives an `OTHER` line and exit 1: `model.json` changed with 0 publishes, or with `revision` off by one; a `feedback.ndjson` line edited or dropped, or an added line that is not a valid entry; with `--server-output`, an added line whose id no `FEEDBACK` line holds, or whose target differs from its `FEEDBACK` line (`OTHER changed feedback.ndjson`), or `recheck-ids.txt` not equal, as a set, to every stamped id in the log, a stamp of the listed lines included (`OTHER changed recheck-ids.txt`); a file removed; a file changed and not named; `.recheck-ended` or a `.model-*.tmp` left; a symlink pointed elsewhere; `recheck-report.md` added (phase 6 panel: the session saves it only after `after`); `recheck-report.md`, `.watching` or an own path made a link. Lines in path order; `{k}` counts them; `first` is the first, a shown path cut to 80 characters, U+2028 and U+2029 escaped.
- `recheck-folder.test.mjs`, the list's place: `before` prints `List: <path>`, a file in the OS temp folder named from the SHA-1 of the folder's real path; the same folder given through `..` or a symlink gives the same path; `after` finds it with no list argument.
- `recheck-folder.test.mjs`, exit 2: no arguments; a path that is not a folder; a list that is not a folder list; `<publishes>` not a whole number; an unreadable, linked or over 4 MiB `--server-output` file; no list (no `before`, or the list deleted) or an unreadable one, with the last line `Folder check: not run.`. `after` changes no byte of the folder or the list.
- Own files: imports only `node:` modules and `./model.mjs`. `recheck-skill.test.mjs` gains one `LINES_OK` line for the script's one line that names the temp folder (its skill-wide check fails any other); no quoted `'..'` or `'/'` (`/` joins by `path.posix`).

## Phase C — Polish

No task. FR-016 (a later request) and FR-017 (the shared copy) are lines of T-011; their criteria are phase 7 runs.

## Dependency Graph

```
T-009 ──┐
        ├──> T-011 ──> T-012 ──> T-013
T-010 ──┘
(T-010 merges after T-009: one shared test file)
```

Critical path: T-009 (L) → T-011 (L) → T-012 (S) → T-013 (S). T-010 (M) is built beside T-009 and merges after it (one shared allowlist file). T-012 and T-013 are serial for their shared files, not for their logic.

## Requirements trace

Every CI criterion of the change belongs to exactly one task; the first part's owners stand for what the change leaves alone.

| Requirement | CI criteria, task | Built in (phase 7 run criteria checked later) |
|---|---|---|
| FR-001 | - | T-013 (AC 1, 6: the ask, W40), T-011 (AC 2-4, 6: a yes or a later request) |
| FR-002 | AC 4: T-013 | T-009, T-011 (AC 1-3, 5, 6) |
| FR-003 | AC 5: T-012; AC 6: T-009 | T-010, T-011 (AC 2); T-009 (AC 3, 4, 7, 8, by the task text) |
| FR-004 | AC 1: T-001 (unchanged) | T-011 (AC 3, 4), T-009 (AC 2, 5, 6) |
| FR-005, FR-008 | - | T-009 (all ACs); depth and wait from ADR-014 |
| FR-006 | AC 2: T-001 (unchanged); AC 6's form: T-009 | T-009 (AC 1, 3-6) |
| FR-007 | AC 1: T-009; AC 3: T-011 | T-009 (AC 2); AC 4 is Phase 9 |
| FR-009, NFR-005, NFR-006 | T-001 (unchanged) | - |
| FR-010, FR-018 | removed: T-009, T-011, T-012, T-013 take their parts out ("What goes") | - |
| FR-011, FR-015, FR-016, FR-017 | - | T-011 (all ACs) |
| FR-012 | AC 1-4: T-002; AC 7: T-001 (both unchanged) | T-011 (AC 5, 6) |
| FR-013 | the forms: T-011 (header, summary), T-009 (A-F) | T-011, T-009 (AC 1-10) |
| FR-014 | AC 1, 2: T-013 | T-011 (AC 3) |
| FR-019 | AC 2's form: T-009 | T-009 (AC 1-4) |
| FR-020 | - | phase 7: the plants in `../70-qa/map-recheck-plants/`, the gate; no task |
| NFR-001 | - | phase 7, against ADR-014's limits (15 min, 506 calls, 16 min end to end: the larger of the two probes', with a layout cycle estimated from measured parts) |
| NFR-003, NFR-007 | T-013 (NFR-007 for the new script: T-010) | - |
| NFR-009 | - | T-010, T-011 (the shipped check); phase 7 (the record) |
| NFR-002, NFR-004, NFR-008 | - | all tasks; NFR-002 is Phase 9 |

Pinned tests (spec proof part 3), one owner each: W21, W26, W27, W34 → T-001 (done, unchanged); ids script, W28 → T-002 (done, unchanged); W4, W45, W46, W6-W8, W9, W10, W18, W11 (task part), Q1-Q6, W42 and F form, W43, W44, E form, re-reads and press call, cap, W29 → T-009; W48 (script part) → T-010; W2, W5, W12, W13, W14, W15, W16, W19, W20, W22, W23, W24, W25, W35, W39, W41 (session part), W47, W48 (session form), W49, list heads, header and cost forms → T-011; manifest → T-012; W1, W40, Removed 2026-12-12 → T-013.

Measurement plan: no instrumentation task. Its sources are the stamp and the ids append (T-001), `recheck-ids.txt` (T-002), and `recheck-report.md`: its answers with `layout changed` lines and its folder check line (T-011, T-010).

## Risk Register

| Task | Risk | Mitigation |
|---|---|---|
| T-009 | UNCERTAIN: of the task's nine changes after the first probe, changes 1-6 ran only in the second probe (ADR-014's amendment) and changes 7-9, after it, in no probe | each change pinned word for word; before the gate, phase 7 reads the walk depth on a probe copy (test strategy, TC-128): a shortfall is fixed in the task text and run again on a probe copy, never a gate copy; the gate is one run, no rerun to pass (FR-020) |
| T-009 | EXTERNAL: rule 3 names the Browser pane's tools, which no doc lists (ADR-012) | the names the probe's record holds; phase 7 reads every gate run's record |
| T-009, T-011, T-013 | UNCERTAIN: a wording or test file named differently here, in the test strategy and in the spec proof | the strategy uses these file names (checked when it landed); pinned rows by wording id; phase 6 reads the strategy before T-009 and T-011 |
| T-009, T-010, T-011, T-012, T-013 | one shared test file, `recheck-skill.test.mjs` | the chain order; each edits only the checks it names, rebased on the last merged |
| T-010 | the check sees only the map folder; a reader with a shell could change the list at its fixed path, or post with the user's token to the user's port, which the server logs like any user entry, so the check calls it clear | accepted (ADR-011, "What nothing catches"; ADR-015); phase 7's record check, and in gate runs any unstamped entry fails the run |
| T-011 | the session must count its publishes and name its own writes; a miss shows as an `OTHER` line | a false alarm, never a hidden change: W49 sends the user to it; phase 7 runs the check on both gate runs |
| T-012 | copy installs that ran W33 keep two agent files nothing calls | flagged (gaps) |
| T-013 | a rename of the pane's tools turns every ask into W40 (ADR-012); T0 is 22 bytes under its cap; the measure-count and planned-per-variant runs edit `SKILL.md` and `README.md` | fails closed; measure on content; a conflict at the item PR into `main` is settled there |

## Gaps found in the design

1. **Listing tabs.** Closed after the phase 5 panel: FR-003 AC 7 and decision "Limits" name list tabs (`tabs_context`), as W43 does (ADR-012). T-009 ships W43 as the spec proof gives it.
2. **T0's size.** FR-014 AC 2 says T0 measures 599 bytes; the spec proof's T0 is 578 after phase 5's reword. T-013 follows the spec proof; the 600 cap holds either way.
3. **W40's first reason.** The ux spec has "no browser tool that can open the map's page"; the spec proof has "no Browser pane to open the map's page" (ADR-012). The spec proof's frozen wording wins.
4. **"No agent type name"** in the "Removed 2026-12-12" row: the session file must name `general-purpose` (FR-002 AC 1, ADR-011). T-013 reads it as none of the four reader type names.
5. **Rows split across two files:** W11 (task file, T-009) and W41 (session file, T-011); W48 (script, T-010; session form, T-011).
6. **Old agent copies.** Copy installs that copied the agent files keep them in their agents folder; nothing says to remove them. Flagged, not fixed.
7. **The "Needs" cell** is a design note, not a frozen wording; T-013 pins it so a change is seen.
8. **TC-013 in two files.** Two tasks change `README.md`, so its "no line copies agent files" sits in `recheck-manifest.test.mjs` (T-012) and its "Needs" cell, reach line and recheck-files line in `recheck-skill.test.mjs` (T-013); the test strategy names both files.
9. **W40 on a yes, with 0 tool calls.** FR-001 AC 6 and FR-016 AC 3 count 0 tool calls when a yes or a later request meets no Browser pane. T0 sends every yes to `references/recheck.md`, whose check gives W40, so reading that file is one call. T-011 puts the check first; phase 7 rules whether that read counts. T0 has 22 bytes left if it must say "W40 again" itself.

## Questions and answers

Automatic mode: no one was asked. Each question a step of the dev-plan skill asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The revised requirements, spec proof and ux spec; the architecture files, the task draft, ADR-011 to ADR-015; the plants; the skill's code and tests | the run's task; initiative brief, Setup |
| 1 | `requirements.md`, `components.md` and the rest are missing: run the earlier phases first? | No: they exist under the `map-recheck-` prefix | initiative brief, Setup, output paths |
| 1 | Measurement plan? | Present, with a layout row from the answers section. No instrumentation task: T-011 writes the `layout changed` lines and the folder check line | requirements, "Measurement Plan" |
| 1 | Does every P0 requirement have a component? Any component with no requirement? | Yes to the first (components, "Requirements trace"). `recheck-folder.mjs` traces to FR-003 AC 2 (ADR-015), the "Needs" cell to FR-001 (phase 5 question 6). Listing tabs: closed (gap 1) | components; ADR-015 |
| 1 | Checkpoint: confirm the scope | Not asked: no human in this run | Automatic mode |
| 2 | Is the granularity right? | One PR each, cut by what the tests tie together: the template and its script are one task (the script refuses a template it does not know); the agent files go after the session file (its test reads them); `SKILL.md` goes last, so reverting it is the rollback | the code on `feature/map-recheck`; the run's task |
| 2 | Ordering: infrastructure, data, logic, API, UI? | No database, no page change. The reader's task and the new script first, then the session's procedure, then the removals, then the entry line | components, "Dependencies" column |
| 2 | A DAG and a critical path? | Yes: "Dependency Graph" | this file |
| 2 | Checkpoint: confirm the task list | Not asked: no human in this run | Automatic mode |
| 3 | Estimates from the architecture? Any XL to split? | S/M/L from the components, contracts and the code they change; no XL | this file |
| 3 | Phases A/B/C? | A: the critical path's P0 tasks. B: T-010. C: none; FR-016 and FR-017 are lines of T-011 | user stories, priorities |
| 3 | Tasks needing a user decision or an outside party? | None before phase 7. A failed pass line at the gate goes to the owner (FR-020 AC 6), not a task | requirements, FR-020 |
| 3 | Checkpoint: confirm estimates and phases | Not asked: no human in this run | Automatic mode |
| 4 | Where to write? | This file, revised in place: the first part kept as done, this part added; its row in `index.md` | the run's task |
| 4 | What counts as done? | CI criteria passing in the workflow on the task PR, the whole suite green; phase 7 run criteria never | the run's task; requirements, tags |
| 4 | `graph.html`, `server.mjs`? | Unchanged (ADR-013; components, "Unchanged") | ADR-013; components |
| 5 | Commit and push to the skill's default branch? | Skipped: other skills share this worktree, so the session commits each skill's files apart | the run's task |
| 6 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
