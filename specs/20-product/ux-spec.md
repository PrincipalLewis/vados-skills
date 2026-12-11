---
title: "UX Design: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# UX Design: change detail on flagged boxes

A small card that opens beside a changed or proposed box or arrow, says why it changes and what changes from Today to Planned, and gets out of the way on the next click.

**Confidence:** LOW, as upstream. The owner chose the concept after one sitting with a working mock; the details below follow from that sitting, the page's own code and a few sources. None was tested with a second reader.

**Not reopened here:** the pop-up, its three ways in, its three ways out and its three forms are the owner's choices (`../10-research/validation-results.md`). This file designs what they leave open.

## Problem

### Core Problem
**Problem:** a reader of a design map currently cannot tell what changes on a flagged element, why, or which version its text describes, when they open it to judge the change; to learn more they send a question and wait, element by element, and on the read-only copy they cannot ask at all.

### Jobs to be Done
1. **Primary:** when I meet a flagged element while stepping through a flow, I want to see in a glance what it does today, what is planned and why, so I can decide whether the change is right and go on.
2. When I read a copy someone shared, I want the same without the author, so I can follow the design alone.
3. When a change has inner steps, I want to see how the steps differ, so I can check the how.

### User Mental Model
- Readers think of the map as boxes and arrows with flags; a flag is a promise that something differs.
- Their words: changed, proposed, today, planned, why. Not: diff, delta, tooltip.
- They expect the answer to sit on the thing itself, the way a sticky note sits on a box, and to go away when they look elsewhere.

### Project Goal
**Primary goal:** quality and speed of review, and sharing with others; the owner named all three.
**Why:** a change the reader can restate is one they can accept or challenge; fewer round trips means a whole map gets read; detail in the model reaches the read-only copy.

---

## User Journey

### Before
- **Context:** the reader steps through a flow with Next, or clicks around the map.
- **Trigger:** a box or arrow carries a `changed` or `proposed` flag.
- **Today's behaviour:** read one or two sentences in the side panel; press "Explain this" and wait; or move on without knowing.
- **Emotion:** unsure whether they understood the change.

### Core Flow

| Step | User sees | User does | System responds | User's state |
|------|-----------|-----------|-----------------|-------------|
| 1 | A box with a `changed` flag | Clicks it | Selects it; the side panel shows its description under "Today", the why, and "Today → Planned ▸" | Oriented: knows there is more |
| 2 | The flag, the box, the link | Double-clicks the box, or clicks the flag, or the link | The card opens beside the box in the form they used last; the box stays outlined | Reading |
| 3 | Why, then rows | Reads; maybe switches to Small flow | The card redraws in place | Comparing Today with Planned |
| 4 | The map behind, still live | Clicks anywhere else, ✕ or Esc | The card closes; a click on another element also selects it | Back in the flow |
| 5 | The next flagged element | Double-clicks it | The card opens there, same form | In rhythm: one gesture per element |

### After
- **Result:** the reader can restate what changes and why for that element.
- **Follow-up:** a remaining doubt goes to Claude with "Ask / comment" or "This is wrong", as today; the author then corrects the detail.
- **Success signal:** fewer questions per flagged element on the next maps (the measurement plan in `requirements.md`).

### Opportunity Points
1. **Pain point, step 1:** nothing says more exists. The why in the panel and the labelled link answer it on the first click.
2. **Drop-off risk, step 2:** a double-click is not looked for. The flag and the link are the visible ways in.
3. **Pain point, step 3:** a card can hide the neighbours the reader compares with. Placement beside the box, never over it, and a small size limit it.
4. **Automation, step 2:** the card opens in the reader's last form; no choice is asked first.

---

## UX Research Findings

Reused from `../10-research/product-research.md`: details on demand by one click (W11); a second level needs a visible, labelled way in, and a third level loses readers (W12); a modal dialog hides what the reader needs behind it (W13); double-click is not looked for on the web (W14, W15); show the difference with the original beside it (W8–W10).

Read for this file by a subagent:
- [Using the Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using), MDN: a pop-over is non-modal, so the page stays usable; it closes on a click outside or Esc; opening a second one closes the first; closing by Esc returns focus to what opened it.
- [Popups: 10 problematic trends](https://www.nngroup.com/articles/popups/), Nielsen Norman Group: prefer small non-modal overlays; do not block the content the reader came for.
- [Tooltip guidelines](https://www.nngroup.com/articles/tooltip-guidelines/), Nielsen Norman Group: an overlay must not hide the thing it describes; make clear which element it belongs to; support the keyboard; do not put what the reader needs behind hover alone.
- The W3C dialog pattern page could not be opened, so the focus rules below rest on the MDN page and on what the page's own controls already do.

### Anti-Patterns to Avoid
1. **A modal over the map:** it dims and blocks the map the reader is comparing with.
2. **Detail behind a hidden gesture only:** double-click alone.
3. **A card that covers its own box or drifts from it** when the map scrolls.
4. **A third level:** a link inside the card to yet more detail.

---

## Concepts considered

The owner's choice fixes the frame; these are three ways to fill it.

### Concept A: a card beside the element
**Core idea:** a small non-modal card anchored beside the box; one at a time; gone on the next click outside.
**Trade-off:** it covers the neighbours on one side while open.

### Concept B: a card that can be pinned
**Core idea:** as A, with a pin so two cards stay open for comparing two changes.
**Trade-off:** it breaks "closes on a click outside", adds a control and a way to litter the map.

### Concept C: the box opens in place
**Core idea:** the box itself grows on the canvas to show the detail, scaled with the map.
**Trade-off:** nothing floats, but the layout moves under the reader, text shrinks with zoom, and an arrow has no box to grow.

| Heuristic | A | B | C |
|-----------|---|---|---|
| Cognitive load | + | ~ | ~ |
| Learnability | + | ~ | + |
| Efficiency | + | + | ~ |
| Error prevention | + | ~ | - |
| Feedback | + | + | ~ |
| Flexibility | ~ | + | - |
| Accessibility | + | ~ | - |
| Goal alignment | + | ~ | ~ |

**Recommended approach:** Concept A. It is what the owner described and tried, it is the only one that treats boxes and arrows alike, and it keeps text at a readable size at any zoom.

---

## Interaction Design

### Core Concept
One card, beside the element, never modal, in the page's existing visual language.

### Key Interactions

#### Opening
- **What the user sees:** on a box with a detail, the status flag shows a pointer and a dotted underline, with the tooltip "Today → Planned"; its clickable area is at least 24 by 24 px at 100% zoom. In the side panel, a selected element with a detail shows the link "Today → Planned ▸". When the side panel is hidden, the link sits at the end of the one-line step bar that replaces it.
- **What the user can do:** double-click the box, the arrow or an open group's header; click the flag; activate the link.
- **System behavior:** the first click of a double-click selects the element as today; the second opens the card. A click on the flag selects and opens. Opening the card stops Play.
- **Edge cases:** a drag is never a click, so a drag never opens the card. The "+ open" control of a closed group is not part of the double-click. An element without a detail opens nothing; its flag is plain. In a flow picture nothing is clickable and the flag is plain. When the map is zoomed out so far that the flag is too small to hit, the double-click on the whole box and the link remain.

#### Reading
- **What the user sees**, top to bottom:
  1. the element's name, its status in the page's small tag, and ✕;
  2. "Why" and the sentence, in the page's left-border block (the style of "Claude explains");
  3. the form switch, the page's segmented control at a smaller size: Rows, Small flow, Sentences;
  4. the detail in the chosen form;
  5. "Open" lines, if any, each with a dotted left border in the page's colour for `uncertain`.
- **Rows:** a table of three columns: the *what* in bold muted text; Today in muted text; Planned in normal text with a left border in the element's status colour. Column heads "Today" and "Planned" in the page's small upper-case label style. "Not there" stands in for a missing Today text, "Gone" for a missing Planned text on a `removed` element.
- **Small flow:** two columns headed "Today" and "Planned". Each step is a small box in the style of the map's boxes, joined by "↓". A marked step carries a small word tag in the page's tag style, "new", "changed" or "gone", and a border: dashed in the colour for `proposed` for new, solid in the colour for `changed` for changed, the colour for `removed` and a strike-through for gone. Unmarked steps use the plain border and no tag.
- **Sentences:** two short paragraphs, "Today: …" and "Planned: …", the label in bold muted text.
- **Edge cases:** no steps: the choice "Small flow" is disabled, with the tooltip "No inner steps for this element.", and the rows show; a remembered "Small flow" stays remembered for the next element that has steps. A `proposed` element with Planned steps only: "Not there" under "Today". A `removed` element: "Gone" under "Planned". Text longer than the card: the card grows to 80% of the window's height, then scrolls inside, and that scrolling never scrolls the map. A word longer than a cell wraps. Measured in the mock: a detail at every cap is 476 px high in the rows form, about 615 px with two open lines.

#### Placement
- **A box:** the card's top edge lines up with the box's top edge, 12 px to the right of the box; if it would leave the window, 12 px to the left of the box; then it is moved up or down to stay inside the window with a 12 px margin. It never covers its own box unless the window is narrower than box plus card.
- **An arrow:** beside the point clicked, by the same rule; opened from the panel link, beside the arrow's middle.
- **An open group's header:** beside the header.
- **Not on screen:** opened from the link, the element is brought into view first. An element that is not drawn (inside a closed group, or hidden by the version switch) opens the card beside the box that stands for it.
- **Size:** 430 px wide at most, never wider than the window less 24 px. The card's size does not follow the map's zoom.
- **Belonging:** the element is selected by the same gesture, so it carries the page's selection outline while the card is open, and the card's title names it.

#### Closing
- **What the user can do:** click anywhere outside the card, press Esc, or activate ✕.
- **System behavior:** the card closes. The click outside also does what it would do without the card: select another element, start a pan, press a button. The reader scrolling or zooming the map, or scrolling the window, closes the card, because the card would no longer sit beside its element. When the page itself moves the map (a group opens or closes, a box is moved, the window is resized, the side panel is hidden), the card takes its place again beside its element. A step change (Next, Prev, Play, a step in the list), a flow change or a change of the version switch closes it.
- **Edge cases:** a new revision of the model while the card is open: the card redraws from the new detail and is placed again; if the element or its detail is gone, it closes. A click on "Ask / comment" or "This is wrong" is a click outside, so it closes the card (an open question below).

#### Keyboard and focus
- The link is a button; Enter or Space opens the card and moves focus to the card itself.
- Tab goes through the form switch and ✕. After a form change the card redraws and focus stays on the chosen form.
- Esc or ✕ closes the card and returns focus to the link. The side panel may have been redrawn meanwhile, so the link is found again by its element.
- Tab past the last control closes the card; focus goes on to the control after the link.
- Opened with the pointer, the card takes no focus; Esc still closes it.
- The card is announced as a dialog named "Today → Planned: " plus the element's name. The pressed form is announced as pressed; the rows are read as a table; the step tags are read as text.
- Reach: the keyboard selects boxes, and arrows by stepping through a flow, so the link reaches those. An arrow on no step and an open group's header cannot be selected by keyboard today; this build leaves that as it is.

#### With the version switch
- The card is the same in Today, Planned and Compare: it always shows both versions. The switch decides which elements are on the map, not what the card says.
- A `proposed` element is not drawn in Today, so no card can be opened on it there.
- An `uncertain` element that cites `source` exists today, so the Today view keeps it. It has no card: its description says what is not known.

#### The side panel
- For a `changed` element with a detail, the description sits under the small label "Today".
- Under the description: "Why: " and the why sentence, then "Today → Planned ▸".
- For a `changed` or `proposed` element without a detail (a map written before this change): "Change detail was not written for this map." in the page's muted text. No "Today" label, no link. A `removed` or `uncertain` element without a detail shows nothing more than today.
- The step block keeps its heading "What changes" and its one line about the step. The link is worded "Today → Planned ▸" so the two are not taken for one: the block is about the step, the link about the selected element.

#### The read-only copy and the intro line
- The copy behaves the same; nothing is sent anywhere.
- The intro line of all three kinds of page (design, explain, read-only) gains one sentence: "Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned." A reader who dismissed the earlier intro sees the intro once more.

### Information Hierarchy
1. **Why**: first, because it is the question asked most often after "what" and the shortest to read.
2. **What changes**, Today beside Planned: the body.
3. **Open lines**: last, so a gap is seen after what is known and never mistaken for it.
The form switch is small and sits between the why and the body: it is a preference, not content.

---

## Design Decisions

Each is a trade-off with a lean; the lean is what the rest of this file describes. The owner can turn any of them at the phase gate.

| Decision | Choice | Rationale |
|----------|--------|-----------|
| A visible way in for arrows, which have no flag | The link, shown as soon as the arrow is selected: in the side panel, or in the one-line step bar when the panel is hidden; no new mark on the arrow | Arrows drew 18 of 31 questions, so they need a visible way in; the link is one click away and labelled. A mark on every flagged arrow would crowd a map that already carries step numbers and issue marks. Choose a mark on the arrow if readers of the next maps miss the link. |
| What a step change does to an open card | Closes it, and opening a card stops Play | The card belongs to one element; Play would close it under the reader. Choose "the card follows the current step" only if readers want to play a flow with the card open. |
| Card size under zoom | Fixed | Text stays readable when the map is zoomed out to fit. |
| The link's words | "Today → Planned ▸", not the mock's "What changes ▸" | The step block of the panel is already headed "What changes"; two things with one name in one panel would be taken for one. Choose the mock's words if the step block is renamed instead. |
| Pinning a card | No | The owner asked for "close on a click outside"; one card at a time keeps the map clear. |
| The why in the side panel as well as in the card | Yes | It answers the most common question on the first click, at no cost to the author. The rows stay in the card only, so the panel does not become a second card. |

---

## UX Principles Applied

| Principle | How it's applied |
|-----------|-----------------|
| Details on demand | One gesture on the element opens its detail; nothing is sent, nothing loads |
| Progressive disclosure, two levels | Level one: flag, description, why. Level two: the card. No third level |
| Visible, labelled way in | The flag's pointer and tooltip, the "Today → Planned ▸" link, one sentence in the intro |
| Non-modal | The map stays live; the next click closes the card and still counts |
| Show the difference with the original beside it | Today next to Planned in every form; marks on the steps that differ |
| Recognition over recall | The page's own words (Today, Planned), colours (status colours) and box style |
| Not colour alone | Word tags "new", "changed", "gone" on the steps; "Not there" and "Gone" in words |

---

## Anti-Patterns Avoided

| Anti-pattern | How we avoid it |
|-------------|----------------|
| A modal over the map | The card is non-modal and does not dim the map |
| Detail behind a hidden gesture only | Two visible ways in beside the double-click |
| A card over its own box, or adrift from it | Placed beside the box; closes when the map scrolls or zooms |
| A third level | No links inside the card; doubts go to the existing feedback buttons |
| Missing data that reads as good | A flagged element without detail says so in the side panel |

---

## Open Questions

- Does a reader who was not told find the double-click, the flag or the link? Not tested: the owner was told all three.
- Do readers of arrows miss a mark on the arrow itself?
- Is 450 ms right for the two clicks, on a trackpad and for a slow double-click?
- Does the card hide a neighbour the reader needed? The owner did not say so in one sitting.
- Touch screens: a double-tap was not designed; the flag and the link work there.
- A click on "Ask / comment" closes the card the reader may want to quote from. Should the feedback box keep it open? That would bend the owner's "closes on a click outside".
- Arrows on no step and group headers have no keyboard way in, as before this build.

---

## Next Steps

- `/review --panel` on the phase 4 output, then the phase gate.
- Then `/architect`: where the detail lives in the model, the check, and the page's code for the card.
