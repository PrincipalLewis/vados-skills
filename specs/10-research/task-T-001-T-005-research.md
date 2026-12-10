---
title: "Research: T-001, T-005 — facts the design leans on"
status: draft
created: 2026-12-10
tasks: [T-001, T-003, T-005, T-006, T-007]
---

# Research: T-001, T-005 — facts the design leans on

`/run-tasks` asks for research before a task with a named risk (T-001) or of large size (T-005). Their decisions are ADR-001 to ADR-005 and are not reopened here. What was not verified in phase 5 are facts those decisions lean on; each was looked up at its source on 2026-12-10, none recalled.

## Question

Do the test command, the workflow and the page's way of telling a keyboard click from a pointer click work as the design assumes?

## Sources

- [Node.js 22 test runner, running tests from the command line](https://nodejs.org/docs/latest-v22.x/api/test.html#running-tests-from-the-command-line) and the same page for 24
- [Node.js 21 changelog](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V21.md#21.0.0), [Node.js 26 changelog](https://github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V26.md)
- [GitHub Docs: events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request), [workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows), [workflow syntax, permissions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#permissions)
- `action.yml` of [actions/checkout](https://github.com/actions/checkout) at v7.0.1 and of [actions/setup-node](https://github.com/actions/setup-node) at v7.2.0, read at the pinned commits
- [UI Events, `detail`](https://w3c.github.io/uievents/#dom-uievent-detail), [Pointer Events](https://w3c.github.io/pointerevents/), [MDN: UIEvent.detail](https://developer.mozilla.org/en-US/docs/Web/API/UIEvent/detail), [whatwg/html issue 10346](https://github.com/whatwg/html/issues/10346)
- [actions/runner-images: README](https://github.com/actions/runner-images/blob/main/README.md), [Ubuntu 26.04 image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Readme.md), [its Chrome install script](https://github.com/actions/runner-images/blob/main/images/ubuntu/scripts/build/install-google-chrome.sh)
- The repository's own Actions settings, read through the API

## Findings

### Finding 1: Node expands a quoted pattern itself, on 22 and 24
**Evidence:** The Node 22 and 24 pages both say a pattern can be the last argument of `node --test` and should be quoted so the shell leaves it alone; the 21.0.0 changelog adds patterns to the command line. Run on Node 24.20 in a scratch folder with two test files: the quoted pattern found both. The docs name double quotes for other systems' shells; in the workflow's bash, single quotes do the same.
**Status:** CONFIRMED (docs for 22 and 24; run on 24 only; the first workflow run shows 22)

### Finding 2: A folder as the argument fails on 22 and 24
**Evidence:** `node --test tests/` treats the folder as a test file and fails; the fix is in the 26 line only. Run on Node 24.20: "Cannot find module", exit 1. So the pattern form is the one to use, as ADR-005 already has it.
**Status:** CONFIRMED (source and issue for 22; run on 24)

### Finding 3: A pull request runs the workflow file it adds
**Evidence:** A run uses the workflow file of the commit its event points at, and for `pull_request` that is the pull request's merge commit. `pull_request_target` uses the default branch's copy instead, which is why the design avoids it. No run starts while a pull request has a merge conflict.
**Status:** PARTIALLY CONFIRMED (two doc statements together; the first pull request shows it)

### Finding 4: The workflow's permissions do what the design says
**Evidence:** `permissions: {}` at the top turns every permission off except reading metadata, which always stays; a job's `contents: read` then grants only that. `persist-credentials` and `node-version` are inputs of the two actions at the pinned commits. `setup-node` caches by default when a `package.json` names a package manager; the repository has none. The repository allows Actions, with read as the default permission.
**Status:** CONFIRMED

### Finding 5: The pinned actions
**Evidence:** Latest releases on 2026-12-10: `actions/checkout` v7.0.1 at `3d3c42e5aac5ba805825da76410c181273ba90b1`, `actions/setup-node` v7.2.0 at `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` (both tags point straight at a commit).
**Status:** CONFIRMED

### Finding 6: `detail` is 0 for a keyboard-made click by default, not by a written rule
**Evidence:** The specs say a mouse click counts from 1 and that the value not set is 0; a click made by Enter, Space or `click()` sets none, so it is 0. No spec says so in words. One written browser difference: a click passed on from a `<label>` keeps the count in Firefox. The page's link is a button, not a label.
**Status:** PARTIALLY CONFIRMED (follows from defaults; not tested in a browser here; the phase 7 keyboard walk tests one browser)

### Finding 7: The runner has a browser
**Evidence:** `ubuntu-latest` is Ubuntu 26.04 since November 2026, with Google Chrome as `google-chrome` and a separate Chromium as `chromium` and `chromium-browser`. So the `flow-images.mjs` test will most likely run in the workflow, not skip. Whether headless Chrome starts there without extra flags was not found in writing.
**Status:** PARTIALLY CONFIRMED (the image's own files; not run)

## Recommendation

Keep ADR-005's command and workflow as written. Use the two commits of finding 5. Because of finding 7, T-003's picture test first checks that the browser starts and gives its run a time limit of its own. Because of finding 6, keep the design's `event.detail === 0` and try it in a browser when T-006 and T-007 are checked; if a browser reports otherwise, remember the pointer-down on the link instead.

## Decision Points

- The workflow step stays `node --test 'tests/**/*.test.mjs'`; a folder argument is not an option on 22 or 24.
- The workflow pins `actions/checkout` and `actions/setup-node` to the commits above and sets `package-manager-cache: false`, so "no cache" does not rest on there being no `package.json`.
- A task pull request with a merge conflict starts no run: check for a conflict when no run appears.
- The picture test in T-003: probe the browser, skip with the reason when it does not start, own time limit.
- The link tells keyboard from pointer by `event.detail === 0`, tried in a browser before T-007 merges.
