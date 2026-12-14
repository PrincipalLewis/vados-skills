# Design doc template

Based on a design doc template, kept in this skill as [template.md](template.md): start the doc from a copy of it. Sections and their guidance below are the template's; the "From" lines say where this skill takes each part's content.

The template is a guide, not a form to fill to 100%. Use its order and headings as the base, then shape the doc to the task: add sections the task needs (like "First version and later", or a section for one hard part), and drop or merge the ones with nothing to say. A short doc that covers what matters beats a full one.

The doc is the architecture: why, what is built and how. The map is evidence for it, not the outline. Describe relations and constraints in words and diagrams, not real code (pseudo-code only if needed). Use the team's own terms; mark what is existing, proposed, or decided with who and when ("<name> 11-30"); give one real case wherever a number or a claim needs one.

## Header

A two-column table:

```
|  |  |
| --- | --- |
| Created by | <author> |
| Decider | <who signs it off> |
| Type | DESIGN DOC |
| Status | WIP |
| Created | <date> |
| Last edited | <date> |
| Last editor | <author> |

## Extra Resources

Links to related resources: brief, Jira epic and stories, meeting notes, Slack thread, the interactive map (shared snapshot Artifact).
```

## Intro

Why we are doing it. For a business spec, a short description and a link to the brief is enough. From: the brief, the user's own words, one measured case of the problem.

## Requirements

### Goals and non-goals

Short bullets: goals, and the intentional drawbacks (non-goals, trade-offs accepted on purpose). From: the user's decisions and what they deferred.

Optional, after it: **First version and later**, a table `Piece | First version | Later`, when the work ships in stages.

### Potential Risks

Performance, security and other risks. From: `issues` on the map (quote the rule), uncertain items, failure flows. A table `Risk | Mitigation` reads best.

## Model Exploration

Optional. Not the solution: the domain model's constraints and dynamics. Definitions of new entities (from `terms`), relations, and the lifecycle when it is not obvious (for example open → add item → checkout). Better as a diagram.

## Solution

How the solution implements the domain model, meets the requirements and mitigates the trade-offs. The sections below are inspiration, not a checklist.

### System Context Diagram

General diagrams and how the system works. From: `node <skill>/live/flow-images.mjs <folder> --map` (the whole map as `flows/map.png`), plus a table `Caller | Via | Auth`.

Then the flows that explain the design: the main path, and anything that runs on its own, like a job. For each: one or two lines on what it shows about the design (the decisions it carries, the parts it adds), then its picture (`flow-images.mjs <folder> <flow-id>`; backup `flow-mermaid.mjs`), then its steps inside `<details><summary>Steps</summary>…</details>`. Smaller flows get one paragraph each, without a picture.

### APIs

A sketch of API changes, not a copy of the protobuf: what is added or changed, and the trade-offs. Name each call and say in a line what it does; leave fields to the protos. From: the real protos and routes, read for this, never invented.

### Data storage

Highlight the controversial points and skip the straightforward parts: no exact schema when it is trivial. Say what is relaxed, denormalised, or becomes visible elsewhere. From: the real schema and migrations.

### Migration and Deploy

The migration, if any, and the deploy order when changes are not backward compatible. A table `Step | What`, then rollback. From: `design-notes.md` and the real migrations.

### New deployments

Names of new services, jobs or workflows, if any.

## Other options

Other ideas, briefly, and why they were not chosen. From: the map's alternatives and removed parts, and designs the user dropped. A table `Option | Why not`.

## Analytics

Changes in analytics or new events, if any.

## Team dependencies

Who owns or must do what.

## Questions

Tech or domain questions:

```
| Question | Who asked | Who answered | Answer |
| --- | --- | --- | --- |
```

From: undecided `choices`, uncertain items, open feedback and meeting points. Fill Answer only from the user's or a stakeholder's own words, with the date.

## Feedback

```
Reviewers should leave feedback as comments on the tech spec itself, and use the title of their review row to summarize their feedback. The feedback should be considered or rejected by the owner of the task.

| Summary | Reviewer |
| --- | --- |
|  |  |
```

## Conclusion

Filled when Status is Complete: the final decision and the next steps.
