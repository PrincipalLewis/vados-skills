---
title: "Measurement Results: change detail on flagged boxes"
status: draft
created: 2026-12-11
deploy-date: 2026-12-11
---

# Measurement Results: change detail on flagged boxes

Setup, written at the release (merge commit `42c3414`, 2026-12-11T09:00Z). This file holds the whole plan, so the Day 7 and Day 30 runs need no other spec file. It stands in for the product spec's measurement plan, the hypotheses and the validation results; for what the feature is, read `../change-detail-on-flagged-boxes.md`. The initiative brief and the other run documents are kept as released at [`fd92c80`](https://github.com/PrincipalLewis/vados-skills/tree/fd92c8094ec867ef74204621b48fa31d7eb5c174/specs).

## Metrics

Counts are per 150 flagged elements (boxes and arrows marked `changed` or `proposed`). The baseline is all 18 past reviews by one reader, 2026-11-18 to 2026-12-10: 31 questions on 442 flagged elements (181 boxes, 261 arrows).

| Tier | Metric | Baseline | Target | Day 7 | Day 30 | Status |
|------|--------|----------|--------|-------|--------|--------|
| Primary | Questions sent from the page about flagged elements | about 10 (31 of 442) | 5 or fewer | | | not started |
| Secondary | "What exactly" questions | about 4 (11 of 442) | 2 or fewer | | | not started |
| Secondary | "Why" questions | about 3 (9 of 442) | 1 or fewer | | | not started |
| Secondary | "Is this new or existing" questions on a `changed` element | present ("several") | none | | | not started |
| Guardrail | Today texts that are wrong | not measured; 1 found before the release (below) | alert at 1 or more of 5 Today cells per map; from 2026-12-14 (ADR-018), 1 or more of the Today claims the re-read checks | | | not started |
| Guardrail | "This is wrong" on an element that has a detail | none yet | alert at any; read each | | | not started |
| Guardrail | Elements marked `uncertain` | 29 of 2,066 (1.4%), in 10 of 18 maps | alert above 3% on a map | | | not started |
| Guardrail | Authoring time per flagged element | about 30 s (11 min for 23, the authoring trial*) | alert if it doubles, or the owner says a map takes too long | | | not started |
| Guardrail | Model growth per flagged element | about 640 bytes as compact JSON (41,389 → 56,161 bytes, the authoring trial*) | alert if it doubles | | | not started |

\* The authoring trial, before the build: details written for the 23 flagged elements of one real map, by one subagent.

The secondary counts are too small to pass or fail on. They say where to look.

On any alert: read the entries it names; the owner then decides to keep, change or roll back. The rollback is in `../change-detail-on-flagged-boxes.md`, "Rollback": it brings back the skill files of `710102a` through a pull request and keeps `specs/`.

### Window

- A map counts when it was first published after the release with the released skill: the earliest `createdAt` in its `feedback.ndjson` is after 2026-12-11T09:00Z (for a map with no feedback, its folder was made after that time), and every flagged element of its model carries a `changeDetail`. An installed copy changes only when it is updated, so a map written by an older copy has no detail and does not count. This also leaves out the map walked before the release.
- Every map reviewed counts, with or without a question. A map with no question is the best result, and a rule that counted only maps with questions would drop it.
- Questions a Claude session sent through the page, and not the reader, do not count. The log does not mark who sent an entry. A session that sends one names its `id` in chat; the owner keeps the list from the first map after the release and confirms it before counting.
- The window closes when its maps hold at least 150 flagged elements and number at least two: about 6 maps at the past average of 25 flagged elements a map. For a larger window the targets scale and round down (target = floor(5 × flagged / 150)).
- The window is counted in maps, not days. At Day 7 or Day 30 it may not be full. Then report the counts so far and say so.

### Counting rule

For each map in the window:
1. Flagged elements: the nodes and edges of `model.json` whose `status` is `changed` or `proposed`.
2. Questions: the entries of `feedback.ndjson` whose `type` is `explain` ("Explain this") or `note` ("Ask / comment"), whose `targetType` is `node` or `edge`, and whose `targetId` is a flagged element. The baseline counted the same two types (33 "Explain this" and 12 "Ask / comment" across all elements, 31 of them on flagged ones).
3. Leave out the session entries above.

Limits, as for the baseline: page clicks only (questions asked in chat are missing, so every count is a lower bound); an element's status is read from the map's last revision.

### Hand-sort kinds

The same person sorts the questions on flagged elements, with these kinds, for the baseline and for the window:

| Kind | Baseline (of 31) | What it asks |
|---|---|---|
| Bare "Explain this" | 7 | nothing written; it counts in the primary metric and is not sorted further |
| What exactly | about 11 | what the element does or changes: which field, which call, what the change is at all |
| Why | about 9 | why this way, most often why not the existing or usual way |
| Correction or request | 4 | says something is wrong, or asks for a change |
| Is this new or existing | several, within the above | whether the thing is really new, on a `changed` element |

The page does not record which way in or which form the reader used. The owner reports that at the Day 7 check-in.

### Guardrail sources

- Today texts: at each map's first revision, a reader who did not write them reads 5 Today cells against the code at the element's `source`. From 2026-12-14 (ADR-018) step 2's re-read checks every claim; count its wrong Today claims, and report maps before and after that date apart.
- "This is wrong": `feedback.ndjson` entries of `type` `challenge` without an `optionId`, on an element whose `changeDetail` is present (flagged, or `removed` with a detail). "Use this instead" also sends `challenge`, with the `optionId` of the alternative picked (`live/graph.html` L458); those do not count.
- `uncertain`: the share of all nodes and edges in `model.json` with that status.
- Authoring time: the author states the time of the detail pass when the first revision is published.
- Model growth: the bytes of `model.json` as compact JSON, with and without its `changeDetail` fields, divided by the flagged elements. `publish.mjs` writes the file indented, about a quarter larger.

Before the release, the walk on one real map found a wrong method name under Today, and a figure measured on a smaller setup under Planned. It was found while reading the map, not by the 5-cell check, and it meets the alert wording. Both were corrected in the map's next revisions. The map is outside the window.

## Hypothesis Outcomes

Each prediction as the hypotheses wrote it, and as the measurement plan restated it on all maps. The first baseline (about 16 per 100) was taken on the 7 reviews that had a question. The plan keeps the predictions' meaning (questions fall by half) on the all-maps baseline.

| Hypothesis | Prediction | Restated per 150 | Actual | Outcome |
|-----------|-----------|-----------|--------|---------|
| H1: Today → Planned rows | "what exactly" questions from about 6 to 3 or fewer per 100 | about 4 → 2 or fewer | | not measured yet |
| H2: A small flow of what was and what will be | as H1 after the release | about 4 → 2 or fewer | | not measured yet |
| H4: One sentence for the why | "why" questions from about 5 to 2 or fewer per 100 | about 3 → 1 or fewer | | not measured yet |
| H5: Separate Today and Planned texts | no "is this new or existing" question on a `changed` element | none | | not measured yet |
| H8: A pop-up on double-click | questions on flagged elements from about 16 to 8 or fewer per 100 | about 10 → 5 or fewer | | not measured yet |
| H12: A flagged element must say what changed | 100% of flagged elements carry detail, at an authoring cost the owner accepts | the strict level passes on each map; the authoring-time guardrail | | not measured yet |

The validation verdicts: H12 VALIDATED; H1, H2, H4, H5 and H8 PARTIALLY VALIDATED; all at LOW confidence.

### What follows

- **Target met:** the detail stays required, and the other requirements of the build stand. They were exploratory: only the rule that a flagged element needs its detail (H12) rested on a validated hypothesis.
- **A pass alone is weak evidence.** Questions cluster: 4 of the 18 past maps hold 29 of the 31. With no change at all, 2 of 13 windows of consecutive past maps meet the target, and about a quarter of windows drawn at random. A pass counts only when the window's maps were reviewed on the page, and the questions are read whatever the count.
- **Target missed:** read the questions on flagged elements. A question on an element whose detail was there means the rows or the why are not doing their job: look again at the form (rows, small flow, sentences) and the caps (the word limits: a why of 1 to 25 words, a cell of 1 to 12) (H1, H4). A question because the pop-up was not found: look again at the ways in (H8). The owner then decides: keep, change the form, or make the detail optional.
- **Other causes.** Questions can fall because the next maps are smaller, in a domain the reader knows, or reviewed in chat, where questions are not logged. They can rise because a clearer change invites sharper questions. A count alone does not tell; read the questions.

## Learning Rate

Filled at Day 30. Hypotheses under measurement: 6 (H1, H2, H4, H5, H8, H12).

## Setup check

Each source, checked against `main` at `42c3414`. The skill sends nothing anywhere; every source is a file in the map's own folder.

| Metric | Source | Status | Action needed |
|--------|--------|--------|---------------|
| Primary | `live/server.mjs` L87-90 appends each page entry to `feedback.ndjson` with `type`, `targetType`, `targetId`, `revision` and `createdAt`; the types are `note`, `choose`, `challenge`, `explain` (`live/model.mjs` L7) | FIRING: the 6 questions of the walk before the release were logged and answered | none: the counting script exists, kept on the owner's machine outside this repo; checked on test folders against hand counts |
| Secondary | the `text` of the same entries | FIRING | none; sorted by hand |
| Today texts wrong | the re-read, in the skill since #37 | IN THE SKILL: `SKILL.md` L45, before the first revision goes to the user a subagent that did not write them reads 5 Today cells against the code at each element's `source` and says in chat how many were wrong; from 2026-12-14 every claim, by `live/claim-check.mjs`, and the session says the re-read's line in chat | none for maps written by an installed copy updated after #37; for maps before that, the owner does it |
| "This is wrong" | `challenge` entries without `optionId` in `feedback.ndjson` | FIRING on reading the code (`live/graph.html` L469); the walk before the release logged none | none |
| `uncertain` share | `status` in `model.json` | FIRING | none; same script |
| Authoring time | the author's statement, measured since #37 | IN THE SKILL: `SKILL.md` L45 and L68, the details are written in one pass with `date` before and after, and the time is said in chat | as above |
| Model growth | `model.json` by script | FIRING: the counting script prints it | none |
| H12 | the strict level of `live/model.mjs`, run by `publish.mjs` on every publish | FIRING: a publish with a flagged element without detail is refused | none |

No dashboard: the counts come from the map folders on the owner's machine. They stay there and only counts go into this file.

## Schedule

```
Measurement Schedule for change detail on flagged boxes
Deploy date: 2026-12-11

Day 7 check-in: 2026-12-18
  -> Run `/measure` with "day 7" argument

Day 30 retrospective: 2027-01-10
  -> Run `/measure` with "day 30" argument

Guardrail monitoring: at each map's first revision
  -> The skill (installed copy updated after #37): re-reads 5 Today cells; says the measured time of the detail pass. From 2026-12-14 (ADR-018): re-reads every claim
  -> The owner (lost if missed): the ids of entries a session sent; the two above for maps written before the update
  -> Alert on: a wrong Today text; "This is wrong" on an element with a detail; uncertain above 3%; authoring time or model growth doubled
  -> On an alert: read the entries; the owner decides to keep, change or roll back
```

These are reminders for whoever started the run. No scheduled task was made.
