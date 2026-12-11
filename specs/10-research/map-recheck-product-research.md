---
title: "Product Research: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
confidence: Low
source: /product-research
---

# Product Research: recheck of a new map by a reader with no context

What is known, from outside sources and from this repo, about a reader with no context who walks a newly drawn map and asks the session that drew it, before the user's first review.

**Confidence: Low**, the ceiling set by the phase 0 brief ([`map-recheck-brief.md`](map-recheck-brief.md)). The CONFIRMED / PARTIALLY CONFIRMED / UNCONFIRMED status on each finding counts how many sources agree. It says nothing about how well the finding transfers to this skill. No source tests an interactive architecture map, and the only internal data is one hand walk on one map.

Words used below: an *element* is a box or an arrow of the map (a node or an edge of `model.json`). A *flagged* element is one marked `changed` or `proposed`. A *step* is one step of a flow. *The session that drew the map* is the Claude session that has the context and answers the page's feedback.

**Sources** (web pages read on 2026-12-11 unless marked otherwise; "no date" means the page shows none):

Fresh-eyes reading and reviewer counts
- [Evaluate Interface Learnability with Cognitive Walkthroughs](https://www.nngroup.com/articles/cognitive-walkthroughs/) (2022-02-13)
- [The Curse of Knowledge in Economic Settings: An Experimental Analysis](https://ideas.repec.org/a/ucp/jpolec/v97y1989i5p1232-54.html) (1989; abstract)
- [Audience, Technical Writing One](https://developers.google.com/tech-writing/one/audience) (no date)
- [How to Test the Usability of Documents](https://www.uxmatters.com/mt/archives/2020/05/how-to-test-the-usability-of-documents.php) (2020-05-04)
- [Why You Only Need to Test with 5 Users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/) (2000-03-18)
- [Enough is enough... but five probably isn't](https://www.humanfactors.com/newsletters/enough_is_enough.html) (2004), a summary of [Beyond the five-user assumption](https://pubmed.ncbi.nlm.nih.gov/14587545/) (2003; not opened, its figures come from the summary)
- [The Theory Behind Heuristic Evaluations](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/theory-heuristic-evaluations/) (1994-11-01)
- [What you get is what you see: revisiting the evaluator effect in usability tests](https://ideas.repec.org/a/taf/tbitxx/v33y2014i2p144-162.html) (2014)

LLM agents as test readers
- [How Drasi used GitHub Copilot to find documentation bugs](https://opensource.microsoft.com/blog/2026/04/09/how-drasi-used-github-copilot-to-find-documentation-bugs/) (2026-04-09)
- [Synthetic Cognitive Walkthrough](https://arxiv.org/abs/2512.03568) (2025-12-03; figures read in the [full text](https://arxiv.org/html/2512.03568))
- [Can GPT-4o Evaluate Usability Like Human Experts?](https://arxiv.org/abs/2506.16345) (2025-06-19)
- [Synthetic Heuristic Evaluation](https://arxiv.org/abs/2507.02306) (2025-07-03; abstract)
- [UXAgent: simulating usability testing of web design with LLM agents](https://arxiv.org/abs/2504.09407) (2025-04-13)
- [Synthetic Users: If, When, and How to Use AI-Generated "Research"](https://www.nngroup.com/articles/synthetic-users/) (2024-06-21)
- [AgentA/B: automated web A/B testing with interactive LLM agents](https://arxiv.org/html/2504.09723) (2025-04-13)

Known failure modes
- [Can large language models provide useful feedback on research papers?](https://arxiv.org/abs/2310.01783) (2023-10-03)
- [Do inconsistent docs hurt AI coding agents?](https://developer.microsoft.com/blog/do-inconsistent-docs-hurt-ai-coding-agents/) (2026-11-25)
- [CLAMBER: identifying and clarifying ambiguous information needs](https://arxiv.org/abs/2405.12063) (2024-05-20)
- [Ask Early, Ask Late, Ask Right: clarification timing for long-horizon agents](https://arxiv.org/abs/2605.07937) (2026-05-08; abstract)
- [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548) (2023-10-20)
- [LLM Evaluators Recognize and Favor Their Own Generations](https://arxiv.org/abs/2404.13076) (2024-04-15)
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685) (2023-06-09)
- [Measuring Determinism in Large Language Models for Software Code Review](https://arxiv.org/abs/2502.20747) (2025-02-28)
- [Benchmarking VLMs for Software Architecture Diagram Understanding](https://arxiv.org/abs/2604.04009) (2026-04-05)

Claude Code and prices (official docs; no page date shown)
- [Subagents](https://code.claude.com/docs/en/sub-agents)
- [Skills](https://code.claude.com/docs/en/skills)
- [Model configuration](https://code.claude.com/docs/en/model-config)
- [Plugin manifest reference](https://code.claude.com/docs/en/plugins-reference) and [plugin components](https://code.claude.com/docs/en/plugins/components)
- [Tools reference](https://code.claude.com/docs/en/tools-reference)
- [Use Claude Code with Chrome](https://code.claude.com/docs/en/chrome)
- [Claude Code desktop app](https://code.claude.com/docs/en/desktop) (the Browser pane)
- [Sandboxing](https://code.claude.com/docs/en/sandboxing)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Vision](https://platform.claude.com/docs/en/build-with-claude/vision) (image token cost)

Browser tools
- [Playwright MCP](https://github.com/microsoft/playwright-mcp) (release v0.0.87, 2026-12-10) and its [snapshot page](https://playwright.dev/mcp/snapshots) (no date)
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) (release v1.16.0, 2026-12-09)
- [Chrome headless command line](https://developer.chrome.com/docs/automation-and-testing/headless-cli) (no date)
- [Playwright browsers](https://playwright.dev/docs/browsers) and [Puppeteer installation](https://pptr.dev/guides/installation) (no date)

Marking who sent a comment
- GitHub: [users API](https://docs.github.com/en/rest/users/users), [issue comments API](https://docs.github.com/en/rest/issues/comments), [GitHub App authentication](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/about-authentication-with-a-github-app) (no date)
- [GitLab users API](https://docs.gitlab.com/api/users/) (no date)
- [Gerrit changes REST API](https://gerrit-review.googlesource.com/Documentation/rest-api-changes.html) (docs build v3.15.0-rc4)
- [Slack `bot_message` event](https://docs.slack.dev/reference/events/message/bot_message) (no date)
- [CodeRabbit dashboard metrics](https://docs.coderabbit.ai/guides/dashboard-metrics) (no date); [HackerOne code review metrics](https://www.hackerone.com/blog/introducing-benchmarks-code-review-performance-metrics) (2020-11-10)

This repo, at `3657e69`
- `specs/90-measurement/results.md` (read only), `specs/10-research/map-recheck-brief.md`, `specs/00-vision/map-recheck-initiative-brief.md`
- `skills/design-flow-walkthrough/SKILL.md`, `live/server.mjs`, `live/feedback.mjs`, `live/graph.html`, `live/flow-images.mjs`, `live/snapshot.mjs`, `references/model.md`, `references/example-model.json`, `README.md`

---

## Scope and data sources

The skill's step 1 asks four questions. This run asks no one, so each answer comes from the briefs:

| Question | Answer | Source |
|---|---|---|
| Feature or area | An optional recheck step in `design-flow-walkthrough`, offered the first time the skill draws a map | initiative brief, Problem |
| Target users | The user who asked for the map, its first reader; through it, teammates who get the shared copy; the owner, who counts the change detail's questions from the same log | phase 0 brief, Ambiguities ("For whom?") and SP3 |
| Known prior art | None named. Inside the project: one hand walk on one real map by a Claude session, which asked through "Ask / comment" and found two wrong texts | initiative brief, Problem; `results.md`, Guardrail sources |
| Constraints | Public repo; the skill works on its own; the page listens on `127.0.0.1` only; one session handles feedback; the log has no sender field; "no context" is not given by the platform; tests run only in the workflow; SP3 must be settled before a recheck runs on a map the change-detail window counts. No budget or deadline is stated; the change-detail window runs until 2027-01-10 | phase 0 brief, Constraints; `results.md`, Schedule |

Data sources:

| Source type | State | Used for |
|---|---|---|
| Product analytics | None exist. The skill sends nothing anywhere (`results.md`, Setup check); the analytics tools reachable from this session hold no data on it, so none was queried | gap |
| User conversations | The owner's report of the hand walk, as written in the briefs | the one internal observation |
| Error logs | Not relevant | none |
| Business metrics | None | gap |
| Codebase | The skill's files and the specs in this repo | domain constraints |
| Competitor / market | Web search | prior art |
| Prior internal research | `results.md` (the baseline of 18 reviews) and the phase 0 brief | baseline |
| Community signals | Web search; little found beyond vendor docs and papers | thin |

Not available and not opened: the owner's map folders (public-repo rule). The time, usage and question list of the hand walk were not recorded (phase 0 brief, Gap). No user interviews exist, and nothing records whether a teammate reading the shared copy gets stuck.

**Step 2 (analytics first) result:** there are no analytics, so the baseline is `results.md`. It counts 31 questions on 442 flagged elements in 18 past reviews by one reader, 2,066 nodes and edges in all (about 115 a map, about 25 flagged). It puts authoring at about 30 s per flagged element and model growth at about 640 bytes per flagged element (41,389 to 56,161 bytes for one real map in the authoring trial). Before the release, a session walked one real map: 6 questions were logged, and 2 wrong texts were found during the walk (`results.md`, Setup check and Guardrail sources). Which question led to which fix is not recorded. The cart example has 10 nodes, 9 edges (9 flagged), 2 flows and 10 steps, and is 7,445 bytes as compact JSON (8,354 as stored).

---

## User Needs

### Finding: authors miss what their own text leaves out, and the usual fix is a reader who lacks the author's knowledge
**Evidence:** People who know more fail to set that knowledge aside when they predict what others will understand (curse-of-knowledge experiment, 1989). A technical-writing course names this as a cause of unclear docs. A cognitive walkthrough steps through a task as a new user and asks the same four questions at each step, for example whether the user will notice the right action and see that they made progress (cognitive walkthrough article). Document tests ask readers to paraphrase, mark passages plus or minus, or use the text for a task (document usability article). Inside the project, the hand walk on one real map logged 6 questions, and 2 wrong texts were found during the walk; which question led to which fix is not recorded (`results.md`).
**Agree / disagree:** the sources agree that the author is a poor judge of their own clarity. None of them tests a diagram of a software design.
**Source types:** prior research (web), internal report.
**Status:** CONFIRMED

### Finding: one reader finds only part of the problems, and a pass by one reader proves little
**Evidence:** In usability tests, one user finds about 31% of the problems, and 5 users about 85%, but only for comparable users (5-users article). In a resampling of 60 users, groups of 5 found between 55% and nearly 100% of the problems, and groups of 10 at least 82% (sample-size summary). One heuristic evaluator finds about 35% (heuristic evaluation article). Of 19 professionals who reviewed the same sessions, each found 32-33% of all reported problems; for a quarter or more of the shared problems, one rated a problem critical and another minor (evaluator-effect study).
**Agree / disagree:** the sources agree on the shape of the curve. They disagree on how many readers are enough.
**Source types:** prior research (web).
**Status:** CONFIRMED for human testers; for LLM readers not tested
**For this feature:** one recheck is one reader. "Nothing unclear" from it is weak evidence that the map is clear, and the curve gives no reason to expect it to match the user's own questions.

### Finding: what the user needs back is a list of where the reader got stuck and what changed
**Evidence:** The walkthrough method records a failure story at each step where a new user would get stuck (cognitive walkthrough article). An agent that follows tutorials as a new user writes a report with logs and screenshots and opens an issue on failure (tutorial-agent post). Researchers can question simulated testers after the run (UXAgent). The owner's idea asks for the same three lists: what was unclear, what was asked, what is still unclear (initiative brief).
**Agree / disagree:** they agree that the record is per step or per task. None measures which form of report users act on.
**Source types:** prior art (web), the brief.
**Status:** PARTIALLY CONFIRMED

### Finding: the recheck's gain may come through the session that answers, not through the reader
**Evidence:** The phase 0 brief reads the hand walk as the session finding its own wrong texts while answering (Key insight 1). `results.md` says only that they were found while reading the map, not which question led to them (Guardrail sources). Answers the session writes as `explain` show on the element to every later reader (`SKILL.md` step 4; `graph.html` L452).
**Agree / disagree:** one internal walk, read two ways. No outside source found has an author answering the reader: the tutorial-agent post describes none during a run. No source measures how many questions lead to a fixed text.
**Source types:** internal report, code.
**Status:** UNCONFIRMED

### Finding: a clarity reader is not a fact check
**Evidence:**
- The owner's idea has the reader judge whether the map makes sense and can be understood without context (initiative brief, Problem). With no context and no code, a reader can judge clarity and contradictions inside the map, not whether a text matches the code.
- The hand walk's two wrong texts were a wrong method name under Today and a figure measured on a smaller setup under Planned (`results.md`, Guardrail sources). The first takes the code to catch, the second a measurement. The phase 0 brief reads them as surfacing while the session with context answered; `results.md` does not say which question led to them.
- `references/model.md` L87 tells the author to read every `today` text of a `changed` element in the code. `live/model.mjs` checks only that a `source` is an https URL, not that the text matches the code (L50).
- Answer to "understandable, or no wrong facts?", as the owner's idea gives it: the reader judges understandability; wrong facts need a separate check. This narrows the phase 0 brief's "both" (Ambiguities).

Options for phase 2 (none tested):
- The reader also follows `source` links to the code. It may catch a wrong Today text, but opening the code is the author's context the "no context" rule keeps out (risk below).
- A script checks that each `source` link resolves at its pinned commit. It catches a dead link, not a wrong text.
- The drawing session re-reads its own Today cells against the code: the 5-cell re-read, which has no source in the skill (`results.md`, Setup check). `results.md` asks for a reader who did not write the cells, so this is a variant.
- The reader's questions prompt the answering session to re-check the code before it answers.
- The null: no recheck.

No option checks a Planned figure against a measurement.
**Agree / disagree:** the walk's record and the owner's idea agree; no outside source.
**Source types:** internal report, the briefs, code.
**Status:** PARTIALLY CONFIRMED (the wrong texts needed code or a measurement); UNCONFIRMED (that a reader without code misses them: not tested)

---

## Market Landscape

### Finding: LLM agents already serve as test readers of docs and web pages, but none of interactive design maps
**Evidence:** A weekly synthetic-user agent follows a project's tutorials in a container with a browser tool. It runs every command exactly as written and checks the output, so most failures are hard ones (a command or its output does not match), not judged clarity. Over 200+ sessions it found 18 distinct issues; the team fixed issues it found, with three examples given and no total. It starts on Gemini Pro and retries on Claude Opus after a failure, so it is not Sonnet evidence (tutorial-agent post). Transfer to a map reader is weak. LLM persona agents run a pilot usability study on a live site before the human study, and the paper frames them as a pilot, not a replacement (UXAgent). AI heuristic evaluation has been compared with human evaluators on apps (synthetic heuristic evaluation; GPT-4o study).
**Agree / disagree:** all sources use the agent before or beside human readers, never instead of them. No product or paper found walks an architecture or flow map with a question channel back to its author.
**Source types:** prior art (web).
**Status:** CONFIRMED (that the practice exists); the gap for maps is UNCONFIRMED

### Finding: LLM readers report fewer problems than people, and how many they find differs by setup
**Evidence:**
- Synthetic cognitive walkthrough (GPT-4 and Gemini 2.5 Pro against 10 people): LLM runs finished more tasks than people (100% and 97.2% against 88.2%) but flagged far fewer failure points, 0.6 (GPT-4) and 0.5 (Gemini) per run against 7.5 per person. All runs together found 3 distinct failure points, the people 10. With extra prompting they could predict where people fail.
- GPT-4o found 21.2% of the issues expert evaluators found, plus 27 new ones, several of them false positives.
- Synthetic heuristic evaluation reports the opposite: GPT-4 found 73% and 77% of issues on two apps, against 57% and 63% for five human evaluators, with stable results across runs. It struggled with issues that span several screens. Claude 3.5 Sonnet found 57% and 58%, the lowest of the three models tried.
- Synthetic users gave vague, favourable feedback with no priorities (synthetic users article).
- Models: the only Claude result in these studies is Claude 3.5 Sonnet's above. None tests a current Sonnet. UXAgent's model was not found in its text.
**Agree / disagree:** the sources disagree on how much is found (21% to 77% of expert issues). Two of them agree that a reader which completes the task can still miss what a person stumbles on.
**Source types:** prior research (web).
**Status:** PARTIALLY CONFIRMED

### Finding: marking the sender on the entry itself is the common pattern, and metrics that leave out bots rely on that mark
**Evidence:**
- GitHub: an app's account has `type` "Bot" and a `[bot]` login, and a comment can carry `performed_via_github_app`. `author_association` cannot tell a bot from a person (an observed bot comment reads CONTRIBUTOR). A token that acts on behalf of a user attributes the action to that user, and the bot mark is lost.
- GitLab: user records carry a `bot` field, and the users list filters on `humans` and `exclude_humans`.
- Gerrit: a review `tag` with an `autogenerated:` prefix lets the web UI hide automated messages and votes. A separate `is_ai` field on comments, votes and the review input marks entries an AI agent created; it is not set when false.
- Slack: messages carry `bot_id` and, for older apps, `subtype: bot_message`.
- Two review-metrics products leave out automation accounts when they count human reviewers or comments, and one notes that reclassifying an account changes past figures (review-metrics docs in Sources).
**Agree / disagree:** all agree on a mark stored with the entry. None keeps a separate list of ids, which is the change-detail plan's current workaround (`results.md`, Window).
**Source types:** vendor docs (web).
**Status:** CONFIRMED
**For this feature:** the page's POST carries the session token the user's own clicks carry (`graph.html` L462-463), so a reader driving the page looks like the user, as a GitHub token acting for a user does.

---

## Domain Constraints

### Finding: a new subagent starts without the conversation, but not without context
**Evidence:**
- A subagent gets a fresh context window with its own system prompt and the task message. It does not see the conversation or the files the parent read (Subagents, "What loads at startup").
- It still loads the whole CLAUDE.md hierarchy, a git status snapshot and any skills its definition preloads. It inherits the parent's MCP tools and shares the filesystem. Auto memory is not loaded, per the docs.
- `omitClaudeMd: true` in an agent definition (frontmatter or `--agents` JSON; Claude Code v2.1.271 or later) drops the user, project and local CLAUDE.md; managed policy files still load. The built-in Explore and Plan agents skip CLAUDE.md.
- With fork mode on, as it is by default, Claude can also start a fork, which inherits the whole conversation (Subagents, "Fork the current conversation"). A reader that is a fork has full context. A skill with `context: fork` is not one: its subagent does not see the conversation (Skills).
- A plugin can ship agent definitions (Plugin manifest reference, `agents`). A skill copied alone into a skills folder carries none (`README.md` L39 requires that it work so).
- Through the shared filesystem the reader can open `model.json`, `feedback.ndjson`, `design-notes.md` and the code, all of which the session that drew the map wrote or read.
- A check for phase 3, not used for any conclusion here: one subagent of this phase (one setup, 2026-12-11) saw in its opening context the user's and the project's instruction files, an index of the user's auto memory, the full skills list and many MCP tools. The docs say auto memory is not loaded. The cause was not checked.
**Agree / disagree:** the docs pages agree with each other. The one observation differs on memory and is left to phase 3.
**Source types:** vendor docs (web), code; one first-hand observation, unchecked.
**Status:** CONFIRMED (no conversation history); PARTIALLY CONFIRMED (what else loads: one docs page)
**For this feature:** "no context" has to be written as a rule (what the reader may open) and checked, as the phase 0 brief says.

### Finding: the model can be chosen per call, but "Sonnet" is an alias that can resolve to another model
**Evidence:**
- The Agent tool takes a `model` alias per call (`sonnet`, `opus`, `haiku`, `fable`). It wins over the definition's `model` field, which wins over `CLAUDE_CODE_SUBAGENT_MODEL` and then the parent's model.
- `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (Claude Code v2.1.257 or later) makes Claude Code ignore both the per-call and the definition model (Subagents).
- On the Anthropic API, `sonnet` resolves to Claude Sonnet 5.5. Other providers can map it to an older Sonnet, for example Sonnet 4.5 on one cloud provider.
- A subagent whose model is blocked runs on a fallback model instead of failing (Model configuration).
- A skill with `context: fork` runs in a subagent, and its `model` field sets that subagent's model (Skills).
**Agree / disagree:** the pages agree.
**Source types:** vendor docs (web).
**Status:** CONFIRMED
**For this feature:** the report can name the model that actually ran, rather than assume it.

### Finding: a skill can start the reader in its text, or run itself in a subagent, and only Claude Code reads the second way
**Evidence:**
- The Skills page does not say whether a skill's text may tell the session to call the Agent tool: not stated. This skill already does it: step 1 sends "one Explore agent per repo" for large changes (`SKILL.md` L26).
- `context: fork` runs a skill in a subagent, `agent` picks the subagent type and `model` its model (Skills).
- These fields are Claude Code extensions. Outside Claude Code, uploads accept only the open standard's fields (`name`, `description`, `license`, `compatibility`, `metadata`, `allowed-tools`) and reject the others (Skills).
**Agree / disagree:** one docs page and the skill's own text.
**Source types:** vendor docs (web), code.
**Status:** PARTIALLY CONFIRMED

### Finding: whether the reader runs in the background depends on the setup, and a foreground reader would block the session that must answer it
**Evidence:**
- With nothing configured, a subagent Claude starts from the main conversation runs in the background. The main session keeps working, and the result arrives later.
- In interactive terminal, VS Code and desktop sessions, fork mode is on by default (from v2.1.302; in the terminal from v2.1.232), and Claude cannot wait for a subagent. With fork mode off (`CLAUDE_CODE_FORK_SUBAGENT=0`), with `claude -p` or with the Agent SDK, Claude can wait, on its own judgment or when asked. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` makes it wait for every subagent. The `background: true` field keeps one in the background even when Claude asks to wait (Subagents).
- A per-call `run_in_background` flag on the Agent tool was not found in the docs; the tools reference names it for Bash commands only.
- A background subagent keeps every MCP tool, plus Bash, Monitor and SendMessage. Its permission prompts appear in the main session.
- Nested subagents reach up to three levels below the main conversation (Subagents).
- The question channel already works without chat: the page posts to `feedback.ndjson`, the session's Monitor on `feedback.mjs watch` prints a `NEW` line, and the session publishes. Meanwhile the page shows "Claude is writing an answer…" on the element, then "Claude explains" with the answer (`SKILL.md` steps 3-4; `graph.html` L452-453; the page polls every 1.5 s, L526).
- If the reader runs in the foreground, the session waits on it and never handles the `NEW` line. That deadlock is inferred from the above, not observed. It can arise only where Claude waits: fork mode off, `-p`, the Agent SDK, background tasks off, and the forked-skill cases below.
**Agree / disagree:** the docs agree; the deadlock is an inference.
**Source types:** vendor docs (web), code.
**Status:** CONFIRMED (what decides background); UNCONFIRMED (the deadlock)

### Finding: a forked skill runs in the background by default, except in listed setups
**Evidence:** A skill with `context: fork` runs in the background; `background: false` makes the turn wait for it. Claude Code waits anyway in the VS Code extension's chat panel, with `-p`, with the Agent SDK, with `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1`, while an earlier run of the same skill is still going, and when a session-scoped scheduled task fires the skill (Skills, "Run skills in a subagent"). The Subagents page defers to these rules for forked skills, whether or not fork mode is on.
**Agree / disagree:** the two pages agree.
**Source types:** vendor docs (web).
**Status:** CONFIRMED
**For this feature:** a recheck run as a forked skill waits in the VS Code chat panel, a setup where the deadlock above could arise.

### Finding: several kinds of browser tool can drive the page, and each one may be missing
**Evidence:**
- **Desktop Browser pane:**
  - The Claude Code desktop app's pane opens local addresses (127.0.0.1, ::1, localhost) with no per-site approval, and Claude can click, read the DOM and take screenshots (desktop docs).
  - It has no CLI equivalent, and SSH sessions do not get its tools.
  - The docs do not say whether subagents can use it. On this setup, the tool list of this phase's subagent included it.
- **Claude in Chrome:**
  - Needs the extension, a direct Anthropic plan and `/login`. It is unavailable through third-party providers and off under zero data retention.
  - It acts in a visible Chrome window that shares the user's logins, and keeps its tabs in a tab group per session (Chrome docs).
- **Browser automation MCP servers (Playwright MCP, Chrome DevTools MCP):**
  - The user installs them. Both read the page as a text accessibility tree with element references and say to prefer that over screenshots.
  - Both have headless and isolated-profile options, and a persistent profile serves one browser at a time.
  - Playwright MCP can hide a `token` query value in its output. It uses installed Google Chrome by default.
  - Elements with no accessible role can be clicked only by coordinates, which needs an opt-in vision mode (both repos).
- **A server declared in the reader's agent definition:**
  - An agent definition's `mcpServers` can define a server inline. It connects when the subagent starts, disconnects when the last agent using it finishes, and stays out of the main conversation. The docs' example runs Playwright MCP with `npx -y @playwright/mcp@latest` (Subagents).
  - Plugin agents ignore `mcpServers`; a plugin can add the server only at plugin level (`.mcp.json` or the manifest), not scoped to the reader (plugin components). A skill copied alone carries no agent definition (`README.md` L39). So this path needs a user or project agent file, which the skill cannot ship.
- **No browser tool:**
  - `chrome --headless --dump-dom` prints the rendered DOM but cannot click (Chrome headless docs). The skill already runs it in `flow-images.mjs`, on a read-only copy with a throwaway profile.
  - Puppeteer or the Playwright library can click, but each downloads a browser on install, a dependency the skill does not have today.
  - A plain HTTP client can GET `/api/state` and POST `/api/feedback` with the session token (`server.mjs` L71-92), with no browser at all. That reads the raw model rather than the page.
- **Cloud sessions:** there is no reachable local page at all (`SKILL.md`, "In a cloud session").
- **Sandbox:** the Claude Code sandbox lets `localhost` through but needs an `allowedDomains` entry for a raw `127.0.0.1`, while MCP servers run outside it (Sandboxing). The server accepts only `127.0.0.1` (`server.mjs` L68), so a sandboxed HTTP fallback needs that entry.
- **Other hosts:** the README says other agents can read the skill format, so a host may have no subagents either (`README.md` L3).
- **What a text snapshot of this page shows:** each box is a `<button>` with a label that names it, its level and its status (`graph.html` L268-270). The arrows are drawn in an `<svg>` marked `aria-hidden="true"` (`graph.html` L121), so a snapshot-based tool reaches an arrow only through a flow step, which selects the step's arrow, or through a click by coordinates.
**Agree / disagree:** the docs agree on what each tool does.
**Source types:** vendor docs (web), code, one observation.
**Status:** CONFIRMED

### Finding: the server cannot tell the reader's entries from the user's, and drops any extra field
**Evidence:** Each entry is built from a fixed list: `id`, `createdAt`, `type`, `targetType`, `targetId`, `optionId`, `flowId`, `stepId`, `version`, `revision`, `text` (`server.mjs` L87-89). A `sender` field in the POST is dropped. One token serves every client of the page (`server.mjs` L16, L69). `explain` accepts an optional `text`, while `note` requires one (`server.mjs` L55-56). The optional text can carry the reason the owner's idea asks for. The page's buttons include "This is wrong" and "Use this instead" (`graph.html` L132, L458), so the rule "never 'This is wrong', never pick an option" is not enforced by the page.
**Agree / disagree:** read from the code, the only source, which is authoritative for what it does.
**Source types:** code.
**Status:** CONFIRMED

### Finding: the cost of a recheck grows with the length of the walk, and the answering session may cost as much as the reader (estimate)
**Evidence (list prices):** Claude Sonnet 5.5 costs $2 per million input tokens, $2.50 for a 5-minute cache write, $0.10 for a cache hit and $10 for output. Claude Opus 5.5 costs $4, $5, $0.20 and $20. Claude Haiku 5.5 costs $0.10 input and $0.50 output for prompts up to 100,000 tokens (Pricing page, read 2026-12-11). On a subscription plan these figures are an equivalent, not a bill: the run uses plan limits. One published figure for simulated web sessions: 1,000 sessions used about 875 million tokens and cost about $2,925, about $2.9 a session (AgentA/B, on Claude 3.5 Sonnet; other task).

**Measured on the cart example** (bytes/4 as a token estimate, not a tokenizer count): `example-model.json` is 8,354 bytes as stored, about 2,100 tokens. Its read-only snapshot (`snapshot.mjs` on a copy of the model), rendered with `chrome --headless --dump-dom`, holds 1,927 bytes of text at its opening view with scripts and styles removed, about 480 tokens. That is the snapshot, not the live page or an accessibility tree, so it is a floor for one view.

**Estimate.** Assumed, not measured, except the prices.
- Assumed turns: one turn per step, one per element no step shows, three per question (ask, wait, read the answer), and 10 for setup and report. An arrow no step uses can be reached only by a click by coordinates (finding above), which may need a screenshot and so cost more.
- Assumed page text per turn: about 2,000 tokens of side panel or accessibility tree, an unsourced assumption, about 4 times the measured floor above. The context then grows by that much each turn and is re-read from cache on the next.
- Assumed fixed context: 25,000 tokens (system prompt, tools, task), unsourced. Assumed output: 600 tokens a turn, thinking included.
- Assumed speed: 5-15 s a turn.

| Map | Elements | Steps (assumed) | Questions (assumed) | Turns | Reader cost, Sonnet 5.5 (assumed, not measured) | Reader time (assumed, not measured) |
|---|---|---|---|---|---|---|
| Cart example | 19 | 10 | 3 | about 40 | about $0.6 | 3-10 min |
| Small | 25 | 15 | 5 | about 55 | about $1 | 5-14 min |
| Medium | 60 | 30 | 8 | about 100 | about $2.4 | 8-25 min |
| Past average, all elements | about 115 | 50 | 10 | about 160 | about $4.7 | 13-40 min |

Most of each figure is cache reads: turns times the mean context. For the medium map, 100 turns × 125,000 tokens is 12.5 million tokens, about $1.25.

The session that drew the map pays per question as well. It reads the entry, opens the code, edits a draft, publishes and replies, maybe 5-10 turns on its own context of maybe 100,000-300,000 tokens. It is priced on Opus 5.5, an assumption about the user's model. That is roughly $0.35-0.75 a question, or $2-7.5 for 5-10 questions, as much as the reader or more. Its time for a question is 1-3 min while the reader waits (estimates).

**Agree / disagree:** one outside figure, other setup.
**Source types:** vendor price list (web), code, estimate.
**Status:** UNCONFIRMED. The cart example understates a real map: it has 19 elements against about 115 on average.

### Finding: two runs of the same reader may not flag the same things
**Evidence:** Four models reviewing 70 commits five times each at temperature 0 still gave different reviews (code review determinism study). The tutorial agent sometimes retried a command and sometimes gave up, and the team added retries with model escalation, Gemini Pro then Claude Opus (tutorial-agent post). Synthetic heuristic evaluation reports stable results across runs.
**Agree / disagree:** mixed.
**Source types:** prior research (web).
**Status:** PARTIALLY CONFIRMED
**For this feature:** the phase 0 question "what counts as unclear, so two rechecks of one map flag the same things" has no answer in the sources. A fixed question list per step, as in the cognitive walkthrough, is the nearest prior art.

---

## Risks

### Risk: a silent reader passes an unclear map
**Evidence:** LLM walkers (GPT-4, Gemini 2.5 Pro) finished tasks and flagged 0.6 failure points per run against 7.5 per person, 3 distinct points from all runs against 10 from 10 people (synthetic cognitive walkthrough). Synthetic users gave vague, favourable feedback (synthetic users article). LLMs are poor at spotting ambiguity, and prompting tricks can make them overconfident (CLAMBER, on Llama 2, Vicuna and GPT-3.5; weak transfer, since it tests user queries). Neither the walkthrough study nor CLAMBER tests a Claude model.
**Severity:** HIGH

### Risk: a clean recheck is read as "no wrong facts"
**Evidence:** The reader judges clarity; the hand walk's wrong texts took the code or a measurement to catch (finding above). A report of "nothing unclear" can pass a map with a wrong method name.
**Severity:** HIGH

### Risk: the reader asks newcomer questions the user would not ask
**Evidence:** LLM feedback on papers was called generic by some authors, and it commented on implications 7.27 times as often as human reviewers (paper-feedback study). The phase 0 brief lists the same doubt under "Evidence against". The baseline's questions come from one reader who knows the domain (`results.md`).
**Severity:** MEDIUM

### Risk: the reader accepts a wrong answer, or acts on the wrong text it noticed
**Evidence:** Agents noticed that two docs pages disagreed and still followed the outdated one, in 10 of 15 runs for one model (inconsistent-docs study). Assistants match the user's view over the truth (sycophancy study; weak transfer). A reader may take the drawing session's answer as settled, so a wrong text gets an explanation instead of a fix.
**Severity:** MEDIUM

### Risk: a model goes easy on model-written text
**Evidence:** Models recognise their own text and favour it more the better they recognise it (self-preference study). LLM judges show position, length and self-enhancement bias (MT-Bench study). No source tests a model reading text written by another model of the same family. Weak transfer, since both studies score answers.
**Severity:** LOW

### Risk: the recheck changes the change-detail measurement it must stay out of
**Evidence:** The reader's entries carry no sender and cannot carry one today (finding above). The window counts maps until 2027-01-10 and leaves out session entries only by an id list kept by hand (`results.md`, Window). The answers also land as `explain` on elements before the user reads them, so the user may ask fewer questions because of the recheck. The primary metric could then fall for a reason the change detail did not cause (`results.md`, "Other causes").
**Severity:** HIGH

### Risk: "no context" leaks
**Evidence:** CLAUDE.md, preloaded skills and the shared filesystem reach every subagent, and a fork carries the whole conversation (finding above). A reader that opens `design-notes.md`, the model file or the code reads the author's context, and its questions stop being a newcomer's.
**Severity:** MEDIUM

### Risk: cost and time run past what the owner accepts
**Evidence:** On a map of past average size, the estimate is about 160 turns and 13-40 min for the reader, plus the drawing session's work per question (estimate above). The hand walk's time and usage were not recorded (phase 0 brief, Gap). Without a cap on questions and turns, a long map costs several times a short one.
**Severity:** MEDIUM

### Risk: the user is interrupted or confused while the reader runs
**Evidence:**
- Permission prompts of a background subagent appear in the main session (Subagents).
- Claude in Chrome acts in the user's own visible browser (Chrome docs).
- The reader's pending entries show on the user's page as "Feedback on this is waiting for Claude" on elements the user never asked about (`graph.html` L459).
- The page accepts any button press from the reader, "This is wrong" and "Use this instead" included (finding above).
**Severity:** LOW

### Risk: no browser tool, or no subagent, on the user's host
**Evidence:** Each browser path needs the desktop app, the extension and a direct plan, an MCP server the user installed, or a user or project agent file that declares one. Cloud sessions have no local page. Other agent hosts may have no subagents (findings above).
**Severity:** MEDIUM

---

## Summary

Status counts source agreement. Confidence is capped at Low for every row (the phase 0 ceiling).

| # | Finding | Category | Status | Confidence |
|---|---------|----------|--------|-----------|
| 1 | Authors miss their own gaps; a reader without their knowledge is the usual fix | User Needs | CONFIRMED | Low |
| 2 | One reader finds only part of the problems; a pass proves little | User Needs | CONFIRMED for human testers; LLM readers not tested | Low |
| 3 | The user needs where the reader got stuck and what changed, per step | User Needs | PARTIALLY CONFIRMED | Low |
| 4 | The gain may come through the session that answers | User Needs | UNCONFIRMED | Low |
| 5 | A clarity reader is not a fact check; the walk's wrong texts took code or a measurement | User Needs | PARTIALLY CONFIRMED / UNCONFIRMED | Low |
| 6 | LLM test readers exist for docs and pages, none for design maps; the tutorial agent transfers weakly | Market | CONFIRMED / gap UNCONFIRMED | Low |
| 7 | LLM readers report fewer problems than people; results differ by setup; no current Claude model tested | Market | PARTIALLY CONFIRMED | Low |
| 8 | A sender mark on the entry is the common pattern for leaving bots out of metrics | Market | CONFIRMED | Low |
| 9 | A new subagent has no conversation, but still loads instruction files and shares the filesystem; a fork has it all | Constraints | CONFIRMED / PARTIALLY CONFIRMED | Low |
| 10 | The model can be set per call; `sonnet` is an alias that can resolve elsewhere | Constraints | CONFIRMED | Low |
| 11 | A skill can start the reader in its text, or run itself in a subagent (Claude Code only) | Constraints | PARTIALLY CONFIRMED | Low |
| 12 | Background or foreground depends on the setup; a foreground reader would block the answering session | Constraints | CONFIRMED / deadlock UNCONFIRMED | Low |
| 13 | A forked skill runs in the background by default, except in listed setups | Constraints | CONFIRMED | Low |
| 14 | Several browser paths, each possibly missing; an inline server needs a user or project agent file; arrows are hidden from text snapshots; HTTP works without a browser | Constraints | CONFIRMED | Low |
| 15 | The server drops a sender field and cannot tell reader from user | Constraints | CONFIRMED | Low |
| 16 | About $1-5 and 5-40 min of reader time per map, plus the answering session's work (assumed, not measured) | Constraints | UNCONFIRMED | Low |
| 17 | Two runs may not flag the same things | Constraints | PARTIALLY CONFIRMED | Low |

Risks: 3 HIGH (silent pass; a clean recheck read as "no wrong facts"; the change-detail measurement), 5 MEDIUM, 2 LOW.

---

## Next Steps

- Run `/hypotheses` (phase 2) from these findings.
- Phase 2 tests clarity and wrong facts separately: one set of hypotheses for whether the reader finds unclear text, one for the fact-check options (the reader follows `source` links, a script checks the links, the drawing session re-reads its Today cells, each question prompts a re-check of the code, or none).
- Open questions for phase 2, each testable on the cart example in phase 3:
  - Does a reader with no context, on Sonnet, ask questions that lead to fixed texts? How many does the session answer with no change? (The hand walk recorded no link from question to fix, so it gives no rate to beat.)
  - Do its questions overlap the ones the owner asks at the first review?
  - Which browser path is present on the owner's usual host, which order to try them in, and is the HTTP path acceptable as reading "as a reader would"?
  - Where does the sender mark go: a field on the entry (the server must keep it), the ids in the model, or a separate file? Which one can the count script read?
  - Which cap fits: questions per map (the hand walk asked 6), turns, or minutes?
  - What may the reader open beyond the page, and which agent setup gives that (`omitClaudeMd`, a built-in agent that skips CLAUDE.md, or a rule in the task; never a fork)? What does a subagent's opening context hold on the owner's host (the memory observation above)?
  - Does a fixed question list per step make two runs flag the same things?
  - Should a recheck run on `explain`-mode maps too, and on maps the change-detail window counts?
- Then `/pm` (phase 4) writes the spec from the validated hypotheses.
