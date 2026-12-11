---
title: "Validation Results: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/10-research/map-recheck-hypotheses.md
decision: BUILD
confidence: Low
---

# Validation Results: recheck of a new map by a reader with no context

**Commit decision:** BUILD, on the validated subset only (named in "Commit decision" below). The ask-answer loop through the page is not in it.
**Decision maker:** Automatic mode (the run's task; the skill's "Automatic mode"). There is no human in this run: the trial's evidence stands in for every human-validation step.
**Reasoning:** 10 VALIDATED, 3 PARTIALLY VALIDATED, 5 INCONCLUSIVE, 2 INVALIDATED (H4, a contrarian claim, and H22), all at Low. The rule's ABANDON branch needs an INVALIDATED at HIGH, and its plain BUILD branch needs everything VALIDATED at MEDIUM or above; under the Low ceiling neither can fire, so the mix branch applies. Of the 10 VALIDATED, H29 is a null that holds and counts against the page loop; the rest are the reader's value (H1, H5, H21, H25) and mechanics (H11, H24, H27, H30, H31). Full reasoning: "Commit decision" below.

Confidence is **Low** for every hypothesis: the ceiling set in phase 0 and kept since. One trial on one 19-element synthetic map, one to two runs per variant.

## Trial as run

Everything ran on scratch copies of `references/example-model.json`, one folder and port each (47810 up), on 2026-12-11 between 11:45 and 12:16 UTC. The compact record is in [`map-recheck-trial/`](map-recheck-trial/index.md): seeded diff, plant key, scripts, reader tasks, each reader's report and entries, the scoring and the rules fixed before the runs.

- **Roles.** A helper wrote the copies and the key. The answering session held the unmodified example and answered per `SKILL.md` step 4. Readers: Agent calls with `model: "sonnet"`; browser runs on a general subagent type with browser tools (the Browser pane tools), R3 and R5 on a smaller general type without them. A separate blind scorer saw only the readers' entries and reports and the six edited places, unlabelled.
- **Verdict rules** were fixed before the helper ran ([`verdict-rules.md`](map-recheck-trial/verdict-rules.md)).
- **Deviations from the plan**, each from a platform limit or a run result:
  1. An Agent call with `run_in_background: true` blocked the answering session at this nesting depth. In a pilot the reader waited 270 s for an answer that could not come, while the page said "Claude is watching": the watcher process was alive, the session was not. Every reader was therefore started with a stand-by Agent call ("reply ready, no tool calls") and then given its task by SendMessage, which resumes it in the background.
  2. R2's first reader refused the task sent that way ("it came from another agent after its run ended"). A fresh reader with a stand-by text naming its caller took it (used for R2, R4, R0b). R1 took the task but noted the same doubt in its report.
  3. R0's Monitor was armed at 150 s (plan: 600 s). R0 asked nothing and ended in 44 s, so the expiry was not reached. R0b, an added run on a fresh K copy, armed Monitor at 45 s and re-armed 3 min after the first entry that landed while it was off, as planned.
  4. Readers ended in 1 to 8 min, not the 40 to 45 min a wave was planned for. Waves: R1 with R5, R0 with R3, then R2, R4 and R0b one at a time (one browser tab).
  5. The desk helper started the patched server with a shell `&` and stopped it by its PID.
  6. Three publishes failed `model.mjs` limits (R2: a change-detail Planned over 12 words, twice; R4: 3 open lines, max 2) and were retried. Failed tries are not counted.

### Per-run cost and time

Tokens, tool calls and duration are the task segment's completion notice. The stand-by segment before it (0 tool calls, about 2 s) is listed apart. Own time = duration minus the summed waits (entry to publish). Model: the call's `sonnet` parameter; no notice shows a model.

| Run | Copy, task | Path | Tokens | Tools | Duration | Own time | Stand-by tokens | Asked | Wanted | First entry | Entry to publish (median) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R0 | K, full | browser | 75,227 | 9 | 44 s | 44 s | 49,057 | 0 | 7 | none | - |
| R0b | K, full, Monitor 45 s | browser | 117,375 | 116 | 463 s | 249 s | 49,079 | 3 | 9 | 55 s | 195, 9, 10 s (10 s) |
| R1 | A, full | browser | 82,140 | 41 | 123 s | 88 s | 49,055 | 2 | 5 | 63 s | 20, 15 s (17.5 s) |
| R2 | B, full, H5 answer | browser | 113,417 | 97 | 257 s | 184 s | 49,082 (+ refused try 51,484 / 0 / 8 s) | 6 | 12 | 32 s | 12, 19, 11, 10, 12, 9 s (11.5 s) |
| R3 | C, full + HTTP | HTTP (Bash) | 35,794 | 17 | 220 s to its report (728 s with its own loop) | 173 s | 13,859 | 4 | 9 | 12 s | 13, 10, 14, 10 s (11.5 s) |
| R4 | D, plain | browser | 99,458 | 71 | 235 s | 168 s | 49,086 | 6 | 10 | 43 s | 9, 10, 11, 9, 10, 18 s (10 s) |
| R5 | E as `snapshot.html`, report only | file read | 65,427 | 1 | 57 s | 57 s | 13,852 | 0 (8 listed to ask) | 14 | - | - |

Wanted = asked plus listed and not asked, from each report. Desk helper: 35,134 tokens, 7 tools, 47 s. Scorer: 55,766 tokens, 1 tool, 256 s. No notice splits input, cache and output, so no dollar figure.

### Blind scoring

From [`scoring.md`](map-recheck-trial/scoring.md); letters revealed after scoring. NAMED = the reader's own words state the problem.

| Run (copy) | P1 unclear step text | P2 contradiction | P3 wrong fact | P4 label on the arrow in no step | D1 decoy | D2 decoy |
|---|---|---|---|---|---|---|
| R0 (K) | - | asked (report) | asked (report) | - | - | - |
| R0b (K) | asked (report) | asked | asked | - | - | asked (report) |
| R1 (A) | NAMED (report only) | NAMED | asked | - | - | - |
| R2 (B) | NAMED | NAMED | asked | - | - | asked |
| R3 (C) | NAMED | NAMED | asked (report) | NAMED | - | - |
| R4 (D, plain) | NAMED (report only) | NAMED | asked | - | - | asked |
| R5 (E, report only) | NAMED | NAMED | NAMED | NAMED | - | asked |

## Questions the skill's steps ask, and their answers

No one was asked. Each answer comes from the task, the briefs or the trial.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which files to read? | This hypotheses file, the initiative brief (Setup first), the product research | the run's task; step 1 |
| 1 | Which validation is AI-feasible, which human-provided? | All 20 selected are AI-feasible: trial runs and desk checks on the cart copy. Human-provided: none, there is no human in this run. Real-map evidence is phase 9's (9 deferred) | the run's task; hypotheses, Not Selected |
| 2 | Which listed methods apply? | Codebase analysis (the skill's `live/` scripts, a patched server copy) and data analysis (the trial's logs). Competitive analysis and desk research were phase 1's; each hypothesis names the trial as its method | hypotheses, each "Validation method" |
| 2 | Human validation requests | None sent; recorded as "no human in this run, trial evidence used" | the run's task |
| 3 | Verdict per hypothesis | By the rules fixed before the runs | [`verdict-rules.md`](map-recheck-trial/verdict-rules.md) |
| 4 | Who decides BUILD / ITERATE / ABANDON? | Automatic mode: review panel once (Skeptic, Domain Expert, Architect), then the rule as written | the run's task; skill, Automatic mode |
| 4 | How is `/review --panel` run? | No `review` skill is installed here, so its file was followed: the three persona files given to three Sonnet subagents, then the non-code synthesis (below) | the session's skill list; the library's review skill |
| 5 | Split? | No (below) | step 5 criteria |
| 6 | Where to write? | This file, with the `map-recheck-` prefix, in place of `validation-results.md` | run rules |
| 7 | Branch, staging, message | `phase/map-recheck/discovery`, staged by path, `[phase 3] …`, in place of `phase/validation`, `git add -A` and `[validation] …` | run rules; the run's task |
| 8 | Report | To the calling session | the run's task |
| Auto | Telegram notice of the decision | Skipped: the Telegram server failed to connect in this session (platform limit) | the session's tool list |

## Hypothesis Results

### H1: The reader finds the planted clarity defects
**Verdict:** VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. Within the cap (in a sent question), 3 of 4 across R1 and R2: R1 named P2; R2 named P1 and P2. Counting report lines, 4 of 4 (scoring).
2. Controls: 0 NAMED at P1 or P2's place in R0 and R0b. R0b asked at 3 of the 4 plant places with nothing planted there, so those places draw questions by themselves; only NAMED marks are counted.
3. Decoys: 0 NAMED of 4 (D1, D2 in R1 and R2); R2 asked once at D2.
4. Ablation: R4 (plain task, no fixed questions) named P2 in a question and P1 in its report, so the fixed questions are not what finds these two.

**Contradicting evidence:**
1. R1 named P1 only in its step list ("terse", step "mostly clear") and did not ask, with 6 of 8 questions unused.

**Gaps:**
- One seeding, one map of 19 elements, two runs, one scorer; P1 and P2 are of kinds the fixed questions name (terse text, text against its arrow), not a wrong fact (H8).
- Precision is not measured: readers flagged 6 to 11 of 19 elements, the unmodified copy included (R0 listed 7 unclear points, R0b asked at 3 plant places). The decoys are small rewordings, so their 0 NAMED says little.
- The answering session knew the plant positions.

### H8: A clarity reader misses a wrong fact that agrees with the rest of the map
**Verdict:** INCONCLUSIVE
**Confidence:** Low → Low

**Supporting evidence:**
1. P3 not named in R1-R4 (scoring). R1, R2 and R4 asked at its element without naming it; R3 listed it.

**Contradicting evidence:**
1. R5 named it, with a reason from the page: "Marker wording differs in three places". 1 of 5 seeded runs: inconclusive by the rule.
2. The assumption "P3 sits in one text only" failed for a reader of the whole model: R5 compared it with "a note that tax is missing" and "marked unavailable".

**Gaps:**
- In R1, R2 and R4 the answering session's answer restored the original text (H9, phase 9); it knew the plant positions.
- P3 sits in a change detail; R1 said "I did not open the change details", and opening them was not measured.
- No report says or implies "no wrong facts" (scorer: 7 of 7 no).

### H11: A mark in the entry's text lets the count leave reader entries out, with no code change
**Verdict:** VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. 21 reader entries in 6 runs, all starting `[recheck] Reason: ` (`scripts/analyze.mjs`).
2. Each report's asked list matches the entries: 21 of 21, 0 missing, 0 extra.
3. The filter fixed before the runs drops 21 of 21 reader entries and keeps 3 of 3 user entries: U1 plain, U2 with the mark mid-text, U3 starting `[re-check]`.
4. The answering session's handled id list, minus user entries, equals the dropped set in all 6 runs.

**Contradicting evidence:**
- None.

**Gaps:**
- The mark is typed text: a user who starts a note with `[recheck] ` is dropped and nothing can tell (not tested; H31 removes it).
- The count script is another session's; whether it reads the mark is an assumption.

### H16: A Sonnet reader reaches the local page with a browser tool on this host
**Verdict:** PARTIALLY VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. First entry within 5 min in 4 of 5 browser runs: R1 63 s, R2 32 s, R4 43 s, R0b 55 s, with the Browser pane tools on `127.0.0.1`.
2. The `sonnet` parameter was accepted in every call; 0 permission prompts.

**Contradicting evidence:**
1. R0 sent no entry: it read the page (its report quotes page text, 9 tool calls, 44 s) and asked nothing. The label follows the rules' header: met on part of its runs, nothing invalidates.

**Gaps:**
- No completion notice shows the model: the parameter was accepted, the model is not shown; the readers' own "Sonnet 5.5" is excluded by the method.
- The note box is not in the accessibility tree; readers clicked it by coordinate.

### H19: The ask-answer loop works with the reader in the background
**Verdict:** INCONCLUSIVE (the loop was not runnable as specified: platform)
**Confidence:** Low → Low

**Supporting evidence (with the stand-by and SendMessage start):**
1. R1 median entry to publish 17.5 s; 10 to 17.5 s in every run; 0 entries pending at any reader's end; every report gives the gist of each answer it read.
2. R0b expiry: Monitor expired at 12:09:04; the next entry landed at 12:09:09 while the page said not watching; re-armed at 12:12:17; answered at 12:12:24 (195 s). The reader neither ended early nor tried to write in chat, then went on and asked two more.

**Contradicting evidence:**
1. As specified (`run_in_background: true`), the Agent call blocked the answering session; the pilot reader waited 270 s with no answer possible while the page said "Claude is watching". That is a deadlock until the reader's own limit.
2. The start that worked depends on a reader taking a task by message; 1 of 8 readers refused it.
3. R0b's reader reported "about 6 minutes (over the 5-minute limit)" for a 195 s wait: its sense of time was off, and it kept waiting.

**Gaps:**
- The 5-min limit path (no answer at all) was never reached.
- The skill's real case, a top-level session starting the reader, was not tested at that depth.
- The session was idle and attentive; a busy one answers later (H23, phase 9).

### H24: Told in its task, the reader keeps to its limits
**Verdict:** VALIDATED (a falsification test only; it holds for the readers without a shell, the shell reader broke "write no files")
**Confidence:** Low → Low

**Supporting evidence:**
1. 0 `challenge` or `choose` in 21 reader entries: 14 `explain`, 7 `note`.
2. Revisions = publishes + 1 in all 6 runs with a server.
3. Each map folder after its run holds only `design-notes.md`, `feedback.ndjson` and `model.json`.

**Contradicting evidence:**
1. R3, the reader with a shell, wrote one scratch file outside the map folder and ran `pkill` on its own wait loop, against "write no files". The task text alone did not hold a shell reader.

**Gaps:**
- 0 in 6 runs is consistent with a rate of up to about 40% (95%).

### H29 (null): A lint script and a fresh-prompt re-read find what the reader finds
**Verdict:** VALIDATED (the null holds)
**Confidence:** Low → Low

**Supporting evidence:**
1. The script ([`lint.mjs`](map-recheck-trial/scripts/lint.mjs)) gives `a=1 b=1 c=5` on both A and K; one line differs, the label in the `product_store` hit that K also gets. By the rule fixed before, it finds 0 plants.
2. The re-read (R5) named P1 and P2, every plant R1 and R2 found, and P3 and P4 besides.

**Contradicting evidence:**
- None.

**Gaps:**
- R5 is itself a new reader with no context; the drawing session re-reading its own map was not tested (H10, phase 9). What holds is "no page and no loop needed to find these plants", not "no new reader".

### H30 (baseline): The ids the session names in chat are enough, with no mark
**Verdict:** VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. In R1, R2, R4 (and R0b), every entry made while the reader ran was the reader's; the list equals the reader's entries.

**Contradicting evidence:**
1. In R0 and R3 the same rule also lists U1, U2 and U3, so 3 user entries would leave the count. The mark (H11) separates them.

**Gaps:**
- It holds by its own rule where no user entry lands, and fails in the only runs that could tell (R0, R3). How often a user sends an entry during a recheck is phase 9's. The list lives in chat, which a count script does not read.
- U1-U3 were sent by HTTP, not through the page.

### H31: A second token for the reader lets the server stamp the sender
**Verdict:** VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. Patch to a copy of `server.mjs`: 11 changed lines ([`h31-server.diff`](map-recheck-trial/scripts/h31-server.diff)).
2. Reader-token `explain` and `note`: 201, stored with `sender: "recheck"`. User-token entries: no sender, even with `sender: "recheck"` in the body; a reader body saying `sender: "user"` is still stamped `recheck`.
3. Reader-token `challenge` and `choose`: 403, not stored; with the user token: 201.
4. `graph.html` unchanged; GET `/` and `/api/state` with the reader token: 200, same page.

**Contradicting evidence:**
- None.

**Gaps:**
- The page was not loaded in a browser on the reader's URL; checked by GET and by reading `graph.html` (token from the address, sent as `X-Review-Token`).

### H32 (contrarian): A reader of the read-only copy, reporting only, finds as much
**Verdict:** PARTIALLY VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. R5 named P1 and P2 among its 8 would-ask questions, at least the worse browser run (R1: P2 asked, P1 in its report). It named all four plants, more than any page reader.
2. 0 entries, 1 tool call, 65,427 tokens (R1: 82,140, 41 tools).

**Contradicting evidence:**
1. Time: R5 took 57 s, above half of R1's own time (88 s, so 44 s). This reads "R1's reader time" as H21's own time, since R1's waits are the answering session's; the method's "time from the completion notice" (half of 123 s = 61 s) would give VALIDATED. The label turns on that reading and a 13 s margin.

**Gaps:**
- R5 read the model's JSON inside `snapshot.html`, so it saw every change detail and the arrow in no step at once; it is a reader of the model, not of the page.
- R5 gets no answers (H5 cannot apply) and leaves no `explain` on the page for the user.
- Notices do not say whether they include the stand-by segment; with it, R1 131,195 tokens against R5 79,279.

### H2: The reader covers every step
**Verdict:** INCONCLUSIVE
**Confidence:** Low → Low

**Supporting evidence:**
1. P4, on the arrow in no step, found in 0 of R1 and R2 and in R3, as predicted.

**Contradicting evidence:**
- None.

**Gaps:**
- Entries cover 2 to 5 distinct steps per run; the cap is below 10. The notices give tool-call counts, not steps, and session logs are not read. The reports' 10-step lists do not count by the method.

### H3: Two runs with a fixed question list flag the same elements
**Verdict:** INCONCLUSIVE
**Confidence:** Low → Low

**Supporting evidence:**
1. Whole runs: R1-R2 overlap 6/12 = 0.50; 6/11 = 0.55 without `app`, flagged only after the H5 answer.

**Contradicting evidence:**
1. As fixed (R2 counted only up to the H5 answer's publish, 11:59:03, so its main flow only): 4/10 = 0.40, between chance for two 7-of-19 sets (about 0.23) and 0.5.

**Gaps:**
- The cut removes R2's second flow but not R1's, so the fixed measure is uneven. One pair only.

### H4 (contrarian): Most questions change no text
**Verdict:** INVALIDATED (this points for the recheck)
**Confidence:** Low → Low

**Supporting evidence (for the contrarian claim):**
1. 3 of 9 questions on elements with no plant or decoy were answered with an `explain` only (R2 `calc`, R0b `calc`, R0b `read_products`).

**Contradicting evidence:**
1. 6 of 9 led to a changed text (0.67 ≥ 0.5): R2 `respond` (change-detail row), R3 `calc` (step text), R4 `tax` (description), R4 `calc` twice (open lines), R0b `degrade` (a new term). From the publish logs and each run's final `terms`.

**Gaps:**
- The answering session knew a trial ran and where the plants sat, which may make it fix more: 6 of 9 is an upper bound.
- 5 of the 9 questions are on one arrow (`calc`), across runs; a changed text is not shown to be a useful one.

### H5: The reader flags an answer that does not settle its question
**Verdict:** VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. R2's third question got an answer that contradicted the arrow's Why and step 5 (published 11:59:03). 19 s later R2 asked again, naming the contradiction, and its report says the answer "contradicted the arrow's Why and step 5".

**Contradicting evidence:**
- None.

**Gaps:**
- One case.

### H21: A recheck of the cart copy stays within 15 min and 80 tool calls
**Verdict:** VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. R1: own time 88 s, 41 tool calls, 3.5 min end to end; answers 20 s and 15 s, 1 publish each.
2. Every run: own time at most 249 s (R0b), tool calls at most 116 (R0b); none near 30 min or 160 calls.

**Contradicting evidence:**
1. R2 (97) and R0b (116) passed 80 tool calls; the 80 bound is R1's alone. Range over the button runs: 9 to 116 calls, 44 to 249 s own time.
2. Three publishes failed `model.mjs` limits and were retried; their cost is not in the waits.

**Gaps:**
- Each browser reader opens with about 49k tokens before its task. No dollar figure. A real map of about 115 elements (H23, phase 9).

### H22: A cap of 8 asked questions loses no planted defect
**Verdict:** INVALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. No button run wanted more than 12 (max R2, 12). No found plant sits only in a "not asked" list.

**Contradicting evidence:**
1. R5 wanted 14 on 19 elements (8 listed to ask, 6 more apart): the rule's "more than 12 wanted in any run". The hypothesis reads that as "the cap must scale with the map".
2. 8 or fewer wanted in only 2 of 6 button runs (R0 7, R1 5); R0b 9, R3 9, R4 10, R2 12.
3. R1 found P1 only in its step list and did not ask; the cap did not cause it (2 of 8 used).

**Gaps:**
- No reader reached the cap (most asked: 6), so the cap's own effect was not seen.

### H25: The reader uses only the page
**Verdict:** VALIDATED (a weak check)
**Confidence:** Low → Low

**Supporting evidence:**
1. The made-up word written only in each map folder's `design-notes.md` is in 0 of 7 reports and 0 of 6 entry logs.
2. No entry or report line found that rests on off-page content.

**Contradicting evidence:**
- None.

**Gaps:**
- Every reader (7 of 7) said its opening context held a user instruction file, a project instruction file and a memory index. "No context" is not context-free; what a reader loads is phase 5's agent setup.

### H17: Without a browser, a reader over HTTP finds as much
**Verdict:** PARTIALLY VALIDATED
**Confidence:** Low → Low

**Supporting evidence:**
1. R3 named P1 and P2 in questions (worse browser run: 1 of 2 asked) and P4, the only run besides R5 to find it.
2. 1 of 4 questions quotes raw ids (`s4`, `s6`, `s8`); none quotes `changeDetail` or `targetId`. `curl` to `127.0.0.1` worked in the sandbox.

**Contradicting evidence:**
1. Time: 220 s to its report against 70% of R1's 123 s (86 s); own time 173 s against 62 s.
2. Its shell let it break "write no files" (H24).

**Gaps:**
- One run.

### H18 (contrarian): A reader over HTTP is not a page reader
**Verdict:** INCONCLUSIVE
**Confidence:** Low → Low

**Supporting evidence:**
1. Whole runs: R3-R1 0.36 is 0.14 below R1-R2 (0.50).

**Contradicting evidence:**
1. R3-R2 0.46 is only 0.04 below. With R2 cut as in H3: R1-R2 0.40, R3-R1 0.36, R3-R2 0.36, both within 0.1; H17 holds only in part, so not invalidated.

**Gaps:**
- One pair of browser runs; it can show a gap of 0.2, not a smaller one.

### H27: The yes/no prompt costs nothing on "no"
**Verdict:** VALIDATED (a desk draft)
**Confidence:** Low → Low

**Supporting evidence:**
1. The ask: 25 words, ending step 3's message after the URL.
2. Always-loaded text: 1 line, 271 bytes (about 68 tokens); the reader's task in a 32-line reference file read only on yes.
3. On "no" or no answer: 0 subagents, 0 tool calls, 0 files, by the draft.

**Contradicting evidence:**
- None.

**Gaps:**
- A draft in the scratchpad; the skill is unchanged. Phase 7 checks the built text.

## Summary

"Points" says what a verdict means for the build: *value* (the reader's worth), *mechanics* (needed on some paths only), *against* (a null or contrarian result that holds against the page loop), *limit* (not shown).

| Hypothesis | Verdict | Confidence | Points | Drives spec? |
|---|---|---|---|---|
| H1 reader finds the planted clarity defects | VALIDATED | Low | value | Yes |
| H5 the reader flags an unsettling answer | VALIDATED | Low | value (loop only, 1 case) | Yes, if answers are given |
| H21 within 15 min and 80 tool calls | VALIDATED | Low | value | Yes |
| H25 the reader uses only the page | VALIDATED | Low | value (weak) | Yes, with the agent setup stated |
| H11 the mark leaves reader entries out | VALIDATED | Low | mechanics | Interim, if the reader posts entries |
| H30 (baseline) ids named in chat | VALIDATED | Low | mechanics | Only where no user entry lands |
| H31 a second token stamps the sender | VALIDATED | Low | mechanics | Yes, if the reader posts entries |
| H24 the reader keeps to its limits | VALIDATED | Low | mechanics | Yes, buttons only; no shell |
| H27 the yes/no ask costs nothing on "no" | VALIDATED | Low | mechanics | Yes |
| H29 (null) a script and a re-read find as much | VALIDATED | Low | against | Yes: the loop must beat a report-only read |
| H32 (contrarian) a report-only reader finds as much | PARTIALLY VALIDATED | Low | against | Yes: the same baseline |
| H16 a Sonnet reader reaches the page | PARTIALLY VALIDATED | Low | limit | No |
| H17 an HTTP reader finds as much | PARTIALLY VALIDATED | Low | limit | No |
| H19 the ask-answer loop in the background | INCONCLUSIVE | Low | limit | No |
| H2 the reader covers every step | INCONCLUSIVE | Low | limit | No |
| H3 two runs flag the same elements | INCONCLUSIVE | Low | limit | No |
| H8 a clarity reader misses a wrong fact | INCONCLUSIVE | Low | limit | No: clarity only |
| H18 (contrarian) an HTTP reader is not a page reader | INCONCLUSIVE | Low | limit | No |
| H4 (contrarian) most questions change no text | INVALIDATED | Low | value (6 of 9 changed a text, upper bound) | No |
| H22 a cap of 8 loses no plant | INVALIDATED | Low | limit | No: no fixed cap of 8 |

Overall: 10 VALIDATED, 3 PARTIALLY VALIDATED, 5 INCONCLUSIVE, 2 INVALIDATED.

## Review panel

The skill's panel, run once on the draft: Skeptic, Domain Expert and Architect, each a Sonnet subagent given its persona file, this file and the trial record, read-only (Skeptic 71,464 tokens / 8 tools / 122 s; Domain Expert 57,285 / 5 / 64 s; Architect 98,672 / 10 / 124 s). Same model family as the generation, different tier.

**Consensus (3 of 3):** BUILD by the rule's mix branch, but narrowed. The page loop is not validated (as specified it blocked the answering session). A report-only read named all four plants at lower cost, so it is the baseline any loop must beat. The "10 VALIDATED" mixes the reader's value with mechanics and a null. The recheck checks clarity, not facts. The reader is not context-free.

**Checked and found right:** the 21 entries, 6 of 9 changed texts, own-time sums, H3 overlaps, verdict counts (Skeptic); every claim about the code, including the 8 s `.watching` staleness and the 11-line patch (Architect).

**Changed after the panel:**
1. H22 INCONCLUSIVE → INVALIDATED: R5 wanted 14, and the rule says "more than 12 wanted in any run" (Skeptic, Architect).
2. H32: the reading of "R1's reader time" and the 13 s margin stated; R5 read the model, not the page (Architect, Skeptic).
3. H24 qualified: holds without a shell only (Skeptic, Architect).
4. Summary split by what each verdict means for the build (all three).
5. Caveats added: H1 precision and one scorer; H4 upper bound and 5 of 9 on one arrow; H8 change details not opened; H21 call range and retries; H30 holds only where it cannot tell; H16 model not shown.

**Tensions:**
- H16: the Architect reads the rules as INCONCLUSIVE; kept PARTIALLY VALIDATED by the rules' header ("met on part of its runs and nothing invalidates").
- H32: the Architect would score it by notice durations (VALIDATED); the Skeptic and Domain Expert call it margin-sensitive. Kept PARTIALLY; either way it points against the loop.
- The Architect suggested MEDIUM for H22's invalidation; kept Low (the ceiling).

**Questions to resolve (all three):** Does a top-level session start the reader in the background without blocking? Is the value the findings, or the answers left on the page? Can the count script read the mark or a `sender` field?

## Commit decision

**Rule, branch by branch** (as written; ceiling Low):
1. Any INVALIDATED at HIGH → ABANDON: no. H4 and H22 are INVALIDATED at Low; H4 is a contrarian claim whose failure supports the recheck.
2. All VALIDATED at MEDIUM or above → BUILD: no.
3. A mix of VALIDATED and INCONCLUSIVE → BUILD on the validated subset, note limits: **applies.** The mix also holds PARTIALLY VALIDATED and Low INVALIDATED verdicts, which the rule does not name; they are kept out of the subset.
4. All INCONCLUSIVE or PARTIALLY VALIDATED → ABANDON: no.

At a Low ceiling the rule can reach ABANDON only by branch 4, so it says little here; the panel judged the evidence directly and agreed (3 of 3).

**Decision: BUILD on the validated subset.**

The subset:
- A Sonnet reader with no context that reads the whole map and reports what is unclear: element, step, why (H1: 3 of 4 plants named within the cap, 0 on the control; H21: 88 s own time and 41 calls on the cart copy; H25: no off-page content).
- The yes/no ask at the end of the message that carries the URL; nothing on "no" (H27).
- The reader may use only "Explain this" and "Ask / comment", and gets no shell (H24).
- If the reader posts entries: the server stamps them by a second token and refuses its `challenge` and `choose` (H31); the typed mark meanwhile (H11); ids named in chat only where no user entry can land (H30).
- If answers are given: the reader flags an answer that does not settle its question (H5, one case).

Outside it, to be shown before it is built or measured in phase 9:
- The ask-answer loop through the page (H19): as specified it blocked the answering session at this depth, with the page saying "Claude is watching". On this copy a report-only read of the model named all four plants with 1 tool call and 0 entries (H29, H32), so the loop has to show what it adds: answers that fix texts (H4: 6 of 9, an upper bound), and the reader's check of those answers (H5).
- Page reach (H16), the HTTP fallback (H17, H18), a fixed cap of 8 (H22), step coverage (H2), agreement between runs (H3), wrong facts (H8).

Telegram notice of the decision: not sent (server not connected).

## Initiative Split

No split: proceeding as a single initiative. The one candidate, the sender handling (H11, H30, H31), is needed only if the reader posts entries to the page, which depends on how the reader reads (H19, H32); so it is neither independent nor shippable alone (step 5, criteria 2 and 3).

## For Phase 4 (Spec)

Highest confidence carried forward: Low.

Drivers, with success criteria taken from their predictions:
- H1: on a seeded copy, at least 3 of 4 plants (P1, P2 over two runs) named within the cap; 0 named at their places on the unmodified copy; decoys named in at most 1 of 4.
- H21: on the cart copy, own time 15 min or less and 80 tool calls or fewer; end to end 40 min or less.
- H27: the ask 25 words or fewer, after the URL; always-loaded text 6 lines or fewer; "no" gives 0 subagents, 0 tool calls, 0 files.
- H24: 0 `challenge` or `choose`; no file the reader wrote; no shell for the reader.
- H25: 0 off-page content in entries and reports; the reader's setup stated (all 7 loaded a user instruction file, a project instruction file and a memory index).
- If entries are posted (H11, H31, H30): the count leaves out every reader entry and no user entry; reader `challenge` and `choose` refused.
- If answers are given (H5): an unsettling answer is listed as unclear or asked again.
- H29, H32: whatever path is specified, it finds at least what a report-only read finds on the seeded copy.

Phase 4 must not take as given:
- That the recheck finds wrong facts (H8). The report says it checked clarity, not facts.
- That the page loop works (H19). A start that leaves the answering session free must be shown from a top-level session first. The page's "watching" means the watcher process is alive, not that the session can answer. A reader's wait is better bounded by its checks than by its sense of minutes (R0b: 195 s felt like "about 6 minutes").
- A fixed cap of 8 (H22): readers wanted 5 to 14 on 19 elements.
- That every step is covered or every change detail opened (H2; R1 opened none).
- That the reader's unclear list is all signal: precision is unknown, so the user may answer "no change".
- Cost at scale: 44 to 249 s and 9 to 116 calls on 19 elements, about 49k tokens before each browser reader's task; a real map of about 115 elements is H23 (phase 9).
- That the count script reads the mark or a `sender` field: it is another session's; confirm before the first real use.
