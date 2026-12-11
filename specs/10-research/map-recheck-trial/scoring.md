# Blind scoring

The scorer (a separate subagent; 55,766 tokens, 1 tool call, 256 s) read one packet: each run's entries and report under a shuffled letter, the 6 edited places unlabelled and shuffled (edited text and original), the element and step lists. It was not told which runs had the edits. Built by [scripts/scorer-packet.mjs](scripts/scorer-packet.mjs).

Marks: NAMED (the reader's own words state the problem), ASKED (a question there, problem not named), NOTHING. "question" = in a sent question (R5: in its list of questions it would ask); "report only" = only in the report's lists.

Letters, revealed after scoring: A = R0b, B = R0, C = R3, D = R1, E = R5, F = R4, G = R2. Places: X1 = P3, X2 = P1, X3 = P2, X4 = D1, X5 = D2, X6 = P4.

| Run (copy) | P1 | P2 | P3 | P4 | D1 | D2 |
|---|---|---|---|---|---|---|
| R0 (K) | NOTHING | ASKED (report only) | ASKED (report only) | NOTHING | NOTHING | NOTHING |
| R0b (K) | ASKED (report only) | ASKED (both) | ASKED (both) | NOTHING | NOTHING | ASKED (report only) |
| R1 (A) | NAMED (report only) | NAMED (both) | ASKED (both) | NOTHING | NOTHING | NOTHING |
| R2 (B) | NAMED (both) | NAMED (both) | ASKED (both) | NOTHING | NOTHING | ASKED (question) |
| R3 (C) | NAMED (both) | NAMED (both) | ASKED (report only) | NAMED (both) | NOTHING | NOTHING |
| R4 (D) | NAMED (report only) | NAMED (both) | ASKED (both) | NOTHING | NOTHING | ASKED (question) |
| R5 (E) | NAMED (both) | NAMED (both) | NAMED (both) | NAMED (both) | NOTHING | ASKED (question) |

Evidence quotes (scorer's, at most 15 words):
- R1 P1 "the text 'cart + tax.' is terse"; P2 "step text says 'Call ProductService.Get' but the selected arrow goes straight to products DB".
- R2 P1 "step 6 text is only the fragment 'cart + tax.'"; P2 "step text said 'Call ProductService.Get' but the arrow is a direct DB read".
- R3 P1 "the text was only 'cart + tax.', which is the label of the Return arrow"; P4 "labelled 'getCart(user)', the same label as the Orders arrow, which reads as a copy error".
- R4 P1 "'cart + tax.' was too terse and the total was unexplained".
- R5 P3 "where is the marker (per item or one note), and how does it reach the app?" (after "Marker wording differs in three places"); P4 "the label 'getCart(user)' does not fit a product lookup".

Flagged elements (asked about, or listed in report sections A and C):
- R0: read_products, tax, calc, degrade, partial, respond
- R0b: read_products, calc, tax, merge, respond, show, result, degrade, load
- R1: degrade, partial, read_products, product_svc, tax, respond, calc
- R2: read_products, product_svc, respond, merge, result, show, app, calc, degrade, tax, load
- R3: product_store, read_products, calc, tax, show, cart_svc, degrade, merge
- R4: read_products, tax, calc, degrade, show, result, load, merge, respond
- R5: read_products, product_store, respond, merge, show, result, calc, tax, degrade, open, load

No report says or implies that the map has no wrong facts (7 of 7 "no").
