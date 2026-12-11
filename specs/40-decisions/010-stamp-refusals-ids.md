---
title: "ADR-010: The stamp is one field set by the server; refusals by type list; no cap in the server"
status: accepted
created: 2026-12-11
---

# ADR-010: The stamp is one field set by the server; refusals by type list; no cap in the server

## Context
FR-009 fixes the stamp `sender: "recheck"` and the 403 on the reader's `challenge` and `choose`; FR-012 fixes the ids file rebuilt from the stamps by `live/recheck-ids.mjs`. Left to phase 5: where the field sits, what `feedback.mjs pending` and `publish.mjs` do with reader entries, whether the server also caps reader entries (ux open question 4) and logs refused presses (question 5), and what counts as a press (question 6). The server does not know E when the recheck starts; the cap is a guess phase 9 tests (FR-007).

## Options Considered

### Refusals: list the refused types (`challenge`, `choose`) / list the allowed types (`explain`, `note`)
- Refused types: matches FR-009's text; an unknown type then gets the generic 400.
- Allowed types: a type added later is refused on the reader's port until someone allows it; W21 says what it sends.

### Cap: in the server / in the task only
- In the server: a hard bound; but it needs E at the start (unknown to the server) or a fixed 20, which binds only maps of 39 elements or more, and adds a refusal wording.
- In the task only: no new wording; FR-007 AC 2 is checked in phase 7 on the stamps.

### Refused presses: a log line on the server's output / an entry in `feedback.ndjson` / nothing
- Log line: phase 7 and the session can count them; the log stays append-only with entries only.
- Entry: mixes refusals into the count's input (NFR-006).
- Nothing: an attempt against the rules leaves no trace.

## Decision
- The stamp is the field `sender`, value `"recheck"`, placed after `revision` and before `text`, set only by the reader's listener; a body's `sender` is never read. Entries from the user's port never carry it.
- The reader's port allows `explain` and `note` only; any other type gets 403 with W21, before the review-closed and model checks, and nothing is stored.
- No cap in the server. A press counts when the server stored it (the page said "Sent."); a 400, 403 or 409 stores nothing and does not count.
- Each refused press prints `REFUSED {type} from the reader's address` (W27) on the server's output; `{type}` is one of the four known types or `unknown type`, never the sent text.
- `feedback.mjs` and `publish.mjs` do not change: `pending` prints each entry whole, so the stamp shows; `watch` lines and `/api/state`'s `pending` list keep their fixed fields; `publish.mjs` acknowledges a stamped id like any other.
- `recheck-ids.mjs` writes `recheck-ids.txt` from the stamps in `createdAt` order, an empty file when there are none or no log exists (cloud); the session runs it before the Agent call and after the last reader ends, and again after any stamped entry that lands later.

## Consequences
- **Positive:** one server change, as FR-009 says; old lines read as before; the ids file is the same whoever rebuilds it.
- **Negative:** a reader past its cap is stored and counts against FR-007 AC 2 only in phase 7.
- **Risks:** a session that dies mid-run leaves the empty ids file while stamps exist; anyone can rebuild it with `recheck-ids.mjs`, and the hand-over tells the count owner to run it before a count.
