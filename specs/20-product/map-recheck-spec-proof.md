---
title: "Spec proof: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
---

# Spec proof: map recheck

Parts 1-3 of the skills library's spec-proof template, for what the recheck makes the user read: the ask, the chat lines, the page's entries and revision notes, the reader's report, the saved report and the ids file. Every example uses the cart map (`skills/design-flow-walkthrough/references/example-model.json`: 10 boxes, 9 arrows, so E = 19 and cap = 10; 2 flows, 10 steps; 9 flagged elements, each with a change detail; 5 elements no step shows: `orders`, `catalog`, `product_svc`, `product_store`, `merge`). Ids are made up. Requirements: [`map-recheck-requirements.md`](map-recheck-requirements.md).

## Frozen wordings

`{x}` is a value of part 1. Each wording has one pinned test (part 3).

| Id | Wording | Where |
|---|---|---|
| W1 | `Run a recheck of the map with a Sonnet subagent that has no context? It asks on this page, then reports what was unclear.` | last line of step 3's message, page path |
| W1b | `Run a recheck of the map with a Sonnet subagent that has no context? It reads a read-only copy, then reports what was unclear.` | the same, where the copy path will run (no browser tool, cloud session, a setup that waits on subagents) |
| W2 | `Recheck started: a reader with no context is reading the map on the page. Its questions show there as waiting for Claude; at most {cap}.` | chat, on yes, page path |
| W3 | `Recheck started on the read-only copy ({reason}): the reader sends no questions; I answer its list on the page when it ends.` `{reason}` is one of: `no browser tool here`, `cloud session`, `this setup waits on subagents`, `the page did not open for the reader` | chat, on yes, copy path |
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
| elements no step shows | header | the reader's count, of the boxes and arrows that are no step's arrow and no end of one | integer | 0 to U; U = 0 shows `Elements no step shows: none` | `Elements no step shows, read: {r} of {U}` |
| duration | cost line | the reader's completion notice | under 120 s: whole seconds; else minutes, 1 decimal | missing: `not shown` | `Reader: {duration}` |
| tool calls | cost line | completion notice | integer | missing: `tool calls not shown` | `tool calls {n}` |
| tokens | cost line | completion notice | 1,000 and up: thousands, half up (`82k`); under 1,000: exact | missing: `tokens not shown` | `tokens {n}` |
| model | W12 | fixed text | - | never a model name from the reader or the notice | W12 |
| path | W14, header | FR-004, FR-010 | - | `live page`; `read-only copy, {reason}` | `Read on the live page.` / `Read on the read-only copy ({reason}).` |
| mode | header | `mode` in `model.json`, default `design` | - | `design`, `explain` | `Mode: {mode}.` |
| ids | summary last line | lines of `recheck-ids.txt` | integer | 0 to cap; 0: the file is empty | `(ids: {k})` |
| opening context | report section E | the reader's own yes or no, 3 items | - | missing item: `not said`, never `no` | `User instruction file: {yes/no}.` and so on |
| tools | report section E | the reader's own list of tool names | - | missing: `not said` | `Tools: {names}.` |

## 2. Expected outputs

Five cases. **O** ordinary: page path, 2 questions, both answered, 1 text changed. **X** extreme: page path, the cap reached, a re-ask, 1 unanswered, 2 user entries during the run. **M1** no browser tool: copy path. **M2** the reader asks nothing (M2a: it lists points; M2b: it finds none). **M3** no answer comes: Monitor expired and the user is away; the notice shows no usage. **M4**: the user says "done" while the reader runs.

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
Recheck started: a reader with no context is reading the map on the page. Its questions show there as waiting for Claude; at most 10.
```
M1:
```
Recheck started on the read-only copy (no browser tool here): the reader sends no questions; I answer its list on the page when it ends.
```
Page did not open (FR-004 AC 4), after the reader's W11:
```
Recheck started on the read-only copy (the page did not open for the reader): the reader sends no questions; I answer its list on the page when it ends.
```

### T3 A reader entry's text

O, `note` on `degrade` (Tax unavailable, step 4):
```
[recheck] Reason: the arrow ends at "Cart without tax", but no text says what the app gets back. What does the app receive when tax is unavailable?
```
X, the longest allowed (reason 25 words, question 30), `note` on `read_products`:
```
[recheck] Reason: the answer on Fetch products says other domains read product records through ProductService, but this arrow still goes from CartService straight to the products DB. Which one is the plan: a direct read of product rows from the products DB, or a call to ProductService.Get, and if the direct read, what makes it allowed here?
```
M3, `explain` on `calc` with its reason only:
```
[recheck] Reason: the step says the call fails, but the selected arrow is the normal CalculateTax call. Where does the failure happen?
```

### T4 A revision note (page status bar; the page writes "Revision N." before it)

O:
```
Recheck answer: explained the tax unavailable arrow.
```
X (two entries in one revision):
```
Recheck answer: explained TaxService and Orders; the Return the cart step now says old fields keep their shape.
```
M1 (one revision for the copy reader's list):
```
Recheck answer: answered the read-only copy reader's 7 points: 3 texts changed, 4 explained.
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
M3, on `calc`, written after the reader ended:
```
In this flow the same CalculateTax call fails. It either returns an error or runs past its deadline. CartService then goes on without tax.
```

### T6 The reader's report (its last message), saved word for word in `recheck-report.md`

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
X: as O in form, with 14 lines in A, 10 in B (one of them `CalculateTax(products) (Tax unavailable, step 3), Ask / comment. Reason: the answer gives no deadline value. Answer: unanswered after 10 re-reads`), and 6 in C, among them:
```
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
```
M1: A has 7 lines; B and C:
```
B. What I asked
None: this path sends no questions.

C. Still unclear
- TaxService (Open the cart, step 4): what is not confirmed. would ask
- add tax per item (no step): when it runs. would ask
```
M2a: A has 7 lines (as phase 3's R0); B and C:
```
B. What I asked
None asked.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
```
M2b:
```
A. What was unclear
None found by this reader; one reader finds only part of what is unclear.

B. What I asked
None asked.

C. Still unclear
Nothing left unclear for this reader.
```
M3: B has 2 lines, each ending `Answer: unanswered after 10 re-reads`; C:
```
- tax unavailable (Tax unavailable, step 4): what the app gets back. unanswered after 10 re-reads
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. unanswered after 10 re-reads
- TaxService (Open the cart, step 4): what is not confirmed. not asked: 2 questions in a row went unanswered
```
Page did not open: the reader's whole last message:
```
Could not open the page: the address returned "Invalid session" on 3 tries.
```

### T7 `recheck-report.md` (the session's header and answers around T6)

O:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 2 of at most 10, answered 2, texts changed 1.
Reader: 123 s, tool calls 41, tokens 82k.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6, word for word}

## Answers
- tax unavailable (Tax unavailable, step 4): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
```
X: header `Asked 10 of at most 10, answered 9, texts changed 4.`; `Reader: 7.8 min, tool calls 131, tokens 168k.`; the unanswered question's answer line: `- CalculateTax(products) (Tax unavailable, step 3): answered after the reader ended, not checked by it; no change.`
M1: header `Read on the read-only copy (no browser tool here). Mode: design. Cap: 10.`; `Reader: 57 s, tool calls 1, tokens 65k.`; answers section one line per would-ask point.
M3: `Reader: 10.3 min, tool calls not shown, tokens not shown.`; each answer line `answered after the reader ended, not checked by it`.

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
- Fetch products, Ask / comment: answered; no change.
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
Recheck done (read-only copy, no browser tool here): asked 0 of at most 10, answered 0, texts changed 3.
Unclear (7):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- Calculation fails (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- add tax per item (no step): no step says when it runs.
… and 2 more in recheck-report.md
Asked (0):
None: this path sends no questions.
Still unclear (7):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". would ask
- TaxService (Open the cart, step 4): what is not confirmed. would ask
- Calculation fails (Tax unavailable, step 3): where the failure happens. would ask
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
M3: first line `Recheck done (live page): asked 2 of at most 10, answered 0, texts changed 0.`; cost line `Reader: 10.3 min, tool calls not shown, tokens not shown.`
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

## 3. Renders and length checks

Counted with `wc -w` (words, split at spaces) and `wc -c` (less the final newline) on the texts of part 2, `{x}` filled in. Caps from the requirements, `references/model.md` and `live/server.mjs`.

| Shape | Cap | O | X | Missing case | Pass |
|---|---|---|---|---|---|
| T1 ask (W1, W1b) | 25 words, 1 line, after the URL (H27) | W1: 24 words | W1 (same text): 24 | M1, W1b: 24; folder already rechecked: no line | yes |
| T2 start, page (W2) | 30 words | 25 (cap 10) | 25 (cap 20) | - | yes |
| T2 start, copy (W3) | 35 words | 25 (`no browser tool here`) | 29 (`the page did not open for the reader`) | 23 (`cloud session`) | yes |
| T3 entry text | reason 1-25 words, question 1-30, 4000 characters | 16 + 9 words, 147 characters | 25 + 30 words, 342 characters | M3: 15 + 5 words, 134 characters | yes |
| T4 revision note | 1 line, 30 words | 7 words | 18 words | M1: 14 words | yes |
| T5 `explain` | 3-6 sentences (`references/model.md`) | 4 | 6 | M3: 3 | yes |
| T6 report, list lines (A, B, C) | 40 words a line | longest 39 (B 1) | longest 39 (B 1; X's own lines up to 21) | M3: 20 | yes |
| T6 report, D lines | 25 words a line | longest 17 | 17 | - | yes |
| T6 report, empty lists | W6, W7, W8 present; never empty | - | - | M2b: all three | yes |
| T7 header and answer lines | 25 words a line | longest 19 | 19 | M3 cost line: 10 | yes |
| T8 summary | 25 lines; 40 words a line; 5 items a list | 17 lines; longest 21 words | 25 lines; longest 21 | M1: 21 lines; M2b: 10; M4: 10, longest 23 | yes |
| T9 ids | 1 id a line, 36 characters; lines ≤ cap | 2 | 10 (cap 10) | M1: 0 bytes | yes |

X's T8 at 25 lines is the most a page-path summary can hold: 1 first line, 3 heads, 15 items, 3 W16 lines, 3 fixed lines. The copy path adds W17 and has no B items, so it stays under 25; W15 takes W14's place, so M4 adds none.

### Pinned tests

One a wording, in `tests/design-flow-walkthrough/`, run by the repo's workflow (phase 6 writes them, phase 7 runs them through CI). Each reads the recheck reference file (named in phase 5) or `SKILL.md`, and fails when a wording changes.

| Wording | Test |
|---|---|
| W1, W1b | `SKILL.md` step 3 holds W1 and W1b word for word, after the URL line, 25 words or fewer each |
| W2, W3 (and its 4 reasons) | the reference file holds W2 and W3 word for word, and W3's 4 reasons |
| W4 | the reference file's entry form starts with `[recheck] Reason: ` |
| W5 | the reference file's report header and summary forms both hold W5 |
| W6, W7, W8 | the reference file holds each empty-list wording, W7 in both forms |
| W9, W10, W18 | the reference file holds each marker, W10 in its 4 forms |
| W11 | the reference file holds W11 |
| W12 | the reference file holds W12, and no other model line |
| W13 | the reference file says a recheck answer's `revisionNote` starts with W13 |
| W14, W15, W16, W17, W19 | the reference file holds each summary wording |
| Q1-Q4 | the reference file holds the four questions, in order |
| cap | the reference file's cap formula gives 8, 9, 10, 20, 20 for E = 16, 17, 19, 40, 115 |
