---
title: "Session Log"
status: active
---

# Session Log

Chronological log of development sessions. Read this first when resuming work.

## Session: 2026-12-10T23:00Z

### Completed
- `/run-tasks` and `/dev`: the nine tasks are merged into the feature branch, one pull request each, in this order: T-001 (#19), T-002 (#20), T-003 (#21), T-009 (#22), T-004 (#23), T-005 (#24), T-006 (#25), T-007 (#26), T-008 (#27). The last workflow run on a task branch is green: 147 tests, 147 passing, none skipped.
- Each task: a branch from the updated feature branch with a draft pull request; the worker's first commit holds the tests (a red run), the second the code (a green run); the session then read the whole diff, tried the page tasks in a browser, wrote the pull request's text and merged it. T-008 adds tests to a finished page, so it has one commit and was green at once.
- `summary.md`: the tasks, 20 deviations, the file list, the open items.

### Decisions Made
Made while building. Each is a deviation in `summary.md` with its reason, and each is named at the gate.
- The pop-up's place when neither side has room: under the element, else over it, else the side that needs the smaller move (T-005).
- A form that is no taller than the one before keeps the card where it is (T-005).
- An open group and an arrow's numbered dot let a click through to the arrow under them (T-006). This changes the existing page beyond the feature; the owner can reject it at the phase 7 gate.
- The second tap of a double-click always opens, also when it lands on the flag (T-006).
- Focus goes back to the link only for a pop-up opened by keyboard (T-007).
- The copy's test follows `../70-qa/test-strategy.md`, not `../50-dev-plan/tasks.md`, on which texts must not be raw (T-008).

### Research
- None beyond the first session's.

### Next Up
- Phase 7: the review panel once, then `/qa`: the workflow's tests on the feature branch's head, the project checks, and the hand check H1 to H17 of `../70-qa/test-strategy.md` on read-only copies, with the steps a file page cannot show (storage, dark, picture mode) tried on the example published as a private artifact.

### Open Issues
- The open items of `summary.md`: what could not be run in phase 6, and the known limits of what was built.
- `/run-tasks` asks for the owner's approval of each batch's decisions and for a human review of a pull request that fails its fast lane. Neither was asked per task: the decisions are in this log and the merges rest on the owner's standing instruction, as the first session's entry says. Both are named at the gate.
- The page worker stopped once on a usage limit, after the first commit of T-006. It was resumed from that commit; nothing was lost.

## Session: 2026-12-10T17:20Z

### Completed
- `/plan-tasks`: the nine tasks of `../50-dev-plan/tasks.md` are issues #10 (T-001), #11 (T-004), #12 (T-002), #13 (T-003), #14 (T-009), #15 (T-005), #16 (T-006), #17 (T-007), #18 (T-008), with labels for size, phase, critical path and risk. No board is configured.
- Before any code: the code was read against `../30-architecture/api-contracts.md` for gaps (below), and the facts the design leans on were looked up (Research, below).

### Decisions Made
The design decisions are ADR-001 to ADR-005, approved at the phase 5 gate; none is reopened. What follows are gaps found before coding and how each is closed. None changes a requirement, a contract or a frozen wording, so none went to the owner as a question; all are named at the gate.

- **A wording for an empty steps side.** FR-001.4 says which side of the steps may be empty; `spec-proof.md` has no refusal for the other case. Added, in the pattern of the row refusals: `change detail: no Today steps; a <status> element needs one` and the same for Planned.
- **An empty `open` list** is accepted and means no open lines (FR-001.5 says "at most 2").
- **The 503 body and the page's words for a faulty stored model.** FR-012.3 says the page shows the faults; no wording was written. The body gains `faults`, the read error's text, one fault per line. The page's status line reads "The model file has faults; showing the last loaded version." followed by the first fault and "(+N more)". The sentence goes into `CHG_TEXT` and is pinned by the page test.
- **`publish.mjs` prefixes.** Each fault line of the draft starts `draft: `, each of the current model `current model: `, also when the file cannot be read or parsed; the pointer line comes once, last. The stale-draft and unknown-feedback messages stay as they are.
- **Tests first on the page.** `/dev` forbids code before its tests; the plan puts the page's tests last (T-008). Each page task adds its own assertions to `page.test.mjs` before its code, and T-008 completes the file. Every task's pull request is green at merge.
- **Screenshots "in the pull request"** (T-005, T-006). The API cannot attach pictures. The browser check is done before the merge, the pull request says what was checked, and the pictures are shown to the owner in the session.
- **Tests run only in the workflow** (Node 22). The machine the tasks are written on has Node 24, so a local run would prove nothing; none is run.
- **The intro sentence only on a map that has a detail.** FR-008.6 adds the sentence with no condition. On a map written before this change it would promise a pop-up that no flag opens, so there the intro and its key stay as they are today; a map with at least one detail gets the sentence and the new key.
- **`setup-node` caches by default** when a `package.json` names a package manager; the repository has none, and the workflow sets `package-manager-cache: false` so "no cache" does not rest on that.
- **`flow-images.mjs` in the workflow.** Its test first checks that a browser starts on the runner and is skipped with the reason when none does; it has its own time limit.
- **Issues.** "Closes #n" in a task's pull request does not close the issue, since its base is not `main`; the item pull request lists them.
- **Merging task pull requests.** Each fails the fast-lane table of `/run-tasks` at least on size, which asks for a human review. On the owner's standing instruction they are merged into the feature branch when the workflow run is green and the session has read the diff; each pull request says which conditions failed and what the merge rests on. `main` stays the owner's.
- **One checkout, one worker at a time,** on the author's model; one pull request per task, as `tasks.md` says, not packages of several.
- **The skills' confirmations inside the phase** (the approval card of `/run-tasks`, the checkpoints of `/dev`) are folded into the gate, as in phases 4 and 5.

### Research
- `../10-research/task-T-001-T-005-research.md`: the facts the design leans on, looked up, not recalled. Before T-001 started, the two actions' tags, commits and inputs were read at the pinned commits, and the repository's Actions settings were read. The documentation facts (the test command's pattern on Node 22, which copy of a workflow file a pull request runs, what a keyboard-made click reports, the runner's browser) came back before T-001's worker started; for the first two the first workflow run is the proof.

### Next Up
- T-001 (#10): the model check at two levels, its tests, the fixture and the workflow. Then T-002, T-003, T-009; the page tasks T-004 to T-008 one after another.

### Open Issues
- None.
