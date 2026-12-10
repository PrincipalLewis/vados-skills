---
title: "Requirements: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Requirements

Confidence of every requirement: LOW (`../10-research/validation-results.md`). Requirements marked *exploratory* rest on a partially validated or unconfirmed point and are looked at again after the first two maps.

Field names in the model are for phase 5; this file says "change detail", "why", "rows", "steps" and "open lines".

## Functional Requirements

### FR-001: What a change detail holds
**Story:** US-001, US-002, US-009, US-011
**Requirement:** A change detail on a box or arrow holds a why, rows, and optionally steps and open lines, each within its cap.
**Acceptance Criteria:**
1. The why is one sentence of at most 25 words.
2. There are 1 to 4 rows. A row has a *what* of at most 3 words, a Today text and a Planned text of at most 12 words each.
3. On a `proposed` element a row's Today text may be left out; on a `changed` element every row has both texts.
4. Steps, when present, are two lists, Today and Planned, of at most 5 steps each, each step at most 8 words. A Planned step may be marked new or changed; a Today step may be marked gone. On a `proposed` element the Today list may be empty.
5. Open lines, when present, are at most 2 lines of at most 15 words each, each naming one thing the design does not say.
6. Every text is plain text: the page shows it as written and never as markup.

### FR-002: The model check requires the detail
**Story:** US-007, US-015
**Requirement:** The model check refuses a model in which a `changed` or `proposed` box or arrow has no change detail, or a detail outside FR-001's caps.
**Acceptance Criteria:**
1. Given a model with a `changed` or `proposed` box or arrow without a change detail, when the model check runs, then it fails and names the element and what is missing.
2. Given a detail that breaks a cap of FR-001 (count or words), the check fails and names the element, the part and the cap.
3. A `removed` element may carry a detail and need not; an `uncertain` element may carry one and need not.
4. An `existing` element with a detail fails the check: nothing changes on it.
5. A `changed` element with a detail and no `source` fails the check: its Today texts are statements about the code. Boxes of level `actor` or `outcome` are exempt, as they are for `existing`.
6. A draft that fails the check is not published (`publish.mjs` already refuses a failing draft).
7. The example model passes the check and carries a detail on each of its flagged elements, one of them with steps and one with an open line.

### FR-003: The pop-up
**Story:** US-004, US-005
**Requirement:** The page shows an element's change detail in one small pop-up beside the element.
**Acceptance Criteria:**
1. The pop-up shows, top to bottom: the element's name (a box's label, or "from → to" for an arrow), its status and a close button; the why under the label "Why"; the form switch; the detail in the chosen form; the open lines, if any, each after the label "Open".
2. It is at most 430 px wide and at most 72% of the window's height; taller content scrolls inside it.
3. A detail at every cap of FR-001 (25-word why, 4 rows of 12-word cells, 2 open lines) shows in the rows form without scrolling in a window 800 px high.
4. For a box it sits beside the box, not over it: to the right when there is room, else to the left; always fully inside the window. For an arrow it sits beside the point clicked.
5. At most one pop-up is open; opening another closes the first.
6. The map behind it stays visible and is not dimmed.
7. Its size does not follow the map's zoom.

### FR-004: The rows form
**Story:** US-001, US-003
**Requirement:** The rows form shows each row as its *what*, its Today text and its Planned text, in columns headed "Today" and "Planned".
**Acceptance Criteria:**
1. Each row shows three cells in that order; the column heads read "Today" and "Planned".
2. A row with no Today text shows "Not there" in the Today column.
3. The Planned cell carries the element's status colour (the page's colour for `changed` or for `proposed`).
4. It is the form shown the first time a reader opens a pop-up.

### FR-005: The small flow form (exploratory)
**Story:** US-009
**Requirement:** The small flow form shows the Today steps and the Planned steps as two columns of small boxes, top to bottom, with the marked steps drawn differently.
**Acceptance Criteria:**
1. The columns are headed "Today" and "Planned"; consecutive steps are joined by a down arrow.
2. A new step, a changed step and a gone step are each told apart by border and by one more cue than colour (dashed border for new, strike-through for gone).
3. An empty Today list shows "Not there" under "Today".
4. For an element without steps the form shows the rows and one line: "No inner steps for this element."

### FR-006: The sentences form
**Story:** US-010
**Requirement:** The sentences form shows two sentences built from the rows, one starting "Today:" and one starting "Planned:".
**Acceptance Criteria:**
1. Each sentence lists the rows as "what: text", joined by "; ", and ends with a full stop.
2. A row with no Today text is left out of the Today sentence; when every row lacks one, the sentence reads "Today: not there."
3. It needs no text beyond the rows.

### FR-007: The form switch
**Story:** US-010
**Requirement:** The pop-up has a switch with three choices, "Rows", "Small flow" and "Sentences".
**Acceptance Criteria:**
1. Choosing a form redraws the open pop-up in that form without closing it.
2. The page keeps the reader's last choice for the next pop-up and the next visit on the same browser.
3. The chosen form is marked as pressed for assistive technology.

### FR-008: Ways in
**Story:** US-004, US-013
**Requirement:** A reader opens the pop-up of an element that has a change detail in three ways.
**Acceptance Criteria:**
1. A double-click on the box, on the arrow, or on the header of an open group: two clicks on the same element within 450 ms.
2. A click on the box's status flag. The flag shows a pointer and the tooltip "What changes".
3. The link "What changes ▸" in the side panel, shown for the selected element under its description. It is a button a keyboard reaches.
4. A single click still selects the element and a drag still moves it, as today; a double-click also leaves the element selected.
5. An element without a change detail has none of the three: no pop-up, a plain flag, no link.
6. The intro line of the page names one way in: "Double-click a changed or proposed box or arrow to see what changes."

### FR-009: Ways out
**Story:** US-005, US-013
**Requirement:** The reader closes the pop-up in three ways.
**Acceptance Criteria:**
1. A click or tap anywhere outside the pop-up.
2. The close button, labelled "Close" for assistive technology and shown as ✕.
3. The Esc key.
4. When the pop-up was opened from the keyboard, focus moves into it, and closing returns focus to the link that opened it.
5. A new revision of the model that removes the element or its detail closes the pop-up.
6. Scrolling or zooming the map closes the pop-up, as does a step change (Next, Prev, Play, the step list), a flow change and a change of the version switch. Opening the pop-up stops Play.
7. The click that closes the pop-up also does what it would do without it (select another element, start a pan, press a button).
8. When keyboard focus leaves the pop-up, it closes.

### FR-010: The read-only copy and the pictures
**Story:** US-006
**Requirement:** The read-only copy shows the pop-up as the live page does; the flow pictures do not change.
**Acceptance Criteria:**
1. In a page written by `snapshot.mjs`, FR-003 to FR-009 hold with no connection to any server.
2. A picture written by `flow-images.mjs` shows no pop-up and no change to the flag.

### FR-011: The short description and the side panel
**Story:** US-003
**Requirement:** The skill's writing rules say which version a flagged element's short description is, and the side panel points to the detail.
**Acceptance Criteria:**
1. `references/model.md` says: the description of a `changed` element says what it does today; what changes goes in the change detail, not in a "New: …" sentence. The description of a `proposed` element says what it will do.
2. For a selected element with a change detail, the side panel shows the why under the description, then the link of FR-008.3.
3. The label of the description of a `changed` element in the side panel reads "Today".

### FR-012: Maps written before this change
**Story:** US-012
**Requirement:** A map written before this change opens, is shared and makes pictures as before; the detail is required when its next revision is published.
**Acceptance Criteria:**
1. The live page, `snapshot.mjs` and `flow-images.mjs` accept a model whose flagged elements have no change detail.
2. For a selected flagged element without a detail, the side panel shows: "Change detail was not written for this map."
3. `publish.mjs` and the model check run on its own (`node model.mjs <file>`) apply FR-002 to every model, old or new.

### FR-013: What the skill tells the author
**Story:** US-008, US-014
**Requirement:** `SKILL.md` and `references/model.md` tell the author when and how to write the change detail.
**Acceptance Criteria:**
1. The research step says: for each element to be marked `changed` or `proposed`, establish today's behaviour in the code, the planned behaviour and the reason; mark it `uncertain` when what changes cannot be established.
2. `model.md` documents each part of the detail, its cap and one example, and says: a Today text of a `changed` element is read in the code at its `source`; a figure taken from the design and not measured says so; what the design does not say goes in an open line, not in a cell.
3. `model.md` says a step that changes only for some inputs is marked changed and names the input in its text.
4. The feedback step says: on "Explain this" or a question about a flagged element, correct or extend its change detail when the question shows it was unclear, besides writing `explain`.
5. The cloud-session section needs no change: the detail is in the model.
6. Nothing private enters the skill; the example stays the made-up one (`README.md`, "Rules for every skill here").

## Non-Functional Requirements

| ID | Category | Requirement | Threshold |
|----|----------|-------------|-----------|
| NFR-001 | Compatibility | The page stays one HTML file with no library and no build step | 0 new files loaded by the page; 0 dependencies added |
| NFR-002 | Security | Model text is shown as text | 0 uses of markup from the model in the pop-up; a detail holding `<b>` shows the characters `<b>` |
| NFR-003 | Accessibility | The pop-up is a labelled dialog, reachable and closable by keyboard | role and label present; open by the panel link with Enter; close by Esc; focus returns (FR-009.4) |
| NFR-004 | Accessibility | Marks are not told by colour alone | each of new, changed, gone has a second cue (FR-005.2); text contrast uses the page's existing colours in light and dark |
| NFR-005 | Compatibility | Light and dark themes | the pop-up uses the page's colour variables only; checked in both |
| NFR-006 | Compatibility | Existing gestures keep working | select by click, move by drag, group open and close, pan, zoom: unchanged in a check of each |
| NFR-007 | Data | Model growth is known | the example model's growth is recorded in the PR; the trial measured +36% to +40% |
| NFR-008 | Compatibility | Works with the version switch | Today, Planned and Compare each open the pop-up on any flagged element they show |

## Measurement Plan

All metrics are the predictions of the hypotheses (`../10-research/validation-results.md`). Baselines are lower bounds: page clicks only, one reader.

### Primary Metric
- **Metric:** questions sent from the page about flagged elements, per 100 flagged elements
- **Baseline:** about 16 (31 questions on 189 flagged elements, 7 reviews)
- **Target:** 8 or fewer
- **Window:** the next two design maps after release
- **Source:** each map's `feedback.ndjson` and `model.json`, counted by script

### Secondary Metrics
| Metric | Baseline | Target | Source |
|--------|----------|--------|--------|
| "What exactly" questions per 100 flagged elements | about 6 | 3 or fewer | `feedback.ndjson`, sorted by hand |
| "Why" questions per 100 flagged elements | about 5 | 2 or fewer | `feedback.ndjson`, sorted by hand |
| Flagged elements carrying a change detail | 0% | 100% | `model.json` |
| Questions of the kind "is this new or existing" on a `changed` element | present | none | `feedback.ndjson`, sorted by hand |

### Guardrail Metrics (MUST NOT degrade)
| Metric | Current | Threshold | Alert if |
|--------|---------|-----------|----------|
| Authoring time per flagged element | about 30 seconds (11 minutes for 23, the trial) | the owner accepts it | it doubles, or the owner says a map takes too long |
| Model growth per flagged element | about 640 bytes (the trial) | the owner accepts it | it doubles |

With two maps the numbers are small: a single long question thread on one element can move a rate by several points. Read the counts next to the rates.

## Consider the opposite

For each P0 requirement, two reasons it could be wrong; and what else could move the metrics.

- **FR-001, rows (US-001).** (1) A change may not cut into "what / Today / Planned": a new policy, a moved owner. The why and one row may then be all there is. (2) Twelve words can force a vague cell where the reader needs the exact field name. Watch for "what exactly" questions that do not fall.
- **FR-001, why (US-002).** (1) The reason may be the design's whole argument, not one sentence; a one-liner can read as settled when it is contested. (2) The author may not know the reason and write a plausible one. The rule says: unknown goes in an open line.
- **FR-002, required (US-007).** (1) It can push the author to invent detail to pass the check; a wrong Today misleads more than none. FR-002.5 (source required) and the `uncertain` way out are the answer, not a proof. (2) On a large map it adds minutes per revision and may slow the first draft the reader waits for.
- **FR-003, pop-up (US-005).** (1) A pop-up covers the neighbours the reader wants to compare with; the side panel would not. The owner chose the pop-up; the backlog holds the panel (H7). (2) A second place for an element's text (panel and pop-up) can drift apart. FR-011 gives each its job.
- **FR-008, ways in (US-004).** (1) Double-click is not looked for on a web page; without the flag and the panel link it may never be found. Both are in. (2) The 450 ms window can turn two slow single clicks into a pop-up the reader did not ask for.
- **FR-010, read-only copy (US-006).** (1) No teammate has asked for it; the need is the owner's guess. (2) The copy grows with the model.
- **The metrics.** Questions can fall because the next maps are smaller, in a domain the reader knows, or reviewed in chat, where questions are not logged. Questions can rise because a clearer change invites sharper questions. Sort the questions by kind and read them; a count alone does not tell.
