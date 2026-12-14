# model.json

`live/model.mjs` validates every field below; `publish.mjs` refuses a draft that fails. Working example: [example-model.json](example-model.json) (illustrative, not real architecture).

## Top level

| Field | Notes |
|---|---|
| `title`, `subtitle` | `title` is 2–5 words. Put scope and "illustrative" disclaimers in `subtitle`. |
| `revision`, `acknowledgedFeedback` | Start at `1` and `[]`. `publish.mjs` sets both afterwards; never edit them by hand. |
| `revisionNote` | One line: what this revision changed, without its number (the page writes "Revision N." before it). Shown in the page's status bar. |
| `mode` | `design` (default) or `explain`. Sets the page's intro text and header. |
| `terms` | `[{term, meaning}]`: every domain word a newcomer would ask about, one plain sentence each. Shown as "Terms used here". |
| `nodes`, `edges`, `flows` | Required. |
| `choices`, `decisions` | Optional arrays. |
| `variants` | Optional `[{id, label}]`: the design's variants, when it offers several and a row's Planned differs between them (see `plannedByVariant` under changeDetail). 2 variants; `label` 1–3 words, the name the design uses. |
| `closed` | Optional `{doc?}`, set only when the review ends (SKILL.md step 5). The page hides the feedback box and says where the doc is; the server refuses new feedback. |

## Writing the text

- `label`: the name people use, ≤ 4 words. `level` already says what kind of thing it is.
- `description` (nodes and edges): ≤ 2 short sentences in plain words. Say what it does for the user of the feature; a second sentence may give one constraint that matters. Put code names, limits and line numbers in `source` or `explain`, not here.
- Step `text`: 1–2 short sentences, "who does what".
- Tell each flow from the side of the person who uses the feature: the first step is what they do (or, on a failure path, what goes wrong), the last is what they see or get. What they do and see are steps of their own; the system's steps go in between.
- One action is one step. When one action uses several arrows (a call and the read it makes), name the extra arrows in the step's `also` instead of giving each a step.
- Use the words the product and the page show people, and one word for one thing.
- Where the change moves a number (a score, a count, a limit), one step of the flow gives a real case: the input and the number before and after.
- Define every domain word once in `terms`, not in each description.

## nodes

`id`, `label`, `level`, `status`, `description`, `x`, `y`; optional `parent`, `collapsed`, `source`, `issues`, `alternatives`, `explain`, `changeDetail`.

`explain` (nodes and edges): your answer to an "Explain this" click or an "Ask / comment" question about the element, shown in the inspector under "Claude explains". 3–6 plain sentences: what it does, when it runs, what it reads or writes, what can go wrong. Replace it when asked again.

- `level`: `actor | domain | service | api | component | datastore | queue | external | outcome`. Pick per part of the flow: a domain where the detail doesn't matter, an endpoint where it does.
- `parent`: the containing node's id. An expanded parent draws as a frame around its children; a collapsed one draws as a single node at its own `x`,`y` with edges rerouted to it. `collapsed: true` starts it closed. The page always opens groups that hide the current step.
- `status`: `existing` (cite `source`), `proposed`, `changed`, `removed`, `uncertain` (Claude isn't sure — a hot spot; the Today view keeps it only when it cites `source`).
- `x`,`y`: top-left in px, tiles are 170×70, used by the full map ("Show full map"). Space columns ~300 px, rows ~170 px. Leave 46 px above the top child of a group for its header. The canvas grows to fit. A single flow's view, and its picture from `flow-images.mjs`, ignore `x`,`y`: the page arranges it, columns in the order the flow uses its arrows and each group in its own band. "Arrange" applies the same layout to the full map for the session.
- `source`: https link pinned to a commit (`/blob/<sha>/path#L10-L20`).

## edges

`id`, `from`, `to`, `kind`, `status`, `label`; optional `description`, `source`, `issues`, `alternatives`, `explain`, `changeDetail`.

- `kind`: `grpc | http | db | event | call | internal`. `db` draws dotted, `event` dashed. `from == to` draws a loop (work inside one node).
- Keep a rejected edge as `status: "removed"` for one revision so the change is visible, then delete it.

## changeDetail (nodes and edges)

What changes on a box or an arrow and why, shown in a pop-up beside it. Required on `changed` and `proposed`, optional on `removed`, not allowed on `existing` and `uncertain`.

| Part | Holds | Cap (words are separated by spaces) |
|---|---|---|
| `why` | the reason | 1–25 words |
| `rows` | `[{what, today, planned}]`, one thing that differs per row; a row that differs per variant gives `plannedByVariant` instead of `planned` | 1–4 rows; `what` 1–3 words; `today`, `planned` and each `plannedByVariant` text 1–12 words |
| `steps` (optional) | `{today: [{text, mark?}], planned: [{text, mark?}]}`, the element's inner steps | ≤ 5 steps a list, 1–8 words each; `mark` is `gone` in `today`, `new` or `changed` in `planned` |
| `open` (optional) | `[text]`, the open lines: what the design does not say | 1–2 lines, 1–15 words each |

On `changed`, every row has `today` and `planned`, and `steps`, when present, has a step in each list. On `proposed`, a row may leave out `today` and `steps.today` may be `[]`. On `removed`, a row may leave out `planned` and `steps.planned` may be `[]`.

`cart_svc` (`changed`) in [example-model.json](example-model.json):

```json
"changeDetail": {
  "why": "The cart must show tax per item; today it returns prices only, so the app cannot show tax.",
  "rows": [
    {"what": "returns", "today": "cart items with prices", "planned": "cart items, each with its tax"},
    {"what": "calls", "today": "nothing outside Orders", "planned": "product rows, then the tax calculator"},
    {"what": "if tax fails", "today": "cannot happen", "planned": "cart without tax, marked unavailable"}
  ],
  "steps": {
    "today": [{"text": "load cart rows"}, {"text": "return cart"}],
    "planned": [{"text": "load cart rows"}, {"text": "read product rows", "mark": "new"}, {"text": "calculate tax", "mark": "new"},
                {"text": "add tax per item", "mark": "new"}, {"text": "return cart with tax", "mark": "changed"}]
  },
  "open": ["The design does not say who owns the tax rules after launch."]
}
```

**Planned per variant.** When the map lists `variants` and a row's Planned differs between them, the row gives `plannedByVariant` in place of `planned`: one text for every listed variant, keyed by its `id`, and no other key. It counts as the row's Planned. The pop-up then shows one Planned column per variant, a row that keeps `planned` spans them, and Sentences gives one Planned sentence per variant. Never both on one row, never the same text for every variant. Today, `why`, `steps` and `open` stay one each: name a variant in their text where it matters.

```json
"variants": [{"id": "per_cart", "label": "one call"}, {"id": "per_item", "label": "call per item"}]
```

```json
{"what": "calls", "today": "nothing outside Orders", "plannedByVariant": {"per_cart": "product rows, then one tax call per cart", "per_item": "product rows, then one tax call per item"}}
```

Writing it:

- `why`: one sentence giving the reason and, where the change replaces an existing way, which one.
- A row holds what is known. What the design does not say goes in an open line, one thing per line, never in a row as a guess.
- Each cell reads on its own, to a reader who sees only this pop-up. Say what a code name does or takes ("`getRates` takes one country", not "`getRates` needs a country"). A Planned cell may lean on the Today cell of its row ("the same, plus …"), never on what the pop-up does not show ("as today" when Today is empty).
- On a `proposed` element, leave `today` out where nothing exists today: the page shows "Not there". Never write "none", "no call" or "0"; give a `today` only for what exists now, such as the cost the new part replaces.
- A row about a measure (time, size, count) puts one figure in each cell, in the same unit on both sides. A figure measured on another setup goes in an open line. A Today figure for something that does not run today says so ("without the cache: 2 s per cart"). Mark a figure the design estimates and nobody measured with "(estimate)".
- Read every `today` text of a `changed` element in the code, and cite `source` on the element. In `explain` mode Today is the code before the PRs and Planned is the code with them; `source` points at the code with the PRs, so read a `today` text in the same file before the PRs.
- An inner step that changes only for some inputs is marked `changed` and names the input in its text.
- Every text is plain text: the page shows it as written, never as markup.
- No secret value, credential or personal data: name a setting, not its value. The copy of a map is shared with others.

What goes where, so a fact is written once:

- `description`: what the element is and does. On `changed`: today. On `proposed`: as planned. On `uncertain`: what it is, and what is not known. No "New: …" sentence.
- `changeDetail` of a box: what the box does differently.
- `changeDetail` of an arrow: what differs in the call (what is sent, what comes back, when it is made). It does not repeat the rows of the box at either end.
- A flow step's `change`: one line on what differs at this step of the flow.
- `explain`: the longer answer to a reader's question. It does not restate the rows.

## issues and alternatives (nodes and edges)

- `issues: [{rule, source}]` — a rule the element breaks. Quote the rule; `source` names where it is written (e.g. `<repo>/CLAUDE.md: "never share databases between domain services"`). Drawn as a red `!`.
- `alternatives: [{id, title, summary, tradeoff}]` — options you researched for this element. The page offers "Use this instead"; the click is a request, not an applied change.

## flows

`id`, `title`, `description`, `pair?`, `steps: [{id, edge, also?, title, text, change?}]`. One flow per scenario a person would recognise: main path, then the failure paths that change what they see. Something that happens only sometimes is its own flow or one sentence in a step, not a step of the main path. The page opens on the first flow, so order `flows` the way to read them. A flow of more than ~12 steps usually has steps that `also` can absorb. The page shows only the boxes and arrows the selected flow's steps touch, `also` included ("Show full map" shows everything), so a flow must reach every arrow its scenario needs. Keep a step's `id` stable across revisions — the page uses it to keep the user on the same step after a refresh. 

`change` (optional): one sentence on what this step changes compared with today, shown as "What changes" under the step text ("New: today Sharing writes Gitea itself"). Without it the page says what the arrow's status implies, and nothing for an unchanged arrow. In a today flow, use it to say what the plan changes ("In the plan: …").

`pair` (optional), set on a today flow: the id of the planned flow for the same use case ("Open a list (today)" → "Open a list (planned)"), so a reader can run both. The toolbar's version switch then works on the pair: **Today** runs the today flow and hides what is not built yet (`proposed`, and `uncertain` without `source`), **Planned** runs the planned flow and hides what goes away (`removed`), and **Compare** draws the pair's arrows unnumbered on the same diagram, so what goes away (red) sits next to what is added (blue). Both flows share one layout, so switching keeps every box in place. The flow list shows the pair once, under the planned flow's title without a trailing " (planned)"; picking it runs the version the switch shows. The switch never hides an arrow the current flow's own steps use. Write a pair only when both versions are worth stepping through; otherwise one flow with `change` lines is enough.

## choices

`{id, question, why?, at?: {flow, step}, options: [{id, title, summary?, node?, flow?}]}` — a real decision point. Without `at` it shows all the time (use for "where does the flow start?"); with `at` it shows on that step. `node` highlights on hover; `flow` switches the page to that pre-authored flow immediately. If every option has a `flow`, the choice is navigation only (e.g. "which flow first?") and sends nothing to Claude; give at least one option without `flow` to make it a real decision. Remove a decided choice and record a decision.

## decisions

`{id, summary, rationale?, feedback?}` — only what the user decided. `feedback` is the id of the feedback entry it answers; it must be acknowledged in the same publish.

## feedback.ndjson (written by the server)

`feedback.mjs watch` also touches `.watching` in the folder every 3 s; the page says "Claude is watching" while it is fresh, and "not watching" once Monitor has stopped.


`{id, createdAt, type, targetType, targetId, optionId?, text?, flowId, stepId, version, revision}`

| type | targetType | means |
|---|---|---|
| `note` | `node` / `edge` | question or comment in `text` |
| `challenge` | `node` / `edge` | "this is wrong": `optionId` names an alternative, and/or `text` says what instead |
| `choose` | `choice` | user picked `optionId` |
| `explain` | `node` / `edge` | "Explain this": write `explain` on the target; optional `text` narrows the question |
