---
title: "ADR-008: An install without the reader definitions gets no recheck"
status: superseded
created: 2026-12-11
---

# ADR-008: An install without the reader definitions gets no recheck

Superseded by ADR-011 (2026-12-13).

## Context
The README offers two installs: the plugin, and the skill folder copied alone into `~/.claude/skills/`, which must need nothing else (`README.md`, "Rules for every skill here"). FR-018 leaves to phase 5 what an install by copy gets, with three options: an agent file kept in the skill folder, the limit in the task text only, or no recheck. Claude Code loads agent definitions from managed settings, `--agents`, `.claude/agents/`, `~/.claude/agents/` and plugins, not from a skill folder (sub-agents, "Choose the subagent scope"). A skill folder that also holds `.claude-plugin/plugin.json` loads as a plugin `<name>@skills-dir` with its agents (skills, "Choose where skills load"; plugins loading reference), unless managed settings block such folders. The built-in Explore agent has Bash and MCP tools, has no Edit, Write or NotebookEdit, and starts without CLAUDE.md (sub-agents, "Built-in subagents"); no built-in lacks both a shell and a file edit tool. An owner who never wants the recheck needs a way to turn it off that costs nothing in `SKILL.md` (T0 is at 595 of 600 bytes).

## Options Considered

### Option A: a plugin manifest in the skill folder (a skills-directory plugin)
- **Pros:** a copied folder brings its reader definitions with no extra step.
- **Cons:** the docs do not say how the skill itself is then named (the README promises the bare name for a copy); managed settings can skip such folders silently; not tried.

### Option B: the definitions ship in the skill folder, and the user copies them to their agents folder
- **Pros:** the folder still needs nothing outside it; one README line; the recheck where the user adds them.
- **Cons:** a manual step that most copy installs will skip.

### Option C: without the definitions, the copy path, read by Explore with `model: sonnet`
- **Pros:** works on every Claude Code install; Explore's setup removes the file write and edit tools and the instruction files; R5 (a copy reader with a shell) used 1 tool call and broke nothing.
- **Cons:** a reader with no context reads the map's text, which may hold an injected instruction, while it holds a shell, the network and every send tool the session has (mail, chat, tracker); "no shell" holds by task text only, and one sample (R5) is all that backs it.

### Option D: no recheck on an install without the definitions
- **Pros:** no reader with a shell at all; removing the definitions is the off switch, at no cost in `SKILL.md`.
- **Cons:** a copy install gets no recheck until the user adds the files.

## Decision
B and D together, changed after the phase 5 review (it was B and C). The agent files live in `skills/design-flow-walkthrough/agents/`, so a copied folder carries them. The copy path runs only on the shipped `recheck-copy-reader` definition (`Read` only). With no reader definition listed (a copy install without them, or a cloud session without the plugin), no recheck is offered at all: no ask, nothing runs. The README's copy install gains one line (W33): how to add the definitions, and that removing them turns the recheck off. That is the off switch. C is rejected: a shell, the network and send tools on a reader with no context that reads map text. A is left for a later change once the skill's name under a skills-directory plugin is known.

## Consequences
- **Positive:** no recheck reader ever holds a shell; the skill folder stays self-contained; a user who adds the definitions gets the same setup as the plugin; one switch, outside `SKILL.md`.
- **Negative:** on a plain copy install there is no recheck, so the first real use gets none unless the definitions are installed too. On a plugin install the files come with the plugin; this item adds no other switch.
- **Risks:** a user may miss W33 and never see the recheck; an update by the README's lines does not refresh files copied by W33, so W33 says to re-copy them on each update, and a user who does not keeps the old readers (dev plan, "Gaps", 6). The copy reader's `Read` has no path limit, so injected map text could make it read any file the user can and put it in its report; the session never copies reader text that looks like file content into a revision, the shared copy, the saved report or the chat summary, and writes `<file content left out>` in its place (`references/recheck.md`).
