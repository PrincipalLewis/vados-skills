---
title: "Discovery Brief: recheck of a new map by a reader with no context"
status: define-complete
created: 2026-12-11
confidence: Low
depth: Quick
source: /define
project_focus: quality of review, speed of review, sharing with others (the owner's three aims, recorded in the change-detail run's brief)
---

# Discovery Brief: recheck of a new map by a reader with no context

**Date:** 2026-12-11
**Confidence:** Low — one hand walk on one real map, the measurement plan of the change detail, the skill's own files; no external data yet
**Depth:** Quick — problem decomposition from existing context
**Project focus:** the owner's three aims (quality of review, speed of review, sharing with others). The repo has no CLAUDE.md; the aims are those the owner named for the change detail, kept at [`fd92c80`](https://github.com/PrincipalLewis/vados-skills/blob/fd92c8094ec867ef74204621b48fa31d7eb5c174/specs/00-vision/initiative-brief.md). Evidence and reach decide the order below.

## Research Overview

**Scope:** what happens between the moment the skill first draws a map and the moment a reader who did not write it reads it: which wrong or unclear texts reach that reader, and who pays for them.

**The idea as the owner put it (summarised by the session that started this run):**
- The first time the skill draws a map, it asks the user whether to run a recheck of the map with a Sonnet subagent that has no context. On no, nothing happens.
- On yes, that subagent opens the map's live page as a reader would, goes over every flow and every step, and judges whether the map makes sense and can be understood without context.
- Where something is unclear, it asks the session that has the context through the page's own buttons ("Explain this", "Ask / comment"), with a logged reason for each question. The session answers or revises the map as it does for any reader.
- At the end it reports what was unclear, what it asked, and what is still unclear.

**Sources consulted:**
- `skills/design-flow-walkthrough/SKILL.md` — the skill drafts the map, starts the local server and hands the URL to the user (step 3). No step reads the map as a stranger before the user does. Step 4 handles each click: `explain` answers, `note` questions, `challenge` and `choose` revisions.
- `skills/design-flow-walkthrough/live/server.mjs` L76-91 — the page posts feedback with the session token; each entry stores `id`, `createdAt`, `type`, `targetType`, `targetId`, `optionId`, `flowId`, `stepId`, `version`, `revision`, `text`. Nothing says who sent it.
- `skills/design-flow-walkthrough/live/graph.html` L130-133, L462-469 — the "Tell Claude" box: "Explain this", "Ask / comment", "This is wrong", and "Use this instead" on an alternative. The read-only copy (`snapshot.mjs`) hides that box.
- `specs/90-measurement/results.md` — the change detail's baseline: 31 questions on 442 flagged elements in 18 past reviews by one reader. "Window": questions a Claude session sent through the page do not count, and "The log does not mark who sent an entry". Guardrail sources: the re-read of 5 Today cells has "NO SOURCE in the skill". Before the release, "the walk on one real map found a wrong method name under Today, and a figure measured on a smaller setup under Planned".
- `specs/change-detail-on-flagged-boxes.md` — the change detail and its 18 hand checks of the page; the page has no browser tests.
- The hand walk the owner reports: a Claude session walked one real map, asked through "Ask / comment", logged a reason for each question, and the walk found two wrong texts. The map is outside this repo.
- **Gap:** the hand walk's time, usage and number of questions were not recorded; nothing says how a reader with no context behaves on a map in `explain` mode; nothing records whether a teammate reading the shared copy gets stuck.

## Evidence & Impact Summary

Counts across sub-problems:
- 🟢 Observed: 3
- 🟡 Proxy: 1
- 🔴 Speculation: 0

**Gate result:** PASS — mix of evidence. Limit: the observations come from one owner, one hand walk and one map.

## Sub-Problems (ranked by focus × evidence × impact)

### #1 — SP1: "Wrong texts reach me in the first review"

**Priority rank:** 1 of 4
**Rank rationale:** on-focus (quality of review) + observed + every new map has texts nobody but their author has read

**Who:** the user who asked for the map, its first reader.
**When / workflow:** the first review of a newly drawn map, stepping through its flows.
**What breaks / cost:** a wrong Today or Planned text, a wrong method name, a figure taken from another setup, is read as fact. It is caught only if the user knows the code well enough to notice, or not at all. The change detail's guardrail asks for a re-read of 5 Today cells at each map's first revision, and the skill has no step for it.

**Evidence grade:** 🟢 Observed
**Evidence:** the hand walk on one real map found two wrong texts (the owner's report; `specs/90-measurement/results.md`, Guardrail sources, last paragraph); the 5-cell re-read has "NO SOURCE in the skill" (`specs/90-measurement/results.md`, Setup check).
**Impact:** every new map; at least 2 wrong texts on the one map walked; the cost of one missed wrong text is a design decision taken on a false premise.

**Focus alignment:** on-focus — quality of review.

### #2 — SP2: "I spend my review asking what a box means"

**Priority rank:** 2 of 4
**Rank rationale:** on-focus (speed of review) + observed + measured baseline

**Who:** the user reviewing the map.
**When / workflow:** stepping through a flow, on a box or arrow whose text does not say enough.
**What breaks / cost:** one click and one round trip to Claude per question; the reader waits, then reads the answer. About 10 questions per 150 flagged elements (31 of 442), 7 of them a bare "Explain this". The questions are the reader's time, spent on text the author could have made clear before the review.

**Evidence grade:** 🟢 Observed
**Evidence:** the baseline of `specs/90-measurement/results.md`, Metrics and Hand-sort kinds.
**Impact:** most reviews; 4 of the 18 past maps hold 29 of the 31 questions, so the cost is uneven and large on some maps.

**Focus alignment:** on-focus — speed of review. The change detail (released 2026-12-11) targets the same count on flagged elements; this sub-problem covers every element and the flows themselves.

### #3 — SP3: "My question count mixes in a session's questions"

**Priority rank:** 3 of 4
**Rank rationale:** observed + a direct dependency: any session that asks through the page lands in the log the change-detail measurement counts

**Who:** the owner, when counting the change detail's questions at Day 7 (2026-12-18) and Day 30 (2027-01-10).
**When / workflow:** reading `feedback.ndjson` of each map in the window.
**What breaks / cost:** an entry a session sent looks the same as one the reader sent. The plan leaves session entries out by a list of ids the session names in chat, kept and confirmed by hand. A missed id raises the count; a recheck on every new map makes the list long.

**Evidence grade:** 🟢 Observed
**Evidence:** `specs/90-measurement/results.md`, Window ("The log does not mark who sent an entry"); `live/server.mjs` L87-89 (the stored fields).
**Impact:** every map counted until 2027-01-10, and any later measurement read from the same log.

**Focus alignment:** off-focus-but-justified — it does not touch a reader, but a wrong count misjudges the change detail.

### #4 — SP4: "Teammates without context can't follow the copy I share"

**Priority rank:** 4 of 4
**Rank rationale:** on-focus (sharing with others) but proxy evidence only

**Who:** a teammate who reads the read-only copy the user shares.
**When / workflow:** after the review, reading the published snapshot with none of the session's context.
**What breaks / cost:** the copy has no buttons, so a teammate who does not follow a text cannot ask the map; they ask the user, or stop. Cost unknown — would need data.

**Evidence grade:** 🟡 Proxy
**Evidence:** `live/snapshot.mjs` and `graph.html` L15 (the feedback box is hidden in a snapshot); the owner's aim of sharing with others. No record of a teammate getting stuck.
**Impact:** unknown.

**Focus alignment:** on-focus — sharing with others.

## Dropped During Gate

- **"A recheck costs time and usage I can't predict"** — no observable cost yet: the hand walk's time and usage were not recorded. It becomes a measurement of phase 3 and a constraint below, not a sub-problem.
- **"The author can't see what their own text leaves out"** — merged into #1 and #2: it is the cause both share, not a pain of its own.

## Constraints

- **Public repo** — no company names, people's names, ticket ids or real map data in any file, PR or issue; examples use the cart model `skills/design-flow-walkthrough/references/example-model.json` (`README.md` L40; the start note).
- **The skill works on its own** — copied alone into `~/.claude/skills/`, it needs nothing else from this repo, and it cannot name one owner's agent types or paths (`README.md` L39).
- **The page is local** — the server listens on `127.0.0.1` only and rejects `localhost` (`live/server.mjs` L68, L97; `SKILL.md` step 3). A reader on another machine, or in a cloud session, cannot reach it (`SKILL.md`, "In a cloud session").
- **One session handles feedback** — the session that drew the map watches `feedback.mjs` under Monitor and publishes revisions with `publish.mjs`; only it edits `model.json` (`live/server.mjs` L2; `SKILL.md` steps 3-4).
- **The log has no sender field** — entries carry no field that says who sent them (`live/server.mjs` L87-89), and the change-detail measurement must leave session entries out (`specs/90-measurement/results.md`, Window). `specs/90-measurement/results.md` belongs to the change detail until 2027-01-10 and is not edited by this run.
- **"No context" is not given by the platform** — a new agent can still load the project's and the user's instruction files and memory; what the recheck reader may see has to be stated, not assumed.
- **Tests run only in the repo's workflow** (Node 22, `.github/workflows/test.yml`); the page has no browser tests (`specs/change-detail-on-flagged-boxes.md`, Hand checks).
- **Dependency** — #3 must be settled before any recheck runs on a map the change-detail window counts.

## Ambiguities

Answered from the owner's idea (start note):
- *Makes sense in what sense?* — both: the map can be understood without context, and it says nothing wrong (the hand walk found wrong texts).
- *For whom?* — the user who asked for the map; through it, anyone the map is shared with.
- *When?* — once, the first time the skill draws a map, and only if the user says yes.
- *What may the reader do?* — read, "Explain this", "Ask / comment"; never "This is wrong", never pick an option, no edits (start note, "Points the design must settle").

Not answered (they feed phases 1-5):
- What counts as "unclear", so two rechecks of one map flag the same things?
- May the reader open the code a `source` link points to, or only the page?
- How does the reader wait for an answer while the session that has the context is busy answering?
- What does a recheck cost in time and usage per map, and how many questions is enough?
- What happens when no browser tool is available to the reader?
- Does the recheck run on `explain`-mode maps (PRs explained) as well as `design` maps?

## Evidence Map

### Evidence For
- The hand walk found two wrong texts on one real map — *the owner's report; `specs/90-measurement/results.md`*
- About 10 reader questions per 150 flagged elements before the change detail — *`specs/90-measurement/results.md`*
- The 5-cell re-read of Today texts has no source in the skill — *`specs/90-measurement/results.md`, Setup check*

### Evidence Against
- The change detail was released the same day to cut the same questions; part of SP2 may already be solved — *`specs/change-detail-on-flagged-boxes.md`*
- A reader with no context asks what any newcomer would ask, which a user who knows the domain would not; some of its questions may not be the user's — *inferred; no data*
- One walk on one map; its wrong texts may be that map's — *the owner's report*

### Confidence Assessment
Low — based on project documentation and one reported walk. Phase 1 should look for prior art on cold reads of design docs and on agents as test readers, and phase 3 should time and cost a recheck on the cart example.

<!-- Sections below are pending — /discovery or /research will fill these -->

## User Job Hypothesis

*Pending — needs user research or discovery to formulate.*

## Competitive Landscape

*Pending — needs web research.*

## Key Insights

1. The recheck's value comes through the author: the reader with no context asks, and the session that has the context finds its own wrong text while answering. The questions are a means; the fixes are the result.
2. The same log serves the reader and the measurement, so a recheck that asks through the page must leave a mark the count can read.
3. "No context" and "through the page" are both choices to make explicit: what the reader may load, and how it reaches a page that listens on one machine only.

## Open Questions

- How long and how much usage does one recheck take on a map of the usual size (about 25 flagged elements)?
- Do the reader's questions point at the texts the user would have asked about, or at others?
- Which share of its questions lead to a corrected text?

## Recommendation

**Needs discovery extension** — the sub-problems are problem-shaped and #1-#3 are observed, but the cost of a recheck and the behaviour of a reader with no context are unknown. Run `/product-research` (phase 1) for prior art, then test the recheck on the cart example in phase 3.

---

*This brief was created by `/define` from project documentation. To extend with analytics, web research, and user data, run `/discovery [topic]` — it will read and build on this file.*
