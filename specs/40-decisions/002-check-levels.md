---
title: "ADR-002: The model check has a read level and a strict level"
status: accepted
created: 2026-12-10
---

# ADR-002: The model check has a read level and a strict level

## Context
The detail is required (FR-002), yet a map written before this change must open, be shared and make pictures as it is, and need the detail only at its next revision (FR-012, the owner's decision 3). Today one function, `validate`, runs wherever a model is read: the server at start and on each request, `page.mjs`, `flow-mermaid.mjs`, `publish.mjs` on the current model and on the draft, and the check run on its own.

FR-012.6 leaves a gap: a new map whose author skips the build step's check never meets the strict level before its first publish.

## Options Considered

### Option A: `validate(model, {strict})`, read by default; strict in the command line check and on a draft in `publish.mjs`
- **Pros:** one function, one list of faults; no caller becomes strict by accident; old maps open.
- **Cons:** the gap of FR-012.6 stays: the server cannot tell a new map from an old one.

### Option B: strict wherever the model's `revision` is 1
- **Pros:** closes the gap for new maps.
- **Cons:** 5 of the 18 past maps are still at revision 1 and would stop opening, against the owner's decision 3.

### Option C: a stamp in the model (a format number) that new maps carry and that turns every level strict
- **Pros:** closes the gap for maps that carry the stamp; a stamped map can never lose its detail unnoticed.
- **Cons:** a new top-level field and a rule about who sets it; an author who skips the check can skip the stamp as well, so the gap only moves.

## Decision
Option A. The read level tests only the shape the page needs to draw a detail; the caps and the status rules are strict only, so a cap changed later cannot stop a stored map from opening (the server exits at start on a faulty model). For the gap: the build step of `SKILL.md` already runs the command line check, which becomes strict; the server and `snapshot.mjs` print how many flagged elements have no detail, so the author sees it at once; the page says "Change detail was not written for this map." on those elements; the first publish is strict. Option C is kept in mind if the guardrails find maps written after release without detail.

## Consequences
- **Positive:** no old map breaks; the first revision of any map carries every detail.
- **Negative:** a map can be shown once without detail if its author skips a step the skill tells them to run.
- **Risks:** a script added later that writes a model must ask for the strict level itself.
- **In a cloud session** no `publish.mjs` runs, so "the first publish is strict" does not hold there; `SKILL.md` runs the command line check before each rebuild of the copy instead.
- **A map written before this change:** every publish after release needs every detail first, the closing revision included. The skill tells the user so in chat before it starts. Whether the closing revision should be let through was the owner's call at the phase 5 gate: approved on 2026-12-10, the default stands, with no exception for the closing revision.
