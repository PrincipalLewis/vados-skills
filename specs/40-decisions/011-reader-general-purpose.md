---
title: "ADR-011: The reader is a general-purpose Sonnet subagent; its limits are its task's"
status: accepted
created: 2026-12-13
---

# ADR-011: The reader is a general-purpose Sonnet subagent; its limits are its task's

## Context
Requirement change 2026-12-12 (requirements, decisions "Model", "Limits"; FR-002, FR-003): the reader looks at the rendered page, reads no file, and is the built-in general-purpose type on Sonnet; the copy path and the agent files go. ADR-007 put the reader's limits in two agent definitions and ADR-008 gave no recheck without them; both rested on the limits being set by how the reader starts. The owner's decision (c) moves the limits into the task and checks them after the run. H24: a reader with a shell once broke "write no files" against its task. Shakedown, 2026-12-13: a general-purpose subagent started with `model: "sonnet"` had every Browser pane tool at once, with no `ToolSearch` call (5 calls, 12 s); its transcript is the reader's record (requirements, "The reader's record").

## Options Considered

### Option A: general-purpose, `model: "sonnet"`, the limits in the task text
- **Pros:** the owner's decision; no file outside the skill folder (FR-003 AC 5), so a copy install gets the recheck; the Browser pane tools are there at once (shakedown); one Agent call, no name rule, no manifest `agents` entry.
- **Cons:** the reader holds a shell, file tools, the network and every send tool the session has, while it reads map text that may hold an injected instruction; a break is found after it happened, not blocked.

### Option B: the agent definitions of ADR-007
- **Pros:** a tool allowlist set at start.
- **Cons:** superseded by the owner's decision; a copy install needs extra files (ADR-008); exact MCP names in `tools` were never shown to resolve.

### Option C: a fork of the session
- **Pros:** no prompt to build.
- **Cons:** it carries the session's whole context, so it is no newcomer (FR-002).

## Decision
Option A. Supersedes ADR-007 and ADR-008.
- The Agent call: `subagent_type: "general-purpose"`, `model: "sonnet"`, `description: "Map recheck"`, `prompt`: the stdout of `recheck-task.mjs`, word for word, nothing added. It runs in the background: `run_in_background: true` is passed when the Agent tool takes it. In the desktop app's top-level session both phase 5 probe calls returned at once; the pilot's block was a nested answering session ([validation results](https://github.com/PrincipalLewis/vados-skills/blob/2047281af936eca778e4c61c8abfefbcac79b65a/specs/10-research/map-recheck-validation-results.md)). Phase 7 checks it again (FR-002 AC 6). A call that blocks returns only with the reader's last message: the session then says no W2 and goes to the end; no entry was answered while it read. Never a fork.
- The limits: the task's rules, with W43 (allowed) and W44 (not allowed) word for word, and the browser rules of ADR-012.
- What stops a reader that breaks a rule, at run time: the reader's address is its own port and token (ADR-006), so every entry it sends from there is stamped `sender: "recheck"`; that listener refuses every type but `explain` and `note` (403 W21, one W27 line); it stores at most 400 entries (429 W34; 60 before ADR-010's amendment); it stops accepting once the recheck ends (ADR-010). The Browser pane shows each tab's address with its token as `REDACTED` (seen 2026-12-13; observed behaviour, not a guarantee, ADR-012), so listing tabs does not give the reader the user's token. The real-click check is not taken (ADR-013).
- A call to a tool name that does not exist is refused by the platform and does nothing: it is reported, and does not void a run. A call to any existing tool outside the allowed list voids it (FR-003 AC 7). Seen in the probe walk, 2026-12-13: one mistyped Browser pane tool name.
- What only finds it, after the run: the folder check (ADR-015) in the shipped skill; the reader's own section E, a self-report; the reader's record, read by phase 7 only.
- What nothing catches in the shipped skill; each item is caught only by phase 7's record, never in the shipped skill:
  - a shell command, a file read outside the map folder, a web fetch, another server's tool (a send tool among them);
  - a press in the user's own tab in the same pane (such an entry carries no stamp);
  - a page script or a direct request with the reader's own token (stamped, so never taken for the user's);
  - the user's token, read (for example from the session's transcript on disk, by a shell or file read) and used to post to the user's port: the entry is stored unstamped, not refused, not limited, and the folder check calls it clear. Phase 7 catches it from the record (any shell or file call voids the run) and, in gate runs (no user entries, no user tab), any unstamped entry between `before` and `after` fails the run. W43 and W44 bar it by instruction only.
  Accepted by the owner (decision c; requirements, "Consider the opposite", FR-003).
- ADR-009 still holds for the task-only reference file and the script, with one block, `recheck-page`. Its `recheck-copy` block, `--copy`, the copy path's refusal (W30) and `{stateAddress}` go.

## Consequences
- **Positive:** a copy install gets the recheck with the skill folder alone; no agent list cost; no name rule; the manifest lists `skills` only.
- **Negative:** the agent files, the manifest's `agents` entry, the README line W33 and the copy path are removed; the tests that pinned them change (spec proof part 3, "Removed 2026-12-12").
- **Risks:** a misled reader can do anything the session can, with no prompt (H24's risk, carried). The folder check sees only the map folder; a change elsewhere is never seen. A host that forces another subagent model (`CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1`) runs another model; W12 says the run does not show which model ran. The reader loads the user's own instruction files and memory (decision d); its report and notes land in `recheck-report.md` and `feedback.ndjson` in the map folder and may quote them. The README's recheck note (T-013) adds two lines. One: `Map recheck: the map folder's recheck files (recheck-report.md, feedback.ndjson) may quote your own instruction files, memory and review addresses; keep them out of commits and shares.` The other, a review ruling, says before any yes how far the reader can reach ("What nothing catches", in short): `Map recheck: the reader is a subagent that holds all of your session's tools (shell, files, web, MCP servers, anything that sends); it is told to use only the Browser pane, and nothing blocks the rest. It can read your review token and post as you. After the run, a check reports changes in the map folder only; it does not undo them and sees nothing elsewhere.` The reader's reach is stated in the README only; the ask (W1) stays the owner's words. No new chat wording.
