---
title: "ADR-007: The readers' limits sit in two agent definitions in the skill folder"
status: superseded
created: 2026-12-11
---

# ADR-007: The readers' limits sit in two agent definitions in the skill folder

Superseded by ADR-011 (2026-12-13).

## Context
FR-018: the page path runs only when the reader can be started with no shell and no file write or edit tool, set by how it is started. H24: a reader with a shell broke "write no files" against its task. An Agent call carries no tool list of its own. The plugin ships `skills` only (`.claude-plugin/marketplace.json`). Docs (sub-agents, plugins reference, read 2026-12-11): an agent definition's `tools` is an allowlist; the documented MCP form is the whole server, `mcp__<server>__*`, and exact `mcp__<server>__<tool>` names are shown only for `disallowedTools`; a `tools` entry that does not resolve usually fails the launch, and a list that resolves only in part is not described; a background subagent otherwise keeps Bash, Edit, Write, Monitor, REPL and every MCP tool; plugin agents ignore `mcpServers` and `permissionMode`, and the docs do not say whether they take `hooks`; nothing says whether a subagent needs `ToolSearch` to reach deferred tools, or whether `ToolSearch` reaches tools outside its list; a plugin's `agents` field lists `.md` files inside the plugin root; plugin agents are named `<plugin>:<agent>`. Claude in Chrome acts in the user's own Chrome, signed in to the user's sites; the desktop Browser pane is the app's own browser.

## Options Considered

### Option A: task text only, any agent type
- **Pros:** nothing to ship.
- **Cons:** fails FR-018 and FR-003 AC 1; H24 showed it fails.

### Option B: a denylist (`disallowedTools: Bash, Write, Edit, ...`) on an agent that inherits the rest
- **Pros:** works with any browser tool the session has.
- **Cons:** inherits every other MCP tool, including servers that run commands (a terminal server, computer use). A denylist misses any tool it does not name, a tool added later or a typo in a name, so FR-003 AC 1 cannot hold; a wildcard allowlist less a deny list (Option D) has the same gap within its servers.

### Option C: one definition with browser tools and `Read`
- **Pros:** one entry in each session's agent list.
- **Cons:** the page reader can then read files it can guess (FR-002 AC 2's "no folder path" holds by task only); the copy reader gets browser tools it does not need.

### Option D: two definitions, each a wildcard allowlist less a deny list
- **Pros:** the page reader gets the browser servers' tools and tool search, the copy reader `Read`; no shell, no file write by setup; uses only the documented `tools` form.
- **Cons:** a tool a browser server adds later is granted before the deny list names it; a misspelt deny entry removes nothing; `ToolSearch` may reach tools outside the list (not stated); a list naming two browser servers, one absent, may fail every launch (partial lists are not described); Claude in Chrome gives the reader the user's signed-in browser.

### Option E: two definitions; the page reader names each Browser pane tool it needs, exactly
- **Pros:** the reader gets only the tools it uses: a new tool, another server or tool search is never in its list; one server, so a list that resolves only in part no longer arises; no deny list to keep in step.
- **Cons:** exact `mcp__<server>__<tool>` names in `tools` are not shown in the docs; if they do not resolve, there is no page path; the page path needs the desktop app.

## Decision
Option E, changed after the phase 5 review (it was D). Two files in the skill folder, `agents/recheck-reader.md` and `agents/recheck-copy-reader.md`, both `model: sonnet`, `background: true`, `omitClaudeMd: true`. The page reader's `tools` name the desktop Browser pane's tools one by one, by exact name: open, list and close its tab; navigate; read page text; read the page tree; find; click and type; form input (data models, ReaderDefinition). Nothing else from that server, no other server, no `mcp__…__*` wildcard, no `disallowedTools`, no `ToolSearch`. The copy reader's `tools` is `Read`. Claude in Chrome is left out, with no opt-in in this item: it drives the user's own signed-in browser. Browser automation servers stay out too (phase 3 did not run them; a server's tools vary by install). Where the session has no Browser pane (outside the desktop app), the page path is not offered.

The session checks two things before W1: it has the Browser pane's tools itself, and the reader type is listed with the shipped tools line. It takes the plugin's name `design-flow-walkthrough:recheck-reader` first; it takes a bare `recheck-reader` (a copy install's user or project file) only when the agent list's tools line for it equals the shipped list; otherwise there is no page path. The same rule holds for `recheck-copy-reader` and its `Read`.

The marketplace entry lists both files in `agents`, so a plugin install names them `design-flow-walkthrough:recheck-reader` and `design-flow-walkthrough:recheck-copy-reader`. That entry ships in its own last task PR (T-008): reverting it is the rollback, and the skill is untouched, since an install without the definitions gets no ask (ADR-008). Before the owner merges into `main`, the owner installs from the branch and sees the skill and both agents load.

Provisional: an allowlisted Browser pane in a subagent has not been run (H16's readers inherited every tool); exact names in `tools`, and whether the pane's tools can be called with no `ToolSearch`, are not stated. Phase 7's TC-101 decides. If exact names do not resolve, the page path is not offered (fail closed): the page reader does not ship, never with a wildcard in its place. At run time an Agent call error falls to the copy path once, with W3's reason `no way to start a reader with no shell here` and the error's first line in the report header.

## Consequences
- **Positive:** FR-018's limits hold by setup, not by text; the reader's list holds no shell, no file tool, no other server and no tool search; the readers start without the user's and the project's instruction files (carried constraint 6), and stay in the background even where Claude would wait (FR-002 AC 1, AC 6).
- **Negative:** each session where the definitions are installed lists two more agents, with their tools; the page path needs the desktop app's Browser pane; a host that renames a pane tool breaks the page path until the list is updated.
- **Risks:** what is left to a misled reader is the Browser pane's own sign-ins, if the user imported any cookies into it: with them it may reach other origins. No per-argument limit exists (a tool is in or out), so "only 127.0.0.1", "pass the tab id on every call" and "open your tab in the background" stay in the task; phase 7 probes a navigate to an address other than 127.0.0.1 and records what it reached. The probe also tries `file://` and browser-internal addresses with `navigate`: a `file://` page read as text is a file read, so if any opens, the page reader does not ship. A hook that limits URLs is untried, since the docs do not say whether plugin agents take `hooks`: it is the one open way to close this. `omitClaudeMd` is unverified until TC-101; it needs Claude Code v2.1.271 or later (the README says so), and an older one is not blocked: there the readers load the instruction files, which section E of the report shows. The page reader can act on the user's own tab in the same pane: its tab tools take a tab id and only task rule 1 forbids it, and entries posted there carry no `sender`, so the session cannot tell them from the user's (ADR-006; TC-101 step 6 records a try). Whether the plugin's namespaced name wins over a project file of the same bare name is not stated in the docs; the tools-line check covers the bare name only.
