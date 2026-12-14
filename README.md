# vados-skills

Skills for [Claude Code](https://claude.com/claude-code). Each one is a folder with a `SKILL.md`, so other agents that read that format can use them too. MIT licensed.

## Skills

| Skill | What it does | Needs |
|---|---|---|
| [design-flow-walkthrough](skills/design-flow-walkthrough) | Designs a feature, or explains existing PRs, as a live local graph you step through and comment on; Claude reworks the graph from your clicks, then writes the design doc. | Node.js; the map recheck needs the Claude desktop app's Browser pane |

Map recheck: the reader is a subagent that holds all of your session's tools (shell, files, web, MCP servers, anything that sends); it is told to use only the Browser pane, and nothing blocks the rest. It can read your review token and post as you. After the run, a check reports changes in the map folder only; it does not undo them and sees nothing elsewhere.

Step 2's re-read: each checker is a subagent that holds all of your session's tools; it is told to read your code only (`git show`, grep) and change nothing, and nothing blocks the rest.

Map recheck: the map folder's recheck files (recheck-report.md, feedback.ndjson) may quote your own instruction files, memory and review addresses; keep them out of commits and shares.

## Install only one skill

Each skill is its own plugin in this repo's marketplace, so you install only the ones you want:

```
/plugin marketplace add PrincipalLewis/vados-skills
/plugin install <skill>@vados-skills
```

For example `/plugin install design-flow-walkthrough@vados-skills`. The skill then runs as `/<skill>:<skill>`, or as the bare `/<skill>` while no other command uses that name. Or copy the folder instead (run the same lines again to update it):

```bash
rm -rf /tmp/vados-skills ~/.claude/skills/<skill>
git clone --depth 1 https://github.com/PrincipalLewis/vados-skills /tmp/vados-skills
cp -R /tmp/vados-skills/skills/<skill> ~/.claude/skills/
```

## Layout

```
skills/<skill>/                    one skill: SKILL.md plus the scripts and references it uses
.claude-plugin/marketplace.json    one plugin entry per skill
tests/<skill>/                     a skill's tests, run with node --test
.github/workflows/test.yml         runs them on every pull request
```

## Rules for every skill here

- Works on its own: copied alone into `~/.claude/skills/`, it needs nothing else from this repo. No paths into other skills.
- Nothing private: no secrets, no company names, data, internal docs or paths to a company's repos and folders. Where a skill needs a place's rules, it says "follow the place's own rules".
- Adding a skill takes three things in one PR: its folder under `skills/`, its entry in `marketplace.json` (`source` set to its folder, so an install copies only that folder), its row in the table above (with what it needs to run).
