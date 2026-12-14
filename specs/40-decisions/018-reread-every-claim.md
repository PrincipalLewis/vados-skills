---
title: "ADR-018: Step 2's re-read checks every claim, split by element, counted by a script"
status: accepted
created: 2026-12-14
---

# ADR-018: Step 2's re-read checks every claim, split by element, counted by a script

## Context
Until this change, step 2's re-read had one subagent check 5 Today cells of a new map against the code. The recheck checks clarity, not facts: in the release check its reader missed a wrong fact planted for it. On the first real map read by one reader per flow, 4 candidate wrong facts came up only because a clarity question made the session read the code again: 2 missing arrows, 1 wrong claim and 1 index the design lacked (the owner has not marked them yet, H9). The owner asked for a check of every claim, after the map is done and before the user sees it.

## Options Considered

### Option A: keep 5 Today cells
- **Pros:** cheap; already measured (H10).
- **Cons:** most claims are never checked; a missing arrow is never looked for.

### Option B: one checker per flow
- **Pros:** follows the map's own split.
- **Cons:** a box that several flows show is checked several times; "every claim" is the checker's word, with nothing to count it.

### Option C: a script lists every claim with an id, splits them by element, and counts the verdicts
- **Pros:** each box and arrow is checked once; a short report is sent back once, by its missing ids; missing arrows get a question of their own.
- **Cons:** a new script and task to keep right; cost on a big map not measured yet.

## Decision
Option C, the owner's decision (2026-12-14). `live/claim-check.mjs` lists the claims of boxes, arrows, flows and terms, each with a kind:
- **today:** found in the code at the element's `source` (in `explain` mode, the code before the PRs);
- **planned:** in `design` mode, contradicts no today claim and no other claim of its part, and names only code that exists or is said to be new; in `explain` mode, found in the code at the source's commit, and a `proposed` element gets an "in the code" claim and, with a source, the question below;
- **mixed:** each part as today or planned;
- **rule:** the rule is written where its issue says.

Each box with a source that is `existing` or `changed`, other than a person or a result, gets one question: calls at its source that no arrow shows. A figure without a source of its own is `can't check`.

Parts hold at most 40 claims and questions; a box or arrow is never split, and a flow's own texts follow its boxes and arrows. The checkers run all at once, on the session's own model; each reads the code read-only in the checkouts the session passes (`git show <sha>:<path>`). The session counts each report with the script, sends a short one back once, reads the code itself before it fixes a `wrong` claim or adds a `missing` arrow, then runs the model check again. The name "step 2's re-read" stays, and the recheck still never counts it.

## Consequences
- **Positive:** every claim is checked, and missing arrows are looked for, before the user sees the map; the counts come from a script, not the checker's word.
- **Negative:** a checker's wrong `right` passes unseen: the check narrows wrong facts, it does not prove the map. In `design` mode, Planned claims are checked only for contradictions and names.
- **Not run on a real map at this change:** the time and the claims a map holds are counted at the first one; 40 a part is a starting value. H10's prediction (5 min or less) was made for 5 cells: the owner restates it (`../90-measurement/map-recheck-results.md`).
