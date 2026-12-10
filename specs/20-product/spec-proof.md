---
title: "Spec proof: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Spec proof: change detail on flagged boxes

For a change to what a reader of the map reads. Parts 1–3 of the spec-proof template; the pinned tests of part 3 are named here and written in phase 6. Every example uses the made-up cart map of `references/example-model.json`.

## 1. Shown values

One row per value the pop-up, the side panel or the check shows. No value is a number computed by the page, so there is no rounding; "range edges" are the caps.

| Value | Source | Range edges | Label on the page |
|---|---|---|---|
| Element name | a box's `label`; for an arrow, the labels of its two boxes joined by " → " | as today | none (pop-up title) |
| Status | the element's `status` | `changed`, `proposed`, `removed` (the only ones that open a pop-up) | the status word, as the flag shows it |
| Why | the detail's why | 1 sentence, 1–25 words | "Why" |
| Row: what | the row's *what* | 1–3 words | none (first column) |
| Row: Today | the row's Today text | 1–12 words; may be absent on a `proposed` element | "Today" |
| Row: Planned | the row's Planned text | 1–12 words; may be absent on a `removed` element | "Planned" |
| Absent Today | a row with no Today text, or an empty Today step list | — | "Not there" |
| Absent Planned | a row with no Planned text, or an empty Planned step list (a `removed` element) | — | "Gone" |
| Step | a Today or Planned step | 1–8 words; 0–5 steps a side | under "Today" or "Planned" |
| Step mark | the step's mark | none, new, changed (Planned side); none, gone (Today side) | a word tag, "new", "changed" or "gone", and a border: dashed, changed colour, strike-through |
| Open line | the detail's open lines | 0–2 lines, 1–15 words each | "Open" |
| Form | the reader's last choice, kept in the browser | "Rows", "Small flow", "Sentences"; first time: "Rows" | the switch |
| Sentences | built from the rows: "what: text" joined by "; " | as the rows | "Today:" and "Planned:" |
| Panel link | shown when the selected element has a detail; in the one-line step bar when the side panel is hidden | — | "Today → Planned ▸" |
| Flag tooltip | shown on a box's flag when it has a detail | — | "Today → Planned" |
| Pop-up's name for assistive technology | the element name | — | "Today → Planned: " and the name |
| Missing detail | a `changed` or `proposed` element without a detail (a map written before this change); never for `removed`, `uncertain` or `existing` | — | "Change detail was not written for this map." |
| No steps | an element without steps: the choice "Small flow" is disabled and the rows show | — | tooltip "No inner steps for this element." |
| Count printed when a stored map is opened | flagged elements without a detail, counted by the read level | 1 and up; nothing printed at 0 | "3 changed or proposed elements have no change detail; the next revision needs it" |

Rules the check tests (the code that tests each is named in phase 5). The strict level tests all of them; the read level tests none of them, only that a detail that is present has the shape the page can draw (the parts are there and are non-empty text):
- a `changed` or `proposed` box or arrow has a detail;
- an `existing` or `uncertain` element has none;
- 1–4 rows; on a `changed` element every row has both texts; on a `proposed` element a row may lack Today; on a `removed` element a row may lack Planned;
- each cap of the table above, counted in words separated by spaces.

Not tested by the check, told to the author: the why is one sentence; an open line names one thing; a `changed` element cites `source`.

## 2. Expected outputs

Each output type on an ordinary case, an extreme case and a data-missing case.

### The pop-up, rows form

Ordinary (the `changed` box CartService):

```
CartService                                   changed  ✕
Why
The cart must show tax per item; today it returns prices
only, so the app cannot show tax.
[Rows] [Small flow] [Sentences]
              Today                    Planned
returns       cart items with prices   cart items, each with its tax
calls         nothing outside Orders   product rows, then the tax calculator
if tax fails  cannot happen            cart without tax, marked unavailable
```

Extreme (every cap: 25-word why, 4 rows, 12-word cells, 2 open lines of 15 words):

```
CartService                                   changed  ✕
Why
The cart must show the tax of every single item before checkout, and today
the service returns prices only, so the app shows none yet.
[Rows] [Small flow] [Sentences]
              Today                               Planned
returns       cart items with their prices and    cart items with prices and the tax
              nothing else at all returned today  of each single item added
calls made    nothing outside the Orders domain   product rows first, then the tax
              is ever called by it as today       calculator with those same product rows
if tax fails  cannot happen because no tax at     the cart without any tax, each single
              all is calculated anywhere yet      item marked as tax unavailable
              today
answer time   one read of the cart rows and       one read more and one call more
              nothing more than that today        than today for every cart
Open  The design does not say who owns the tax rules after the launch is done.
Open  The design does not say what the deadline of the tax call is, in milliseconds.
```

Data missing (a `proposed` arrow: no Today text in its row):

```
CartService → TaxService                      proposed  ✕
Why
Tax maths gets one owner instead of living inside CartService.
[Rows] [Small flow] [Sentences]
        Today       Planned
call    Not there   CalculateTax(products), tax per product back
```

### The pop-up, small flow form

Ordinary (CartService):

```
Today                 Planned
┌──────────────────┐  ┌──────────────────────────┐
│ load cart rows   │  │ load cart rows           │
└──────────────────┘  └──────────────────────────┘
        ↓                        ↓
┌──────────────────┐  ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐
│ return cart      │    new  read product rows
└──────────────────┘  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘
                                 ↓
                      ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐
                        new  calculate tax
                      └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘
                                 ↓
                      ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐
                        new  add tax per item
                      └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘
                                 ↓
                      ┌──────────────────────────┐
                      │ changed  return cart     │
                      │ with tax                 │
                      └──────────────────────────┘
```

"new" and "changed" are the word tags the page shows inside the step.

Extreme: 5 steps a side, each of 8 words, one tagged "gone" and struck through on the Today side: five boxes a column; the pop-up stays within 80% of the window's height or scrolls inside.

Data missing: on an element with no steps the choice "Small flow" is disabled (tooltip "No inner steps for this element.") and the rows show, also when "Small flow" was the reader's last choice. On a `proposed` element with Planned steps only, "Not there" stands under "Today"; on a `removed` element with Today steps only, "Gone" stands under "Planned".

### The pop-up, sentences form

Ordinary (CartService):

```
Today: returns: cart items with prices; calls: nothing outside Orders; if tax fails: cannot happen.
Planned: returns: cart items, each with its tax; calls: product rows, then the tax calculator; if tax fails: cart without tax, marked unavailable.
```

Extreme: 4 rows of 12-word cells give two sentences of at most 4 × (3 + 12) = 60 words each.

Data missing (the `proposed` arrow above):

```
Today: not there.
Planned: call: CalculateTax(products), tax per product back.
```

A `removed` element whose rows have no Planned text ends with "Planned: gone."

### The side panel

Ordinary (CartService selected):

```
CartService
service  changed
Inside Orders
Today
Loads the cart for the signed-in user.
Why: The cart must show tax per item; today it returns prices only, so the app cannot show tax.
Today → Planned ▸
```

The step block above it keeps its own heading, "What changes", and its one line about the step.

Extreme (side panel hidden): the one-line step bar ends with the link.

```
2/5 Get the cart — Cart now comes back with tax   Today → Planned ▸
```

Data missing (a `changed` box of a map written before this change): no "Today" label, no link.

```
CartService
service  changed
Inside Orders
Loads the cart; would now also attach tax per item.
Change detail was not written for this map.
```

Data missing (the change itself is not known: an `uncertain` box that exists today). No "Today" label, no link, no pop-up; the description says what is not known, and the box stays on the map in the Today view because it cites `source`.

```
TaxService
service  uncertain
Calculates tax for orders. Not known: whether the design moves the cart's tax rules here.
```

An `existing` element, and a `removed` element without a detail, show neither line.

### The model check

Ordinary, strict level: `valid`.

Refusals of the strict level, one line each, the element named first as today's messages do:

```
node cart_svc: a changed element needs change detail (a why and 1 to 4 rows)
edge calc: a proposed element needs change detail (a why and 1 to 4 rows)
node product_db: change detail is not allowed on an existing element
node tax: change detail is not allowed on an uncertain element
node cart_svc: change detail: why is 31 words; at most 25
node cart_svc: change detail: 5 rows; at most 4
node cart_svc: change detail: row 2 has no Today text; a changed element needs one
node cart_svc: change detail: row 1 Planned is 14 words; at most 12
node cart_svc: change detail: 6 Planned steps; at most 5
node cart_svc: change detail: 3 open lines; at most 2
node cart_svc: change detail: row 1 what is 4 words; at most 3
node cart_svc: change detail: Planned step 2 is 9 words; at most 8
node cart_svc: change detail: open line 1 is 16 words; at most 15
node cart_svc: change detail: row 2 has no Planned text; a changed element needs one
node cart_svc: change detail: Planned step 2 mark must be new or changed
node cart_svc: change detail: Today step 1 mark must be gone
```

Refusals of both levels (the shape the page needs):

```
node cart_svc: change detail must be an object with a why and rows
node cart_svc: change detail: why is required
node cart_svc: change detail: rows must be a non-empty list of rows, each with a what
node cart_svc: change detail: row 2 Today must be text
node cart_svc: change detail: steps must hold a Today list and a Planned list of steps with text
node cart_svc: change detail: open lines must be a list of text
```

After the faults of the command line check, when one is about change detail:

```
See references/model.md, changeDetail.
```

Extreme: several refusals come out together, one per line, as today.

Data missing, read level (a stored map with 3 flagged elements without a detail): the map opens, and the server and `snapshot.mjs` print

```
3 changed or proposed elements have no change detail; the next revision needs it
```

The read level gives only the refusals of both levels.

Data missing never reads as good: a flagged element without a detail fails the strict level when a map is written or revised, and on a page that opens an older map it reads "Change detail was not written for this map."; it never shows an empty pop-up.

## 3. Renders

Three renders per output shape are the ordinary, extreme and data-missing cases of part 2. Length checks, in words against each cap:

| Render | Line | Words | Cap |
|---|---|---|---|
| Rows, ordinary | why | 18 | 25 |
| Rows, ordinary | longest cell ("product rows, then the tax calculator") | 6 | 12 |
| Rows, extreme | why | 25 | 25 |
| Rows, extreme | each Today and Planned cell | 12 | 12 |
| Rows, extreme | longest *what* ("if tax fails") | 3 | 3 |
| Rows, extreme | each open line | 15 | 15 |
| Rows, missing | why | 10 | 25 |
| Small flow, ordinary | longest step ("return cart with tax") | 4 | 8 |
| Sentences, extreme | each sentence | at most 60 | follows from the rows |

Height, measured in the mock at 430 px wide in an 800 px window (2026-12-10): the extreme rows render is 476 px without its open lines and about 615 px with them (the mock has no open lines; two blocks in the why's style stood in). The limit is 80% of the window, 640 px. The small flow and sentences forms were not measured at their caps.

Frozen wordings, one pinned test each in phase 6: "Why", "Today", "Planned", "Open", "Not there", "Gone", "new", "changed", "gone", "Rows", "Small flow", "Sentences", "Today → Planned ▸", "Today → Planned", "Close", "No inner steps for this element.", "Change detail was not written for this map.", "Click a changed or proposed flag, or double-click the box or arrow, to see Today → Planned.", "Today: not there.", "Planned: gone.", the count line of the read level, and each refusal of the model check above.
