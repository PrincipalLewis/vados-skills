---
title: "ADR-012: Only the desktop Browser pane counts; the session checks its tool names before the ask"
status: accepted
created: 2026-12-13
---

# ADR-012: Only the desktop Browser pane counts; the session checks its tool names before the ask

## Context
Decision "Reach" and FR-001: the ask is offered only when the session has a browser tool that opens and screenshots the map's page in a tab of its own; else W40. Phase 5 questions 1 and 5: which browsers count, how the session knows before the ask, and whether listing tabs is allowed. Facts:
- Shakedown, 2026-12-13: a general-purpose Sonnet subagent had the Browser pane tools (`mcp__Claude_Browser__*`) at once (fact 1). With the pane closed, `tabs_create` fails, and `navigate` with no tab id opens the pane and a tab, "seed"; closing the last tab closes the pane (fact 2). Screenshots come back 800 × 600 (fact 3). Clicks by ref and at a point both arrive as real clicks (fact 5). The flow list does not switch by click or typing, hence the `#flow=<id>` addresses (fact 6).
- Seen here, 2026-12-13: `navigate` with no tab id returns the new tab's id in its result. Every Browser pane call's result lists each tab's title and address, with the token shown as `REDACTED`. After a navigate, a click at a point is refused until a new screenshot. A page's stored view is kept per address and persists in the pane's profile.
- Claude in Chrome (`mcp__claude-in-chrome__*`) acts in the user's own Chrome, signed in to the user's sites; in this host its tools are deferred, so a reader needs `ToolSearch` to load them, which W43 does not allow; its screenshot size, click events and tab rules were not measured.
- A cloud session's linked pane (`mcp__remote-devices__Claude_Browser__*`) runs on the person's computer while the server runs in the cloud, so `127.0.0.1` there is not the map's server; the cloud already gets W40 (FR-001 AC 6).

## Options Considered

### Option A: the desktop Browser pane only
- **Pros:** the only browser measured for this reader (facts 1-6); the app's own browser, apart from the user's signed-in Chrome; one tool name set for W43, section E and the record check.
- **Cons:** terminal sessions and Chrome-only users get W40.

### Option B: also Claude in Chrome
- **Pros:** reaches terminal sessions with the extension.
- **Cons:** the reader would act in the user's own browser with the user's sign-ins (what ADR-007 weighed and left out); deferred tools need `ToolSearch`; other tab tool names; nothing measured.

### Option C: also the cloud's linked pane
- **Cons:** it cannot reach the server; the cloud has no live page.

### Option D: any browser tool the session has
- **Cons:** an untested browser in the gate; section E and the record check would need every set's names.

## Decision
Option A.
- **Before the ask:** the session looks at its own tool list, loaded or deferred. Tools named `mcp__Claude_Browser__…` present: W1. Absent: W40 with `this session has no Browser pane to open the map's page`. A cloud session: W40 with `a cloud session has no live page`. T0 names the prefix (578 bytes; spec proof).
- **The reader's own tab:** its first call is `tabs_create`. When that answers that the pane is not open, it calls `navigate` once with its page address and no tab id, which opens the pane and a tab and returns that tab's id. From then on it passes that tab id on every call, never brings a tab to the front, never acts on or closes another tab, and closes only its own at the end (closing the last tab also closes the pane).
- **Listing tabs** (`tabs_context`) is allowed: every call's result already lists the tabs with their tokens hidden, so a listing shows nothing new, and a harmless call should not void a run. W43 gains `list tabs` (59 words); FR-003's allowed list, its AC 7 and decision "Limits" name it (phase 5 panel). The token shown as `REDACTED` is the pane's observed behaviour, not a guarantee: TC-122 checks every tab list result in the record for an unredacted `token=`.
- **A batch** (`browser_batch`) counts only if every call in it is allowed (W43). Its clicks at a point use the screenshot taken before the batch.
- **Each flow's first view:** before each later flow the reader loads its page address, then the flow's address, so the flow opens in "Only this flow" at 100% (phase 5 question 8; seen here: loading only `#flow=<id>` kept the 41% zoom of Fit). When the button left of "Expand all" reads "Only this flow", the page is on the full map: the reader presses it.

## Consequences
- **Positive:** one browser, measured; the session's check is a name test it can make before the ask; the reader cannot open the user's own Chrome.
- **Negative:** no recheck outside the desktop app; the pane's profile keeps each address's stored view, so a reader on a reused port may start on the full map or without the intro bar (the task says what to check).
- **Risks:** the session counts the pane's tools even when they are deferred, but W43 gives the reader no way to load a deferred tool, and one `ToolSearch` call voids a gate run (FR-003 AC 7); the shakedown saw them loaded at once, and the probe records any `ToolSearch` call. In both phase 5 probes, in the desktop app's top-level session, the reader's first browser call went straight to a Browser pane tool (probe 2: `tabs_create` first), with no `ToolSearch`: the tools were loaded for the subagent. The task does not name `ToolSearch`; phase 7 checks again that the reader's Browser pane tools come loaded (phase 6 panel). The pane's tool names are not documented; a rename turns every ask into W40 until the skill is updated. The pane is shared with the user's tabs: a reader that breaks rule 1 can press in the user's tab, caught only by phase 7's record, never in the shipped skill (ADR-011, "What nothing catches"). If the pane ever shows a token in a tab's address, a listing would give the reader the user's token; the same holds then (ADR-011).
