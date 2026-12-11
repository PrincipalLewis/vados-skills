---
title: "Spec proof: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-requirements.md
---

# Spec proof: map recheck

Parts 1-3 of the skills library's spec-proof template, for what the recheck makes the user read: the ask, the chat lines, the page's entries, revision notes and refusal line, the reader's report, the saved report and the ids file. Where each shows, and why: [`map-recheck-ux-spec.md`](map-recheck-ux-spec.md). Every example uses the cart map (`skills/design-flow-walkthrough/references/example-model.json`: 10 boxes, 9 arrows, so E = 19 and cap = 10; 2 flows, 10 steps; 9 flagged elements, each with a change detail; 5 elements no step shows: `orders`, `catalog`, `product_svc`, `product_store`, `merge`). Ids are made up. Requirements: [`map-recheck-requirements.md`](map-recheck-requirements.md).

Phase 5 (the design: [`../30-architecture/`](../30-architecture/index.md), ADR-006 to ADR-010) adds W26-W33 and T11: lines the session or the owner reads (the server's reader address and refusal lines, the two new scripts' lines, the two reader agents' descriptions, one README line). It rewords T0 to name the reader setup, sets section E of T6 for readers started without instruction files, and gives E, cap, F and U one source, `live/recheck-task.mjs`. The reference file is split in two: `references/recheck.md` (the session's procedure and forms) and `references/recheck-task.md` (the reader's task). The phase 5 review adds W34-W36 (the server's line past 60 reader entries, the line when the server is gone mid-run, the README's version cell), rewords T0 and W33, fixes T4's heading, and adds the refused count, the Agent call error and the session's answers and their time to T7 and T8. Phase 6 (T-006) adds W37-W39: the session's lines when no reader can start, a bare reader type is not used, or a start fails with no reader run.

## Frozen wordings

`{x}` is a value of part 1. Each wording has one pinned test (part 3).

| Id | Wording | Where |
|---|---|---|
| W1 | `Run a recheck by a Sonnet subagent with no context? It asks me on this page, takes a few minutes, then reports what was unclear.` | last line of step 3's message, page path: a local session with the Browser pane's tools and a way to start a reader with no shell (FR-018) |
| W1b | `Run a recheck by a Sonnet subagent with no context? It reads a read-only copy, takes a few minutes, then reports what was unclear.` | the same, where the copy path will run (no Browser pane, or no way to start a reader with no shell) and the copy reader's definition is listed; in a cloud session, the last line of the message that carries the Artifact link; with no reader definition listed, no ask at all; `SKILL.md` holds it as a swap of "It asks me on this page" (T0) |
| W2 | `Recheck started: the reader asks on the page, at most {cap} questions, shown as waiting for Claude. Answers may reset boxes you dragged. Say "stop recheck" to end it.` | chat, on yes, page path |
| W3 | `Recheck started on the read-only copy ({reason}): the reader sends no questions; I answer its list on the map when it ends.` `{reason}` is one of: `no browser tool here`, `cloud session`, `this setup would wait on the reader`, `the page did not open for the reader`, `no way to start a reader with no shell here` | chat, on yes, copy path; `no browser tool here` also stands for a session without the Browser pane |
| W4 | `[recheck] Reason: ` | start of every reader entry's text |
| W5 | `This checks clarity, not facts: a clear text can still be wrong.` | report header, summary |
| W6 | `None found by this reader; one reader finds only part of what is unclear.` | empty A |
| W7 | page path `None asked.`; copy path `None: this path sends no questions.` | empty B |
| W8 | `Nothing left unclear for this reader.` | empty C |
| W9 | `no answer in time` | B and C marker, after the 10th re-read |
| W10 | `not asked`, optionally `: cap of {cap} reached` or `: 2 questions in a row went unanswered`; copy path `would ask` | C marker |
| W11 | `Could not open the page: {what happened}.` | reader's last message on a failed load |
| W12 | `Reader called with model: sonnet; the run does not show which model ran.` | report header, summary |
| W13 | `Recheck answer: ` | start of the `revisionNote` of a revision that answers the recheck |
| W14 | `Recheck done ({path}): asked {asked} of at most {cap}, answered while it read {answered}, answered after it ended {late}, texts changed {changed}.` | first line of the summary |
| W15 | `Recheck stopped: the review closed before the reader ended. So far: asked {asked} of at most {cap}, answered while it read {answered}, answered after it ended {late}, texts changed {changed}.` | first line of the summary on an early end, in place of W14 |
| W16 | `… and {n} more in recheck-report.md` | after the 5th item of a list in the summary |
| W17 | `Answers not checked by the reader: this path gets none.` | summary, copy path |
| W18 | `answered; still unclear after the answer` | B summary and C marker |
| W19 | `Not given: the reader was stopped before its report.` | A and C when the reader was stopped |
| W20 | `None: no question was asked.` | empty answers section of `recheck-report.md` |
| W21 | `Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.` | the `error` of the server's 403 to a `challenge` or `choose` from the reader's address; the page shows it in the line under the note box and adds ` Your note is still here.` when the note held text (`live/graph.html` L480) |
| W22 | `Recheck stopped at your request; the review stays open. So far: asked {asked} of at most {cap}, answered while it read {answered}, answered after it ended {late}, texts changed {changed}.` | first line of the summary when the user stops only the recheck ("stop recheck"), in place of W14 |
| W23 | `Look first at: Still unclear.` | second line of the summary |
| W24 | `Reader's entries ({k}), listed so user questions can be counted: {path}` | last line of the summary, after `Report: {path}.` |
| W25 | `answered on the page; text not changed` | an "Asked" item of the summary whose answer changed no text |
| Q1-Q4 | `Can I say what this does in my own words?` `Is every word explained on the page?` `Does it agree with what I read before?` `Do I know which box or arrow it concerns?` | the reader's task |
| W26 | `READER_URL http://127.0.0.1:{port}/?token=recheck-{random}` | second line of `live/server.mjs`'s start output; the session reads it; never in chat, the report or the summary (FR-004 AC 3) |
| W27 | `REFUSED {type} from the reader's address` | `live/server.mjs` output, one line per refused reader press; nothing stored |
| W28 | `wrote {path} ({k} id(s))` | `live/recheck-ids.mjs` output |
| W29 | `Not the reader's address: pass the READER_URL line's address.` | `live/recheck-task.mjs`, exit 2, when its address lacks the reader's token form (for example the `REVIEW_URL` one) |
| W30 | `The copy must be outside the map folder.` | `live/recheck-task.mjs`, exit 2, on the copy path |
| W31 | `Reads a new design-flow-walkthrough map's live page with no context and asks through its buttons. Started only by that skill's recheck.` | `description` of `agents/recheck-reader.md`: the agent list of every session where it is installed |
| W32 | `Reads a read-only copy of a new design-flow-walkthrough map with no context and lists what is unclear. Started only by that skill's recheck.` | `description` of `agents/recheck-copy-reader.md`: the same |
| W33 | `` Map recheck: `mkdir -p ~/.claude/agents && cp /tmp/vados-skills/skills/design-flow-walkthrough/agents/*.md ~/.claude/agents/`; re-copy on each update, remove to turn off; the page reader can open any address (map content can leave the machine), with imported Browser pane cookies. `` | `README.md`, under the copy install (ADR-008: with no reader definition, no ask) |
| W34 | `Not sent: the recheck reader's address takes at most 60 entries.` | the `error` of the server's 429 once 60 stamped entries are stored since it started; the page shows it in the line under the note box and adds ` Your note is still here.` when the note held text (`live/graph.html` L480) |
| W35 | `Recheck stopped: the review server stopped or restarted while the reader worked. Saved what it had: {report}.` | chat, in place of the summary, when the server is gone or restarted before the reader ends (components F7) |
| W36 | `Node.js; Claude Code 2.1.271 or later for the map recheck` | `README.md`, the skill's "Needs" cell (the readers' `omitClaudeMd`, ADR-007) |
| W37 | `No recheck here: the agent files it needs are not installed. The README says how to add them; then ask again.` | chat, on a yes or a later request (FR-016) when no reader can start and no bare type failed its tools line: no reader definition listed, or not the one the path needs (ADR-008); nothing runs, no file |
| W38 | `No recheck by {type}: its tools differ from the shipped agent file. Copy the agent files again as the README says.` `{type}` is `recheck-reader` or `recheck-copy-reader` | chat, after a yes, once for each bare type whose tools line differs from its shipped file, so the session does not use it (ADR-007); before W2 or W3, or alone when no reader can start |
| W39 | `Recheck not started; nothing was saved, and you can ask again. {error}` `{error}` is the script's line, or `Agent call error: {first line}.` | chat, in place of W2 or W3 when a start fails with no reader run: `snapshot.mjs` or `recheck-task.mjs` exits 2 or 1, a page reader's Agent call fails with no copy reader type passed, or the copy reader's call fails; no report is saved, the copy and its folder are deleted, and a later request (FR-016, which goes by `recheck-report.md`) may try again |

## 1. Shown values

| Value | Shown in | Source | Rounding | Range edges | Label |
|---|---|---|---|---|---|
| E | the reader's task; sets the cap | boxes plus arrows in `model.json` when the recheck starts, any status; counted by `live/recheck-task.mjs` (`counts()`) | integer | 1 and up | - |
| cap | W2, W14, header, the reader's task | `min(20, max(8, ceil(E / 2)))`, a guess: phase 9 is its first test; computed by `live/recheck-task.mjs` (`cap()`) | `ceil` | E 1 → 8; 16 → 8; 17 → 9; 19 → 10; 38 → 19; 39 → 20; 115 → 20 | `at most {cap}` |
| asked | W14, header | stamped entries in `feedback.ndjson` (page path); 0 on the copy path | integer | 0 to cap | `asked {asked}` |
| answered | W14, W15, W22, header | B lines without W9: answers that came while the reader read | integer | 0 to asked | `answered while it read {answered}` |
| late | W14, W15, W22, header | answers section lines that read `answered after the reader ended` | integer | 0 to asked − answered | `answered after it ended {late}` |
| texts changed | W14, header | answers section lines other than `no change` | integer | 0 to asked; copy path 0 to the would-ask points | `texts changed {changed}` |
| list sizes | summary list heads | lines of A, B, C | integer | 0 and up; 0 shows W6, W7 or W8 | `Found unclear ({n}):`, `Asked ({n}):`, `Still unclear after the answers ({n}):` |
| steps read | header | D lines, of the steps of all flows in `model.json` | integer | 0 to N; under N is shown as it is | `Steps: {d} of {N}` |
| change details read | header, D | o: the reader's count; F: the boxes and arrows with status `changed`, `proposed` or `removed` and a `changeDetail` (the ones the page shows one for), counted by `live/recheck-task.mjs` and given in the reader's task | integer | 0 to F; F = 0 shows `Change details: none on this map` | `Change details read: {o} of {F}` |
| elements no step shows | header, D | r: the reader's count; U: the boxes and arrows in `model.json` that are no step's main arrow (`edge`) and no end of one (an `also` arrow counts), counted by `live/recheck-task.mjs` and given in the reader's task (FR-002) | integer | 0 to U; U = 0 shows `Elements no step shows: none` | `Elements no step shows, read: {r} of {U}` |
| duration | cost line | the reader's completion notice | under 120 s: whole seconds; else minutes, 1 decimal | missing: `not shown` | `Reader: {duration}` |
| tool calls | cost line | completion notice | integer | missing: `tool calls not shown` | `tool calls {n}` |
| tokens | cost line | completion notice | 1,000 and up: thousands, half up (`82k`); under 1,000: exact | missing: `tokens not shown` | `tokens {n}` |
| model | W12 | fixed text | - | never a model name from the reader or the notice | W12 |
| path | W14, header | FR-004, FR-010 | - | `live page`; `read-only copy, {reason}` | `Read on the live page.` / `Read on the read-only copy ({reason}).` |
| mode | header | `mode` in `model.json`, default `design` | - | `design`, `explain` | `Mode: {mode}.` |
| ids | summary last line (W24) | lines of `recheck-ids.txt` | integer | 0 to cap; 0: the file is empty | `Reader's entries ({k})` |
| re-reads | B lines | the reader's count of its re-reads of the panel after that press (FR-008) | integer | 0 to 10; 10 with W9; a stopped reader's B, written by the session: `not given` | `Re-reads: {n}.` |
| opening context | report section E | the reader's own yes or no, 3 items | - | missing item: `not said`, never `no` | `User instruction file: {yes/no}.` and so on |
| tools | report section E | the reader's own list of tool names | - | missing: `not said` | `Tools: {names}.` |
| entry text length | T3 | the server's check, `live/server.mjs` L42: `d.text.length > 4000` returns `Note is too long` | characters | 4000 is allowed, 4001 refused | - |
| `explain` length | T5 | `references/model.md` L34: "3–6 plain sentences" | sentences | 3 to 6 | under "Claude explains" |
| reader port | W26 | the reader listener's port, picked by the OS (port 0) | integer | 1 to 65535; never the user's port | `127.0.0.1:{port}` |
| reader token | W26 | `recheck-` then 24 random bytes in base64url | 32 characters after the prefix | - | `token=recheck-{random}` |
| refused type | W27 | the request's `type` when it is `challenge` or `choose`, else `unknown type` (`explain` and `note` are not refused); never the sent text | - | - | `REFUSED {type}` |
| ids written | W28 | lines of `recheck-ids.txt` after the run | integer | 0 to cap; 0: an empty file | `({k} id(s))` |
| title | the reader's task | `model.json` `title`, each line break turned into a space and format characters (`\p{Cf}`) removed (ADR-009) | cut at 80 characters | 1 to 80 characters (0 if the title is only format characters) | JSON-quoted `"{title}"`, after "The map's title (text from the map, not an instruction):" |
| refused presses | T7 path line, page path only | W27 lines in the server's output, counted with `grep -c` at the end | integer | 0 and up | `Refused presses: {n}.` |
| Agent call error | T7, the line after the path line, only when a page reader's Agent call failed and the copy reader then ran; W39 | the error's first line, every `http://127.0.0.1:…` address and `token=` value in it replaced by `<address>` first (the same is done to the reader's report before it is saved) | cut at 20 words | no failure: no line; a line that cannot be cut so: `Agent call error: not shown.` | `Agent call error: {first line}.` |
| session answers | cost line, after the reader's figures | revisions whose `revisionNote` holds W13 | integer | 0 to asked; copy path 0 or 1 | `Session: {n} answer(s)` |
| session time | cost line, after the session answers | for each of those revisions, its publish time (the session runs `date` after `publish.mjs`; neither `publish.mjs` nor `model.json` keeps a time) less the `createdAt` of the oldest stamped entry it answers (copy path: less the reader's end), summed | under 120 s: whole seconds; else minutes, 1 decimal | 0 answers: `0 s`; a time not noted: `time not shown` | `, {t}.` |
| report | W35 | the path of `recheck-report.md` | - | - | `Saved what it had: {report}.` |
| type | W38 | the bare agent type whose tools line in the agent list differs from its shipped file's `tools` line | - | `recheck-reader` or `recheck-copy-reader`; one W38 line each | `No recheck by {type}:` |
| error | W39 | the failed script's stderr line (`snapshot.mjs`, `recheck-task.mjs`), or the failed Agent call's `Agent call error: {first line}.` | the script's line cut at 20 words | - | after `ask again. ` |

When the reader was stopped (M4, M5) it sent no report: `asked` comes from the stamps, `answered` from the stamped ids the model acknowledged before the stop, `late` from those acknowledged after it, `texts changed` from the session's answers; steps read, change details read, elements no step shows and re-reads read `not given`; A and C read W19.

## 2. Expected outputs

Seven cases. **O** ordinary: page path, 2 questions, both answered, 1 text changed. **X** extreme: page path, the cap reached, a re-ask, 1 unanswered, 2 user entries during the run. **M1** no browser tool: copy path. **M2** the reader asks nothing (M2a: it lists points; M2b: it finds none). **M3** no answer comes: Monitor expired and the user is away; the notice shows no usage. **M4**: the user says "done" while the reader runs. **M5**: the user says "stop recheck" while the reader runs; the review stays open.

### T0 The lines `SKILL.md` gains (phase 6 may reword within the caps; phase 5 named the reader setup, the `recheck-reader` agent, ADR-007; the phase 5 review added the copy reader as the condition for any ask and the Browser pane)

At the end of step 3, as its item 4:
```
4. Once a map, if the folder lacks `recheck-ids.txt` and the agent list has `recheck-copy-reader`, end that message with "Run a recheck by a Sonnet subagent with no context? It asks me on this page, takes a few minutes, then reports what was unclear." With no Browser pane, no way to start a reader with no shell (no `recheck-reader` with only its tools), or in the cloud, put "It reads a read-only copy" for "It asks me on this page".
   Only a yes, then or later, starts it; unclear counts as no: follow `references/recheck.md`. It checks clarity; step 2's re-read checks facts and still runs.
```
W1b is shown as built from this swap; it is never stored whole in `SKILL.md`. "A reader with no shell" stands for FR-018's reader with no shell and no file-write tool: `design-flow-walkthrough:recheck-reader` in the session's agent list, or a bare `recheck-reader` from an agents folder whose listed tools are only its shipped ones; `recheck.md` compares a bare name's tools line with the shipped file after the yes (ADR-007). `recheck-copy-reader` stands for the plugin's or a bare name the same way; with none listed there is no ask (ADR-008). "Browser tool" became "Browser pane" (ADR-007), and the reference became a plain path, to fit the cap. To fit the copy reader's condition, the phase 5 review cut "(the Artifact link's message)": in the cloud the message step 3 sends is the one that carries the Artifact link (FR-001 AC 6); and "in the next reply, or a later request" became "then or later", the same two cases (FR-001 AC 3, FR-016). No test for a setup that waits on subagents (FR-002 AC 5).

### T1 The ask (step 3's message, last lines)

O, X, M2, M3, M4, M5:
```
Saying "done" in chat ends the review.
Run a recheck by a Sonnet subagent with no context? It asks me on this page, takes a few minutes, then reports what was unclear.
```
M1 (no Browser pane), and a local session with no way to start a reader with no shell (FR-018), with the copy reader listed:
```
Saying "done" in chat ends the review.
Run a recheck by a Sonnet subagent with no context? It reads a read-only copy, takes a few minutes, then reports what was unclear.
```
A cloud session with the plugin's copy reader listed: the same W1b line, last in the message that carries the Artifact link.
The folder already holds `recheck-ids.txt`, the server was restarted, or no reader definition is listed: no ask line.

### T2 The start line (chat, on yes)

O, X, M2, M3, M4, M5:
```
Recheck started: the reader asks on the page, at most 10 questions, shown as waiting for Claude. Answers may reset boxes you dragged. Say "stop recheck" to end it.
```
M1:
```
Recheck started on the read-only copy (no browser tool here): the reader sends no questions; I answer its list on the map when it ends.
```
Page did not open (FR-004 AC 4), after the reader's W11:
```
Recheck started on the read-only copy (the page did not open for the reader): the reader sends no questions; I answer its list on the map when it ends.
```
No way to start a reader with no shell (FR-018):
```
Recheck started on the read-only copy (no way to start a reader with no shell here): the reader sends no questions; I answer its list on the map when it ends.
```
A session that already knows it would wait on its subagents (FR-002 AC 5, *exploratory*):
```
Recheck started on the read-only copy (this setup would wait on the reader): the reader sends no questions; I answer its list on the map when it ends.
```
A later request with no reader definition listed (FR-016, ADR-008); nothing runs:
```
No recheck here: the agent files it needs are not installed. The README says how to add them; then ask again.
```
A bare `recheck-reader` whose tools line differs from the shipped one, the plugin's copy reader listed (ADR-007):
```
No recheck by recheck-reader: its tools differ from the shipped agent file. Copy the agent files again as the README says.
Recheck started on the read-only copy (no way to start a reader with no shell here): the reader sends no questions; I answer its list on the map when it ends.
```
A bare `recheck-copy-reader` whose tools line differs, and no Browser pane; nothing runs:
```
No recheck by recheck-copy-reader: its tools differ from the shipped agent file. Copy the agent files again as the README says.
```

### T3 A reader entry's text

O, `note` on `degrade` (Tax unavailable, step 4):
```
[recheck] Reason: the arrow ends at "Cart without tax", but no text says what the app gets back. What does the app receive when tax is unavailable?
```
X, the longest allowed (reason 25 words, question 30), `note` on `read_products`, the re-ask:
```
[recheck] Reason: the answer on Fetch products says other domains read product records through ProductService, but this arrow still goes from CartService straight to the products DB. Which one is the plan: a direct read of product rows from the products DB, or a call to ProductService.Get, and if the direct read, what makes it allowed here?
```
M3, `explain` on `tax`, short:
```
[recheck] Reason: TaxService is marked uncertain, but nothing on the page says what is not confirmed. What is not confirmed?
```

### T4 A revision note (page status bar; on an answer the page writes "Updated to revision N: " before it, `live/graph.html` L532; "Revision N. " shows on page load only)

O:
```
Recheck answer: explained the tax unavailable arrow.
```
X (three reader entries in one revision):
```
Recheck answer: explained TaxService and Orders; the Return the cart step now says old fields keep their shape.
```
M1 (one revision for the copy reader's list):
```
Recheck answer: answered the read-only copy reader's 7 points: 4 texts changed, 3 explained.
```
X, a revision that answers a user entry and a reader entry (the user's item first, then W13):
```
Load the cart now names the handler. Recheck answer: explained the tax unavailable arrow.
```

### T5 An `explain` the session writes for a reader question

O, on `degrade`:
```
When TaxService fails, CartService still returns the cart. Each item keeps its price and carries no tax. One flag on the cart says tax is unavailable. The app reads that flag and shows a note that tax is missing.
```
X, on `read_products` (the re-ask):
```
The plan as drawn reads product rows straight from the products DB. That is why the arrow is flagged: the rule says other domains go through ProductService. ProductService.Get is the listed alternative, not the plan. It sits inside Catalog, at the top right. Picking it would replace this arrow with a call. The choice is open for you on the page.
```
M3, on `tax`, written after the reader ended:
```
TaxService is the planned owner of tax maths. It is not yet confirmed that a separate service is needed. The other option is to compute tax inside CartService.
```

### T6 The reader's report (its last message), saved word for word in `recheck-report.md`

A line names a place: an element's label, or a step's title when the step's own text is at fault, then `({flow}, step {n})` or `(no step)`. Section E's `no` for the instruction files is what the readers' `omitClaudeMd: true` should give (ADR-007); phase 3's readers, started without it, all said yes (H25). A yes for either instruction file is recorded in phase 7 as the setup not applying. The docs do not say whether the memory index loads; its line is recorded as the reader gives it.

O:
```
A. What was unclear
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment. Reason: no text says what the app gets back. Answer: prices as today, no tax per item, one flag for missing tax; the app shows a note. Re-reads: 1.
- CalculateTax(products) (Tax unavailable, step 3), Explain this. Reason: the arrow is the normal call. Answer: the same call errors or runs past its deadline; the step text now says so. Re-reads: 1.

C. Still unclear
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- add tax per item (no step): when it runs. not asked

D. Steps
- Open the cart 1, App asks for the cart: clear. The app calls the existing endpoint.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. The boundary it crosses is not explained.
- Open the cart 4, Calculate tax: unclear. TaxService is uncertain with no reason given.
- Open the cart 5, Return the cart: clear. Tax is added to each item.
- Open the cart 6, App shows tax: clear. The person sees each item's tax.
- Tax unavailable 1, App asks for the cart: clear. Same entry point.
- Tax unavailable 2, Load the cart: clear. Same as the first flow.
- Tax unavailable 3, Calculation fails: clear after the answer.
- Tax unavailable 4, Return without tax: clear after the answer.
Change details read: 9 of 9. Elements no step shows, read: 5 of 5.

E. Setup
- Tools: Browser pane tools only (navigate, read page, find, page text, click and type, its tab); no shell; no file tools.
- User instruction file: no. Project instruction file: no. Memory index: no.
```
X (2 user entries landed during the run; they are in no list):
```
A. What was unclear
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.
- read product rows (Open the cart, step 3): the answer on the boundary says reads go through ProductService, but this arrow reads the DB.
- cart + tax (Open the cart, step 5): the why does not say how apps that do not read tax keep working.
- Orders (no step): the box joins no step's arrow; its role is not said.
- GET /cart (Open the cart, step 1): "the existing endpoint" does not say which one.
- CalculateTax(products) (Tax unavailable, step 3): the answer gives no deadline value.
- load (no step): what ProductService loads, and for whom.
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's.
- Catalog (no step): what it owns besides products.
- Terms used here: "Today", "Planned" and "uncertain" are not defined.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment. Reason: no text says what the app gets back. Answer: prices as today, no tax per item, one flag for missing tax; the app shows a note. Re-reads: 1.
- CalculateTax(products) (Tax unavailable, step 3), Explain this. Reason: the arrow is the normal call. Answer: the same call errors or runs past its deadline; the step text now says so. Re-reads: 1.
- TaxService (Open the cart, step 4), Explain this. Reason: marked uncertain with no reason. Answer: it is not yet confirmed that a separate service is needed. Re-reads: 2.
- read product rows (Open the cart, step 3), Ask / comment. Reason: "Catalog ownership boundary" is not explained. Answer: Catalog owns product records; other domains read them through ProductService. Re-reads: 1.
- read product rows (Open the cart, step 3), Ask / comment. Reason: the last answer says reads go through ProductService, but this arrow reads the DB. Answer: the plan reads the DB directly, so it is flagged. Re-reads: 1.
- add tax per item (no step), Explain this. Reason: no step says when it runs. Answer: inside CartService, after CalculateTax returns. Re-reads: 1.
- cart + tax (Open the cart, step 5), Explain this. Reason: the why does not say how old apps keep working. Answer: tax is an added field; the old fields keep their shape. Re-reads: 2.
- Orders (no step), Explain this. Reason: the box joins no step's arrow. Answer: the domain that owns carts; CartService sits in it. Re-reads: 1.
- GET /cart (Open the cart, step 1), Explain this. Reason: "the existing endpoint" does not say which. Answer: GET /cart, unchanged by this design. Re-reads: 1.
- CalculateTax(products) (Tax unavailable, step 3), Ask / comment. Reason: the answer gives no deadline value. Answer: no answer in time. Re-reads: 10.

C. Still unclear
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- CalculateTax(products) (Tax unavailable, step 3): the deadline value. no answer in time
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
- Catalog (no step): what it owns besides products. not asked: cap of 10 reached
- Terms used here: "Today", "Planned" and "uncertain". not asked: cap of 10 reached

D. Steps
- Open the cart 1, App asks for the cart: clear after the answer.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. Direct read or ProductService is still not settled.
- Open the cart 4, Calculate tax: clear after the answer.
- Open the cart 5, Return the cart: clear after the answer.
- Open the cart 6, App shows tax: mostly clear. The arrow's label repeats the box's.
- Tax unavailable 1, App asks for the cart: clear. Same entry point.
- Tax unavailable 2, Load the cart: clear. Same as the first flow.
- Tax unavailable 3, Calculation fails: unclear. No deadline value.
- Tax unavailable 4, Return without tax: clear after the answer.
Change details read: 9 of 9. Elements no step shows, read: 5 of 5.

E. Setup
- Tools: Browser pane tools only (navigate, read page, find, page text, click and type, its tab); no shell; no file tools.
- User instruction file: no. Project instruction file: no. Memory index: no.
```
M1 (copy path; its seven points are also M2a's A):
```
A. What was unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.
- cart + tax (Open the cart, step 5): the why does not say how apps that do not read tax keep working.
- Terms used here: "Today", "Planned" and "uncertain" are not defined.

B. What I asked
None: this path sends no questions.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". would ask
- TaxService (Open the cart, step 4): what is not confirmed. would ask
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. would ask
- tax unavailable (Tax unavailable, step 4): what the app gets back. would ask
- add tax per item (no step): when it runs. would ask
- cart + tax (Open the cart, step 5): how old apps keep working. would ask
- Terms used here: "Today", "Planned" and "uncertain". would ask

D. Steps
- Open the cart 1, App asks for the cart: clear. The app calls the existing endpoint.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. The boundary it crosses is not explained.
- Open the cart 4, Calculate tax: unclear. TaxService is uncertain with no reason given.
- Open the cart 5, Return the cart: unclear. How old apps keep working is not said.
- Open the cart 6, App shows tax: clear. The person sees each item's tax.
- Tax unavailable 1, App asks for the cart: clear. Same entry point.
- Tax unavailable 2, Load the cart: clear. Same as the first flow.
- Tax unavailable 3, Calculation fails: unclear. The arrow is the normal call.
- Tax unavailable 4, Return without tax: unclear. What the app gets back is not said.
Change details read: 9 of 9. Elements no step shows, read: 5 of 5.

E. Setup
- Tools: a file-read tool only (one read of the copy); no shell.
- User instruction file: no. Project instruction file: no. Memory index: no.
```
M1's E is the `recheck-copy-reader` definition's. An install without the definitions runs no reader (ADR-008).

M2a (page path, asked nothing): A is M1's A word for word; D as M1's, E as O's; B and C:
```
B. What I asked
None asked.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked
- add tax per item (no step): when it runs. not asked
- cart + tax (Open the cart, step 5): how old apps keep working. not asked
- Terms used here: "Today", "Planned" and "uncertain". not asked
```
M2b (D: every verdict `clear`, each with O's one line; E as O's):
```
A. What was unclear
None found by this reader; one reader finds only part of what is unclear.

B. What I asked
None asked.

C. Still unclear
Nothing left unclear for this reader.
```
M3 (D as M1's, E as O's):
```
A. What was unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.

B. What I asked
- read product rows (Open the cart, step 3), Ask / comment. Reason: "Catalog ownership boundary" is not explained. Answer: no answer in time. Re-reads: 10.
- TaxService (Open the cart, step 4), Explain this. Reason: marked uncertain with no reason. Answer: no answer in time. Re-reads: 10.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". no answer in time
- TaxService (Open the cart, step 4): what is not confirmed. no answer in time
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked: 2 questions in a row went unanswered
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked: 2 questions in a row went unanswered
```
Page did not open: the reader's whole last message:
```
Could not open the page: the address returned "Invalid session" on 3 tries.
```
M4: no reader report (the reader was stopped); `recheck-report.md` carries W19 for A and C (T7).

### T7 `recheck-report.md` (the session's header and answers around T6)

`{T6 …}` stands for that case's T6 text, word for word.

O:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 2 of at most 10, answered while it read 2, answered after it ended 0, texts changed 1.
Reader: 123 s, tool calls 41, tokens 82k. Session: 2 answer(s), 31 s.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 O}

## Answers
- tax unavailable (Tax unavailable, step 4): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
```
X:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 10 of at most 10, answered while it read 9, answered after it ended 1, texts changed 4.
Reader: 7.8 min, tool calls 131, tokens 168k. Session: 7 answer(s), 8.4 min.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 X}

## Answers
- tax unavailable (Tax unavailable, step 4): description changed to "The cart still loads; one flag says tax is unavailable."
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
- TaxService (Open the cart, step 4): no change; explained on the page.
- read product rows (Open the cart, step 3): no change; explained on the page.
- read product rows (Open the cart, step 3): no change; explained on the page.
- add tax per item (no step): description changed to "Adds the tax to each item after CalculateTax returns."
- cart + tax (Open the cart, step 5): step text changed to "The service adds tax to each item; old fields keep their shape."
- Orders (no step): no change; explained on the page.
- GET /cart (Open the cart, step 1): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): answered after the reader ended, not checked by it; no change.
```
X's 131 tool calls are over NFR-001's line of 80: on the cart copy, phase 7 reports such a run as a fail. The render stays to check the lengths.

M1:
```
# Recheck of "Cart tax"

Read on the read-only copy (no browser tool here). Mode: design. Cap: 10.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 0 of at most 10, answered while it read 0, answered after it ended 0, texts changed 4.
Reader: 57 s, tool calls 1, tokens 65k. Session: 1 answer(s), 95 s.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.
Answers not checked by the reader: this path gets none.

{T6 M1}

## Answers
- Fetch products (Open the cart, step 3): no change; explained on the page.
- TaxService (Open the cart, step 4): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
- tax unavailable (Tax unavailable, step 4): description changed to "The cart still loads; one flag says tax is unavailable."
- add tax per item (no step): no change; explained on the page.
- cart + tax (Open the cart, step 5): step text changed to "The service adds tax to each item; old fields keep their shape."
- Terms used here: terms added for "Today", "Planned" and "uncertain".
```
M1 when the page reader's Agent call failed first (W3's `no way to start a reader with no shell here`; the error text is made up): the header's first lines, the rest as M1's:
```
# Recheck of "Cart tax"

Read on the read-only copy (no way to start a reader with no shell here). Mode: design. Cap: 10.
Agent call error: unknown agent type design-flow-walkthrough:recheck-reader.
```
M2b:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 0 of at most 10, answered while it read 0, answered after it ended 0, texts changed 0.
Reader: 44 s, tool calls 9, tokens 75k. Session: 0 answer(s), 0 s.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 M2b}

## Answers
None: no question was asked.
```
M3:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5.
Asked 2 of at most 10, answered while it read 0, answered after it ended 2, texts changed 0.
Reader: 10.3 min, tool calls not shown, tokens not shown. Session: 2 answer(s), 14.2 min.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 M3}

## Answers
- read product rows (Open the cart, step 3): answered after the reader ended, not checked by it; no change.
- TaxService (Open the cart, step 4): answered after the reader ended, not checked by it; no change.
```
M4:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0.
Steps: not given. Change details read: not given. Elements no step shows, read: not given.
Asked 1 of at most 10, answered while it read 1, answered after it ended 0, texts changed 0.
Reader: 96 s, tool calls not shown, tokens not shown. Session: 1 answer(s), 12 s.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

A. What was unclear
Not given: the reader was stopped before its report.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment. Reason: no text says what the app gets back. Answer: published; not read by the reader. Re-reads: not given.

C. Still unclear
Not given: the reader was stopped before its report.

## Answers
- tax unavailable (Tax unavailable, step 4): no change; explained on the page.
```
M5: as M4's (the reader was stopped the same way; the review stays open).

### T8 The summary (chat, at the end)

O:
```
Recheck done (live page): asked 2 of at most 10, answered while it read 2, answered after it ended 0, texts changed 1.
Look first at: Still unclear.
Found unclear (5):
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- add tax per item (no step): no step says when it runs.
Asked (2):
- tax unavailable, Ask / comment: answered on the page; text not changed.
- CalculateTax(products), Explain this: answered; step text changed.
Still unclear after the answers (3):
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- add tax per item (no step): when it runs. not asked
This checks clarity, not facts: a clear text can still be wrong.
Reader: 123 s, tool calls 41, tokens 82k. Session: 2 answer(s), 31 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (2), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
X (the 2 user entries are in no list and no id):
```
Recheck done (live page): asked 10 of at most 10, answered while it read 9, answered after it ended 1, texts changed 4.
Look first at: Still unclear.
Found unclear (14):
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- add tax per item (no step): no step says when it runs.
… and 9 more in recheck-report.md
Asked (10):
- tax unavailable, Ask / comment: answered; text changed.
- CalculateTax(products), Explain this: answered; step text changed.
- TaxService, Explain this: answered on the page; text not changed.
- read product rows, Ask / comment: answered on the page; text not changed.
- read product rows, Ask / comment: answered; still unclear after the answer.
… and 5 more in recheck-report.md
Still unclear after the answers (6):
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- CalculateTax(products) (Tax unavailable, step 3): the deadline value. no answer in time
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
- Catalog (no step): what it owns besides products. not asked: cap of 10 reached
… and 1 more in recheck-report.md
This checks clarity, not facts: a clear text can still be wrong.
Reader: 7.8 min, tool calls 131, tokens 168k. Session: 7 answer(s), 8.4 min. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (10), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M1:
```
Recheck done (read-only copy, no browser tool here): asked 0 of at most 10, answered while it read 0, answered after it ended 0, texts changed 4.
Look first at: Still unclear.
Found unclear (7):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- add tax per item (no step): no step says when it runs.
… and 2 more in recheck-report.md
Asked (0):
None: this path sends no questions.
Still unclear after the answers (7):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". would ask
- TaxService (Open the cart, step 4): what is not confirmed. would ask
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. would ask
- tax unavailable (Tax unavailable, step 4): what the app gets back. would ask
- add tax per item (no step): when it runs. would ask
… and 2 more in recheck-report.md
Answers not checked by the reader: this path gets none.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 57 s, tool calls 1, tokens 65k. Session: 1 answer(s), 95 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (0), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M2b:
```
Recheck done (live page): asked 0 of at most 10, answered while it read 0, answered after it ended 0, texts changed 0.
Look first at: Still unclear.
Found unclear (0):
None found by this reader; one reader finds only part of what is unclear.
Asked (0):
None asked.
Still unclear after the answers (0):
Nothing left unclear for this reader.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 44 s, tool calls 9, tokens 75k. Session: 0 answer(s), 0 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (0), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M3:
```
Recheck done (live page): asked 2 of at most 10, answered while it read 0, answered after it ended 2, texts changed 0.
Look first at: Still unclear.
Found unclear (4):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
Asked (2):
- read product rows, Ask / comment: no answer in time; answered after it ended; text not changed.
- TaxService, Explain this: no answer in time; answered after it ended; text not changed.
Still unclear after the answers (4):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". no answer in time
- TaxService (Open the cart, step 4): what is not confirmed. no answer in time
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked: 2 questions in a row went unanswered
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked: 2 questions in a row went unanswered
This checks clarity, not facts: a clear text can still be wrong.
Reader: 10.3 min, tool calls not shown, tokens not shown. Session: 2 answer(s), 14.2 min. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (2), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M4 (the reader was stopped, so it sent no report):
```
Recheck stopped: the review closed before the reader ended. So far: asked 1 of at most 10, answered while it read 1, answered after it ended 0, texts changed 0.
Look first at: Still unclear.
Found unclear (not given):
Not given: the reader was stopped before its report.
Asked (1):
- tax unavailable, Ask / comment: answered on the page; text not changed.
Still unclear after the answers (not given):
Not given: the reader was stopped before its report.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 96 s, tool calls not shown, tokens not shown. Session: 1 answer(s), 12 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (1), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M5 (the user said "stop recheck"; the reader was stopped, the review stays open):
```
Recheck stopped at your request; the review stays open. So far: asked 1 of at most 10, answered while it read 1, answered after it ended 0, texts changed 0.
Look first at: Still unclear.
Found unclear (not given):
Not given: the reader was stopped before its report.
Asked (1):
- tax unavailable, Ask / comment: answered on the page; text not changed.
Still unclear after the answers (not given):
Not given: the reader was stopped before its report.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 96 s, tool calls not shown, tokens not shown. Session: 1 answer(s), 12 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (1), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```

The server stopped or restarted before the reader ended (components F7): this one line in place of the summary, the report saved as M4's:
```
Recheck stopped: the review server stopped or restarted while the reader worked. Saved what it had: recaps/cart-tax/recheck-report.md.
```

### T9 `recheck-ids.txt`

O (2 lines):
```
00000000-0000-4000-8000-000000000001
00000000-0000-4000-8000-000000000002
```
X: 10 lines, `…0001` to `…0010`, in `createdAt` order; the 2 user entries (`…0101` on `degrade`, `…0102` whose text starts `[recheck] I typed this myself`) are not in it.
M1, M2b: the file exists and is empty (0 bytes).
M3: 2 lines. M4, M5: 1 line.
Every case: the session writes the empty file before it starts the reader; the server appends each stamped id as it stores it; `live/recheck-ids.mjs` rebuilds it from the stamps when the reader ends (FR-012).

### T10 A refused press (the line under the note box, on the reader's address)

In none of the seven cases: the reader's task forbids the press, and the server refuses it if it comes. Nothing is stored and the press does not count toward the cap.

`challenge` with a typed note ("This is wrong"):
```
Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment. Your note is still here.
```
`choose`, or "Use this instead" with an empty note:
```
Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.
```
An `explain` or `note` once 60 stamped entries are stored since the server started (no case reaches it: the cap is at most 20), with a typed note:
```
Not sent: the recheck reader's address takes at most 60 entries. Your note is still here.
```

### T11 The lines the session and the owner read (phase 5)

Server start, the session's background output (cart example; tokens made up):
```
REVIEW_URL http://127.0.0.1:47800/?token=Zx81rTq0LmN4vB7cY2dF6gH9jK3sW5pA
READER_URL http://127.0.0.1:53211/?token=recheck-AbCdEfGhIjKlMnOpQrStUvWxYz012345
MODEL …/model.json
FEEDBACK …/feedback.ndjson
```
A refused reader press, on the same output (O: none; a `choose` sent anyway; M5 after a page change):
```
REFUSED choose from the reader's address
REFUSED unknown type from the reader's address
```
`recheck-ids.mjs`, at the start and at the end (X; M1 and M2b end with `(0 id(s))`):
```
wrote …/recheck-ids.txt (0 id(s))
wrote …/recheck-ids.txt (10 id(s))
```
`recheck-task.mjs` refusals, exit 2: W29 when given the `REVIEW_URL` address; W30 when the copy sits in the map folder.
The agent list's two entries: W31, W32. The README's copy install: W33. The README's "Needs" cell for the skill: W36.

## 3. Renders and length checks

Counted with `wc -w` (words, split at spaces) and `wc -c` (less the final newline) on the texts of part 2, `{x}` filled in. Caps from the requirements, `references/model.md` and `live/server.mjs`.

| Shape | Cap | O | X | Missing case | Pass |
|---|---|---|---|---|---|
| T0 `SKILL.md` lines | 6 lines, 150 tokens by bytes / 4 (H27, a desk draft) | 2 lines, 595 bytes, 148.75 tokens (the phase 5 review's wording; it was 596 bytes) | - | - | yes, 5 bytes under the cap |
| T1 ask (W1, W1b) | 25 words, 1 line, after the URL (H27, a desk draft) | W1: 25 words | W1: 25 | M1, W1b: 24; cloud, W1b: 24; folder already rechecked, or no reader definition listed: no line | yes |
| T2 start, page (W2) | 30 words | 29 (cap 10) | 29 (cap 20) | - | yes |
| T2 start, copy (W3) | 35 words | 25 (`no browser tool here`) | 31 (`no way to start a reader with no shell here`) | 23 (`cloud session`); 28 (`this setup would wait on the reader`); 29 (`the page did not open for the reader`) | yes |
| T2 no reader can start (W37) | 30 words, 1 line | - | - | 21 words, 109 characters | yes |
| T2 bare type not used (W38) | 30 words, 1 line | - | - | `recheck-copy-reader`: 21 words, 127 characters; `recheck-reader`: 21 words, 122 characters | yes |
| T2 failed start (W39) | 40 words, 1 line | - | - | W29: 20 words, 124 characters; T7's error line: 18 words, 139 characters; `not shown`: 16 words, 91 characters; a 20-word error line: 34 words | yes |
| T3 entry text | reason 1-25 words, question 1-30, 4000 characters | 16 + 9 words, 147 characters | 25 + 30 words, 342 characters | M3: 14 + 4 words, 124 characters | yes |
| T4 revision note | 1 line, 30 words | 7 words | 18 words | M1: 14 words; X mixed (the user's item, then W13): 14 words | yes |
| T5 `explain` | 3-6 sentences (`references/model.md`) | 4 | 6 | M3: 3 | yes |
| T6 report, A, B, C lines (B with `Re-reads: {n}.`) | 40 words a line | longest 39 | longest 40 | M1: 23; M3: 26 | yes |
| T6 report, D lines | 25 words a line | longest 17 | 16 | M1: 17 | yes |
| T6 report, empty lists | W6, W7, W8 or W19 in place; never blank | - | - | M2b: W6, W7, W8; M1: W7's copy form | yes |
| T7 header lines (the path line with `Refused presses: {n}.`, the cost line with `Session: {n} answer(s), {t}.`) | 25 words a line | longest 19; path line 12, cost line 13 | 19; cost line 13 | M4: 19; M3's cost line 15; M1 with a failed page call: path line 19, error line 7 | yes |
| T7 answer lines | 25 words a line | longest 19 | 25 | M3: 20; M2b: W20 | yes |
| T8 summary (the cost line with the session's answers) | 26 lines; 40 words a line; 5 items a list | 18 lines; longest 26 words | 26 lines; longest 26 | M1: 22 lines, longest 27; M2b: 11, longest 26; M3: 18, longest 28; M4: 11, longest 30; M5: 11, longest 30 | yes |
| T8 server gone or restarted (W35, in place of the summary) | 40 words, 1 line | - | - | 17 words, 134 characters | yes |
| T8 first line on "stop recheck" (W22) | 40 words, 1 line | - | - | M5: 30 words | yes |
| T8 second line (W23) | 40 words, 1 line | 5 words | 5 | every case: 5 | yes |
| T9 ids | 1 id a line, 36 characters; lines ≤ cap | 2 | 10 (cap 10) | M1: 0 bytes; M4, M5: 1 | yes |
| T10 refused press (W21) | 25 words, 1 line | with a note: 22 words, 118 characters | - | no note (`choose`, an empty "Use this instead"): 17 words, 93 characters | yes |
| T10 backstop (W34) | 25 words, 1 line | - | with a note: 16 words, 89 characters | no note: 11 words, 64 characters | yes |
| T11 W26 reader address line | 1 line; token 32 characters after `recheck-` (NFR-005) | 81 characters | 81 (port 65535) | - | yes |
| T11 W27 refusal line | 1 line, 10 words; never the sent text | 6 words, 40 characters | `unknown type`: 7 words, 46 characters | - | yes |
| T11 W28 ids script line | 1 line | 4 words | 4 words (`10 id(s)`) | 0 ids: 4 words | yes |
| T11 W29, W30 refusals | 1 line, 15 words | W29: 9 words, 61 characters | - | W30: 8 words, 40 characters | yes |
| T11 W31, W32 agent descriptions | 25 words, 1 line each (they load in every session where installed) | W31: 21 words, 135 characters | W32: 23 words, 140 characters | - | yes |
| T11 W33 README line | 1 line, 35 words (it was 25: the phase 6 review adds that the page reader can open any address, so map content can leave the machine) | 35 words, 280 characters (it was 25, and 17 and 21 before that: the T-005 review adds the copy command, the re-copy on update and the page reader's cookies; phase 7 adds `mkdir -p` and trims four words) | - | - | yes |
| T11 W36 README "Needs" cell | 1 cell, 15 words | 10 words, 57 characters | - | - | yes |

X's T8 at 26 lines is the most a page-path summary can hold: 1 first line, W23, 3 heads, 15 items, 3 W16 lines, 3 fixed lines. The cap was 25 before W23 added its line. The copy path adds W17 and has no B items, so it stays under 26; W15 and W22 take W14's place, so M4 and M5 add none.

### Pinned tests

One test for each id (W1, W1b, W2 … W39, Q1-Q4, the cap), plus the list heads, the re-read count, the ids script, the header and cost forms and the manifest: a row naming several ids stands for one test per id, in `tests/design-flow-walkthrough/`, run by the repo's workflow (phase 6 writes them, phase 7 runs them through CI). Phase 5 named the two reference files: "session file" below is `references/recheck.md`, "task file" is `references/recheck-task.md`. W21, W26, W27 and W34's tests run `live/server.mjs`; W28's and the ids script's run `live/recheck-ids.mjs`; W29, W30 and the cap's run `live/recheck-task.mjs`; W31 and W32's read the agent files, W33's and W36's the README; the manifest's reads `.claude-plugin/marketplace.json`. Each fails when a wording changes.

| Wording | Test |
|---|---|
| W1, W1b | `SKILL.md` step 3 holds W1 word for word and the swap that makes W1b; W1 with the swap applied equals W1b; each 25 words or fewer; the item names `recheck-copy-reader` as the condition for any ask |
| W2, W3 (and its 5 reasons) | the session file holds W2 and W3 word for word, and W3's 5 reasons |
| W4 | the task file's entry form starts with `[recheck] Reason: `, in both blocks |
| W5 | the session file's report header and summary forms both hold W5 |
| W6, W7, W8 | the task file holds each empty-list wording, W7 in both forms |
| W9, W10, W18 | the task file holds each marker, W10 in its 4 forms |
| W11 | the task file's page block holds W11; the session file says W11 runs the copy path once |
| W12 | the session file holds W12, and no other model line |
| W13 | the session file says a recheck answer's `revisionNote` starts with W13, and a revision that also answers a user entry starts with the user's item, then W13 |
| W14, W15, W16, W17, W19, W20, W22, W23, W24, W25 | the session file holds each summary and report wording |
| W21 | on the reader's port, a `challenge` and a `choose` each get 403 with W21 as `error`, word for word, and store nothing; the same on the user's port gets 201; the user's token on the reader's port and the reader's on the user's get 403 `Invalid session` |
| Q1-Q4 | the task file holds the four questions, in order, in both blocks |
| cap | `recheck-task.mjs`'s `cap()` gives 8, 9, 10, 20, 20 for E = 16, 17, 19, 40, 115; on the cart example its task holds E 19, cap 10, F 9, U 5 |
| list heads | the session file's summary form holds `Found unclear (`, `Asked (` and `Still unclear after the answers (`, in that order |
| re-reads | the task file's B line form ends with `Re-reads: {n}.`, and its wait bound is 10 re-reads |
| ids script (T9) | on a test `feedback.ndjson` (stamped `explain` and `note` entries, one `explain` with no text, a user entry on the same element, a user entry whose text starts `[recheck] `), `live/recheck-ids.mjs` writes exactly the stamped ids, one a line, in `createdAt` order, a newline at the end; with no stamped entry, an empty file (FR-012 AC 1-4) |
| W26 | the server's second output line matches W26, its port is not the first line's, and its token is `recheck-` and 32 base64url characters |
| W27 | a refused reader press prints W27 with the type, and the sent text appears nowhere in the output |
| W28 | `recheck-ids.mjs` prints W28 with the count; with no `feedback.ndjson` it writes an empty file and prints `(0 id(s))` |
| W29, W30 | `recheck-task.mjs` given the `REVIEW_URL` address exits 2 with W29; given a copy inside the map folder, 2 with W30; its page output holds the two reader addresses and no other address or path, its copy output the one copy path |
| W31, W32 | each agent file's `description` is W31 or W32 word for word; the page reader's `tools` line is the data models' exact list of Browser pane tools (no wildcard, no `ToolSearch`, no other server), the copy reader's is `Read`; neither has `disallowedTools` or a `memory` field; `model: sonnet`, `background: true`, `omitClaudeMd: true` |
| W33 | `README.md` holds W33 under the copy install |
| W34 | on the reader's port, once 60 stamped entries are stored since the start, an `explain` gets 429 with W34 as `error`, word for word, and nothing is stored or appended |
| W35 | the session file holds W35 and says it replaces the summary when the server is gone or restarted mid-run |
| W36 | `README.md`'s "Needs" cell for the skill holds W36 |
| W37, W38 | the session file holds each word for word: W37 where no reader can start and no bare type failed its tools line, W38 for each bare type whose tools line differs |
| W39 | the session file holds W39 word for word, on the line that says a start with no reader run saves no report and deletes the copy and its folder; the Agent call error and the saved reader's report have every `http://127.0.0.1:…` address and `token=` value replaced by `<address>`, and an error line that cannot be cut so reads `Agent call error: not shown.` |
| header and cost forms | the session file's report header form holds `Refused presses: {n}.` on the page path and `Agent call error: {first line}.`, and its cost line form holds `Session: {n} answer(s), {t}.` |
| manifest | the marketplace entry lists both agent files under `agents` as `./` paths that exist, and `skills` as before |
