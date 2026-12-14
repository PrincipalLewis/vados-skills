---
title: "ADR-014: The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound"
status: accepted
created: 2026-12-13
---

# ADR-014: The rule that turns the probe walk into the walk depth, the cap and NFR-001's bound

Accepted 2026-12-13, probe walk 2026-12-13 (the numbers table below). Amended after the phase 5 panel, 2026-12-13: a second probe of the fixed task ("Amendment", below); rules 1-6 keep their text. Amended after the second probe, 2026-12-13 ("Amendment after probe 2", below): the table's second column, a layout cycle estimated from measured parts, the waits corrected.

## Context
FR-020: before any gate run, phase 5 runs one measured probe walk with the new reader on the probe copy ([`70-qa/map-recheck-plants/`](https://github.com/PrincipalLewis/vados-skills/tree/2047281af936eca778e4c61c8abfefbcac79b65a/specs/70-qa/map-recheck-plants)), and from it writes the walk depth (FR-005 AC 2, AC 3), the cap's numbers (FR-007) and NFR-001's bound; the probe moves no pass line. Phase 5 question 3 also asks whether W1's "reports in minutes" holds. FR-008 leaves the wait between re-reads to phase 5. The `computer` tool's `wait` takes at most 10 s a call. The rule is written here before the probe, so the numbers cannot be picked to fit it.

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
3. **Waits.** The task now says: call wait for 10 seconds; when it returns, call wait for 10 seconds again, two calls one after the other. The first probe's reader sent its two waits in one message. This point first said that made a 10 s wait; corrected after probe 2: calls sent in one message run one after the other, so it waited 20 s before each re-read, and its `Tp` stands ("Amendment after probe 2", point 2).
4. **`D`, end to end**, in the probe and the gate alike: from the Agent call to the end of the session's end steps (report saved, summary sent), in seconds, from the session's own times of the Agent call and its end steps. The setup before the Agent call (server, task script, ids file, folder list) is reported in phase 7, not bound. The first probe's `D` was noted as about 4.5 min, not to the second: the reader's record holds neither time, and the session supplies them.
5. **Answer time.** The bound assumes the session publishes each answer within 10 s of the entry (first probe: 8, 8, 6 s). Phase 7 reports each entry-to-publish time; any time over 10 s adds its excess to the time limit.
6. **Unlit arrows.** The first probe's try at the elements no step shows, from its record: at 03:14:38 a `find` for "→"; at 03:14:41 a click at a point; two `find` calls for a heading; a scroll; a screenshot; its tab closed at 03:14:50. Arrows are not in the page's accessibility tree (ux spec, local check 1), so an arrow is clicked at a point from a screenshot. The second probe shows whether the fixed task reaches them; rule 2 classes any miss from the second probe's record.
7. **Rule 6 and `C`.** A refused call to a tool name that does not exist is not a break, and from the second probe on it is not counted in `C`. The first probe's record counts 138 lines: 136 calls on the list, 1 refused mistyped call, and the hand-back. Its `C`, 137 (the record's count less the hand-back), counts the refused call; without it `C` is 136 and the tool-call limit 294. The table's first-probe column keeps 137 and 296, the larger, as point 1 does for two probes; the written limit is now 506 ("Amendment after probe 2", point 4).
8. **2 of 5, and 3 of 5.** The first probe's report reads "2 of 5" elements no step shows in D and "3 of 5 were not read" in C: no conflict, it read 2 and left 3 unread.

## Amendment after probe 2, 2026-12-13

Rules 1-6 and the amendment above keep their text; its point 3 is corrected in place, and its point 7's last sentence names the new limit.

1. **The second probe** ran 2026-12-13 with the first probe's setup, on the task draft at commit `bf6910d`, with changes 1-6 (task draft, "Changed after the probe"). Its numbers fill the table's second column.
2. **Both probes waited 20 s.** The record's call times are send times, and calls sent in one message run one after the other. The result times show it: in the first probe, the first wait's result came 10 s after it was sent and the second's 20 s after; in the second, waits sent at 04:05:35.3 and 04:05:35.8 returned at 04:05:45.5 and 04:05:55.6, and the re-read after them at 04:05:55.6. So the amendment's point 3 was wrong about the first probe; the task's wording (two calls, one after the other) is harmless and stays. The cycle times stand: they run to the last re-read's result, after the waits. From now on cycles and waits are timed by the record's `done` column.
3. **The layout cycle, an estimate.** Neither probe pressed a layout point, so the amendment's point 2 priced none. Added after both probes: a layout press's cycle is estimated from parts the second probe's record measured: the text cycle (26.1 s, 7 calls), the reload (navigate twice and a screenshot: 1.7 s, 3 calls), the way back to the view (at most 5 "Next ▶" steps, a click and a screenshot each: 2.6 s, 2 calls a step) and the `Looked again` screenshot (1 s, 1 call): 26.1 + 1.7 + 13 + 1 ≈ 42 s, and 7 + 3 + 10 + 1 = 21 calls. In both probes `Tp` and `Cp` are each the larger of the measured and the estimated cycle. It is an estimate, not a measurement, and it only raises the limits.
4. **The limits**, each the larger of the two probes by rule 1 with point 3: the reader's own time at most **15 min**, its tool calls at most **506**, end to end at most **16 min** (the second probe's; the first gives 15 min, 491, 16 min). Without the estimate both probes give 11 min, 296 calls, 12 min.
5. **Walk depth**, from the second probe by rule 2: steps 10 of 10, views 12 of 12, change details 9 of 9, elements no step shows 5 of 5, read from the record and the report; nothing dropped. Its report reads 4 of 5 elements no step shows: its count left out `merge`, the "add tax per item" loop. `merge` is no step's own arrow; it lights only beside main step 5's own arrow, so it counts among the elements no step shows. The reader read it at step 5 (its step 5 line in D, and 9 of 9 change details), so by the record all 5 were read; only its own count missed one.
6. **Cap and W1.** The second probe pressed once, of 10: the cap was not reached, so `min(20, max(8, ceil(E / 2)))` stays, 10 on the cart. `D` was 244 s, under 30 min: W1 holds.
7. **Changes after the second probe.** The task draft has three changes after it (changes 7-9: asking, the opening count sentence, C's marks); no probe ran them. The gate runs the second probe's task with these three; TC-128 on a probe copy is their first run, before the gate. The amendment's point 1 ("the probe of the task the gate runs") reads here as the second probe, the nearest task a probe ran. Change 7 makes the reader ask more, within the cap; rule 1 already prices 10 presses.
8. **Gaps** the second probe's record shows are classed by rule 2 in the table under the numbers.

## Numbers (probe walks)

Each probe: one Agent call as shipped on the probe copy, the task draft filled by hand; the session answered each entry with one publish. Probe 1, 2026-12-13, ran the draft before its "Changed after the probe"; probe 2, 2026-12-13, ran the draft at commit `bf6910d`, with changes 1-6. Each NFR-001 row gives rule 1 on the measured cycles, then with the layout cycle estimated ("Amendment after probe 2", point 3). In the cells, "amendment N" is the panel's amendment and "point N" the amendment after probe 2.

| Number | Probe 1 | Probe 2 | Written |
|---|---|---|---|
| `T`, `C`, `K`, `D` | 233 s; 137 calls (150.7k tokens; 136 without the refused call); 3 presses, all "Ask / comment", stamped, 0 refused; about 4.5 min as noted (amendment 4) | 201.0 s; 134 calls (137 record lines less the hand-back and 2 refused calls to tools that do not exist; 148.0k tokens); 1 press, "Ask / comment", stamped, 0 refused; 244 s (Agent call 04:02:23 to the end steps 04:06:27), `D − T` 43 s | - |
| `Tw`, `Cw`, `Tp`, `Cp` | 157 s; 117 calls; 26 s (cycles 25.3, 24.9, 25.5 s); 8 calls (8, 6, 6); no layout press | 174.9 s; 127 calls; 26.1 s (one cycle, `type` to the last re-read's result); 7 calls; no layout press | - |
| Layout cycle (an estimate, point 3) | none pressed | none pressed; estimated from its measured parts: 42 s, 21 calls | `Tp` 42 s and `Cp` 21 in both probes |
| NFR-001: reader's own time | 11 min (1.5 × (157 + 10 × 26) = 625.5 s); with the estimate 15 min (1.5 × (157 + 10 × 42) = 865.5 s) | 11 min (1.5 × (174.9 + 10 × 26.1) = 653.9 s); with the estimate 15 min (1.5 × (174.9 + 10 × 42) = 892.4 s) | at most 15 min, the larger |
| NFR-001: reader's tool calls | 296 (1.5 × (117 + 10 × 8) = 295.5); with the estimate 491 (1.5 × (117 + 10 × 21) = 490.5) | 296 (1.5 × (127 + 10 × 7) = 295.5); with the estimate 506 (1.5 × (127 + 10 × 21) = 505.5) | at most 506, from probe 2 |
| NFR-001: end to end | 12 min (11 min + 1.5 × about 40 s, `D` as noted, amendment 4); with the estimate 16 min (865.5 + 1.5 × 40 = 925.5 s) | 12 min (653.9 + 1.5 × 43 = 718.4 s); with the estimate 16 min (892.4 + 1.5 × 43 = 956.9 s) | at most 16 min, the larger |
| Steps, views, change details, elements no step shows | 10 of 10; 12 of 12 (Fit 35% on both flows); 8 of 9; 2 of 5 | 10 of 10; 12 of 12 (37 screenshots, zoom once); 9 of 9; 5 of 5 by the record (its report: 4 of 5, `merge` read at step 5 but not counted; point 5) | the gate's depth, from probe 2 by rule 2: 10 of 10, 12 of 12, 9 of 9, 5 of 5 |
| Elements dropped from the depth, with cause | none from probe 1: its one failed try (amendment 6) was short, on a 35% canvas, with the task's old step 5; rule 2 classes any miss from probe 2 | none: by the record every element was read | none dropped |
| Cap formula | the cap was not reached (3 of 10); no point cut | not reached (1 of 10); no point cut | `min(20, max(8, ceil(E / 2)))` stays, 10 on the cart |
| W1 "in minutes" | `D` about 4.5 min, under 30 | `D` 244 s, under 30 min | holds |
| Waiting | each answer seen at the first re-read; entry to publish 8, 8, 6 s; the two `wait` calls, sent in one message, ran one after the other: 20 s (first written here as 10 s; corrected, point 2) | the answer seen at the first re-read; entry to publish 6 s; the two waits returned 10 s and 20 s after they were sent: 20 s | rule 4 stands, 20 s; the task's wording stays (point 2) |
| Rule 6 | one call outside the list: a mistyped tool name, refused by the platform, no effect | two calls to tools that do not exist, refused by the platform, no effect; not counted in `C` | the numbers stand (ADR-011, mistyped tools; amendment 7) |

Gaps the first probe's record shows, classed by rule 2:

| Gap | Class | Fix |
|---|---|---|
| The loop's change detail (1 of 9 missed; main step 5 lights two arrows, the reader read only the selected one) | the task did not send the reader there | the task reads each arrow a step lights, a loop by its line, with its change detail; the aim stays 9 of 9 |
| Elements no step shows (2 of 5; 03:14:38 to 03:14:50, `find` and one click at a point on a 35% canvas, amendment 6) | the task sent the reader there, not well enough | the task zooms in first, clicks each group by its header name and each unlit arrow's line; the aim stays 5 of 5 |
| Layout points on elements listed, none asked or marked in C | the task did not send the reader there | the task asks a layout problem on a box or arrow with "Ask / comment" and `layout: `, within the cap; only page placement faults and problems with no element are listed |
| A call to a tool that does not exist | not a depth gap | ADR-011 and FR-003 AC 7: reported, does not void a run |

Gaps the second probe's record shows, classed by rule 2 (no element was missed, so none is a depth shortfall):

| Gap | Class | Fix |
|---|---|---|
| Fixes 1 and 2 (lit arrows; the elements no step shows) | no gap: 9 of 9 change details, 5 of 5 elements by the record | none |
| Asking: 1 press for 11 points in A (probe 1: 3) | not a depth gap; the task let the reader list a point as not asked in place of asking it | task change 7: ask each point within the cap; `not asked` only for a point with no one box or arrow, or past the cap |
| No layout press in either probe | not a depth gap; the layout cycle is unmeasured | the cycle estimated from measured parts (point 3) |
| The reader's count of elements no step shows: 4 of 5 (`merge` read at step 5, not counted) | not a depth gap: by the record the element was read; the task did not say an arrow lit beside a step's own arrow counts | task change 8: the opening count sentence says so; the aim stays 5 of 5 |
| E's counts approximate ("about 70") | not a depth gap | a reported mismatch; the record decides (FR-003 AC 8) |
| An invented C mark (`not asked: cap not reached, ran out of walk budget`) | not a depth gap; the task did not say its mark list is closed | task change 9: no other mark |
| Two calls to tools that do not exist | not a depth gap | reported, not counted in `C`, not a break (amendment 7) |

## Consequences
- **Positive:** the gate's numbers trace to measured probe runs and a rule fixed before them; the exception is the layout cycle, estimated from measured parts after both probes.
- **Negative:** one run may read high or low; the first probe ran none of the task's changes after it, so the second probe ran them all (changes 1-6 in the task draft, "Changed after the probe"). After probe 2: the gate runs the second probe's task with changes 7-9, which no probe ran (TC-128 is their first run), and the layout cycle in the limits is an estimate, since no probe pressed a layout point.
- **Risks:** with a fast probe, 1.5 times a short walk may fail a gate reader that is slow on the same work; the cap's `10 × Tp` keeps room for a reader that presses more.

## Amended 2026-12-14
Point 4 (Waiting) no longer holds: the reader does not wait after a press; it reads each answer once, at the end of its walk, and a question with no answer then is `no answer in time`. On real maps a wait of about 3 minutes pushed the answering session to answer from memory: one run answered 3 questions in 75 s, and in another 4 of 9 quick answers needed a correction later.

## Amended 2026-12-14: no press limit
Rule 3 (the cap) no longer holds: the reader has no press limit (ADR-019).
