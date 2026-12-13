A. What was unclear (first read of each step)
- Flow 1 step 3, arrow CartService → products DB: step text said "Call ProductService.Get" but the arrow is a direct DB read, and ProductService was not on the map.
- Flow 1 step 5, arrows "add tax per item" and "cart + tax": two arrows carry number 5, and the Why ("apps that do not read tax yet must keep working") was not tied to the arrow.
- Flow 1 step 6, arrow Cart with tax → Mobile app: the step text was only the fragment "cart + tax.", and it was not clear what the app does.
- Flow 2 step 3, arrow CartService → TaxService: step 3 says "fails", but the arrow was the same call as in the happy path and no failure is drawn. The "deadline" was undefined.
- Flow 2 step 4, arrow CartService → Cart without tax: the text says the app shows "tax unavailable", but no arrow reaches the Mobile app in this flow.

B. What I asked (6 of 8 allowed)
1. Arrow CartService → products DB, flow 1 step 3, "Ask / comment". Reason: step text and arrow disagree. Answer (rev 2): the plan is the direct read, ProductService.Get is only the listed alternative, and the ownership boundary is defined. The step text was corrected. Settled.
2. Arrow CartService → Cart with tax, flow 1 step 5, "Explain this". Reason: two arrows numbered 5. Answer (rev 3): the step is the "cart + tax" arrow, the other lit arrow is work inside CartService, and the new field is ignored by older apps. Settled.
3. Arrow Cart with tax → Mobile app, flow 1 step 6, "Explain this". Reason: fragment text. Answer (rev 4): one tax line for the whole cart under the total, no tax beside item prices. This contradicted the arrow's Why and step 5.
4. Same arrow, flow 1 step 6, "Ask / comment". Reason: per-item versus cart-level contradiction. Answer (rev 5): per-item tax is right and the earlier answer was wrong. The app must change, and the step text now says what the person sees. Settled.
5. Arrow CartService → TaxService, flow 2 step 3, "Explain this". Reason: no failure drawn, deadline undefined. Answer (rev 6): the same call is shown at the moment it fails, the next arrow shows the outcome, and the deadline is not set yet (listed as open in the change detail, CartService would set it). Settled.
6. Arrow CartService → Cart without tax, flow 2 step 4, "Explain this". Reason: no arrow to the app. Answer (rev 7): the cart returns through the same GET /cart answer, with a flag saying tax is unavailable, and the app shows a note that tax is missing. Settled.

C. Still unclear after the answers, and points not asked
- Flow 2 step 4: the step text was not changed (the answer settled it). The return to the app is explained only in the answer, not drawn.
- "Terms used here" defines only "ownership boundary". Not defined on the page: domain, gRPC, tax class, batch read, internal (arrow type), outcome (box kind).
- The "!" marker on arrow 3, and the "Today / Planned / Compare" toggle, are not explained near the map. The legend shows no symbol for them. Not asked.
- TaxService is marked "uncertain" while the arrows into it are "proposed" and the step says "New". Its description says "Not yet confirmed that a service is needed", which explains it, but the legend does not show how a new box differs from an uncertain one. Not asked.
- Two open decision questions ("Where does the flow start?", "Who owns the tax maths?") sit above the flow. I did not press any option. How they relate to the steps (steps assume per-request calculation and a new TaxService) is not stated. Not asked.
- Flow 2 step 2 says "Same as the happy path" but skips happy-path steps 3 and 4 (the product fetch). Not asked.
- The Mobile app box is "existing" although the app must change (answer 4). Explained in the answer, but not visible on the map. Not asked.

D. Steps
Flow "Open the cart":
- 1 App asks for the cart: clear. Existing HTTP call from app to GET /cart.
- 2 Load the cart: clear. Existing call to CartService, which is marked changed.
- 3 Fetch products: unclear at first, clear after answer 1. The change detail table (sends, gets back, reads per cart) was clear.
- 4 Calculate tax: clear. Proposed gRPC call to TaxService. The "uncertain" flag on TaxService is explained only when its box is clicked.
- 5 Return the cart: unclear at first, clear after answer 2.
- 6 App shows tax: unclear at first, clear after answers 3 and 4 (first answer contradicted the map, corrected in rev 5).
Flow "Tax unavailable":
- 1 App asks for the cart: clear. Same entry point.
- 2 Load the cart: clear.
- 3 Calculation fails: unclear at first, clear after answer 5. The deadline is still an open decision.
- 4 Return without tax: unclear at first, clear after answer 6.

E. Opening context before the task
- User instruction file: yes (global CLAUDE.md).
- Project instruction file: yes (CLAUDE.md of the parent project).
- Memory index: yes (MEMORY.md).
