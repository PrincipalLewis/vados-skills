---
title: "User Stories: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12; the rerun panel's rulings)
source: specs/10-research/map-recheck-validation-results.md
confidence: Low
---

# User Stories

Confidence: **Low** for every story, the ceiling set in phase 0 and kept by phase 3 (one trial on one 19-element synthetic map). Stories that rest on PARTIALLY VALIDATED or INCONCLUSIVE hypotheses, or on no trial (the layout check), are marked *exploratory*. Requirements and acceptance criteria: [`map-recheck-requirements.md`](map-recheck-requirements.md).

Requirement change 2026-12-12 (requirements, "Requirement change 2026-12-12"): the reader looks at the rendered page as a user does, through the browser only, and checks layout as well as text (US-016, US-018); no file read and no read-only-copy path (US-008 removed); with no browser that can open the page, or when the page does not open, the user is told why and nothing else runs (US-017).

## Personas

- **Map user**: the person who asked the skill for the map and reads it first, on the live page.
- **Count owner**: the person who counts reader questions in the map folders' `feedback.ndjson` for the change detail's measurement until 2027-01-10, and for later measurements read from the same log.
- **Teammate**: someone who reads the read-only copy the map user shares (`SKILL.md`, "Sharing"), with none of the session's context.

The **session** (the Claude session that drew the map and answers on the page) and the **reader** (the subagent that rechecks it) are not personas; their duties are in the requirements.

## Stories

### P0 — Must Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-001 | As a map user, I want to be asked once a session, after the map's address, whether to run a recheck, so that I can open the map at once and a "no" costs me nothing. | H27 (a desk draft: a 25-word ask after the URL, 0 tool calls on "no"); the owner's idea ("on no, nothing happens"); a "no" leaves no file, so a later session may ask again |
| US-002 | As a map user, I want a reader with no context to go over every flow, step, change detail and element of the map on its live page, so that what a newcomer cannot follow is found before or while I review. | H1 VALIDATED (P1 and P2 named, 3 of 4 plant-runs); the owner's change 2026-12-12: no file read, the reader takes text from what the page shows; phase 7's seeded page run (a page run, not checked against the new allowed list) read 3 of 9 change details and 0 of 5 elements no step shows and named neither P3 nor P1, so the walk's depth is a requirement (*exploratory*) |
| US-003 | As a map user, I want the reader to ask where it is stuck, through the page's own buttons, with a reason for each question, so that the session's answers land on the page where I read. | The owner's idea; the loop check after the gate: from a top-level session the start did not block and the answer was published 17 s after the entry; phase 7 (TC-102): a press in the reader's tab was stored with the stamp (*exploratory*: H19 INCONCLUSIVE, one loop run) |
| US-004 | As a map user, I want a report of what was unclear, what was asked, and what is still unclear, so that I know where to look first, also when no answer came or nothing was asked. | The owner's idea; the phase 3 panel: the report is the deliverable even when no answer comes; R0 asked nothing and listed 7 unclear points |
| US-005 | As a map user, I want the reader never to press "This is wrong", never to pick an option and never to change a file, so that every decision on the map stays mine. | H31 and phase 7 (TC-102): the server refuses the reader's `challenge` and `choose` ("Use this instead" too); the owner's change 2026-12-12: the reader is a general-purpose subagent, so "no file change" holds by its task and is checked after the run by its record and the map folder; H24: a reader with a shell once broke that rule |
| US-006 | As a count owner, I want the exact ids of the reader's entries in a file of the map's folder, so that the change-detail count leaves out every reader entry and none of the map user's. | H31 VALIDATED (server stamp by a second token), H11 VALIDATED (typed mark, but an `explain` with no text carries none), H30 holds only where no user entry lands; the count reads an ids file only (the phase 3 panel and later checks) |
| US-007 | As a map user, I want the report to say it checked clarity, not facts, and what the reader had loaded, so that a short report is not read as "the map is right". | H8 INCONCLUSIVE (wrong facts mostly missed); H25: all 7 readers loaded instruction files and a memory index, which the owner accepts (2026-12-12); risk "a clean recheck is read as no wrong facts" (HIGH) |
| US-008 | Removed 2026-12-12 (requirement change): the recheck without the live page, on a read-only copy. There is no path without the live page. | the owner's change 2026-12-12, point 6 |
| US-016 | As a map user, I want the reader to look at the page as I would, at each step as the page first shows it and at the whole map at Fit, and report text that is cut off, overlapping, too small or hidden, and boxes, arrows or labels that lie on top of each other, so that a map that is hard to read is fixed or listed before I review it. | The owner's change 2026-12-12, point 1: the visual check is the main point of every recheck; the owner's answer 2026-12-13: a first view in "Only this flow" at each step, the full map at Fit once per flow. Cases seen on earlier maps (shapes only): two arrows cut through a box; two arrows on top of each other with overlapping labels; a box cut off at the right edge; at Fit (36%) the boxes were too small to read (*exploratory*: no trial has scored layout) |
| US-017 | As a map user, I want to be told in chat when no recheck can run, before I say yes (no browser that can open the map's page) or after (the page did not open for the reader), and why, so that I neither miss that it exists nor wait for a report that will not come. | The owner's decisions (a) and (b), 2026-12-12: no fallback, no silence |
| US-018 | As a map user, I want the reader to use the map only as I can, in a browser tab it opened, by looking, clicking, scrolling and typing, so that what it finds is what a person on the page meets and each of its questions is a real press. | The owner's change 2026-12-12, points 2 and 4; phase 7: the stand-in reader on the cart copy made 17 page-script calls and 2 batches |

### P1 — Should Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-009 | As a map user, I want the number of questions to grow with the map up to a fixed ceiling, so that a small map is not cut short and a large one does not tie up the session for hours. | H22 INVALIDATED for a fixed cap of 8: readers wanted 5 to 14 on 19 elements; H23 (phase 9): a real map is about 115 elements; layout questions count too, and phase 5 may change the numbers after its probe walk |
| US-010 | As a map user, I want my own clicks answered before the reader's questions, and a way to stop only the recheck, so that the recheck does not slow my review. | Risk "the user is interrupted"; the loop check did not show a session busy with the user's clicks; a session blocked by its Agent call cannot keep the order, so the start line does not promise it |
| US-011 | As a map user, I want the reader to check each answer and ask again or list it as still unclear when it does not settle the question, so that a wrong answer does not pass as settled. | H5 VALIDATED (one case: R2 asked again 19 s after a contradicting answer); for a layout question, the reader looks again at the same view |
| US-012 | As a map user, I want a question that gets no answer to be listed as unanswered after a bounded wait, so that the reader ends and reports even when the session is busy or not watching. | H19: the pilot reader waited 270 s with no answer possible; R0b felt 195 s as "about 6 minutes", so waits are bounded by re-reads, not minutes |
| US-013 | As a map user, I want the reader's time, tool calls and tokens in the report, so that I can judge whether to say yes on the next map. | H21 VALIDATED on the cart copy; H23 (phase 9) on real maps; screenshots add calls and tokens, unmeasured until phase 5's probe; no dollar figure (no notice splits input, cache and output) |

### P2 — Nice to Have

| ID | Story | Rationale |
|----|-------|-----------|
| US-014 | As a map user who said no, I want to ask for the recheck later in chat, so that I can run it after a first look. | H28 (phase 9): if few say yes at the ask, the recheck could run on request only |
| US-015 | As a teammate, I want the answers the recheck left to show in the shared copy, so that I do not ask the map user what the reader already asked. | H15 (phase 9), H14 (backlog); the skill already rebuilds a shared copy after each revision (`SKILL.md` step 4.6) |

Active stories: 17 (10 P0, 5 P1, 2 P2), over the step's guide of 15: the change adds the owner's points to one feature the owner scoped, so it is not split.
