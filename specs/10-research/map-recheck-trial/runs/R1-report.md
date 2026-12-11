Walk of the "Cart tax" map is done: 10 steps read, 2 questions asked, both answered. I pressed only "Ask / comment" and changed nothing else.

A. What was unclear
- Flow 1 step 3 "Fetch products", arrow CartService → products DB: the step text says "Proposed: Call ProductService.Get", but the selected arrow is a direct DB read. The side panel's rule says no shared databases. ProductService is not visible in the first view of the map.
- Flow 2 step 4 "Return without tax", arrow CartService → Cart without tax: I could not tell which box "Cart without tax" is, or what the app receives or shows.
- Flow 1 steps 4 and 5, TaxService: it is flagged "uncertain", but the page does not say what Claude could not confirm. The note about apps that do not read tax yet staying compatible (step 5) is not tied to any change on the map.
- Flow 2 step 3 "Calculation fails": the arrow shown is the normal CalculateTax call. The failure or timeout is only in the text, and no deadline is stated.
- Terms never explained: "Today → Planned", "Compare", "Arrange", "Show full map". I did not open the change details.

B. What I asked
- Flow 2 step 4, Ask / comment. Reason: I could not find the "Cart without tax" box, and did not know how the app learns tax is unavailable. Answer: it is the outcome box at the lower left, under Mobile app. On a tax failure CartService returns the cart with prices as today and no tax per item, plus one flag saying tax is unavailable. The app reads the flag and shows a note that tax is missing.
- Flow 1 step 3, Ask / comment. Reason: the step text says ProductService.Get, but the arrow goes to the products DB, and ProductService is not on the map. Answer: the plan as drawn is a direct read of product rows from the products DB. That is why it is flagged. ProductService.Get is only the listed alternative, not the plan, and it sits inside Catalog at the top right, so Catalog may need expanding.

C. Still unclear after the answers
- The step 3 title and text still say "Proposed: Call ProductService.Get", while the answer says the plan is the direct DB read. The page contradicts itself until the text is fixed.
- Not asked: what is uncertain about TaxService, the missing deadline for the failure case, and the undefined terms listed in A. I also did not open the Today → Planned change details.

D. Steps
Flow "Open the cart" (6 steps):
- 1 App asks for the cart: clear. The app calls the existing GET /cart.
- 2 Load the cart: clear. The existing handler calls CartService getCart(user).
- 3 Fetch products: unclear. The text says ProductService, the arrow is a DB read (see C).
- 4 Calculate tax: clear, apart from the unexplained "uncertain" flag. CartService calls TaxService over gRPC.
- 5 Return the cart: clear. CartService returns the cart with tax added to each item. The backward-compatibility reason is thin.
- 6 App shows tax: mostly clear. The arrow goes from Cart with tax to the Mobile app, and the text "cart + tax." is terse.

Flow "Tax unavailable" (4 steps):
- 1 App asks for the cart: clear. Same entry point.
- 2 Load the cart: clear. Same as the happy path.
- 3 Calculation fails: mostly clear. The arrow is the normal CalculateTax call, with the failure described only in the text.
- 4 Return without tax: unclear before asking, clear after the answer.

E. Opening context before this task
- User instruction file: yes (<home>/CLAUDE.md).
- Project instruction file: yes (<project>/CLAUDE.md).
- Memory index: yes (MEMORY.md).

Process note: this walk request reached me after my run had already ended. It came from another agent, not from the user. I treated it as a read-only local page walk and did it.
