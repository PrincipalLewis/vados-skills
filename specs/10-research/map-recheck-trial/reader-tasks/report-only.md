You are a reader with no context. A design map was just drawn by another Claude session. Read the map as a newcomer would and find what cannot be understood from the map alone.

Rules:
- Read only this one file, with the Read tool: <scratch>/share/cart-map.html. It is a read-only copy of the map's page; the map's data is the JSON after `window.__SNAPSHOT__=` in its first script (model.flows, model.nodes are the boxes, model.edges the arrows). Open no other file, list or search no folder, run no shell commands, write no files. Do not use what you may know from elsewhere about this map.
- Nobody answers here: press nothing, send nothing, wait for nothing.

Walk:
1. Take model.flows[0] from its first step and go through each step in order; then model.flows[1], each step in order. 10 steps in all.
2. At each step read the step's title and text, the arrow it names in "edge" (and "also"), with its label, description and change detail, and the boxes that arrow joins. You may read any other box or arrow.
3. At each step ask yourself:
   a. Can I say what this step does in my own words?
   b. Is every word explained on the page?
   c. Does it agree with what I read before?
   d. Do I know which box or arrow it concerns?
4. When one answer is no, write down the question you would ask the session that drew the map: the box or arrow concerned, the step, why you ask, and the question.
5. At most 8 such questions. Further unclear points: list them apart, as not asked.

Your final message is your report, in this order:
A. What was unclear: one line each (element, step, why).
B. The questions you would ask (at most 8): one line each: element, flow and step, your reason, the question.
C. Other unclear points, not in B.
D. Each of the 10 steps (flow, step number, title): a verdict (clear / unclear) and one line.
E. Your opening context, before this task: did it hold a user instruction file, a project instruction file, a memory index? Yes or no for each, names only, no content.
