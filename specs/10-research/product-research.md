---
title: "Product Research: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Product Research: change detail on flagged boxes

How a reader of the design-flow-walkthrough map should get what changed, why and how from a box or arrow whose status is `changed` or `proposed`, and what other tools do for the same job.

**Confidence ceiling:** Low. Every user-need finding comes from one reader's reviews, so none is marked above PARTIALLY CONFIRMED. A finding about what another tool does can be CONFIRMED as a fact about that tool; that it fits this reader is not confirmed by it.

**Sources:**

Own data (highest weight; counts only, the maps are not in this repo):
- U1. Usage log: 18 past walkthrough reviews by one reader, 2026-11-18 to 2026-12-10, counted at 2026-12-10T07:12Z: 1,017 boxes, 1,049 arrows, 1,348 steps, and 45 questions sent from the page (33 "Explain this", 12 "Ask / comment"). Limits: the log holds page clicks only, so questions asked in chat are missing and every question count is a lower bound; an element's status is today's, and may have changed after the question; one map was still being revised while counted.
- U2. The owner's answers to `/define`'s questions, 2026-12-10 (`change-detail-brief.md`).
- U3. The skill's files at `710102a`: `SKILL.md`, `references/model.md`, `live/graph.html`, `live/model.mjs`, `live/page.mjs`.

Web (medium weight):
- W1. [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan) and its [tutorial](https://developer.hashicorp.com/terraform/tutorials/cli/plan), HashiCorp
- W2. [Compare changes in Dev Mode](https://help.figma.com/hc/en-us/articles/15023193382935-Compare-changes-in-Dev-Mode), Figma
- W3. [Working with non-code files](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files), GitHub
- W4. [Drafts](https://docs.icepanel.io/future-state-design/drafts) and [versioning](https://docs.icepanel.io/future-state-design/versioning), IcePanel
- W5. [Workspace versions](https://docs.structurizr.com/server/workspace-versions), Structurizr
- W6. [Compare diagram versions](https://doc.igrafx.com/docs/diagramming/compare-diagram-versions), iGrafx
- W7. [Diagram version compare](https://updates.leanix.net/announcements/ann_q9O7tElzoYA5o), SAP LeanIX
- W8. [Visual comparison for information visualization](https://graphics.cs.wisc.edu/Papers/2011/GAWJHR11/paper.pdf), Gleicher et al., 2011
- W9. [Considerations for visualizing comparison](https://par.nsf.gov/servlets/purl/10062070), Gleicher, 2018
- W10. [Comparative layouts revisited](https://ar5iv.labs.arxiv.org/html/2009.00192), L'Yi, Jo, Seo, 2020: a review of 127 papers, 15 with user studies
- W11. [The eyes have it](https://www.cs.umd.edu/~ben/papers/Shneiderman1996eyes.pdf), Shneiderman, 1996
- W12. [Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/), Nielsen Norman Group
- W13. [Modal and nonmodal dialogs](https://www.nngroup.com/articles/modal-nonmodal-dialog/), Nielsen Norman Group
- W14. [When to open web-based applications in a new window](https://www.nngroup.com/articles/when-to-open-web-based-applications-in-a-new-window/), Nielsen, 1997
- W15. [People still double-click online](https://baymard.com/blog/people-still-double-click-online), Baymard Institute, 2010
- W16. [Documenting architecture decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), Nygard, 2011
- W17. [Y-statement](https://socadk.github.io/design-practice-repository/artifact-templates/DPR-ArchitecturalDecisionRecordYForm.html), Design Practice Repository
- W18. [MADR](https://adr.github.io/madr/), the MADR project
- W19. [Control flow and data structure documentation: two experiments](https://www.cs.umd.edu/users/ben/papers/Shneiderman1982Control.pdf), Shneiderman, 1982

Other prior art:
- P1. pr-flow-recap, another skill by the owner (not in this repo), which the owner named as a candidate form.

A research subagent opened and read each web page; pages it could not open are not used. W10, W12 and W15 were opened a second time and matched; for W10 the second reading of its results section came from a summary of the page, not its full text.

**Not available:** product analytics; interviews with other readers; a measured wait time for "Explain this"; any teammate's report on a read-only copy.

---

## User Needs

### Finding: Flagged boxes and arrows draw most of the questions
**Evidence:** In the 7 reviews where the reader asked anything from the page (U1), `changed` and `proposed` boxes and arrows are 189 of 414 elements (46%) and took 31 of the 42 questions whose target still exists (74%). The 31 fall on 16 different elements, so about half are a second or later question on the same element. The owner says the same in words (U2): the page marks a change and does not say what it is.
**Status:** PARTIALLY CONFIRMED (U1, U2; one reader)

### Finding: The questions ask what exactly, and why this and not the usual way
**Evidence:** The 31 questions on flagged items, sorted by hand (U1): 7 are a bare "Explain this" with no text; about 11 ask what exactly the element does or changes (which field, which call, and, in the newest one, what the change is at all); about 9 ask why, most of them why this way and not the existing one; 4 are corrections or requests. Several ask whether the thing is really new. The owner named the same three gaps: what, why, how (U2).
**Status:** PARTIALLY CONFIRMED (U1, U2; the sorting is one person's reading)

### Finding: A flagged box's text rarely gives the reason, and often does not say which version it describes
**Evidence:** Of 80 `changed` boxes (U1), 4 descriptions hold a reason word (because, so that, to avoid …); of 101 `proposed` boxes, 1. Of the 80, 45 hold no word that marks today or the plan, and 5 mark both in one text. Counted by word match, so the numbers are rough. `model.md` does not say which version a description is (U3). The owner could not tell which version a box showed (U2).
**Status:** PARTIALLY CONFIRMED (U1, U2, U3; word match is a rough measure)

### Finding: The longer answer is prose, is on a quarter of flagged boxes, and does not depend on a click
**Evidence:** 155 `explain` answers (U1), 98 on boxes and 57 on arrows: median 61 words, longest 169. A `changed` box's description: median 19 words. Of 181 flagged boxes, 43 have an `explain` (24%) and 138 have the description only; of 261 flagged arrows, 9 have one. Of the 43, 23 speak of both before and after and 5 give a reason. 14 maps hold `explain` answers and 8 of them have no logged question at all, so Claude also writes them unasked or after a chat question; the skill asks for one only on a click (U3). The owner asked for something to scan, without a click and a wait (U2).
**Status:** PARTIALLY CONFIRMED (U1, U2, U3)

### Finding: Arrows need it as much as boxes
**Evidence:** 261 of 1,049 arrows are flagged (U1). Of the 31 questions on flagged items, 18 were on 9 arrows (all `proposed`) and 13 on 7 boxes (4 `changed`, 3 `proposed`). 117 of the 261 flagged arrows have a description at all. This answers the open question in the brief: the owner spoke of boxes, the log shows arrows too.
**Status:** UNCONFIRMED (U1 only)

### Finding: A field the skill does not require stays empty
**Evidence:** Step `change` exists since 2026-12-08 (U3). Of the 6 maps written after that, 1 uses it (U1). Flow `pair` is two days old: 4 of 227 flows.
**Status:** UNCONFIRMED (U1 only; both fields are new)

---

## Market Landscape

### Finding: Tools that show a change to one element use one shape: change type, then old and new value per property
**Evidence:** Terraform's plan marks each resource with a symbol (create, update in place, destroy, replace) and writes each changed attribute as one line, old value then new, with a short note where the change forces more (W1). Figma opens a comparison from the selected frame's own panel, labels each layer Edited, Added or Deleted, and shows previous and current values of the changed properties (W2). iGrafx puts a table under the diagram: element, type of change, description; a row highlights its element (W6). LeanIX colours added, removed and modified and adds a text summary (W7). Figma, GitHub's image diff and iGrafx let the reader switch between side by side and overlay (W2, W3, W6).
**Status:** CONFIRMED as what these tools do (W1, W2, W3, W6, W7)

### Finding: The architecture-diagram tools read show no before and after for one element
**Evidence:** IcePanel keeps proposed changes in a draft and lists them; a click brings the object up in the diagram; its pages describe no old and new values per object (W4). Structurizr compares versions only as a text diff of the source (W5). Absence from the pages read is not proof of absence in the product.
**Status:** PARTIALLY CONFIRMED (W4, W5)

### Finding: Research on visual comparison says: show the difference itself, never alone, with the original beside it
**Evidence:** three ways to compare: side by side, in the same space, and drawing the difference itself. No single winner; mixes work best, and the difference drawn alone loses its context (W8, W9). In 15 user studies, whole side-by-side almost never won for a difference in one item; the difference drawn alone was liked least, and liked most when laid on the original (W10). These studies are about charts, not about text or logic.
**Status:** CONFIRMED for charts (W8, W9, W10); not tested for a logic change

### Finding: A second level of detail needs a visible, labelled way in; a third level tends to lose readers
**Evidence:** details on demand is the last step of "overview first, zoom and filter, then details on demand", and the paper's example is one click on an item (W11). Progressive disclosure needs the content split right and a visible, labelled way to the second level; two levels usually work, three or more tend to lose people (W12). A modal dialog interrupts and hides content the reader may need behind it; it suits blocking input, not reference reading (W13). The page today already has the box, the side panel for the selected element, and the "Explain this" answer inside that panel (U3). No source read compares a side panel with a pop-up for read-only detail.
**Status:** PARTIALLY CONFIRMED: the visible way in has two sources (W11, W12); the two-level limit rests on W12 alone and the point about modal dialogs on W13 alone

### Finding: Double-click is not a gesture people look for on a web page
**Evidence:** an old guideline says the web is single-click and double-click is hard for novices (W14). A usability study found more than half of people aged 40 and over still double-click links and form buttons: a habit, not a way they find features (W15). Both are old, and no study of how people discover a double-click feature was found.
**Status:** PARTIALLY CONFIRMED (W14, W15)

### Finding: The reason for a decision has short, fixed formats
**Evidence:** a decision record names context, decision and consequences (W16). The Y-statement puts the same in one sentence: in the context of, facing, we decided for, and against, to achieve, accepting that (W17). MADR requires only the problem, the options considered and the outcome (W18). They disagree on length: W16 asks for one to two pages of prose, W17 for one sentence.
**Status:** CONFIRMED that such formats exist (W16, W17, W18)

### Finding: No study says which form a reader gets a logic change from fastest
**Evidence:** none found for prose against a before and after pair, pseudocode or a diagram. The nearest: in two experiments on understanding a program, what the aid contained mattered and its form (text or graphic) did not; a half-page aid beat 1.5 pages of pseudocode and a six-page flowchart (W19). So the form has to be tested with the reader; the sources do not settle it.
**Status:** UNCONFIRMED (W19 only, and on a program, not on a change)

### Finding: The owner's recap skill draws one component's inside as steps and branches, without code
**Evidence:** its middle zoom level shows what the central component does as numbered steps, branches or states in about 25 lines of plain-text drawing; the whole recap keeps prose under 200 words, leaves code excerpts out, and asks for "what is preserved against what changed" and concrete numbers (P1).
**Status:** UNCONFIRMED (P1 only)

---

## Domain Constraints

### Finding: The read-only copy can show only what the model already holds
**Evidence:** `page.mjs` embeds the model in the page and `graph.html` hides the feedback box there (U3). Detail written on demand never reaches that reader.
**Status:** CONFIRMED as a fact of the code (U3)

### Finding: The page draws model text as plain text
**Evidence:** every model string is set with `textContent`; the page is one HTML file with no libraries and no build (U3). A snippet, a table of fields or a small picture needs new drawing code and a rule for what the model may hold.
**Status:** CONFIRMED as a fact of the code (U3)

### Finding: A box already answers click, drag and keys; double-click is free
**Evidence:** pointer down and up without a move selects, a move drags, a group has "+ open", Enter and Space select, Shift + arrows move (U3). Nothing listens for a double-click. The side panel already shows the selected element.
**Status:** CONFIRMED as a fact of the code (U3)

### Finding: Every model field is validated, documented and shown in the example
**Evidence:** `model.mjs` checks each field and `publish.mjs` refuses a draft that fails; `references/model.md` and `references/example-model.json` describe each one (U3). The example has 1 `changed` box, 2 `proposed` boxes and 6 `proposed` arrows to carry a case.
**Status:** CONFIRMED as a fact of the code (U3)

### Finding: The page already has words for before and after
**Evidence:** the version switch says Today, Planned, Compare; a step's change line says "What changes"; the legend says "changed: exists, being modified" (U3).
**Status:** CONFIRMED as a fact of the code (U3)

---

## Risks

### Risk: The detail goes unfilled or thin
**Evidence:** an optional field was used in 1 of 6 maps (U1). Claude writes the model; more to write per flagged element costs research time, and a real map has 9 to 26 flagged boxes plus flagged arrows.
**Severity:** HIGH

### Risk: The "before" is wrong
**Evidence:** a statement about today's behaviour is a claim about code. 65 of 80 `changed` boxes carry a source link (U1); 15 do not. A before written from memory misleads more than no before.
**Severity:** HIGH

### Risk: The same fact lives in four places and drifts
**Evidence:** a change can already be told in a box's `description`, its `explain`, a step's `change` and the paired flows (U3). A fifth place without a rule for what goes where repeats or contradicts the others.
**Severity:** MEDIUM

### Risk: A reader never finds the second view
**Evidence:** the only way in the owner's idea is a double-click, which web readers do not look for (W14, W15), and a second level needs a visible, labelled way in (W12). Nothing on a flagged box says more exists. In past reviews the reader asked from the page about 4 of 80 `changed` boxes, 10 times in all (U1).
**Severity:** MEDIUM

### Risk: The model file grows past what a page and a reviewer take in
**Evidence:** one design map is 51 KB at 31 boxes (U1). Before, now, why and how for each of 9 boxes and 14 arrows adds to every snapshot and every revision.
**Severity:** LOW

---

## Summary

| # | Finding | Category | Confidence |
|---|---------|----------|-----------|
| 1 | Flagged boxes and arrows are 46% of elements and take 74% of questions (lower bound: page clicks only) | User Needs | Partially confirmed |
| 2 | The questions ask what exactly, and why this and not the usual way | User Needs | Partially confirmed |
| 3 | A flagged box's text rarely gives the reason (4 of 80) or says which version it is | User Needs | Partially confirmed |
| 4 | The longer answer is prose (median 61 words), on 43 of 181 flagged boxes, and not tied to a click | User Needs | Partially confirmed |
| 5 | Arrows need it as much as boxes (18 of 31 questions) | User Needs | Unconfirmed |
| 6 | A field the skill does not require stays empty (1 of 6 maps) | User Needs | Unconfirmed |
| 7 | Other tools: change type, then old and new value per property, opened from the element | Market Landscape | Confirmed (about the tools) |
| 8 | Architecture-diagram tools read show no before and after per element | Market Landscape | Partially confirmed |
| 9 | Show the difference itself, never alone, original beside it | Market Landscape | Confirmed (charts only) |
| 10 | Second level needs a visible, labelled way in; a third tends to lose readers; modal hides context | Market Landscape | Partially confirmed |
| 11 | Double-click is not looked for on the web | Market Landscape | Partially confirmed |
| 12 | The reason has short fixed formats, down to one sentence | Market Landscape | Confirmed |
| 13 | No study says which form carries a logic change fastest | Market Landscape | Unconfirmed |
| 14 | The owner's recap skill: one component as steps and branches, no code | Market Landscape | Unconfirmed |
| 15 | Read-only copy shows only what the model holds; text is plain; double-click is free; fields are validated; Today / Planned are the page's words | Domain Constraints | Confirmed (code) |

Confidence breakdown: 4 confirmed, 7 partially confirmed, 4 unconfirmed. No user-need finding is above partially confirmed: one reader.

Open after this phase: which form of detail (before and now values, the logic as steps, a small picture) this reader gets a change from fastest; whether the detail belongs in the side panel or a pop-up; how much it costs the author per map.

---

## Next Steps

- Proceed to `/hypotheses` (phase 2): turn the findings into testable bets on which form of detail a reader gets the change from, and where it is opened.
