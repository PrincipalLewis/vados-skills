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
| Status | the element's `status` | `changed`, `proposed`, `removed`, `uncertain` | the status word, as the flag shows it |
| Why | the detail's why | 1 sentence, 1–25 words | "Why" |
| Row: what | the row's *what* | 1–3 words | none (first column) |
| Row: Today | the row's Today text | 1–12 words; may be absent on a `proposed` element | "Today" |
| Row: Planned | the row's Planned text | 1–12 words | "Planned" |
| Absent Today | a row with no Today text, or an empty Today step list | — | "Not there" |
| Step | a Today or Planned step | 1–8 words; 0–5 steps a side | under "Today" or "Planned" |
| Step mark | the step's mark | none, new, changed (Planned side); none, gone (Today side) | drawn, not worded: dashed border, changed colour, strike-through |
| Open line | the detail's open lines | 0–2 lines, 1–15 words each | "Open" |
| Form | the reader's last choice, kept in the browser | "Rows", "Small flow", "Sentences"; first time: "Rows" | the switch |
| Sentences | built from the rows: "what: text" joined by "; " | as the rows | "Today:" and "Planned:" |
| Panel link | shown when the selected element has a detail | — | "What changes ▸" |
| Flag tooltip | shown on a box's flag when it has a detail | — | "What changes" |
| Missing detail | a flagged element without a detail (a map written before this change) | — | "Change detail was not written for this map." |
| No steps | the small flow form on an element without steps | — | "No inner steps for this element." |

Rules the check tests (the code that tests each is named in phase 5):
- a `changed` or `proposed` box or arrow has a detail;
- an `existing` element has none;
- a `changed` element with a detail has a `source`, except boxes of level `actor` or `outcome`;
- 1–4 rows; on a `changed` element every row has a Today text;
- each cap of the table above, counted in words separated by spaces.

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
│ return cart      │    read product rows   (new)
└──────────────────┘  └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘
                                 ↓
                      ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐
                        calculate tax       (new)
                      └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘
                                 ↓
                      ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┐
                        add tax per item    (new)
                      └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─┘
                                 ↓
                      ┌──────────────────────────┐
                      │ return cart with tax     │  (changed)
                      └──────────────────────────┘
```

"(new)" and "(changed)" stand for the drawn marks; the page shows no such words.

Extreme: 5 steps a side, each of 8 words, one gone on the Today side: five boxes a column, the gone one struck through; the pop-up stays within 72% of the window's height or scrolls inside.

Data missing (an element with no steps): the line "No inner steps for this element." and then the rows form's table. On a `proposed` element with Planned steps only, "Not there" stands under "Today".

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

### The side panel

Ordinary (CartService selected):

```
CartService
service  changed
Inside Orders
Today
Loads the cart for the signed-in user.
Why: The cart must show tax per item; today it returns prices only, so the app cannot show tax.
What changes ▸
```

Data missing (a flagged box of a map written before this change):

```
CartService
service  changed
Inside Orders
Loads the cart; would now also attach tax per item.
Change detail was not written for this map.
```

An `existing` element shows neither line.

### The model check

Ordinary: `valid`.

Refusals, one line each, the element named first as today's messages do:

```
node cart_svc: a changed element needs change detail (a why and 1 to 4 rows)
edge calc: a proposed element needs change detail (a why and 1 to 4 rows)
node product_db: change detail is not allowed on an existing element
node cart_svc: change detail on a changed element needs a source
node cart_svc: change detail: why is 31 words; at most 25
node cart_svc: change detail: 5 rows; at most 4
node cart_svc: change detail: row 2 has no Today text; a changed element needs one
node cart_svc: change detail: row 1 Planned is 14 words; at most 12
node cart_svc: change detail: 6 Planned steps; at most 5
node cart_svc: change detail: 3 open lines; at most 2
```

Data missing never reads as good: a flagged element without a detail fails the check when a revision is published, and on a page that opens an older map it reads "Change detail was not written for this map."; it never shows an empty pop-up.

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

Frozen wordings, one pinned test each in phase 6: "Why", "Today", "Planned", "Open", "Not there", "Rows", "Small flow", "Sentences", "What changes ▸", "What changes", "Close", "No inner steps for this element.", "Change detail was not written for this map.", "Double-click a changed or proposed box or arrow to see what changes.", "Today: not there.", and each refusal of the model check above.
