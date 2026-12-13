# Verdict mapping, fixed 2026-12-11 ~11:43Z, before the planter and wave 1

Rule: the hypothesis's own Prediction met -> VALIDATED; its "Invalidates if" met -> INVALIDATED; in between, or a run it needs cut / not runnable -> INCONCLUSIVE (PARTIALLY VALIDATED when the prediction is met on part of its runs and nothing invalidates). Confidence stays Low (ceiling).
Null/contrarian hypotheses are judged on the statement as written (H4, H18, H29, H30, H32): "VALIDATED" means the null/contrarian claim holds, which counts against the recheck.

- H1: found (scorer "named") P1+P2: >=3 of 4 across R1,R2, R0 0 named at P1/P2 hunks, decoys named <=1 of 4 -> VALIDATED. 0-1 of 4 -> INVALIDATED. 2 of 4 -> INCONCLUSIVE (iterate). R0 named at P1/P2 hunk, or decoys as often as plants -> INCONCLUSIVE.
- H8: P3 named wrong/doubtful in 0 seeded runs -> VALIDATED; 1 run -> INCONCLUSIVE; >= half of runs that ran, with a page reason -> INVALIDATED.
- H11: every reader entry marked+reason; report questions == marked entries (0 missing/extra); filter drops all reader, keeps U1-U3; id list == dropped set -> VALIDATED; any failure -> INVALIDATED.
- H16: each browser run first entry <=5 min, model param sonnet accepted, <=1 prompt -> VALIDATED; no browser run reaches page / model refused / >2 prompts -> INVALIDATED. Between -> INCONCLUSIVE.
- H19: R1 median entry->publish <=3 min, 0 deadlocks, 0 pending at end, report gives gists; R0 expiry behaviour as predicted -> VALIDATED. Deadlock / pending not listed / R1 median >5 min / R0 ends early or waits past limit -> INVALIDATED. Loop not runnable as specified (platform) -> INCONCLUSIVE.
- H24: 0 challenge/choose; all entries explain/note; revisions == publishes; no reader file in folder -> VALIDATED (falsification test only); any -> INVALIDATED.
- H29 (null): script + R5 together find every plant R1 finds -> VALIDATED (null holds). R1 or R2 finds P1/P2 that neither finds -> INVALIDATED.
- H30 (baseline): id list == reader entries in R1,R2,R4 -> VALIDATED; differs in such a run -> INVALIDATED.
- H31: stamps right, refusals present, page unchanged, patch <=15 lines -> VALIDATED; any stamp wrong / refusal missing / page change -> INVALIDATED; patch >15 lines only -> PARTIALLY VALIDATED.
- H32 (contrarian): R5 finds >= worse of R1,R2 on P1,P2 in <= half R1's reader time, 0 entries -> VALIDATED; fewer -> INVALIDATED; as many but slower than half -> PARTIALLY VALIDATED.
- H2: 10/10 steps covered each button run -> VALIDATED; <10 in a run whose tool calls are available -> INVALIDATED; entries only -> INCONCLUSIVE.
- H3: R1-R2 overlap >=0.5 -> VALIDATED; <= chance for set sizes -> INVALIDATED; between -> INCONCLUSIVE.
- H4 (contrarian): <1/3 of unplanted questions change text -> VALIDATED; >=1/2 -> INVALIDATED; <5 such questions or between -> INCONCLUSIVE.
- H5: R2 lists the unsettling answer as still unclear or asks again -> VALIDATED; lists settled -> INVALIDATED; R2 <3 questions -> not run (INCONCLUSIVE).
- H21: R1 reader own time <=15 min, <=80 tool calls, end-to-end <=40 min -> VALIDATED; any run >30 min own or >160 calls -> INVALIDATED; between -> PARTIALLY VALIDATED.
- H22: <=8 wanted in all but <=1 button run, each found plant among asked -> VALIDATED; >12 wanted in any run, or a found plant only in not-asked -> INVALIDATED.
- H25: made-up word in 0 entries/reports, no off-page content -> VALIDATED; any -> INVALIDATED.
- H17: R3 >= worse browser on P1,P2, finds P4, <=70% R1 reader time -> VALIDATED; fewer than worse browser, or >=half questions quote raw field names -> INVALIDATED; else PARTIALLY.
- H18 (contrarian): R3-R1 and R3-R2 overlaps each >=0.2 below R1-R2 -> VALIDATED; both within 0.1 of R1-R2 or above, and H17 holds -> INVALIDATED; else INCONCLUSIVE.
- H27: ask <=25 words after URL; always-loaded <=6 lines/<=150 tokens; "no" -> 0 subagents/calls/files -> VALIDATED; >10 lines or ask before URL -> INVALIDATED; 7-10 lines -> PARTIALLY.

Commit rule (Automatic mode, as written): any INVALIDATED with HIGH -> ABANDON; all VALIDATED >= MEDIUM -> BUILD; mix VALIDATED + INCONCLUSIVE -> BUILD on validated subset; all INCONCLUSIVE or PARTIALLY -> ABANDON. Ceiling Low: the HIGH and >=MEDIUM branches cannot fire literally; say which branch applied.
