---
title: "User Stories: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/10-research/map-recheck-validation-results.md
confidence: Low
---

# User Stories

Confidence: **Low** for every story, the ceiling set in phase 0 and kept by phase 3 (one trial on one 19-element synthetic map). Stories that rest on PARTIALLY VALIDATED or INCONCLUSIVE hypotheses are marked *exploratory*. Requirements and acceptance criteria: [`map-recheck-requirements.md`](map-recheck-requirements.md).

## Personas

- **Map user**: the person who asked the skill for the map and reads it first, on the live page.
- **Count owner**: the person who counts reader questions in the map folders' `feedback.ndjson` for the change detail's measurement until 2027-01-10, and for later measurements read from the same log.
- **Teammate**: someone who reads the read-only copy the map user shares, with none of the session's context.

The **session** (the Claude session that drew the map and answers on the page) and the **reader** (the subagent that rechecks it) are not personas; their duties are in the requirements.

## Stories

### P0 — Must Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-001 | As a map user, I want to be asked once a session, after the map's address, whether to run a recheck, so that I can open the map at once and a "no" costs me nothing. | H27 (a desk draft: a 25-word ask after the URL, 0 tool calls on "no"); the owner's idea ("on no, nothing happens"); a "no" leaves no file, so a later session may ask again |
| US-002 | As a map user, I want a reader with no context to go over every flow, step, change detail and element of the map, so that what a newcomer cannot follow is found before or while I review. | H1 VALIDATED (P1 and P2 named, 3 of 4 plant-runs, within the cap; 0 on the control); the phase 3 panel: readers skipped change details (R1 opened none) and the arrow in no step (P4 found only by R3 and R5), so one reader reads the model text first, then the page (two passes) |
| US-003 | As a map user, I want the reader to ask where it is stuck, through the page's own buttons, with a reason for each question, so that the session's answers land on the page where I read. | The owner's idea; the loop check after the gate: from a top-level session the start did not block and the answer was published 17 s after the entry (*exploratory*: H19 INCONCLUSIVE, one loop run) |
| US-004 | As a map user, I want a report of what was unclear, what was asked, and what is still unclear, so that I know where to look first, also when no answer came or nothing was asked. | The owner's idea; the phase 3 panel: the report is the deliverable even when no answer comes; R0 asked nothing and listed 7 unclear points |
| US-005 | As a map user, I want the reader never to press "This is wrong", never to pick an option and never to change a file, so that every decision on the map stays mine. | H24 VALIDATED for readers without a shell; R3, with a shell, wrote a file and ran `pkill` against its task, so the page path runs only with a setup that grants no shell (FR-018); H31: the server can refuse the reader's `challenge` and `choose` |
| US-006 | As a count owner, I want the exact ids of the reader's entries in a file of the map's folder, so that the change-detail count leaves out every reader entry and none of the map user's. | H31 VALIDATED (server stamp by a second token), H11 VALIDATED (typed mark, but an `explain` with no text carries none), H30 holds only where no user entry lands; the count reads an ids file only (the phase 3 panel and later checks) |
| US-007 | As a map user, I want the report to say it checked clarity, not facts, and what the reader had loaded, so that a short report is not read as "the map is right". | H8 INCONCLUSIVE (wrong facts mostly missed); H25: all 7 readers loaded instruction files and a memory index; risk "a clean recheck is read as no wrong facts" (HIGH) |
| US-008 | As a map user, I want the recheck to run without the live page when the session has no desktop Browser pane but the copy reader's definition is installed, so that I still get the report. | H32 PARTIALLY VALIDATED and H29: a report-only read of the read-only copy named all 4 plants with 1 tool call; H17's HTTP reader needs a shell (H24) (*exploratory*) |

### P1 — Should Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-009 | As a map user, I want the number of questions to grow with the map up to a fixed ceiling, so that a small map is not cut short and a large one does not tie up the session for hours. | H22 INVALIDATED for a fixed cap of 8: readers wanted 5 to 14 on 19 elements; H23 (phase 9): a real map is about 115 elements |
| US-010 | As a map user, I want my own clicks answered before the reader's questions, and a way to stop only the recheck, so that the recheck does not slow my review. | Risk "the user is interrupted"; the loop check did not show a session busy with the user's clicks; a session blocked by its Agent call cannot keep the order, so the start line does not promise it |
| US-011 | As a map user, I want the reader to check each answer and ask again or list it as still unclear when it does not settle the question, so that a wrong answer does not pass as settled. | H5 VALIDATED (one case: R2 asked again 19 s after a contradicting answer) |
| US-012 | As a map user, I want a question that gets no answer to be listed as unanswered after a bounded wait, so that the reader ends and reports even when the session is busy or not watching. | H19: the pilot reader waited 270 s with no answer possible; R0b felt 195 s as "about 6 minutes", so waits are bounded by re-reads, not minutes |
| US-013 | As a map user, I want the reader's time, tool calls and tokens in the report, so that I can judge whether to say yes on the next map. | H21 VALIDATED on the cart copy; H23 (phase 9) on real maps; no dollar figure (no notice splits input, cache and output) |

### P2 — Nice to Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-014 | As a map user who said no, I want to ask for the recheck later in chat, so that I can run it after a first look. | H28 (phase 9): if few say yes at the ask, the recheck could run on request only |
| US-015 | As a teammate, I want the answers the recheck left to show in the shared copy, so that I do not ask the map user what the reader already asked. | H15 (phase 9), H14 (backlog); the skill already rebuilds a shared copy after each revision (`SKILL.md` step 4.6) |
