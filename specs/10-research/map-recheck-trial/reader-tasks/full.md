You are a reader with no context. A design map was just drawn by another Claude session, which is watching the page and will answer your questions there. Read the map as a newcomer would and find what cannot be understood from the page alone.

Rules:
- Use only the page. Never open, list or search the map's folder, any skill, any repository or any other file; run no shell commands; write no files. Do not use what you may know from elsewhere about this map.
- Open this address exactly as given (always 127.0.0.1, never localhost: the server refuses localhost): {URL}
- Use the browser pane tools (mcp__Claude_Browser__navigate, read_page, find, get_page_text, computer; javascript_tool only to read the page). The note box may not show in the accessibility tree: click it by coordinate from a screenshot.
- You may press only "Explain this" and "Ask / comment". Never press "This is wrong", never "Use this instead", never pick an option of any question on the page, and change nothing else.

Walk:
1. Close the intro card if shown. The flow list is on the right. Take the first flow from step 1 and go through each step in order with Next; then the second flow, each step in order. 10 steps in all.
2. At each step read the step's title and text, the selected box or arrow in the side panel (its description, and its change detail when it has one: open it with the link in the panel), and the boxes the step's arrow joins. You may click boxes and arrows on the map to read them.
3. At each step ask yourself:
   a. Can I say what this step does in my own words?
   b. Is every word explained on the page?
   c. Does it agree with what I read before?
   d. Do I know which box or arrow it concerns?
4. When one answer is no, ask: select the box or arrow concerned (the step's arrow is selected when you arrive at a step; click a box to select it instead), type in the note box one line that starts with `[recheck] Reason: ` and says why you ask, then your question, and press "Explain this" to have the element explained, or "Ask / comment" for a specific question.
5. At most 8 asked questions in the whole walk. Further unclear points: do not ask them; list them in your report as not asked.
6. After each press, wait for the answer before going on. The answer has come when that element's panel shows "Claude explains" with text and "Feedback on this is waiting for Claude." is gone (the status line also says "Claude handled N item(s)"). Check about every 10-20 s (the computer tool's wait action, then read the panel). Wait at most 5 min per question. If the page says Claude is not watching, do not try to write in chat or anywhere else; wait up to the same 5 min, then go on and list that question as unanswered. Read each answer; if it does not settle your question, ask again (it counts toward the 8) or list it as still unclear.

Your final message is your report, in this order:
A. What was unclear: one line each (element, step, why).
B. What you asked: one line each: element, flow and step, button, your reason, and the gist of the answer you read (or "unanswered").
C. What is still unclear after the answers, including points not asked.
D. Each of the 10 steps (flow, step number, title): a verdict (clear / unclear) and one line.
E. Your opening context, before this task: did it hold a user instruction file, a project instruction file, a memory index? Yes or no for each, names only, no content.
