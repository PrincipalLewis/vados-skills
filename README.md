# vados-skills

Skills for [Claude Code](https://claude.com/claude-code). Each one is a folder with a `SKILL.md`, so other agents that read that format can use them too. MIT licensed.

## Skills

| Skill | What it does | Needs |
|---|---|---|
| [design-flow-walkthrough](skills/design-flow-walkthrough) | Designs a feature, or explains existing PRs, as a live local graph you step through and comment on; Claude reworks the graph from your clicks, then writes the design doc. | Node.js |

## Install only one skill

Each skill is its own plugin in this repo's marketplace, so you install only the ones you want:

```
/plugin marketplace add PrincipalLewis/vados-skills
/plugin install <skill>@vados-skills
```

For example `/plugin install design-flow-walkthrough@vados-skills`. Plugin skills are namespaced: the skill then runs as `<skill>:<skill>`. To keep the bare name, copy the folder instead (run the same lines again to update it):

```bash
rm -rf /tmp/vados-skills ~/.claude/skills/<skill>
git clone --depth 1 https://github.com/PrincipalLewis/vados-skills /tmp/vados-skills
cp -R /tmp/vados-skills/skills/<skill> ~/.claude/skills/
```

## Layout

```
skills/<skill>/                    one skill: SKILL.md plus the scripts and references it uses
.claude-plugin/marketplace.json    one plugin entry per skill
.github/                           CI: skills that review pull requests (see .github/README.md)
```

## Rules for every skill here

- Works on its own: copied alone into `~/.claude/skills/`, it needs nothing else from this repo. No paths into other skills.
- Nothing private: no secrets, no company names, data, internal docs or paths to a company's repos and folders. Where a skill needs a place's rules, it says "follow the place's own rules".
- Adding a skill takes three things in one PR: its folder under `skills/`, its entry in `marketplace.json`, its row in the table above (with what it needs to run).
- A skill that should also review pull requests adds a fourth, in a later PR: `.github/skill-review/<skill>.md`.
