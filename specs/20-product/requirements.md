---
title: "Requirements: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Requirements

**Confidence: LOW** (`../10-research/validation-results.md`: one reader, one sitting with a mock). Only FR-002 rests on a validated hypothesis. Every other requirement is exploratory and is looked at again when the measurement window closes.

| Requirement | Rests on | Verdict in validation |
|---|---|---|
| FR-002, FR-012 | H12, required detail | validated (authoring trial, 32 of 32) |
| FR-001, FR-004 | H1 rows, H4 one why sentence | partially validated; the owner's "nothing unclear" is a self-report, no restate test was run |
| FR-005 | H2 small flow | partially validated; steps fit 6 of 23 elements |
| FR-006, FR-007 | the owner's wish to keep all three forms | not a hypothesis under test |
| FR-003, FR-008, FR-009 | H8 pop-up on double-click | partially validated; the owner was told the ways in |
| FR-011 | H5 Today / Planned texts | partially validated |
| FR-010, FR-013, FR-014, FR-015 | follow from the above and from the review of this spec | not tested |

Field names in the model are for phase 5; this file says "change detail", "why", "rows", "steps" and "open lines".

## Owner's decisions (2026-12-10)

Recorded here because they are not in the research files.

1. Detail is required on every `changed` and `proposed` box and arrow, written with the map.
2. A pop-up beside the element; ways in: double-click, the box's flag, a link in the side panel; ways out: click outside, ✕, Esc; three forms with a switch.
3. A map written before this change opens, shares and makes pictures as it is; its next revision requires the detail.
4. What the design does not say shows as "Open" lines and the element keeps its flag; when nothing is known about what changes, the element is `uncertain`.
5. A `removed` element may carry a detail and need not.
6. The written design doc does not list the change detail in this build.

## Functional Requirements

### FR-001: What a change detail holds
**Story:** US-001, US-002, US-009, US-011, US-015
**Requirement:** A change detail on a box or arrow holds a why, rows, and optionally steps and open lines.

Checked by the model check (counts, and words separated by spaces):
1. The why has 1 to 25 words.
2. There are 1 to 4 rows. A row has a *what* of 1 to 3 words, and a Today text and a Planned text of 1 to 12 words each.
3. On a `changed` element every row has both texts. On a `proposed` element a row's Today text may be left out. On a `removed` element a row's Planned text may be left out.
4. Steps, when present, are two lists, Today and Planned, of at most 5 steps each, each step 1 to 8 words. A Planned step may be marked new or changed; a Today step may be marked gone. On a `proposed` element the Today list may be empty; on a `removed` element the Planned list may be empty.
5. Open lines, when present, are at most 2 lines of 1 to 15 words each.
6. A detail is allowed on `changed`, `proposed` and `removed` elements only.

Writing rules (told to the author in `references/model.md`, not checked):
7. The why is one sentence: the reason, and, where the change replaces an existing way, which one.
8. A row holds what is known. What the design does not say is an open line, one thing per line, never a guessed cell.
9. On a `proposed` element a row leaves its Today text out where nothing exists today (the page shows "Not there"), never "none", "no call" or "0"; it gives one only for what exists now, such as the cost the new part replaces. A figure the design estimates and nobody measured is marked "(estimate)". Changed after the owner's walk on a real map (2026-12-11): about 18 Today cells there said only "none", "no call" or "0".
10. Every text is plain text; the page shows it as written and never as markup.
11. Each cell reads on its own to a reader who sees only the pop-up: a code name comes with what it does or takes, and a Planned cell leans only on the Today cell of its own row. Added after the owner's walk on a real map (2026-12-11), where two cells needed a question to be understood.
12. A row about a measure puts one figure in each cell, in the same unit on both sides; a figure measured on another setup is an open line; a Today figure for something that does not run today says so. Added after the same walk, where three cells needed a question: a scope set against a count, a figure from a smaller setup under Planned, and a Today time for a read that does not run today.

### FR-002: The check when a map is written or revised
**Story:** US-007
**Requirement:** The strict level of the model check refuses a model in which a `changed` or `proposed` box or arrow has no change detail, or in which a detail breaks FR-001.1 to FR-001.6.
**Acceptance Criteria:**
1. The strict level runs in two places: the check run on its own (`node model.mjs <file>`: the build step of `SKILL.md`, and in a cloud session also before each rebuild of the copy, since nothing is published through `publish.mjs` there), and `publish.mjs` on the draft it is about to publish.
2. Given a `changed` or `proposed` box or arrow without a detail, the strict level fails and names the element and what is missing.
3. Given a detail that breaks a count or a word cap, it fails and names the element, the part and the cap.
4. A detail on an `existing` or `uncertain` element fails: nothing is known to change on it.
5. A `removed` element without a detail passes.
6. A draft that fails is not published.
7. The example model passes the strict level and carries a detail on each of its flagged elements, one of them with steps and one with an open line. Its arrows do not repeat the rows of its boxes (FR-014).

### FR-003: The pop-up
**Story:** US-004, US-005
**Requirement:** The page shows an element's change detail in one small pop-up beside the element.
**Acceptance Criteria:**
1. The pop-up shows, top to bottom: the element's name (a box's label; for an arrow "from → to" and its label when it has one, so two arrows between the same boxes differ), its status and a close button; the why under the label "Why"; the form switch; the detail in the chosen form; the open lines, if any, each after the label "Open".
2. It is at most 430 px wide, never wider than the window less 24 px, and at most 80% of the window's height; taller content scrolls inside it, and that scrolling never scrolls the map.
3. Measured in the mock at 430 px wide: a detail at every cap (25-word why, 4 rows of 12-word cells) is 476 px high in the rows form, and about 615 px with two 15-word open lines. Both fit an 800 px window under the 80% limit. If phase 6 measures more, the caps stay and the pop-up scrolls.
4. For a box it sits beside the box, top edges level: to the right when there is room, else to the left, else under the box, else over it; when none has room, the place that needs the smaller move; then moved to stay inside the window. So it can cover part of its own box only in a window narrower than about 1,078 px (two pop-ups, the box and the gaps) that is also too short for under or over. The owner accepted this as a limit at the phase 7 gate (2026-12-11). For an arrow it sits beside the point clicked, or beside the arrow's middle when opened from the link.
5. An element that is not on screen is brought into view before the pop-up opens. An element that is not drawn (inside a closed group, or hidden by the version switch) opens the pop-up beside the box that stands for it; if nothing stands for it, the link is not shown.
6. At most one pop-up is open; opening another closes the first.
7. The map behind it stays visible and is not dimmed. The pop-up's size does not follow the map's zoom.

### FR-004: The rows form
**Story:** US-001, US-003
**Requirement:** The rows form shows each row as its *what*, its Today text and its Planned text, in a table with the column heads "Today" and "Planned".
**Acceptance Criteria:**
1. Each row shows three cells in that order; assistive technology reads it as a table with those column heads.
2. A row with no Today text shows "Not there" in the Today column; a row with no Planned text shows "Gone" in the Planned column.
3. The Planned cell carries the element's status colour.
4. It is the form shown the first time a reader opens a pop-up.

### FR-005: The small flow form
**Story:** US-009
**Requirement:** The small flow form shows the Today steps and the Planned steps as two columns of small boxes, top to bottom, with the marked steps told apart.
**Acceptance Criteria:**
1. The columns are headed "Today" and "Planned"; consecutive steps are joined by a down arrow.
2. A marked step carries a small word tag, "new", "changed" or "gone", besides its border: dashed for new, the changed colour for changed, struck through for gone. The tag is text, so assistive technology reads it.
3. An empty Today list shows "Not there" under "Today"; an empty Planned list shows "Gone" under "Planned".
4. On an element without steps the choice "Small flow" is shown disabled, and the pop-up shows the rows. The reason, "No inner steps for this element.", is its tooltip and its description for assistive technology.

### FR-006: The sentences form
**Story:** US-010
**Requirement:** The sentences form shows two sentences built from the rows, one starting "Today:" and one starting "Planned:".
**Acceptance Criteria:**
1. Each sentence lists the rows as "what: text", joined by "; ", and ends with a full stop.
2. A row without a Today text is left out of the Today sentence; when every row lacks one, it reads "Today: not there." The same holds for Planned, with "Planned: gone."
3. It needs no text beyond the rows.

### FR-007: The form switch
**Story:** US-010
**Requirement:** The pop-up has a switch with three choices, "Rows", "Small flow" and "Sentences".
**Acceptance Criteria:**
1. Choosing a form redraws the open pop-up in that form without closing it; keyboard focus stays on the chosen form.
2. The page keeps the reader's last choice for the next pop-up and the next visit on the same browser. On an element without steps a remembered "Small flow" shows the rows for that pop-up and stays remembered.
3. The chosen form is marked as pressed for assistive technology.

### FR-008: Ways in
**Story:** US-004, US-013
**Requirement:** A reader opens the pop-up of an element that has a change detail in three ways.
**Acceptance Criteria:**
1. A double-click on the box, on the arrow, or on the header of an open group: two clicks on the same element within 450 ms.
2. A click on the box's status flag. The flag shows a pointer and the tooltip "Today → Planned". Its clickable area is at least 24 by 24 px at 100% zoom.
3. The link "Today → Planned ▸" in the side panel, shown for the selected element under its why. It is a button a keyboard reaches. When the side panel is hidden, the link sits at the end of the one-line step bar that replaces the panel.
4. A single click still selects the element and a drag still moves it, as today; a double-click also leaves the element selected.
5. An element without a change detail has none of the three: no pop-up, a plain flag, no link.
6. The intro line of the page gains: "Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned." A reader who dismissed the earlier intro sees the intro once more.
7. By keyboard, the link reaches every box, and every arrow that is on a step of a flow. An arrow on no step and an open group's header cannot be selected by keyboard today; this build does not change that (NFR-003).

### FR-009: Ways out
**Story:** US-005, US-013
**Requirement:** The reader closes the pop-up in three ways, and the page closes it when it no longer belongs.
**Acceptance Criteria:**
1. A click or tap anywhere outside the pop-up. That click also does what it would do without the pop-up (select another element, start a pan, press a button).
2. The close button, labelled "Close" for assistive technology and shown as ✕.
3. The Esc key.
4. Focus. Opened from the keyboard, focus moves to the pop-up itself; Tab goes through the form switch and ✕. Esc or ✕ returns focus to the link, found again by its element, since the side panel may have been redrawn. Tab past the last control closes the pop-up and focus goes on to the control after the link. Opened with the pointer, the pop-up takes no focus.
5. The reader scrolling or zooming the map, or scrolling the window, closes the pop-up. When the page itself moves the map (a group opens or closes, a box is moved, the window is resized, the side panel is hidden), the pop-up takes its place again beside its element, and closes only if the element is no longer drawn. So does a step change (Next, Prev, Play, the step list), a flow change and a change of the version switch. Opening the pop-up stops Play.
6. A new revision of the model redraws the open pop-up from the new detail and places it again; it closes only if the element or its detail is gone.

### FR-010: The read-only copy and the pictures
**Story:** US-006
**Requirement:** The read-only copy shows the pop-up as the live page does; the flow pictures do not change.
**Acceptance Criteria:**
1. In a page written by `snapshot.mjs`, FR-003 to FR-009 hold with no connection to any server.
2. A picture written by `flow-images.mjs` and a diagram written by `flow-mermaid.mjs` show no pop-up and no change to the flag.

### FR-011: The side panel
**Story:** US-003
**Requirement:** The side panel says which version a flagged element's description is and points to the detail.
**Acceptance Criteria:**
1. For a selected `changed` element with a change detail, the description sits under the label "Today".
2. Under the description: "Why: " and the why sentence, then the link of FR-008.3.
3. For a selected `changed` or `proposed` element without a detail (a map written before this change): "Change detail was not written for this map." No "Today" label, no link.
4. A `removed` or `uncertain` element without a detail, and an `existing` element, show none of these.
5. The step block of the panel keeps its heading "What changes" and its one line about the step. The link is worded differently so the two are not taken for one.

### FR-012: Maps written before this change
**Story:** US-012
**Requirement:** The read level of the model check accepts a flagged element without a change detail, so a map written before this change opens, is shared and makes pictures as before.
**Acceptance Criteria:**
1. The read level runs where a stored model is read: the server at start and on reload, `snapshot.mjs`, `flow-images.mjs`, `flow-mermaid.mjs`, and `publish.mjs` when it reads the current model before the draft.
2. The read level accepts a `changed` or `proposed` element without a detail. Of a detail that is present it tests only the shape the page needs to draw it (the parts are there and are text); the caps and the status rules of FR-001.1 to FR-001.6 are tested at the strict level only, so a cap changed later never stops a stored map from opening.
3. When it meets flagged elements without a detail, the server and `snapshot.mjs` print how many, so the author sees it. When a stored model is faulty, the server prints the faults and the page shows them.
4. Publishing the next revision of such a map applies the strict level to the draft only (FR-002.1). So that revision carries a detail on every `changed` and `proposed` element, whatever the revision is for, an answer to one question and the closing revision included: about 12 minutes for a map of 25 flagged elements at the trial's speed. The skill tells the user so in chat before it starts.
5. A copy shared from a map that has no revision after this change shows FR-011.3 on its flagged elements; US-007 holds for maps written or revised after this change.
6. Known gap for phase 5: the read level cannot tell an old map from a new one whose author skipped the build step's check, and a first revision does not go through `publish.mjs`. Such a map opens without detail until its first publish. Phase 5 decides whether to close this.

### FR-013: What the skill tells the author
**Story:** US-008, US-014
**Requirement:** `SKILL.md` and `references/model.md` tell the author when and how to write the change detail.
**Acceptance Criteria:**
1. The research step says: for each element to be marked `changed` or `proposed`, establish today's behaviour in the code, the planned behaviour and the reason.
2. What to do when that fails: when part is unknown, the element keeps its status, the known part is the rows and the unknown part is an open line. When nothing about the change can be established, the element is marked `uncertain` and its description says what is not known (the owner's decision 4). An `uncertain` element that exists today cites `source`, so the Today view keeps it (FR-015).
3. `model.md` documents each part of the detail, its cap and one example, and FR-001.7 to FR-001.12.
4. A Today text of a `changed` element is read in the code, so the element cites `source`. This is a writing rule, as it is for `existing` elements; the made-up example model needs no source.
5. In `explain` mode Today is the code before the PRs and Planned is the code with them. `source` points at the code with the PRs, so a Today text is read in the same file before the PRs.
6. A step that changes only for some inputs is marked changed and names the input in its text.
7. The feedback step says: on "Explain this" or a question about a flagged element, correct or extend its change detail when the question shows it was unclear, besides writing `explain`.
8. Nothing private enters the skill; the example stays the made-up one (`README.md`, "Rules for every skill here").
9. A detail holds no secret value, credential or personal data; it names a setting, not its value. The copy of a map is shared with others.
10. When the server prints that flagged elements have no detail, the author writes them before showing the map.
11. The revision note says what the revision changed, without its number: the page writes "Revision N." before it (the walk on a real map showed "Revision 6. Revision 6: …").

### FR-014: What goes where
**Story:** US-003, US-008
**Requirement:** `references/model.md` gives each text of a flagged element one job, so a fact is written once.
**Acceptance Criteria:**
1. `description`: what the element is and does, in at most 2 sentences. For a `changed` element: today. For a `proposed` element: as planned. For an `uncertain` element: what it is, and what is not known. No "New: …" sentence.
2. The change detail of a box: what the box does differently.
3. The change detail of an arrow: what differs in the call (what is sent, what comes back, when it is made). It does not repeat the rows of the box at either end.
4. A step's `change`: one line on what differs at this step of the flow.
5. `explain`: the longer answer to a reader's question. It does not restate the rows.
6. The example model follows 1 to 5.

### FR-015: The Today view and `uncertain`
**Story:** US-007, US-011
**Requirement:** The Today view hides an `uncertain` element only when it cites no `source`, so an element that exists today and whose change is not known stays on the map.
**Acceptance Criteria:**
1. An `uncertain` box or arrow with a `source` is drawn in Today, Planned and Compare.
2. An `uncertain` box or arrow without a `source` is hidden in Today, as now.
3. This also holds for maps written before this change: an `uncertain` element that cites code shows in their Today view from this build on.

## Non-Functional Requirements

| ID | Category | Requirement | Threshold |
|----|----------|-------------|-----------|
| NFR-001 | Compatibility | The page stays one HTML file with no library and no build step | 0 new files loaded by the page; 0 dependencies added |
| NFR-002 | Security | Model text is shown as text | 0 uses of markup from the model in the pop-up; a detail holding `<b>` shows the characters `<b>` |
| NFR-003 | Accessibility | The pop-up is a labelled dialog, opened and closed by keyboard for the elements a keyboard can select today | role and name present; open by the link with Enter; close by Esc; focus as FR-009.4. Not covered, as before this build: arrows on no step, group headers |
| NFR-004 | Accessibility | Marks are not told by colour alone | each of new, changed, gone has a word tag (FR-005.2); "Not there" and "Gone" are words |
| NFR-005 | Compatibility | Light and dark themes | the pop-up uses the page's colour variables only; checked in both |
| NFR-006 | Compatibility | Existing gestures keep working | select by click, move by drag, group open and close, pan, zoom, the `[` key: unchanged in a check of each |
| NFR-007 | Data | Model growth is known | the example model's growth is recorded in the PR; the trial measured +36% to +40% |
| NFR-008 | Compatibility | Works with the version switch | Today, Planned and Compare each open the pop-up on any flagged element they show |

## Measurement Plan

The metrics are the hypotheses' predictions (`../10-research/validation-results.md`): questions about flagged elements fall by half. The review of this spec found the baseline was taken on the 7 reviews that had a page question, while the window counts every map. Both now use one rule: **every map reviewed, with or without a question.** A rule that counted only maps with a question would leave out the best result, a map with none.

Baseline, all 18 past reviews: 31 questions on 442 flagged elements (181 boxes, 261 arrows), about 7 per 100. In the 7 reviews with any page question it was 31 on 189, about 16 per 100; that figure is no longer the baseline. Lower bounds: page clicks only, one reader, today's status of each element.

**Window:** the maps reviewed after release, until they hold at least 150 flagged elements together, and at least two maps. About 6 maps at the past average of 25 flagged elements a map. Targets are whole counts for 150 flagged elements; for a larger window they scale and round down.

### Primary Metric
- **Metric:** questions sent from the page about flagged elements
- **Baseline:** about 10 per 150 flagged elements (7 per 100)
- **Target:** 5 or fewer per 150
- **Source:** each map's `feedback.ndjson` and `model.json`, counted by script

### Secondary Metrics
| Metric | Baseline per 150 | Target per 150 | Source |
|--------|----------|--------|--------|
| "What exactly" questions | about 4 (11 of 442) | 2 or fewer | `feedback.ndjson`, sorted by hand |
| "Why" questions | about 3 (9 of 442) | 1 or fewer | `feedback.ndjson`, sorted by hand |
| Questions of the kind "is this new or existing" on a `changed` element | present | none | `feedback.ndjson`, sorted by hand |

The secondary counts are too small to pass or fail on; they say where to look. The sorting is by hand, by the same person and the same written kinds for baseline and window. Which way in and which form the reader uses is not recorded by the page; it is the owner's report at the second look.

"Every flagged element carries a detail" (H12) is not a metric: FR-002 makes it so. It is checked once per map by the strict level passing.

### What follows
- **Target met:** the detail stays required; the exploratory requirements stand.
- **A pass alone is weak evidence.** Questions cluster: 4 of the 18 past maps hold 29 of the 31. With no change at all, 2 of 13 windows of consecutive past maps meet the target, and about a quarter of windows drawn at random. So a pass counts only when the window's maps were reviewed on the page, and the questions are read whatever the count.
- **Target missed:** read the questions on flagged elements. Asked on an element whose detail was there: the rows or the why are not doing their job, so look again at the form and the caps (H1, H4). Asked because the pop-up was not found: look again at the ways in (H8). The owner then decides: keep, change the form, or make the detail optional.

### Guardrail Metrics (MUST NOT degrade)
| Metric | Current | Alert if | Source |
|--------|---------|----------|--------|
| Today texts that are wrong | not measured | 1 or more of 5 Today cells per map, re-read against the code at their `source` by a reader who did not write them | a check at each map's first revision |
| "This is wrong" sent on an element that has a detail | none yet | any; read each | `feedback.ndjson` |
| Elements marked `uncertain` | 29 of 2,066 elements, in 10 of 18 maps (1.4%) | above 3% on a map: read which elements | `model.json` |
| Authoring time per flagged element | about 30 seconds (11 minutes for 23, the trial) | it doubles, or the owner says a map takes too long | the author states the time of the detail pass when the first revision is published |
| Model growth per flagged element | about 640 bytes (the trial) | it doubles | `model.json`, with and without detail, by script |

## Consider the opposite

For each P0 requirement, two reasons it could be wrong; and what else could move the metrics.

- **FR-001, rows (US-001).** (1) A change may not cut into "what / Today / Planned": a new policy, a moved owner. The why and one row may then be all there is. (2) Twelve words can force a vague cell where the reader needs the exact field name. Watch for "what exactly" questions that do not fall.
- **FR-001, why (US-002).** (1) The reason may be the design's whole argument, not one sentence; a one-liner can read as settled when it is contested. (2) The author may not know the reason and write a plausible one. The rule says: unknown goes in an open line.
- **FR-002, required (US-007).** (1) It can push the author to invent detail to pass the check; a wrong Today misleads more than none. The guardrail re-reads 5 Today cells a map; that is a sample, not a proof. (2) On a large map it adds minutes per revision and may slow the first draft the reader waits for.
- **FR-003, pop-up (US-005).** (1) A pop-up covers the neighbours the reader wants to compare with; the side panel would not. The owner chose the pop-up; the backlog holds the panel (H7). (2) A click on "Ask / comment" closes the pop-up the reader wanted to quote from.
- **FR-008, ways in (US-004).** (1) Double-click is not looked for on a web page; without the flag and the link it may never be found. Both are in. (2) The 450 ms window can turn two slow single clicks into a pop-up the reader did not ask for.
- **FR-010, read-only copy (US-006).** (1) No teammate has asked for it; the need is the owner's guess. (2) The copy grows with the model.
- **The metrics.** Questions can fall because the next maps are smaller, in a domain the reader knows, or reviewed in chat, where questions are not logged. Questions can rise because a clearer change invites sharper questions. A count alone does not tell; read the questions.
