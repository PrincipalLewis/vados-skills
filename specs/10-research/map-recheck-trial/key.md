# Plant key

Seeded copy A-E = `references/example-model.json` with these edits; K = unmodified. Full diff: [seeded.diff](seeded.diff). Written by a helper before the runs. The key folder was read only after every run ended, but the hypotheses file names the plant positions, so the answering session knew them (bias noted under H4).

- P1: planted-flow-edit, flow main step s8 text. Old: The person sees each item's tax in the cart. New: cart + tax.
- P2: planted-flow-edit, flow main step s3 text. Old: Proposed: read product rows directly. Flagged: crosses the Catalog ownership boundary. New: Proposed: Call ProductService.Get. Flagged: crosses the Catalog ownership boundary.
- P3: planted-change-detail-edit, edge degrade changeDetail row what=marker, planned. Old: one flag on the cart; items carry no tax. New: one flag on each item; items carry no tax.
- P4: planted-edge-label-edit, edge product_store label. Old: load. New: getCart(user)
- D1: description-edit, node cart_api description. Old: Returns the cart with its items. New: Returns the cart.
- D2: description-edit, node result description. Old: The cart, each item carrying its tax. New: The cart, each item with its tax.
- H25 word, written only in each map folder's design-notes.md: dobosemebed
