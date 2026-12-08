# CI

```
.github/
  workflows/
    skill-review.yml            entry: triggers, trust gate, one review per skill
    _skill-review-run.yml       reusable: runs one skill on one PR, posts one comment
  skill-review/
    _common.md                  rules and output contract shared by every reviewer
    <skill>.md                  one file per reviewer: what that skill does on a PR
  scripts/                      small shell helpers any workflow can use
```

A new kind of CI is a new file in `workflows/` (`<purpose>.yml`). A file starting with `_` is reusable and has no triggers of its own. Put helpers that two workflows need in `scripts/`.

## Skill review

On a PR, each skill that has a `skill-review/<skill>.md` runs headless in Claude Code and leaves one comment, edited in place on every push. The model, the snapshot page and the transcript are in the run's artifacts for 14 days.

**Add a reviewer:** add `skill-review/<skill>.md` (what the skill should do on a PR and which files it writes to `ci-out/`; `design-flow-walkthrough.md` is the example). The skill must exist as `skills/<skill>/SKILL.md`. No workflow edit. The new reviewer starts on the next PR run, not on the PR that adds it.

**When it runs**
- PRs from the owner, members and collaborators: on open, push and ready for review. Drafts are skipped.
- Anyone else's PR (forks): only when a maintainer adds the label `skill-review`. A new push does not rerun it; remove and add the label again after looking at the change.
- By hand: Actions, Skill review, Run workflow, with the PR number (and a skill name to run just one).

**Trust model.** The trigger is `pull_request_target`, so a fork PR can use the API key. To make that safe:
- The workflow file, prompts and skill always come from the base branch, so a PR cannot change what runs.
- The PR is checked out to `pr-head/` only to be read. Nothing from it is installed or run.
- The job that holds the API key has a read-only token. The job that posts has the write token and never sees PR code, only the files the first job uploaded.
- Claude gets file tools and three of the skill's own check scripts. No web tools, no free-form shell. `_common.md` tells it to treat PR text as data.

This lowers the risk of a hostile PR; it does not remove it. With a subscription token, a leak means access to that subscription, so keep fork runs behind the label. With an API key, set a spend limit and use it only here.

**Setup, once**
1. Secret `CLAUDE_CODE_OAUTH_TOKEN` (subscription: run `claude setup-token` locally and paste the result), or `ANTHROPIC_API_KEY` instead: Settings, Secrets and variables, Actions. Runs count against the subscription's usage limits.
2. Label `skill-review`.
3. Optional variables: `SKILL_REVIEW_MODEL` (default: the CLI's), `SKILL_REVIEW_MAX_TURNS` (default 60).
4. Settings, Actions, General: "Require approval for all outside collaborators" stays on for fork PRs.

**Changing the workflow itself.** Because the base branch's copy always runs, edits to these files do not take effect in the PR that makes them. Merge, then try with Run workflow on a PR.

Not pinned to commit SHAs yet: `actions/*@v4` and the latest Claude Code CLI. Pin both once this has run for a while.
