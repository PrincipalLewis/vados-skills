---
title: "ADR-017: On a big map the user picks per-flow readers one after another or all at once"
status: accepted
created: 2026-12-14
---

# ADR-017: On a big map the user picks per-flow readers one after another or all at once

## Context
The first real run of one reader per flow (8 readers on one map, 72 views, one after another) took between 44.9 min of reader time (the readers' last completion notices alone) and about 89 min (both notices of every sent-back reader added); which second notices covered only their own part was not kept for every reader. Going in order gave the readers what the next one builds on: each read its answers at the end (11 of 67 answered points marked `answered; still unclear after the answer`, 24 layout fixes looked at again), later readers flagged about 10 texts an earlier answer had written for another flow, and 2 presses were saved because the fix was already on the page. 9 of 69 presses still repeated an earlier reader's point. The cost of a wait that long is the user's to weigh.

## Options Considered

### Option A: keep one after another only
- **Pros:** every answer can be read by its reader; later readers see earlier fixes.
- **Cons:** the wait is the sum of the readers.

### Option B: always all at once
- **Pros:** the wait is about the longest reader.
- **Cons:** the session answers one at a time, so many answers come after their reader ended and are never read by it; repeats on shared elements rise; every reader works beside other readers' tabs.

### Option C: the user picks at the ask
- **Pros:** the user trades time against the readers' checks, knowing which is which.
- **Cons:** two paths in section 10 to keep right.

## Decision
Option C, the owner's decision (2026-12-14). W53 offers both; an unclear answer keeps one after another. All at once: the session prints every task first, `recheck-task.mjs <folder> <reader-address> <i> at-once` (the part line then says the others read at the same time, each in its own tab), opens the Browser pane first when it is closed, makes the Agent calls in one message, posts W58, and writes no end mark while any reader runs. A reader whose page did not open keeps that line as its part; section 5 runs only when no reader's page opened. A stop stops every reader; a stopped reader's B lines come from the stamped entries with its flow's `flowId`. The server needs no change: it never needs to know which reader sent an entry. The reader task no longer counts a press on "Claude handled" alone: it can be another reader's answer, so the side panel must show the press waiting or answered. Both per-flow forms add the wait (from the start line to the last report) to the cost line.

## Consequences
- **Positive:** a shorter wait when the user wants one; the server, the page and the depth check are unchanged.
- **Negative:** readers at once read fewer of their answers; maps rechecked that way are measured apart (`../90-measurement/map-recheck-results.md`, Window).
- **Untried at this change:** several readers driving tabs at the same time, on one page that each answer redraws. Readers have always worked in background tabs (rule 4 never brings one to the front) and saw revisions land while they walked; what is new is several at once.
