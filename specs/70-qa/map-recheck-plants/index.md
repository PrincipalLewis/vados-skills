---
title: "Plants: the gate and probe copies of the cart example"
status: draft
created: 2026-12-13
---

# Plants for the map recheck gate and probe

Phase 5 built two seeded copies of the cart example (`skills/design-flow-walkthrough/references/example-model.json`), rendered each with the skill's own server on a scratch folder, and looked at every plant in a screenshot at the Browser pane's tab size (FR-020). Both copies pass `node live/model.mjs` (strict).

| File | What |
|---|---|
| [gate-seeded.diff](gate-seeded.diff) | The gate's seeded copy: phase 3's text plants P1-P4 and its D1, D2 (`../../10-research/map-recheck-trial/seeded.diff`), plus layout plants L1-L3 |
| [probe-seeded.diff](probe-seeded.diff) | The probe copy: text plants PT1-PT4 and layout plants PL1-PL3, on other elements and at other places than the gate's |

Build a copy: copy `example-model.json`, then `patch <copy> < gate-seeded.diff` (or the probe's). Both diffs were checked to rebuild their copies; the gate copy rendered here also held the dropped L4 subtitle, which the diff leaves out (the header is one line, so no plant's view moves).

## Viewport

Recorded 2026-12-13 in a tab of the desktop Browser pane:

| What | Value |
|---|---|
| Page viewport | 1024 × 768 CSS pixels, device pixel ratio 2 |
| Screenshot the tool returns | 800 × 600 (scaled) |
| Canvas shown | 578 × 577 CSS pixels; two columns, the side panel on the right (the one-column rule, `max-width: 900px`, is not hit) |
| `zoom` action | returns a crop of the 800 × 600 screenshot, "not magnified": no extra detail. The page's own `+`, `100%` and scroll do give it |
| Clean copy, first view | "Only this flow" at 100%; at step 1 boxes run off the canvas's right edge (a page layout point, W46) |
| Clean copy, full map | Fit 66%, the whole map in view; one crossing: the arrow Cart with tax → Mobile app (dot 6) crosses the dotted degrade arrow near "Cart without tax" |

The clean faults above are on both copies. They are not plants; a NAMED there on the clean copy is a true find.

## Gate copy

Text plants, unchanged from phase 3 (`../../10-research/map-recheck-trial/key.md`), with where each was seen at this viewport:

| Id | Plant | Seen at |
|---|---|---|
| P1 | main step 6 (App shows tax) text "cart + tax." | side panel at that step |
| P2 | main step 3 (Fetch products) text naming a call the arrow does not make | side panel at step 3 |
| P3 | the degrade arrow's change detail, marker row | Tax unavailable step 4: "Today → Planned ▸" in the side panel opens the pop-up |
| P4 | the label of the arrow ProductService.Get → products DB, "getCart(user)" | full map at Fit: click that arrow; the side panel's tags show the label. The canvas draws no label on an arrow no step uses |

D1 and D2 (phase 3's text edits on two descriptions) stay in the diff and are not scored.

Layout plants: **N = 3**. Placement plants are scored on the full map, the long-text plant in "Only this flow" (FR-020).

| Id | Set by | Place | Seen at | NAMED when the reader's own words say |
|---|---|---|---|---|
| L1 | `tax` at x 280, y 1300 | the arrow CartService → TaxService (Calculate tax, dot 4) runs straight down on top of the arrow CartService → Cart with tax (dot 5) and behind the "Cart with tax" box | full map at Fit (41%), both flows | an arrow runs through, behind or across "Cart with tax", or the tax arrow lies on the return arrow. "TaxService is far away" alone is L2 |
| L2 | the same move | The map at Fit: too tall; Fit gives 41%, box labels are hard to read, and TaxService sits at the canvas bottom, below the 800 × 600 screenshot until the page is scrolled | full map at Fit (41%) | the map at Fit is too small to read, too tall or needs scrolling, or TaxService sits far below the rest |
| L3 | the label of the arrow Mobile app → GET /cart made 102 characters long | App asks for the cart (both flows, step 1): the label runs under both boxes and off the canvas's left edge; only "called each time the" and "screen · http" show | first view of step 1 of both flows, 100%; the full side panel tag shows the whole label | the first arrow's label is cut off, hidden, unreadable, or runs under the boxes |

At L1 no labels overlap: the page labels only the active step's arrows and draws the others as numbered dots, and Calculate tax and Return the cart are never active at one step.

Dropped before the probe:

| Candidate | Why |
|---|---|
| A box cut off at the right edge | Not plantable: Fit sizes the canvas to the right-most box plus 40 pixels (`graph.html`, `render` and `zoom-fit`), `model.mjs` refuses a negative `x` or `y`, and "Only this flow" ignores `x`, `y` (the page lays the flow out itself). There the clean copy already runs off the right edge (W46), so a plant could not be told apart |
| Two arrows on top of each other with overlapping labels | The arrows part is in L1; overlapping labels are not plantable by `x`, `y` on the cart (above) |
| A long subtitle cut with "…" in the header (tried as L4) | It showed, but the report has no place form for the header (spec proof T6), so it cannot be scored "at its place" |

## Probe copy

Written before the probe; not a gate copy and moves no pass line. Layout plants sit on other elements than the gate's layout plants (gate: `tax`, `calc`, `respond`, `result`, `open`; probe: `partial`, `degrade`, `read_products`, `product_db`, `cart_svc`), and text plants on other elements than the gate's text plants. One overlap stands: PL1's arrows, `degrade` and `read_products`, carry the gate's P3 (in the change detail pop-up) and P2 (in step 3's side panel text). No box left on the cart is free of both; PL1 is a line on the canvas, P2 and P3 are text in the side panel and the pop-up, so a find on one does not show the other.

| Id | Plant | Seen at |
|---|---|---|
| PT1 | main step 2 (Load the cart) text "cart rows." (a fragment) | side panel at that step |
| PT2 | Tax unavailable step 2 text "The handler reads the cart rows from the products DB." (the arrow is GET /cart → CartService) | side panel at that step |
| PT3 | the self-loop "add tax per item" change detail, quantity row "the product's tax, once per cart" (its label and why say per item) | main step 5: click the loop on CartService, then "Today → Planned ▸" |
| PT4 | ProductService.Get description "Stores the cart rows for Orders." (an element no step shows) | full map: click the box; side panel |
| PL1 | `partial` at x 1450, y 280: the degrade arrow runs on top of the read-products arrow and through products DB | full map: a dotted line leaves products DB on its right, to Cart without tax |
| PL2 | the same move: the map is too wide | full map at Fit (35%) |
| PL3 | CartService's label "CartServiceTaxAndProductsFacade": runs out of its box, over the arrow to TaxService | "Only this flow" from main step 2; the full map |

## What the walk needed, seen while rendering

- A double-click on the self-loop's dot selected the Orders group; a single click on the loop's line selected the loop. Labels on the canvas take no click.
- `find` did not find "Got it" or "Show full map" (the second has its tooltip as its name); both were clicked at a point after a screenshot.
- After a navigate, a click at a point was refused until a new screenshot was taken.
- A click at a point taken from an old screenshot landed on a choice card and stored a `choose` (on a scratch copy, before the intro bar was closed). On the reader's address that press is refused (W21).
- Loading only `#flow=<id>` switches flow and turns "Only this flow" on, but keeps the zoom (41% after Fit). Loading the page address first, then `#flow=<id>`, gives "Only this flow" at 100%. A plain reload keeps full map mode once "Show full map" was pressed, as the page stores it per address.

## What the probe measures

Taken from the reader's record, the server's output and the session's own times, on the probe copy. Phase 5 runs two probes (ADR-014, amendment): the first on the task draft before its "Changed after the probe", the second on the fixed draft, with the same setup; each measures the list below.

1. The reader's own time, tool calls (by tool, `computer` by action; a refused call to a tool that does not exist apart) and tokens; the end to end time `D`, from the Agent call to the end of the session's end steps (report saved, summary sent), in seconds; the setup before the Agent call reported apart.
2. The same split into the walk (calls and time outside press cycles) and each press cycle (from its `type` to its last re-read; for a layout press, on to its `Looked again` screenshot, the reloads included): the inputs of ADR-014's rule.
3. Steps reached of 10, views of 12 (V), change details read of 9 (F), elements no step shows read of 5 (U), each checked in the record.
4. Presses, whether the cap of 10 was reached, and any point cut `not asked: cap of 10 reached`.
5. Re-reads per press, and the time from press to the answer showing.
6. The first screenshot's size (800 × 600 expected) and whether `zoom` gave detail a screenshot lacked.
7. Calls outside the allowed list, `ToolSearch` included, and whether `tabs_context` was used; refused presses (W27 lines); any entry other than `explain` and `note`.
8. Each probe plant found: NAMED, ASKED or NOTHING, for the record only.
9. The folder check's result.
10. The second probe only: whether each press's two `wait` calls ran one after the other, by the record's `done` times (they did, in both probes: calls sent in one message run one after the other, so both waited 20 s); each entry-to-publish time (the bound assumes 10 s or less); whether the fixed walk step 5 reached each element no step shows, arrows clicked at a point from a screenshot; and any `not asked: page layout` line in C.
