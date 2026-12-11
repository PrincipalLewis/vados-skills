---
title: "ADR-008: An install without the reader definitions gets the copy path, read by Explore"
status: accepted, provisional
created: 2026-12-11
---

# ADR-008: An install without the reader definitions gets the copy path, read by Explore

## Context
The README offers two installs: the plugin, and the skill folder copied alone into `~/.claude/skills/`, which must need nothing else (`README.md`, "Rules for every skill here"). FR-018 leaves to phase 5 what an install by copy gets, with three options: an agent file kept in the skill folder, the limit in the task text only, or no recheck. Claude Code loads agent definitions from managed settings, `--agents`, `.claude/agents/`, `~/.claude/agents/` and plugins, not from a skill folder (sub-agents, "Choose the subagent scope"). A skill folder that also holds `.claude-plugin/plugin.json` loads as a plugin `<name>@skills-dir` with its agents (skills, "Choose where skills load"; plugins loading reference), unless managed settings block such folders. The built-in Explore agent has Bash and MCP tools, has no Edit, Write or NotebookEdit, and starts without CLAUDE.md (sub-agents, "Built-in subagents"); no built-in lacks both a shell and a file edit tool.

## Options Considered

### Option A: a plugin manifest in the skill folder (a skills-directory plugin)
- **Pros:** a copied folder brings its reader definitions with no extra step.
- **Cons:** the docs do not say how the skill itself is then named (the README promises the bare name for a copy); managed settings can skip such folders silently; not tried.

### Option B: the definitions ship in the skill folder, and the user copies them to their agents folder
- **Pros:** the folder still needs nothing outside it; one README line; the page path where the user adds them.
- **Cons:** a manual step that most copy installs will skip.

### Option C: without the definitions, the copy path, read by Explore with `model: sonnet`
- **Pros:** works on every Claude Code install; Explore's setup removes the file write and edit tools and the instruction files; R5 (a copy reader with a shell) used 1 tool call and broke nothing.
- **Cons:** "no shell" holds by task text only for this reader; the page path, the owner's idea, does not run.

### Option D: no recheck on an install by copy
- **Pros:** no reader with a shell at all.
- **Cons:** contradicts FR-018 AC 2 and W1b, which run the copy path there.

## Decision
B and C together. The agent files live in `skills/design-flow-walkthrough/agents/`, so a copied folder carries them; the README's copy install gains one line (W33) for users who want the page path. When no listed agent type ends in `recheck-reader`, the ask is W1b, and a yes runs the copy path: by the `recheck-copy-reader` definition when it is listed, else by Explore with `model: "sonnet"`, its task holding the one copy path and the rule to use no shell and write nothing. A is left for a later change once the skill's name under a skills-directory plugin is known.

## Consequences
- **Positive:** both installs get a recheck; the skill folder stays self-contained; a user who adds the definitions gets the same setup as the plugin.
- **Negative:** on a plain copy install the recheck is the copy path, so the first real use runs it unless the definitions are installed too.
- **Risks:** an Explore reader may use its shell against its task (H24's R3 did with a shell); the copy is outside the map folder and the task names no other path, which limits what it can find.
