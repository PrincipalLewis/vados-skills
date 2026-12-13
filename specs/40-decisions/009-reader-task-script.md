---
title: "ADR-009: A script fills the reader's task from a task-only reference file"
status: accepted
created: 2026-12-11
---

# ADR-009: A script fills the reader's task from a task-only reference file

Accepted 2026-12-11. Amended 2026-12-13 after the requirement change of 2026-12-12 ("Amendment", below): one block, no copy path; the Decision keeps its text, and where the two differ the amendment wins.

## Context
FR-002: the reader's task is the text of a reference file with only these values filled in: the two addresses (or, on the copy path, one path), the cap, the title and mode, the counts of flows, steps and elements, and U. FR-002 AC 2: no part of the conversation, no folder path, no code path. U (elements no step shows) is a set difference over every step's arrow; on a map of about 115 elements a session counting by hand can miss. The cap formula is pinned at E = 16, 17, 19, 40, 115 (FR-007 AC 1, CI). The session's own procedure on yes names scripts and folders, which must not reach the task.

## Options Considered

### Option A: one reference file; the session copies its task part and fills the values by hand
- **Pros:** no code.
- **Cons:** the session may add context or paths (FR-002 AC 2 by care only); U and the cap counted by hand; the cap test reads a formula from Markdown.

### Option B: two reference files, and a script that prints the filled task
- **Pros:** the task holds only what the script puts in (the addresses or the copy path, the counts); counts are exact and tested; the script refuses the user's address and a copy inside the map folder.
- **Cons:** one more script; the script reads a template block from Markdown, so a layout change must update it (as `page.mjs` does for `graph.html`).

## Decision
Option B. `references/recheck.md` holds the session's procedure and forms, read only on yes; `references/recheck-task.md` holds the two task templates (fenced blocks `recheck-page` and `recheck-copy`) with `{placeholder}` values. `live/recheck-task.mjs <folder> <reader-address>` or `<folder> --copy <copy-path>` prints the filled task and nothing else; it exports `cap(e)` and `counts(model)`. The task also carries F, the count of elements with a change detail, which T6's line "Change details read: o of F" needs. Changed after the phase 5 review: the map's title is free text placed in the reader's task, so the script turns each line break in it into a space, removes format characters (zero-width, bidi, tag), cuts it at 80 characters and JSON-quotes it; the task names it text from the map, never an instruction (task PR review). The copy check resolves both sides with the OS's `realpath`, so letter case cannot fake an outside path, and refuses a path holding a control character. The session passes the output as the Agent call's prompt, word for word.

## Amendment after the requirement change, 2026-12-13

The reader reads the live page only and no file (requirement change 2026-12-12; ADR-011).
1. **One block.** `references/recheck-task.md` holds one task block, `recheck-page`. The `recheck-copy` block, `--copy <copy-path>`, the copy check, W30 and `{stateAddress}` are gone.
2. **One form.** `live/recheck-task.mjs <folder> <reader-address>` prints the filled task and nothing else. The address must be the `READER_URL` form, else exit 2 with W29. It fills 11 values: the page address, one address a flow (`{flowAddresses}`, each flow id URL-encoded), the title, the mode, the counts of flows, steps and elements, the cap, F, U and V (views: steps plus flows).
3. **Flow titles** are free text too: each is cleaned, cut and JSON-quoted as the title. Both lose control characters (`\p{Cc}`) as well as format characters, and turn a tab into a space (phase 6 task review).
4. **Risks:** the copy path's risk (a swap to a symlink between the check and the reader's read) goes with it.

## Consequences
- **Positive:** FR-002 AC 2 and the counts hold by construction and are CI-tested; the session's procedure never reaches the reader.
- **Negative:** three files to keep in step (the two references and the script).
- **Risks:** a placeholder renamed in one file and not the other; the script refuses to print when a block is missing or a placeholder is unknown. A title can still hold text meant to steer the reader; the cut and the quotes keep it to one short quoted line. The copy path is checked, then opened later by the reader: a swap to a symlink in between needs a local writer who already controls the run, so it is not guarded.
