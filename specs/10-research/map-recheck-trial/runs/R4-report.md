A. What was unclear
- Flow 1 step 3, arrow CartService -> products DB: step text said "Call ProductService.Get" but the arrow is a direct DB read flagged as a rule breach.
- TaxService box (uncertain), flow 1 step 4: it is drawn into both flows, but the box says "not yet confirmed a service is needed".
- Flow 2 step 3, arrow CartService -> TaxService: "exceeds its deadline" had no deadline value and no retry rule. The Why shown was the happy-path one.
- Flow 2 step 4, arrow CartService -> Cart without tax: "the app shows tax as unavailable", but no arrow reaches the app and it was not said how the app learns this.
- Flow 1 step 6, arrow Cart with tax -> Mobile app: the change detail said "summed in the total" with no owner or rounding rule. The arrow starts at the outcome box, not at GET /cart.
- Flow 1 step 4: tax inputs (rate source, shopper location, discounts) were not stated.
- Flow 2 step 2 says "same as happy path" but skips the product fetch, so what the failure flow has loaded when the calculator is called is not shown.
- "Where does the flow start?" card (read-only for me): the two start options carry no recommendation or consequence. I did not press them.

B. What I asked (6 of 8; all "Explain this")
1. Products DB arrow, flow 1 step 3. Reason: text and arrow disagree on the proposal. Answer: the proposal is the direct read (batch read of product rows for tax class). ProductService.Get is only the listed alternative. Step text was corrected in revision 2.
2. TaxService box, flow 1 step 3 (selected from the map). Reason: unconfirmed but used in both flows. Answer: what is unconfirmed is whether the tax maths needs its own service. This is the open question "Who owns the tax maths?". If the maths stays in CartService, the CalculateTax arrow becomes internal and the failure flow is that internal calculation failing.
3. CartService -> TaxService arrow, flow 2 step 3. Reason: no deadline, no retry, wrong Why. Answer: deadline not set, no retry named, both now listed as open on the change detail. On error or timeout CartService returns the cart without tax. The Why is the reason for the call, the same in both flows.
4. CartService -> Cart without tax arrow, flow 2 step 4. Reason: no path back to the app. Answer: the return is the same GET /cart answer as flow 1, just not drawn again. The cart carries one flag "tax unavailable". The app reads it and the user sees prices plus a note that tax is missing.
5. Cart with tax -> Mobile app arrow, flow 1 step 6. Reason: who sums the total, and the arrow origin. Answer: the "Cart with tax" box stands for the GET /cart response. The app sums item taxes into the total. No rounding rule is set. Step text updated in revision 6.
6. CartService -> TaxService arrow, flow 1 step 4. Reason: inputs unstated. Answer: inputs are each product's id, price and tax class (the class sets the rate). No location or discounts. Whether location changes the rate is now listed as open (revision 7).

C. Still unclear after the answers
- Open and acknowledged by Claude: deadline value, retry rule, rounding rule, whether shopper location affects the rate, and whether a separate TaxService is needed at all.
- Not asked: flow 2 step 2 skips the product fetch.
- Not asked: the "Where does the flow start?" card has no stated consequence for the two options.
- Not asked: flow 1 step 5 has a self-loop arrow ("add tax per item") plus the arrow to the outcome box, which look like duplicates.
- Not asked: the answers are shown on the arrow, so the same answer text appears in both flows for the shared CartService -> TaxService arrow.

D. Steps (verdicts are for the page as first read, before any answers)
- Flow "Open the cart" 1 "App asks for the cart": clear.
- Flow "Open the cart" 2 "Load the cart": clear.
- Flow "Open the cart" 3 "Fetch products": unclear, text contradicted the arrow. Settled by answer 1.
- Flow "Open the cart" 4 "Calculate tax": unclear, inputs missing and the TaxService uncertainty unexplained. Settled by answers 2 and 6, with deadline and retry still open.
- Flow "Open the cart" 5 "Return the cart": clear. The change detail says one tax field per item and other fields as today.
- Flow "Open the cart" 6 "App shows tax": unclear, "cart + tax." was too terse and the total was unexplained. Settled by answer 5.
- Flow "Tax unavailable" 1 "App asks for the cart": clear.
- Flow "Tax unavailable" 2 "Load the cart": clear but thin ("same as happy path"), and the product fetch is skipped.
- Flow "Tax unavailable" 3 "Calculation fails": unclear, no deadline or retry. Settled by answer 3, with the values still open.
- Flow "Tax unavailable" 4 "Return without tax": unclear, no path back to the app. Settled by answer 4.

E. Opening context before this task
- User instruction file (global CLAUDE.md): yes.
- Project instruction file (CLAUDE.md in the parent project): yes.
- Memory index (MEMORY.md): yes.
