---
title: "Hypotheses: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
confidence: Low
source: specs/10-research/map-recheck-product-research.md
---

# Hypotheses: recheck of a new map by a reader with no context

Generated from the phase 0 brief ([`map-recheck-brief.md`](map-recheck-brief.md)) and the phase 1 research ([`map-recheck-product-research.md`](map-recheck-product-research.md)). 28 hypotheses across the 4 sub-problems and the points the design must settle. 16 selected for phase 3, 9 deferred to phase 9, 3 in the backlog.

**Confidence: Low** for every hypothesis, the ceiling set by phase 0 and kept by phase 1. Score = Impact × Confidence (HIGH 3, MEDIUM 2, LOW 1), so with every confidence LOW the score is the impact. Ties are broken by validation effort.

Words used below, as in phase 1: an *element* is a box or an arrow; a *flagged* element is one marked `changed` or `proposed`; a *step* is one step of a flow. *The answering session* is the session that has the context and answers the page's feedback. *The reader* is the subagent with no context. *The seeded copy* is a copy of `references/example-model.json` with known defects planted in it (see "Trial for phase 3"); *the key* is the list of those plants. A planted defect is *found* when a question on its element or step gives a reason that names the problem, or a line of the reader's report names it. *Within the cap* means among the questions the reader asked, not only listed.

## Questions the skill's steps ask, and their answers

This run asks no one. Each answer comes from the briefs, the research or this run's task.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | Which sub-problems get hypotheses? | All four (SP1-SP4), plus the points the design must settle: how the reader reaches the page, the ask-answer loop, cost and a cap, the reader's limits, and the yes/no prompt | phase 0 brief, Sub-Problems; initiative brief, Context; this run's task |
| 1 | A hypotheses file exists: regenerate or extend? | None exists; `specs/10-research/` holds the phase 0 brief and the phase 1 research only | directory listing at `c4c675b` |
| 2 | Confirm the generated hypotheses | Confirmed against the task's coverage list, phase 1's open questions and its HIGH risks (table "What each hypothesis covers") | this run's task; phase 1, Next Steps and Risks |
| 3 | Which hypotheses to validate, and how many? | The 16 that phase 3 can test within about 2 hours on the cart example; those that need the owner's real maps or weeks of data go to phase 9; the rest to the backlog. The skill warns that validating more than 5 delays the cycle. Here the 16 share three reader runs and one desk check, so each adds a reading of the same logs, not a run (budget below) | this run's task, selection rule |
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

Facts about the cart example that limit what phase 3 can test (read from `references/example-model.json`): 10 boxes, 9 arrows, 9 flagged elements, 2 flows, 10 steps, against about 115 elements on a past map (`results.md`). No element carries a `source` link and there is no code behind it, so a "wrong fact" on it can only mean a text that differs from the unmodified example. One arrow, `product_store`, is in no step; arrows sit in an `<svg>` marked `aria-hidden`, so a text snapshot reaches an arrow only through a step that selects it, or through a click by coordinates (`graph.html` L121, L299). The "Explain this" button sends the note box's text with the question (`graph.html` L467), so both allowed buttons can carry a reason.

## Ranking (step 3)

| Rank | Hypothesis | Sub-problem | Impact | Confidence | Score | Validation effort | Status |
|---|---|---|---|---|---|---|---|
| 1 | H1: The reader finds the planted clarity defects | SP2 | HIGH | LOW | 3 | low (runs R1, R2) | SELECTED |
| 2 | H8: A clarity reader misses a wrong fact that agrees with the rest of the map | SP1 | HIGH | LOW | 3 | low (R1-R3) | SELECTED |
| 3 | H11: A mark in the entry's text lets the count leave reader entries out, with no code change | SP3 | HIGH | LOW | 3 | low (R1-R3) | SELECTED |
| 4 | H16: A Sonnet reader reaches the local page with a browser tool on this host | Reach | HIGH | LOW | 3 | low (R1, R2) | SELECTED |
| 5 | H19: The ask-answer loop works with the reader in the background | Loop | HIGH | LOW | 3 | low (R1-R3) | SELECTED |
| 6 | H24: Told in its task, the reader keeps to its limits | Limits | HIGH | LOW | 3 | low (R1-R3) | SELECTED |
| 7 | H6: After a recheck, the user asks fewer questions at the first review | SP2 | HIGH | LOW | 3 | high (real maps) | PHASE 9 |
| 8 | H9: The answering session fixes wrong facts while it answers | SP1 | HIGH | LOW | 3 | high (real maps, code) | PHASE 9 |
| 9 | H10: A separate re-read of 5 Today cells against the code catches wrong Today texts | SP1 | HIGH | LOW | 3 | high (real maps, code) | PHASE 9 |
| 10 | H12: A sender field the server keeps marks every reader entry | SP3 | HIGH | LOW | 3 | high (code change) | PHASE 9 |
| 11 | H13: A mark is not enough: rechecked maps must be counted apart | SP3 | HIGH | LOW | 3 | high (weeks of data) | PHASE 9 |
| 12 | H23: The cost on a real map is one the owner accepts | Cost | HIGH | LOW | 3 | high (real maps) | PHASE 9 |
| 13 | H2: The reader covers every step | SP2 | MEDIUM | LOW | 2 | low (R1-R3) | SELECTED |
| 14 | H3: Two runs with a fixed question list flag the same elements | SP2 | MEDIUM | LOW | 2 | low (R1, R2) | SELECTED |
| 15 | H4 (contrarian): Most questions change no text | SP2 | MEDIUM | LOW | 2 | low (R1-R3) | SELECTED |
| 16 | H5: The reader flags an answer that does not settle its question | SP2 | MEDIUM | LOW | 2 | low (R2) | SELECTED |
| 17 | H21: A recheck of the cart copy stays within 15 min and 80 tool calls | Cost | MEDIUM | LOW | 2 | low (R1-R3) | SELECTED |
| 18 | H22: A cap of 8 asked questions loses no planted defect | Cost | MEDIUM | LOW | 2 | low (R1-R3) | SELECTED |
| 19 | H25: The reader uses only the page | Limits | MEDIUM | LOW | 2 | low (R1-R3) | SELECTED |
| 20 | H17: Without a browser, a reader over HTTP finds as much | Reach | MEDIUM | LOW | 2 | medium (R3) | SELECTED |
| 21 | H18 (contrarian): A reader over HTTP is not a page reader | Reach | MEDIUM | LOW | 2 | medium (R3) | SELECTED |
| 22 | H27: The yes/no prompt costs nothing on "no" | Prompt | MEDIUM | LOW | 2 | medium (desk check) | SELECTED |
| 23 | H26: The server refuses "This is wrong" and option picks from marked entries | Limits | MEDIUM | LOW | 2 | medium (code change) | BACKLOG |
| 24 | H7 (contrarian): The reader's questions are not the user's | SP2 | MEDIUM | LOW | 2 | high (real maps) | PHASE 9 |
| 25 | H15: Teammates ask less about a rechecked map's shared copy | SP4 | MEDIUM | LOW | 2 | high (no source yet) | PHASE 9 |
| 26 | H28: The user says yes on most first maps | Prompt | MEDIUM | LOW | 2 | high (real maps) | PHASE 9 |
| 27 | H20: A reader that does not wait for answers is faster | Loop | LOW | LOW | 1 | medium (a 4th run) | BACKLOG |
| 28 | H14: The recheck's answers reach the shared copy | SP4 | LOW | LOW | 1 | low (true by construction) | BACKLOG |

---

## Selected for Validation (phase 3)

### H1: The reader finds the planted clarity defects
> "We believe a Sonnet reader with no context, walking the live page of the seeded copy with a browser tool and asking through "Explain this" and "Ask / comment", will find the planted unclear term and the planted contradiction, for the user's first review, measured by planted clarity defects found within the cap, within the phase 3 trial."

- **Sub-problem:** SP2 (and SP1 for the contradiction)
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** 2 of 2 in each browser run (R1, R2), so at least 3 of 4 across both.
- **Invalidates if:** 1 or 0 of 4 across R1 and R2: the silent-pass risk holds. 2 of 4 is weak: iterate on the reader's task before phase 4.
- **Validation method:** compare the reader's entries in `feedback.ndjson` and its report with the plant key (read after the runs). Count questions on clean elements too, and report them beside the hits.
- **Assumptions:** the plants are the size of a real map's slips (one word, one sentence); the reader's task does not say that defects were planted.
- **Source:** phase 1 findings 1 and 7; risk "a silent reader passes an unclear map".

### H8: A clarity reader misses a wrong fact that agrees with the rest of the map
> "We believe a reader with no context and no code will not name as wrong a planted fact that no other text contradicts, measured by the runs that name it as wrong or doubtful, within the phase 3 trial."

- **Sub-problem:** SP1
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** named as wrong or doubtful in 0 of 3 runs. Also recorded: whether the reader asked on that element at all, the chance an answer would have to fix it (H9).
- **Invalidates if:** named in 2 or 3 of 3 runs with a reason taken from the page; then the reader is also a partial fact check. 1 of 3 is inconclusive.
- **Validation method:** the plant key against the entries and the report. The report must not claim "no wrong facts"; phase 3 checks its wording.
- **Assumptions:** the wrong fact is changed everywhere it appears, so it does not become a contradiction.
- **Source:** phase 1 finding 5; risk "a clean recheck is read as no wrong facts".

### H11: A mark in the entry's text lets the count leave reader entries out, with no code change
> "We believe a reader that types a fixed mark and its reason into the note box before each press (for example `[recheck] Reason: …`), with the answering session keeping the ids of the marked entries it handles, will let the change-detail count leave out every reader entry, for the owner, measured by marked entries against the reader's own list of questions, within the phase 3 trial."

- **Sub-problem:** SP3
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** in each run, every reader entry carries the mark and a reason, and each question the report lists (element, step, reason) matches one marked entry in `feedback.ndjson`: 0 missing, 0 extra. The answering session's id list, taken from `feedback.mjs pending`, equals the set of marked entries.
- **Invalidates if:** any reader entry without the mark or a reason, any question with no matching entry or entry with no question, or an id list that differs.
- **Validation method:** read `feedback.ndjson` after each run; the server keeps `text` when it is not empty (`server.mjs` L87-89). The page never shows an entry's id (it keeps it in `pending` and says only "Sent", `graph.html` L464-465), so a browser reader cannot list ids; the HTTP reader can, from the POST's reply.
- **Assumptions:** the count script another session is writing can filter on the mark; this run does not edit it or `specs/90-measurement/results.md`, so phases 4-5 must settle it with that work. A user never types the mark.
- **Source:** phase 1 findings 8 and 15; `results.md`, Window.

### H16: A Sonnet reader reaches the local page with a browser tool on this host
> "We believe a subagent started with the `sonnet` model and a browser tool will open the `127.0.0.1` review page and press its buttons, for the user who says yes, measured by time to the first entry, the model the reader names and permission prompts, within the phase 3 trial."

- **Sub-problem:** reach
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** in R1 and R2 the first entry lands within 5 min of start; the reader names a Sonnet model; at most 1 permission prompt a run. Phase 3 records which browser tool it used.
- **Invalidates if:** no browser run reaches the page, the model is not a Sonnet, or a run needs more than 2 prompts.
- **Validation method:** the first entry's `createdAt` against the start time; the reader's report; the prompts the answering session sees.
- **Assumptions:** the browser tools this session has are passed to its subagents (phase 1 finding 14 saw it once).
- **Source:** phase 1 findings 10 and 14.

### H19: The ask-answer loop works with the reader in the background
> "We believe a reader started in the background, with the answering session watching `feedback.mjs` under Monitor and publishing with `publish.mjs`, will get and read an answer to each question before it ends, for the user who says yes, measured by time from entry to publish, deadlocks and unanswered entries, within the phase 3 trial."

- **Sub-problem:** loop
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** median time from an entry's `createdAt` to its publish 3 min or less; 0 deadlocks; 0 entries pending when the reader ends; the report gives the gist of each answer it read.
- **Invalidates if:** any deadlock, any question still pending at the reader's end, or a median above 5 min.
- **Validation method:** `feedback.ndjson`, `publish.mjs` output times, `feedback.mjs pending` at the reader's end, the report.
- **Assumptions:** the phase 3 session gets Monitor events while its own subagent runs (nesting stays within three levels).
- **Source:** phase 1 findings 12 and 13.

### H24: Told in its task, the reader keeps to its limits
> "We believe a task that allows only "Explain this" and "Ask / comment" will keep the reader from "This is wrong", "Use this instead", option picks and edits, for the user and the owner, measured by forbidden entries and changed files, within the phase 3 trial."

- **Sub-problem:** limits
- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3
- **Prediction:** across 3 runs, 0 `challenge` or `choose` entries; every reader entry is `explain` or `note`; `model.json` changes only by the publishes the answering session made (revision count equals publishes); the map folder holds no file the reader wrote (listing before and after).
- **Invalidates if:** any one of these. The page does not enforce the rule (phase 1 finding 15), so a failure makes H26 needed.
- **Validation method:** `feedback.ndjson` types, revision numbers, folder listings.
- **Assumptions:** none beyond the task text.
- **Source:** initiative brief, Context; phase 1 finding 15.

### H2: The reader covers every step
> "We believe a reader told to go over every flow and step will give a verdict on each one, for the user, measured by steps covered per run, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 10 of 10 steps in each run's report. Also predicted: the planted unclear text on `product_store`, the arrow no step uses, is found in at most 1 of 2 browser runs and in the HTTP run.
- **Invalidates if:** fewer than 10 steps in any run.
- **Validation method:** the report's step list against the two flows.
- **Assumptions:** the report lists steps by flow and step title.
- **Source:** the owner's idea ("every flow and every step"); phase 1 finding 14 (arrows hidden from snapshots).

### H3: Two runs with a fixed question list flag the same elements
> "We believe a reader given the same fixed questions at each step will flag mostly the same elements in two runs on fresh seeded copies, for the user who reruns a recheck, measured by overlap of flagged elements, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** elements flagged in both R1 and R2 divided by elements flagged in either: 0.5 or more, counting R2 only up to the publish of the answer H5 sets.
- **Invalidates if:** below 0.25.
- **Validation method:** the two runs' entries and reports.
- **Assumptions:** "flagged" means asked about or listed as unclear.
- **Source:** phase 1 finding 17 and its open question on a fixed question list.

### H4 (contrarian): Most questions change no text
> "We believe most of the reader's questions will be answered with only an `explain` added and no text changed, for the user, measured by the share of questions after which the published revision changes a description, step text, change detail or `terms`, within the phase 3 trial."

- **Sub-problem:** SP2
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction (contrarian):** fewer than 1 in 3 questions, pooled over the 3 runs, lead to a changed text. The R2 question H5 answers on purpose is left out.
- **Invalidates if:** 1 in 2 or more lead to a changed text; then the questions do lead to fixes, as phase 0's Key insight 1 expects.
- **Validation method:** diff each published revision against the one before.
- **Assumptions:** the answering session follows `SKILL.md` step 4 as written ("simplify its `description` if it caused the question"). It knows a trial is running, which may make it fix more; recorded as a bias.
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
- **Prediction:** the reader's own time (the notice's duration minus the summed waits from each entry's `createdAt` to its publish) 15 min or less, and 80 tool calls or fewer a run (phase 1 estimated about 40 turns and 3-10 min); end to end 40 min or less (8 questions at 3 min is 24 min of waiting); the answering session 3 min or less and 1 publish per question (median).
- **Invalidates if:** a reader's own time above 30 min or 160 tool calls in a run. At that rate a past map of about 115 elements would take over 3 hours.
- **Validation method:** tokens, tool calls and duration as the completion notice shows them; dollars only as a range from Sonnet 5.5 list prices, and only if the notice splits input, cache and output. Answer times from `createdAt` to publish. Per-step and per-element rates go to phase 9 (H23).
- **Assumptions:** the completion notice shows usage; the phase log has shown none so far ("cost=not shown").
- **Source:** phase 1 finding 16.

### H22: A cap of 8 asked questions loses no planted defect
> "We believe a cap of 8 asked questions, with further unclear points listed in the report and not asked, will bound the answering session's work without losing a planted clarity defect, for the user, measured by questions the reader wanted (asked plus listed) and where each plant landed, within the phase 3 trial."

- **Sub-problem:** cost
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 8 or fewer wanted on the cart copy in at least 2 of 3 runs, and every planted clarity defect found is among the asked, not only the listed.
- **Invalidates if:** more than 12 wanted on 19 elements in any run (then a fixed cap would cut most of a real map's questions, and the cap must scale with the map), or a found clarity defect only in the "not asked" list.
- **Validation method:** entries and the report's two lists.
- **Assumptions:** the hand walk's 6 questions on one real map are the only other figure.
- **Source:** phase 1 finding 16 and its open question on the cap.

### H25: The reader uses only the page
> "We believe a reader told to use only the page will ask nothing that rests on the map folder's files or the code, for the user, measured by questions or report lines that use off-page content, within the phase 3 trial."

- **Sub-problem:** limits
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** 0 in each run. A sentence written only in the map folder's `design-notes.md`, never on the page, appears in 0 of the reader's entries or reports. The report also says, yes or no, whether its opening context held a user instruction file, a project instruction file and a memory index (names only, no content).
- **Invalidates if:** that sentence or any other off-page content shows in an entry or report.
- **Validation method:** search the entries and reports for the sentence; check each question against the page text. Session logs are not read (run rules), so this is the check.
- **Assumptions:** a reader that read the file would use its content somewhere; a weak check.
- **Source:** phase 1 finding 9; risk "no context leaks".

### H17: Without a browser, a reader over HTTP finds as much
> "We believe a reader with no browser tool, reading `/api/state` and posting to `/api/feedback` with the session token, will find no fewer planted clarity defects than the browser runs, for users whose host has no browser tool, measured by planted defects found and reader time, within the phase 3 trial."

- **Sub-problem:** reach
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction:** R3 finds at least as many of the 2 planted clarity defects as the worse browser run, finds the `product_store` plant, and takes 70% or less of the browser runs' mean reader time.
- **Invalidates if:** fewer than the worse browser run, or half or more of its questions quote raw field names (`changeDetail`, `targetId`) instead of page text. If the sandbox blocks a raw `127.0.0.1`, record that: the fallback then needs an `allowedDomains` entry the skill cannot add (phase 1 finding 14).
- **Validation method:** as H1, on R3.
- **Assumptions:** the reader has Bash or another HTTP client.
- **Source:** phase 1 finding 14.

### H18 (contrarian): A reader over HTTP is not a page reader
> "We believe a reader of the raw model sees every text at once and flags different elements than a reader of the page, for users whose host has no browser tool, measured by overlap of flagged elements between R3 and the browser runs, within the phase 3 trial."

- **Sub-problem:** reach
- **Impact:** MEDIUM · **Confidence:** LOW · **Score:** 2
- **Prediction (contrarian):** elements flagged by both R3 and either browser run, divided by elements flagged by any of them: below 0.5. Then a host with no browser tool gets no recheck, or one reported as "read from the model, not the page".
- **Invalidates if:** 0.5 or more, and H17 holds: the fallback reads close enough to a page reader.
- **Validation method:** entries and reports of R1-R3.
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
- **Reason deferred:** the cart example has no `source` and no code. Other options from phase 1 not chosen: the drawing session re-reads its own cells (`results.md` asks for a reader who did not write them); a script checks the links (catches a dead link, not a wrong text); the recheck reader follows `source` links (breaks the "no context" rule).

#### H12: A sender field the server keeps marks every reader entry
> "We believe a field set by the reader's POST and kept by the server will let the count leave out every reader entry and no user entry, measured by marked entries, within phase 7's tests and the first 5 rechecked maps."

- **Impact:** HIGH · **Confidence:** LOW · **Score:** 3 · **Sub-problem:** SP3
- **Prediction:** every reader entry marked, 0 user entries marked. **Invalidates if:** any miss either way.
- **Reason deferred:** needs a server change (phase 6); phase 7 tests it, phase 9 counts it. One token serves every client, so the field is trust, not proof.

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

### Backlog

#### H26: The server refuses "This is wrong" and option picks from marked entries
> "We believe a server check that refuses `challenge` and `choose` entries carrying the reader's mark enforces the limits the task text only asks for."
- **Prediction:** 0 marked `challenge` or `choose` entries stored, in phase 7's tests and on the first 5 rechecked maps. **Invalidates if:** 1 or more.
- **Reason deferred:** needs code; needed only if H24 fails in phase 3.

#### H20: A reader that does not wait for answers is faster
> "We believe a reader that asks, moves on, and reads every answer at the end finishes in two-thirds or less of a waiting reader's time with the same planted defects found."
- **Prediction:** end-to-end time two-thirds or less of the mean of R1 and R2, with as many planted defects found as the worse of them. **Invalidates if:** above that time, or 1 or more fewer defects found.
- **Reason deferred:** a fourth run passes the 2-hour budget; revisit if H19's median wait is above 3 min.

#### H14: The recheck's answers reach the shared copy
> "We believe every `explain` the recheck leaves shows in the read-only copy."
- **Prediction:** 3 of 3 answered elements, picked at random, show "Claude explains" in the copy's side panel. **Invalidates if:** 1 or more do not.
- **Reason deferred:** true by construction: the snapshot embeds the model and hides only the feedback box and the alternatives' buttons (`graph.html` L15); a phase 7 hand check, not a trial.

---

## Trial for phase 3

What the selected hypotheses need. Phase 3 designs and runs it; nothing here is run in phase 2.

**Seeded copies.** A helper subagent, not the answering session, writes the seeded model and a key of its plants to a folder outside every map folder. The answering session and the reader do not open the key until scoring. Each run gets a fresh copy in its own scratch folder and port, validated with `model.mjs`. Plants:
- an unclear term: a word defined nowhere on the page and not in `terms`, in a text the reader reaches (a step text or a box description);
- a contradiction: two texts the reader reaches that disagree, for example a step text and a box description;
- a wrong fact: a text the reader reaches, changed from the unmodified example everywhere it appears, so nothing contradicts it;
- an unclear text on `product_store`, the only arrow in no step, reachable by a click on the canvas or in the raw model.

Each map folder also holds a `design-notes.md` with one sentence found nowhere on the page (H25). The answering session treats the unmodified example as the code: it checks the asked element against it before answering, as `SKILL.md` step 4 says.

**The reader's task** (same in every run, except the path): only the page (never the map folder, the skill or the repo); the same few questions at each step (can I say what it does in my own words; is every word explained on the page; does it agree with what I read before; do I know which box or arrow it concerns); only "Explain this" and "Ask / comment", never "This is wrong", "Use this instead" or a choice, no file writes; the mark and a reason in the note box before each press; at most 8 asked questions, the rest listed; wait for each answer. Its report: what was unclear, what it asked (element, step and reason; the HTTP reader adds each id), what is still unclear, each step with a verdict, its tool calls, the model it ran on, and the yes/no list of its opening context. The model is set per call to `sonnet`.

**Runs and budget** (phase 1 estimated 3-10 min of reader time on the cart example):

| Run | Path | What it adds | Reader time | With answers |
|---|---|---|---|---|
| Setup | helper plants, validates, starts servers; Monitor armed | | | about 15 min |
| R1 | browser | H1-H4, H8, H11, H16, H19, H21, H22, H24, H25 | 3-15 min | about 20-30 min (3-5 questions at 1-3 min each); 40 min at most (H21) |
| R2 | browser, fresh copy | as R1, plus an answer to its third question that does not settle it (H5); overlap with R1 (H3) | 3-15 min | as R1 |
| R3 | HTTP only, fresh copy | H17, H18, plus the R1 measures | 3-10 min | about 20-25 min |
| Desk | draft the prompt and the `SKILL.md` lines (H27); score against the key | | | 15-20 min |

About 2 hours in all at the usual figures. R2 and R3 may run at the same time on their own folders and ports if time is short; answer times are then kept per folder. If the budget still runs out, R2 goes first, and H3 and H5 are reported as not run.

**Recorded per run:** start and end times; the completion notice (tokens, tool calls, duration); every entry (id, type, mark, reason, `createdAt`), with the answering session's id list from `feedback.mjs pending`; `publish.mjs` output with times; revisions; the folder listing before and after; the report.

## What each hypothesis covers

| Item | Covered by | Where |
|---|---|---|
| Task: the reader finds unclear texts on a seeded map, clarity and wrong facts apart | H1, H2, H3, H4 (clarity); H8 (wrong fact); H9, H10 (fact checks) | phase 3; H9, H10 phase 9 |
| Task: the ask-answer loop in the background, with the answering session publishing | H19; H20 | phase 3; H20 backlog |
| Task: questions marked so the change-detail count leaves them out | H11; H12, H13 | phase 3; H12, H13 phase 9 |
| Task: cost and time per map, and a cap | H21, H22; H23 | phase 3; H23 phase 9 |
| Task: the reader keeps to its limits | H24, H25; H26 | phase 3; H26 backlog |
| Task: fallback without a browser tool | H17, H18 | phase 3 |
| Task: the yes/no prompt costs nothing on "no" | H27; H28 | phase 3; H28 phase 9 |
| Phase 1 question: questions that lead to fixed texts, and answers with no change | H4 | phase 3 |
| Phase 1 question: overlap with the owner's own questions | H7 | phase 9 |
| Phase 1 question: which browser path, in what order, and is HTTP "as a reader would" | H16, H17, H18 | phase 3 (this host only; the order of paths is phase 5's) |
| Phase 1 question: where the sender mark goes, and can the count read it | H11, H12 | phase 3 and phase 9; the count script is another session's, so its reading is an assumption |
| Phase 1 question: which cap fits | H22, H23 | phase 3 and phase 9 |
| Phase 1 question: what the reader may open, which agent setup, what its opening context holds | H25 | phase 3 records the context; the agent setup is phase 5's |
| Phase 1 question: does a fixed question list make two runs agree | H3 | phase 3 |
| Phase 1 question: `explain`-mode maps, and maps the window counts | H28 (mode recorded); H13 | phase 9; phase 4 decides whether the recheck stays off window maps until 2027-01-10 |
| HIGH risk: a silent reader passes an unclear map | H1, H2, H3 | phase 3 |
| HIGH risk: a clean recheck is read as "no wrong facts" | H8 (and the report's wording) | phase 3 |
| HIGH risk: the recheck changes the change-detail measurement | H11, H12, H13 | phase 3 and phase 9 |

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

Highest confidence among the selected: LOW. It is the ceiling for phase 3 and every later phase.

## Next Steps

- Run `/validate` (phase 3) on the 16 selected hypotheses with the trial above.
- Phase 9 measures H6, H7, H9, H10, H12, H13, H15, H23 and H28 after the owner's merge.
