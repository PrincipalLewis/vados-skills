---
title: "UX Design: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12; the rerun panel's rulings)
source: specs/20-product/map-recheck-requirements.md
confidence: Low
---

# UX Design: map recheck

The reader works as a user, in its own tab, through the browser only. It looks at each step as the page first shows it ("Only this flow") and at the full map at Fit once per flow, reads text from what the page shows, and asks through the same two buttons a user has, a layout problem by "Ask / comment". The user's page shows its questions as any feedback waiting for Claude, and its answers as revisions marked W13. The chat gets one ask (or W40, the line that says no recheck can be offered), one start line, and one summary (or W41, the line that says it did not run). This design takes no `live/graph.html` change; it does not forbid one (the real-click option is phase 5's).

Wordings W1-W47 (less those removed 2026-12-12), Q1-Q6 and renders T0-T11 are in [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md); requirements FR-001 to FR-020 in [`map-recheck-requirements.md`](map-recheck-requirements.md). Line numbers below are `live/graph.html` at this branch.

The feature has two human readers, often one person: the **owner in chat** (the ask, the start and end lines, the report) and the **user on the page** while the reader works. The **reader** (the subagent) uses the page too; its needs are in "The reader on the page".

**Rerun 2026-12-12.** The requirement change (requirements, "Requirement change 2026-12-12") removed pass 1 (the model text read), the read-only-copy path (W1b, W3, Concept C as the fallback), the agent files and FR-018. This rerun adds the visual walk, the browser-only rule as the reader meets it, W40 and W41, and a second local check on the rendered cart map. Kept: Concept A's own tab and buttons, the user's page, D1 and D3-D8.

**Panel fixes 2026-12-13** (requirements, "Review changes", rerun R1-R11): the step looks moved to the user's first view, with the full map at Fit once per flow (D9, changed on the owner's answer); the `computer` actions listed (the owner's answer); "Got it" closed before the first screenshot; W1, W2, W40 and W41 reworded; W46 (page layout, not asked) and W47 (the summary's look line) added.

## Problem

### Core Problem
**Problem:** The map user gets a map that nobody but its author has read or looked at, and finds the unclear texts, and the texts or arrows they cannot read on screen, only while reviewing it. A reader who would ask about them works on the same page at the same time, so its questions and answers must not get in the user's way.

### Jobs to be Done
1. **Primary:** When the skill hands me a new map, I want a newcomer to read it and look at it as I would, and ask where it is unclear or hard to read, so I can review a map whose problems are already answered, fixed or listed.
2. When the reader works on my page, I want to tell its questions and answers from my own, so I am not misled about what I sent or what changed.
3. When it ends, or cannot run, I want to know in a few lines what is still unclear, what changed, or why nothing ran, so I know where to look first or what to do.
4. (Count owner) When I count user questions, I want the reader's entries listed apart, so the count stays the user's.

### Mental model
- The user thinks of the recheck as a colleague who reads the same printout at the next desk, holds it at arm's length, and asks the author, not as a test or a fact check.
- Words they use: map, flow, step, box, arrow, "Show full map", "Fit", zoom, "Explain this", "Ask / comment", "waiting for Claude", revision, done; for layout: cut off, on top of, too small, crossing.
- Expected relations: a question shows on the element it is about; an answer replaces "waiting"; a revision note says what changed; a moved box shows where the note says; their own clicks are theirs.

### Project Goal
**Efficiency:** fewer questions the user must ask at the first review, and fewer unclear, wrong or unreadable texts reaching the design doc (requirements, Measurement Plan: texts changed after a reader item primary; wrong-fact finds, H9, H6 and layout changes secondary). The UX must cost the user nothing on "no" and little attention on "yes".

## User Journey

### Before
- **Context:** the session has drawn the map, run the step 2 re-read of 5 `today` cells, and started the server.
- **Trigger:** step 3's message: what the map is, its address, what to do first, the points that need the user, "done" ends the review, then the ask (W1), or W40 where no recheck can run.
- **Today without the recheck:** the user is the map's first reader and first viewer; the hand walk found 2 wrong texts this way; earlier maps reached the user with arrows through a box, two arrows and their labels on top of each other, a box cut off at the right edge, and boxes too small to read at Fit (36%).
- **Emotion:** eager to open the map; little patience for a long question.

### During

| Step | User's question | What happens | Emotion | Load |
|---|---|---|---|---|
| Ask | "Do I want this?" | reads the last line; replies yes, no, or opens the map | curious, busy | Low |
| Not offered | "Why no recheck?" | W40 in the ask's place, with its reason | informed | Low |
| Start | "What will it do to my page?" | W2 in chat | reassured or wary | Low |
| Did not run | "Did it do anything?" | W41 in chat, with what happened; nothing on the page | informed, maybe let down | Low |
| While it works | "Did I send that? Why is this box ringed?" | rings and "waiting for Claude" on elements the reader asked about; "Recheck answer: …" in the status bar at each answer | possible confusion | Medium |
| A layout answer | "It says the box moved; where?" | the note ends `reload the page to see it on the full map; "Only this flow" does not show it` when a box moved; the full map shows the move after a reload; "Only this flow" is laid out by the page | possible confusion | Medium |
| Own clicks | "Is my question slowed?" | the user's entries are answered first when the session is free (FR-011); W2 does not promise it | confident | Low |
| End | "What is still unclear? What changed?" | the summary (T8) in chat; layout points in its lists | relief, or doubt | Medium |
| After | "Is the map right now?" | W5: clarity, not facts | must not over-trust | Low |

### After
- **Result:** answers on the page, fixed texts and moved boxes, `recheck-report.md` (with section F, the layout per view) and `recheck-ids.txt` in the folder.
- **Follow-up:** the user reviews the "Still unclear" points, reloads if a box moved, then says "done".
- **Success signal:** the user's first review needs fewer questions; the report's "texts changed" count and its layout answers.

### Opportunity points
1. Pain at the ask: it lands when the user starts reading (FR-001). W40 adds a line where nothing can run.
2. Confusion on the page: rings on elements the user never chose, and lines that count the reader's items with the user's.
3. Disturbance: the reader shares the user's browser. Since ADR-006 its address is a second port, a separate origin, so stored view settings no longer mix; tabs still do.
4. Trust: a short or empty report read as "the map is right" (risk HIGH, phase 1); a `clear` layout verdict for a view the reader never saw.
5. Reader reach without a file read: arrows are not in the accessibility tree (L121), so an arrow no step shows is reached only by a click on the canvas; phase 7's seeded page run (browser calls only; a page run, not checked against the new allowed list) read 0 of 5 elements no step shows.
6. Reader reach between flows: the flow list is a drop-down that did not switch by click and type (local check below).
7. Looking: page text says what the words are, not how they show; the side panel does not fit one screenshot at a small window; a moved box does not move on an open page's full map until a reload (local check).
8. Reader errors: a forbidden press, a gone element, a closed review, the page not opening.
9. Automation: no chat line per reader entry; the session answers on the page.

## UX research

Web searches were run for the problem types. The findings come from the search summaries; the pages were not opened. They add to phase 1's product research (curse of knowledge, cognitive walkthrough, one reader finds about a third).

### Interaction patterns
1. **Passive status, not interruptions.** Status that needs no action is shown in place and read when wanted (NN/g indicators, validations and notifications; Cedar status pattern, `role="status"`). Fits opportunities 2 and 9: rings and the status bar, no chat line per entry.
2. **Ask at the moment of need, after the user's own action** (web.dev permission UX; Chromium "You probably don't need a permission prompt"). Fits opportunity 1: the ask, or W40, follows the map's delivery as one line.
3. **Diagram parts reachable without a pointer.** Accessible diagrams give nodes and connections roles and names (Telerik Diagram ARIA docs; W3C SVG-AAM). Fits opportunity 5. Not built here (D2).
4. **Readability faults of a drawn graph have names.** Node occlusion, edge crossings, crossing angle and edges through nodes ("edge tunneling") are the usual readability measures of a graph drawing (graph readability metrics, 2009). Fits opportunity 7: the reader's layout words (Q6) are these, in plain words.
5. **Cut-off and overlapping text are standard display faults.** Display-fault studies class text cut off (by another element or by its box) and containers on top of each other as the main kinds, often caused by text too long for its box (UI-Lens, CVPR 2026). Fits opportunity 7: Q5's words.

### Behavioral insights
1. **Users must tell an agent's work from their own** (concurrent human-agent workspace study). Applied: W2 says where the questions show; W13 starts every answer's note; the reader works in its own tab.
2. **Error messages say what happened and how to recover, near the source** (NN/g; Google error-message course). Applied: W21 under the note box; W40 and W41 say why and what the user can do.
3. **One reader finds only part; synthetic readers are favourable** (phase 1). Applied: W5 and W6 stay in every summary. An empty list never reads as "clear".
4. **Crossings matter most where they cross the path being followed.** Fewer crossings helped people read a graph most of five aesthetics (a graph drawing user study, 1997); for following a path, the crossings on that path count more than all crossings in the drawing. Applied: D17, a crossing is asked about when it crosses the lit step's arrow or hides which box an arrow joins.
5. **Machine judges of screenshots are fallible both ways.** Models that find text overlap and cut-off text in screenshots trade precision against recall, near 0.7-0.8 F1 in a 2026 study (multi-window GUI defects). Applied: the clean cart copy stays the control (FR-019 AC 4); the reader zooms in before it calls a text too small (D13).
6. **A cognitive walkthrough is not a visual check.** It targets learnability, and should not be the only method (NN/g). Applied: Q5 and Q6 at each view, beside Q1-Q4 at each place.

### Anti-patterns to avoid
1. **Interrupting for low-urgency events:** a chat line per reader entry.
2. **Asking with no context, or blocking the task:** an ask before the address, or a wait for the answer.
3. **Agent work that looks like the user's:** unmarked revisions; the reader acting in the user's tab.
4. **Generic errors:** the trial patch's `Not allowed for this link`.
5. **A clean report read as approval** (risk HIGH, phase 1); a view never seen reported `clear`.
6. **A status that the screen does not match:** "moved products DB left" while the box stays where it was.
7. **Judging an artefact of the viewer:** calling a box cut off at the edge when only the zoom or the window cut it.

### Local check 1 (2026-12-11; the Browser pane, a scratch copy of the cart map)
| Check | Seen |
|---|---|
| Note box | found by its placeholder "Ask a question, or say what should change" |
| "Show full map" | named in the Browser pane's tree by its tooltip "Hide boxes and arrows the current flow does not use" (L119); Today, Planned and Compare by their tooltips too; the step list's buttons had no name; "Next ▶" had |
| Boxes, groups | box buttons and group headers ("DOMAIN · Orders") are in the tree; arrows are not (L121) |
| A server error on the page | "Ask / comment" with an empty note: the line under the note box read "Write a note before sending"; `feedback.ndjson` stayed 0 bytes |
| Stored view | tabs of one address shared `dfw-only-flow`; since ADR-006 the reader's address is another origin, so this no longer reaches the user's tab |
| Tabs | a navigate with no tab id acted on the tab in front |

### Local check 2 (2026-12-12; the Browser pane, one background tab opened for it, a scratch copy of the cart map on the reader's address; screenshots 800 × 600)
| Check | Seen |
|---|---|
| First view | "Only this flow" (the button reads "Show full map"), zoom 100%; at the top of the side panel the choice card "Where does the flow start?" with two option buttons; below it the flow list: "Scenario", step text, the 6 steps |
| "Show full map", "Expand all", "Fit" | Fit gave 66%; the whole full map in the canvas; box labels readable in the screenshot; the lit step's arrow label ("GET /cart · http") small but readable; other arrows show only their step number (L298) |
| Clean cart at Fit, full map | no box on another, no box cut off; arrow 6 (Cart with tax → Mobile app) crosses a dotted arrow between CartService and Cart without tax; no plant was looked at |
| A step on the full map (Next ▶ twice, step 3) | the zoom stays 66%, the canvas does not move, the step's arrow is lit with its label "read product rows · db"; the step bar stays above the canvas |
| Side panel at a step | one screenshot shows the step bar, the canvas and the flow list; the selected element's panel ("Selected connection", "Today → Planned ▸", the rule, "Use this instead") needed a scroll of the side panel (5 ticks), the note box more |
| Change detail | "Today → Planned ▸" opened a pop-up over the canvas and the panel, cut at the window's bottom; its ✕ closed it |
| "Only this flow" after Fit | the flow is laid out again by the page (L249-251), the zoom stays 66%, and boxes ran off the canvas's right edge until Fit is pressed again |
| Page text | `get_page_text` gave the zoom ("66%"), the step's title and text, the steps, the box labels, the lit arrow's label and the selected element; no other arrow's label |
| Flow list | a click on "Scenario", then typing "Tax", a typed line break, or a click where the second option would sit, left "Open the cart"; ArrowDown and Enter (key presses, then outside the allowed list) did not switch it either; no option list showed in the screenshots |
| A flow by its address | a navigate to the reader's address with `#flow=degraded` opened "Tax unavailable", step 1 of 4, in "Only this flow", zoom kept (L148, L490) |
| Zoom in | "100%" then a scroll on the canvas panned it; "+" not tried |
| Elements no step shows | on the full map at Fit, one click at the middle of each arrow selected it: `product_store` ("ProductService.Get → products DB") and the self-loop `merge` ("CartService → CartService"), read with `find` |
| A moved box | the scratch model's products DB was moved (`x`, `y`) in a new revision: the open page said "Updated to revision 2" and kept the box in its old place on the full map; after a navigate to the same address and Fit (now 59%), it showed in its new place (L517) |
| Not seen | the other steps of each flow, a typed press, an answer, a refused press, any plant, another browser, a larger window |

### Sources
- [Indicators, Validations, and Notifications](https://nngroup.com/articles/indicators-validations-notifications) (NN/g) and [Status notifications](https://cedar.rei.com/patterns/status) (REI Cedar)
- [Permission UX](https://web.dev/articles/push-notifications-permissions-ux) (web.dev) and [You Probably Don't Need a Permission Prompt](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/docs/security/no-prompts-please.md) (Chromium)
- [Diagram WAI-ARIA support](https://www.telerik.com/kendo-react-ui/components/diagram/accessibility/wai-aria-support) (Telerik) and [SVG Accessibility API Mappings](https://www.w3.org/TR/2018/WD-svg-aam-1.0-20180510) (W3C)
- [Nonvisual support for data structures](https://arxiv.org/pdf/2601.19168) (2026)
- [Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/) (NN/g) and [Writing helpful error messages](https://developers.google.com/tech-writing/error-messages) (Google)
- [Concurrent human-agent interaction in shared workspaces](https://arxiv.org/pdf/2603.02050) (2026)
- [Which aesthetic has the greatest effect on human understanding?](https://link.springer.com/content/pdf/10.1007/3-540-63938-1_67.pdf) (Graph Drawing 1997): crossings
- [Improving graph drawing readability by incorporating readability metrics](https://www.cs.umd.edu/users/ben/papers/Dunne2009Improving.pdf) (2009): occlusion, crossings, edges through nodes
- [UI-Lens](https://cvpr.thecvf.com/virtual/2026/poster/38861) (CVPR 2026) and [Proactive detection of GUI defects in multi-window scenarios](https://arxiv.org/pdf/2604.19081) (2026): cut-off and overlapping text, judged from screenshots
- [Defining Cognitive Walkthroughs](https://www.nngroup.com/articles/cognitive-walkthroughs/) (NN/g)
- Phase 1: [`../10-research/map-recheck-product-research.md`](../10-research/map-recheck-product-research.md)

## Concepts

### Where the reader's entries show (first pass, 2026-12-11; still holds)
- **Concept A, taken:** the reader in its own tab, through the same buttons; the user sees its questions as feedback waiting for Claude and its answers as marked revisions. Mental model: a colleague at the next desk asks the author about the same printout.
- **Concept B, not taken:** the server sends each address only its own waiting entries, so the user sees answers with no question; it needs a change to `/api/state`, and the user may ask the same again.
- **Concept C, removed 2026-12-12:** the reader read the read-only copy and reported once. There is no path without the live page.

| Heuristic (first pass) | A | B |
|---|---|---|
| Cognitive load (user) | ~ rings the user did not cause, primed by W2 | + |
| Learnability | + the signals of the user's own clicks | ~ answers without a question |
| Feedback and status | + question, then answer, in place | - |
| Flexibility | + follow-up questions (H5) | + |
| Goal alignment | + answers land where the user reads | ~ the user may ask the same again |

### How the reader looks (rerun, 2026-12-12)

#### Concept V1: one walk on the full map
**Core idea:** set the map up once as a whole ("Show full map", "Expand all", "Fit"), look, and keep that view for every step: the step's arrow lights up on the whole map, in the places the session drew (the model's `x`, `y`).
**Mental model:** one wall chart; a pointer moves along it.
**Flow:** open own address → "Show full map", "Expand all", "Fit" → screenshot, Q5-Q6 → Next ▶ through each step: screenshot, side panel scrolled, page text, Q1-Q6 → next flow by its address, the same three presses → the elements no step shows on the full map → report.
**Techniques:** first principles (the fewest view changes; the one layout the session controls).
**Addresses:** 5, 6, 7.
**Trade-off:** never looks at "Only this flow", the user's first view; on a big map every step is at the full map's small zoom, so the reader zooms in to read.

#### Concept V2: the user's view at each step
**Core idea:** one look at the full map at Fit, then each step in "Only this flow", the page's default, with Fit pressed per flow: the reader sees what the user sees first.
**Mental model:** the guided tour, as the user takes it.
**Flow:** as V1, but each flow in "Only this flow"; layout judged in the page's own arrangement.
**Techniques:** metaphor shift (the reader as the user, not as an inspector).
**Addresses:** 5, 6, 7 in part.
**Trade-off:** "Only this flow" is laid out by the page (L249-251): a box the session places by `x`, `y` never shows there, so a layout fault the reader finds there is the page's, which the session cannot fix by moving boxes, and a plant set by `x`, `y` (FR-020) is not seen.

#### Concept V3: look first, read second
**Core idea:** two passes: a fast visual pass over Fit and every step (screenshots only, Q5-Q6, layout questions), then the reading walk (page text, change details, Q1-Q4).
**Mental model:** a proofreader who first holds the page away, then reads it line by line.
**Flow:** Fit look → every step looked at → layout questions → back to step 1 → read every step → text questions → report.
**Techniques:** separation in time.
**Addresses:** 7, 4.
**Trade-off:** two passes over every step (about twice V1's steps and calls); answers and moved boxes from pass 1 change the map under pass 2, so its looks go stale; layout and text points on one element are asked apart, two presses of the cap.

## Evaluation

### Scorecard
| Heuristic | V1 full map | V2 user's view | V3 two passes |
|---|---|---|---|
| Cognitive load (reader) | + one view setting all walk | ~ a view change per flow | - two passes to keep apart |
| Learnability (task text) | + three presses once a flow | ~ | ~ |
| Efficiency | + one look a step | ~ a Fit a flow | - about twice the calls |
| Error prevention | + no false "cut off" from a stale zoom; looks at the session's layout | - layout faults the session cannot fix | ~ stale looks after answers |
| Feedback and status | + a look again after each layout answer, same view | ~ | ~ |
| Flexibility | ~ zoom in to read | + the user's arrangement | ~ |
| Accessibility | ~ arrows by a click at a point (D2) | ~ the same | ~ the same |
| Goal alignment | + finds what the session can fix | ~ | ~ |

### Project goal alignment
- V1: every layout fault it names sits in the session's own layout, so each can be fixed or listed; plants set by `x`, `y` show.
- V2: closest to the user's first view; a text fault there can be fixed by shortening the text, but a placement fault there belongs to the page's arrangement, which moving boxes cannot fix.
- V3: a clean split, at about twice the cost, with looks that go stale.

### Anti-pattern risks
- V1 risks "judging an artefact of the viewer" when the window is small: rule 8 (press Fit before an edge verdict) and D13 (zoom in before "too small").
- All risk "a clean report read as approval": W5, W6, and `not seen` for a view with no screenshot (W42 for none).
- All risk "a status that the screen does not match" after a moved box: D12.

### Recommendation
**Concept A for the entries; for the look, V2 at each step plus the full map at Fit once per flow** (D9, changed after the panel on the owner's answer, 2026-12-13; it was V1 alone). The first view at each step is what the user meets first: a local check saw boxes there run off the right edge until Fit was pressed, which V1 never looks at. The full map is the one layout the session controls, where placement plants and box moves show. A text fault in the first view is asked (the session can shorten text); a placement fault the page makes there goes to A, C and F with W46, not asked.

### Decisions (Automatic mode: each taken by the lean)
| Id | Decision | Options | Lean, taken | Choose the other if |
|---|---|---|---|---|
| D1 | Reader entries on the user's page | A show as waiting / B hide | A: visible, primed by W2, no change | on the first 3 real maps the user asks about rings or "Claude handled" lines they did not cause |
| D2 | Elements no step shows | no change: full map at Fit, boxes by click, arrows by a click at their middle / arrows in the accessibility tree (`graph.html` change) | no change. Phase 7's page runs (page runs, not checked against the new allowed list) read 0 of 5 on the seeded copy (browser calls only) and 4 of 5 on the cart copy (with 17 page-script calls); local check 2 selected both cart arrows of the five by one plain click each at Fit (their places were found with the tool's region zoom, on the reader's list since 2026-12-13) | the gate run reads fewer than the depth phase 5 sets (FR-005 AC 3), or the chosen browser cannot click at a point |
| D3 | The summary's lists | all three, as T8 / "Still unclear" only | all three; layout points sit in them | the owner asks for a shorter summary at Day 7 |
| D4 | The page says a reader is on it | no (W2 in chat, W13 on the page) / a sentence in the watching line (`graph.html` change) | no | users open the page without reading chat and ask about the rings |
| D5 | Which reply is a yes | the user's next chat message after the ask / any later yes | next message; a later "run the recheck" is FR-016 | - |
| D6 | Tell the user their entries go first | yes / no | no: it fails when the Agent call blocks the session (FR-002 AC 6) | the session can tell, before W2, that its Agent call will not block |
| D7 | Text of a refused press | W21 / the trial's `Not allowed for this link` | W21 | - |
| D8 | Stopping only the recheck | "stop recheck" stops the reader only, the review stays open, W22 / only "done" | the reader only; W2 names the words | - |
| D9 | The view at the steps | V1 the full map / V2 "Only this flow" / V2 at each step plus the full map at Fit once per flow | the third, changed after the panel on the owner's answer (2026-12-13; it was V1): a first-view screenshot at each step, the full map at Fit once per flow, zoomed in region by region where too small; a text fault in the first view is asked, a placement fault the page makes there goes to F and the summary with W46, not asked; placement plants are scored on the full map, text plants in "Only this flow" | the owner says otherwise |
| D10 | Reaching the next flow | the flow's address from the task (`#flow=<id>`) / `key` presses (on the allowed list since 2026-12-13) / the flow list as buttons (`graph.html` change, H1-H18) | the flow's address: FR-002 and FR-004 AC 6 edited (below). Local check 2: click and type left the list on flow 1; ArrowDown and Enter did too | phase 5's browser switches the list by click and type |
| D11 | The look after a layout answer | a load of its page address (no `#flow=`), then the flow's address for a flow after the first, the step, the view the problem was seen in ("Only this flow", or "Show full map", "Expand all", "Fit"), a screenshot / a screenshot without a load | the load: a moved box shows on an open full map only after one (seen, local check 2, L517); a navigate to a `#flow=` address switches the flow without a load (seen), so it alone would show the old place; FR-006 edited | a `graph.html` change makes the open full map take a moved box (D12's other option) |
| D12 | A moved box on the user's open page | the W13 note ends `reload the page to see it on the full map; "Only this flow" does not show it` (T4; the second part added 2026-12-13) / the full map takes the model's new `x`, `y` for boxes the user did not drag (`graph.html` change, H1-H18) | the note: no page change; FR-011 and T4 edited | users miss moved boxes on the first 3 real maps |
| D13 | Fit too small to read | zoom in region by region (the `zoom` action, or the page's "100%" or "+" and scroll), read, back to "Fit"; "too small at Fit" is a finding: one line "The map at Fit: layout: too small to read at {z}%" in A, C and F, not asked (no element) / ask on a group | the first: the brief's default; at Fit the map does not fit one readable view in this window, which the user meets too, and only the session can say whether to split it | - |
| D14 | One look at a small window | a window screenshot, plus one per side-panel part the window cuts (the selected element) / one screenshot | the first: at 800 × 600 the selected element sat below the fold; FR-019 edited | phase 5's probe shows the reader's window holds the whole side panel |
| D15 | Page text and screenshots | page text says what the words are; only a screenshot answers Q5 and Q6; a text the page text holds that the screenshot does not show whole is a finding / page text alone | the first: page text holds the whole text even where the screen cuts it (`text-overflow: ellipsis` in the header and step bar, L17, L24) and shows no place or overlap | - |
| D16 | The window size in F's Fit lines | no: the zoom only, phase 7 records the viewport / yes: `{flow} at Fit (zoom {z}%, window {w} × {h})` (an F form change) | no | phase 5's probe shows the Fit verdict changes with the window on the same map |
| D17 | Which crossings to ask about | one that crosses the lit step's arrow or hides which box an arrow joins (Q6), others in F only / every crossing | the first: crossings on the path followed are the ones that hurt (the 1997 user study); the clean cart has one crossing at Fit (local check 2) | the gate's clean control names a crossing as a layout plant |

## Interaction Design

### Core Concept
Concept A for the entries; for the look, V2 at each step plus the full map at Fit once per flow (D9; see "Recommendation" under Evaluation).

### Core Flow
| Step | User sees | User does | System responds | User's state |
|---|---|---|---|---|
| 1 | step 3's message, last line W1 (or W40, and no ask) | opens the map; replies, or not | nothing until a chat reply | reading |
| 2 | - | next chat message: a yes in any words | Agent call in the background; W2 | informed |
| 2a | W41, later | may ask again | the reader could not open the page; no report saved | informed |
| 3 | rings and "waiting for Claude" where the reader asked | reviews; clicks; may say "stop recheck" | own entries answered first when the session is free; no chat line per reader entry | possibly curious |
| 4 | "Updated to revision N: Recheck answer: …"; "…; reload the page to see it on the full map; "Only this flow" does not show it." when a box moved | reads on; reloads to see a moved box | `explain`, text fixes, moved boxes, W13 note | informed |
| 5 | T8 in chat | reads "Still unclear" | files written | knows where to look |

### Key Interactions

#### The ask, or no ask
- **W1** in a local session with a browser tool that opens, screenshots and drives the map's 127.0.0.1 page in a tab of its own (decision "Reach"; which browsers count is phase 5's): the last line of step 3's message, after "Saying "done" in chat ends the review." (T1). The address comes first, so the user can open the map at once (US-001; H27, a desk draft; W1: 25 words). W1 keeps the owner's phrase "a Sonnet subagent with no context" and says it checks the layout (2026-12-13).
- **W40** with no such browser tool: in W1's place, "No recheck offered: this session has no browser tool that can open the map's page." In a cloud session, last in the message that carries the Artifact link, with "a cloud session has no live page". It is a statement, not a question: nothing to answer, and a yes or a later request gets W40 again and starts nothing (FR-001 AC 6, FR-016 AC 3). The user learns the recheck exists and why it cannot run here, instead of silence.
- **The user's next chat message decides.** A yes in any words starts the recheck. A no, a message about something else, or an unclear reply is a no, and the ask is not repeated in this session (FR-001 AC 3). A no leaves no file, so a later session may ask again. Page clicks decide nothing. This rule sits in `SKILL.md` (T0).
- Neither line when the folder has `recheck-ids.txt` or the address was already sent this session (FR-001 AC 2).

#### The start line, and when it did not run
- **W2**, sent right after the Agent call returns, before the reader's first entry (FR-002 AC 1). It tells the user that the reader opens its own tab, what they will see on the page ("waiting for Claude"), the cap, that answers move boxes they dragged in "Only this flow" back (L519), and how to stop the recheck alone (D8). It does not say their entries go first (D6).
- **W41** when the page did not open for the reader after 3 tries, or no screenshot of it could be taken: the reader ends with W11, the session ends the reader's address, saves no report and posts "Recheck did not run: the reader could not open the page ({what happened}). No report was saved. Check that the map's address opens, then ask again." (T2 M6). The user's page shows nothing from it. It comes after W2, a few minutes later at most; the user may ask again, since no report was saved (FR-012 AC 5, FR-016).
- **W39** when the start failed before any reader ran (unchanged).

#### The user's page while the reader works (no page change)
| Where | What | When | Accepted |
|---|---|---|---|
| The element on the map | a pink ring on a box (L48, L268), a halo on an arrow (L291); a layout question rings its element like any other, and its text is not shown on the user's page | from the reader's press to the answer, when drawn in the user's view | yes: W2 says so |
| Legend | " waiting for Claude" (L197) | while any entry waits | yes |
| Panel, when the user selects that element | "Claude is writing an answer…" (L467), "Feedback on this is waiting for Claude." (L473) | the same | yes |
| Status bar | "Updated to revision N: Recheck answer: …", then " k item(s) waiting for Claude." (L530-532); a revision that also answers the user's entry starts with the user's item, then W13 (T4) | each answer revision | yes: W13 names the source |
| A moved box | on the full map it stays in its old place until the user reloads (seen, L517); "Only this flow" is laid out by the page, so it does not show a moved box (read from the code, L249-251; not seen) | a layout answer that moved a box | yes, told by the note's `reload the page to see it on the full map; "Only this flow" does not show it` (D12) |
| A shortened text | shows at the revision (read from the code: the page draws texts from each revision; not seen) | a layout answer that shortened a text | yes |
| Line under the user's note box | "Claude handled N item(s) in revision M." counting reader items (L515) | each answer revision | accepted cost: it can read as the user's own item; their own ring stays until theirs is answered |
| "Only this flow" layout | boxes the user dragged go back to the page's layout (L519) | each new revision | accepted cost, told in W2; the session answers all waiting reader entries in one revision where it can (FR-011 AC 6) |
| Panel of an answered element | "Claude explains" and the answer (L466) | after the answer | yes: the value |
| Stored view, intro bar | the reader's "Show full map", Fit and any "Got it" stay in its own origin (ADR-006) | - | no effect on the user's tab |

Rings always clear: every reader entry is answered, also after the reader has ended (FR-011). No ring stays on the user's page.

#### The chat while the reader works
No line per reader entry (FR-011 AC 2). The user's own messages and clicks are answered as before, and first when the session is free. "stop recheck" stops the reader only (FR-013 AC 7). The user's chat message wakes the session, which answers the user, then the reader.

#### The reader on the page
Rules for the reader's task (the task file; phase 5 places them, phase 6 writes them). Each comes from a local check or the code.

1. **Own tab.** Open a new tab in the background and pass its id on every call. Never bring it to the front, never act on another tab, and close it before the report. A navigate with no tab id took the front tab (local check 1).
2. Removed 2026-12-12: "leave the view as found". ADR-006 gives the reader's address its own origin, so its stored view never reaches the user's tab.
3. **Controls.** First close the intro bar ("Got it ✕", L111) before the first screenshot. The note box by its placeholder "Ask a question, or say what should change". A tool may list "Show full map" by its tooltip "Hide boxes and arrows the current flow does not use". Step with "Next ▶" (it stops at a flow's last step, L438). Never press "Arrange" (it lays the full map out again, away from the session's places, L495), never drag a box, stay on "Compare". Never press an option card ("Where does the flow start?" and the like), "This is wrong" or "Use this instead".
4. **The next flow.** Open the flow's address from the task (the reader's address ending `#flow=<id>`; D10). The page switches to it at step 1 in "Only this flow" (L490), keeping the zoom it had (local check 2): that is the flow's first view (whether to load the page first, for the page's own zoom, is phase 5's). The full map comes after the flow's steps (rule 7). "Show full map" is a switch: on the full map the button reads "Only this flow", so press it only when it reads "Show full map".
5. **Elements no step shows** (FR-005 AC 3), after the last flow, on the full map at Fit: select each box not yet read (boxes are buttons; a group by the name in its header, never its "−"), then click the middle of each arrow not yet read: one with no step number on it, or one lit beside a step's own arrow, whose label shows at that step (L296-298). The panel then reads "Selected connection" and "A → B". Stop when U are read or every arrow was tried; report r of U. On the cart map, `product_store` and the self-loop `merge` were each selected by one click (local check 2).
6. **Counting.** A press counts toward the cap when the line under the note box starts with "Sent." (L479). Any other line means nothing was stored.
7. **The look.** At each step, first, before any other action there (at the first step, only rule 3's "Got it" comes before it): a screenshot of the window as the page opened the step in "Only this flow" (the step bar, the canvas, the flow list); scroll the side panel to the selected element and take one more where the window cut it (D14); then read the words by the page's text (D15), with no double-click on every element: a click selects it and its panel shows its text. Open the change detail ("Today → Planned ▸") after the screenshots, read it, close it with ✕: the pop-up covers the canvas. After the flow's last step: "Show full map" (when the button reads so), "Expand all", "Fit", a screenshot; where Fit is too small to read, `zoom` in region by region (D13).
8. **Before a verdict.** On the full map, press "Fit" before calling a box cut off at an edge: at a zoom above Fit, the edge cut is the zoom (local check 2). In "Only this flow", a placement fault the page makes (boxes that run off the right edge until Fit is pressed) is page layout: W46 in A, C and F, not asked; a text there cut off, overlapping or too small is asked (rule 10). Zoom in (`zoom`, or "100%" or "+" and scroll) before calling a text too small (D13). A crossing is asked about only when it crosses the lit step's arrow or hides which box an arrow joins (D17). A view with no screenshot is `not seen`, never `clear`.
9. **After a layout answer.** Open its page address with no `#flow=` (this loads the page again), then, in a flow after the first, the flow's address; go to the step; return to the view it saw the problem in ("Only this flow", or "Show full map", "Expand all", "Fit"; press the switch only when it names the view wanted); take a screenshot, and write `Looked again: gone` or `still there` (D11).
10. **Asking.** Select the element, click the note box, type `[recheck] Reason: `, the reason and the question, and press one button, clicked by a ref from `find` or `read_page` where it can, so the record names it; the B line names the call (the ref, or the point clicked). A layout point on an element (on the full map, or a text fault in "Only this flow") goes by "Ask / comment" only, its reason starting `layout: ` (W45), inside the cap like any press (FR-006 AC 6). A layout point with no element (the map at Fit), or a page layout point (rule 8), goes to the report only.

#### The browser-only rule, as the reader meets it
W43 and W44 are in the task word for word. The `computer` actions were listed after the panel, on the owner's answer (2026-12-13): allowed `screenshot`, `zoom` (a closer screenshot of one area), `left_click`, `double_click`, `hover`, `type`, `key`, `scroll`, `wait`; not allowed `left_click_drag`, `right_click`. What the reader wants, and how:

| The reader wants to | With (allowed) | Never |
|---|---|---|
| open its page, a flow, or look again after an answer | navigate to an address from its task, in its own tab (or `type` it in the address bar): the page address loads the page, a `#flow=` form switches the flow without a load | another address; the state address or any `/api/` address; a `javascript:`, `view-source:` or `file://` address |
| see the whole map | `left_click` "Show full map", "Expand all", "Fit" | "Arrange"; a drag (`left_click_drag`) |
| step | `left_click` "Next ▶", or a step in the flow list | a script |
| read a text too small at Fit | `zoom` region by region; or `left_click` "100%" or "+", `scroll` the canvas, back to "Fit" | - |
| read the words | the page's text, its tree, find on the page; `hover` for a tooltip | a script in the page; the model or state as text |
| judge how it shows | a `screenshot` (and `zoom`) | page text alone (D15) |
| select a box or an arrow | `left_click` it | a script click; `right_click` |
| read a change detail | `left_click` "Today → Planned ▸" (or `double_click` the element, L141), then its ✕ | - |
| ask | `left_click` the element and the note box, `type` the line, `left_click` "Explain this" or "Ask / comment" by a ref from `find` or `read_page` where it can | form input; a script; `type` anywhere but the note box or the address bar; "This is wrong", "Use this instead", an option card |
| use a key | `key`, for example Escape or Enter | a key combination that opens developer tools |
| wait for an answer | `wait` between re-reads; re-read the panel by a screenshot or the page's text, at most 10 times | a direct request to the server; a shell `sleep` |
| end | close its own tab, then send the report | a message in chat |

A batch of calls counts only if every call in it is on the left column's list. Report section E lists each tool used with a count, the `computer` tool by action (FR-003 AC 8). Phase 7 checks the text of every `type` and `key` action in the record (FR-003 AC 7). Without the real-click option (phase 5) this is detection after the run, not a block.

#### What the page shows, and what the reader does
| The page shows | The reader |
|---|---|
| "Sent. Claude is watching and will answer here." or "Sent. Claude is not watching right now: …" | counts the press; re-reads the panel, at most 10 times, and writes the count in B (FR-008) |
| "Updated to revision N: Recheck answer: …" after its own layout question | rule 9: looks again after a reload |
| W21, with or without " Your note is still here." | does not press again; not counted, not in B |
| W34 | stops, and sends its report |
| "Write a note before sending" | types the W4 line, presses again |
| "The diagram changed: …" | re-reads the step and the element; asks again only if the point still stands |
| "This review is closed." or "Review closed at revision …" | stops and sends its report |
| "Local session unavailable. …" | waits 2 re-reads; if it stays, sends its report |
| "Claude is not watching right now: …" (watching line) | waits as FR-008 says; writes nowhere else |
| no page after 3 tries, or no screenshot | closes its tab; its last message is W11 |

#### A refused press
The server answers a reader `challenge` or `choose` with 403 and W21. The page shows it in the line under the note box, through the existing error path (L480), and adds " Your note is still here." when the note held text (T10). W21 has two readers: the reader, and a person who lands on the reader's address, whom it tells whose address this is.

#### The end
T8 as drafted: the counts line, then W23 "Look first at: Still unclear.", then the three lists under "Found unclear", "Asked" and "Still unclear after the answers", at most 5 items each, then W47 (the views looked at, those not seen, and the layout points found; added 2026-12-13, so the owner sees what was looked at), W5, the cost line and the two paths, at most 27 lines. Layout points sit in the lists with W45 ("layout: ") after the place, and W46 for a page layout point; a layout answer's "Asked" item reads `answered; layout changed`, never W25 (spec proof, T8). The counts line keeps "texts changed": layout changes are counted in the report's answers section, not in W14 (pm question 6). Section F, one line per view, is in `recheck-report.md` only. W6 for an empty A keeps a silent reader from reading as "clear" (risk HIGH).

#### Edge cases
- No reply, or no: nothing (FR-001 AC 3; NFR-004).
- No browser tool that opens the page, or a cloud session: W40, no ask; a yes later gets W40 again.
- The page does not open: W41 after W2; nothing on the user's page; no report; the user may ask again.
- A screenshot fails at one view: F reads `not seen: {what happened}` there; the walk goes on (T6 M3).
- "done" while the reader runs: M4 (FR-013 AC 6).
- "stop recheck": the reader stops, the review stays open, the session still answers the reader's waiting entries, and the summary starts with W22 (D8).
- The user reworks the map mid-run: the reader's press on a gone element gets "The diagram changed: …". The page keeps its step by id (L523); a box the session moved stays in place on the reader's full map until its next reload.
- A person on the reader's address: their entries are stamped (FR-009). `challenge` and `choose` get W21. Rule 1 keeps that address out of the user's tabs, and it never shows in chat (FR-004 AC 3).
- A map too big for the window at Fit: one "The map at Fit" line in A, C and F; the reader zooms in region by region (D13).
- A placement fault the page makes in "Only this flow" (boxes that run off the right edge until Fit is pressed): W46 in A, C and F, so in the summary; not asked (rule 8).

### Information Hierarchy
- **Chat:** first the counts line (W14, W15 or W22), or W40, W41, W39 or W35 alone; then W23, which points to "Still unclear after the answers"; then the lists; then W47; then W5; then cost and paths.
- **User's page:** first the map and the user's own feedback; then the status bar's W13 notes; then the rings and "waiting" lines of reader entries.
- **Reader's page:** at each step, first the canvas with the lit arrow (the look), then the step's title and text, then the selected element's panel and the line under the note box.

## Page changes and `graph.html`

| Change | Where | `graph.html` changes? |
|---|---|---|
| Reader's address and stamp (FR-009), a second port (ADR-006) | `live/server.mjs` | no: the page reads its token from its own address (L147) and sends it back (L477, L533) |
| Refused press, W21 | `live/server.mjs`, the 403 body | no: shown by the existing line under the note box (L480) |
| Reader entries and answers on the user's page | none | no |
| The next flow (D10) | the task's flow addresses, `#flow=<id>` (L148, L490) | no |
| The look again after a layout answer (D11) | a navigate to its own address | no |
| A moved box on the user's open page (D12) | the W13 note's `reload the page to see it on the full map; "Only this flow" does not show it` | no |
| Arrows no step shows (D2) | "Show full map", "Fit" and a click at a point | no |
| The real-click option (requirements, decision e) | phase 5 decides | yes if taken: hand checks H1-H18 |

This design takes no `graph.html` change, so it triggers none of the hand checks H1-H18. It forbids none: the real-click option, and D2's, D4's, D10's and D12's other options, would change `graph.html`, and then the change-detail rule runs all 18. The ones a change can break are H2 and H8 (panel contents, with the panel shown and hidden), H4 and H5 (arrow pop-up place, selection), H13 (Tab order, the tight one), H14 (its "shows nothing new" must be re-baselined), H15 (`#image=1` draws nothing new) and H17 (drag, pan, zoom).

## Wording changes to the spec proof and requirements

From the first pass (kept): W2 without "Yours are answered first." (D6); W21; T0's "unclear counts as no"; U in the task (FR-002); W22-W25.

From this rerun, each from local check 2 (listed in the requirements, "Requirement change 2026-12-12"):
- **FR-002**: the task also gives each flow's title and its address, the reader's address ending `#flow=<flow id>` (D10); AC 2 lets those forms through. **FR-004 AC 6**: the reader opens its page address and those forms only. **Spec proof**: a "flow address" row in part 1; the pinned task-values test holds the cart's two flow addresses.
- **FR-006**: the look after a layout answer follows a load of the reader's page address, then the flow's address (D11).
- **FR-011**: a moved box shows on an open full map only after a reload, so the note says so (D12). **Spec proof T4**: the layout answer reads "Recheck answer: moved products DB left so the whole box shows; reload the page to see it on the full map." (21 words, cap 30; 2026-12-13 adds `; "Only this flow" does not show it`, 28 words). **Spec proof W25**: its place reads "changed no text and no layout".
- **FR-019** and its AC 1: the step looks are on the full map, at least one screenshot a step, with the side panel scrolled where the window cuts it (D9, D14). Changed 2026-12-13 (below): the step looks are first views in "Only this flow", the full map once per flow.
- **Spec proof**: the header's note that no one had looked at the cart render now names local check 2; the W29 pinned test counts the `#flow=` forms as the page address.
- **Spec proof T8**: a layout answer's "Asked" item reads `answered; layout changed`, never W25.

From the rerun panel (2026-12-13; requirements, "Review changes", rerun R1-R11):
- **D9** changed on the owner's answer: FR-005, FR-006, FR-011, FR-019, FR-020; V = 12 on the cart; T4's moved-box note adds `"Only this flow" does not show it`; W46 for a page layout point in the first view; spec proof T6 F, one line per first view and one Fit line per flow.
- **The `computer` actions** listed on the owner's answer: FR-003, FR-008, W43, W44, the browser-only table above, D2, D10, D13.
- **Chat lines:** W1 adds the layout check; W2 says the reader opens its own tab and "Answers move boxes you dragged back."; W40 reads `No recheck offered: {why}.`; W41 ends `Check that the map's address opens, then ask again.`; W14 drops "(live page)"; W47 after the summary's lists; T8 holds a layout item in X's "Asked".

## Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| D1 reader entries on the user's page | shown as waiting | in place, primed by W2; no change; avoids double questions |
| D2 elements no step shows | full map at Fit, click | no `graph.html` change; both cart arrows of the five selected by one click each, browser only |
| D3 summary lists | all three, layout points in them | the owner's three; W6 against a silent pass |
| D4 reader on the page | not shown | chat W2 and W13; no change |
| D5 yes | the next chat message | a question is answered by the next reply; later via FR-016 |
| D6 the user first | not said in W2 | it fails when the Agent call blocks the session |
| D7 refusal | W21 | what happened and whose address, for both readers |
| D8 stop the recheck only | "stop recheck" stops the reader; W22 | user control without ending the review |
| D9 the view at the steps | the first view in "Only this flow" at each step, the full map at Fit once per flow (the owner's answer, 2026-12-13) | what the user meets first, plus the session's own layout, where its box moves and the placement plants show |
| D10 the next flow | the flow's address in the task | the flow list did not switch by click and type |
| D11 the look again | after a reload | a moved box shows only after one |
| D12 a moved box for the user | the note says `reload the page to see it on the full map; "Only this flow" does not show it` | no page change; the status and the screen agree after a reload |
| D13 Fit too small | zoom in region by region to read; "too small at Fit" a finding, not asked | the brief's default; no element to ask on |
| D14 one look | window plus the scrolled side panel | the selected element sat below the fold at 800 × 600 |
| D15 page text and screenshots | words from text, layout from screenshots | page text holds cut text whole |
| D16 window size in F | not added | the zoom is enough until the probe shows otherwise |
| D17 crossings | those on the lit arrow or hiding an end | the ones that hurt following a path |

## UX Principles Applied

| Principle | Application |
|---|---|
| Visibility of system status | rings while waiting, W13 in the status bar, W2, W40, W41 and T8 in chat; "reload the page to see it on the full map" where the screen lags |
| Match the user's words | "waiting for Claude", "Explain this", "Ask / comment", "Show full map", "Fit", "revision", as the page shows them; cut off, on top of, too small |
| User control | opt-in ask; "stop recheck" stops the reader only; "done" stops all; the user's entries first when the session is free |
| Error prevention | server refusal, not only task text (H24); the record check of the browser-only list (FR-003 AC 7); Fit before an edge verdict, zoom before "too small" |
| Help recover from errors | W21 says what was refused and whose address it is; W40 and W41 say why and that the user can ask again |
| Recognition over recall | the reader finds controls by visible names, placeholder and tooltip; flows by the addresses in its task |
| Minimal design | no `graph.html` change; one line to ask or decline, one to start or say it did not run, one summary |

## Anti-Patterns Avoided

| Anti-pattern | How |
|---|---|
| Interrupting for low-urgency events | no chat line per reader entry |
| Asking without context, or blocking | the ask or W40 is last, after the address; no wait |
| Agent work that looks like the user's | W2, W13, the reader's own tab and origin |
| Generic error text | W21, W40, W41 |
| A clean report read as approval | W5 in every report and summary; W6 for an empty A; `not seen`, never `clear`, for a view with no screenshot |
| A status the screen does not match | D12's note |
| Judging an artefact of the viewer | rule 8: Fit before an edge verdict, zoom before "too small" |

## Questions and answers

Automatic mode: no one was asked. Each question a step asks the user, answered from the briefs, the specs and the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | What triggers the need, what do users do today, what goes wrong? | A new map; the user is its first reader; the hand walk found 2 wrong texts while reading | initiative brief, Problem; `results.md` via phase 1 |
| 1 | Checkpoint: is this the real problem? | Not asked; the problem adds the page user, as the run's task asks | the run's task |
| 2 | Does the journey match; steps missing? | One step added (the user's page while the reader works); two found by local check 1 (shared tabs and settings) | loop check; `graph.html`; local check 1 |
| 3 | Findings that surprise or conflict? | Shared view settings, a navigate taking the front tab, buttons named by tooltip; explored locally | local check 1 |
| 4 | Which concepts fit; any unacceptable trade-off? | C's lack of page questions conflicts with the owner's idea and FR-004 to FR-008 (and C is removed 2026-12-12) | initiative brief; requirements |
| 5 | Decide the trade-offs | D1-D8 taken by the lean, each with when to choose the other | Automatic mode |
| 6 | Where to write; branch; staging; message? | `specs/20-product/map-recheck-ux-spec.md` (Setup), not `specs/25-ux/`; `phase/map-recheck/pm`; by path; `[phase 4] ux …`, not `phase/ux-design`, `git add -A`, `[ux] …` | initiative brief, Setup; run rules; the run's task |
| 1 (rerun) | What changed in the problem? | The reader must also look, as a person does: earlier maps reached the user with layout faults no text read shows | the change brief, point 1 |
| 1 (rerun) | Checkpoint | Not asked: the change brief's points are the owner's decisions | the change brief, header |
| 2 (rerun) | Steps missing from the journey? | "Not offered" (W40), "did not run" (W41), a layout answer and the reload to see a moved box | decisions a, b; local check 2 |
| 3 (rerun) | Findings that surprise or conflict? | The flow list did not switch by click and type; a moved box shows only after a reload; the side panel does not fit one screenshot at 800 × 600; "Only this flow" is laid out by the page. Each became a decision (D9-D12, D14) | local check 2; `graph.html` L249-251, L490, L517 |
| 4 (rerun) | Which look concepts fit; any unacceptable trade-off? | V2 cannot show what the session places by `x`, `y`; V3 doubles the walk and goes stale after answers | `graph.html` L249-251; the change brief's layout plants |
| 5 (rerun) | Decide the trade-offs | D9-D17 taken by the lean; D10 and D12 edit FR-002, FR-004 AC 6, FR-006, FR-011, FR-019 and the spec proof (listed above) | Automatic mode; the run's task (edit the pm files only for a must-change) |
| 6 (rerun) | Where to write; branch; message? | This file in place, its row in `index.md`; `phase/map-recheck/pm`; by path; `[phase 4] ux …` | the run's task |
| pm 1 | The ask's place, W40 in its place, how W2, W41 and T8 read | "The ask, or no ask", "The start line, and when it did not run", "The end"; D3, D5, D6 | this spec |
| pm 2 | How the user's page shows reader entries | as waiting for Claude, table above; D1 | this spec |
| pm 3 | Does the page say a reader is on it? | No; D4 | this spec |
| pm 4 | The visual walk's order, its screenshots, the view left as found | each step's first view in "Only this flow", then the flow's full map at Fit (D9, changed on the owner's answer 2026-12-13; it was "Show full map", "Expand all", "Fit", then each step on the full map); a window screenshot plus the scrolled side panel (D14); nothing to leave as found, its origin is its own (rule 2, ADR-006) | local check 2; ADR-006; the owner's answer |
| pm 5 | Elements no step shows, by clicking and looking | rule 5; D2: both cart arrows of the five selected by one click each | local check 2 |
| pm 6 | How a layout question reads to the user; the answer; W14 | the user sees only the ring, not its text; the answer is the W13 note, ending `reload the page to see it on the full map; "Only this flow" does not show it` when a box moved (D12); W14 unchanged, a layout answer reads `answered; layout changed` in "Asked" | `graph.html` L473 (the pending list carries no text); local check 2 |
| pm 7 | What the reader's page shows on a refused press | W21 in the line under the note box (T10) | this spec |
| - | Telegram notice | Skipped: the Telegram server did not connect in this session | the session's tool list |

## Open Questions

**For phase 5:**
1. Which browsers count (an ADR from 011), and whether each switches the flow list by click and type (D10's switch condition) and clicks an arrow at a point (D2's).
2. The probe walk (FR-020): at the reader's window, how many screenshots a step needs (D14), the calls and tokens they add, and whether the Fit verdict changes with the window (D16).
3. Resolved 2026-12-13 (the owner's answer): `wait`, `zoom`, `key`, `hover` and `double_click` are on the allowed list, `left_click_drag` and `right_click` are not (FR-003). Still open: whether listing tabs is allowed.
4. The real-click option, and D12's other option (the open full map takes a moved box), both `graph.html` changes with H1-H18.
5. Who closes a stopped reader's tab: it is found by its port (ADR-006).
6. Whether the reader loads its page address before each later flow, so that flow's first view opens at the page's own zoom, not the zoom kept from the previous flow's Fit (rule 4).

Answered in phase 5 (`../30-architecture/map-recheck-components.md`, "The phase 5 questions", rows ux 1-6). D16 stays "no": the gate fixes the viewport, and in use the Fit verdict holds for the reader's window, so another window may change it: stated, not tested. D12 keeps the note; its switch condition stands.

**For phase 7:** layout plants looked at in the seeded and clean renders at the recorded viewport (the reader tab's size; a plant not visible there dropped before the run, N quoted), with the clean cart's one crossing at Fit (local check 2) noted as not a plant place; both cart arrows no step shows selected in the gate run's record; the press line-up (FR-006 AC 5); W21 at a browser load of the reader's address, and a press from it stored with the stamp (FR-009 AC 3, a ship gate); the user's tab keeps its address and the reader's tab is closed; the look after a layout answer made after a load of the page address.

**For phase 9:** users' questions about rings they did not cause (D1); moved boxes missed (D12); page layout points (W46) on real maps (D9).

## Next Steps

- Phase 5 `/architect`: the task file's rules 1-10 and the browser-only table, the task's flow addresses (`live/recheck-task.mjs`), the W13 note for a moved box, the browsers ADR, the probe walk, the open questions above.
- The ui step of phase 5: nothing to draw on the page; it may confirm D2, D4, D10 and D12 stay with no change.
