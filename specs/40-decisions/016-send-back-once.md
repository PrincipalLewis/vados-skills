---
title: "ADR-016: The session sends a short reader back once, by the reader's own D counts"
status: accepted
created: 2026-12-13
---

# ADR-016: The session sends a short reader back once, by the reader's own D counts

## Context
TC-128 (the depth check on a probe copy, before the gate) failed three times on depth. The readers' own D lines read 5 of 9, 3 of 9 and 1 of 9 change details, and 5 of 5, 1 of 5 and 1 of 5 elements no step shows. TC-110 ran run 2's task text and read 9 of 9 change details, so the task's wording does not settle it. A walk short of every change detail and every element no step shows can leave P3 or P4 off screen (FR-005).

## Options Considered

### Option A: count real opens through the page
- **Pros:** the count is what the reader did, not what it says it did.
- **Cons:** the page and the server would change to record each open. Rejected by the owner for that reason.

### Option B: trust D's counts, and send a short reader back once
- **Pros:** the page and the server stay as they are; one script and one procedure step.
- **Cons:** a reader that over-counts is not sent back. Run 3 claimed 1 change detail read and opened 0.

## Decision
Option B, the owner's decision (2026-12-13).
- `node <skill>/live/recheck-depth.mjs place` makes a private temp folder for the report, which the session writes with the Write tool; `node <skill>/live/recheck-depth.mjs <folder> <report-file>` deletes that folder after it reads D's counts from the report: `Change details read: {x} of {n}.` or `Change details: none on this map.` (0 read), and `Elements no step shows, read: {y} of {n}.` or `Elements no step shows: none.` (0 read). The targets come from the current `model.json` through `counts()`, never from the report's "of N". A map with none of one kind is full for that kind.
- Exit 0, `Depth: full.`, when both counts reach the map's. Exit 0, `Depth: short; not sent back: the walk ended after 2 questions in a row went unanswered.`, when short and a C line ends in that mark. Exit 1 when short otherwise: line 1 `Depth: short: {x} of {f} change details, {y} of {u} elements no step shows.`, then W50, built from the numbers and fixed text only. Exit 2, `Depth: not given: {why}.`, when the arguments, the model or the report cannot be read, or the report has no D counts line (a stopped form with `not given` included).
- `references/recheck.md` section 4, step 0, before the end mark, on the reader's report when it was not sent back yet and none of sections 5 to 7 applies (the server still runs with no new start, no stop was asked): the session runs `place`, writes the report with the Write tool to the path it printed, and runs the check, which deletes that file and its folder (it deletes only a folder `place` made that holds only the report); when the session stops before the check, it deletes the placed folder itself. On exit 1 it sends W50 with SendMessage to the same reader, writes no chat line, keeps the first counts and waits; it handles the reader's entries as before, and the reader's next last message is its report, which the end takes from step 1 with no second check. On exit 0 or 2, a failed send or no SendMessage, it goes on with step 1.
- The report: W51 after the counts line after a send-back, with the first report's numbers; W52 when short or not checked and the reader was not sent back (the send failed, no SendMessage, the walk ended after 2 questions in a row went unanswered, or the check did not run); no chat line either way. The cost line's reader time, tool calls and tokens are the last completion notice's, which already covers both parts (TC-128 run 4: tool uses 150 then 161, the record 161; duration 250.8 then 318.9 s, part 1 plus the 35 s before the send-back plus part 2's 33 s by the record; tokens 157k then 166k). With no notice after the send-back, the first notice's figures, each after `at least `. A stop ("done", "stop recheck") or the server gone during the second part is handled as during the first (sections 6 and 7).

## Consequences
- **Positive:** a reader that stops short of its own counts gets one more pass, with its task and cap unchanged; the page and the server do not change.
- **Negative:** NFR-001's bound now covers both parts, so a sent-back run spends more of it; one more script, test file and three wordings (W50-W52).
- **Bound:** NFR-001's limits came from one-part probe walks (ADR-014); a sent-back run is held to them over both parts and may exceed them. Phase 7 reports each run against them; a sent-back run over the bound is reported, not blocked.
- **Cap reached:** a short reader that used its cap is still sent back: it can read the rest, and its own cap refuses more presses. Intended.
- **Risks:** the check trusts D's counts: a reader that claims more than it opened is not sent back (run 3 claimed 1 and opened 0). The gate and TC-128 still measure depth by the record, as the test plan says; D's count stays a cross-check there. A second part that ends with no report, or with W11, or is stopped by the user or a server stop, leaves the first report as the report, its W51 line marked that the second part sent none.

## Amendment (2026-12-14): no press limit

The reader has no press limit (ADR-019): the depth check sends a reader back whenever it leaves points unasked that it can tie to a box or arrow, and "Cap reached" above no longer applies.

## Amendment (2026-12-14): the cost line after a send-back

The cost rule above no longer holds as written. In the first real run of one reader per flow, one reader's second notice showed 44 tool calls after 254 in its first: that notice covered only its own part, while TC-128 run 4's covered both. So the second notice's tool calls or duration being less than the first's now marks it as covering its own part only, and the two are added for the duration and the tool calls; else its figures are taken, each after `at least `. Tokens are the larger of the two notices', after `at least `: no run showed whether they cover a part or both.
