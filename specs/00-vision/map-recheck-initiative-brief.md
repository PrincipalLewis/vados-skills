---
title: "Recheck of a new map by a reader with no context"
status: active
created: 2026-12-11
route: Full Cycle
phases: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
mode: automatic
---

# Recheck of a new map by a reader with no context

## Problem

The design-flow-walkthrough skill draws a map and hands it to the user. Nobody but its author has read it at that point. A hand walk on one real map, by a Claude session asking through "Ask / comment" with a logged reason for each question, found two wrong texts. The change detail's measurement asks for a re-read of 5 Today cells at each map's first revision, and the skill has no step for it.

The owner's idea: the first time the skill draws a map, it asks the user whether to run a recheck with a Sonnet subagent that has no context. On no, nothing happens. On yes, the subagent opens the live page as a reader would, goes over every flow and every step, and judges whether the map makes sense and can be understood without context. Where something is unclear it asks the session that has the context through the page's own buttons ("Explain this", "Ask / comment"), with a logged reason for each question; the session answers or revises the map as for any reader. At the end the subagent reports what was unclear, what it asked, and what is still unclear.

The split into four problems, with evidence: [`../10-research/map-recheck-brief.md`](../10-research/map-recheck-brief.md).

## Route

Full Cycle: Phases 0, 1, 2, 3, 4, 5, 6, 7, 8, 9
Skipped: none. One hand walk by a session on one map shows that questions through the page find wrong texts; it does not show that a subagent with no context, on Sonnet, finds them at a cost the owner accepts. No hypothesis is confirmed, so the discovery phases run.

## Context

- The change detail on flagged boxes was released on 2026-12-11 (#31, after-release work #35). Its measurement counts reader questions from `feedback.ndjson` until 2027-01-10 and must leave out questions a session sent; today the log does not mark who sent an entry (`specs/90-measurement/results.md`, Window).
- Points the design must settle (start note): how the subagent reaches the page (browser tools, a fallback when none is available, the Sonnet model choice); how its questions are marked or listed; cost and time per map, and a cap on the number of questions; what the subagent may not do (never "This is wrong", never pick an option, no edits).
- Examples in this run use `skills/design-flow-walkthrough/references/example-model.json`. No company names, people's names, ticket ids or real map data in any file, PR or issue (`README.md` L40; the start note). The owner's real map folders are never opened, committed or named.
- Two other sessions work in their own worktrees on the same skill (a measurement count script; a Planned column per variant). This run keeps out of their files.
- The first real use: the owner's next newly drawn map, rechecked before the owner's first review.

## Setup

- setup: local; rows applied: none (`knowledge/setup-rules.md` at 18dc56e)
- integration branch: `main` (the start note; the base of every merged item PR of this repo, #31)
- feature branch: `feature/map-recheck`, cut from `origin/task/specs-trim` at `e5e3558` because #36 (the trim of `specs/`) was open on 2026-12-11; until #36 merges, the item PR into `main` also carries #36's commit
- item: none
- production: `main` of this repo; the README's install lines read the skill from it (`README.md` L17, L24). It is reached only by merging the item PR, which only the owner does (the start note): a release the owner gates, so phase 8 splits at the release. Before the release the close step can say only "Ready for release: phases 0-8 before production proven"; phase 8's after-release part and phase 9 run on a resume after the owner's merge
- project docs: product `specs/change-detail-on-flagged-boxes.md` (the released change detail); decisions `specs/40-decisions/`; plan none; checks `README.md` L37-41 (works on its own, nothing private, three things per new skill) and `specs/change-detail-on-flagged-boxes.md` L39-75 (hand checks H1-H18, after a change to `live/graph.html`); risky areas none recorded; test `node --test 'tests/**/*.test.mjs'` in `.github/workflows/test.yml` on Node 22, run by GitHub on every pull request, never on this machine; the skill's own scripts may run here, for example `node skills/design-flow-walkthrough/live/model.mjs skills/design-flow-walkthrough/references/example-model.json`
- output paths (every file carries the `map-recheck-` prefix, except ADRs and the folders' shared `index.md`; a phase that writes more files uses the same prefix):
  - 0: `specs/00-vision/map-recheck-initiative-brief.md`, `specs/10-research/map-recheck-brief.md`
  - 1: `specs/10-research/map-recheck-product-research.md`
  - 2: `specs/10-research/map-recheck-hypotheses.md`
  - 3: `specs/10-research/map-recheck-validation-results.md`
  - 4: `specs/20-product/` — `map-recheck-user-stories.md`, `map-recheck-requirements.md`, `map-recheck-spec-proof.md`, `map-recheck-ux-spec.md`
  - 5: `specs/30-architecture/` — `map-recheck-components.md`, `map-recheck-data-models.md`, `map-recheck-api-contracts.md`; `specs/40-decisions/` — ADRs from `006-…`; `specs/50-dev-plan/map-recheck-tasks.md`; `specs/70-qa/map-recheck-test-strategy.md`; `specs/20-product/map-recheck-ui-spec.md`
  - 6: code in `skills/design-flow-walkthrough/` and `tests/design-flow-walkthrough/`; `specs/60-implementation/` — `map-recheck-summary.md`, `map-recheck-session-log.md`
  - 7: `specs/70-qa/` — `map-recheck-test-plan.md`, `map-recheck-test-results.md`
  - 8: `specs/80-devops/map-recheck-deployment-record.md`
  - 9: `specs/90-measurement/map-recheck-results.md` (never `specs/90-measurement/results.md`, which belongs to the change detail until 2027-01-10)
  - index files updated in each folder written: `specs/index.md`, and `index.md` in `00-vision`, `10-research`, `20-product`, `30-architecture`, `40-decisions`, `50-dev-plan`, `60-implementation`, `70-qa`, `80-devops`, `90-measurement`
- phase log: `specs/00-vision/map-recheck-phase-log.md`
- project lines recorded, not applied: none
- board: none (no board is configured for this repo)
- ci: none (the `test` workflow runs on every pull request with no path filter, `.github/workflows/test.yml` L2-5; no check may skip)
- notifications and asks: Telegram is not connected (the start note). Status lines go in this session's chat; questions and D4 escalations go by message to the session that started this run, which answers on the owner's behalf (the start note). Nothing else is taken as the owner's approval
- reviews: the `review` skill is not installed in this session; `/review --panel` is followed from its file in the skills library at `1b303de`
