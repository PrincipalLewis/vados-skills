---
title: "Validation Results: change detail on flagged boxes"
status: active
created: 2026-12-10
source: specs/10-research/hypotheses.md
decision: BUILD
---

# Validation Results: change detail on flagged boxes

**Commit decision:** BUILD
**Decision maker:** Human (Phase 3 gate)
**Reasoning:** the owner chose BUILD on 2026-12-10 after trying the mock, with no further comment. In the sitting the owner asked to keep all three forms and all three ways in, and chose to require the detail on every flagged element. No hypothesis was invalidated; the open points are questions for the spec.

**Confidence:** LOW for every hypothesis, before and after. One reader, one sitting, one real map; the reader's judgement is a self-report, not a measured restatement. A verdict says whether the invalidation criteria fired, not that the confidence rose.

## What was done

**Authoring trial (H12).** The detail (one why sentence, 1–4 Today → Planned rows, and Today / Planned step lists where the element has inner steps) was written for every flagged element of two maps:

| Map | Flagged elements | Detail written | Today statement read in the code | Step lists made sense | Model size | Time |
|---|---|---|---|---|---|---|
| `references/example-model.json` | 9 (3 boxes, 6 arrows) | 9 | not applicable: the example is made up | 1 | 5,468 → 7,633 bytes (+40%, about 240 per element) | a few minutes, by hand |
| One real design map of the owner (not in this repo) | 23 (9 boxes, 14 arrows) | 23 | 23, by a subagent at the map's pinned commits; 2 of the 23 read a second time and matched | 6 | 41,389 → 56,161 bytes as compact JSON (+36%, about 640 per element); 51,930 bytes on disk before | 11 minutes, one subagent |

For a `proposed` element, "read in the code" means reading what does that job today, or searching the pinned commits and finding nothing. The why sentences have a median of 20 words; an element has 2.9 rows on average. Of the 23: 11 are complete with no note; 9 have complete rows plus a note of an open question about the design; 3 have a Planned cell that says the design does not tell (13%; the invalidation line was a fifth). No Today cell is unknown.

**Mock (H1, H2, H4, H5, H8).** A scratch copy of `live/graph.html` got a pop-up, and a read-only page was built from each map with its detail. Not in this repo; phase 6 builds it for real. Three ways in (double-click on a box or arrow, a click on the box's flag, a link in the side panel), three forms (rows, small flow, sentences drawn from the rows), closed by a click outside, ✕ or Esc. Checked in a browser: double-click opens it on a box and on an arrow, the flag and the panel link open it on a box; a click outside, ✕ and Esc each close it. On the real map's busiest element the pop-up is 402 px high as rows and 461 px as a small flow in a 900 px window, with no scrolling; it sits beside the box and covers the boxes on that side.

**The owner's sitting.** The owner tried the real-map mock on a `changed` box, a `proposed` box and a `changed` arrow, and answered four questions (paraphrased):
- Form: could not choose; asked to keep all three, with the switch.
- Still unclear after reading: nothing.
- Way in: asked to keep all three.
- Rule: detail required for every flagged element.
- The mock's counter after the sitting, less the two opens made while checking it: 8 by double-click, 1 by the flag, 2 by the panel link. The owner had been told all three ways in.

## Hypothesis Results

### H1: Today → Planned rows
**Verdict:** PARTIALLY VALIDATED
**Confidence:** LOW → LOW
**Supporting evidence:**
1. The owner reported nothing unclear about what changes on the three elements (the sitting).
2. Rows could be written for 32 of 32 flagged elements, 1–4 each (the trial).
3. Other tools use the same shape (`product-research.md`, finding 7).

**Contradicting evidence:**
1. None. The owner did not prefer rows over the other forms.

**Gaps:**
- The owner's restatement was not compared with the source; "nothing unclear" is a self-report.
- A 12-word cell cannot hold a figure plus "estimated, not measured"; "not there" reads oddly in a row about added time or size (the trial).

### H2: A small flow of what was and what will be
**Verdict:** PARTIALLY VALIDATED
**Confidence:** LOW → LOW
**Supporting evidence:**
1. The owner wants it kept (the sitting).
2. The page draws it with plain boxes, no library (the mock).

**Contradicting evidence:**
1. Step lists made sense for 6 of 23 elements on the real map and 1 of 9 on the example: jobs, services, a method, a write. Datastores, results and plain calls have no inner steps.
2. The marks (new, changed, gone) do not fit a step that changes for some inputs and stays for others (the trial).

**Gaps:**
- Whether the owner restates the how better from the flow than from rows was not measured.

### H4: One sentence for the why
**Verdict:** PARTIALLY VALIDATED
**Confidence:** LOW → LOW
**Supporting evidence:**
1. The owner reported the why as clear on all three elements (the sitting).
2. One sentence of at most 25 words could be written for 32 of 32 elements (the trial).

**Contradicting evidence:**
1. None.

**Gaps:**
- Self-report on three elements. The metric (fewer "why" questions) can only be read after release.

### H5: Separate Today and Planned texts
**Verdict:** PARTIALLY VALIDATED
**Confidence:** LOW → LOW
**Supporting evidence:**
1. The owner reported no confusion of versions in the pop-up (the sitting).
2. The labels are the version switch's own words.

**Contradicting evidence:**
1. None in the pop-up.

**Gaps:**
- The element's short description outside the pop-up was left as it is; it still mixes today and the plan on a `changed` element. Its rule is for the spec.
- The owner was not asked to name the version of single texts, as the method asked.

### H8: A pop-up on double-click
**Verdict:** PARTIALLY VALIDATED
**Confidence:** LOW → LOW
**Supporting evidence:**
1. It works on boxes and on arrows, next to click-to-select and drag (the mock).
2. The detail fits without scrolling (the mock).
3. The owner accepted the pop-up and its size, and opened it by double-click 8 times of 11 (the sitting).

**Contradicting evidence:**
1. The owner asked for all three ways in, not double-click alone.
2. The browser's own double-click event cannot be used: the page redraws every box on each select, so the second click lands on a new element. Two selects of one element within 450 ms work instead (the mock).
3. The pop-up covers the boxes beside it (the mock). The owner did not object.

**Gaps:**
- Whether a reader who was not told finds the double-click: the owner was told all three ways in. The sources say it is not looked for (`product-research.md`, finding 11); the flag and the panel link are the visible ways in.

### H12: A flagged element must say what changed
**Verdict:** VALIDATED
**Confidence:** LOW → LOW
**Supporting evidence:**
1. Detail was written for 32 of 32 flagged elements. On the real map no Today cell is unknown, and 3 of 23 elements (13%) have a Planned cell the design does not tell; the invalidation line was a fifth. Under the owner's rule those 3 are investigated before the map is shown, or marked `uncertain`.
2. The owner accepted the cost (11 minutes, +36%) and chose "required for every flagged element" (the sitting).
3. Writing it surfaced open questions about the design on 12 of 23 elements (3 inside a cell, 9 as a note), and three places where the code today is finer than the map's text: the investigation the owner asked to happen when the map is built.

**Contradicting evidence:**
1. None.

**Gaps:**
- One real map. The 23 "read in the code" marks are a subagent's; 2 were read again.
- One mark per element, while its rows can mix facts read in the code with figures taken from the design.

## Also judged

- **H3 (backlog), three labelled sentences:** shown as the third form. The owner wants it kept beside rows and the small flow. It is drawn from the rows, so it costs no writing.
- **H7 (backlog), the side panel:** the panel keeps a link that opens the pop-up; the detail itself is not shown in the panel.

## Summary

| Hypothesis | Verdict | Confidence | Drives spec? |
|-----------|---------|------------|-------------|
| H1 Today → Planned rows | PARTIALLY VALIDATED | LOW | Yes |
| H2 A small flow of what was and what will be | PARTIALLY VALIDATED | LOW | Yes, where an element has inner steps |
| H4 One sentence for the why | PARTIALLY VALIDATED | LOW | Yes |
| H5 Separate Today and Planned texts | PARTIALLY VALIDATED | LOW | Yes |
| H8 A pop-up on double-click | PARTIALLY VALIDATED | LOW | Yes, with the flag and the panel link as ways in |
| H12 A flagged element must say what changed | VALIDATED | LOW | Yes |

**Overall signal:** 1 validated, 5 partially validated, 0 invalidated, 0 inconclusive.

## Initiative Split

No split — proceeding as single initiative. The detail in the model, the rule that requires it and the pop-up that shows it ship together: none is useful without the others.

## For Phase 4 (Spec)

The following validated hypotheses should drive the product spec:
- H12: the detail is required on every `changed` and `proposed` box and arrow, and the model check refuses one without it; what cannot be established is `uncertain`, not `changed`.
- H1: 1–4 rows per element: what, Today, Planned. A `proposed` element has no Today.
- H4: one why sentence, at most 25 words: the reason, and which existing way it replaces.
- H2: Today and Planned step lists, at most 5 steps each, only where the element has inner steps.
- H5: every text in the pop-up sits under Today or Planned; the spec sets the rule for the short description of a `changed` element.
- H8: a small pop-up beside the element; ways in: double-click, the flag on the box, a link in the side panel; ways out: a click outside, ✕, Esc. Three forms with a switch: rows, small flow, sentences.

For the spec to settle, from the trial:
- where a gap in the design goes ("the design does not say …"): 12 of 23 elements had one, 3 of them inside a Planned cell; and whether such an element may stay `changed` or `proposed`;
- how a row says which of its facts were read in the code;
- the wording for a `proposed` element's empty Today, and for rows about a measure;
- a step that changes only for some inputs;
- what the read-only copy and the flow pictures show.

Success criteria MUST be based on these hypothesis predictions — do not invent new metrics:
- questions on flagged elements: from about 16 to 8 or fewer per 100 flagged elements;
- "what exactly" questions: from about 6 to 3 or fewer per 100;
- "why" questions: from about 5 to 2 or fewer per 100;
- 100% of flagged elements carry detail;
- no question of the kind "is this new or existing" on a `changed` element;

each over the next two design maps after release.

## Correction (2026-12-10, phase 4 review)

The predictions' baseline (about 16 questions per 100 flagged elements) was taken on the 7 reviews that had a page question; over all 18 reviews it is about 7 per 100 (31 on 442). The predictions keep their meaning, questions on flagged elements fall by half, and `../20-product/requirements.md` restates baseline, targets and window on all maps.
