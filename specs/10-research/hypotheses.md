---
title: "Hypotheses: change detail on flagged boxes"
status: draft
created: 2026-12-10
source: specs/10-research/product-research.md
---

# Hypotheses: change detail on flagged boxes

Generated from discovery findings. 12 hypotheses across 4 sub-problems. 6 selected for validation.

**Confidence:** every hypothesis is LOW. Phase 1 rests on one reader's reviews and no user-need finding is above PARTIALLY CONFIRMED, so the score is the impact alone (HIGH 3, MEDIUM 2, LOW 1).

**Baseline for the metrics** (`product-research.md`, U1; page clicks only, so lower bounds): in 7 reviews with 189 flagged elements, the reader sent 31 questions about flagged elements, on 16 different ones: about 16 questions per 100 flagged elements, of which about 6 ask what exactly and about 5 ask why.

**Words:** a flagged element is a box or arrow whose status is `changed` or `proposed`. Today and Planned are the words of the page's version switch.

**The owner's selection, 2026-12-10** (paraphrased):
- Form: Today → Planned rows, or a small laconic flow of what was and what will be.
- Version: separate Today and Planned texts.
- Way in: a separate pop-up on double-click of the flagged element, closed by a click outside it or on its ✕; not big, because it explains one part.
- Read-only copy: nothing to test there; the detail must be in the model from the beginning. An element shown as changed or proposed must say what changed; if that is not known, it is investigated when the map is built, or the element is not shown as changed. This is H12.
- H4 was neither picked nor rejected. It stays in the test because the owner's first request names the why; the owner can drop it at the phase gate.

Six is one more than the five the skill advises. All six are judged in one sitting on one mock, plus one authoring trial, so the count adds no round.

## Selected for Validation

### H1: Today → Planned rows
> "We believe one short row per thing that changes (a field, a call, a rule: its value today, then its planned value) will let the reader of a flagged element say what changed without asking, measured by 'what exactly' questions on flagged elements falling from about 6 to 3 or fewer per 100 flagged elements, within the next two design maps after release."

- **Sub-problem:** SP1, the flag says it changed; what, why and how are missing
- **Impact:** HIGH
- **Confidence:** LOW
- **Score:** 3
- **Validation method:** a static mock of the pop-up for one `changed` box and one `proposed` arrow from one of the reader's own maps (kept out of this repo), with rows. The reader restates what changes for each, then we compare with the source. Shown beside H2 and H3.
- **Invalidates if:** the reader's restatement misses or reverses a row, or the reader prefers another form and restates better from it.
- **Assumptions:** a change can be cut into 1–4 named things with a value today and a planned value; a `proposed` element has rows with an empty Today.

### H2: A small flow of what was and what will be
> "We believe a small drawing of the element's steps today next to its planned steps, with the differing steps marked, will let the reader check how it changes, measured by the reader restating the planned order of steps correctly in the mock, and after release by 'what exactly' questions as in H1."

- **Sub-problem:** SP1
- **Impact:** MEDIUM
- **Confidence:** LOW
- **Score:** 2
- **Validation method:** the same mock, second variant: two short columns of steps (Today, Planned), at most 5 steps each, differing steps marked. The reader restates the how.
- **Invalidates if:** the reader takes longer or restates worse than from rows; or the steps cannot be written for the arrow.
- **Assumptions:** the element has inner steps worth showing; Claude can read them from the code; plain boxes and arrows drawn by the page are enough (no library). No study settles which form is faster (`product-research.md`, finding 13).

### H4: One sentence for the why
> "We believe one fixed sentence (why it changes, and which usual way it replaces) will answer the 'why this and not the usual way' questions, measured by 'why' questions on flagged elements falling from about 5 to 2 or fewer per 100 flagged elements, within the next two design maps after release."

- **Sub-problem:** SP1
- **Impact:** HIGH
- **Confidence:** LOW
- **Score:** 3
- **Validation method:** the mock carries the sentence on both elements, in every variant. The reader restates the reason and says whether a question remains.
- **Invalidates if:** the reader cannot restate the reason, or still asks why this and not the existing way.
- **Assumptions:** the reason is known when the map is written; one sentence holds it. The reason is on 4 of 80 `changed` boxes today.

### H5: Separate Today and Planned texts
> "We believe a `changed` element that always carries two labelled texts, Today and Planned, will end wrong readings of which version a text describes, measured by the reader naming the version of every text in the mock correctly, and after release by no question of the kind 'is this new or existing' on a `changed` element in the next two design maps."

- **Sub-problem:** SP2, I cannot tell which version the box text describes
- **Impact:** HIGH
- **Confidence:** LOW
- **Score:** 3
- **Validation method:** in the mock, every text sits under Today or Planned. The reader is asked, for three texts, which version each is.
- **Invalidates if:** the reader names a version wrongly, or reads the element's short description (outside the pop-up) as the other version.
- **Assumptions:** the labels of the version switch are understood; the element's short description gets a rule for which version it is. 45 of 80 `changed` descriptions carry no version word today.

### H8: A pop-up on double-click
> "We believe a small pop-up opened by a double-click on a flagged element, closed by a click outside it or on its ✕, will give the reader the detail without a button press and a wait, measured by the reader opening it on at least half of the flagged elements they select in the mock session, and after release by questions on flagged elements falling from about 16 to 8 or fewer per 100, within the next two design maps."

- **Sub-problem:** SP3, to get more I must press a button and wait, box by box
- **Impact:** MEDIUM
- **Confidence:** LOW
- **Score:** 2
- **Validation method:** the mock is a real page: double-click opens the pop-up over the map, a click outside or ✕ closes it. Watch whether the reader finds and uses it, whether the pop-up hides something they then need, and whether the detail fits without scrolling.
- **Invalidates if:** the reader does not open it unprompted on a flagged element, has to close it to read the map and reopen it, or the detail needs scrolling.
- **Assumptions:** double-click on a box does not fight click-to-select and drag; an arrow can take a double-click; a reader who was not told finds the way in. The sources read say a double-click is not looked for on a web page and a second level needs a visible, labelled way in (`product-research.md`, findings 10 and 11), so the mock also marks the flag on the box as a way in, to see which one the reader uses.

### H12: A flagged element must say what changed
> "We believe a rule that an element may be `changed` or `proposed` only when the model holds its detail (what changes, and why), checked when the model is validated, will leave no flagged element without detail, measured by 100% of flagged elements carrying detail in the next two design maps, at an authoring cost the owner accepts."

- **Sub-problem:** SP4, on the read-only copy there is no way to get more; and SP3
- **Impact:** HIGH
- **Confidence:** LOW
- **Score:** 3
- **Validation method:** an authoring trial: write the detail for every flagged element of the example model and of one of the reader's maps (kept out of this repo), each Today statement backed by the code. Count the elements where it could be written from the code, where it could not, the time, and the growth of the model file.
- **Invalidates if:** for more than a fifth of flagged elements the detail cannot be written from the code and the brief; or the time or size is more than the owner accepts.
- **Assumptions:** Claude can find today's behaviour in the code for a `changed` element; an element whose change is not known is investigated, or marked `uncertain`, not `changed`. A field the skill does not require stays empty (1 of 6 maps). 65 of 80 `changed` boxes carry a source link.

## Backlog (Not Selected)

### H3: Three labelled sentences are enough
> "We believe plain sentences under Today, Planned and Why, with no rows and no drawing, will let the reader restate a change as well as any richer form."

- **Reason deferred:** contrarian to H1 and H2; not picked. It is shown in the mock as the plain variant, so it gets a verdict as a side effect.

### H6: The text follows the version switch
> "We believe showing the today text in Today, the planned text in Planned and both in Compare will end wrong readings of the version."

- **Reason deferred:** the owner picked H5. It needs the switch wired to the panel, and hides one text in two of three views.

### H7: The side panel on the first click
> "We believe detail written with the model and shown in the side panel as soon as a flagged element is selected will remove the press and the wait."

- **Reason deferred:** the owner picked the pop-up (H8). Revisit if H8 is invalidated: the panel is the page's existing place for the selected element and needs no new gesture.

### H9: Only require the existing explain text
> "We believe requiring the existing `explain` text on every flagged element, with no new view, will be enough."

- **Reason deferred:** lowest score. That text is prose with a median of 61 words; the owner asked for something to scan. H12 keeps its useful half: the detail is required.

### H10: A teammate restates a change from the read-only copy
> "We believe a teammate reading the read-only copy will restate a flagged element's change without asking the author."

- **Reason deferred:** needs a teammate's time. The copy embeds the model, so it shows whatever H12 puts there; test after release.

### H11: One list of all changes
> "We believe one list of every flagged element (type of change, element, one line; a row highlights its element) will give a reader the changes faster than opening each element."

- **Reason deferred:** not picked. A different view from the owner's idea; revisit after release if readers ask for an overview.

## Summary

| # | Hypothesis | Sub-Problem | Impact | Confidence | Status |
|---|-----------|-------------|--------|------------|--------|
| H1 | Today → Planned rows | SP1 what, why, how missing | HIGH | LOW | SELECTED |
| H2 | A small flow of what was and what will be | SP1 | MEDIUM | LOW | SELECTED |
| H4 | One sentence for the why | SP1 | HIGH | LOW | SELECTED |
| H5 | Separate Today and Planned texts | SP2 which version | HIGH | LOW | SELECTED |
| H8 | A pop-up on double-click | SP3 click and wait | MEDIUM | LOW | SELECTED |
| H12 | A flagged element must say what changed | SP4 read-only copy; SP3 | HIGH | LOW | SELECTED |
| H3 | Three labelled sentences are enough | SP1 | MEDIUM | LOW | BACKLOG |
| H6 | The text follows the version switch | SP2 | MEDIUM | LOW | BACKLOG |
| H7 | The side panel on the first click | SP3 | HIGH | LOW | BACKLOG |
| H9 | Only require the existing explain text | SP3 | LOW | LOW | BACKLOG |
| H10 | A teammate restates a change from the read-only copy | SP4 | MEDIUM | LOW | BACKLOG |
| H11 | One list of all changes | SP4 | MEDIUM | LOW | BACKLOG |

**Correction (2026-12-10, phase 4 review):** the baselines per 100 flagged elements in the predictions above were taken on the 7 reviews with a page question. Over all 18 reviews they are about 7 (all questions), 2.5 ("what exactly") and 2 ("why"); see `validation-results.md` and `../20-product/requirements.md`.
