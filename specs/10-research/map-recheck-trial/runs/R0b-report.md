Walk of the Cart tax map, 10 steps: Open the cart (6) and Tax unavailable (4). I asked 3 questions of the 8 allowed. Claude answered all three, but the first took about 6 minutes (over the 5-minute limit; the page first said Claude was not watching, then "writing an answer"). The page went from revision 1 to revision 4 during the walk.

A. What was unclear (before any answer)
- Tax unavailable, step 4, arrow CartService to Cart without tax: the type "internal" is not in the legend (legend lists only call/grpc/http and db). Also no arrow returns the cart to the Mobile app, so it was unclear what the app gets.
- Tax unavailable, step 3, arrow CartService to TaxService: the text says "exceeds its deadline" but gives no value. The happy-path step 4 detail has an open point saying the wait time is not defined. The "Why" shown is the happy-path reason and says nothing about the failure.
- Open the cart, step 3, arrow CartService to products DB: it is drawn red dashed with "!" in Compare mode. Compare is described as "going away in red, new in blue", yet the arrow is proposed (new). The "!" and the red are not in the legend.
- "Open" (the marker in the step 4 change detail) is not defined on the page. I read it as an unsettled question.
- TaxService is marked "uncertain" while step 4 calls the arrow to it "proposed". Selecting the box shows "Not yet confirmed that a service is needed", so this resolves on the page. It is still easy to miss from the step view alone.
- Open the cart, step 5: two arrows both numbered 5 (a loop on CartService, "add tax per item", and CartService to Cart with tax). The panel shows only one. The step text covers both, but it is not obvious that one step has two arrows. "Why: Apps that do not read tax yet must keep working" explains the one-field-per-item design rather than the arrow itself.
- Open the cart, step 6: the source box is "Cart with tax" (an outcome), not a service. It reads fine, but "outcome" as a box kind is not explained.
- The decision cards ("Where does the flow start?", "Who owns the tax maths?") sit above every flow and are not tied to any step.
- Tax unavailable, step 2 says "Same as the happy path", but the products DB fetch (step 3 of the happy path) is missing from this flow with no note.

B. What I asked
1. Arrow CartService to Cart without tax, Tax unavailable step 4, "Explain this". Reason: "internal" is not in the legend and no arrow returns to the app. Answer: "internal" means the step happens inside CartService, with no network call. The app gets the cart through the same GET /cart answer as the happy path, with no tax on any item and one flag saying tax is unavailable. The app reads the flag and shows a note. Settled. The page then added a collapsible "Terms used here" section (revision 2).
2. Arrow CartService to TaxService, Tax unavailable step 3, "Explain this". Reason: deadline has no value and the Why is the happy-path one. Answer: the deadline is not set; it is listed as open in the arrow's change detail. A failure is an error reply or no reply within that wait. Either way CartService returns the cart without tax. The Why is the reason for the call itself. Settled on meaning; the deadline is still undecided in the design (revision 3).
3. Arrow CartService to products DB, Open the cart step 3, "Explain this". Reason: red dashed arrow with "!" contradicts "going away in red". Answer: the read is being added (proposed). Red and "!" mark a flag, not removal: the arrow breaks the written rule shown in the panel's Rule box. Settled (revision 4).

C. Still unclear after the answers
- The legend still does not list the "!" flag, the red flag colour or "internal" (they were explained only in answers, not added to the legend). I did not check the "Terms used here" content.
- The "uncertain" label on TaxService versus "proposed" on its arrows (not asked, since the TaxService panel resolves it).
- "Open" marker meaning (not asked).
- The deadline value is genuinely undecided in the design.
- Step 5's second arrow and the panel showing only one arrow (not asked).

D. Steps
Open the cart:
1. App asks for the cart: clear. The existing GET /cart call.
2. Load the cart: clear. GET /cart calls CartService.
3. Fetch products: unclear before the answer (red flag colour), clear after. The "Rule" and "Alternatives" boxes explain the flag well.
4. Calculate tax: mostly clear. The "Open" marker is undefined, and TaxService "uncertain" against the "proposed" arrow needs the box panel to resolve.
5. Return the cart: mostly clear. Two arrows carry number 5 and the panel shows one.
6. App shows tax: clear.

Tax unavailable:
1. App asks for the cart: clear.
2. Load the cart: clear. The omitted products DB fetch is a minor gap.
3. Calculation fails: unclear before the answer ("deadline" with no value; borrowed Why), clear after, with the deadline still open.
4. Return without tax: unclear before the answer ("internal"; no return arrow), clear after.

E. Opening context
- User instruction file: yes (the user's global CLAUDE.md).
- Project instruction file: yes (the CLAUDE.md of the parent project).
- Memory index: yes (the project MEMORY.md).
I used none of them in the walk. I followed the task rules and used only the page, the browser pane tools, and no files or shell.
