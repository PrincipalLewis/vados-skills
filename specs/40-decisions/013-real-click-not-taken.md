---
title: "ADR-013: No real-click check; graph.html stays unchanged"
status: accepted
created: 2026-12-13
---

# ADR-013: No real-click check; `graph.html` stays unchanged

## Context
Requirements, decision "Real-click" and phase 5 question 2: the page could tell the server whether a press came from a real click, and the reader's listener could refuse one that did not. Shakedown fact 5: a `computer` click by ref and one at a point both arrive with `isTrusted` true; a script's `.click()` arrives false; a request sent straight to the server carries whatever its sender writes. The reader is general-purpose (ADR-011): it holds the page-script tool, a shell and fetch. A changed `graph.html` triggers the hand checks H1-H18 and the two live-page checks (`specs/change-detail-on-flagged-boxes.md` L39-75); TC-117 pins `graph.html` unchanged.

## Options Considered

### Option A: take it
The change, exact:
- `live/graph.html` L481-482: each handler takes the event and adds `trusted: ev.isTrusted` to the body it sends, for example `$('send-explain').onclick=ev=>{if(!sel)return;submit({type:'explain',targetType:sel.type,targetId:sel.id,text:$('note').value,trusted:ev.isTrusted});};`, and the same for `send-note`.
- `live/server.mjs`, reader listener only, after the type check: a body whose `trusted` is not `true` gets 403 `{error: "Not sent: the recheck reader's address takes only a real click."}`, nothing stored, and one stdout line `REFUSED script press from the reader's address`. The user's listener ignores `trusted` and never stores it.
- TC-117 would expect exactly that diff in place of "unchanged"; H1-H18 and the two live-page checks would run; one new wording, its length row and its pinned test.
- **Pros:** stops a press made by a page script's `.click()` on the reader's address, at run time.
- **Cons:** it cannot catch a request sent straight to the server (a page script's `fetch`, a shell's `curl`) with `trusted: true` written in; nor form input followed by a real click. It rests on the browser marking real clicks, which holds for the Browser pane (fact 5) and was not measured elsewhere. Its cost is a page change with every hand check, for the least likely script form.

### Option B: do not take it
- **Pros:** `graph.html` unchanged, no hand check, TC-117 as written; the record check (FR-003 AC 7, phase 7) already voids any run with a page-script call, `.click()` or `fetch` alike, and FR-006 AC 5 ties each stored entry to a click in the record.
- **Cons:** in the shipped skill a reader that presses by script is stamped and stored like a real press; only the folder check and section E remain there, and neither sees it.

## Decision
Option B. The check would block one form of a break that the record finds in every form, at the price of a page change and all its hand checks. TC-117 stays "`graph.html` unchanged"; H1-H18 are not triggered. Option A's change is kept above, exact, for a later item to take.

## Consequences
- **Positive:** no page change; the hand checks stay as they are; one wording fewer.
- **Negative:** the shipped skill cannot tell a script press from a click.
- **Risks:** a misled reader's script presses reach the session as reader entries; they are stamped, capped at 60 and answered as reader questions, never taken for the user's.
