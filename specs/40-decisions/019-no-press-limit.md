---
title: "ADR-019: The reader has no press limit; the server's runaway stop names no number"
status: accepted
created: 2026-12-14
---

# ADR-019: The reader has no press limit; the server's runaway stop names no number

## Context
FR-007 gave each reader at most `min(20, max(8, ceil(E / 2)))` presses, and the task named that number three times. In the first real run of one reader per flow (8 readers, a limit of 111 in all), the readers used 33 presses on their first pass, each well under its own limit (2 of 18 at the least), and 2 readers marked points `not asked: cap … reached` after 6 of 14 and 2 of 14 presses. A number in the task made readers plan around it rather than stop at it. The limit's reasons have mostly gone: since ADR-016's amendment the reader never waits for an answer, so a press costs it nothing. A press still costs the session one answer: 65 answers took 21.0 min, 19 s each on average.

## Options Considered

### Option A: keep the limit in the task
- **Pros:** bounds the session's answers per map.
- **Cons:** readers hold back far under it, or write it as the reason for not asking.

### Option B: keep the limit, but only in the server
- **Pros:** the reader learns of it only on reaching it.
- **Cons:** the server must know each reader's limit, which moves as the session revises the map.

### Option C: no limit; keep the server's fixed runaway stop
- **Pros:** the reader asks what it finds; the task, the depth check and the report lose a number and a mark.
- **Cons:** the session may answer more questions on a big map; on that run the 25 points still marked `not asked` would have cost about 8 more minutes.

## Decision
Option C, the owner's decision (2026-12-14). The task names no limit and C has no cap mark; a re-ask is still a press. The depth check sends a reader back whenever it leaves points unasked that it can tie to a box or arrow, not only while presses are left. The plan prints one line, the start lines say "asks its questions", and the report and the stop lines give `asked {asked}` with no limit. The server keeps the fixed 400 stamped entries per start (ADR-010, amended) against a looping reader; its refusal now reads `Not sent: the recheck reader's address takes no more entries.`, so no number reaches the reader. FR-007 is removed, and H22 and FR-007 AC 4 are closed.

## Consequences
- **Positive:** readers ask what they find, with no number to plan around; the task and the depth check are shorter.
- **Negative:** the session's answer time per map is bounded only by what readers find and by the 400 stop.
- **Not run on a real map at this change.**
