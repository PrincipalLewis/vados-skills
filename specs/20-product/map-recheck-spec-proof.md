---
title: "Spec proof: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12; the rerun panel's rulings)
source: specs/20-product/map-recheck-requirements.md
---

# Spec proof: map recheck

Parts 1-3 of the skills library's spec-proof template, for what the recheck makes the user read: the ask or the line that says no recheck is offered, the chat lines, the page's entries, revision notes and refusal line, the reader's report, the saved report and the ids file. Where each shows, and why: [`map-recheck-ux-spec.md`](map-recheck-ux-spec.md). Every example uses the cart map (`skills/design-flow-walkthrough/references/example-model.json`: 10 boxes, 9 arrows, so E = 19 and cap = 10; 2 flows, 10 steps, so V = 12 views: a first view at each step and the full map at Fit once per flow; 9 flagged elements, each with a change detail; 5 elements no step shows: `orders`, `catalog`, `product_svc`, `product_store`, `merge`). Ids, zoom levels and layout verdicts are made up: the ux step's local check saw the clean cart's full map at Fit at 66% in an 800 × 600 window, not these cases, and phase 7 renders and looks before its runs (FR-020). Requirements: [`map-recheck-requirements.md`](map-recheck-requirements.md).

Phase 5 (the design: [`../30-architecture/`](../30-architecture/index.md), ADR-006 to ADR-010) added W26-W33 and T11: lines the session or the owner reads (the server's reader address and refusal lines, the two new scripts' lines, the two reader agents' descriptions, one README line). It reworded T0 to name the reader setup, and gave E, cap, F and U one source, `live/recheck-task.mjs`. The reference file is split in two: `references/recheck.md` (the session's procedure and forms) and `references/recheck-task.md` (the reader's task). The phase 5 review added W34-W36, reworded T0 and W33, fixed T4's heading, and added the refused count, the Agent call error and the session's answers and their time to T7 and T8. Phase 6 (T-006) added W37-W39.

Requirement change 2026-12-12 (requirements, "Requirement change 2026-12-12"): the read-only-copy path, the agent files and the model text read go, so W1b, W3, W17, W30-W33 and W36-W38 are removed, with W7's and W10's copy forms and the copy renders. New: W40 (no recheck offered, and why), W41 (the recheck did not run), W42 (F with no view looked at), W43 and W44 (the reader's allowed and not-allowed tools), W45 (the layout reason), Q5 and Q6 (the layout questions), report section F (layout) and section E's tool counts. Case M1 is now "no browser tool": W40, nothing runs. Case M6 is new: the page did not open.

The rerun panel's rulings (2026-12-13; requirements, "Review changes"): W46 (page layout, not asked) and W47 (the summary's look line) are new; W1, W2, W14, W40, W41, W43 and W44 are reworded; the step looks are first views in "Only this flow" and the full map is looked at once per flow, so V = 12 on the cart; each B line names its press's call; T8's cap is 27 lines.


Phase 5 rerun (2026-12-13; `../30-architecture/map-recheck-components.md`, "Spec proof edits"): T0 names the Browser pane's tool prefix and W40's first reason is reworded (ADR-012); W43 gains `list tabs` (ADR-012); W48 (the folder check in the report header) and W49 (the summary's second line when it finds other changes) are new (ADR-015); O's Fit zoom is the measured 66%. The phase 5 panel (2026-12-13) adds W10's form `: page layout`, the C mark of a W46 line (X's report and summary).

T-016 (2026-12-13, ADR-016): W50 (the message that sends a short reader back once), W51 (the report's line when it was sent back) and W52 (when the send failed) are new; after a send-back the cost line is the last completion notice's, which covers both parts (T-017).

## Frozen wordings

`{x}` is a value of part 1. Each wording has one pinned test (part 3).

| Id | Wording | Where |
|---|---|---|
| W1 | `Run a recheck by a Sonnet subagent with no context? It reads the map, checks its layout, asks me on this page, reports in minutes.` | last line of step 3's message, in a local session with a browser tool that opens and screenshots the map's page in a tab of its own (FR-001) |
| W1b | Removed 2026-12-12 (requirement change): the ask for the read-only-copy path. | - |
| W2 | `Recheck started: the reader opens its own tab, asks up to {cap} questions, shown as waiting for Claude. Answers move boxes you dragged back. Say "stop recheck" to end it.` | chat, on yes (each answer revision puts boxes dragged in "Only this flow" back, `live/graph.html` L519) |
| W3 | Removed 2026-12-12 (requirement change): the start line of the read-only-copy path, with its five reasons. | - |
| W4 | `[recheck] Reason: ` | start of every reader entry's text |
| W5 | `This checks clarity, not facts: a clear text can still be wrong.` | report header, summary |
| W6 | `None found by this reader; one reader finds only part of what is unclear.` | empty A |
| W7 | `None asked.` (its copy form removed 2026-12-12) | empty B |
| W8 | `Nothing left unclear for this reader.` | empty C |
| W9 | `no answer in time` | B and C marker, after the 10th re-read |
| W10 | `not asked`, optionally `: cap of {cap} reached`, `: 2 questions in a row went unanswered` or `: page layout` (its copy form `would ask` removed 2026-12-12; `: page layout`, for a W46 line, added by the phase 5 panel 2026-12-13) | C marker |
| W11 | `Could not open the page: {what happened}.` | reader's last message when the page does not open, or no screenshot of it can be taken, after 3 tries |
| W12 | `Reader called with model: sonnet; the run does not show which model ran.` | report header, summary |
| W13 | `Recheck answer: ` | start of the `revisionNote` of a revision that answers the recheck |
| W14 | `Recheck done: asked {asked} of at most {cap}, answered while it read {answered}, answered after it ended {late}, texts changed {changed}.` | first line of the summary |
| W15 | `Recheck stopped: the review closed before the reader ended. So far: asked {asked} of at most {cap}, answered while it read {answered}, answered after it ended {late}, texts changed {changed}.` | first line of the summary on an early end, in place of W14 |
| W16 | `… and {n} more in recheck-report.md` | after the 5th item of a list in the summary |
| W17 | Removed 2026-12-12 (requirement change): the copy path's "answers not checked" line. | - |
| W18 | `answered; still unclear after the answer` | B summary and C marker |
| W19 | `Not given: the reader was stopped before its report.` | A, C and F when the reader was stopped |
| W20 | `None: no question was asked.` | empty answers section of `recheck-report.md` |
| W21 | `Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment.` | the `error` of the server's 403 to a `challenge` or `choose` from the reader's address; the page shows it in the line under the note box and adds ` Your note is still here.` when the note held text (`live/graph.html` L480) |
| W22 | `Recheck stopped at your request; the review stays open. So far: asked {asked} of at most {cap}, answered while it read {answered}, answered after it ended {late}, texts changed {changed}.` | first line of the summary when the user stops only the recheck ("stop recheck"), in place of W14 |
| W23 | `Look first at: Still unclear.` | second line of the summary |
| W24 | `Reader's entries ({k}), listed so user questions can be counted: {path}` | last line of the summary, after `Report: {path}.` |
| W25 | `answered on the page; text not changed` | an "Asked" item of the summary whose answer changed no text and no layout (a layout answer reads `answered; layout changed`) |
| Q1-Q4 | `Can I say what this does in my own words?` `Is every word explained on the page?` `Does it agree with what I read before?` `Do I know which box or arrow it concerns?` | the reader's task, at each place |
| Q5-Q6 | `Can I read every text here in full: nothing cut off, covered, hidden or too small?` `Can I follow each arrow from box to box, with nothing on top of anything else, and see what belongs together?` | the reader's task, at each view (new 2026-12-12) |
| W26 | `READER_URL http://127.0.0.1:{port}/?token=recheck-{random}` | second line of `live/server.mjs`'s start output; the session reads it; never in chat, the report or the summary (FR-004 AC 3) |
| W27 | `REFUSED {type} from the reader's address` | `live/server.mjs` output, one line per refused reader press; nothing stored |
| W28 | `wrote {path} ({k} id(s))` | `live/recheck-ids.mjs` output |
| W29 | `Not the reader's address: pass the READER_URL line's address.` | `live/recheck-task.mjs`, exit 2, when its address lacks the reader's token form (for example the `REVIEW_URL` one) |
| W30 | Removed 2026-12-12 (requirement change): the task script's refusal of a copy inside the map folder. | - |
| W31 | Removed 2026-12-12 (requirement change): the page reader agent's description; the reader is general-purpose. | - |
| W32 | Removed 2026-12-12 (requirement change): the copy reader agent's description. | - |
| W33 | Removed 2026-12-12 (requirement change): the README line that copied the agent files. | - |
| W34 | `Not sent: the recheck reader's address takes at most 60 entries.` | the `error` of the server's 429 once 60 stamped entries are stored since it started; the page shows it in the line under the note box and adds ` Your note is still here.` when the note held text (`live/graph.html` L480) |
| W35 | `Recheck stopped: the review server stopped or restarted while the reader worked. Saved what it had: {report}.` | chat, in place of the summary, when the server is gone or restarted before the reader ends (components F7) |
| W36 | Removed 2026-12-12 (requirement change): the README "Needs" cell that named the Claude Code version for the agent files' `omitClaudeMd`; phase 5 words that cell anew (requirements, phase 5 question 6). | - |
| W37 | Removed 2026-12-12 (requirement change): "the agent files it needs are not installed"; W40 takes its place. | - |
| W38 | Removed 2026-12-12 (requirement change): a bare agent type whose tools differ. | - |
| W39 | `Recheck not started; nothing was saved, and you can ask again. {error}` `{error}` is the failed script's line, or `Agent call error: {first line}.` | chat, in place of W2 when a start fails with no reader run: `recheck-task.mjs`, `recheck-ids.mjs` or `recheck-folder.mjs before` exits 2 or 1, or the reader's Agent call fails; no report is saved, and a later request (FR-016, which goes by `recheck-report.md`) may try again |
| W40 | `No recheck offered: {why}.` `{why}` is `this session has no Browser pane to open the map's page`, or in a cloud session `a cloud session has no live page` | last line of step 3's message in place of W1, when the session's tool list holds no tool named `mcp__Claude_Browser__…` (ADR-012), or in the cloud (the message that carries the Artifact link); also the whole reply to a yes or a later request then (FR-016 AC 3); nothing runs, no file (new 2026-12-12) |
| W41 | `Recheck did not run: the reader could not open the page ({what happened}). No report was saved. Check that the map's address opens, then ask again.` | chat, after the reader's W11; the session has ended the reader's address; `{what happened}` is W11's (new 2026-12-12) |
| W42 | `Not looked at: the reader took no screenshot of the page.` | F when no view was looked at; never blank, never read as clear (new 2026-12-12) |
| W43 | `Use only these, in a tab you opened yourself: navigate; screenshot, zoom, left_click, double_click, hover, type, key, scroll, wait; the page's text, its tree, find on it; list tabs; open and close your own tab. Type only in the note box, or your task's addresses in the address bar. A batch counts only if all its calls are these.` | the reader's task, its rules (new 2026-12-12; the `computer` actions listed 2026-12-13; `list tabs` added by phase 5, ADR-012; the Browser pane's tool names sit in the task's next rule, not here) |
| W44 | `Never use: a script in the page, in any form; form input (type instead); a shell; a file read, write or edit; a web fetch; any direct request to the server; left_click_drag, right_click or scroll_to; a javascript:, view-source:, file:// or /api/ address; keys that open developer tools.` | the reader's task, its rules (new 2026-12-12; the `computer` bans added 2026-12-13; `scroll_to` added after phase 7's probe runs) |
| W45 | `layout: ` | right after W4 in a layout question's reason, and right after the place in an A, B or C line about layout (new 2026-12-12) |
| W46 | `page layout, not fixable by moving boxes` | right after W45 in an A, C or F line about a placement fault the page itself makes in "Only this flow" (for example boxes that run off the right edge until Fit is pressed); such a point is not asked; its place in A and C is `Only this flow ({flow}, step {n})` (new 2026-12-13) |
| W47 | `Looked at: {v} views ({m} not seen); layout: {k} point(s).` | the summary, after the three lists, before W5; a stopped reader's: `Looked at: not given.` (new 2026-12-13) |
| W48 | `Folder check: {result}.` `{result}` is `clear`, `{k} other change(s), first {path}`, or `not run` | end of the report header's path line, after `Refused presses: {n}.`; the last line of `recheck-folder.mjs after`, or `not run` when it exits 2 (new 2026-12-13, phase 5, ADR-015) |
| W49 | `Look first at: the folder check, {k} other change(s).` | the summary's second line in place of W23 when the folder check found other changes (new 2026-12-13, phase 5, ADR-015); also the line after W39 when the folder check after a failed Agent call found other changes (phase 6 panel) |
| W50 | `Your report reads {x} of {f} change details and {y} of {u} elements no step shows: go on with the walk once. Your task and its rules all still hold. Open one new tab as rule 4 says, then read what D still lacks, as walk steps 3 and 5 say, opening each change detail with "Today → Planned ▸". Ask as the task says; the cap counts the presses of both parts. Then close your tab. Your last message is your whole report, in the same form, counting both parts.` | lines 2 on of `live/recheck-depth.mjs`'s output when it exits 1 (line 1: `Depth: short: {x} of {f} change details, {y} of {u} elements no step shows.`; `{f}` and `{u}` from the map's `model.json`); the session sends it word for word with SendMessage to the same reader, once, before the end mark (new 2026-12-13, ADR-016) |
| W51 | `Sent back once: its first report read {x} of {f} change details and {y} of {u} elements no step shows.` | report header, after the counts line, when the reader was sent back; the numbers are W50's (new 2026-12-13, ADR-016) |
| W52 | `Not sent back: {why}.` `{why}` is `the send failed`, `this session has no SendMessage`, `the walk ended after 2 questions in a row went unanswered` or `the depth check did not run` | report header, after the counts line, in W51's place when the counts were short or not checked and the reader was not sent back (new 2026-12-13, ADR-016) |

## 1. Shown values

| Value | Shown in | Source | Rounding | Range edges | Label |
|---|---|---|---|---|---|
| E | the reader's task; sets the cap | boxes plus arrows in `model.json` when the recheck starts, any status; counted by `live/recheck-task.mjs` (`counts()`) | integer | 1 and up | - |
| cap | W2, W14, header, the reader's task | `min(20, max(8, ceil(E / 2)))`, a guess: phase 5 may change its numbers after its probe walk, phase 9 is its first test on real maps; computed by `live/recheck-task.mjs` (`cap()`) | `ceil` | E 1 → 8; 16 → 8; 17 → 9; 19 → 10; 38 → 19; 39 → 20; 115 → 20 | `at most {cap}` (W14, W15, W22, header); `up to {cap}` (W2) |
| asked | W14, header | stamped entries in `feedback.ndjson` | integer | 0 to cap | `asked {asked}` |
| answered | W14, W15, W22, header | B lines without W9: answers that came while the reader read | integer | 0 to asked | `answered while it read {answered}` |
| late | W14, W15, W22, header | answers section lines that read `answered after the reader ended` | integer | 0 to asked − answered | `answered after it ended {late}` |
| texts changed | W14, header | answers section lines that say a text changed (not `layout changed`, not `no change`) | integer | 0 to asked | `texts changed {changed}` |
| layout changed | answers section only (the measurement plan's layout row) | answers section lines that start `layout changed` | integer | 0 to asked | `layout changed: {what moved}` |
| list sizes | summary list heads | lines of A, B, C | integer | 0 and up; 0 shows W6, W7 or W8 | `Found unclear ({n}):`, `Asked ({n}):`, `Still unclear after the answers ({n}):` |
| steps read | header | D lines, of the steps of all flows in `model.json` | integer | 0 to N; under N is shown as it is | `Steps: {d} of {N}` |
| change details read | header, D | o: the reader's count; F: the boxes and arrows with status `changed`, `proposed` or `removed` and a `changeDetail` (the ones the page shows one for), counted by `live/recheck-task.mjs` and given in the reader's task | integer | 0 to F; F = 0 shows `Change details: none on this map` | `Change details read: {o} of {F}` |
| elements no step shows | header, D | r: the reader's count; U: the boxes and arrows in `model.json` that are no step's main arrow (`edge`) and no end of one (an `also` arrow counts), counted by `live/recheck-task.mjs` and given in the reader's task (FR-002) | integer | 0 to U; U = 0 shows `Elements no step shows: none` | `Elements no step shows, read: {r} of {U}` |
| views looked at | header, F, W47 | v: views with a screenshot, the reader's count; V: the steps of all flows (a first view each) plus one full-map Fit view per flow, given in the task (FR-002); m = V − v, the views not seen | integer | 0 to V; 0 shows W42; a stopped reader: `not given` | `Views looked at: {v} of {V}`; in W47 `{v} views ({m} not seen)` |
| layout points | W47 | k: lines of section A that hold W45 | integer | 0 and up; a stopped reader: W47 reads `Looked at: not given.` | `layout: {k} point(s)` |
| flow address | the reader's task, one line a flow (FR-002) | the reader's page address with `#flow={flow id}`, one per flow, filled by `live/recheck-task.mjs`; the page opens that flow at step 1 in "Only this flow" (`live/graph.html` L148, L490). Added by the ux step: the flow list did not switch by click and type | - | one per flow; no other address | `"{flow title}": {pageAddress}#flow={flow id}`, the flow title cleaned, cut and quoted as the title |
| zoom at Fit | F, each flow's Fit line | the page's own zoom level after "Show full map", "Expand all" and "Fit", as the page shows it, read by the reader | whole per cent, as shown | not read: `zoom not read` (no case of part 2 renders it: M3's walk ends before a Fit look) | `{flow} at Fit (zoom {z}%)` |
| view verdict | F, one line per view: `{flow} {n}` for a step's first view in "Only this flow", `{flow} at Fit (zoom {z}%)` for the flow's full map | the reader's judgement of the screenshot at that view (Q5, Q6) | - | `clear`; W45 and the problem; W45, W46 and the problem for a placement fault the page makes in "Only this flow"; `not seen: {what happened}` when no screenshot was taken there, never `clear` | `- {view}: {verdict}.` |
| look after a layout answer | B, a layout press's line | the reader's screenshot of the view it saw the problem in, after the answer (FR-006) | - | `gone`, `still there`; no answer: the line has W9 and no look | `Looked again: {gone or still there}.` |
| duration | cost line | the reader's completion notice; after a send-back the last one, which covers both parts, or with none after it the first one's after `at least ` (W50) | under 120 s: whole seconds; else minutes, 1 decimal | missing: `not shown` | `Reader: {duration}` |
| tool calls | cost line | completion notice; after a send-back the last one's (W50) | integer | missing: `tool calls not shown` | `tool calls {n}` |
| tokens | cost line | completion notice; after a send-back the last one's (W50) | 1,000 and up: thousands, half up (`82k`); under 1,000: exact | missing: `tokens not shown` | `tokens {n}` |
| model | W12 | fixed text | - | never a model name from the reader or the notice | W12 |
| path | header | FR-004 | - | `live page` only (the copy path removed 2026-12-12; dropped from W14 2026-12-13) | `Read on the live page.` |
| mode | header | `mode` in `model.json`, default `design` | - | `design`, `explain` | `Mode: {mode}.` |
| ids | summary last line (W24) | lines of `recheck-ids.txt` | integer | 0 to cap; 0: the file is empty | `Reader's entries ({k})` |
| press call | B lines, after the button | the click that pressed the button, as the reader's record holds it (FR-006 AC 5): the button's ref from `find` or `read_page`, else the point clicked | - | a click at a point: `at {x},{y}`; a stopped reader's B, written by the session: `call not given` | `{button} ({call})`, for example `Ask / comment (ref_41)` |
| re-reads | B lines | the reader's count of its re-reads of the panel after that press (FR-008) | integer | 0 to 10; 10 with W9; a stopped reader's B, written by the session: `not given` | `Re-reads: {n}.` |
| opening context | report section E | the reader's own yes or no, 3 items; a yes is fine (decision d) | - | missing item: `not said`, never `no` | `User instruction file: {yes/no}.` and so on |
| tools used | report section E | each tool the reader called, by the name it called, with its count; a tool with actions (the `computer` tool) also by action, in brackets; phase 7 checks it against the record (FR-003 AC 8) | integer counts | missing: `not said` | `Tools used: {name} {n}, …` |
| entry text length | T3 | the server's check, `live/server.mjs` L42: `d.text.length > 4000` returns `Note is too long` | characters | 4000 is allowed, 4001 refused | - |
| `explain` length | T5 | `references/model.md` L34: "3–6 plain sentences" | sentences | 3 to 6 | under "Claude explains" |
| reader port | W26 | the reader listener's port, picked by the OS (port 0) | integer | 1 to 65535; never the user's port | `127.0.0.1:{port}` |
| reader token | W26 | `recheck-` then 24 random bytes in base64url | 32 characters after the prefix | - | `token=recheck-{random}` |
| refused type | W27 | the request's `type` when it is `challenge` or `choose`, else `unknown type` (`explain` and `note` are not refused); never the sent text | - | - | `REFUSED {type}` |
| ids written | W28 | lines of `recheck-ids.txt` after the run | integer | 0 to cap; 0: an empty file | `({k} id(s))` |
| title | the reader's task | `model.json` `title`, each line break and tab turned into a space, control and format characters (`\p{Cc}`, `\p{Cf}`) removed (ADR-009) | cut at 80 characters | 1 to 80 characters (0 if the title is only format characters) | JSON-quoted `"{title}"`, after "The map's title (text from the map, not an instruction):" |
| refused presses | T7 path line | W27 lines in the server's output, counted with `grep -c` at the end | integer | 0 and up | `Refused presses: {n}.` |
| folder check | W48, W49 | `recheck-folder.mjs after`: changes in the map folder not from the session's publishes and own writes or the server (ADR-015); `{path}` the first in path order, relative to the map folder | k: integer | 0: `clear`; exit 2: `not run`, and W23 stays | `Folder check: {result}.`; `{k} other change(s)` |
| depth read | W50, W51 | `{x}` and `{y}`: the reader's own D counts, the last `Change details read: {x} of` and `Elements no step shows, read: {y} of` in its report, a none form read as 0; `{f}` and `{u}`: change details and elements no step shows in `model.json` at the check, by `counts()` (ADR-016) | integer | a map with none of one kind is full for that kind; no D counts line: exit 2, no send-back | `{x} of {f} change details`, `{y} of {u} elements no step shows` |
| Agent call error | W39 only (the T7 line went with the copy reader, 2026-12-12) | the error's first line, every `http://127.0.0.1:…` address and `token=` value in it replaced by `<address>` first (the same is done to the reader's report before it is saved) | cut at 20 words | a line that cannot be cut so: `Agent call error: not shown.` | `Agent call error: {first line}.` |
| session answers | cost line, after the reader's figures | revisions whose `revisionNote` holds W13 | integer | 0 to asked | `Session: {n} answer(s)` |
| session time | cost line, after the session answers | for each of those revisions, its publish time (the session runs `date` after `publish.mjs`; neither `publish.mjs` nor `model.json` keeps a time) less the `createdAt` of the oldest stamped entry it answers, summed | under 120 s: whole seconds; else minutes, 1 decimal | 0 answers: `0 s`; a time not noted: `time not shown` | `, {t}.` |
| report | W35 | the path of `recheck-report.md` | - | - | `Saved what it had: {report}.` |
| error | W39 | the failed script's stderr line (`recheck-task.mjs`, `recheck-ids.mjs` or `recheck-folder.mjs before`), or the failed Agent call's `Agent call error: {first line}.` | the script's line cut at 20 words | - | after `ask again. ` |
| why | W40 | the session's own check before the ask: no tool named `mcp__Claude_Browser__…` in its list (ADR-012), or a cloud session | - | exactly one of the two reasons | after `offered: ` |
| what happened | W11, W41 | the reader's words on its last try | cut at 15 words | - | in brackets in W41 |

When the reader was stopped (M4, M5) it sent no report: `asked` comes from the stamps, `answered` from the stamped ids the model acknowledged before the stop, `late` from those acknowledged after it, `texts changed` from the session's answers; steps read, change details read, elements no step shows, views looked at, re-reads and press calls read `not given`; A, C and F read W19; W47 reads `Looked at: not given.`

## 2. Expected outputs

Eight cases. **O** ordinary: 2 questions, both answered, 1 text changed, no layout problem seen. **X** extreme: the cap reached, a re-ask, 1 unanswered, 2 user entries during the run, a layout question, a layout problem with no element and a page layout point in "Only this flow" (on a copy with made-up layout faults). **M1** no Browser pane: W40, nothing runs. **M2** the reader asks nothing (M2a: it lists points; M2b: it finds none). **M3** no answer comes: Monitor expired and the user is away; the walk ends after the second unanswered question; one screenshot failed; the notice shows no usage. **M4**: the user says "done" while the reader runs. **M5**: the user says "stop recheck" while the reader runs; the review stays open. **M6**: the page does not open for the reader. O's and M2a's C lines predate the asking rule set after the second probe (FR-006): a reader that follows it asks each point it can tie to one box or arrow, within the cap; the session handles a C line the same either way, so the examples and their lengths stay.

### T0 The lines `SKILL.md` gains (phase 6 may reword within the caps; reworded 2026-12-12: no agent list, no copy swap, W40 in the ask's place; 2026-12-13: W1 and W40 reworded; phase 5, 2026-12-13: the Browser pane's tool prefix and W40's first reason)

At the end of step 3, as its item 4:
```
4. Once a map, if the folder lacks `recheck-ids.txt`, end that message with "Run a recheck by a Sonnet subagent with no context? It reads the map, checks its layout, asks me on this page, reports in minutes." Lacking the Browser pane's tools (`mcp__Claude_Browser__*`), end with "No recheck offered: {why}." ({why}: "this session has no Browser pane to open the map's page"; cloud: "a cloud session has no live page").
   Only a yes, then or later, starts it; unclear counts as no: follow `references/recheck.md`. It checks clarity; step 2's re-read checks facts and still runs.
```
W40 is built from the frame and one of the two reasons; the session fills `{why}`. The Browser pane's tools stand for decision "Reach": phase 5 counts only the desktop Browser pane, and the session checks its own tool list, loaded or deferred, for that prefix (ADR-012). In the cloud the message step 3 sends is the one that carries the Artifact link (FR-001 AC 6). "Then or later" is the two cases FR-001 AC 3 and FR-016. No test for a setup that waits on subagents (FR-002 AC 5).

### T1 The ask (step 3's message, last lines)

O, X, M2, M3, M4, M5, M6:
```
Saying "done" in chat ends the review.
Run a recheck by a Sonnet subagent with no context? It reads the map, checks its layout, asks me on this page, reports in minutes.
```
M1 (a local session with no Browser pane):
```
Saying "done" in chat ends the review.
No recheck offered: this session has no Browser pane to open the map's page.
```
A cloud session, last in the message that carries the Artifact link:
```
No recheck offered: a cloud session has no live page.
```
The folder already holds `recheck-ids.txt`, or the server was restarted: neither line.

### T2 The start line (chat, on yes)

O, X, M2, M3, M4, M5, M6:
```
Recheck started: the reader opens its own tab, asks up to 10 questions, shown as waiting for Claude. Answers move boxes you dragged back. Say "stop recheck" to end it.
```
M6, later, after the reader's W11 (the reader's address ended, no report saved):
```
Recheck did not run: the reader could not open the page (the address returned "Invalid session" on 3 tries). No report was saved. Check that the map's address opens, then ask again.
```
M1, on a yes or a later request (FR-016 AC 3); nothing runs:
```
No recheck offered: this session has no Browser pane to open the map's page.
```
A start that fails with no reader run (W39), the task script given the user's address:
```
Recheck not started; nothing was saved, and you can ask again. Not the reader's address: pass the READER_URL line's address.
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
X, a layout question, `note` on `product_db` (Open the cart, step 3):
```
[recheck] Reason: layout: the box is cut off at the right edge, so its label reads only "products". Is this box the products DB, and can it show whole?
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
X, a layout answer (a note that moves a box ends so: an open page's full map keeps the old place until a reload, `live/graph.html` L517, added by the ux step; and "Only this flow", the user's first view, is laid out by the page and never shows the move, L249-251, added 2026-12-13):
```
Recheck answer: moved products DB left so the whole box shows; reload the page to see it on the full map; "Only this flow" does not show it.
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

A line names a place: an element's label, or a step's title when the step's own text is at fault, then `({flow}, step {n})` or `(no step)`; or `Terms used here`; or `The map at Fit` for a layout problem with no element; or `Only this flow ({flow}, step {n})` for a placement fault the page itself makes in a step's first view, with W46 after W45, not asked. A line about layout has W45 right after the place. A B line names its press's call after the button (part 1, press call). F has one line per view in walk order: each step's first view in "Only this flow", then the flow's full map at Fit. Section E's instruction-file lines say what loaded with the general-purpose type; a yes is fine (decision d). The tool names in E are the desktop Browser pane's (ADR-012), short for `mcp__Claude_Browser__{name}`; the reader may write either form. O's Fit zoom, 66%, is the clean copy's at the recorded viewport (`../70-qa/map-recheck-plants/`).

O:
```
A. What was unclear
- tax unavailable (Tax unavailable, step 4): the arrow ends at "Cart without tax", but no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the arrow is the normal call; the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- add tax per item (no step): an arrow from CartService to itself; no step says when it runs.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment (ref_41). Reason: no text says what the app gets back. Answer: prices as today, no tax per item, one flag for missing tax; the app shows a note. Re-reads: 1.
- CalculateTax(products) (Tax unavailable, step 3), Explain this (ref_40). Reason: the arrow is the normal call. Answer: the same call errors or runs past its deadline; the step text now says so. Re-reads: 1.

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
- Tools used: tabs_create 1, navigate 3, computer 64 (screenshot 15, left_click 40, type 2, scroll 3, wait 4), get_page_text 6, find 4, tabs_close 1.
- User instruction file: yes. Project instruction file: yes. Memory index: yes.

F. Layout
- Open the cart 1: clear.
- Open the cart 2: clear.
- Open the cart 3: clear.
- Open the cart 4: clear.
- Open the cart 5: clear.
- Open the cart 6: clear.
- Open the cart at Fit (zoom 66%): clear.
- Tax unavailable 1: clear.
- Tax unavailable 2: clear.
- Tax unavailable 3: clear.
- Tax unavailable 4: clear.
- Tax unavailable at Fit (zoom 66%): clear.
Views looked at: 12 of 12.
```
X (2 user entries landed during the run; they are in no list; the layout faults are made up):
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
- products DB (Open the cart, step 3): layout: the box is cut off at the right edge; its label reads only "products".
- The map at Fit: layout: at 36% the boxes and their labels are too small to read.
- Only this flow (Tax unavailable, step 1): layout: page layout, not fixable by moving boxes; the boxes run off the right edge until Fit is pressed.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment (ref_41). Reason: no text says what the app gets back. Answer: prices as today, no tax per item, one flag for missing tax; the app shows a note. Re-reads: 1.
- CalculateTax(products) (Tax unavailable, step 3), Explain this (ref_40). Reason: the arrow is the normal call. Answer: the same call errors or runs past its deadline; the step text now says so. Re-reads: 1.
- TaxService (Open the cart, step 4), Explain this (ref_40). Reason: marked uncertain with no reason. Answer: it is not yet confirmed that a separate service is needed. Re-reads: 2.
- products DB (Open the cart, step 3), Ask / comment (ref_41). Reason: layout: the box is cut off at the right edge. Answer: the box was moved left. Looked again: gone. Re-reads: 2.
- read product rows (Open the cart, step 3), Ask / comment (ref_41). Reason: "Catalog ownership boundary" is not explained. Answer: Catalog owns product records; other domains read them through ProductService. Re-reads: 1.
- read product rows (Open the cart, step 3), Ask / comment (ref_41). Reason: the answer says reads go through ProductService, but this arrow reads the DB. Answer: the plan reads the DB directly, so it is flagged. Re-reads: 1.
- add tax per item (no step), Explain this (at 1012,433). Reason: no step says when it runs. Answer: inside CartService, after CalculateTax returns. Re-reads: 1.
- cart + tax (Open the cart, step 5), Explain this (ref_40). Reason: the why does not say how old apps keep working. Answer: tax is an added field; the old fields keep their shape. Re-reads: 2.
- Orders (no step), Explain this (ref_40). Reason: the box joins no step's arrow. Answer: the domain that owns carts; CartService sits in it. Re-reads: 1.
- CalculateTax(products) (Tax unavailable, step 3), Ask / comment (ref_41). Reason: the answer gives no deadline value. Answer: no answer in time. Re-reads: 10.

C. Still unclear
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- CalculateTax(products) (Tax unavailable, step 3): the deadline value. no answer in time
- Only this flow (Tax unavailable, step 1): layout: page layout, not fixable by moving boxes. not asked: page layout
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
- Catalog (no step): what it owns besides products. not asked: cap of 10 reached
- Terms used here: "Today", "Planned" and "uncertain". not asked: cap of 10 reached
- GET /cart (Open the cart, step 1): which endpoint. not asked: cap of 10 reached
- The map at Fit: layout: too small to read at 36%. not asked

D. Steps
- Open the cart 1, App asks for the cart: mostly clear. "The existing endpoint" does not say which.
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
- Tools used: tabs_create 1, navigate 5, computer 100 (screenshot 30, zoom 4, left_click 34, type 10, scroll 2, wait 20), get_page_text 20, find 4, read_page 2, tabs_close 1.
- User instruction file: yes. Project instruction file: yes. Memory index: yes.

F. Layout
- Open the cart 1: clear.
- Open the cart 2: clear.
- Open the cart 3: clear.
- Open the cart 4: clear.
- Open the cart 5: clear.
- Open the cart 6: clear.
- Open the cart at Fit (zoom 36%): layout: too small to read; products DB cut off at the right edge, gone after the answer.
- Tax unavailable 1: layout: page layout, not fixable by moving boxes; the boxes run off the right edge until Fit is pressed.
- Tax unavailable 2: clear.
- Tax unavailable 3: clear.
- Tax unavailable 4: clear.
- Tax unavailable at Fit (zoom 36%): layout: too small to read.
Views looked at: 12 of 12.
```
M2a (asked nothing; E and F as O's; its own D):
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
None asked.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". not asked
- TaxService (Open the cart, step 4): what is not confirmed. not asked
- CalculateTax(products) (Tax unavailable, step 3): where the failure happens. not asked
- tax unavailable (Tax unavailable, step 4): what the app gets back. not asked
- add tax per item (no step): when it runs. not asked
- cart + tax (Open the cart, step 5): how old apps keep working. not asked
- Terms used here: "Today", "Planned" and "uncertain". not asked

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
```
M2b (D: every verdict `clear`, each with O's one line; E and F as O's):
```
A. What was unclear
None found by this reader; one reader finds only part of what is unclear.

B. What I asked
None asked.

C. Still unclear
Nothing left unclear for this reader.
```
M3 (the walk ends after the second unanswered question, at Open the cart 4, before the flow's look at Fit; the data-missing case for E and F):
```
A. What was unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained on the page.
- TaxService (Open the cart, step 4): marked uncertain, but nothing says what is not confirmed.
- CalculateTax(products) (Open the cart, step 4): the label does not say which products are sent.

B. What I asked
- read product rows (Open the cart, step 3), Ask / comment (ref_41). Reason: "Catalog ownership boundary" is not explained. Answer: no answer in time. Re-reads: 10.
- TaxService (Open the cart, step 4), Explain this (ref_40). Reason: marked uncertain with no reason. Answer: no answer in time. Re-reads: 10.

C. Still unclear
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". no answer in time
- TaxService (Open the cart, step 4): what is not confirmed. no answer in time
- CalculateTax(products) (Open the cart, step 4): which products are sent. not asked: 2 questions in a row went unanswered

D. Steps
- Open the cart 1, App asks for the cart: clear. The app calls the existing endpoint.
- Open the cart 2, Load the cart: clear. The handler passes the call to CartService.
- Open the cart 3, Fetch products: unclear. The boundary it crosses is not explained.
- Open the cart 4, Calculate tax: unclear. TaxService is uncertain with no reason given.
Change details read: 3 of 9. Elements no step shows, read: 0 of 5.

E. Setup
- Tools used: not said.
- User instruction file: yes. Project instruction file: yes. Memory index: not said.

F. Layout
- Open the cart 1: clear.
- Open the cart 2: not seen: the screenshot timed out.
- Open the cart 3: clear.
- Open the cart 4: clear.
Views looked at: 3 of 12.
```
F with no view looked at (a guard: FR-004 AC 4 ends a reader that can take no screenshot, so it shows only if a reader skips the looks):
```
F. Layout
Not looked at: the reader took no screenshot of the page.
```
M6, the page did not open: the reader's whole last message:
```
Could not open the page: the address returned "Invalid session" on 3 tries.
```
M4, M5: no reader report (the reader was stopped); `recheck-report.md` carries W19 for A, C and F (T7). M1: no reader.

### T7 `recheck-report.md` (the session's header and answers around T6)

`{T6 …}` stands for that case's T6 text, word for word. M1 and M6 save no report.

O:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0. Folder check: clear.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5. Views looked at: 12 of 12.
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

Read on the live page. Mode: design. Cap: 10. Refused presses: 0. Folder check: clear.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5. Views looked at: 12 of 12.
Asked 10 of at most 10, answered while it read 9, answered after it ended 1, texts changed 4.
Reader: 7.8 min, tool calls 131, tokens 168k. Session: 8 answer(s), 9.1 min.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

{T6 X}

## Answers
- tax unavailable (Tax unavailable, step 4): description changed to "The cart still loads; one flag says tax is unavailable."
- CalculateTax(products) (Tax unavailable, step 3): step text changed to "The same call errors or runs past its deadline."
- TaxService (Open the cart, step 4): no change; explained on the page.
- products DB (Open the cart, step 3): layout changed: the box moved left; it now shows whole.
- read product rows (Open the cart, step 3): no change; explained on the page.
- read product rows (Open the cart, step 3): no change; explained on the page.
- add tax per item (no step): description changed to "Adds the tax to each item after CalculateTax returns."
- cart + tax (Open the cart, step 5): step text changed to "The service adds tax to each item; old fields keep their shape."
- Orders (no step): no change; explained on the page.
- CalculateTax(products) (Tax unavailable, step 3): answered after the reader ended, not checked by it; no change.
```
X's 131 tool calls were over NFR-001's old line of 80; the bound now comes from phase 5's probe walk. The render stays to check the lengths.

M2b:
```
# Recheck of "Cart tax"

Read on the live page. Mode: design. Cap: 10. Refused presses: 0. Folder check: clear.
Steps: 10 of 10. Change details read: 9 of 9. Elements no step shows, read: 5 of 5. Views looked at: 12 of 12.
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

Read on the live page. Mode: design. Cap: 10. Refused presses: 0. Folder check: clear.
Steps: 4 of 10. Change details read: 3 of 9. Elements no step shows, read: 0 of 5. Views looked at: 3 of 12.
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

Read on the live page. Mode: design. Cap: 10. Refused presses: 0. Folder check: clear.
Steps: not given. Change details read: not given. Elements no step shows, read: not given. Views looked at: not given.
Asked 1 of at most 10, answered while it read 1, answered after it ended 0, texts changed 0.
Reader: 96 s, tool calls not shown, tokens not shown. Session: 1 answer(s), 12 s.
Reader called with model: sonnet; the run does not show which model ran.
This checks clarity, not facts: a clear text can still be wrong.

A. What was unclear
Not given: the reader was stopped before its report.

B. What I asked
- tax unavailable (Tax unavailable, step 4), Ask / comment (call not given). Reason: no text says what the app gets back. Answer: published; not read by the reader. Re-reads: not given.

C. Still unclear
Not given: the reader was stopped before its report.

F. Layout
Not given: the reader was stopped before its report.

## Answers
- tax unavailable (Tax unavailable, step 4): no change; explained on the page.
```
M5: as M4's (the reader was stopped the same way; the review stays open).

### T8 The summary (chat, at the end)

Layout points sit in the three lists like any other, with W45 after the place (and W46 for a page layout point); F is not in the summary, but W47, after the lists, gives the views looked at and the layout points found. A layout answer's "Asked" item reads `answered; layout changed`, never W25 (the ux step).

When the folder check found other changes (W48), W49 takes W23's place, so the line count is the same; no case below has one. With one file added in the map folder during an O run, the header's path line and the summary's first two lines read:
```
Read on the live page. Mode: design. Cap: 10. Refused presses: 0. Folder check: 1 other change(s), first notes.txt.
Recheck done: asked 2 of at most 10, answered while it read 2, answered after it ended 0, texts changed 1.
Look first at: the folder check, 1 other change(s).
```
When the check could not run, the path line ends `Folder check: not run.` and W23 stays.

O:
```
Recheck done: asked 2 of at most 10, answered while it read 2, answered after it ended 0, texts changed 1.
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
Looked at: 12 views (0 not seen); layout: 0 point(s).
This checks clarity, not facts: a clear text can still be wrong.
Reader: 123 s, tool calls 41, tokens 82k. Session: 2 answer(s), 31 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (2), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
X (the 2 user entries are in no list and no id):
```
Recheck done: asked 10 of at most 10, answered while it read 9, answered after it ended 1, texts changed 4.
Look first at: Still unclear.
Found unclear (17):
- tax unavailable (Tax unavailable, step 4): no text says what the app gets back.
- CalculateTax(products) (Tax unavailable, step 3): the failure is only in the step text.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- add tax per item (no step): no step says when it runs.
… and 12 more in recheck-report.md
Asked (10):
- tax unavailable, Ask / comment: answered; text changed.
- CalculateTax(products), Explain this: answered; step text changed.
- TaxService, Explain this: answered on the page; text not changed.
- products DB, Ask / comment: answered; layout changed.
- read product rows, Ask / comment: answered on the page; text not changed.
… and 5 more in recheck-report.md
Still unclear after the answers (9):
- read product rows (Open the cart, step 3): direct read or ProductService.Get. answered; still unclear after the answer
- CalculateTax(products) (Tax unavailable, step 3): the deadline value. no answer in time
- Only this flow (Tax unavailable, step 1): layout: page layout, not fixable by moving boxes. not asked: page layout
- load (no step): what ProductService loads. not asked: cap of 10 reached
- cart with tax (Open the cart, step 6): the arrow's label repeats the box's. not asked: cap of 10 reached
… and 4 more in recheck-report.md
Looked at: 12 views (0 not seen); layout: 3 point(s).
This checks clarity, not facts: a clear text can still be wrong.
Reader: 7.8 min, tool calls 131, tokens 168k. Session: 8 answer(s), 9.1 min. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (10), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M2b:
```
Recheck done: asked 0 of at most 10, answered while it read 0, answered after it ended 0, texts changed 0.
Look first at: Still unclear.
Found unclear (0):
None found by this reader; one reader finds only part of what is unclear.
Asked (0):
None asked.
Still unclear after the answers (0):
Nothing left unclear for this reader.
Looked at: 12 views (0 not seen); layout: 0 point(s).
This checks clarity, not facts: a clear text can still be wrong.
Reader: 44 s, tool calls 9, tokens 75k. Session: 0 answer(s), 0 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (0), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M3:
```
Recheck done: asked 2 of at most 10, answered while it read 0, answered after it ended 2, texts changed 0.
Look first at: Still unclear.
Found unclear (3):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary" is not explained.
- TaxService (Open the cart, step 4): marked uncertain with no reason.
- CalculateTax(products) (Open the cart, step 4): the label does not say which products are sent.
Asked (2):
- read product rows, Ask / comment: no answer in time; answered after it ended; text not changed.
- TaxService, Explain this: no answer in time; answered after it ended; text not changed.
Still unclear after the answers (3):
- Fetch products (Open the cart, step 3): "Catalog ownership boundary". no answer in time
- TaxService (Open the cart, step 4): what is not confirmed. no answer in time
- CalculateTax(products) (Open the cart, step 4): which products are sent. not asked: 2 questions in a row went unanswered
Looked at: 3 views (9 not seen); layout: 0 point(s).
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
Looked at: not given.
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
Looked at: not given.
This checks clarity, not facts: a clear text can still be wrong.
Reader: 96 s, tool calls not shown, tokens not shown. Session: 1 answer(s), 12 s. Reader called with model: sonnet; the run does not show which model ran.
Report: recaps/cart-tax/recheck-report.md. Reader's entries (1), listed so user questions can be counted: recaps/cart-tax/recheck-ids.txt
```
M6: no summary; W41 (T2) is the recheck's last line. M1: no summary; W40 only.

The server stopped or restarted before the reader ended (components F7): this one line in place of the summary, the report saved as M4's, except that an entry the session never answered reads `Answer: not answered; the server stopped.` in B and `- {place}: not answered; the server stopped before the answer.` under `## Answers`:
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
M2b, M6: the file exists and is empty (0 bytes); M6 has no `recheck-report.md` beside it, so the map is not counted as rechecked (FR-015 AC 1).
M3: 2 lines. M4, M5: 1 line. M1: no file.
Every case where the reader starts: the session writes the empty file before it starts the reader; the server appends each stamped id as it stores it; `live/recheck-ids.mjs` rebuilds it from the stamps when the reader ends (FR-012).

### T10 A refused press (the line under the note box, on the reader's address)

In none of the eight cases: the reader's task forbids the press, and the server refuses it if it comes. Nothing is stored and the press does not count toward the cap.

`challenge` with a typed note ("This is wrong"):
```
Not sent: this is the recheck reader's address; it sends only Explain this and Ask / comment. Your note is still here.
```
`choose`, or "Use this instead" with an empty note (sent as `challenge` with an option id):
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
`recheck-ids.mjs`, at the start and at the end (X; M2b and M6 end with `(0 id(s))`):
```
wrote …/recheck-ids.txt (0 id(s))
wrote …/recheck-ids.txt (10 id(s))
```
`recheck-task.mjs` refusal, exit 2: W29 when given the `REVIEW_URL` address. The agent files' descriptions (W31, W32), the README's copy line (W33) and its version cell (W36) are removed with the agent files.

## 3. Renders and length checks

Counted with `wc -w` (words, split at spaces) and `wc -c` (less the final newline) on the texts of part 2, `{x}` filled in. Caps from the requirements, `references/model.md` and `live/server.mjs`. Rows changed 2026-12-12 and 2026-12-13 are recounted on the renders above.

| Shape | Cap | O | X | Missing case | Pass |
|---|---|---|---|---|---|
| T0 `SKILL.md` lines | 6 lines, 600 bytes, 150 tokens by bytes / 4 (H27, a desk draft) | 2 lines, 578 bytes, 144.5 tokens (reworded 2026-12-13 by phase 5: the Browser pane's prefix and W40's first reason; it was 599) | - | - | yes, 22 bytes under the cap |
| T1 ask (W1) | 25 words, 1 line, after the URL (H27, a desk draft) | W1: 25 words, 130 characters | W1: 25 | folder already rechecked: no line | yes |
| T1 not offered (W40) | 25 words, 1 line, in W1's place | - | - | M1: 14 words, 76 characters (phase 5 reword; it was 15, 82); cloud: 10 words, 53 characters | yes |
| T2 start (W2) | 30 words | 30 (cap 10) | 30 (cap 20) | - | yes |
| T2 did not run (W41) | 40 words, 1 line | - | - | M6: 32 words, 181 characters; with a 15-word `{what happened}`: 39 words | yes |
| T2 failed start (W39) | 40 words, 1 line | - | - | W29: 20 words, 124 characters; `Agent call error: not shown.`: 16 words, 91 characters; a 20-word error line: 34 words; after a failed Agent call with other changes, W49 on its own next line, 9 words | yes |
| T3 entry text | reason 1-25 words, question 1-30, 4000 characters | 16 + 9 words, 147 characters | 25 + 30 words, 342 characters; the layout question: 16 + 11 words, 151 characters | M3: 14 + 4 words, 124 characters | yes |
| T4 revision note | 1 line, 30 words | 7 words | 18 words; the layout answer: 28 words | X mixed (the user's item, then W13): 14 words | yes |
| T5 `explain` | 3-6 sentences (`references/model.md`) | 4 | 6 | M3: 3 | yes |
| T6 report, A, B, C lines (B with `({call})` and `Re-reads: {n}.`) | 40 words a line | longest 40 | longest 40; the layout B line 34; the page layout A line 27, C line 20 (it was 18) | M2a: 23; M3: 27; M4's B, written by the session (T7): 32 | yes |
| T6 report, D lines | 25 words a line | longest 17 | 19 | M2a: 17; M3: 17 | yes |
| T6 report, E tools line | 40 words a line | 25 words | 29 words | M3: `not said`, 5 words | yes |
| T6 report, F lines | 25 words a line; one line per view and `Views looked at: {v} of {V}` | 12 view lines and the count line, 5-9 words | longest 25 (the first flow's Fit line); the page layout line 23 | M3: `not seen`, 11 words; no view: W42, 11 words | yes |
| T6 report, empty lists | W6, W7, W8, W19 or W42 in place; never blank | - | - | M2b: W6, W7, W8; M4: W19 for A, C and F; the guard: W42 | yes |
| T7 header lines (the path line with `Refused presses: {n}.`, the counts line with `Views looked at: {v} of {V}.`, the cost line with `Session: {n} answer(s), {t}.`) | 25 words a line | longest 24 (the counts line); path line 15 with W48 (it was 12), cost line 13 | 24; cost line 13; path line 15 | M4: 20; M3's cost line 15 | yes |
| T7 answer lines | 25 words a line | longest 19 | 25; the layout line 18 | M3: 20; M2b: W20 | yes |
| T8 summary (the cost line with the session's answers) | 27 lines; 40 words a line; 5 items a list | 19 lines; longest 26 words | 27 lines; longest 26 | M2b: 12, longest 26; M3: 17, longest 28; M4: 12, longest 30; M5: 12, longest 30 | yes |
| T8 look line (W47) | 40 words, 1 line | 10 words, 53 characters | 10 words | M3: 10 words; M4, M5: `Looked at: not given.`, 4 words | yes |
| T8 server gone or restarted (W35, in place of the summary) | 40 words, 1 line | - | - | 17 words, 134 characters | yes |
| T8 first line on "stop recheck" (W22) | 40 words, 1 line | - | - | M5: 30 words | yes |
| T8 second line (W23) | 40 words, 1 line | 5 words | 5 | every case: 5 | yes |
| T7 path line, W48 with other changes | 25 words a line | - | - | `… Folder check: 2 other change(s), first notes.txt.`: 19 words; a path holds no space, so it is one word | yes |
| T8 second line on other changes (W49) | 40 words, 1 line | - | - | 9 words, 51 characters | yes |
| T9 ids | 1 id a line, 36 characters; lines ≤ cap | 2 | 10 (cap 10) | M2b, M6: 0 bytes; M4, M5: 1; M1: no file | yes |
| T10 refused press (W21) | 25 words, 1 line | with a note: 22 words, 118 characters | - | no note (`choose`, an empty "Use this instead"): 17 words, 93 characters | yes |
| T10 backstop (W34) | 25 words, 1 line | - | with a note: 16 words, 89 characters | no note: 11 words, 64 characters | yes |
| T11 W26 reader address line | 1 line; token 32 characters after `recheck-` (NFR-005) | 81 characters | 81 (port 65535) | - | yes |
| T11 W27 refusal line | 1 line, 10 words; never the sent text | 6 words, 40 characters | `unknown type`: 7 words, 46 characters | - | yes |
| T11 W28 ids script line | 1 line | 4 words | 4 words (`10 id(s)`) | 0 ids: 4 words | yes |
| T11 W29 refusal | 1 line, 15 words | W29: 9 words, 61 characters | - | - | yes |
| Task wordings W43, W44 (the reader's rules) | 60 words each, 1 line | W43: 59 words, 330 characters (phase 5 added `list tabs`; it was 57, 319) | - | W44: 47 words, 286 characters (`scroll_to` added after phase 7's probe runs; it was 46, 275) | yes |
| Task wordings Q5, Q6 | 25 words each | Q5: 16 words | Q6: 21 words | - | yes |

X's T8 at 27 lines is the most a summary can hold: 1 first line, W23, 3 heads, 15 items, 3 W16 lines, W47, 3 fixed lines. Layout points add no list; W47 added a line, so the cap is 27 (it was 25 before W23 and 26 before W47). W15 and W22 take W14's place, so M4 and M5 add none.

### Pinned tests

One test for each id (W1, W2, W4 … W52 less the removed ones, Q1-Q6, the cap), plus the list heads, the re-read count, the ids script, the report's E and F forms, the header and cost forms and the manifest: a row naming several ids stands for one test per id, in `tests/design-flow-walkthrough/`, run by the repo's workflow (phase 6 writes them, phase 7 runs them through CI). "Session file" below is `references/recheck.md`, "task file" is `references/recheck-task.md` (phase 5 may rename them). W21, W26, W27 and W34's tests run `live/server.mjs`; W28's and the ids script's run `live/recheck-ids.mjs`; W29 and the cap's run `live/recheck-task.mjs`; W50's runs `live/recheck-depth.mjs`; the manifest's reads `.claude-plugin/marketplace.json`. Each fails when a wording changes.

| Wording | Test |
|---|---|
| W1, W40 | `SKILL.md` step 3 holds W1 word for word and W40's frame with both reasons; W1 is 25 words or fewer, each filled W40 too; the item names no agent type |
| W2 | the session file holds W2 word for word |
| W4, W45, W46 | the task file's entry form starts with `[recheck] Reason: `, and its layout form with `[recheck] Reason: layout: `; its A, B and C forms say a layout line has `layout: ` after the place; its A, C and F forms hold W46 for a placement fault the page makes in "Only this flow", with the place `Only this flow (`, and say it is not asked |
| W5 | the session file's report header and summary forms both hold W5 |
| W6, W7, W8 | the task file holds each empty-list wording |
| W9, W10, W18 | the task file holds each marker, W10 in its 4 forms |
| W11, W41 | the task file holds W11; the session file holds W41 and says it follows W11, the reader's address is ended, no report is saved and no other reader starts |
| W12 | the session file holds W12, and no other model line |
| W13 | the session file says a recheck answer's `revisionNote` starts with W13, and a revision that also answers a user entry starts with the user's item, then W13 |
| W14, W15, W16, W19, W20, W22, W23, W24, W25, W47 | the session file holds each summary and report wording; W19 stands for A, C and F; W14 holds no path; W47 sits after the three lists, with its stopped form `Looked at: not given.` |
| W21 | on the reader's port, a `challenge` and a `choose` each get 403 with W21 as `error`, word for word, and store nothing; the same on the user's port gets 201; the user's token on the reader's port and the reader's on the user's get 403 `Invalid session` |
| Q1-Q6 | the task file holds the six questions, in order: Q1-Q4 at each place, Q5-Q6 at each view |
| W42, F form | the task file's section F form holds `F. Layout`, the view line forms (`{flow} {n}` for a step's first view, `{flow} at Fit (zoom {z}%)` for the flow's full map, `clear`, `not seen: `), `Views looked at: ` and W42 as F's empty form |
| W43, W44 | the task file holds both word for word, in its rules |
| E form | the task file's section E form starts `- Tools used: ` and asks for each tool with its count |
| W26 | the server's second output line matches W26, its port is not the first line's, and its token is `recheck-` and 32 base64url characters |
| W27 | a refused reader press prints W27 with the type, and the sent text appears nowhere in the output |
| W28 | `recheck-ids.mjs` prints W28 with the count; with no `feedback.ndjson` it writes an empty file and prints `(0 id(s))` |
| W29 | `recheck-task.mjs` given the `REVIEW_URL` address exits 2 with W29; its output holds the reader's page address, with its `#flow=` forms (they count as the page address), and no other address or path |
| W34 | on the reader's port, once 60 stamped entries are stored since the start, an `explain` gets 429 with W34 as `error`, word for word, and nothing is stored or appended |
| W35 | the session file holds W35 and says it replaces the summary when the server is gone or restarted mid-run |
| W39 | the session file holds W39 word for word, on the line that says a start with no reader run saves no report, runs no folder check after a failed script, and after a failed Agent call ends the reader's address, rebuilds the ids file and runs the folder check, with W49 after W39 on other changes; the Agent call error and the saved reader's report have every `http://127.0.0.1:…` address and `token=` value replaced by `<address>`, and an error line that cannot be cut so reads `Agent call error: not shown.` |
| Removed 2026-12-12 | `SKILL.md`, the session file and the task file hold none of W1b, W3, W17, W30-W33, W36-W38, no `recheck-copy` block and no state address; `SKILL.md` and the task file name no agent type, and the session file names only `general-purpose`; the skill folder has no `agents/` files |
| cap | `recheck-task.mjs`'s `cap()` gives 8, 9, 10, 20, 20 for E = 16, 17, 19, 40, 115 (phase 5's numbers if it changes them); on the cart example its task holds E 19, cap 10, F 9, U 5, V 12, and the two flow addresses ending `#flow=main` and `#flow=degraded` |
| list heads | the session file's summary form holds `Found unclear (`, `Asked (` and `Still unclear after the answers (`, in that order |
| re-reads, press call | the task file's B line form names the press's call after the button (`({call})`) and ends with `Re-reads: {n}.`, its layout form holds `Looked again: `, and its wait bound is 10 re-reads with `wait` between them |
| ids script (T9) | on a test `feedback.ndjson` (stamped `explain` and `note` entries, one `explain` with no text, a user entry on the same element, a user entry whose text starts `[recheck] `), `live/recheck-ids.mjs` writes exactly the stamped ids, one a line, in `createdAt` order, a newline at the end; with no stamped entry, an empty file (FR-012 AC 1-4) |
| header and cost forms | the session file's report header form holds `Refused presses: {n}.` and `Views looked at: {v} of {V}.`, and its cost line form holds `Session: {n} answer(s), {t}.` |
| W48 | the session file's header form holds W48 right after `Refused presses: {n}.`, with its three forms; `recheck-folder.mjs after` prints `Folder check: clear.` on a scratch folder with only the session's and the server's changes, and `Folder check: 1 other change(s), first {path}.` with one file added by hand |
| W49 | the session file holds W49 as the summary's second line, in W23's place, when the folder check found other changes, and after W39 when the folder check after a failed Agent call found other changes |
| W50 | `recheck-depth.mjs` prints W50 word for word from line 2 and exits 1 when a count is short, `{f}` and `{u}` from the map's `model.json`, not the report's; `Depth: full.` (exit 0) when both counts are met, a none form full on a map with none of that kind; the not-sent-back line (exit 0) when C ends a line with the 2-in-a-row mark; `Depth: not given: {why}.` (exit 2) with no D counts line or bad arguments; the session file's section 4, step 0 sends lines 2 on with SendMessage, once, before the end mark |
| W51, W52 | the session file holds both after the `Steps:` line, W51 with the first report's numbers, W52 with its two reasons; after a send-back its cost line is the last notice's, which covers both parts |
| manifest | the marketplace entry lists `skills` as before and no `agents` |
