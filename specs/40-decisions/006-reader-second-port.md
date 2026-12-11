---
title: "ADR-006: The reader's address is a second port with its own token"
status: accepted, provisional
created: 2026-12-11
---

# ADR-006: The reader's address is a second port with its own token

## Context
FR-009 needs the server to stamp the reader's entries and refuse its `challenge` and `choose`, with no page change, and leaves "a second token on the same port, or a second port" to phase 5. The ux local check found that tabs of one address share the page's stored view (`dfw-only-flow`, `dfw-view`, the intro's "Got it"; `live/graph.html` L151, L153, L161, L508-513), so a reader on the user's origin can change what the user's tab shows next. Reader rule 2 ("leave the view as found") holds by task text only. The ux spec's open question 2: a stopped reader's tab has the user's origin, so the session cannot find it to close it. H31 tested a second token on one port, by HTTP only.

## Options Considered

### Option A: a second token on the same port (the H31 patch)
- **Pros:** 11 changed lines, tested by HTTP in phase 3; one listener.
- **Cons:** same origin, so shared stored view; a tab listing that shows origins (the Browser pane's) cannot tell the reader's tab from the user's; the user's token keeps working on the address the reader uses.

### Option B: a second listener on a port the OS picks, with its own token
- **Pros:** a separate origin: the browser keeps the reader's stored view apart from the user's, so rule 2 is no longer needed; the reader's tab is found by its port; each listener takes only its own token; `graph.html` still unchanged (it reads its token from its address and calls its own origin, L147, L477, L533).
- **Cons:** about 10 more lines than A; not tested in phase 3; a second socket on 127.0.0.1.

### Option C: a separate reader server process
- **Pros:** full separation.
- **Cons:** two processes to start and stop, two outputs for the session to read; the stamp still needs the shared log.

## Decision
Option B. `server.mjs` keeps the user's listener on the given port and opens a second one on port 0, both on `127.0.0.1` with the same host and origin checks. The second token is `recheck-` followed by 24 random bytes in base64url, so the address names itself and `recheck-task.mjs` can refuse the user's address by mistake. The server prints `READER_URL` as the second line of its output, after `REVIEW_URL`. Entries posted on the reader's port get `sender: "recheck"`; any type other than `explain` and `note` gets 403 with W21 (ADR-010). Changed after the phase 5 review: the listener is picked by the socket a request came in on, not by its `Host` header, which only has to be `127.0.0.1:` and a port; when the recheck ends, the reader's listener stops accepting (ADR-010). Provisional: the stamp and refusals were tested on one port only (H31); CI tests both listeners, and phase 7 loads the page at the reader's address in a browser (FR-009 AC 3).

## Consequences
- **Positive:** the user's stored view and tab cannot be changed by the reader; the session closes a left reader tab by its port; the reader cannot post with the user's token or the user with the reader's. The port is new on every start, so the reader always gets the first-visit page: the default view and the intro strip, a row under the header that covers no control (`graph.html` L111, L508-513), as a newcomer sees it.
- **Negative:** the server holds two sockets; one more output line; each recheck leaves a few small view keys under a new origin in the browser the reader used.
- **Risks:** a reader that navigates the user's front tab to its address turns that tab into a reader tab (rule 1 in the task; W21 tells the user whose address it is). The page reader uses the desktop Browser pane only (ADR-007), whose tab list is taken to show each tab's address without its token, so its tab is found by port; provisional, TC-101 (e) decides, and if the list shows the user's token the page reader does not ship. The positive line's "the user's tab cannot be changed by the reader" and "the reader cannot post with the user's token" hold at the reader's own address only: the user's tab is open in the same pane, and the reader's tab tools (`tabs_context`, `computer`, `form_input`) take a tab id, so a misled reader can press "This is wrong", "Use this instead" or a choice there; only task rule 1 forbids it. Such entries carry no `sender`, so the session cannot tell them from the user's (accepted; TC-101 step 6 records a try).
