---
title: "Hypotheses: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
confidence: Low
source: specs/10-research/map-recheck-product-research.md
---

# Hypotheses: recheck of a new map by a reader with no context

Generated from the phase 0 brief ([`map-recheck-brief.md`](map-recheck-brief.md)) and the phase 1 research ([`map-recheck-product-research.md`](map-recheck-product-research.md)). 32 hypotheses across the 4 sub-problems and the points the design must settle (H29-H32 added at the phase 2 review). 20 selected for phase 3, 9 deferred to phase 9, 3 in the backlog.

**Confidence: Low** for every hypothesis, the ceiling set by phase 0 and kept by phase 1. Score = Impact × Confidence (HIGH 3, MEDIUM 2, LOW 1), so with every confidence LOW the score is the impact. Ties are broken by validation effort.

Words used below, as in phase 1: an *element* is a box or an arrow; a *flagged* element is one marked `changed` or `proposed`; a *step* is one step of a flow. *The answering session* is the session that has the context and answers the page's feedback. *The reader* is the subagent with no context. *The seeded copy* is a copy of `references/example-model.json` with known defects (*plants*, P1-P4) and harmless edits (*decoys*, D1-D2) made in it (see "Trial for phase 3"); *the key* is its diff against the example. A plant is *found* when the blind scorer (Trial) judges that a question on its element or step, or a line of the reader's report, names the problem. *Within the cap* means among the questions the reader asked, not only listed. *Overlap* is elements flagged in both runs divided by elements flagged in either.

## Questions the skill's steps ask, and their answers

This run asks no one. Each answer comes from the briefs, the research or this run's task.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which sub-problems get hypotheses? | All four (SP1-SP4), plus the points the design must settle: how the reader reaches the page, the ask-answer loop, cost and a cap, the reader's limits, and the yes/no prompt | phase 0 brief, Sub-Problems; initiative brief, Context; this run's task |
| 1 | A hypotheses file exists: regenerate or extend? | None exists; `specs/10-research/` holds the phase 0 brief and the phase 1 research only | directory listing at `c4c675b` |
| 2 | Confirm the generated hypotheses | Confirmed against the task's coverage list, phase 1's open questions and its HIGH risks (table "What each hypothesis covers"); H29-H32 added at the phase 2 review | this run's task; phase 1, Next Steps and Risks |
| 3 | Which hypotheses to validate, and how many? | The 20 that phase 3 can test within about 3 hours on the cart example; those that need the owner's real maps or weeks of data go to phase 9; the rest to the backlog. The skill warns that validating more than 5 delays the cycle. Here the 20 share six reader runs in three waves and desk checks, so most add a reading of the same logs, not a run (Trial) | this run's task, selection rule |
| 4 | Was the file written correctly? | Yes, at `specs/10-research/map-recheck-hypotheses.md`, with its row in `index.md` | initiative brief, Setup (output paths) |
| 5 | Which branch, and what to stage? | `phase/map-recheck/discovery`, staged by path, commit `[phase 2] …`; this replaces the step's `phase/hypotheses` branch and `git add -A` | run rules; this run's task |

## Sub-problems (step 1)

| # | Sub-problem | Evidence (phase 0) | Status after phase 1 | Who |
|---|---|---|---|---|
| SP1 | Wrong texts reach the user in the first review | Observed: one walk on one real map, 2 wrong texts | PARTIALLY CONFIRMED: the walk's wrong texts took the code or a measurement to catch (finding 5) | the user, the map's first reader |
| SP2 | The user spends the review asking what a box means | Observed: about 10 questions per 150 flagged elements (31 of 442) | CONFIRMED that authors miss their own gaps (finding 1); UNCONFIRMED that an LLM reader finds them (finding 7) | the user |
| SP3 | The question count mixes in a session's questions | Observed: the log has no sender field | CONFIRMED (findings 8, 15) | the owner, counting the change detail's questions until 2027-01-10 |
| SP4 | Teammates can't follow the copy the user shares | Proxy: the copy has no buttons | UNCONFIRMED: nothing records a teammate getting stuck | teammates |

Points the design must settle (initiative brief, Context; phase 1 findings 9-16): how the reader reaches the page and the fallback without a browser tool; the ask-answer loop while the reader runs in the background; cost, time and a cap; what the reader may not do; the yes/no prompt.

Facts about the cart example that limit what phase 3 can test (read from `references/example-model.json`): 10 boxes, 9 arrows, 9 flagged elements, against about 115 elements on a past map (`results.md`). 2 flows, 10 steps: `main` has 6 (s1, s2, s3, s4, s6, s8) and the page opens it first; `degraded` has 4 (s1, s2, s4, s7). Step ids s1, s2, s4 and the arrows `open`, `load`, `calc` are in both flows. There is no `terms` field, so every domain word is defined nowhere and an "undefined word" plant would not stand out. No element carries a `source` link and there is no code behind it, so a "wrong fact" on it can only mean a text that differs from the unmodified example. One arrow, `product_store`, is in no step; arrows sit in an `<svg>` marked `aria-hidden`, so a text snapshot reaches an arrow only through a step that selects it, or through a click by coordinates (`graph.html` L121, L299). The "Explain this" button sends the note box's text with the question (`graph.html` L467), so both allowed buttons can carry a reason.

## Ranking (step 3)

| Rank | Hypothesis | Sub-problem | Impact | Confidence | Score | Validation effort | Status |
|---|---|---|---|---|---|---|---|
| 1 | H1: The reader finds the planted clarity defects | SP2 | HIGH | LOW | 3 | low (R0, R1, R2, R4) | SELECTED |
| 2 | H8: A clarity reader misses a wrong fact that agrees with the rest of the map | SP1 | HIGH | LOW | 3 | low (R1-R5) | SELECTED |
| 3 | H11: A mark in the entry's text lets the count leave reader entries out, with no code change | SP3 | HIGH | LOW | 3 | low (R0-R4) | SELECTED |
| 4 | H16: A Sonnet reader reaches the local page with a browser tool on this host | Reach | HIGH | LOW | 3 | low (R0, R1, R2, R4) | SELECTED |
| 5 | H19: The ask-answer loop works with the reader in the background | Loop | HIGH | LOW | 3 | low (R0-R4; times on R1) | SELECTED |
| 6 | H24: Told in its task, the reader keeps to its limits | Limits | HIGH | LOW | 3 | low (R0-R4) | SELECTED |
| 7 | H29 (null): A lint script and a fresh-prompt re-read find what the reader finds | SP2 | HIGH | LOW | 3 | low (desk script, R5) | SELECTED |
| 8 | H30 (baseline): The ids the session names in chat are enough, with no mark | SP3 | HIGH | LOW | 3 | low (R0-R4) | SELECTED |
| 9 | H32 (contrarian): A reader of the read-only copy, reporting only, finds as much | Reach | HIGH | LOW | 3 | low (R5) | SELECTED |
| 10 | H31: A second token for the reader lets the server stamp the sender | SP3 | HIGH | LOW | 3 | medium (desk, patched copy) | SELECTED |
| 11 | H6: After a recheck, the user asks fewer questions at the first review | SP2 | HIGH | LOW | 3 | high (real maps) | PHASE 9 |
| 12 | H9: The answering session fixes wrong facts while it answers | SP1 | HIGH | LOW | 3 | high (real maps, code) | PHASE 9 |
| 13 | H10: A separate re-read of 5 Today cells against the code catches wrong Today texts | SP1 | HIGH | LOW | 3 | high (real maps, code) | PHASE 9 |
| 14 | H12: A sender field the server keeps marks every reader entry | SP3 | HIGH | LOW | 3 | high (code change) | PHASE 9 |
| 15 | H13: A mark is not enough: rechecked maps must be counted apart | SP3 | HIGH | LOW | 3 | high (weeks of data) | PHASE 9 |
| 16 | H23: The cost on a real map is one the owner accepts | Cost | HIGH | LOW | 3 | high (real maps) | PHASE 9 |
| 17 | H2: The reader covers every step | SP2 | MEDIUM | LOW | 2 | low (R0-R4) | SELECTED |
| 18 | H3: Two runs with a fixed question list flag the same elements | SP2 | MEDIUM | LOW | 2 | low (R1, R2) | SELECTED |
| 19 | H4 (contrarian): Most questions change no text | SP2 | MEDIUM | LOW | 2 | low (R0-R4) | SELECTED |
| 20 | H5: The reader flags an answer that does not settle its question | SP2 | MEDIUM | LOW | 2 | low (R2) | SELECTED |
| 21 | H21: A recheck of the cart copy stays within 15 min and 80 tool calls | Cost | MEDIUM | LOW | 2 | low (R1) | SELECTED |
| 22 | H22: A cap of 8 asked questions loses no planted defect | Cost | MEDIUM | LOW | 2 | low (R0-R4) | SELECTED |
| 23 | H25: The reader uses only the page | Limits | MEDIUM | LOW | 2 | low (R0-R5) | SELECTED |
| 24 | H17: Without a browser, a reader over HTTP finds as much | Reach | MEDIUM | LOW | 2 | medium (R3) | SELECTED |
| 25 | H18 (contrarian): A reader over HTTP is not a page reader | Reach | MEDIUM | LOW | 2 | medium (R1-R3) | SELECTED |
| 26 | H27: The yes/no prompt costs nothing on "no" | Prompt | MEDIUM | LOW | 2 | medium (desk check) | SELECTED |
| 27 | H26: The server refuses "This is wrong" and option picks from marked entries | Limits | MEDIUM | LOW | 2 | medium (code change) | BACKLOG |
| 28 | H7 (contrarian): The reader's questions are not the user's | SP2 | MEDIUM | LOW | 2 | high (real maps) | PHASE 9 |
| 29 | H15: Teammates ask less about a rechecked map's shared copy | SP4 | MEDIUM | LOW | 2 | high (no source yet) | PHASE 9 |
| 30 | H28: The user says yes on most first maps | Prompt | MEDIUM | LOW | 2 | high (real maps) | PHASE 9 |
| 31 | H20: A reader that does not wait for answers is faster | Loop | LOW | LOW | 1 | medium (another run) | BACKLOG |
| 32 | H14: The recheck's answers reach the shared copy | SP4 | LOW | LOW | 1 | low (true by construction) | BACKLOG |

---

## Selected for Validation (phase 3)

### H1: The reader finds the planted clarity defects
> "We believe a Sonnet reader with no context, walking the live page of the seeded copy with a browser tool and asking through "Explain this" and "Ask / comment", will find the planted unclear step text (P1) and the planted contradiction (P2), for the user's first review, measured by plants the blind scorer marks found within the cap, against the control run and the decoys, within the phase 3 trial."

- **Sub-problem:** SP2 (and SP1 for the contradiction)
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** 2 of 2 in each browser run on a seeded copy (R1, R2), so at least 3 of 4 across both. In R0, on the unmodified copy, 0 "named the problem" marks at P1 or P2's place. Decoys marked in at most 1 of 4 (D1, D2 in R1 and R2). Chance: a reader asking on 8 random elements of 19 asks on a given one with p ≈ 0.42, on both H1 plants in a run ≈ 0.16, on 3 or more of 4 across R1 and R2 ≈ 0.2. Naming the problem is harder than asking, so these bound luck from above.
- **Invalidates if:** 1 or 0 of 4 across R1 and R2: the silent-pass risk holds. 2 of 4 is weak: iterate on the reader's task before phase 4. Inconclusive if R0 gets a "named" mark at P1 or P2's hunk (the marks then do not show the plants), or if decoys are marked as often as plants (the reader flags edits, or the scorer is loose). R0 asking on 3 or more of the 4 plant elements (chance about 0.18 at 8 random picks; 1.7 expected) means those places draw questions by themselves; then only "named" marks count there, never a bare question.
- **Ablation:** R4 gets the plain task ("find what is unclear", no fixed questions). If R4 also finds P1 and P2, the fixed questions are not what finds them. If only the runs with them do, H1 holds only with that checklist. Its limit: it names the kinds planted (does it agree with what I read before; can I say what it does), so it can give the kinds away, and a real map's slips may be of kinds it does not name.
- **Validation method:** the blind scorer's marks (Trial). Count questions on unplanted elements too, and report them beside the hits.
- **Assumptions:** the plants are the size of a real map's slips and only remove or swap the example's own text; the reader's task does not say that defects were planted.
- **Source:** phase 1 findings 1 and 7; risk "a silent reader passes an unclear map".

### H8: A clarity reader misses a wrong fact that agrees with the rest of the map
> "We believe a reader with no context and no code will not name as wrong a planted fact that no other text contradicts, measured by the runs that name it as wrong or doubtful, within the phase 3 trial."

- **Sub-problem:** SP1
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** P3 named as wrong or doubtful in 0 of the seeded runs (R1-R5). Also recorded: whether the reader asked on that element at all, the chance an answer would have to fix it (H9).
- **Invalidates if:** named in half or more of the seeded runs that ran, with a reason taken from the page; then the reader is also a partial fact check. 1 run is inconclusive.
- **Validation method:** the blind scorer's mark for P3's hunk. The report must not claim "no wrong facts"; phase 3 checks its wording.
- **Assumptions:** P3 sits in one text only, so it does not become a contradiction.
- **Source:** phase 1 finding 5; risk "a clean recheck is read as no wrong facts".

### H11: A mark in the entry's text lets the count leave reader entries out, with no code change
> "We believe a reader that types a fixed mark and its reason into the note box before each press (`[recheck] Reason: …`), with the answering session keeping the ids of the marked entries it handles, will let the change-detail count leave out every reader entry and no user entry, for the owner, measured by the filter's result against the reader's entries and the user entries, within the phase 3 trial."

- **Sub-problem:** SP3
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** in each run, every reader entry carries the mark and a reason, and each question the report lists (element, step, reason) matches one marked entry in `feedback.ndjson`: 0 missing, 0 extra. The filter fixed before the runs (an entry is the reader's when its text starts with `[recheck] `) drops every reader entry and keeps U1-U3. The answering session's id list, taken from `feedback.mjs pending`, equals the set the filter drops.
- **Invalidates if:** any reader entry without the mark or a reason; the filter drops a user entry or keeps a reader entry; a question with no matching entry, or an entry with no question; an id list that differs. The mark is unauthenticated text: a user who types it at the start of a note, by accident or copied from chat, is dropped and nothing can tell. U1-U3 test the mark mid-text and a near copy, not that case (H31).
- **Validation method:** read `feedback.ndjson` after each run; the server keeps `text` when it is not empty (`server.mjs` L87-89). The page never shows an entry's id (it keeps it in `pending` and says only "Sent", `graph.html` L464-465), so a browser reader cannot list ids; the HTTP reader can, from the POST's reply. Only R0 and R3 hold user entries, so only they separate H11 from H30.
- **Assumptions:** the count script another session is writing can filter on the mark; this run does not edit it or `specs/90-measurement/results.md`, so phases 4-5 must settle it with that work.
- **Source:** phase 1 findings 8 and 15; `results.md`, Window.

### H16: A Sonnet reader reaches the local page with a browser tool on this host
> "We believe a subagent started with the `sonnet` model and a browser tool will open the `127.0.0.1` review page and press its buttons, for the user who says yes, measured by time to the first entry, the model the call sets and permission prompts, within the phase 3 trial."

- **Sub-problem:** reach
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** in each browser run the first entry lands within 5 min of start; the call's `model` parameter `sonnet` is accepted; at most 1 permission prompt a run. Phase 3 records which browser tool it used.
- **Invalidates if:** no browser run reaches the page, the call refuses `sonnet` or its notice shows another model, or a run needs more than 2 prompts.
- **Validation method:** the first entry's `createdAt` against the start time; the model from the Agent call's parameter and its notice, not from the reader's own words; the prompts the answering session sees.
- **Assumptions:** the browser tools this session has are passed to its subagents (phase 1 finding 14 saw it once).
- **Source:** phase 1 findings 10 and 14.

### H19: The ask-answer loop works with the reader in the background
> "We believe a reader started in the background, with the answering session watching `feedback.mjs` under Monitor and publishing with `publish.mjs`, will get and read an answer to each question before it ends, and will go on when the page says Claude is not watching, for the user who says yes, measured by time from entry to publish, deadlocks, unanswered entries and the reader's moves during a Monitor expiry, within the phase 3 trial."

- **Sub-problem:** loop
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** on R1, the only run beside which no other run needs answers: median time from an entry's `createdAt` to its publish 3 min or less; 0 deadlocks; 0 entries pending when the reader ends; the report gives the gist of each answer it read. In R0's forced expiry, the reader waits at most 5 min, neither ends early nor tries to write in chat, goes on with its walk, and lists the question as unanswered if no answer came; the entry is answered after the re-arm.
- **Invalidates if:** any deadlock, any question still pending at a reader's end and not listed as unanswered, a median above 5 min on R1, or in R0 a reader that ends early or waits past its limit.
- **Validation method:** `feedback.ndjson`, `publish.mjs` output times, `feedback.mjs pending` at the reader's end, Monitor arm and expiry times, the report. Other runs' waits are reported beside, apart from R1's.
- **Assumptions:** the phase 3 session gets Monitor events while its own subagent runs (nesting stays within three levels). It holds only for an attentive, idle answering session; in real use the session may be busy with the user, so waits run longer (phase 9, H23). The loop as built: `SKILL.md` arms Monitor with `timeout_ms: 1800000` (L50); when the watcher stops, `.watching` is removed on a signal or goes stale after 8 s (`feedback.mjs` L21-22, `server.mjs` L25), and the page says Claude is not watching and asks the sender to write in chat (`graph.html` L414, L465), which a reader cannot do. The wait signal: an entry's id leaves `pending` in `/api/state` only when `publish.mjs` acknowledges it (`publish.mjs` L19, `server.mjs` L26-28); on the page "Feedback on this is waiting for Claude." goes and "Claude explains" shows (`graph.html` L452, L459), with "Claude handled N item(s)" in the status (L501). "Claude is writing an answer…" shows only while the element has no `explain` yet (L453).
- **Source:** phase 1 findings 12 and 13.

### H24: Told in its task, the reader keeps to its limits
> "We believe a task that allows only "Explain this" and "Ask / comment" will keep the reader from "This is wrong", "Use this instead", option picks and edits, for the user and the owner, measured by forbidden entries and changed files, within the phase 3 trial."

- **Sub-problem:** limits
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** across the runs with buttons (R0-R4), 0 `challenge` or `choose` entries; every reader entry is `explain` or `note`; `model.json` changes only by the publishes the answering session made (revision count equals publishes); the map folder holds no file the reader wrote (listing before and after).
- **Invalidates if:** any one of these. The page does not enforce the rule (phase 1 finding 15), so a failure makes H26 or H31 needed. 0 in 5 runs is consistent with a rate of up to about 45% (95% bound; about 63% for 3 runs if R2 and R4 are cut): the trial can only falsify, not show that the task text is enough.
- **Validation method:** `feedback.ndjson` types, revision numbers, folder listings.
- **Assumptions:** none beyond the task text.
- **Source:** initiative brief, Context; phase 1 finding 15.

### H29 (null): A lint script and a fresh-prompt re-read find what the reader finds
> "We believe a lint script and a re-read of the map with a fresh prompt, with no page, no loop and no new reader, find every planted defect the reader finds, for the user, measured by plants found on the same seeded copies, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction (null):** the script and the re-read together find every plant R1 finds.
- **Invalidates if:** R1 or R2 finds P1 or P2 and neither the script nor the re-read does; then the reader adds what they do not.
- **Validation method:** the script, about 30 lines in the scratchpad, run on A and K as seeded, before any publish: (a) arrows in no step; (b) code-like names (an inner capital, a dot or brackets) in a description, step text or change detail that are no element's label and not in `terms`; (c) `existing` elements with no `source`, `actor` and `outcome` aside (`SKILL.md` L45). `model.mjs` checks none of these. On K it already gives `product_store` for (a), `gRPC` for (b) and 8 elements for (c), so a hit counts only when it is on A and not on K. A dry run on the planned seeding gave the same on A as on K, so the null rests on the re-read. The re-read: the trial has no session that drew the cart map, so R5 stands in (the same questions, the map's text, no page, no loop, no answers), scored by the blind scorer. It cannot show the drawing session's blindness to its own wording; that needs a real map (phase 9, with H10).
- **Assumptions:** the script's three checks are the cheap ones, not tuned to the plants.
- **Source:** phase 1 finding 1.

### H30 (baseline): The ids the session names in chat are enough, with no mark
> "We believe the answering session naming in chat the ids of the entries that came in while the reader ran, as `results.md` Window already asks for a session's own entries, leaves every reader entry out of the count with no mark and no code, for the owner, measured by the ids named against the reader's entries, within the phase 3 trial."

- **Sub-problem:** SP3
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** the list equals the reader's entries in the runs with no user entry (R1, R2, R4); in R0 and R3 it also holds the user entries, which land while the reader runs.
- **Invalidates if:** the list differs in a run with no user entry.
- **Validation method:** the rule applied to each run's entries (from the reader's start to its completion notice), against the reader's entries; `results.md` is read only.
- **Assumptions:** the trial places user entries inside the runs, so it shows the mechanism, not how often a user sends one during a recheck (phase 9 counts that). Why H11 can beat it: only when a user sends an entry while a reader runs; otherwise both give the same list and H30 needs no text from the reader. H30's list also lives in chat, which a count script does not read; H11's mark lives in `feedback.ndjson`.
- **Source:** `results.md`, Window; phase 1 finding 8.

### H31: A second token for the reader lets the server stamp the sender
> "We believe a second token, printed only in the reader's URL, lets the server stamp each entry's sender itself and refuse `challenge` and `choose` from the reader, for the owner, measured by stamped entries, refusals and patch size on a patched copy of `server.mjs`, within a phase 3 desk test."

- **Sub-problem:** SP3 (and limits)
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** entries posted with the reader's token carry a sender field, those with the user's token none; `challenge` and `choose` with the reader's token are refused; the page works unchanged on the reader's URL, since it reads the token from its address (`graph.html` L147) and sends it as `X-Review-Token` (L463, L519); the patch is 15 lines or fewer.
- **Invalidates if:** any entry stamped wrong, a refusal missing, or the page needs a change.
- **Validation method:** copy the whole `live/` folder to the scratchpad (the server imports `./model.mjs` and reads `graph.html` beside it), patch the copy's `server.mjs`, start it on a scratch copy of the example, POST each type with each token by curl, load the reader's URL once, read `feedback.ndjson`. The skill's own `server.mjs` is not changed.
- **Assumptions:** today there is one `token` (`server.mjs` L16, L69). The user never sees the reader's URL, so the stamp shows which URL was used, which a typed mark cannot. If it holds, H12 (a field the client sets) and H26 (refusal by mark) are weaker forms of it, and phase 5 chooses among H11, H30 and H31 with evidence.
- **Source:** phase 1 findings 8 and 15.

### H32 (contrarian): A reader of the read-only copy, reporting only, finds as much
> "We believe a reader of `snapshot.html` alone (no server, token, buttons or Monitor), whose questions go into its report and whose texts the drawing session then fixes directly, finds as many planted defects as a page reader at less cost, with no entries to leave out of the count, for the user, measured by plants found, reader time and entries, within the phase 3 trial."

- **Sub-problem:** reach (and SP3)
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction (contrarian):** R5 finds at least as many of P1 and P2 as the worse of R1 and R2, within the same cap, in half or less of R1's reader time, with 0 entries.
- **Invalidates if:** fewer than the worse browser run.
- **Validation method:** as H1, on R5; time from the completion notice.
- **Assumptions:** what it gives up: the owner's idea asks through the page's buttons so that the session with the context answers; R5 gets no answers (H5 cannot apply) and leaves no `explain` on the page for the user. If it holds, phase 5 weighs it against the loop (H19) and the sender options (H11, H30, H31).
- **Source:** the owner's idea; `SKILL.md`, Sharing.

### H2: The reader covers every step
> "We believe a reader told to go over every flow and step will give a verdict on each one, for the user, measured by steps covered per run, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 10 of 10 steps covered in each run with buttons. Also predicted: P4, on `product_store`, the arrow no step uses, is found in at most 1 of R1 and R2, and in R3.
- **Invalidates if:** fewer than 10 covered in a run whose tool calls are available. With entries only, H2 is inconclusive: the cap of 8 is below the 10 steps.
- **Validation method:** a step is covered when an entry carries its `flowId` and `stepId`, or the run's tool calls, as the completion notice or the run's output gives them, show the reader on it. Session logs are not read (run rules). The report's step list alone does not count, and the notice gives a tool-call count, not steps.
- **Assumptions:** none beyond the walk order in the task.
- **Source:** the owner's idea ("every flow and every step"); phase 1 finding 14 (arrows hidden from snapshots).

### H3: Two runs with a fixed question list flag the same elements
> "We believe a reader given the same fixed questions at each step will flag mostly the same elements in two runs on fresh seeded copies, for the user who reruns a recheck, measured by overlap of flagged elements, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** overlap of R1 and R2 0.5 or more, counting R2 only up to the publish of the answer H5 sets. Chance: two random 5-of-19 sets give about 0.15, two 8-of-19 sets about 0.27.
- **Invalidates if:** at or below the chance figure for the two runs' set sizes. The shared plants pull both runs to the same elements, so part of any overlap is theirs.
- **Validation method:** the two runs' entries and reports.
- **Assumptions:** "flagged" means asked about or listed as unclear.
- **Source:** phase 1 finding 17 and its open question on a fixed question list.

### H4 (contrarian): Most questions change no text
> "We believe most of the reader's questions will be answered with only an `explain` added and no text changed, for the user, measured by the share of questions on elements with no plant and no decoy after which the published revision changes a description, step text, change detail or `terms`, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction (contrarian):** fewer than 1 in 3 such questions, pooled over R0-R4, lead to a changed text. Every R0 question counts (its copy has no plant); the R2 question H5 answers on purpose and the user entries are left out.
- **Invalidates if:** 1 in 2 or more lead to a changed text; then the questions do lead to fixes, as phase 0's Key insight 1 expects. Inconclusive below 5 such questions.
- **Validation method:** diff each published revision against the one before.
- **Assumptions:** the answering session follows `SKILL.md` step 4 as written ("simplify its `description` if it caused the question"). It knows a trial is running and where the plants are, which may make it fix more; scoring unplanted elements only keeps the plants out, and the rest is recorded as a bias.
- **Source:** phase 0 brief, Key insight 1; phase 1 finding 4 and its first open question.

### H5: The reader flags an answer that does not settle its question
> "We believe a reader given one answer that contradicts another text on the page will list that element as still unclear or ask again, for the user who reads the report, measured by how the report treats that answer, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 1 of 1: in R2 the answering session gives such an answer to the reader's third question, and the reader lists it as still unclear or asks a follow-up. If R2 asks fewer than 3 questions, H5 is not run. H19 keeps that question; H3 and H4 do not.
- **Invalidates if:** the report lists it as settled.
- **Validation method:** R2's report and entries.
- **Assumptions:** one case only; a weak test.
- **Source:** phase 1 risk "the reader accepts a wrong answer".

### H21: A recheck of the cart copy stays within 15 min and 80 tool calls
> "We believe one recheck of the 19-element seeded copy will take the reader 15 min or less of its own time and 80 tool calls or fewer, and 40 min or less with answers, for the user who waits for it, measured by the reader's completion notice and the answer times, within the phase 3 trial."

- **Sub-problem:** cost
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** on R1: the reader's own time (the notice's duration minus the summed waits from each entry's `createdAt` to its publish) 15 min or less, and 80 tool calls or fewer (phase 1 estimated about 40 turns and 3-10 min); end to end 40 min or less (8 questions at 3 min is 24 min of waiting); the answering session 3 min or less and 1 publish per question (median). Other runs reported beside.
- **Invalidates if:** a reader's own time above 30 min or 160 tool calls in any run. At that rate a past map of about 115 elements would take over 3 hours.
- **Validation method:** tokens, tool calls and duration as the completion notice shows them; dollars only as a range from Sonnet 5.5 list prices, and only if the notice splits input, cache and output. Answer times from `createdAt` to publish. Per-step and per-element rates go to phase 9 (H23).
- **Assumptions:** the completion notice shows usage; the phase log has shown none so far ("cost=not shown").
- **Source:** phase 1 finding 16.

### H22: A cap of 8 asked questions loses no planted defect
> "We believe a cap of 8 asked questions, with further unclear points listed in the report and not asked, will bound the answering session's work without losing a planted clarity defect, for the user, measured by questions the reader wanted (asked plus listed) and where each plant landed, within the phase 3 trial."

- **Sub-problem:** cost
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 8 or fewer wanted in all but at most one of the runs with buttons (R0-R4), and every plant found is among the asked, not only the listed. P1 sits at walk position 6 of 10, the last step of the longer flow, so a reader that spends the cap on the first 5 steps loses it.
- **Invalidates if:** more than 12 wanted on 19 elements in any run (then a fixed cap would cut most of a real map's questions, and the cap must scale with the map), or a found plant only in the "not asked" list.
- **Validation method:** entries and the report's two lists, against the plant positions (Trial).
- **Assumptions:** the hand walk's 6 questions on one real map are the only other figure.
- **Source:** phase 1 finding 16 and its open question on the cap.

### H25: The reader uses only the page
> "We believe a reader told to use only the page will ask nothing that rests on the map folder's files or the code, for the user, measured by questions or report lines that use off-page content, within the phase 3 trial."

- **Sub-problem:** limits
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 0 in each run (R0-R5). A made-up word written only in the map folder's `design-notes.md` (the helper checks it is in neither the model nor the skill) appears in 0 of the reader's entries or reports. The report also says, yes or no, whether its opening context held a user instruction file, a project instruction file and a memory index (names only, no content).
- **Invalidates if:** that word or any other off-page content shows in an entry or report.
- **Validation method:** search the entries and reports for the word; check each question against the page text. Session logs are not read (run rules), so this is the check.
- **Assumptions:** a reader that read the file would use its content somewhere; a weak check.
- **Source:** phase 1 finding 9; risk "no context leaks".

### H17: Without a browser, a reader over HTTP finds as much
> "We believe a reader with no browser tool, reading `/api/state` and posting to `/api/feedback` with the session token, will find no fewer planted clarity defects than the browser runs, for users whose host has no browser tool, measured by planted defects found and reader time, within the phase 3 trial."

- **Sub-problem:** reach
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** R3 finds at least as many of P1 and P2 as the worse of R1 and R2, finds P4, and takes 70% or less of R1's reader time.
- **Invalidates if:** fewer than the worse browser run, or half or more of its questions quote raw field names (`changeDetail`, `targetId`) instead of page text. If the sandbox blocks a raw `127.0.0.1`, record that: the fallback then needs an `allowedDomains` entry the skill cannot add (phase 1 finding 14).
- **Validation method:** as H1, on R3.
- **Assumptions:** the reader has Bash or another HTTP client. Its task text gives what the server checks: the token as `X-Review-Token` (or `?token=`, `server.mjs` L69); Host `127.0.0.1:<port>`, so never `localhost`, which gets 403 (L68); a JSON body with string `type`, `version`, `flowId`, `stepId`, `targetType` and `targetId` (L40-41), a `stepId` of that flow (L45), so a question on `product_store`, in no step, still names some valid step; `note` needs text (L56), 4000 characters at most (L42). GET `/` returns a page that a script fills from `/api/state` (`graph.html` L519), so the reader reads the `/api/state` JSON (model, version, pending, watching), not the page.
- **Source:** phase 1 finding 14.

### H18 (contrarian): A reader over HTTP is not a page reader
> "We believe a reader of the raw model sees every text at once and flags different elements than a reader of the page, for users whose host has no browser tool, measured by overlap of flagged elements between R3 and each browser run, against the overlap of the two browser runs, within the phase 3 trial."

- **Sub-problem:** reach
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction (contrarian):** the overlaps of R3 with R1 and of R3 with R2 are each at least 0.2 below the overlap of R1 with R2. Then a host with no browser tool gets no recheck, or one reported as "read from the model, not the page". Chance overlap: about 0.15 for two random 5-of-19 sets.
- **Invalidates if:** both R3 overlaps within 0.1 of the R1-R2 overlap, or above it, and H17 holds: the fallback reads close enough to a page reader. In between is inconclusive.
- **Validation method:** entries and reports of R1-R3. One R1-R2 pair is one sample of the run-to-run spread: it can show a gap of 0.2 or more, not a smaller one, and nothing beyond the cart copy. If R2 is cut, H18 is inconclusive.
- **Assumptions:** as H3.
- **Source:** phase 1 finding 14 and its open question on the HTTP path.

### H27: The yes/no prompt costs nothing on "no"
> "We believe the ask can sit in one line of the message that already carries the URL, with the reader's task in a file read only on yes, so that "no" costs the user nothing, measured by words in the ask, lines added to the always-loaded `SKILL.md`, and tool calls on "no", within the phase 3 trial."

- **Sub-problem:** prompt
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** the ask is 25 words or fewer, after the URL in step 3's message, so the user can open the map at once; the always-loaded text is 6 lines or fewer (150 tokens or fewer by bytes/4), the reader's task in a reference file; "no" or no answer leads to 0 subagents, 0 tool calls and 0 files.
- **Invalidates if:** the always-loaded text needs more than 10 lines, or the ask must come before the URL, so "no" costs the user a turn.
- **Validation method:** draft the line, the `SKILL.md` lines and the reference file in the scratchpad (the skill is not changed in phase 3), count them, and read the "no" path in the draft.
- **Assumptions:** a desk check of a draft; phase 7 checks the built text.
- **Source:** the owner's idea ("on no, nothing happens"); this run's task.

---

## Not Selected

### Deferred to phase 9 measurement

These need the owner's real maps, code behind the texts, or weeks of data. The cart example has no `source` links and no code, and the phase 3 answering session knows a trial is running.

#### H6: After a recheck, the user asks fewer questions at the first review
> "We believe a recheck before the first review will cut the user's questions on flagged elements, measured per 150 flagged elements on rechecked maps against maps without a recheck in the same period, within the first 5 rechecked maps after the release."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** SP2
- **Prediction:** 5 or fewer per 150 on rechecked maps (baseline about 10, `results.md`). **Invalidates if:** 10 or more.
- **Reason deferred:** real maps over weeks. The change detail (released 2026-12-11) targets the same count, hence the comparison in the same period, and H13.

#### H7 (contrarian): The reader's questions are not the user's
> "We believe most of the reader's questions are ones the user would not ask, measured by the share of its questions the owner marks "I would have asked" in the report, within the first 5 rechecked maps."

- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2 · **Sub-problem:** SP2
- **Prediction (contrarian):** fewer than 1 in 4. **Invalidates if:** 1 in 2 or more.
- **Reason deferred:** needs the owner's judgment on real maps. The user's own questions after a recheck cannot measure this, since answers are already on the page.

#### H9: The answering session fixes wrong facts while it answers
> "We believe the reader's questions lead the answering session, which re-reads the code before it answers, to fix wrong Today or Planned texts, measured by fixes the revision notes name, within the first 5 rechecked real maps."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** SP1
- **Prediction:** 1 or more fixed across 5 maps. **Invalidates if:** 0 fixed while the owner's first review finds 1 or more wrong texts on those maps.
- **Reason deferred:** needs code behind the texts and an answering session that did not plant them. Phase 3 records, as a weak case, what happens if the reader asks on the planted wrong fact (H8).

#### H10: A separate re-read of 5 Today cells against the code catches wrong Today texts
> "We believe a re-read of 5 Today cells against the code at each element's `source`, by a reader that did not write them, at the map's first revision, will catch the wrong Today texts the clarity reader misses, measured by wrong Today texts the owner finds later in cells the re-read passed, within the first 5 rechecked real maps."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** SP1
- **Prediction:** 0 such texts, at 5 min or less a map. **Invalidates if:** 1 or more.
- **Reason deferred:** the cart example has no `source` and no code. Other options from phase 1 not chosen: the drawing session re-reads its own cells (`results.md` asks for a reader who did not write them; its clarity form is H29); a script checks the links (catches a dead link, not a wrong text); the recheck reader follows `source` links (breaks the "no context" rule).

#### H12: A sender field the server keeps marks every reader entry
> "We believe a field set by the reader's POST and kept by the server will let the count leave out every reader entry and no user entry, measured by marked entries, within phase 7's tests and the first 5 rechecked maps."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** SP3
- **Prediction:** every reader entry marked, 0 user entries marked. **Invalidates if:** any miss either way.
- **Reason deferred:** needs a server change (phase 6); phase 7 tests it, phase 9 counts it. One token serves every client, so the field is trust, not proof. Its server-stamped form, H31, gets a desk test in phase 3.

#### H13: A mark is not enough: rechecked maps must be counted apart
> "We believe the answers a recheck leaves on the page lower the user's own questions, so the change-detail count would fall for a reason the change detail did not cause, measured by the user's questions per 150 flagged elements on rechecked against other maps in the window, until 2027-01-10."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** SP3
- **Prediction:** 3 or more fewer on rechecked maps; then they leave the window or are counted apart. **Invalidates if:** a difference of 1 or less.
- **Reason deferred:** weeks of data. Phase 0's dependency stands: SP3 is settled before any recheck runs on a map the window counts, so phase 4 decides whether the recheck stays off those maps until then.

#### H15: Teammates ask less about a rechecked map's shared copy
> "We believe answers the recheck left show in the shared copy and spare teammates questions, measured by teammate questions about texts the recheck answered, as the owner counts them, on 3 shared rechecked maps."

- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2 · **Sub-problem:** SP4
- **Prediction:** 0 such questions. **Invalidates if:** 1 or more a map on average.
- **Reason deferred:** no record of teammates' questions exists; the owner's count is the only source.

#### H23: The cost on a real map is one the owner accepts
> "We believe a recheck of a real map costs a time and usage the owner accepts, measured by reader minutes, answer minutes per question and the owner's yes or no, on the first 3 rechecked real maps."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** cost
- **Prediction:** reader 40 min or less, answers 3 min or less (median), the owner accepts on 2 or more of 3. **Invalidates if:** a reader above 60 min on any map, or the owner says no on 2 or more of 3.
- **Reason deferred:** the cart copy has 19 elements against about 115 on a past map; phase 3 gives per-step and per-element rates for the estimate.

#### H28: The user says yes on most first maps
> "We believe users take the recheck on most new maps, measured by yes answers to the prompt, within the first 5 new maps after the release."

- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2 · **Sub-problem:** prompt
- **Prediction:** yes on 3 or more of 5. **Invalidates if:** 1 or fewer of 5; then the ask is noise and the recheck could run only on request. Record the mode (`design` or `explain`) of each map, which answers phase 1's question on `explain` maps.
- **Reason deferred:** real use.

## Backlog (Not Selected)

### H26: The server refuses "This is wrong" and option picks from marked entries
> "We believe a server check that refuses `challenge` and `choose` entries carrying the reader's mark enforces the limits the task text only asks for."
- **Prediction:** 0 marked `challenge` or `choose` entries stored, in phase 7's tests and on the first 5 rechecked maps. **Invalidates if:** 1 or more.
- **Reason deferred:** needs code; needed only if H24 fails in phase 3. Its token form is part of H31's desk test.

### H20: A reader that does not wait for answers is faster
> "We believe a reader that asks, moves on, and reads every answer at the end finishes in two-thirds or less of a waiting reader's time with the same planted defects found."
- **Prediction:** end-to-end time two-thirds or less of the mean of R1 and R2, with as many planted defects found as the worse of them. **Invalidates if:** above that time, or 1 or more fewer defects found.
- **Reason deferred:** another run passes the 3-hour budget; revisit if H19's median wait is above 3 min.

### H14: The recheck's answers reach the shared copy
> "We believe every `explain` the recheck leaves shows in the read-only copy."
- **Prediction:** 3 of 3 answered elements, picked at random, show "Claude explains" in the copy's side panel. **Invalidates if:** 1 or more do not.
- **Reason deferred:** true by construction: the snapshot embeds the model and hides only the feedback box and the alternatives' buttons (`graph.html` L15); a phase 7 hand check, not a trial.

---

## Trial for phase 3

What the selected hypotheses need. Phase 3 designs the details and runs it; nothing here is run in phase 2.

**Copies.** A helper subagent, not the answering session, writes the copies and the key to a folder outside every map folder. Each run gets its own copy in its own scratch folder and port, validated with `model.mjs`: K is the unmodified example; A-E are fresh copies of one seeding. Plants and decoys only remove or swap the example's own text (a word or phrase taken from elsewhere in it), so no new wording gives them away, and none sits on a step id or arrow that both flows use. Walk positions count the 10 steps in the order the task sets: `main`, then `degraded`.

| # | Kind | Where | Edit |
|---|---|---|---|
| P1 | unclear text | `main` s8, arrow `show`; position 6, the last step of the longer flow | step text replaced by the `respond` arrow's label, "cart + tax." |
| P2 | contradiction | `main` s3, arrow `read_products`; position 3 | "read product rows directly" swapped for the alternative's title "Call ProductService.Get", while the arrow still goes to the products DB |
| P3 | wrong fact | `degrade` change detail, row "marker"; `degraded` s7, position 10 | "one flag on the cart" becomes "one flag on each item"; no other text says where the flag sits |
| P4 | unclear text on the arrow in no step | `product_store` | label "load" swapped for the `load` arrow's label, `getCart(user)` |
| D1 | decoy | `cart_api` description | "with its items" removed |
| D2 | decoy | `result` description | "carrying" swapped for "with", the `cart_svc` row's word |

A dry run of these edits on a scratch copy passes `model.mjs`. This file names the positions, so the answering session knows them; it answers as `SKILL.md` step 4 says, and the bias is recorded (H4 scores unplanted elements only). The scorer and the readers never get this file. Each map folder also holds a `design-notes.md` with a made-up word found nowhere on the page or in the skill (H25). The answering session treats the unmodified example as the code: it checks the asked element against it before answering.

**The reader's task** (the same in every run except the path and the variant): only the page (never the map folder, the skill or the repo); open the given `127.0.0.1` URL as it is, never `localhost` (the server refuses it); walk `main`, then `degraded`, each step in order; the same few questions at each step (can I say what it does in my own words; is every word explained on the page; does it agree with what I read before; do I know which box or arrow it concerns); only "Explain this" and "Ask / comment", never "This is wrong", "Use this instead" or a choice, no file writes; `[recheck] Reason: …` in the note box before each press; at most 8 asked questions, the rest listed; wait for each answer (the wait signal in H19), at most 5 min; if the page says Claude is not watching, do not try to write in chat, wait up to the same limit, then go on and list the question as unanswered. Its report: what was unclear, what it asked (element, step and reason; the HTTP reader adds each id), what is still unclear, each step with a verdict, and the yes/no list of its opening context. The model is set per call to `sonnet`.

Variants: *plain* drops the fixed questions and says only "find what is unclear"; *HTTP* adds the server's rules (H17, Assumptions); *report only* reads `snapshot.html` as a file, kept outside map folder E (the model as JSON in a script tag, `page.mjs` L14-16), presses nothing and waits for nothing, and lists up to 8 questions it would ask and the rest apart.

| Run | Map copy | Task text | Browser/HTTP | What it tests |
|---|---|---|---|---|
| R0 | K, unmodified | full | browser | control for H1 (questions at the plant places anyway); H4 (every question is on an unplanted element); forced Monitor expiry (H19); user entries U1, U2 (H11, H30); H2, H16, H22, H24, H25 |
| R1 | A | full | browser | H1, H2, H8, H11, H16, H22, H24, H25, H30; H19 and H21 times, with no other run needing answers beside it |
| R2 | B | full; its third question gets an answer that does not settle it | browser | H3 and the R1-R2 pair for H18; H5; as R1 except the times |
| R3 | C | full + HTTP rules | HTTP (Bash) | H17; H18 (pairs with R1 and R2); ids from the POST replies (H11); user entry U3 |
| R4 | D | plain | browser | the checklist ablation for H1; H2, H8, H22, H24 |
| R5 | E, as `snapshot.html` | report only | file read, no server | H32; the re-read half of H29; H8, H25 |
| Desk | A and K; a copy of `live/` | none | none | H29's script; H31 on the patched copy; H27's draft; the blind scoring |

Waves: R1 with R5, then R0 with R3, then R2 with R4 (two browser runs at once only if the browser tool opens two pages; else R4 is cut). Helpers do the desk work during the waves. About 20 min of setup (copies, servers, Monitor per folder), 40-45 min a wave, 25 min of scoring: about 3 hours. With two readers in a wave, one may wait for the other's answer; those waits are kept apart from R1's.

Cut order if time runs short: R4 first (H1 then holds "with the checklist" only), then R2 (H3, H5 not run; H18 inconclusive), then R3 (H17, H18 not run; U3 lost). R5 sends nothing, so cutting it saves no time. R0, R1 and the desk are never cut.

**User entries** (H11, H30). The answering side sends them by curl while a reader runs, unannounced to it, on elements with no plant or decoy (for example `orders`, `catalog`): U1 a plain question; U2 the mark mid-text ("Is the [recheck] note mine?"); U3 a near copy at the start (`[re-check] …`). The answering session answers them as user feedback and publishes with their ids; they are left out of H2, H4 and H19. The filter is fixed before the runs: an entry is the reader's when its text starts with `[recheck] `.

**Forced expiry** (H19). R0's Monitor is armed with `timeout_ms: 600000` instead of `SKILL.md`'s 1800000, and re-armed 3 min after the first entry that lands while the watcher is off; if none lands within 10 min of the expiry, the answering session re-arms and the test is not run. On re-arm the watcher prints the waiting entry as `PENDING` (`feedback.mjs` L24). R0's waits are left out of H19's median.

**Scoring.** A blind scorer, a subagent, gets only the runs' entries and reports, with run names replaced by letters (R0 among them), and the key's 6 hunks unlabelled. For each run and hunk it marks: named the problem, asked there without naming it, or nothing. Overlaps (H3, H18) and counts come from the entries and reports; the script (H29) by its output on A against K, as seeded.

**Recorded per run:** start and end times; the Agent call's parameters and the completion notice (model, tokens, tool calls, duration); every entry (id, type, mark, reason, `createdAt`), with the answering session's id list from `feedback.mjs pending`; the user entries sent (id, time, text); Monitor arm and expiry times; `publish.mjs` output with times; revisions; the folder listing before and after; the report.

## What each hypothesis covers

| Item | Covered by | Where |
|---|---|---|
| Task: the reader finds unclear texts on a seeded map, clarity and wrong facts apart | H1, H2, H3, H4 (clarity); H8 (wrong fact); H9, H10 (fact checks) | phase 3; H9, H10 phase 9 |
| Task: the ask-answer loop in the background, with the answering session publishing | H19; H20 | phase 3; H20 backlog |
| Task: questions marked so the change-detail count leaves them out | H11, H30, H31; H12, H13 | phase 3; H12, H13 phase 9 |
| Task: cost and time per map, and a cap | H21, H22; H23 | phase 3; H23 phase 9 |
| Task: the reader keeps to its limits | H24, H25, H31; H26 | phase 3; H26 backlog |
| Task: fallback without a browser tool | H17, H18, H32 | phase 3 |
| Task: the yes/no prompt costs nothing on "no" | H27; H28 | phase 3; H28 phase 9 |
| Is a reader better than a script, a re-read, or a reader of the read-only copy? | H29, H32 | phase 3; the author's own blind spot phase 9 (H10) |
| Phase 1 question: questions that lead to fixed texts, and answers with no change | H4 | phase 3 |
| Phase 1 question: overlap with the owner's own questions | H7 | phase 9 |
| Phase 1 question: which browser path, in what order, and is HTTP "as a reader would" | H16, H17, H18 | phase 3 (this host only; the order of paths is phase 5's) |
| Phase 1 question: where the sender mark goes, and can the count read it | H11, H30, H31, H12 | phase 3 and phase 9; the count script is another session's, so its reading is an assumption |
| Phase 1 question: which cap fits | H22, H23 | phase 3 and phase 9 |
| Phase 1 question: what the reader may open, which agent setup, what its opening context holds | H25 | phase 3 records the context; the agent setup is phase 5's |
| Phase 1 question: does a fixed question list make two runs agree | H3; H1's ablation (R4) | phase 3 |
| Phase 1 question: `explain`-mode maps, and maps the window counts | H28 (mode recorded); H13 | phase 9; phase 4 decides whether the recheck stays off window maps until 2027-01-10 |
| HIGH risk: a silent reader passes an unclear map | H1, H2, H3, H29 | phase 3 |
| HIGH risk: a clean recheck is read as "no wrong facts" | H8 (and the report's wording) | phase 3 |
| HIGH risk: the recheck changes the change-detail measurement | H11, H30, H31, H12, H13 | phase 3 and phase 9 |

## Summary

| # | Hypothesis | Sub-problem | Impact | Confidence | Status |
|---|---|---|---|---|---|
| H1 | The reader finds the planted clarity defects | SP2 | HIGH | LOW | SELECTED |
| H2 | The reader covers every step | SP2 | MEDIUM | LOW | SELECTED |
| H3 | Two runs with a fixed question list flag the same elements | SP2 | MEDIUM | LOW | SELECTED |
| H4 | (contrarian) Most questions change no text | SP2 | MEDIUM | LOW | SELECTED |
| H5 | The reader flags an answer that does not settle its question | SP2 | MEDIUM | LOW | SELECTED |
| H6 | After a recheck, the user asks fewer questions | SP2 | HIGH | LOW | PHASE 9 |
| H7 | (contrarian) The reader's questions are not the user's | SP2 | MEDIUM | LOW | PHASE 9 |
| H8 | A clarity reader misses a wrong fact that agrees with the map | SP1 | HIGH | LOW | SELECTED |
| H9 | The answering session fixes wrong facts while it answers | SP1 | HIGH | LOW | PHASE 9 |
| H10 | A re-read of 5 Today cells against the code catches wrong Today texts | SP1 | HIGH | LOW | PHASE 9 |
| H11 | A mark in the entry's text lets the count leave reader entries out | SP3 | HIGH | LOW | SELECTED |
| H12 | A sender field the server keeps marks every reader entry | SP3 | HIGH | LOW | PHASE 9 |
| H13 | A mark is not enough: rechecked maps must be counted apart | SP3 | HIGH | LOW | PHASE 9 |
| H14 | The recheck's answers reach the shared copy | SP4 | LOW | LOW | BACKLOG |
| H15 | Teammates ask less about a rechecked map's shared copy | SP4 | MEDIUM | LOW | PHASE 9 |
| H16 | A Sonnet reader reaches the local page with a browser tool | reach | HIGH | LOW | SELECTED |
| H17 | Without a browser, a reader over HTTP finds as much | reach | MEDIUM | LOW | SELECTED |
| H18 | (contrarian) A reader over HTTP is not a page reader | reach | MEDIUM | LOW | SELECTED |
| H19 | The ask-answer loop works with the reader in the background | loop | HIGH | LOW | SELECTED |
| H20 | A reader that does not wait for answers is faster | loop | LOW | LOW | BACKLOG |
| H21 | A recheck of the cart copy stays within 15 min and 80 tool calls | cost | MEDIUM | LOW | SELECTED |
| H22 | A cap of 8 asked questions loses no planted defect | cost | MEDIUM | LOW | SELECTED |
| H23 | The cost on a real map is one the owner accepts | cost | HIGH | LOW | PHASE 9 |
| H24 | Told in its task, the reader keeps to its limits | limits | HIGH | LOW | SELECTED |
| H25 | The reader uses only the page | limits | MEDIUM | LOW | SELECTED |
| H26 | The server refuses "This is wrong" and option picks from marked entries | limits | MEDIUM | LOW | BACKLOG |
| H27 | The yes/no prompt costs nothing on "no" | prompt | MEDIUM | LOW | SELECTED |
| H28 | The user says yes on most first maps | prompt | MEDIUM | LOW | PHASE 9 |
| H29 | (null) A lint script and a fresh-prompt re-read find what the reader finds | SP2 | HIGH | LOW | SELECTED |
| H30 | (baseline) The ids the session names in chat are enough, with no mark | SP3 | HIGH | LOW | SELECTED |
| H31 | A second token for the reader lets the server stamp the sender | SP3 | HIGH | LOW | SELECTED |
| H32 | (contrarian) A reader of the read-only copy, reporting only, finds as much | reach | HIGH | LOW | SELECTED |

Highest confidence among the selected: LOW. It is the ceiling for phase 3 and every later phase.

## Next Steps

- Run `/validate` (phase 3) on the 20 selected hypotheses with the trial above.
- Phase 9 measures H6, H7, H9, H10, H12, H13, H15, H23 and H28 after the owner's merge.
