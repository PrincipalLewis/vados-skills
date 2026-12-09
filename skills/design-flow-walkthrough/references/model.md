# model.json

`live/model.mjs` validates every field below; `publish.mjs` refuses a draft that fails. Working example: [example-model.json](example-model.json) (illustrative, not real architecture).

## Top level

| Field | Notes |
|---|---|
| `title`, `subtitle` | `title` is 2–5 words. Put scope and "illustrative" disclaimers in `subtitle`. |
| `revision`, `acknowledgedFeedback` | Start at `1` and `[]`. `publish.mjs` sets both afterwards; never edit them by hand. |
| `revisionNote` | One line: what this revision changed. Shown in the page's status bar. |
| `mode` | `design` (default) or `explain`. Sets the page's intro text and header. |
| `terms` | `[{term, meaning}]`: every domain word a newcomer would ask about, one plain sentence each. Shown as "Terms used here". |
| `nodes`, `edges`, `flows` | Required. |
| `choices`, `decisions` | Optional arrays. |
| `closed` | Optional `{doc?}`, set only when the review ends (SKILL.md step 5). The page hides the feedback box and says where the doc is; the server refuses new feedback. |

## Writing the text

- `label`: the name people use, ≤ 4 words. `level` already says what kind of thing it is.
- `description` (nodes and edges): ≤ 2 short sentences in plain words. Say what it does for the user of the feature, then one constraint that matters. Put code names, limits and line numbers in `source` or `explain`, not here.
- Step `text`: 1–2 short sentences, "who does what".
- Tell each flow from the side of the person who uses the feature: the first step is what they do (or, on a failure path, what goes wrong), the last is what they see or get. What they do and see are steps of their own; the system's steps go in between.
- One action is one step. When one action uses several arrows (a call and the read it makes), name the extra arrows in the step's `also` instead of giving each a step.
- Use the words the product and the page show people, and one word for one thing.
- Where the change moves a number (a score, a count, a limit), one step of the flow gives a real case: the input and the number before and after.
- Define every domain word once in `terms`, not in each description.

## nodes

`id`, `label`, `level`, `status`, `description`, `x`, `y`; optional `parent`, `collapsed`, `source`, `issues`, `alternatives`, `explain`.

`explain` (nodes and edges): your answer to an "Explain this" click or an "Ask / comment" question about the element, shown in the inspector under "Claude explains". 3–6 plain sentences: what it does, when it runs, what it reads or writes, what can go wrong. Replace it when asked again.

- `level`: `actor | domain | service | api | component | datastore | queue | external | outcome`. Pick per part of the flow: a domain where the detail doesn't matter, an endpoint where it does.
- `parent`: the containing node's id. An expanded parent draws as a frame around its children; a collapsed one draws as a single node at its own `x`,`y` with edges rerouted to it. `collapsed: true` starts it closed. The page always opens groups that hide the current step.
- `status`: `existing` (cite `source`), `proposed`, `changed`, `removed`, `uncertain` (Claude isn't sure — a hot spot).
- `x`,`y`: top-left in px, tiles are 170×70, used by the full map ("Show full map"). Space columns ~300 px, rows ~170 px. Leave 46 px above the top child of a group for its header. The canvas grows to fit. A single flow's view, and its picture from `flow-images.mjs`, ignore `x`,`y`: the page arranges it, columns in the order the flow uses its arrows and each group in its own band. "Arrange" applies the same layout to the full map for the session.
- `source`: https link pinned to a commit (`/blob/<sha>/path#L10-L20`).

## edges

`id`, `from`, `to`, `kind`, `status`, `label`; optional `description`, `source`, `issues`, `alternatives`, `explain`.

- `kind`: `grpc | http | db | event | call | internal`. `db` draws dotted, `event` dashed. `from == to` draws a loop (work inside one node).
- Keep a rejected edge as `status: "removed"` for one revision so the change is visible, then delete it.

## issues and alternatives (nodes and edges)

- `issues: [{rule, source}]` — a rule the element breaks. Quote the rule; `source` names where it is written (e.g. `<repo>/CLAUDE.md: "never share databases between domain services"`). Drawn as a red `!`.
- `alternatives: [{id, title, summary, tradeoff}]` — options you researched for this element. The page offers "Use this instead"; the click is a request, not an applied change.

## flows

`id`, `title`, `description`, `pair?`, `steps: [{id, edge, also?, title, text, change?}]`. One flow per scenario a person would recognise: main path, then the failure paths that change what they see. Something that happens only sometimes is its own flow or one sentence in a step, not a step of the main path. The page opens on the first flow, so order `flows` the way to read them. A flow of more than ~12 steps usually has steps that `also` can absorb. The page shows only the boxes and arrows the selected flow's steps touch, `also` included ("Show full map" shows everything), so a flow must reach every arrow its scenario needs. Keep a step's `id` stable across revisions — the page uses it to keep the user on the same step after a refresh. 

`change` (optional): one sentence on what this step changes compared with today, shown as "What changes" under the step text ("New: today Sharing writes Gitea itself"). Without it the page says what the arrow's status implies, and nothing for an unchanged arrow. In a today flow, use it to say what the plan changes ("In the plan: …").

`pair` (optional), set on a today flow: the id of the planned flow for the same use case ("Open a list (today)" → "Open a list (planned)"), so a reader can run both. The toolbar's version switch then works on the pair: **Today** runs the today flow and hides what is not built yet (`proposed`, `uncertain`), **Planned** runs the planned flow and hides what goes away (`removed`), and **Compare** draws the pair's arrows unnumbered on the same diagram, so what goes away (red) sits next to what is added (blue). Both flows share one layout, so switching keeps every box in place. The switch never hides an arrow the current flow's own steps use. Write a pair only when both versions are worth stepping through; otherwise one flow with `change` lines is enough.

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
