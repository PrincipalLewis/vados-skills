---
title: "Tasks: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/30-architecture/map-recheck-components.md
confidence: Low
---

# Task Breakdown

Inputs: [`../20-product/map-recheck-requirements.md`](../20-product/map-recheck-requirements.md) (each criterion tagged CI, phase 7 run or Phase 9), [`../20-product/map-recheck-spec-proof.md`](../20-product/map-recheck-spec-proof.md) (wordings W1-W33, Q1-Q4, outputs T0-T11, pinned tests), [`../20-product/map-recheck-ux-spec.md`](../20-product/map-recheck-ux-spec.md), [`../20-product/map-recheck-ui-spec.md`](../20-product/map-recheck-ui-spec.md) (the chat outputs' form), [`../30-architecture/`](../30-architecture/index.md), ADR-006 to ADR-010.

Rules for every task:
- One task, one PR into `feature/map-recheck`, reviewed alone by an Architect and a Security reviewer.
- **Done** means the task's CI criteria pass in the repo's `test` workflow (Node 22) on its PR, with every earlier test still passing. Tests never run on a laptop. Phase 7 run criteria are never a task's done; they are listed apart, under "Requirements trace".
- No two tasks change the same file. Each new test file carries its own helpers; none are moved out of `scripts.test.mjs`.
- `live/graph.html`, `live/feedback.mjs`, `live/publish.mjs`, `live/model.mjs`, `live/snapshot.mjs`, `live/page.mjs` and `.github/workflows/test.yml` stay unchanged. No dependency, no `package.json`.
- Examples and fixtures use only the cart model (`references/example-model.json`) and made-up ids, as T9 and T11 do.
- T-007's skill-wide checks bind every task: each path a skill file names resolves inside the skill folder; `.mjs` files import only `node:` modules and files in the skill folder; `references/recheck.md` writes each `subagent_type` value in one fixed form (`…recheck-reader`, `…recheck-copy-reader`, `Explore`).

## Summary

| Metric | Value |
|---|---|
| Total tasks | 7 (S 3, M 2, L 2, XL 0) |
| Critical path length | 4 tasks: T-003 → T-004 → T-006 → T-007 |
| Phase A (MVP) | 4 tasks: P0 on the critical path |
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

| Task | Files (skill paths under `skills/design-flow-walkthrough/`, tests under `tests/design-flow-walkthrough/`) |
|---|---|
| T-001 | `live/server.mjs` (changed); `scripts.test.mjs` (changed: one line); `recheck-server.test.mjs` (new) |
| T-002 | `live/recheck-ids.mjs` (new); `recheck-ids.test.mjs` (new) |
| T-003 | `references/recheck-task.md` (new); `recheck-task-text.test.mjs` (new) |
| T-004 | `live/recheck-task.mjs` (new); `recheck-task-script.test.mjs` (new) |
| T-005 | `agents/recheck-reader.md`, `agents/recheck-copy-reader.md` (new); `.claude-plugin/marketplace.json`, `README.md` (changed); `recheck-agents.test.mjs` (new) |
| T-006 | `references/recheck.md` (new); `recheck-session.test.mjs` (new) |
| T-007 | `SKILL.md` (changed: step 3 item 4); `recheck-skill.test.mjs` (new) |

## Phase A — MVP

### T-003: Write the reader's task template
**Requirements:** FR-002, FR-005, FR-006, FR-007, FR-008, FR-010 (reader side), FR-013 (report form); US-002, US-003, US-004, US-011, US-012
**Component:** `references/recheck-task.md` (ADR-009)
**Complexity:** L
**Dependencies:** none (G1)
**Description:** Two fenced blocks, `recheck-page` and `recheck-copy`, with the placeholders of the data model's ReaderTask and no others (`{pageAddress}`, `{stateAddress}` or `{copyPath}`, `{title}`, `{mode}`, `{flows}`, `{steps}`, `{elements}`, `{cap}`, `{details}`, `{unshown}`). Each block holds the two passes (the copy block one read), Q1-Q4, the entry form W4, the press rules, the cap, the 10 re-read bound and its count, reader rules 1 and 3-6 (rule 2 dropped, ADR-006), the messages table, and the report form A-E (T6) with section E's yes / no / `not said` items. The copy block says use no shell and write nothing (ADR-008, for Explore). The page block says rings may mark the user's own entries, since `pending` carries no `sender` (ui spec, "The reader's page").
**Done (CI):**
- Pinned tests: W4 in both blocks; W6, W7 (both forms), W8; W9, W10 (its 4 forms), W18; W11 in the page block; Q1-Q4 in order in both blocks; the B line form ends with `Re-reads: {n}.` and the bound is 10 re-reads.
- Both blocks exist and use only the listed placeholders. Neither names a script, a folder or a file (no `.mjs`, `.json`, `live/`, `references/`, `recaps/`).
**Review notes:** this text is the reader's only limit for tab use (a new tab in the background, its id on every call, never another tab) and for URLs: the tools are allowed or denied whole (ADR-007). Security reads rules 1 and 3-6 against that.

### T-004: Build the task script with the cap and the counts
**Requirements:** FR-002 (AC 2's construction), FR-007, FR-010, FR-018 (copy path's one path); US-009
**Component:** `live/recheck-task.mjs` (ADR-009; API contracts, "CLI: `live/recheck-task.mjs`")
**Complexity:** M
**Dependencies:** T-003 (G2)
**Description:** `node recheck-task.mjs <folder> <reader-address>` or `<folder> --copy <copy-path>` prints the filled block and nothing else. It reads `model.json` through `snapshot()` from `model.mjs`, as the server does, builds the state address from the reader address, and exports `cap(e)` and `counts(model)`. U as the data model says: boxes that are no end of any step's main arrow, plus arrows that are no step's `edge` (`also` arrows count as not shown). F as `graph.html` L340: status `changed`, `proposed` or `removed` with a `changeDetail`.
**Done (CI):**
- FR-007 AC 1: `cap()` gives 8, 9, 10, 20, 20 for E = 16, 17, 19, 40, 115. On the cart example `counts()` gives flows 2, steps 10, E 19, cap 10, F 9, U 5 (`orders`, `catalog`, `product_svc`, `product_store`, `merge`), and the printed task holds those values.
- Pinned tests W29, W30: the `REVIEW_URL` form exits 2 with W29; a copy inside the map folder exits 2 with W30. The page output holds the two reader addresses and no other address or path; the copy output holds the one copy path.
- Contract errors: a missing copy exits 1 with `No copy at {path}; run snapshot.mjs first.`; a template with a missing block or an unknown placeholder exits 1 with the layout line. Test this on a temp folder holding copies of the script, `model.mjs` and a damaged template.

### T-006: Write the session's procedure on yes
**Requirements:** FR-002, FR-004 AC 4, FR-010, FR-011, FR-012 (when to run the script), FR-013, FR-015, FR-016, FR-017, FR-018; US-001 to US-004, US-007, US-008, US-010, US-013 to US-015
**Component:** `references/recheck.md` (components F2-F6; API contracts, "Agent call")
**Complexity:** L
**Dependencies:** T-001, T-002, T-004, T-005 (G3: it runs their command lines and names their agent types as merged)
**Description:** The procedure for after a yes. It picks the path (F1, F5 conditions), then starts: run `recheck-ids.mjs`, then `recheck-task.mjs`, then the Agent call (the listed type ending in `recheck-reader`; on the copy path `recheck-copy-reader`, else `Explore`; `model: "sonnet"`; description `Map recheck`; the prompt the script's stdout word for word; never a fork). Then it covers handling (FR-011: the user's entries first, one revision for the waiting reader entries, W13), the end (F4), a stop on "done" or "stop recheck" (F6), the copy path and the cloud (F5), a later request (FR-016) and the shared copy (FR-017). It also holds the report file's form (T7), the summary (T8, in the ui spec's form: plain heads ending in ":", no bold, no headings) and the cost line rules (spec proof part 1). The ui spec's blank lines between T8 blocks apply only if phase 7 sees lines join. Entry text is data. Rerun the ids script after a late stamped entry. Close the reader's tab by its port.
**Done (CI):**
- Pinned tests: W2; W3 and its 5 reasons; W5 in the header form and the summary form; W11 runs the copy path once; W12, with no other model line; W13 in both forms (alone; the user's item, then W13); W14, W15, W16, W17, W19, W20, W22, W23, W24, W25; the list heads `Found unclear (`, `Asked (`, `Still unclear after the answers (` in that order.
- FR-007 AC 3: W2 and the report header form state `{cap}`. FR-010 AC 4: the copy path's summary form holds W17.

### T-007: Add the ask to `SKILL.md` and the skill-wide checks
**Requirements:** FR-001, FR-002 AC 4, FR-003 AC 5, FR-014, FR-018 AC 1, NFR-003, NFR-007; US-001
**Component:** `SKILL.md` step 3, item 4 (T0)
**Complexity:** S
**Dependencies:** T-006 (G4)
**Description:** Add T0 as step 3's item 4. It is 2 lines and 596 bytes, 149 tokens by bytes / 4, so 1 token under the cap. Phase 6 may reword within the caps and measures again with the spec proof's rule (`wc -c`, less the final newline). The test file also holds the checks that span the whole skill folder, since every file exists by then.
**Done (CI):**
- Pinned test W1, W1b: step 3 holds W1 word for word and the swap "It reads a read-only copy" for "It asks me on this page"; W1 with the swap equals W1b; each is 25 words or fewer. FR-018 AC 1: the line names "no way to start a reader with no shell".
- FR-014 AC 1: step 2's re-read paragraph equals the text pinned in the test, word for word.
- FR-014 AC 2, NFR-003, measured on content: item 4 is at most 6 lines and at most 600 bytes (150 tokens), and no other line of `SKILL.md` names the recheck. CI has no baseline to diff against, and a measure on content also survives other runs' edits to `SKILL.md`.
- FR-002 AC 4: `SKILL.md` names `references/recheck.md` only in item 4, after the yes, and never names `recheck-task`.
- FR-003 AC 5, as an allowlist: every path a file of the skill folder names resolves inside the skill folder (no other skill; `live/recheck-task.mjs` reaching `references/` passes). The `subagent_type` values in `references/recheck.md` are only `…recheck-reader`, `…recheck-copy-reader` and `Explore`, and `agents/` holds exactly the two reader files.
- NFR-007: the skill's `.mjs` files import only `node:` modules and files in the skill folder; the repo has no `package.json`.

## Phase B — Full Feature

### T-001: Add the reader listener, the stamp and the refusals to the server
**Requirements:** FR-004 AC 1, FR-006 AC 2, FR-009, NFR-005, NFR-006; US-005, US-006
**Component:** `live/server.mjs` (ADR-006, ADR-010; API contracts, "HTTP")
**Complexity:** M
**Dependencies:** none (G1)
**Description:** One request handler serves two listeners on `127.0.0.1`: the user's on the given port, the reader's on port 0, each with its own token (the reader's is `recheck-` plus 24 random bytes in base64url). Only the reader's listener allows just `explain` and `note`: any other type gets 403 with W21 and the W27 line, after the JSON parse and before the closed check, and nothing is stored. Only the reader's listener sets `sender: "recheck"`, after `revision` and before `text`; a body's `sender` is never read. Both listeners are up before `REVIEW_URL` prints; `READER_URL` (W26) is line 2. Host check: today's `127.0.0.1:<any port>` test is kept for both listeners, and the tokens keep them apart (see "Gaps", 3). `scripts.test.mjs` L129 reads the count line at output index 3; it moves to index 4.
**Done (CI):**
- Pinned test W26, and FR-004 AC 1, NFR-005: line 2 matches W26; its port is not line 1's; its token is `recheck-` plus 32 base64url characters.
- Pinned test W21, and FR-006 AC 2, FR-009 AC 2: on the reader's port, `challenge` and `choose` get 403 with W21 word for word and store nothing; on the user's port they get 201. Each token is refused on the other port (403 `Invalid session`).
- FR-006 AC 2, its target half: a reader `explain` or `note` on a target that is not a `node` or `edge` is refused and stores nothing. Today's model check (`server.mjs` L52-54) already refuses it, so this is a test only.
- Pinned test W27: each refused press prints W27 with `challenge`, `choose` or `unknown type`, and the sent text appears in neither output.
- FR-009 AC 1: a reader `explain` or `note` gets 201 and is stored with the stamp. User entries carry no stamp, also when the body sends `sender`. A reader body with another `sender` is still stamped `recheck`.
- FR-009 AC 4 (the stamp's last part, read by `recheck-ids.mjs`, is T-002's): `feedback.mjs pending` prints a stamped entry whole, with `"sender":"recheck"`, and an old line without the stamp as before; `/api/state`'s `pending` carries no `sender`.
- NFR-006: stored keys keep today's order, with `sender` only on reader lines; the file is only appended to.
- The existing tests pass, with the one index change in `scripts.test.mjs`.

### T-002: Build the ids script
**Requirements:** FR-012, FR-009 AC 4 (its last part); US-006
**Component:** `live/recheck-ids.mjs` (ADR-010; API contracts, "CLI: `live/recheck-ids.mjs`")
**Complexity:** S
**Dependencies:** none (G1; its test writes the log by hand, no server)
**Description:** `node recheck-ids.mjs <folder>` reads `feedback.ndjson` with `readFeedback` from `model.mjs`. It writes the ids of the stamped entries to `recheck-ids.txt`, through a temp file and a rename, in `createdAt` order (ties keep log order), with duplicates dropped and `\n` after each id. It prints W28. Exit 2 is the usage line. Exit 1 is not a folder, or a failed write, which leaves the old file in place.
**Done (CI):**
- The pinned test of the ids script (T9) covers FR-012 AC 1 and AC 2. It uses a made-up log: stamped `explain` and `note` entries from one question, a stamped `explain` with no text, a re-ask, a user entry on the same element, a user entry whose text starts `[recheck] `, and lines out of `createdAt` order. The file holds exactly the stamped ids, in order, one a line, with a newline at the end.
- FR-012 AC 3: the file holds only ids and newlines.
- FR-012 AC 4: with no stamped entry, a 0-byte file. An existing file is rebuilt in place, and a second run gives the same bytes.
- Pinned test W28: the count is in the line; with no `feedback.ndjson` the file is empty and the line ends `(0 id(s))`.

### T-005: Ship the two reader definitions, list them in the plugin, add the README line
**Requirements:** FR-003, FR-018; US-005, US-008
**Component:** `agents/recheck-reader.md`, `agents/recheck-copy-reader.md`, `.claude-plugin/marketplace.json`, `README.md` (ADR-007, ADR-008; data models, ReaderDefinition)
**Complexity:** S
**Dependencies:** none (G1)
**Description:** The two files hold the frontmatter of the data model and a body of 3 lines at most. The marketplace entry gains `agents` with `./skills/design-flow-walkthrough/agents/recheck-reader.md` and `…/recheck-copy-reader.md`, and `skills` stays as it is. The README gains W33 under the copy install. The test reads the frontmatter line by line, with no YAML library.
**Done (CI):**
- Pinned tests W31, W32: each `description` word for word. The `tools` lists hold no `Bash`, `PowerShell`, `REPL`, `Monitor`, `Write`, `Edit`, `NotebookEdit`, `Agent` or `SendMessage`, and no MCP server other than the two browser servers. The page reader's `disallowedTools` names both `browser_batch` tools. Neither file has a `memory` field. Both have `model: sonnet`, `background: true` and `omitClaudeMd: true`. The marketplace entry lists both files.
- Pinned test W33: `README.md` holds W33 under the copy install.
**Review note:** the PR description compares the deny list with each browser server's full tool list as the developer's session lists it, and applies the data model's rule (deny what runs page code or commands, uploads or saves files, brings a tab to the front, or asks for access). Candidates seen in this host's list are in "Gaps", 1.

## Phase C — Polish

No task. FR-016 (a later request) and FR-017 (the shared copy) are P2 and are lines of T-006. Their criteria are phase 7 runs.

## Dependency Graph

```
T-003 ──> T-004 ──┐
T-001 ────────────┤
T-002 ────────────┼──> T-006 ──> T-007
T-005 ────────────┘
```

Critical path: T-003 (L) → T-004 (M) → T-006 (L) → T-007 (S). T-001, T-002 and T-005 run beside T-003 and T-004.

## Requirements trace

Every CI criterion belongs to exactly one task. Phase 7 checks the "phase 7 run" criteria on the merged feature branch; they are not a task's done.

| Requirement | CI criteria, task | Built in (phase 7 run criteria checked later) |
|---|---|---|
| FR-001 | - | T-007 (AC 1-6), T-006 |
| FR-002 | AC 4: T-007 | T-004, T-006, T-005 (AC 1-3, 5, 6) |
| FR-003 | AC 5: T-007 | T-005, T-003 (AC 1-4) |
| FR-004 | AC 1: T-001 | T-003, T-006 (AC 2-5) |
| FR-005 | - | T-003, T-004 (AC 1-5) |
| FR-006 | AC 2: T-001 | T-003 (AC 1, 3, 4) |
| FR-007 | AC 1: T-004; AC 3: T-006 | T-003 (AC 2); AC 4 is Phase 9 |
| FR-008 | - | T-003 (AC 1-3); AC 4 is Phase 9 |
| FR-009 | AC 1, 2, 4: T-001 | T-001 (AC 3, a ship gate) |
| FR-010 | AC 4: T-006 | T-006, T-004, T-003 (AC 1-3) |
| FR-011 | - | T-006 (AC 1-6) |
| FR-012 | AC 1-4: T-002 | T-006 (AC 5, 6) |
| FR-013 | - | T-006, T-003 (AC 1-7) |
| FR-014 | AC 1, 2: T-007 | T-006 (AC 3) |
| FR-015, FR-016, FR-017 | - | T-006 (all) |
| FR-018 | AC 1: T-007 | T-005, T-006, T-004 (AC 2, 3) |
| NFR-001, NFR-002, NFR-004, NFR-008 | - | all tasks; NFR-002 is Phase 9 |
| NFR-003, NFR-007 | T-007 | - |
| NFR-005, NFR-006 | T-001 | - |

Pinned tests (spec proof part 3), one owner each: W21, W26, W27 → T-001; ids script, W28 → T-002; W4, W6-W10, W18, Q1-Q4, re-reads, W11's task part → T-003; cap, W29, W30 → T-004; W31-W33 → T-005; W2, W3, W5, W11's session part, W12-W17, W19, W20, W22-W25, list heads → T-006; W1, W1b → T-007.

Measurement plan: no instrumentation task. Its sources are the stamp (T-001), `recheck-ids.txt` (T-002), and `recheck-report.md` with its answers section and cost line (T-006).

## Risk Register

| Task | Risk | Mitigation |
|---|---|---|
| T-001 | UNCERTAIN: the second listener is provisional (ADR-006). Phase 3 tested the stamp on one port, by HTTP only | CI tests both listeners by HTTP; FR-009 AC 3 (a browser at the reader's address) is a phase 7 ship gate |
| T-005 | EXTERNAL: the browser tool names come from one host's lists, not the docs. An allowlisted Browser pane in a subagent has not been run; partial `tools` and the reach of `ToolSearch` are not stated | the deny list is compared in the PR (T-005); an Agent call error runs the copy path (T-006); phase 7 reads the setup (FR-003 AC 1) |
| T-003 | EXTERNAL: the tab and URL limits hold by task text only; Claude in Chrome drives the user's own browser | the deny list removes page code, uploads, front-tab and access tools; rules 1 and 3-6; Security review of the text; phase 7 |
| T-003, T-004 | A placeholder renamed in one file and not the other (ADR-009) | the script refuses an unknown placeholder or a missing block, with a test in T-004 |
| T-006, T-003 | UNCERTAIN: the qa strategy is written alongside this plan and may move a test name; the ui spec (landed) fixes only the chat form and changes no wording | a changed wording lands in the task that owns its pinned test (trace above); phase 6 reads the qa strategy before T-003 and T-006 |
| T-007 | T0 is 4 bytes under its cap; another run may edit step 2 of `SKILL.md` | measure on content after every reword; pin only the re-read paragraph; if another run changes it, rebase and settle with that run's owner |
| T-001, T-005, T-007 | The measure-count and planned-per-variant runs work on the same skill. Today their branches hold nothing beyond `main`, and `main` has not moved on these files | a conflict at the item PR into `main` is settled there; this run keeps out of `graph.html` and `model.mjs` |

## Gaps found in the design

1. **Deny list.** This host's Browser pane server also lists `preview_stop`, `preview_list` and `preview_logs`, and Claude in Chrome lists `list_connected_browsers`. The data model's deny list names none of them, and `preview_stop` stops a process. T-005 applies the rule and records each tool.
2. **No URL limit.** Tools are allowed or denied whole (ADR-007), so "only 127.0.0.1, only your tab" holds by task text. Claude in Chrome acts in the user's own signed-in browser. ADR-007's risks name the tab id, not the URL. This is for the Security reviewer of T-003 and T-005.
3. **Host check.** The API contract reads `Host` is `127.0.0.1:{port}`; `server.mjs` L68 accepts any port. T-001 keeps today's check (no side change), and the tokens keep the listeners apart. The Architect reviewer confirms or asks for the listener's own port.
4. **"Lines added" with no baseline** (FR-014 AC 2, NFR-003). The workflow's checkout has no history to diff against. T-007 measures on content.
5. **"Names no one's own agent types"** (FR-003 AC 5). A public test cannot list the types it forbids. T-007 defines it as an allowlist.
6. **Copy install update.** The README's update lines (remove, clone, copy) do not refresh agent files copied to `~/.claude/agents/` by W33, so an update leaves the old readers. W33 is frozen; this is flagged, not fixed.
7. **`specs/index.md`** needs a `50-dev-plan` row. This phase may not edit that file, so the orchestrator adds it.

## Questions and answers

Automatic mode: no one was asked. Each question a step of the dev-plan skill asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which inputs? | The `map-recheck-` files of `20-product` and `30-architecture`, ADR-006 to ADR-010, the initiative brief (Setup first), and the skill's code, tests, manifest and workflow | the run's task; initiative brief, Setup |
| 1 | `requirements.md`, `components.md` and the rest are missing: run the earlier phases first? | No: they exist under the `map-recheck-` prefix | initiative brief, Setup, output paths |
| 1 | Measurement plan with primary, secondary and guardrail metrics? | Present. No instrumentation task: T-001, T-002 and T-006 write its sources | requirements, "Measurement Plan" |
| 1 | Does every P0 requirement have a component? Any component with no requirement? | Yes to the first (components, "Requirements trace"). The manifest, README line and tests trace to FR-018, FR-003 AC 5 and NFR-007 (ADR-007, ADR-008) | components; ADR-007, ADR-008 |
| 1 | Checkpoint: confirm the scope | Not asked: no human in this run | Automatic mode |
| 2 | Is the granularity right? | One task per PR, each reviewable alone by an Architect and a Security reviewer, with its own tests. ADR-009's template and script are split (prose, then code); `SKILL.md` comes last | the run's task, plan constraints |
| 2 | Ordering: infrastructure, data, logic, API, UI? | No database and no page change. The server and scripts come first, then the reader's texts, then the session's procedure, then the entry line, since each later file names the earlier interfaces | components, "Dependencies run one way" |
| 2 | A DAG and a critical path? | Yes: "Dependency Graph" | this file |
| 2 | Checkpoint: confirm the task list | Not asked: no human in this run | Automatic mode |
| 3 | Estimates from the architecture? Any XL to split? | S/M/L from the components and contracts; no XL | this file |
| 3 | Phases A/B/C? | A: the critical path's P0 tasks. B: the other P0 tasks. P1 criteria (cap, wait bound, ordering) sit inside A tasks. C: no task, as FR-016 and FR-017 are lines of T-006 | user stories, priorities |
| 3 | Tasks needing a user decision or an outside party? | None for phase 6. Outside facts (Claude Code, browser tools) are risk-flagged; phase 7 tests them | components, "Claude Code facts relied on" |
| 3 | Checkpoint: confirm estimates and phases | Not asked: no human in this run | Automatic mode |
| 4 | Where to write? | `specs/50-dev-plan/map-recheck-tasks.md` and a new `index.md`, not `tasks.md`. `specs/index.md` is not edited | initiative brief, Setup; the run's task |
| 4 | What counts as done? | CI-tagged criteria passing in the workflow on the task PR; phase 7 run criteria never | the run's task; requirements, tags |
| 4 | `graph.html` and `SKILL.md`? | `graph.html` unchanged by every task. `SKILL.md` gets T0 only (2 lines, 596 bytes, 149 tokens), in T-007 | the run's task; spec proof T0 |
| 5 | Commit and push to `phase/dev-plan`? | Skipped: the qa and ui skills share this worktree, so the orchestrator commits each skill's files apart | the run's task |
| 6 | Approval? | Reported to the session that started this run; no human approval in this run | Automatic mode |
| - | Telegram notice | Skipped: Telegram is not connected in this session | initiative brief, Setup |
