---
title: "ADR-007: The readers' limits sit in two agent definitions in the skill folder"
status: accepted, provisional
created: 2026-12-11
---

# ADR-007: The readers' limits sit in two agent definitions in the skill folder

## Context
FR-018: the page path runs only when the reader can be started with no shell and no file write or edit tool, set by how it is started. H24: a reader with a shell broke "write no files" against its task. An Agent call carries no tool list of its own. The plugin ships `skills` only (`.claude-plugin/marketplace.json`). Docs (sub-agents, plugins reference, read 2026-12-11): an agent definition's `tools` is an allowlist that takes `mcp__<server>__*`; `disallowedTools` removes tools from it; a background subagent otherwise keeps Bash, Edit, Write, Monitor, REPL and every MCP tool; plugin agents ignore `hooks`, `mcpServers` and `permissionMode`; a plugin's `agents` field lists `.md` files inside the plugin root; plugin agents are named `<plugin>:<agent>`.

## Options Considered

### Option A: task text only, any agent type
- **Pros:** nothing to ship.
- **Cons:** fails FR-018 and FR-003 AC 1; H24 showed it fails.

### Option B: a denylist (`disallowedTools: Bash, Write, Edit, ...`) on an agent that inherits the rest
- **Pros:** works with any browser tool the session has.
- **Cons:** inherits every other MCP tool, including servers that run commands (a terminal server, computer use); no denylist can name tools it does not know, so FR-003 AC 1 cannot hold.

### Option C: one definition with browser tools and `Read`
- **Pros:** one entry in each session's agent list.
- **Cons:** the page reader can then read files it can guess (FR-002 AC 2's "no folder path" holds by task only); the copy reader gets browser tools it does not need.

### Option D: two definitions, each an allowlist
- **Pros:** each reader gets exactly its tools: the page reader browser tools and tool search, the copy reader `Read`; no shell, no file write by setup.
- **Cons:** two entries in the agent list of every session where they are installed; the page reader works only with the browser servers the list names.

## Decision
Option D. Two files in the skill folder, `agents/recheck-reader.md` and `agents/recheck-copy-reader.md`, both `model: sonnet`, `background: true`, `omitClaudeMd: true`. The page reader's `tools` are `ToolSearch`, `mcp__Claude_Browser__*` (the desktop Browser pane) and `mcp__claude-in-chrome__*` (Claude in Chrome), less the tools that run page code or commands, upload or save files, bring a tab to the front or ask the user for access, and each server's `browser_batch`, which runs the others by name (`disallowedTools`, data models). The copy reader's `tools` is `Read`. The marketplace entry lists both files in `agents`, so a plugin install names them `design-flow-walkthrough:recheck-reader` and `design-flow-walkthrough:recheck-copy-reader`; the session takes any listed type that ends in the reader's name. Browser automation servers (Playwright MCP and others) are left out: phase 3 did not run them, their server names vary by install, and a wildcard on a third-party server grants tools it adds later (such as a code runner). A session whose only browser tool is one of them shows W1, and the reader ends with W11, which runs the copy path (FR-004 AC 4).

Provisional: an allowlisted Browser pane in a subagent has not been run (H16's readers inherited every tool); the docs do not say what happens when only part of a `tools` list resolves, nor whether a reader needs `ToolSearch` to call deferred tools. An Agent call error falls to the copy path with W3's reason `no way to start a reader with no shell here`.

## Consequences
- **Positive:** FR-018's limits hold by setup, not by text; the readers start without the user's and the project's instruction files (carried constraint 6), and stay in the background even where Claude would wait (FR-002 AC 1, AC 6).
- **Negative:** each session where the definitions are installed lists two more agents, with their tools; the page path needs the desktop Browser pane or Claude in Chrome.
- **Risks:** a first-party browser server can add a tool the wildcard grants before the deny list names it; phase 7 reads the setup (FR-003 AC 1). No per-argument limit exists (a tool is in or out), so "pass the tab id on every call" and "open your tab in the background" (the tab tools' `foreground` flag) stay in the task. `omitClaudeMd` needs Claude Code v2.1.271 or later; on an older one the readers load the instruction files, which section E of the report shows.
