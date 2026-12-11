---
title: "Data Models: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# Data Models

## `changeDetail` (in `model.json`, on a box or an arrow)

Owner: the author of the model; checked by `live/model.mjs`; read by the page.

```
Entity: changeDetail
Fields:
  - why: string, required — the reason; 1 to 25 words
  - rows: array, required — 1 to 4 of:
      - what: string, required — 1 to 3 words
      - today: string — 1 to 12 words
      - planned: string — 1 to 12 words
  - steps: object, optional
      - today: array — 0 to 5 of {text, mark?}
      - planned: array — 0 to 5 of {text, mark?}
          - text: string, required — 1 to 8 words
          - mark: optional — "gone" in today; "new" or "changed" in planned
  - open: array, optional — 1 to 2 strings of 1 to 15 words
Relationships:
  - belongs to exactly one element of nodes or edges
Constraints (by the element's status):
  - changed: every row has today and planned; steps, when present, have at least one step on each side
  - proposed: a row may omit today; steps.today may be empty
  - removed: a row may omit planned; steps.planned may be empty
  - existing, uncertain: no changeDetail
Levels:
  - read level: the shape only (types, the required parts, non-empty text)
  - strict level: also the counts, the word caps, the status rules above, and that changed and proposed have one
Every text is tested for non-empty first; words are then counted as text.trim().split(/\s+/).length.
A cap, once released, is only ever loosened (ADR-001).
Lifecycle: written with the element; replaced by publishing a revision; never changed by the page.
```

Example (the made-up cart map):

```json
{
  "id": "cart_svc", "label": "CartService", "level": "service", "status": "changed",
  "description": "Loads the cart for the signed-in user.",
  "changeDetail": {
    "why": "The cart must show tax per item; today it returns prices only, so the app cannot show tax.",
    "rows": [
      {"what": "returns", "today": "cart items with prices", "planned": "cart items, each with its tax"},
      {"what": "calls", "today": "nothing outside Orders", "planned": "product rows, then the tax calculator"},
      {"what": "if tax fails", "today": "cannot happen", "planned": "cart without tax, marked unavailable"}
    ],
    "steps": {
      "today": [{"text": "load cart rows"}, {"text": "return cart"}],
      "planned": [
        {"text": "load cart rows"},
        {"text": "read product rows", "mark": "new"},
        {"text": "calculate tax", "mark": "new"},
        {"text": "add tax per item", "mark": "new"},
        {"text": "return cart with tax", "mark": "changed"}
      ]
    },
    "open": ["The design does not say who owns the tax rules after launch."]
  }
}
```

Why this name and shape: ADR-001.

## The page's state (in memory, `live/graph.html`)

| Name | Holds | Set by | Cleared by |
|---|---|---|---|
| `chg` | `{type, id, x, y, d, kb}`: the element whose pop-up is open, the click point (for an arrow) with the arrow's path at the click, whether it was opened by keyboard | `openChange()` | `closeChange()` |
| `lastTap` | `{key, t}`: the last element selected with the pointer and when | `tap()` | the second tap, or a tap on another element |
| `chgForm` | `"rows"`, `"flow"` or `"sentences"` | the form switch; read from the browser at load | — |
| `geo` | the drawn arrows' geometry, kept from the last `wires()` so the pop-up can find an arrow's middle | `wires()` | the next `wires()` |

## What the browser keeps (`localStorage`, each in a `try`, as the page does today)

| Key | Values | New |
|---|---|---|
| `dfw-chg-form` | `rows`, `flow`, `sentences`; absent or any other value is read as `rows` | yes |
| `dfw-intro2-<kind>` | `1` once the intro is dismissed; `<kind>` is `design`, `explain` or `snapshot` | replaces `dfw-intro-<kind>`, so a reader who dismissed the earlier intro sees the new one once |
| `dfw-view`, `dfw-side`, `dfw-only-flow` | unchanged | no |

## What does not change

`feedback.ndjson`, the server's `/api/state` and `/api/feedback` bodies on success (the model travels whole, with the new field), `revision`, `acknowledgedFeedback`, the embedded `window.__SNAPSHOT__`. Changed: the 503 body of `/api/state` gains the stored model's faults as text.
