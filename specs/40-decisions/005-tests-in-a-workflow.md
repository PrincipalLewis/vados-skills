---
title: "ADR-005: Tests with Node's own runner, run by a workflow on pull requests"
status: accepted
created: 2026-12-10
---

# ADR-005: Tests with Node's own runner, run by a workflow on pull requests

## Context
The repository has no tests and no workflow; the only check is the model check run by hand on the example. This change freezes wordings (the check's refusals, the page's labels) and promises a pinned test for each (`../20-product/spec-proof.md`, part 3).

## Options Considered

### Option A: keep checking by hand
- **Pros:** nothing new in the repository.
- **Cons:** a frozen wording can change with nobody noticing; nothing runs on a pull request.

### Option B: `node --test` files outside the skill folder, and one workflow that runs them
- **Pros:** no dependency, since the runner ships with Node; the skill folder stays what is installed; every pull request shows a result.
- **Cons:** the page is tested as text (the wordings are in the file, the copy embeds the field), not as a running page.

### Option C: a browser test that drives the page
- **Pros:** tests opening, closing and focus for real.
- **Cons:** needs a browser driver as a dependency and a browser in the workflow; much more than the rest of the repository.

## Decision
Option B. Opening, closing, placement and focus are checked by hand in a browser in phase 7, on the read-only copy of the example, which needs no server.

## Consequences
- **Positive:** the refusals and wordings cannot drift unseen.
- **Negative:** the pop-up's behaviour has no automatic test.
- **Risks:** the workflow is the repository's first; it runs on pull requests and on pushes to `main` only, and holds no secret.
