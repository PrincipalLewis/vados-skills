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
- `node <skill>/live/recheck-folder.mjs before <folder> <list>` lists every file under `<folder>`, recursively, with its size and SHA-256 (a symlink is listed as a link with its target, never followed), and the model's `revision`, and writes the list to `<list>`. `<list>` must resolve outside `<folder>` (the session makes it with `mktemp`); else exit 2.
- `node <skill>/live/recheck-folder.mjs after <folder> <list> <publishes> [own-path...]` compares and accepts: `model.json` changed only when `<publishes>` > 0, with `revision` = the listed one + `<publishes>`; `feedback.ndjson` whose listed bytes are a prefix of the new, each added line a valid entry; `recheck-ids.txt` and `recheck-report.md`; `.watching` added, changed or removed (the session's own watch); each `own-path` the session names as its own writes (`design-notes.md`, `snapshot.html`, a draft it kept in the folder, step 4's outputs). `.recheck-ended` and any `.model-*.tmp` must be absent. Any other file added, changed or removed is another change: one stdout line `OTHER {added|changed|removed} {path}` each.
- Last line, the report header's W48: `Folder check: clear.`, or `Folder check: {k} other change(s), first {path}.`. Exit 0 when clear, 1 with other changes, 2 on a usage or list error (the session then writes `Folder check: not run.`).
- The session runs `before` just before the Agent call, after `recheck-ids.mjs` wrote the empty ids file; `after` once the reader's address has ended and `recheck-ids.mjs` rebuilt the file, before it writes the report; then deletes `<list>`. With other changes, the summary's second line is W49 in place of W23.
- `<publishes>` is the count of `publish.mjs` runs that succeeded between `before` and `after`, kept by the session (FR-003 AC 2).

## Consequences
- **Positive:** every run checks the folder the same way; a reader that wrote a file in the map folder shows in the header and the summary.
- **Negative:** the session must count its publishes and name its own writes; one more script, test file and two wordings (W48, W49).
- **Risks:** it sees only the map folder, and a reader with a shell could change the list file too; it finds a careless break, not a planned one. `.watching` is accepted although FR-003 AC 2 does not name it: the session's own watch writes it, and leaving it out would flag every run.
