---
title: "Measurement Results: map recheck"
status: draft
created: 2026-12-13
deploy-date: 2026-12-13
---

# Measurement Results: map recheck

Setup, written at the release: #82, merge commit `632a3d2`, 2026-12-13T13:48:34Z; then #84's wording and test fixes, `90464a0`, 13:54:56Z. Line references below are to `main` at `90464a0`. This file holds the whole measurement plan, so the Day 7 and Day 30 runs need no other spec file of this run (the count also reads the change detail's `results.md` and the owner's own count script). For what the feature is, read [`../map-recheck.md`](../map-recheck.md); for its decisions, the ADRs in [`../40-decisions/`](../40-decisions/index.md) (006 and 009 to 016).

The feature: in `design-flow-walkthrough`, once a map's live page is up, the session asks the user whether to run a recheck. On yes, a Sonnet subagent with no context (the reader) walks the map's page in its own browser tab, as a user would, asks through the page's own buttons, and reports what was unclear, including layout. The session answers its questions on the page as it answers the user's.

## Glossary

| Id or word | Meaning |
|---|---|
| Element | A box or an arrow of the map |
| Flagged element | An element whose `status` is `changed` or `proposed` |
| User question | An `explain` ("Explain this") or `note` ("Ask / comment") entry in `feedback.ndjson` on a flagged box or arrow, from the user: not stamped `sender: "recheck"`, not sent by a session. Page clicks only, so questions asked in chat are missing and each count is a lower bound; an element's status is read from the map's last revision |
| The answering session | The session that drew the map and answers the page's questions, the user's and the reader's |
| Cart copy, plant | A copy of the skill's example map (`references/example-model.json`, 19 elements); a plant is a fault made in such a copy on purpose, to see whether the reader finds it |
| Change detail | The `changeDetail` of an element: rows of what it is Today and what it will be (Planned) |
| Reader item | A question the reader sent from the page, or a line of its report |
| Rechecked map | A map folder that holds both `recheck-ids.txt` and `recheck-report.md`. The ids file alone means the recheck started and did not run (it failed to start, or the reader could not open the page): not rechecked. A "no", or a session with no browser to offer it, leaves no file (FR-015 AC 1) |
| The ask | The line at the end of the session's first message with the map's address that offers the recheck; once a map per session |
| The step 2 re-read | In every new map, before the first revision goes to the user, a subagent that did not write them reads 5 Today cells against the code and the session says in chat how many were wrong. From 2026-12-14 (ADR-018) subagents check every claim and the session says the re-read's line. A fact check; the recheck checks clarity and never counts it |
| The change-detail count | The count of user questions on flagged elements per 150, for the change detail's own measurement (`results.md` in this folder, until 2027-01-10). It runs by a script kept on the owner's machine, outside this repo, which takes an ids file with `--exclude` |
| `no answer in time` | The reader's mark on a question with no answer when it reads the answers, once, at the end of its walk (until 2026-12-14: after 10 re-reads, 20 s apart) |
| H4 | Contrarian: most reader questions change no text. Phase 3: INVALIDATED, 6 of 9 questions changed a text on the cart copy, an upper bound (the answering session knew the plants) |
| H6 | After a recheck, the user asks fewer questions on flagged elements at the first review |
| H7 | Contrarian: the reader's questions are not the user's |
| H8 | A clarity reader misses a wrong fact that agrees with the rest of the map. Phase 3: INCONCLUSIVE |
| H9 | The reader's questions lead the answering session, which re-reads the code, to fix wrong Today or Planned texts |
| H10 | The step 2 re-read catches the wrong Today texts the clarity reader misses |
| H12 | A sender field the server keeps marks every reader entry and no user entry |
| H13 | The recheck's answers lower the user's own questions, so rechecked maps must be counted apart in the change-detail count |
| H15 | Teammates ask less about a rechecked map's shared copy |
| H19 | The ask-answer loop works with the reader in the background. Phase 3: INCONCLUSIVE |
| H22 | A fixed cap of 8 questions loses no planted fault. Phase 3: INVALIDATED (readers wanted 5 to 14 on 19 elements), so the cap scales with the map |
| H23 | The cost on a real map is one the owner accepts |
| H26 | The server refuses "This is wrong" (`challenge`) and option picks (`choose`) from the reader |
| H28 | The user says yes to the ask on most new maps |
| H31 | The server stamps each reader entry itself, by the reader's own address. Phase 3: VALIDATED by a desk test |
| FR-001 AC 5 | The ask is the same for `design` and `explain` maps; the report names the mode (feeds H28) |
| FR-007 AC 4 | The cap is `min(20, max(8, ceil(E / 2)))` presses, E = boxes plus arrows; if the reader's "not asked" points outnumber the cap on 2 of the first 3 real maps, the cap is revisited |
| FR-008 | The reader does not wait: it reads the answers once, at the end of its walk (until 2026-12-14: after 2 questions in a row with `no answer in time` it stopped asking and ended its walk) |
| FR-008 AC 4 | Dropped 2026-12-14: an answer is checked against the code first and may come after the reader ended; entry to publish is read, with no bound |
| FR-015 AC 1 | The reading of "rechecked map" above |
| FR-017 AC 2 | Teammates' questions on texts the recheck answered: 0 on 3 shared maps |
| NFR-002 | A recheck of a real map: reader 40 min or less, answers 3 min or less (median), no reader above 60 min |

## Metrics

No analytics service, event or dashboard exists: the skill sends nothing anywhere. Every source is a file in the map's folder, the session's chat, or the owner. Counts go into this file; map data stays on the owner's machine.

### Primary Metric

- **Metric:** Today or Planned texts the session changed after a reader item (a question or a report line), from the answers section of `recheck-report.md` (H4). The reader checks clarity, not facts (H8), so wrong-fact finds are counted apart (secondary, H9); layout changes are counted apart too (secondary).
- **Baseline:** none; no step re-reads a map for clarity today.
- **Target:** 1 or more across the first 5 rechecked maps. The figure behind it, H4's 6 of 9 on the cart copy, is an upper bound: that session knew the plants. Invalidated if 0 across those maps.
- **Window:** below; the first 5 maps may take longer than the change-detail window.
- **Source:** `recheck-report.md`.
- **Two readings:** the metric names Today and Planned texts, the change detail's `today` and `planned` cells; H4's 6 of 9 counted a change to any text (a description, a step text, a change-detail row, `terms`), as does the report's `texts changed` count. Day 7 and Day 30 report both counts; the owner decides which one decides.

| Day 7 | Day 30 | Status |
|---|---|---|
| | | not started |

### Secondary Metrics

| Metric | Baseline | Target | Source | Day 7 | Day 30 |
|--------|----------|--------|--------|-------|--------|
| User questions on flagged elements per 150, rechecked maps against other maps of the same period (H6) | about 10 (31 questions on 442 flagged elements, 18 past reviews, the change detail's baseline) | 5 or fewer; invalidated at 10 or more | `feedback.ndjson` minus `recheck-ids.txt` | | |
| Reader questions the owner marks "I would have asked" (H7, contrarian) | none | prediction under 1 in 4; invalidated at 1 in 2 or more | the owner's marks in `recheck-report.md` | | |
| Wrong Today or Planned texts found: texts changed after a reader item that the owner judges wrong, not only unclear (H9) | none | 1 or more across the first 5 rechecked maps; read against the wrong texts the owner's first review finds | the owner's marks in `recheck-report.md` | | |
| Layout changes after a reader item (boxes moved, a text shortened), from the answers section (the owner's change of 2026-12-12; no hypothesis behind it) | none | read, no target before Day 7; 0 across the first 5 maps puts the visual check's cost in question | `recheck-report.md`, answers lines "layout changed" | | |
| Yes at the ask, with the mode (H28) | none | 3 or more of 5 new maps; 1 or fewer: run on request only | `recheck-ids.txt` with `recheck-report.md`, per new map; the report's mode | | |
| Reader minutes, answer minutes (median), the owner's yes or no on the cost (H23) | cart: 44 to 249 s own time without screenshots; the gate runs, with screenshots: 2.8 and 5.2 min | reader 40 min or less, answers 3 min or less, accepted on 2 of 3 | the report's cost line, `feedback.ndjson` against revision times | | |
| Teammate questions on texts the recheck answered (H15) | none | 0 on 3 shared maps | the owner's count | | |

### Guardrail Metrics (MUST NOT degrade)

| Metric | Current | Threshold | Alert if | Day 7 | Day 30 |
|--------|---------|-----------|----------|-------|--------|
| Reader entries left in the change-detail count, and user entries left out of it (H12, H31) | none (no recheck) | 0 seen either way | 1 or more on any map; also an unstamped entry whose `createdAt` falls inside the reader's run (from the chat's `Recheck started` line to the reader's completion notice) while the owner did not use the page | | |
| Reader `challenge` or `choose` entries stored (H26) | none | 0 seen | 1 or more; an unstamped one inside the reader's run counts too | | |
| The step 2 re-read reported at the first revision (H10) | in the skill | every new map | a new map without it | | |
| Reader run time (H23) | cart: up to 249 s own time without screenshots; the gate runs: 2.8 and 5.2 min | 60 min | above 60 min on any map | | |
| Questions left unanswered, `no answer in time` (H19) | cart: 0 in every run | read, no target | none: an answer after the reader ended is allowed (FR-008, 2026-12-14) | | |
| Files in the map folder changed by the reader (the reader changes no file itself) | none | 0 | 1 or more on any map | | |

### Window

- The first 5 rechecked real maps after the release (H23: the first 3), read at Day 7 (2026-12-20) and Day 30 (2027-01-12). A count not yet full is reported as so far.
- H28's window is the first 5 new maps after the release, rechecked or not.
- From 2026-12-14 the reader does not wait after a press: `no answer in time` then means not answered by the reader's end, so those maps count it apart from earlier ones.
- A map rechecked with one reader per flow counts once: reader minutes, tool calls and tokens are summed over its readers, and its cap is their presses in all. From 2026-12-14 a sent-back reader's two notices are added for minutes and tool calls when the second covers only its part (ADR-016, amended), and the cost line adds the wait.
- From 2026-12-14 the user may pick per-flow readers all at once (ADR-017). Those maps are reported apart from one after another: their readers read fewer of their answers, so `no answer in time` and `answered; still unclear after the answer` are not comparable, and the wait, not the summed minutes, is what the user waited.
- A real map (this file's definition) is one the owner made on real code: not the cart example, its copies or a test folder. The first real use named at the start of the run: the owner's next new map, rechecked before the owner's first review.
- An installed copy of the skill gets the recheck only when it is updated from `main`, so the window may still be empty at Day 7.
- Rechecked maps also sit in the change-detail window until 2027-01-10. There they are reported apart (H13), and their reader entries leave the count by `recheck-ids.txt`.

### Other Phase 9 lines

The requirements tagged these for phase 9; each reads from the rows above.

- FR-007 AC 4, the cap's first test (H22 was INVALIDATED for a fixed cap; the scaled cap has no prediction of its own): on 2 of the first 3 rechecked maps, do the report's "not asked" points outnumber the cap? Then the cap is revisited.
- H19, watched by the `no answer in time` guardrail: read, no prediction of its own on real maps.
- FR-008 AC 4 and NFR-002: the H23 row and the reader run time guardrail.
- FR-017 AC 2: the H15 row.
- FR-001 AC 5: the mode in the H28 row, which says whether `explain` maps take the recheck.

### What if the metrics move for other reasons

User questions fall also on smaller maps, in a domain the reader knows, or in reviews held in chat, where questions are not logged. They fall on rechecked maps because the answers are already on the page (H13), which is why rechecked maps are reported apart. Fixed texts and moved boxes can come from the session's own second look rather than from the question; the answers section names the question each fix came from.

## Gate result at the release

Context for reading the window. The gate was one run of the shipped reader on each of two copies of the cart example (`references/example-model.json`, 19 elements): a seeded copy with 4 planted text faults and 3 planted layout faults, and the clean copy as the control.

- Text line: failed, 2 of 4 named. Named: a step text that contradicts its arrow (it names a call to another service while the arrow goes to the database), and an unclear label on an arrow no step shows. Not named: an unclear step text, and a wrong fact in a change detail (H8's case).
- Layout line: 3 of 3 named. Control: 0 named on the clean copy.
- Depth: full, by the reader's tool-call record: every step (10 of 10), every view (12 of 12), every change detail (9 of 9), every element no step shows (5 of 5).
- The owner shipped as is on the failed text line.

So a report with few points does not show a map is clear, and the recheck is no fact check.

## Hypothesis Outcomes

| Hypothesis | Prediction | Invalidates if | Actual | Outcome |
|-----------|-----------|-----------|--------|---------|
| H4, restated as the primary | 1 or more Today or Planned texts changed after a reader item, first 5 rechecked maps | 0 | | not measured yet |
| H6 | 5 or fewer user questions per 150 flagged elements on rechecked maps | 10 or more | | not measured yet |
| H7 (contrarian) | under 1 in 4 reader questions marked "I would have asked" | 1 in 2 or more | | not measured yet |
| H9 | 1 or more wrong texts fixed across 5 maps | 0 fixed while the owner's first review finds 1 or more wrong texts on those maps | | not measured yet |
| H10 | 0 wrong Today texts found later in cells the re-read passed, at 5 min or less a map (the guardrail checks only that the re-read is reported). Made for 5 cells; from 2026-12-14 the re-read checks every claim, so the time is the owner's to restate | 1 or more | | not measured yet |
| H12, H31 | every reader entry stamped, 0 user entries stamped | any miss either way | | not measured yet |
| H13 | 3 or more fewer user questions per 150 on rechecked maps than on other maps in the change-detail window | a difference of 1 or less | | not measured yet |
| H15 | 0 teammate questions on texts the recheck answered | 1 or more a map on average | | not measured yet |
| H23 | reader 40 min or less, answers 3 min or less (median), the owner accepts on 2 or more of 3 | a reader above 60 min on any map, or the owner says no on 2 or more of 3 | | not measured yet |
| H26 | 0 reader `challenge` or `choose` entries stored | 1 or more | | not measured yet |
| H28 | yes on 3 or more of 5 new maps | 1 or fewer of 5: the ask is noise, run on request only | | not measured yet |

### Risks at release

What the guardrails cannot see. The README states these to users; the owner accepted them at the release.

- The reader is a subagent with all of the session's tools. Its task tells it to use only the Browser pane; nothing blocks the rest, and on a real map nothing records a call outside its list: the completion notice gives only a call count.
- The server's output file holds the user's address with its full token, next to the reader's. A reader that reads it can send as the user: its entries are then unstamped and count as the user's, and no file tells them apart. So the two stamp guardrails above read "0 seen", not "0 happened"; the only sign is an unstamped entry stored inside the reader's run.
- The folder check covers only the map folder.
- `recheck-report.md` and the reader's entries may quote the user's instruction files, memory and review addresses, and stay in the map folder.

### On an alert

Read the entries or report lines it names, on the owner's machine; write only counts in this file, never entries or report text. When a reader may have used the user's address: stop that map's server (a new start makes new tokens), leave that map's entries out of every count, and keep its folder out of commits and shares. Then the owner decides to keep, change or roll back, at once, without waiting for Day 7. Also a trigger: a normal map review breaks (the server does not start, or the ask gets in the way). The rollback is a PR on `main` that restores `skills/design-flow-walkthrough`, `tests/design-flow-walkthrough` and `README.md` from `632a3d2^1` (`37dc65b`) and keeps `specs/`. Before it, `git log 632a3d2..origin/main -- <the three paths>` lists later commits on them (at this setup only #84, which touched only files the restore removes); after it, `git diff --stat 37dc65b -- <the three paths>` is empty. Rechecked folders keep their recheck files; the owner deletes them or keeps them out of commits and shares.

## Learning Rate

Filled at Day 30. Hypotheses under measurement: 11 (H4, H6, H7, H9, H10, H12, H13, H15, H23, H26, H28; H31 with H12). Watched with no prediction: H19, and the cap (FR-007 AC 4).

## Setup check

Each source, checked against `main` at `90464a0`: the gate's skill tree `defa552` plus #84's wording in `references/recheck.md`, which the gate did not run. Paths are under `skills/design-flow-walkthrough/`. The report is saved by the session following `references/recheck.md` section 8, not by a script; the stamp, the ids file, the refusals and the folder check are code. Nothing has run on a real map yet: the only evidence is the cart gate runs, which wrote each file as this plan reads it.

| Metric | Source | Status | Action needed |
|--------|--------|--------|---------------|
| Primary: texts changed | `recheck-report.md`, its `## Answers`: one line per question (`references/recheck.md` L122-123), in the forms of L132 (`{field} changed to "{new text}"`, `no change; explained on the page`, `layout changed: …`), from the session's note per question (L47). The header's `texts changed {changed}` (L115, L130) counts a change to any text field | IN THE SKILL for asked questions: the session writes the lines; the gate runs saved them. NOT FIRING for report lines: a text changed after a report line that was never asked has no line anywhere (the procedure answers only entries, and `model.json` keeps only its latest `revisionNote`) | Report both readings: `{field}` tells the `today` and `planned` texts apart from other texts. The owner notes texts changed after report lines, or they are not counted |
| H6: user questions per 150 | `feedback.ndjson`, appended by `live/server.mjs` L125-128 with `type`, `targetType`, `targetId`, `createdAt`; `sender: "recheck"` only on the reader's address (L127; the two listeners, L91-96, L140). Flagged elements: `status` in `model.json`. Reader ids: `recheck-ids.txt`, appended by the server (L129-132) and rebuilt from the stamps by `live/recheck-ids.mjs` (L18-23) | FIRING for the files on the gate runs; UNKNOWN for the count: the change-detail count script is the owner's, outside the repo; its dry run with `--exclude` on a handed-over test folder was asked before the first real use, and is not known to have run | The owner runs the count once on that test folder before Day 7, then on the window with each map's `recheck-ids.txt`, rechecked maps apart |
| H7: "I would have asked" | none in the repo: the report form (`references/recheck.md` L110-124) has no place for the owner's marks | NOT FIRING: falls to the owner | The owner marks each B line of each rechecked map's report |
| H9: wrong texts found | none in the repo, as H7; the changed texts come from the answers lines above | NOT FIRING: falls to the owner | The owner marks the changed texts that were wrong, and counts the wrong texts the first review finds |
| Layout changes | answers lines `layout changed: {what moved}` (`references/recheck.md` L47, L132), not counted in `{changed}` (L130) | IN THE SKILL | none |
| H28: yes at the ask, mode | A yes: `recheck-ids.txt` in the folder, written at the start (`references/recheck.md` L21) and by the server; the report says the recheck ran. Mode: the header's `Mode: {mode}` (L113), from `model.json` (L128) | IN THE SKILL for the yes and the mode; NOT FIRING for the 5 new maps: a "no", an unclear reply or a session with no Browser pane leaves no file (`SKILL.md` L54-55, `references/recheck.md` L14), and a start that failed before the ids file leaves only a chat line (L28) | The owner lists the new maps after the release and which got the ask |
| H23: reader and answer minutes, the owner's yes or no | Reader: the platform's completion notice, copied into the report's cost line (`references/recheck.md` L116, L135-137; `not shown` when missing). Answers: `Session: {n} answer(s), {t}` (L138) is a sum over the answer revisions; the publish times are noted only in the session's context (L46), and `model.json` stores none (`live/publish.mjs` L18-23 sets only the revision and acknowledged ids) | IN THE SKILL for reader minutes and the sum; NOT FIRING for the median (no file holds a time per answer) and the owner's yes or no, which fall to the owner | Report the mean per answer revision and say the median is not available; the owner says yes or no on the cost per map |
| H15: teammate questions | none in the repo: the shared copy has no feedback buttons (`SKILL.md` L79); it is rebuilt after each answer revision (`references/recheck.md` L49) | NOT FIRING: falls to the owner's count | The owner counts on shared rechecked maps |
| FR-007 AC 4: the cap | the reader's section C marks (`not asked`, `not asked: cap of {cap} reached`, `references/recheck-task.md` L84-86), saved word for word (`references/recheck.md` L120); the cap in the header (L113), from `live/recheck-task.mjs` L19 | IN THE SKILL | none |
| Guardrail: reader entries in, user entries out | The stamp, the ids file and its rebuild, as in the H6 row. The folder check compares the ids file with the stamps (`live/recheck-folder.mjs` L136-142, L178) only when run with `--server-output` (`references/recheck.md` L68); its result is the header's `Folder check:` (L113, L127). The stamp is decided in [ADR-010](../40-decisions/010-stamp-refusals-ids.md) | FIRING on the gate runs; UNKNOWN for the count, as in the H6 row | The count takes each map's `recheck-ids.txt` with `--exclude`. No file shows a reader entry sent through the user's address, or a user entry through the reader's (Risks at release) |
| Guardrail: reader `challenge` or `choose` stored | The server refuses them before storing (`live/server.mjs` L111-115), prints `REFUSED {type} from the reader's address`, and the session counts those lines into `Refused presses: {n}` (`references/recheck.md` L70, L113). The CI tests the refusal | FIRING (refusal in the code); no script counts stored ones | Read `feedback.ndjson` for `"sender":"recheck"` lines of type `challenge` or `choose`: 0 by the code |
| Guardrail: the step 2 re-read | `SKILL.md` L45: the session says in chat how many of the 5 were wrong (from 2026-12-14, the re-read's line from `references/claim-check.md`); no file holds it, and the recheck never counts it (`references/recheck.md` L7) | IN THE SKILL; seen only in the session's chat | The owner reports it per new map |
| Guardrail: reader run time | as the H23 row, reader minutes | IN THE SKILL | A `not shown` duration is reported so |
| Guardrail: `no answer in time` | the reader's B lines and C marks (`references/recheck-task.md` L84, L89), saved word for word (`references/recheck.md` L128); `{answered}` leaves them out (L132). A stopped reader's B lines read `published; not read by the reader` (L90), not this mark | IN THE SKILL | none |
| Guardrail: files changed by the reader | The folder check, `before` and `after` (`live/recheck-folder.mjs` L80-94, L149-186; `references/recheck.md` L22, L68); its last line goes to the header (L113, L127) and, when not clear, to the summary's second line (L160). It names changes neither the session nor the server made, not who made them; a miscounted publish or an unnamed own path shows too ([ADR-015](../40-decisions/015-folder-check-script.md)) | FIRING: clear on both gate runs | Read each `OTHER` line; none for files outside the map folder. A check that did not run (exit 2, `not run`) proves nothing and counts as an alert |

## Schedule

```
Measurement Schedule for map recheck
Deploy date: 2026-12-13 (#82, 632a3d2, 13:48:34Z)

Day 7 check-in: 2026-12-20
  -> Run `/measure` with "day 7" argument

Day 30 retrospective: 2027-01-12
  -> Run `/measure` with "day 30" argument

Guardrail monitoring: at each new map
  -> The report and summary: folder check, refused presses, reader time, no answer in time
  -> The owner, noted at the map in the session (lost if missed):
     - the step 2 re-read count, from chat (blocks the H10 guardrail)
     - which new maps got the ask, and the answer (a "no" leaves no file; blocks H28's denominator)
     - the cost yes or no (blocks H23's "accepted on 2 of 3")
     - whether the owner used the page while the reader ran (the stamp guardrails' only sign)
  -> The owner, can be done late: marks in each report; the count with --exclude (the ids files stay in each folder)
  -> Alert on: a reader entry in or a user entry out of the count; an unstamped entry inside the reader's run; a stored reader challenge or choose; a new map without the re-read; a reader above 60 min; a folder check not clear or not run
  -> On an alert: see "On an alert" (stop the server first if a reader may have used the user's address)
  -> Before Day 7: the owner's dry run of the count with --exclude on a test folder
```

These are reminders for whoever started the run. No scheduled task was made.
