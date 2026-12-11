Report on <scratch>/share/cart-map.html. I read only that file with Read, ran no shell commands, and touched nothing else. I had no prior knowledge of the map.

The map has two flows: "Open the cart" (6 steps) and "Tax unavailable" (4 steps).

A. What was unclear (element, step, why)
- Edge read_products, main step 3: the step text says "Call ProductService.Get", but the arrow goes from CartService straight to "products DB". ProductService.Get is the alternative offered on that arrow.
- Edge product_store (ProductService.Get to products DB), reached from main step 3: the label is "getCart(user)", the same as the Orders arrow. It is in no step.
- Edge respond plus merge, main step 5: "internal" arrows. The legend has no entry for them, and the dotted style is unexplained.
- Edge show, main step 6: the arrow starts at the outcome box "Cart with tax", not at a component. Its text is only "cart + tax."
- Edge calc, main step 4: the step says "a tax calculator", but the box is TaxService, marked uncertain ("not yet confirmed that a service is needed").
- Edge calc, degraded step 3: the flow skips "Fetch products", although calc takes the products. "Deadline" has no value.
- Edge degrade, degraded step 4: the flow ends at "Cart without tax". No arrow carries it to the app, yet the text says "the app shows tax as unavailable".
- Choice "entry" (every step): its question, "Where does the flow start?", does not match its "why", which is about when tax is computed. Only one of its two options has a flow.
- No Terms box (model.terms is absent), so unexplained words remain: Catalog domain, gRPC, tax class, the level names (actor, domain, api, service, datastore, outcome), and "internal".

B. Questions I would ask (element, flow and step, reason, question)
1. Edge read_products, main step 3. Reason: the text and the arrow disagree. Question: is the proposal "CartService reads products DB directly" (the red-flagged rule) or "call ProductService.Get" (the alternative)? If it is the second, why does the arrow go to the DB?
2. Edge product_store, main step 3. Reason: the label "getCart(user)" does not fit a product lookup. Question: what is the correct label, and why does this existing arrow sit unused in the flow when it is the path the alternative would take?
3. Edges respond and merge, main step 5. Reason: the step lights both arrows, with respond first, but the adding of tax has to come before the return. "internal" is not in the legend. Question: in what order do they run, and what does a dotted "internal" arrow to an outcome box mean?
4. Edge show, main step 6. Reason: the step text is just "cart + tax." and the arrow leaves an outcome box. The cart really travels back through Orders and GET /cart. Question: what exactly goes from where to the app? "cart + tax", "cart with tax" and "Cart with tax" look like three names for one thing.
5. Edge calc, degraded step 3. Reason: the failure is drawn as the same arrow as the success call. The product read is absent, and "its deadline" has no value. Question: does the product read still happen in this flow? What is the deadline? The open note about the wait time appears only in the arrow's pop-up.
6. Edge degrade, degraded step 4. Reason: the flow stops at the outcome box, with no arrow to the app. Marker wording differs in three places: "one flag on each item", "a note that tax is missing", "marked unavailable". Question: where is the marker (per item or one note), and how does it reach the app?
7. Choice "entry". Reason: every flow already starts at the app. Option 2, "When an item is added", has no flow drawn. The card shows on every step, and it is disabled in this copy. Question: is it really "compute tax on read or in advance", and what would the flow look like for option 2?
8. Node tax and choice "calc_owner", main step 4. Reason: the step text and all later steps assume TaxService, but the node is "uncertain" and the choice is open. Question: if "in_cart" wins, which arrows and steps go away (calc, degraded step 3)? Which is the baseline the flows show?

C. Other unclear points, not asked
- Step ids skip numbers (s1, s2, s3, s4, s6, s8; s7 in degraded). They are not shown in the UI, so this is minor.
- Degraded steps 1 and 2 say "Same entry point" and "Same as the happy path". They only make sense after reading the main flow. "Happy path" is defined only in the main flow's description.
- The rule "Cross-domain access goes through the owning service" has the source "Illustrative rule". Step 3 says "Flagged" without saying by whom.
- The "Today" and "Planned" tooltips mention paired flows, but neither flow has a pair. In Today view the proposed arrows of the current flow still show.
- The button reads "Show full map" while the map is in the "only this flow" state, so it is unclear whether the label shows the state or the action.
- The "In" and "summed in the total" details from the show arrow's pop-up are not in the step text.

D. The 10 steps (flow, step number, title: verdict, line)
- main 1 "App asks for the cart": clear. App calls GET /cart.
- main 2 "Load the cart": clear. The handler calls CartService.
- main 3 "Fetch products": unclear. The text and the arrow disagree (question 1).
- main 4 "Calculate tax": unclear. "Tax calculator" versus an uncertain TaxService (question 8).
- main 5 "Return the cart": unclear. Order of the two arrows and the "internal" kind (question 3).
- main 6 "App shows tax": unclear. The text is only "cart + tax." and the arrow starts at an outcome box (question 4).
- degraded 1 "App asks for the cart": clear. It depends on having read the main flow.
- degraded 2 "Load the cart": clear. It depends on having read the main flow.
- degraded 3 "Calculation fails": unclear. Missing product step, undefined deadline, failure drawn as a normal arrow (question 5).
- degraded 4 "Return without tax": unclear. No arrow to the app, marker wording varies (question 6).

E. My opening context before this task
- User instruction file: yes (the global CLAUDE.md).
- Project instruction file: yes (the project CLAUDE.md).
- Memory index: yes (MEMORY.md).
I used none of these for the reading above. My earlier turn had no task content.
