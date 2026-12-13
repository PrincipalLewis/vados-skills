# map-recheck-trial

Phase 3 trial record: synthetic cart data only. Results and verdicts: [`../map-recheck-validation-results.md`](../map-recheck-validation-results.md).

| File | What |
|---|---|
| [verdict-rules.md](verdict-rules.md) | Verdict rule per hypothesis and the commit rule, fixed before the plants were made |
| [key.md](key.md) | Plant key: P1-P4, D1-D2, the made-up word |
| [seeded.diff](seeded.diff) | Seeded copy (A-E) against the unmodified example (K) |
| [scoring.md](scoring.md) | Blind scorer's marks per run and place, letters revealed, flagged elements |
| [reader-tasks/](reader-tasks/) | Reader task texts: full, plain, HTTP, report only |
| [runs/](runs/) | Each reader's report (`R*-report.md`) and its map's `feedback.ndjson` (`R*-entries.ndjson`, user entries U1-U3 included) |
| [scripts/](scripts/) | `answer.mjs` (publish an answer), `user-entry.mjs` (send a user entry), `show.mjs` (pending entries, target only), `analyze.mjs` (per-run checks), `scorer-packet.mjs`, `lint.mjs` (H29), `h31-server.diff` (H31 patch) |

Runs: R0 and R0b on K (unmodified), R1-R4 on A-D (seeded), R5 on E's `snapshot.html`. Task per run: R0, R0b, R1, R2 full; R3 HTTP; R4 plain; R5 report only. Per-run cost and time: the results file, "Per-run cost and time".
