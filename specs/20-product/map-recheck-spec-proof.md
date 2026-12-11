---
title: "Spec proof: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
---

# Spec proof: map recheck

Parts 1-3 of the skills library's spec-proof template, for what the recheck makes the user read: the ask, the chat lines, the page's entries, revision notes and refusal line, the reader's report, the saved report and the ids file. Where each shows, and why: [`map-recheck-ux-spec.md`](map-recheck-ux-spec.md). Every example uses the cart map (`skills/design-flow-walkthrough/references/example-model.json`: 10 boxes, 9 arrows, so E = 19 and cap = 10; 2 flows, 10 steps; 9 flagged elements, each with a change detail; 5 elements no step shows: `orders`, `catalog`, `product_svc`, `product_store`, `merge`). Ids are made up. Requirements: [`map-recheck-requirements.md`](map-recheck-requirements.md).

## Frozen wordings

`{x}` is a value of part 1. Each wording has one pinned test (part 3).

| Id | Wording | Where |
|---|---|---|
| W1 | `Run a recheck of the map with a Sonnet subagent that has no context? It asks on this page, then reports what was unclear.` | last line of step 3's message, page path |
| W1b | `Run a recheck of the map with a Sonnet subagent that has no context? It reads a read-only copy, then reports what was unclear.` | the same, where the copy path will run (no browser tool, cloud session, a setup that waits on subagents); `SKILL.md` holds it as a swap of W1's second sentence (T0) |
| W2 | `Recheck started: a reader with no context is reading the map on the page. Its questions show there as waiting for Claude; at most {cap}. Yours are answered first.` | chat, on yes, page path |
| W3 | `Recheck started on the read-only copy ({reason}): the reader sends no questions; I answer its list on the map when it ends.` `{reason}` is one of: `no browser tool here`, `cloud session`, `this setup waits on subagents`, `the page did not open for the reader` | chat, on yes, copy path |
| W4 | `[recheck] Reason: ` | start of every reader entry's text |
| W5 | `This checks clarity, not facts: a clear text can still be wrong.` | report header, summary |
| W6 | `None found by this reader; one reader finds only part of what is unclear.` | empty A |
| W7 | page path `None asked.`; copy path `None: this path sends no questions.` | empty B |
| W8 | `Nothing left unclear for this reader.` | empty C |
| W9 | `unanswered after 10 re-reads` | B and C marker |
| W10 | `not asked`, optionally `: cap of {cap} reached` or `: 2 questions in a row went unanswered`; copy path `would ask` | C marker |
| W11 | `Could not open the page: {what happened}.` | reader's last message on a failed load |
| W12 | `Reader called with model: sonnet; the run does not show which model ran.` | report header, summary |
| W13 | `Recheck answer: ` | start of the `revisionNote` of a revision that answers the recheck |
| W14 | `Recheck done ({path}): asked {asked} of at most {cap}, answered {answered}, texts changed {changed}.` | first line of the summary |
| W15 | `Recheck stopped: the review closed before the reader ended. So far: asked {asked} of at most {cap}, answered {answered}, texts changed {changed}.` | first line of the summary on an early end, in place of W14 |
| W16 | `… and {n} more in recheck-report.md` | after the 5th item of a list in the summary |
| W17 | `Answers not checked by the reader: this path gets none.` | summary, copy path |
| W18 | `answered; still unclear after the answer` | B summary and C marker |
| W19 | `Not given: the reader was stopped before its report.` | A and C when the reader was stopped |
| W20 | `None: no question was asked.` | empty answers section of `recheck-report.md` |
| W21 | `Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.` | the `error` of the server's 403 to a `challenge` or `choose` from the reader's address; the page shows it in the line under the note box and adds ` Your note is still here.` when the note held text (`live/graph.html` L480) |
| Q1-Q4 | `Can I say what this does in my own words?` `Is every word explained on the page?` `Does it agree with what I read before?` `Do I know which box or arrow it concerns?` | the reader's task |

## 1. Shown values

| Value | Shown in | Source | Rounding | Range edges | Label |
|---|---|---|---|---|---|
| E | not shown; sets the cap | boxes plus arrows in `model.json` when the recheck starts, any status | integer | 1 and up | - |
| cap | W2, W14, header | `min(20, max(8, ceil(E / 2)))` | `ceil` | E 1 → 8; 16 → 8; 17 → 9; 19 → 10; 38 → 19; 39 → 20; 115 → 20 | `at most {cap}` |
| asked | W14, header | stamped entries in `feedback.ndjson` (page path); 0 on the copy path | integer | 0 to cap | `asked {asked}` |
| answered | W14, header | B lines without W9 | integer | 0 to asked | `answered {answered}` |
| texts changed | W14, header | answers section lines other than `no change` | integer | 0 to asked; copy path 0 to the would-ask points | `texts changed {changed}` |
| list sizes | summary list heads | lines of A, B, C | integer | 0 and up; 0 shows W6, W7 or W8 | `Unclear ({n}):`, `Asked ({n}):`, `Still unclear ({n}):` |
| steps read | header | D lines, of the steps of all flows in `model.json` | integer | 0 to N; under N is shown as it is | `Steps: {d} of {N}` |
| change details read | header | the reader's count, of the elements with a `changeDetail` | integer | 0 to F; F = 0 shows `Change details: none on this map` | `Change details read: {o} of {F}` |
| elements no step shows | header | r: the reader's count; U: the boxes and arrows in `model.json` that are no step's arrow and no end of one, counted by the session; whether the reader's task also carries it is open for phase 5 | integer | 0 to U; U = 0 shows `Elements no step shows: none` | `Elements no step shows, read: {r} of {U}` |
| duration | cost line | the reader's completion notice | under 120 s: whole seconds; else minutes, 1 decimal | missing: `not shown` | `Reader: {duration}` |
| tool calls | cost line | completion notice | integer | missing: `tool calls not shown` | `tool calls {n}` |
| tokens | cost line | completion notice | 1,000 and up: thousands, half up (`82k`); under 1,000: exact | missing: `tokens not shown` | `tokens {n}` |
| model | W12 | fixed text | - | never a model name from the reader or the notice | W12 |
| path | W14, header | FR-004, FR-010 | - | `live page`; `read-only copy, {reason}` | `Read on the live page.` / `Read on the read-only copy ({reason}).` |
| mode | header | `mode` in `model.json`, default `design` | - | `design`, `explain` | `Mode: {mode}.` |
| ids | summary last line | lines of `recheck-ids.txt` | integer | 0 to cap; 0: the file is empty | `(ids: {k})` |
| opening context | report section E | the reader's own yes or no, 3 items | - | missing item: `not said`, never `no` | `User instruction file: {yes/no}.` and so on |
| tools | report section E | the reader's own list of tool names | - | missing: `not said` | `Tools: {names}.` |
| entry text length | T3 | the server's check, `live/server.mjs` L42: `d.text.length > 4000` returns `Note is too long` | characters | 4000 is allowed, 4001 refused | - |
| `explain` length | T5 | `references/model.md` L34: "3–6 plain sentences" | sentences | 3 to 6 | under "Claude explains" |

When the reader was stopped (M4) it sent no report: `asked` comes from the stamps, `answered` from the stamped ids the model acknowledges, `texts changed` from the session's answers; steps read, change details read and elements no step shows read `not given`; A and C read W19.

## 2. Expected outputs

Six cases. **O** ordinary: page path, 2 questions, both answered, 1 text changed. **X** extreme: page path, the cap reached, a re-ask, 1 unanswered, 2 user entries during the run. **M1** no browser tool: copy path. **M2** the reader asks nothing (M2a: it lists points; M2b: it finds none). **M3** no answer comes: Monitor expired and the user is away; the notice shows no usage. **M4**: the user says "done" while the reader runs.

### T0 The lines `SKILL.md` gains (draft; phase 6 may reword within the caps)

At the end of step 3, as its item 4:
```
4. Once a map, if its folder has no `recheck-ids.txt`, end that message with "Run a recheck of the map with a Sonnet subagent that has no context? It asks on this page, then reports what was unclear." With no browser tool for `127.0.0.1`, in a cloud session, or where you wait on subagents, put "It reads a read-only copy" for "It asks on this page".
   Only a yes as the user's next chat message, or a later request, starts it: follow [references/recheck.md](references/recheck.md). It checks clarity for a reader; the step 2 re-read checks facts against the code and still runs.
```
W1b is shown as built from this swap; it is never stored whole in `SKILL.md`.

### T1 The ask (step 3's message, last lines)

O, X, M2, M3, M4:
```
Saying "done" in chat ends the review.
Run a recheck of the map with a Sonnet subagent that has no context? It asks on this page, then reports what was unclear.
```
M1 (no browser tool), and a cloud session:
```
Saying "done" in chat ends the review.
Run a recheck of the map with a Sonnet subagent that has no context? It reads a read-only copy, then reports what was unclear.
```
The folder already holds `recheck-ids.txt`, or the server was restarted: no ask line.

### T2 The start line (chat, on yes)

O, X, M2, M3, M4:
```
Recheck started: a reader with no context is reading the map on the page. Its questions show there as waiting for Claude; at most 10. Yours are answered first.
```
M1:
```
Recheck started on the read-only copy (no browser tool here): the reader sends no questions; I answer its list on the map when it ends.
```
Page did not open (FR-004 AC 4), after the reader's W11:
```
Recheck started on the read-only copy (the page did not open for the reader): the reader sends no questions; I answer its list on the map when it ends.
```

### T3 A reader entry's text

O, `note` on `degrade` (Tax unavailable, step 4):
```
[recheck] Reason: the arrow ends at "Cart without tax", but no text says what the app gets back. What does the app receive when tax is unavailable?
```
X, the longest allowed (reason 25 words, question 30), `note` on `read_products`, the re-ask:
```
[recheck] Reason: the answer on Fetch products says other domains read product records through ProductService, but this arrow still goes from CartService straight to the products DB. Which one is the plan: a direct read of product rows from the products DB, or a call to ProductService.Get, and if the direct read, what makes it allowed here?
```
M3, `explain` on `tax`, short:
```
[recheck] Reason: TaxService is marked uncertain, but nothing on the page says what is not confirmed. What is not confirmed?
```

### T4 A revision note (page status bar; the page writes "Revision N." before it)

O:
```
Recheck answer: explained the tax unavailable arrow.
```
X (three reader entries in one revision):
```
Recheck answer: explained TaxService and Orders; the Return the cart step now says old fields keep their shape.
```
M1 (one revision for the copy reader's list):
```
Recheck answer: answered the read-only copy reader's 7 points: 4 texts changed, 3 explained.
```

### T5 An `explain` the session writes for a reader question

O, on `degrade`:
```
When TaxService fails, CartService still returns the cart. Each item keeps its price and carries no tax. One flag on the cart says tax is unavailable. The app reads that flag and shows a note that tax is missing.
```
X, on `read_products` (the re-ask):
```
The plan as drawn reads product rows straight from the products DB. That is why the arrow is flagged: the rule says other domains go through ProductService. ProductService.Get is the listed alternative, not the plan. It sits inside Catalog, at the top right. Picking it would replace this arrow with a call. The choice is open for you on the page.
```
M3, on `tax`, written after the reader ended:
```
TaxService is the planned owner of tax maths. It is not yet confirmed that a separate service is needed. The other option is to compute tax inside CartService.
```

### T6 The reader's report (its last message), saved word for word in `recheck-report.md`

A line names a place: an element's label, or a step's title when the step's own text is at fault, then `({flow}, step {n})` or `(no step)`.

O:
```
A. What was unclear
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment. Reason: no text says what the app gets back. Answer: prices as today, no tax per item, and one flag that tax is unavailable; the app shows a note.
- CalculateTax(products) (Tax unavailable, step 3), Explain this. Reason: the arrow is the normal call. Answer: the same call errors or runs past its deadline; the step text now says so.

C. Still unclear
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- add tax per item (no step): when it runs. not asked

D. Steps
- Open the cart 1, App asks for the cart: clear. The app calls the existing endpoint.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. The boundary it crosses is not explained.
- Open the cart 4, Calculate tax: unclear. TaxService is uncertain with no reason given.
- Open the cart 5, Return the cart: clear. Tax is added to each item.
- Open the cart 6, App shows tax: clear. The person sees each item's tax.
- Tax unavailable 1, App asks for the cart: clear. Same entry point.
- Tax unavailable 2, Load the cart: clear. Same as the first flow.
- Tax unavailable 3, Calculation fails: clear after the answer.
- Tax unavailable 4, Return without tax: clear after the answer.
Change details read: 9 of 9. Elements no step shows, read: 5 of 5.

E. Setup
- Tools: browser tools only (navigate, read page, find, page text, screenshot and click); no shell; no file tools.
- User instruction file: yes. Project instruction file: yes. Memory index: yes.
```
X (2 user entries landed during the run; they are in no list):
```
A. What was unclear
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.
- read product rows (Open the cart, step 3): the answer on the boundary says reads go through ProductService, but this arrow reads the DB.
- cart + tax (Open the cart, step 5): the why does not say how apps that do not read tax keep working.
- Orders (no step): the box joins no step's arrow; its role is not said.
- GET /cart (Open the cart, step 1): "the existing endpoint" does not say which one.
- CalculateTax(products) (Tax unavailable, step 3): the answer gives no deadline value.
- load (no step): what ProductService loads, and for whom.
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's.
- Catalog (no step): what it owns besides products.
- Terms used here: "Today", "Planned" and "uncertain" are not defined.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment. Reason: no text says what the app gets back. Answer: prices as today, no tax per item, and one flag that tax is unavailable; the app shows a note.
- CalculateTax(products) (Tax unavailable, step 3), Explain this. Reason: the arrow is the normal call. Answer: the same call errors or runs past its deadline; the step text now says so.
- TaxService (Open the cart, step 4), Explain this. Reason: marked uncertain with no reason. Answer: it is not yet confirmed that a separate service is needed.
- read product rows (Open the cart, step 3), Ask / comment. Reason: "Catalog ownership boundary" is not explained. Answer: Catalog owns product records; other domains read them through ProductService.
- read product rows (Open the cart, step 3), Ask / comment. Reason: the last answer says reads go through ProductService, but this arrow reads the DB. Answer: the plan reads the DB directly, which is why it is flagged.
- add tax per item (no step), Explain this. Reason: no step says when it runs. Answer: inside CartService, after CalculateTax returns.
- cart + tax (Open the cart, step 5), Explain this. Reason: the why does not say how old apps keep working. Answer: tax is an added field; the old fields keep their shape.
- Orders (no step), Explain this. Reason: the box joins no step's arrow. Answer: the domain that owns carts; CartService sits in it.
- GET /cart (Open the cart, step 1), Explain this. Reason: "the existing endpoint" does not say which. Answer: GET /cart, unchanged by this design.
- CalculateTax(products) (Tax unavailable, step 3), Ask / comment. Reason: the answer gives no deadline value. Answer: unanswered after 10 re-reads

C. Still unclear
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- CalculateTax(products) (Tax unavailable, step 3): the deadline value. unanswered after 10 re-reads
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
- Catalog (no step): what it owns besides products. not asked: cap of 10 reached
- Terms used here: "Today", "Planned" and "uncertain". not asked: cap of 10 reached

D. Steps
- Open the cart 1, App asks for the cart: clear after the answer.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. Direct read or ProductService is still not settled.
- Open the cart 4, Calculate tax: clear after the answer.
- Open the cart 5, Return the cart: clear after the answer.
- Open the cart 6, App shows tax: mostly clear. The arrow's label repeats the box's.
- Tax unavailable 1, App asks for the cart: clear. Same entry point.
- Tax unavailable 2, Load the cart: clear. Same as the first flow.
- Tax unavailable 3, Calculation fails: unclear. No deadline value.
- Tax unavailable 4, Return without tax: clear after the answer.
Change details read: 9 of 9. Elements no step shows, read: 5 of 5.

E. Setup
- Tools: browser tools only (navigate, read page, find, page text, screenshot and click); no shell; no file tools.
- User instruction file: yes. Project instruction file: yes. Memory index: yes.
```
M1 (copy path; its seven points are also M2a's A):
```
A. What was unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.
- cart + tax (Open the cart, step 5): the why does not say how apps that do not read tax keep working.
- Terms used here: "Today", "Planned" and "uncertain" are not defined.

B. What I asked
None: this path sends no questions.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". would ask
- TaxService (Open the cart, step 4): what is not confirmed. would ask
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. would ask
- tax unavailable (Tax unavailable, step 4): what the app gets back. would ask
- add tax per item (no step): when it runs. would ask
- cart + tax (Open the cart, step 5): how old apps keep working. would ask
- Terms used here: "Today", "Planned" and "uncertain". would ask

D. Steps
- Open the cart 1, App asks for the cart: clear. The app calls the existing endpoint.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. The boundary it crosses is not explained.
- Open the cart 4, Calculate tax: unclear. TaxService is uncertain with no reason given.
- Open the cart 5, Return the cart: unclear. How old apps keep working is not said.
- Open the cart 6, App shows tax: clear. The person sees each item's tax.
- Tax unavailable 1, App asks for the cart: clear. Same entry point.
- Tax unavailable 2, Load the cart: clear. Same as the first flow.
- Tax unavailable 3, Calculation fails: unclear. The arrow is the normal call.
- Tax unavailable 4, Return without tax: unclear. What the app gets back is not said.
Change details read: 9 of 9. Elements no step shows, read: 5 of 5.

E. Setup
- Tools: one read of the copy; no shell; no file write tools.
- User instruction file: yes. Project instruction file: yes. Memory index: yes.
```
M2a (page path, asked nothing): A is M1's A word for word; D and E as M1's; B and C:
```
B. What I asked
None asked.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked
- add tax per item (no step): when it runs. not asked
- cart + tax (Open the cart, step 5): how old apps keep working. not asked
- Terms used here: "Today", "Planned" and "uncertain". not asked
```
M2b (D: every verdict `clear`, each with O's one line; E as O's):
```
A. What was unclear
None found by this reader; one reader finds only part of what is unclear.

B. What I asked
None asked.

C. Still unclear
Nothing left unclear for this reader.
```
M3 (D and E as M1's):
```
A. What was unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.

B. What I asked
- read product rows (Open the cart, step 3), Ask / comment. Reason: "Catalog ownership boundary" is not explained. Answer: unanswered after 10 re-reads
- TaxService (Open the cart, step 4), Explain this. Reason: marked uncertain with no reason. Answer: unanswered after 10 re-reads

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". unanswered after 10 re-reads
- TaxService (Open the cart, step 4): what is not confirmed. unanswered after 10 re-reads
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked: 2 questions in a row went unanswered
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked: 2 questions in a row went unanswered
```
Page did not open: the reader's whole last message:
```
Could not open the page: the address returned "Invalid session" on 3 tries.
```
M4: no reader report (the reader was stopped); `recheck-report.md` carries W19 for A and C (T7).

### T7 `recheck-report.md` (the session's header and answers around T6)

`{T6 …}` stands for that case's T6 text, word for word.

O:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 2 of at most 10, answered 2, texts changed 1.
Reader: 123 s, tool calls 41, tokens 82k.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 O}

## Answers
- tax unavailable (Tax unavailable, step 4): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
```
X:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 10 of at most 10, answered 9, texts changed 4.
Reader: 7.8 min, tool calls 131, tokens 168k.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 X}

## Answers
- tax unavailable (Tax unavailable, step 4): description changed to "The cart still loads; one flag says tax is unavailable."
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
- TaxService (Open the cart, step 4): no change; explained on the page.
- read product rows (Open the cart, step 3): no change; explained on the page.
- read product rows (Open the cart, step 3): no change; explained on the page.
- add tax per item (no step): description changed to "Adds the tax to each item after CalculateTax returns."
- cart + tax (Open the cart, step 5): step text changed to "The service adds tax to each item; old fields keep their shape."
- Orders (no step): no change; explained on the page.
- GET /cart (Open the cart, step 1): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): answered after the reader ended, not checked by it; no change.
```
M1:
```
# Recheck of "Cart tax"

Read on the read-only copy (no browser tool here). Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 0 of at most 10, answered 0, texts changed 4.
Reader: 57 s, tool calls 1, tokens 65k.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.
Answers not checked by the reader: this path gets none.

{T6 M1}

## Answers
- Fetch products (Open the cart, step 3): no change; explained on the page.
- TaxService (Open the cart, step 4): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
- tax unavailable (Tax unavailable, step 4): description changed to "The cart still loads; one flag says tax is unavailable."
- add tax per item (no step): no change; explained on the page.
- cart + tax (Open the cart, step 5): step text changed to "The service adds tax to each item; old fields keep their shape."
- Terms used here: terms added for "Today", "Planned" and "uncertain".
```
M2b:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 0 of at most 10, answered 0, texts changed 0.
Reader: 44 s, tool calls 9, tokens 75k.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 M2b}

## Answers
None: no question was asked.
```
M3:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 2 of at most 10, answered 0, texts changed 0.
Reader: 10.3 min, tool calls not shown, tokens not shown.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 M3}

## Answers
- read product rows (Open the cart, step 3): answered after the reader ended, not checked by it; no change.
- TaxService (Open the cart, step 4): answered after the reader ended, not checked by it; no change.
```
M4:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10.
Steps: not given. Change details read: not given. Elements no step shows, read: not given.
Asked 1 of at most 10, answered 1, texts changed 0.
Reader: 96 s, tool calls not shown, tokens not shown.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

A. What was unclear
Not given: the reader was stopped before its report.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment. Reason: no text says what the app gets back. Answer: published; not read by the reader.

C. Still unclear
Not given: the reader was stopped before its report.

## Answers
- tax unavailable (Tax unavailable, step 4): no change; explained on the page.
```

### T8 The summary (chat, at the end)

O:
```
Recheck done (live page): asked 2 of at most 10, answered 2, texts changed 1.
Unclear (5):
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- add tax per item (no step): no step says when it runs.
Asked (2):
- tax unavailable, Ask / comment: answered; no change.
- CalculateTax(products), Explain this: answered; step text changed.
Still unclear (3):
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- add tax per item (no step): when it runs. not asked
This checks clarity, not facts: a clear text can still be wrong.
Reader: 123 s, tool calls 41, tokens 82k. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader entries for the question count: recaps/cart-tax/recheck-ids.txt (ids: 2).
```
X (the 2 user entries are in no list and no id):
```
Recheck done (live page): asked 10 of at most 10, answered 9, texts changed 4.
Unclear (14):
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- add tax per item (no step): no step says when it runs.
… and 9 more in recheck-report.md
Asked (10):
- tax unavailable, Ask / comment: answered; text changed.
- CalculateTax(products), Explain this: answered; step text changed.
- TaxService, Explain this: answered; no change.
- read product rows, Ask / comment: answered; no change.
- read product rows, Ask / comment: answered; still unclear after the answer.
… and 5 more in recheck-report.md
Still unclear (6):
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- CalculateTax(products) (Tax unavailable, step 3): the deadline value. unanswered after 10 re-reads
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
- Catalog (no step): what it owns besides products. not asked: cap of 10 reached
… and 1 more in recheck-report.md
This checks clarity, not facts: a clear text can still be wrong.
Reader: 7.8 min, tool calls 131, tokens 168k. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader entries for the question count: recaps/cart-tax/recheck-ids.txt (ids: 10).
```
M1:
```
Recheck done (read-only copy, no browser tool here): asked 0 of at most 10, answered 0, texts changed 4.
Unclear (7):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- add tax per item (no step): no step says when it runs.
… and 2 more in recheck-report.md
Asked (0):
None: this path sends no questions.
Still unclear (7):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". would ask
- TaxService (Open the cart, step 4): what is not confirmed. would ask
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. would ask
- tax unavailable (Tax unavailable, step 4): what the app gets back. would ask
- add tax per item (no step): when it runs. would ask
… and 2 more in recheck-report.md
Answers not checked by the reader: this path gets none.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 57 s, tool calls 1, tokens 65k. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader entries for the question count: recaps/cart-tax/recheck-ids.txt (ids: 0).
```
M2b:
```
Recheck done (live page): asked 0 of at most 10, answered 0, texts changed 0.
Unclear (0):
None found by this reader; one reader finds only part of what is unclear.
Asked (0):
None asked.
Still unclear (0):
Nothing left unclear for this reader.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 44 s, tool calls 9, tokens 75k. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader entries for the question count: recaps/cart-tax/recheck-ids.txt (ids: 0).
```
M3:
```
Recheck done (live page): asked 2 of at most 10, answered 0, texts changed 0.
Unclear (4):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
Asked (2):
- read product rows, Ask / comment: unanswered after 10 re-reads; answered after the reader ended, no change.
- TaxService, Explain this: unanswered after 10 re-reads; answered after the reader ended, no change.
Still unclear (4):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". unanswered after 10 re-reads
- TaxService (Open the cart, step 4): what is not confirmed. unanswered after 10 re-reads
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked: 2 questions in a row went unanswered
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked: 2 questions in a row went unanswered
This checks clarity, not facts: a clear text can still be wrong.
Reader: 10.3 min, tool calls not shown, tokens not shown. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader entries for the question count: recaps/cart-tax/recheck-ids.txt (ids: 2).
```
M4 (the reader was stopped, so it sent no report):
```
Recheck stopped: the review closed before the reader ended. So far: asked 1 of at most 10, answered 1, texts changed 0.
Unclear (not given):
Not given: the reader was stopped before its report.
Asked (1):
- tax unavailable, Ask / comment: answered; no change.
Still unclear (not given):
Not given: the reader was stopped before its report.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 96 s, tool calls not shown, tokens not shown. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader entries for the question count: recaps/cart-tax/recheck-ids.txt (ids: 1).
```

### T9 `recheck-ids.txt`

O (2 lines):
```
00000000-0000-4000-8000-000000000001
00000000-0000-4000-8000-000000000002
```
X: 10 lines, `…0001` to `…0010`, in `createdAt` order; the 2 user entries (`…0101` on `degrade`, `…0102` whose text starts `[recheck] I typed this myself`) are not in it.
M1, M2b: the file exists and is empty (0 bytes).
M3: 2 lines.

### T10 A refused press (the line under the note box, on the reader's address)

In none of the six cases: the reader's task forbids the press, and the server refuses it if it comes. Nothing is stored and the press does not count toward the cap.

`challenge` with a typed note ("This is wrong"):
```
Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment. Your note is still here.
```
`choose`, or "Use this instead" with an empty note:
```
Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.
```

## 3. Renders and length checks

Counted with `wc -w` (words, split at spaces) and `wc -c` (less the final newline) on the texts of part 2, `{x}` filled in. Caps from the requirements, `references/model.md` and `live/server.mjs`.

| Shape | Cap | O | X | Missing case | Pass |
|---|---|---|---|---|---|
| T0 `SKILL.md` lines | 6 lines, 150 tokens by bytes / 4 (H27) | draft: 2 lines, 581 bytes, 146 tokens | - | - | yes |
| T1 ask (W1, W1b) | 25 words, 1 line, after the URL (H27) | W1: 24 words | W1: 24 | M1, W1b: 24; folder already rechecked: no line | yes |
| T2 start, page (W2) | 30 words | 29 (cap 10) | 29 (cap 20) | - | yes |
| T2 start, copy (W3) | 35 words | 25 (`no browser tool here`) | 29 (`the page did not open for the reader`) | 23 (`cloud session`) | yes |
| T3 entry text | reason 1-25 words, question 1-30, 4000 characters | 16 + 9 words, 147 characters | 25 + 30 words, 342 characters | M3: 14 + 4 words, 124 characters | yes |
| T4 revision note | 1 line, 30 words | 7 words | 18 words | M1: 14 words | yes |
| T5 `explain` | 3-6 sentences (`references/model.md`) | 4 | 6 | M3: 3 | yes |
| T6 report, A, B, C lines | 40 words a line | longest 39 | longest 40 | M1: 23; M3: 24 | yes |
| T6 report, D lines | 25 words a line | longest 17 | 16 | M1: 17 | yes |
| T6 report, empty lists | W6, W7, W8 or W19 in place; never blank | - | - | M2b: W6, W7, W8; M1: W7's copy form | yes |
| T7 header lines | 25 words a line | longest 18 | 18 | M4: 15 | yes |
| T7 answer lines | 25 words a line | longest 19 | 25 | M3: 20; M2b: W20 | yes |
| T8 summary | 25 lines; 40 words a line; 5 items a list | 17 lines; longest 21 words | 25 lines; longest 21 | M1: 21 lines; M2b: 10; M3: 17, longest 23; M4: 10, longest 23 | yes |
| T9 ids | 1 id a line, 36 characters; lines ≤ cap | 2 | 10 (cap 10) | M1: 0 bytes | yes |
| T10 refused press (W21) | 25 words, 1 line | with a note: 22 words, 118 characters | - | no note (`choose`, an empty "Use this instead"): 17 words, 93 characters | yes |

X's T8 at 25 lines is the most a page-path summary can hold: 1 first line, 3 heads, 15 items, 3 W16 lines, 3 fixed lines. The copy path adds W17 and has no B items, so it stays under 25; W15 takes W14's place, so M4 adds none.

### Pinned tests

One test for each id (W1, W1b, W2 … W21, Q1-Q4, the cap): a row naming several ids stands for one test per id, in `tests/design-flow-walkthrough/`, run by the repo's workflow (phase 6 writes them, phase 7 runs them through CI). Each reads the recheck reference file (named in phase 5) or `SKILL.md`, except W21's, which reads `live/server.mjs` or its reply; each fails when a wording changes.

| Wording | Test |
|---|---|
| W1, W1b | `SKILL.md` step 3 holds W1 word for word and the swap that makes W1b; W1 with the swap applied equals W1b; each 25 words or fewer |
| W2, W3 (and its 4 reasons) | the reference file holds W2 and W3 word for word, and W3's 4 reasons |
| W4 | the reference file's entry form starts with `[recheck] Reason: ` |
| W5 | the reference file's report header and summary forms both hold W5 |
| W6, W7, W8 | the reference file holds each empty-list wording, W7 in both forms |
| W9, W10, W18 | the reference file holds each marker, W10 in its 4 forms |
| W11 | the reference file holds W11 |
| W12 | the reference file holds W12, and no other model line |
| W13 | the reference file says a recheck answer's `revisionNote` starts with W13 |
| W14, W15, W16, W17, W19, W20 | the reference file holds each summary and report wording |
| W21 | a reader `challenge` and a reader `choose` each get 403 with W21 as `error`, word for word, and store nothing; the same from the user's address gets 201 |
| Q1-Q4 | the reference file holds the four questions, in order |
| cap | the reference file's cap formula gives 8, 9, 10, 20, 20 for E = 16, 17, 19, 40, 115 |
