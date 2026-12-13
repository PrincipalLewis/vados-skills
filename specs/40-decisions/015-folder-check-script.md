---
title: "ADR-015: The folder check is a script the session runs before and after the reader"
status: accepted
created: 2026-12-13
---

# ADR-015: The folder check is a script the session runs before and after the reader

## Context
FR-003 AC 2 (rerun ruling R5): before the reader starts, the session takes a snapshot of the map folder (its file list with sizes and hashes); after the run every change must come from the session's publishes (revisions = publishes + 1), the server storing an entry (`feedback.ndjson`, `recheck-ids.txt`), the session's own step 4 outputs (the snapshot rebuild, `design-notes.md`), or `recheck-ids.txt` and `recheck-report.md`; the `.recheck-ended` mark is expected absent. In the shipped skill this check and section E are all that find a reader that wrote a file (ADR-011). Writers in a map folder today: `publish.mjs` (`model.json` by a `.model-<uuid>.tmp` and rename), the server (`feedback.ndjson`, `recheck-ids.txt`), `feedback.mjs watch` (touches `.watching` every 3 s, removes it on exit), `recheck-ids.mjs`, the session (`.recheck-ended`, `design-notes.md`, `snapshot.html`, `recheck-report.md`, drafts wherever it puts them; after "done", `design.md` or `walkthrough.md` and `flows/*.png`).

## Options Considered

### Option A: a procedure in `recheck.md`
- **Pros:** no new file.
- **Cons:** the session lists, hashes and compares by hand on every run; no CI test; easy to skip or get wrong.

### Option B: a small script, `live/recheck-folder.mjs`
- **Pros:** the same check on every run; CI tests each rule on a scratch folder; one line for the report header.
- **Cons:** one more script and test file.

## Decision
Option B.
- `node <skill>/live/recheck-folder.mjs before <folder>` lists every file under `<folder>`, recursively, with its size and SHA-256 (a symlink is listed as a link with its target, never followed), and the model's `revision`. It writes the list to a fixed path outside the folder, derived from the folder's real path: `recheck-folder-<the first 12 hex digits of the SHA-1 of the folder's real path>.json` in the OS temp folder; it prints `List: <path>`. A list path that resolves inside `<folder>`: exit 2.
- `node <skill>/live/recheck-folder.mjs after <folder> <publishes> [--server-output <file>] [own-path...]` finds the same list itself and compares. It accepts: `model.json` changed only when `<publishes>` > 0, with `revision` = the listed one + `<publishes>`; `feedback.ndjson` whose listed bytes are a prefix of the new, each added line a valid entry; `recheck-ids.txt`; `.watching` added, changed or removed (the session's own watch); each `own-path` the session names as its own writes (`design-notes.md`, `snapshot.html`, a draft it kept in the folder, step 4's outputs), and every file under an `own-path` that is a folder. Each accepted name, own path included, only when it is absent or a regular file: a link or another kind of entry there is another change. `.recheck-ended` and any `.model-*.tmp` must be absent. Any other file added, changed or removed is another change: one stdout line `OTHER {added|changed|removed} {path}` each. `recheck-report.md` is not accepted (phase 6 panel): the session saves it only after `after`, and no recheck starts once it exists. A shown path has its control, format and line or paragraph separator characters escaped and is cut to 80 characters.
- With `--server-output` (the server's output file: the session started the server with `run_in_background`, so it has that file), every added `feedback.ndjson` line must have its `FEEDBACK <id> {type} {targetType}={targetId}[ option={optionId}]` line in that output, as the server prints it: the same id, type, target and option (when present); and the ids in `recheck-ids.txt` must equal, as a set, every stamped id (`sender: "recheck"`) in the log, those of the listed lines and of the added ones, since `recheck-ids.mjs` rebuilds the file from every stamp; no id twice, `\n` after each. Else `OTHER changed feedback.ndjson` or `OTHER changed recheck-ids.txt`. A line a reader appended by a file write has no `FEEDBACK` line. The output file is read with no link following and at most 4 MiB; else exit 2.
- Accepted with no content test, when absent or a regular file: `.watching`, each `own-path` (`design-notes.md`, `snapshot.html`, a kept draft, step 4's outputs), and, without `--server-output`, `recheck-ids.txt` and the added `feedback.ndjson` lines beyond their form; `model.json` by its `revision` only.
- No shell variable crosses calls: the session keeps the list's path, its publish count, the server's output file and its own paths as literals in its context and passes them.
- A missing or unreadable list, or a server output file that cannot be read: exit 2, last line `Folder check: not run.`. CI has a case for each.
- Last line, the report header's W48: `Folder check: clear.`, or `Folder check: {k} other change(s), first {path}.`. Exit 0 when clear, 1 with other changes, 2 on a usage or list error (the session then writes `Folder check: not run.`).
- The session runs `before` just before the Agent call, after `recheck-ids.mjs` rebuilt the ids file from every stamp in the log; `after` once the reader's address has ended and `recheck-ids.mjs` rebuilt the file, before it writes the report; then deletes the list at the path `before` printed. With other changes, the summary's second line is W49 in place of W23. After a failed Agent call, a reader may still have started: the session ends its address, rebuilds the ids file, runs `after` and deletes the list; with other changes, W49 follows W39 (phase 6 panel). The check's output (its `OTHER` lines, the path in its last line) holds file names a reader may have chosen: the session treats it as reader text, with the same cut.
- `<publishes>` is the count of `publish.mjs` runs that succeeded between `before` and `after`, kept by the session (FR-003 AC 2).

## Consequences
- **Positive:** every run checks the folder the same way; a reader that wrote a file in the map folder shows in the header and the summary.
- **Negative:** the session must count its publishes, name its own writes and pass the server's output file; one more script, test file and two wordings (W48, W49).
- **Risks:** it sees only the map folder, and a reader with a shell could change the list file or the server's output file too (both at paths it could find); it finds a careless break, not a planned one. `model.json` is checked by its `revision` only: content written after the session's last publish, with the revision kept, passes. An entry posted through the server with the user's token has a `FEEDBACK` line, so the check calls it clear (ADR-011, "What nothing catches"). `.watching` is accepted with no content test: the session's own watch writes it, and FR-003 AC 2 names it (phase 5 panel). The stamp cannot be checked against the server's output: the `FEEDBACK` line has no sender, so a reader that rewrites its own stored line to drop the stamp is caught only by phase 7's record, never in the shipped skill. Empty folders and file modes are not listed, so a change to either is not seen. One recheck at a time per folder: a second `before` on the same folder replaces the list.
