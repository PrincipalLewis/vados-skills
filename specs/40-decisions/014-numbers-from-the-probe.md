---
title: "ADR-014: The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound"
status: accepted
created: 2026-12-13
---

# ADR-014: The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound

Accepted 2026-12-13, probe walk 2026-12-13 (the numbers table below). Amended after the phase 5 panel, 2026-12-13: a second probe of the fixed task ("Amendment", below); rules 1-6 keep their text.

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

## Amendment after the phase 5 panel, 2026-12-13

Rules 1-6 keep their text above. Point 2 replaces the inputs' "from the press click" and point 4 their "yes to summary"; the other points add to the rules.

1. **Two probes.** Phase 5 runs a second probe walk, of the fixed task (the task draft with every change in its "Changed after the probe"), on the probe copy, with the first probe's setup. The numbers come from the probe of the task the gate runs. Where two probes ran, each NFR-001 limit is the larger of the two, each by rule 1 (a second run never lowers a limit); the walk depth comes from the second probe, by rule 2; the cap rule (rule 3) is unchanged. The table below has a column per probe; the session fills the second after its walk.
2. **A layout press.** Rule 1 already takes `Tp = max Ti` and `Cp = max Ci` over all presses. A press's cycle runs from its `type` to its last re-read, as the first probe measured it; a layout press's runs on to its `Looked again` screenshot, the reloads included. So a probe with a layout press prices it.
3. **Waits.** The task now says: call wait for 10 seconds; when it returns, call wait for 10 seconds again, two calls one after the other. The first probe's reader sent its two waits in one message, so it waited 10 s, not 20 s, before each re-read: its `Tp` is recorded as such.
4. **`D`, end to end**, in the probe and the gate alike: from the Agent call to the end of the session's end steps (report saved, summary sent), in seconds, from the session's own times of the Agent call and its end steps. The setup before the Agent call (server, task script, ids file, folder list) is reported in phase 7, not bound. The first probe's `D` was noted as about 4.5 min, not to the second: the reader's record holds neither time, and the session supplies them.
5. **Answer time.** The bound assumes the session publishes each answer within 10 s of the entry (first probe: 8, 8, 6 s). Phase 7 reports each entry-to-publish time; any time over 10 s adds its excess to the time limit.
6. **Unlit arrows.** The first probe's try at the elements no step shows, from its record: at 03:14:38 a `find` for "→"; at 03:14:41 a click at a point; two `find` calls for a heading; a scroll; a screenshot; its tab closed at 03:14:50. Arrows are not in the page's accessibility tree (ux spec, local check 1), so an arrow is clicked at a point from a screenshot. The second probe shows whether the fixed task reaches them; rule 2 classes any miss from the second probe's record.
7. **Rule 6 and `C`.** A refused call to a tool name that does not exist is not a break, and from the second probe on it is not counted in `C`. The first probe's record counts 138 lines: 136 calls on the list, 1 refused mistyped call, and the hand-back. Its `C`, 137 (the record's count less the hand-back), counts the refused call; without it `C` is 136 and the tool-call limit 294. The table keeps 137 and 296, the larger, as point 1 does for two probes.
8. **2 of 5, and 3 of 5.** The first probe's report reads "2 of 5" elements no step shows in D and "3 of 5 were not read" in C: no conflict, it read 2 and left 3 unread.

## Numbers (probe walks)

Each probe: one Agent call as shipped on the probe copy, the task draft filled by hand; the session answered each entry with one publish. Probe 1, 2026-12-13, ran the draft before its "Changed after the probe"; probe 2 runs the fixed draft (`-`: not run yet).

| Number | Probe 1 | Probe 2 | Written |
|---|---|---|---|
| `T`, `C`, `K`, `D` | 233 s; 137 calls (150.7k tokens; 136 without the refused call); 3 presses, all "Ask / comment", stamped, 0 refused; about 4.5 min as noted (amendment 4) | - | - |
| `Tw`, `Cw`, `Tp`, `Cp` | 157 s; 117 calls; 26 s (cycles 25.3, 24.9, 25.5 s); 8 calls (8, 6, 6); no layout press | - | - |
| NFR-001: reader's own time | 11 min (1.5 × (157 + 10 × 26) = 625.5 s) | - | at most 11 min, from probe 1; raised if probe 2's is larger |
| NFR-001: reader's tool calls | 296 (1.5 × (117 + 10 × 8) = 295.5) | - | at most 296, from probe 1; raised if probe 2's is larger |
| NFR-001: end to end | 12 min (11 min + 1.5 × about 40 s, `D` as noted, amendment 4) | - | at most 12 min, from probe 1; raised if probe 2's is larger |
| Steps, views, change details, elements no step shows | 10 of 10; 12 of 12 (Fit 35% on both flows); 8 of 9; 2 of 5 | - | the aim: 10 of 10, 12 of 12, 9 of 9, 5 of 5; the gate's depth is written from probe 2 by rule 2 |
| Elements dropped from the depth, with cause | none from probe 1: its one failed try (amendment 6) was short, on a 35% canvas, with the task's old step 5; rule 2 classes any miss from probe 2 | - | - |
| Cap formula | the cap was not reached (3 of 10); no point cut | - | `min(20, max(8, ceil(E / 2)))` stays, 10 on the cart |
| W1 "in minutes" | `D` about 4.5 min, under 30 | - | holds |
| Waiting | each answer seen at the first re-read; entry to publish 8, 8, 6 s; the two `wait` calls sent together, so 10 s, not 20 s | - | rule 4 stands; the task's wording changed (amendment 3) |
| Rule 6 | one call outside the list: a mistyped tool name, refused by the platform, no effect | - | the numbers stand (ADR-011, mistyped tools; amendment 7) |

Gaps the first probe's record shows, classed by rule 2:

| Gap | Class | Fix |
|---|---|---|
| The loop's change detail (1 of 9 missed; main step 5 lights two arrows, the reader read only the selected one) | the task did not send the reader there | the task reads each arrow a step lights, a loop by its line, with its change detail; the aim stays 9 of 9 |
| Elements no step shows (2 of 5; 03:14:38 to 03:14:50, `find` and one click at a point on a 35% canvas, amendment 6) | the task sent the reader there, not well enough | the task zooms in first, clicks each group by its header name and each unlit arrow's line; the aim stays 5 of 5 |
| Layout points on elements listed, none asked or marked in C | the task did not send the reader there | the task asks a layout problem on a box or arrow with "Ask / comment" and `layout: `, within the cap; only page placement faults and problems with no element are listed |
| A call to a tool that does not exist | not a depth gap | ADR-011 and FR-003 AC 7: reported, does not void a run |

## Consequences
- **Positive:** the gate's numbers trace to measured probe runs and a rule fixed before them.
- **Negative:** one run may read high or low; the first probe ran none of the task's changes after it, so the second probe runs them all (the task draft, "Changed after the probe"), and the gate runs the task the second probe ran.
- **Risks:** with a fast probe, 1.5 times a short walk may fail a gate reader that is slow on the same work; the cap's `10 × Tp` keeps room for a reader that presses more.
