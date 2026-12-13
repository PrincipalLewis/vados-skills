---
title: "Loop check from a top-level session"
status: done
created: 2026-12-11
source: specs/10-research/map-recheck-validation-results.md
---

# Loop check from a top-level session

A phase 4 input, run after the phase 3 commit gate. It answers the panel's open question "does a top-level session start the reader in the background without blocking?". It does not re-score H19: one run, one question, on this setup.

## Setup
- A scratch copy of `references/example-model.json`, served by `live/server.mjs` on 127.0.0.1, and Monitor armed on `live/feedback.mjs watch`, per `SKILL.md` step 3.
- The session that drew the map, a top-level session in the desktop app, started one reader by an Agent call with `model: "sonnet"` and `run_in_background: true`. The reader used the built-in browser tools only. Its task said to ask one question with "Explain this", then re-read the page every 20 to 30 s, at most 15 times.
- The session answered per `SKILL.md` step 4: it wrote `explain` on the box and ran `publish.mjs`.

## Result
| What | Value |
|---|---|
| The Agent call returned | at once; the session went on working |
| Entries | 2 on the box `tax`: `explain` at 12:51:56Z, then `note` (the typed question) at 12:52:02Z |
| Entry to Monitor event | about 9 s |
| Entry to publish | 17 s |
| The reader saw the answer | at its first re-read (1 of 15 allowed), about 25 to 30 s after sending |
| Reader's verdict on the answer | settles the question |
| Reader run | 51.6 s, 19 tool calls, 71,304 tokens |
| Page's watching line | "Claude is watching" throughout; "Claude is writing an answer…" while the entries were open |

## What it means for the spec
- From a top-level session the loop runs as specified: the start does not block, and the answer reaches the page within about one re-read.
- The phase 3 block came from the trial's nesting (the answering role was itself a subagent), not from the skill's flow.
- One question can make two entries: "Explain this" queues an `explain`, and a typed question adds a `note`. A list of the reader's entries must hold both ids.
- Not shown here: many questions in a row, a session that is busy with the user's own clicks at the same time, a real map's size.
