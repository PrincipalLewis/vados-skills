
# Task: explain this PR with `design-flow-walkthrough`

Run the `design-flow-walkthrough` skill (Skill tool) in `explain` mode on this one PR. Say in the comment's first line that it is a walkthrough of the PR, not a design.

Use the skill's "In a cloud session" section as if `CLAUDE_CODE_REMOTE=true`, with these changes for CI:

- The folder is `ci-out/`. `model.json` goes there.
- Research from `ci-out/pr.diff` and `pr-head/` only, at the head commit. For a PR over ~2,000 changed lines, use one Explore agent per top-level area, as the skill says.
- Skip: the server, Monitor, `feedback.mjs`, `publish.mjs`, handling feedback, the Artifact tool, and `flow-images.mjs` (no browser). Do not ask the user anything.
- The skill's `explain` rule "mark `existing` only when `source` points at the code" still applies, with `source` paths into `pr-head/`.

Then, in order:

1. Write `ci-out/model.json` and validate it with `model.mjs` until it passes.
2. Build `ci-out/snapshot.html` with `snapshot.mjs`.
3. Write `ci-out/walkthrough.md` in the skill's `explain` format.
4. Write `ci-out/pr-comment.md`, with these parts after the opening sentences:
   - `**What changes**`: the main flow as 3–5 numbered steps, from what the user does to what they see.
   - `**Needs attention**`: the model's `issues` (with the quoted rule), plus open questions and risky spots, each with `path:line`. Put the most serious first, at most 7.
   - If the PR changes a skill in `skills/`, also check it against "Rules for every skill here" in `README.md` (works alone, nothing private, the three things for a new skill) and list any rule it breaks.
