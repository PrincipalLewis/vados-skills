---
title: "Change detail on flagged boxes"
status: released
created: 2026-12-11
---

# Change detail on flagged boxes

Built and released on 2026-12-11 in the design-flow-walkthrough skill (#31, merge commit `42c3414`). Measured until 2027-01-10 (`90-measurement/results.md`); #37 added two steps for that to `SKILL.md`: a re-read of 5 Today cells by a subagent, and the measured time of the detail pass. From 2026-12-14 that re-read checks every claim of the map (ADR-018, `live/claim-check.mjs`).

## What it is

- A box or arrow of a map is **flagged** when its status is `changed` or `proposed`. Its **change detail** (`changeDetail` in the map's `model.json`) says what changes and why:
  - a why of one sentence;
  - 1 to 4 rows, each a *what* with its Today and Planned text;
  - optional inner steps for each side;
  - optional open lines.

  The writing rules are in `skills/design-flow-walkthrough/references/model.md`. The skill's steps that ask for it are in `SKILL.md`.
- The page opens the detail in a **pop-up** beside the element: by a double-click, a click on the box's flag, or the side panel's link. It has three forms (rows, small flow, sentences). A click outside, ✕ or Esc closes it.
- The model check has two levels.
  - The **strict level** applies when a map is written (`publish.mjs`, the CLI). It requires a detail on every flagged element.
  - The **read level** applies when a stored map is opened (the server, `snapshot.mjs`, the picture scripts). Maps written before this change open as they are and need a detail at their next revision.
- Code: `live/graph.html` (the pop-up and its ways in), `live/model.mjs` (the check), and its callers `live/publish.mjs`, `live/server.mjs`, `live/snapshot.mjs`. The tests are in `tests/design-flow-walkthrough/` (90 of them), run by `.github/workflows/test.yml` on every pull request and push to `main`.

## Decisions

The five ADRs are in [40-decisions](40-decisions/index.md). They cite these requirements of the product spec:

| Id | What it says |
|---|---|
| FR-001 | What a change detail holds: the parts above, and their word caps (a why of 1 to 25 words; a *what* of 1 to 3 words; a cell of 1 to 12 words; at most 5 steps a side; 1 to 2 open lines of 1 to 15 words) |
| FR-002 | The check when a map is written or revised: the strict level refuses a flagged element without a detail |
| FR-003 | The pop-up: beside its element, not over it, and fitting the window |
| FR-009 | The ways out of the pop-up, and where the focus goes after |
| FR-012 | Maps written before this change open as before. FR-012.6 is the known gap: a new map whose author skips the check before its first publish opens without detail until that publish (ADR-002) |
| FR-014 | What goes where: each text of a flagged element has one job, so a fact is written once |

## Hand checks

The page has no browser tests, so after a change to `live/graph.html`, run these by hand.

Before you start, build three read-only copies with `node live/snapshot.mjs <folder> <out.html>`: from the example model, from the `caps` fixture and from the `old-map` fixture. Put them in a scratch folder outside the repo. A copy has no doctype of its own, so put `<!doctype html><meta charset="utf-8">` in front of each, as `flow-images.mjs` does; otherwise the browser draws it in quirks mode. Open each as a file in a 1280 × 800 window. No server is started.

Every step starts from the Compare view. Clear the browser's storage when moving to another copy, because the copies share it. A step passes when what is seen matches its "Pass when" column. Write anything else down with a screenshot. Run H3, H6 and H9 once more on the example's copy published as a private artifact, since that host is where teammates read it.

| Step | Do | Pass when |
|---|---|---|
| H1 | Open the example's copy in a browser with no stored state | the intro holds the new sentence; after closing it and reloading, it stays closed (the reload needs a page that keeps storage: a copy on its host or the live page; a file has none) |
| H2 | Click `CartService` once | selected; side panel: "Today" over the description, "Why: …", the link "Today → Planned ▸"; no pop-up |
| H3 | Double-click `CartService` | pop-up beside the box, not over it: name, `changed`, ✕, "Why", the switch, rows with "Today" and "Planned", the open line; the box stays outlined |
| H4 | Close; click the box's flag; close; use the link; then double-click a `proposed` arrow; close; select a `proposed` box and a `proposed` arrow and use each one's link | each opens the pop-up; both have "Why: …" and the link but no "Today" label; the arrow's pop-up sits beside the click, or beside its middle from the link, and shows "Not there" under Today |
| H5 | Close by a click on empty map, by ✕, by Esc; close by clicking another box | each closes; the other box becomes selected by that same click; never two pop-ups |
| H6 | Switch to "Small flow", then "Sentences" | the pop-up redraws in place; marked steps carry the words "new" / "changed" and differ in border; two sentences start "Today:" and "Planned:" |
| H7 | With "Small flow" chosen, open an element without steps; then one with steps | "Small flow" is greyed, can still be reached by Tab, gives its reason, does nothing when pressed, and the rows show; on the next element the small flow is back; after a reload the choice is kept (on a page that keeps storage, as H1) |
| H8 | Hide the side panel (`[`), select a flagged arrow by stepping | the link is in the head row and opens the pop-up; a flag click and a double-click still work |
| H9 | `caps` copy: open the box at every cap in each form | no text is cut; the `<b>` shows as characters; heights are measured and written down; within 80% of the window or scrolling inside without moving the map |
| H10 | Zoom in, scroll the box out of view, use the link; close a group and use the link of a box inside it | the box is brought into view first; for the closed group the pop-up sits beside the group's box |
| H11 | With a pop-up open: scroll the map with the wheel, with the arrow keys, zoom, scroll the window. Then with a pop-up open, by keyboard only (a pointer press outside the pop-up closes it first): press `[`, resize the window, move its box with Shift+Arrow, press Expand all, close the group its box is in | each scroll and the zoom close it; at 50% zoom a newly opened pop-up has the same size as at 100%. In the second set the pop-up stays beside its box each time, and beside the group's box once the group is closed |
| H12 | With a pop-up open: Next, pick another flow, switch Today / Planned / Compare; press Play then open a pop-up. In Today on `caps`: look for the two `uncertain` boxes | each change closes it; Play stops; the `uncertain` box with a source is on the map, the one without is not |
| H13 | Keyboard only: Tab to a box, Enter, Tab to the link, Enter; Tab through; Esc; open again and Tab past the last control ("Sentences"; ✕ is the first stop); open again and Shift+Tab from the first control | after Enter the box keeps focus; focus enters the pop-up; Esc returns it to the link; Tab past the end closes and lands on the control after the link; Shift+Tab closes and lands on the link; a screen reader, if at hand, reads the dialog's name and the pressed form |
| H14 | `old-map` copy: select a `changed` and a `proposed` element, a `removed` one, an `existing` one | the first two show "Change detail was not written for this map.", no "Today" label, no link, plain flag, no pop-up by any way in; the others show nothing new |
| H15 | Open the example's copy with `#image=1` | no pointer on flags, no pop-up, no link |
| H16 | Set the page to dark and repeat H3 and H6 | every text of the pop-up is readable; borders and tags visible |
| H17 | Drag a box, drag a group, open and close a group, pan, zoom with the buttons, press `[` | all as before; a drag never opens a pop-up |
| H18 | `caps` copy: open the `removed` box and the `proposed` arrow in each form; open a pop-up in the Today view and in the Planned view; double-click the header of the open group "Orders"; close the group and click its flag | the empty cells read "Gone" and "Not there", the small flow shows the same words in its empty column, the sentences read "Planned: gone." and "Today: not there."; a pop-up opens in each view in which its element is drawn; the group's pop-up opens beside its header, and beside its box once the group is closed |

All 18 steps pass, or a failed step gets a merged fix and is run again. A step that could not be run is reported as not run, with the reason.

On the live page (a real map served by `live/server.mjs`), also check two things:
- An open pop-up stays and shows the new detail when a new revision arrives, or closes if the detail is gone.
- A damaged `model.json` makes the status line report the faults.

Before the release, this live walk was done on one real map; its findings went into #32 and #33.

## Known limits (built this way)

- In a window both narrow and short, a pop-up can cover part of its box: at 800 × 600, 46% of the box on the example and 75% on `caps`. It holds from 1,078 px wide up. This was accepted as a limit at the phase 7 gate.
- The tallest pop-up (`caps`, rows form) is 646 px high and scrolls 6 px inside an 800 px window.
- A page opened while the stored model is already faulty says "showing the last loaded version" with nothing drawn.
- Every close other than Esc and ✕ leaves the focus where it is. A new revision's redraw drops the focus from a control inside the pop-up.
- The active arrow's label, the packet at its end and a group's header lie over an arrow and take the click there.
- A triple click on the flag ends with the pop-up closed.
- Not checked: other browsers, a screen reader, the system's dark theme. Dark was seen only by applying the page's own dark colours.

## Not built

- A Planned column per variant, for designs with several variants (fix 5 from the owner's walk).
- The written design doc does not list the change detail.

## Rollback

**Trigger:** any of these:
- a map that opened before the release no longer opens;
- the server refuses at start a map it took before;
- the owner finds the pop-up gets in the way of reading the map;
- a guardrail of `90-measurement/results.md` alerts.

**Steps:**
1. Bring back the skill as it was before the release, through a pull request the owner merges:
   - `git checkout 710102a -- skills/design-flow-walkthrough README.md`
   - `git rm -r tests/design-flow-walkthrough .github/workflows/test.yml` (the tests fail on the old skill)

   The release changed only existing files of the skill, so nothing new is left behind. `specs/` stays.

   Don't use `git revert -m 1 42c3414`: `main` before the release had no `specs/`, `tests/` or `.github/`, so that revert deletes them all.
2. Users who installed through the marketplace update the plugin. Those who copied the folder run the README's copy lines again.

**Data:** maps written with a detail keep it. The model check before the release (`710102a`) has no rule against unknown fields, so such maps should still open after the rollback, without the pop-up. This was not tested.

## The run's documents

The orchestrator run behind this feature wrote 37 spec files: research, hypotheses, validation, product and UX spec, architecture, dev plan, implementation log, test plan and results, and the release record. They are kept as released at [`fd92c80`](https://github.com/PrincipalLewis/vados-skills/tree/fd92c8094ec867ef74204621b48fa31d7eb5c174/specs).

The PRs:
- #31, the item;
- #35, after the release;
- phase PRs #7, #8, #9, #28, #29 and #30;
- task PRs #19 to #27 and #32 to #34.
