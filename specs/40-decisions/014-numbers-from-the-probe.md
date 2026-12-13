---
title: "ADR-014: The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound"
status: proposed
created: 2026-12-13
---

# ADR-014: The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound

## Context
FR-020: before any gate run, phase 5 runs one measured probe walk with the new reader on the probe copy (`../70-qa/map-recheck-plants/`), and from it writes the walk depth (FR-005 AC 2, AC 3), the cap's numbers (FR-007) and NFR-001's bound; the probe moves no pass line. Phase 5 question 3 also asks whether W1's "reports in minutes" holds. FR-008 leaves the wait between re-reads to phase 5. The `computer` tool's `wait` takes at most 10 s a call. The rule is written here before the probe, so the numbers cannot be picked to fit it.

## Options Considered

### Option A: write the rule now, fill the numbers after the probe
- **Pros:** the numbers follow from a rule fixed in advance; anyone can recompute them from the probe's record.
- **Cons:** one run; the margin below absorbs its noise only in part.

### Option B: set the numbers by judgment after the probe
- **Cons:** open to fitting the numbers to what the probe did.

## Decision
Option A. Inputs, from the probe's record, the server's output and the session's times: the reader's own time `T` and tool calls `C` (a batch's actions counted one by one); its presses that showed "Sent." `K`; for each press, its cycle, from the press click to its last re-read, with time `Ti` and calls `Ci`; the end to end time `D`, yes to summary.

1. **NFR-001's bound** (the gate run on a cart copy, cap 10): walk part `Tw = T − ΣTi`, `Cw = C − ΣCi`; press part `Tp = max Ti`, `Cp = max Ci` (with `K = 0`: `Tp` 90 s, `Cp` 8). Reader's own time at most `1.5 × (Tw + 10 × Tp)`, rounded up to the minute; its tool calls at most `1.5 × (Cw + 10 × Cp)`, rounded up; end to end at most that time plus `1.5 × (D − T)`, rounded up. The factor 1.5 is the margin for one run.
2. **Walk depth.** The aim: steps 10 of 10, views 12 of 12 (V), change details 9 of 9 (F), elements no step shows 5 of 5 (U). Where the probe reached the aim, the gate requires it. Where it fell short, each element missed is classed from the record: the task did not send the reader there, or sent it wrong: phase 6 fixes the task text and the aim stays; the allowed actions could not reach it (a failed try in the record): the count drops by those elements, each named in the table below, and the task stops asking for them; the reader skipped it with the task right: the aim stays.
3. **The cap.** `min(20, max(8, ceil(E / 2)))` stays, unless the probe reached its cap and listed `k` of its plants as `not asked: cap of 10 reached`; then `min(20, max(8, ceil(E / 2) + k))`. One run never lowers it.
4. **Waiting** (FR-008), set now: between re-reads the reader calls `wait` twice, 10 s each (20 s); a re-read is one screenshot of the side panel, or its page text; at most 10 re-reads a press. The probe reports the time from press to answer.
5. **W1's "reports in minutes"** holds when `D` is 30 min or less; over 30 min, phase 6 rewords W1 within 25 words to drop the time.
6. A probe whose record breaks the allowed list is still measured, the break reported; its numbers stand only if the break added no calls to the walk.

## Numbers (filled after the probe)

| Number | Probe value | Written |
|---|---|---|
| `T`, `C`, `K`, `D` | | - |
| `Tw`, `Cw`, `Tp`, `Cp` | | - |
| NFR-001: reader's own time | - | |
| NFR-001: reader's tool calls | - | |
| NFR-001: end to end | - | |
| Steps, views, change details, elements no step shows | | |
| Elements dropped from the depth, with cause | | |
| Cap formula | | |
| W1 "in minutes" | | |

## Consequences
- **Positive:** the gate's numbers trace to one measured run and a rule fixed before it.
- **Negative:** status stays proposed until the table is filled; one run may read high or low.
- **Risks:** with a fast probe, 1.5 times a short walk may fail a gate reader that is slow on the same work; the cap's `10 × Tp` keeps room for a reader that presses more.
