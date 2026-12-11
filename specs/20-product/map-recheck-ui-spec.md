---
title: "UI Design: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
source: specs/20-product/map-recheck-ux-spec.md
confidence: Low
---

# UI Design: map recheck

Nothing new is drawn. The reader's entries use the page's existing waiting signals, its answers use the status bar, and W21 uses the line under the note box. The owner reads four chat outputs (T1, T2, T8, and W35 in place of T8 when the server is gone mid-run), whose form is set below. `live/graph.html` does not change, so none of the hand checks H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75) is triggered.

Line numbers are `live/graph.html` at this branch. Wordings W1-W39 and renders T0-T11: [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md). Flow and decisions D1-D8: [`map-recheck-ux-spec.md`](map-recheck-ux-spec.md). Reader address: ADR-006.

## Constraints

- **Accessibility:** WCAG 2.1 AA. Text 4.5:1, UI parts 3:1, and colour is never the only signal.
- **Platform:** the local page on `127.0.0.1` in a desktop browser (the user's tab and the reader's tab), plus chat in Claude Code (desktop app or terminal), which renders Markdown.
- **Project goal:** efficiency (ux spec). The user's own review stays first, and the reader's signals stay quiet.
- **Tone:** the page's own: calm and technical, with plain words.
- **Existing system:** complete. CSS variables at L3-6 (light) and L8-11 (dark, by media query or `data-theme`), the system font stack at L7, no component library. The spec only extends it, and here it adds nothing.

### Superseded by ADR-006
The reader has its own port, so it has its own origin and its own browser storage. Two rows of the ux spec's "user's page" table and reader rule 2 no longer apply:
- "Intro bar hidden if the reader pressed Got it" (L509-513) and "the page's next load: the reader's last view settings" (L151, L153, L161). The reader's keys sit under its own origin, so the user's tab never reads them.
- The reader's page is always the first-visit page: the intro strip (L79), Compare view (L161), "Only this flow" on (L151) and the side panel open.

## Visual hierarchy

### Chat: the summary (T8), read by the owner
- **Primary:** "Still unclear after the answers" (C), the list the owner acts on. It is third in the owner's order (D3), so W23 on line 2 names its head.
- **Secondary:** the counts line (line 1), "Found unclear" (A) and "Asked" (B).
- **Tertiary:** W5, the cost line with W12, and the report and ids paths (last).

### The user's page while the reader works
- **Primary:** the map and the user's own feedback. Nothing about it changes.
- **Secondary:** the status bar note "Updated to revision N: Recheck answer: …" (L532), shown at each answer.
- **Tertiary:** rings on boxes, halos on arrows and the legend's " waiting for Claude" item, from the reader's press until its answer. Panel lines show when the user selects that element.
- **Chrome:** the watching line (L130) and the line under the note box (L133).

### The reader's page
- **Primary:** the selected element's panel (`#inspector`) and the line under the note box. The reader counts a press when that line starts with "Sent." (L479).
- **Secondary:** the step list and "Next ▶".
- The reader sees the user's waiting entries as rings too: `pending` carries no `sender` (api contracts, GET /api/state). This is a point for the task text in phase 6, not a page change.

### Spacing and layout
The page uses fixed pixel values (4-20 px; for example `.status` 5 px by 20 px, L18; `.notice` 6 px above, L74). It has no spacing scale. The grid is the map plus a 400 px side panel (L19), one column at 900 px and below (L77). Nothing changes.

### Weight map, the user's page (unchanged layout)
```
┌ header ─────────────────────────────────────────────┐
├ status bar: "Updated to revision 4: Recheck answer: …  1 item(s) waiting for Claude."  (medium)
├──────────────────────────────────────┬──────────────┤
│ map (heavy)                          │ panel        │
│  [box] ring = waiting (light)        │ flow, steps  │
│  ── arrow, halo = waiting (faint)    │ inspector    │
│ legend: … " waiting for Claude"      │ Tell Claude  │
│                                      │ note box     │
│                                      │ line under it│
└──────────────────────────────────────┴──────────────┘
```

## Colour

### The page's colours these signals use (no new colour)
| Variable | Light | Dark | Role here | Used at |
|---|---|---|---|---|
| `--pending` | `#b0308f` | `#e070cc` | ring, halo, legend swatch ring | L48, L55, L197 |
| `--panel` | `#ffffff` | `#162125` | gap inside the ring; panel and note-line background | L25, L48 |
| `--soft` | `#ddf1e9` | `#1d3a36` | status bar, watching line, "Claude explains" block | L18, L71, L81 |
| `--ink` | `#172b32` | `#e3ece9` | status bar text, answer text | L7 |
| `--muted` | `#566d74` | `#9fb3b0` | line under the note box (W21), panel lines, legend, "Claude explains" label | L67, L74, L81 |
| `--canvas` | `#f9fbf8` | `#121c1f` | map background under rings and halos | L30 |
| `--accent` | `#146c61` | `#3fb7a6` | selection outline, focus ring, the answer block's left border | L16, L49, L81 |
| `--warn-bg` / `--warn-ink` | `#fff3e2` / `#704216` | `#3a2a12` / `#f3cf9a` | watching line when not watching | L71 |

No reader signal uses `--issue` (`#d22f2f`, rule marks). W21 is not a rule break, and the line under the note box shows every server error in `--muted` (L480). A red W21 would add a meaning and change `graph.html`.

### Contrast, measured (WCAG formula on the hex values)
| Pair | Light | Dark | Need | Pass |
|---|---|---|---|---|
| `--muted` on `--panel`: W21, "Claude handled …", panel lines, legend | 5.48 | 7.47 | 4.5 | yes |
| `--ink` on `--soft`: status bar note, answer text | 12.49 | 10.20 | 4.5 | yes |
| `--muted` on `--soft`: "Claude explains" label (12 px bold), intro text | 4.65 | 5.58 | 4.5 | yes, the tightest |
| `--warn-ink` on `--warn-bg`: not-watching line | 7.73 | 9.34 | 4.5 | yes |
| `--pending` ring on `--panel` gap | 5.73 | 5.76 | 3 | yes |
| `--pending` ring on `--canvas` | 5.51 | 6.07 | 3 | yes |
| halo (`--pending` at 35% over `--canvas`: `#dfb4d3`, `#5a395c`) on `--canvas` | 1.74 | 1.79 | 3 | **no** |

**The halo fails 3:1.** This is existing behaviour, not caused by the recheck and not a blocker. Text carries the state: the legend item (L197, redrawn at each render, L277), the status bar count " k item(s) waiting for Claude." (L530), and the panel lines when the arrow is selected (L467, L473). Only the halo shows *which* arrow waits. Reader questions on arrows (T3: `degrade`, `read_products`) make more halos, which stay faint and so stay quiet (D1). A fix would change `graph.html` (see "Options that would change `graph.html`").

**`--pending` and `--uncertain` are one hex** (L4, L9, L11). The proof's own examples ring TaxService, an `uncertain` box (T3 M3, T6 X). Shape tells them apart without colour: the ring is solid, 3 px wide, outside a 3 px gap (L48), while the uncertain border is dotted, on the box itself (L47). The text says it too ("Feedback on this is waiting for Claude.", L473; the box's `uncertain` badge). The cart map has no `uncertain` arrow. On a map that has one, the halo (9 px, 35%) and that arrow's wire (1.6 px, L51, L53) share the hex and differ by width.

### Surfaces
Background `--bg` (L7). Panels are `--panel` with a 1 px `--line` border and a 12 px radius (L25). The status bar, intro strip and watching line are `--soft` strips (L18, L79, L71). Shadows exist only on boxes, the panel tab and the pop-up (L40, L23, L85). No signal adds a surface; the ring itself is drawn as a box shadow (L48).

### Dark mode
Already in scope and built (L8-11). Every pair above was measured in both themes. Nothing changes.

## Typography

The font is `ui-sans-serif, system-ui, -apple-system, sans-serif` (L7), with no web font. The sizes these signals use:

| Text | Size / weight | At |
|---|---|---|
| status bar note (W13) | 12 px / 400, wraps | L18 |
| line under the note box (W21, "Sent. …", "Claude handled …") | 13 px, wraps, at least 18 px high | L74 |
| panel lines ("Claude is writing an answer…", "Feedback on this is waiting for Claude.") | 12 px | L67 |
| "Claude explains" label / answer (T5) | 12 px bold / 14 px, line height 1.45 | L81 |
| legend " waiting for Claude" | 12 px | L28 |

Nothing is cut. `.status` and `.notice` have no overflow rule, so long text wraps. W21 with " Your note is still here." is 118 characters. That is about 3 lines in the panel's 368 px text width at 13 px (an estimate, not rendered). A 30-word W13 note (T4 cap) wraps in the status bar. Chat has no type control: it is Markdown in the host's own font.

## Components

### Inventory (all existing)
| Element | Where | What a reader entry does to it |
|---|---|---|
| ring on a box | `.node.pending` L48, set at L268 | shows from the reader's press to its answer, in every tab |
| halo on an arrow | `.halo` L55, drawn under the wire at L291 | the same |
| legend item | L197 | " waiting for Claude" while any entry waits |
| status bar | `#status` L110, `role="status"`, `aria-live="polite"`; text at L532 | "Updated to revision N: {W13 note}" plus " k item(s) waiting for Claude." at each answer |
| panel lines | L467, L473 | "Claude is writing an answer…", "Feedback on this is waiting for Claude." on the selected element |
| answer block | `.explain` L81, L466 | "Claude explains" and the T5 text |
| line under the note box | `#feedback-status` L133, `role="status"`; L479, L480, L515 | user's tab: "Claude handled N item(s) in revision M." counts reader items too (accepted cost, ux). Reader's tab: "Sent. …" or W21 |
| watching line | `.watch` L71, L427-428 | unchanged; both tabs show the same `watching` |
| intro strip | `.intro` L79, L508-513 | shown on the reader's page only (first visit on its origin) |

### States on the user's page
| State | What shows | Notes |
|---|---|---|
| reader asked, not answered | ring or halo; legend item; panel line when selected | 0 to cap at once (cap 10 on the cart map) |
| selected box that waits | the 3 px accent outline, offset 3 px (L49), covers the ring's 3-6 px band (L48), so the panel line is the signal | read from the CSS, not rendered |
| answered | ring or halo goes; status bar shows the W13 note; "Claude explains" on the element | the user's own entries go first (FR-011) |
| answer revision with "Only this flow" on | boxes the user dragged go back to the automatic layout (L519) | accepted cost, told in W2; one revision for all waiting reader entries where it can (FR-011 AC 6) |
| not watching | `.watch.off` line (L428) and its "Sent." variant (L479) | unchanged |
| review closed | status bar "Review closed at revision …" (L429), note box hidden | unchanged; the reader stops on it |

### The refused press (reader's address only)
| Case | Line under the note box | Look |
|---|---|---|
| `challenge` with a typed note | W21 + " Your note is still here." (T10, 22 words, 118 characters) | `--muted`, 13 px, `role="status"`, the same as "Write a note before sending" today |
| `choose`, or an empty "Use this instead" | W21 (17 words, 93 characters) | the same |
| an `explain` or `note` once 60 reader entries are stored since the server started (429; no case reaches it, the cap is at most 20) | W34, plus " Your note is still here." when the note held text (16 words, 89 characters; 11 and 64 without) | the same |

The page adds the suffix itself (L480). The server sends only W21 or W34 (api contracts).

### Patterns
- **Waiting:** "Claude is writing an answer…" (L467); no spinner, no new motion.
- **Error:** W21 on the existing error path, where it happened and in place.
- **Motion:** none added. The step packet already hides under reduced motion (L78).
- **Screen readers:** each answer's status bar note is announced politely (L110). It is passive and needs no action.
- **Responsive:** at 900 px and below the panel moves under the map (L77). The reader's tab may be narrow. That does not matter for its accessibility-tree reads, but its click at a point (ux rule 4) needs a screenshot of the layout it actually got.

## The chat outputs

The proof's wordings, order and caps are binding. This section fixes only their form.

| Output | Form | Cap (spec proof part 3) |
|---|---|---|
| T1, the ask (W1 or W1b) | the last line of step 3's message, after 'Saying "done" in chat ends the review.'; nothing after it | 25 words, 1 line |
| T2, the start (W2 or W3) | one line, sent right after the Agent call, before the reader's first entry; no list, no bold | W2 30 words, W3 35 |
| W35, the server gone or restarted | one line in place of T8, sent once the reader is stopped; no list, no bold | 40 words, 1 line |
| T8, the summary | lines in this order: 1 counts line (W14, W15 or W22); 2 W23; head `Found unclear ({n}):` then `- ` items; `Asked ({n}):` then items; `Still unclear after the answers ({n}):` then items; W17 (copy path); W5; the cost line with W12; `Report: {path}.` with W24. Heads are plain lines ending in ":", with no bold, no headings and no code block | 26 lines, 40 words a line, 5 items a list, then W16 |

A code block would show T8 in a fixed-width font, and its lines of up to 30 words may not wrap (not checked). Plain lines are kept.

**Markdown risk, not checked here.** In CommonMark, a plain line right after a `- ` item joins that item. So `Asked (2):` would show inside the last "Found unclear" item, and W5 inside the last "Still unclear" item. Plain lines in a row also form one paragraph, shown run together when the host renders a single line break as a space: lines 1-2, and the last three lines. The owner's chat renderer (desktop app, terminal) was not seen from this phase. **Phase 7:** post T8 X in the owner's chat and check that it shows 26 separate lines and 3 lists. If lines join, put one blank line between blocks (the counts line; W23; each list with its head; W5; the cost line; the report line). That adds up to 8 blank lines, past the 26-line cap unless the cap counts only lines with text (a conditional change, below).

T1 has the same risk ('Saying "done"…' and W1 may run together). The question would still be the message's last sentence. T0 is at 149 of 150 tokens, so it has no room for "as its own paragraph". No change; phase 7 notes how T1 renders.

## Options that would change `graph.html`

Each would trigger all 18 hand checks by the change-detail rule. Below are the ones each could break. None is taken.

| Option | Would change | Hand checks most at risk |
|---|---|---|
| D2: arrows in the accessibility tree | SVG roles and names, focus | H2, H8, H4, H5, H13, H14, H15, H17 (the ux spec's list) |
| D4: a sentence in the watching line that a reader is on the page | `renderWatch` (L427) and a new `/api/state` field read by the poll (L533) | no hand check looks at the watching line; the poll change puts the two live-page checks at risk (a new revision arrives; a damaged model makes the status line report faults) |
| a halo that meets 3:1 | `.halo` width or opacity (L55) | no hand check looks at the halo; H4 and H5 click arrows, so they break if the halo takes clicks from the hit path (16 px, L55, drawn on top) |

D2 and D4 stay as the ux spec decided: no change. The ux spec's next steps asked this step to confirm them.

## Spec-proof changes (item 1 made in the phase 5 review, item 2 not made)

1. **T4's heading** said "the page writes "Revision N." before it". On an answer revision the page writes `Updated to revision N: ` (L532); `Revision N. ` shows only when the page loads. Made in the phase 5 review: the heading now says so.
2. **T8 and part 3's T8 row (FR-013 AC 5), only if phase 7 sees lines join:** one blank line between blocks in every T8 render, and the 26-line cap counts lines with text.

## Questions and answers

Automatic mode: no one was asked. Each question a step asks is answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | What feature or screen; primary action; hierarchy? | No new screen. The user's page while the reader works, the reader's page, W21, and the chat outputs. The primary action is the user's own review | ux spec, "Interaction design", "Information hierarchy" |
| 1 | Constraints right; brand guidelines; existing system? | AA; local desktop page plus Markdown chat; the page's CSS variables and system font are the whole system | the skills library's design principles, accessibility baseline; `graph.html` L3-11 |
| 1 | `specs/25-ux/` to read? | No such folder. The ux spec is in `specs/20-product/` (Setup) | initiative brief, Setup |
| 2 | Does the priority order fit; is the density right? | Yes: user's work first, reader's signals third. Density unchanged | ux spec, "Information hierarchy"; D1 |
| 3 | Does the palette fit the brand; any wrong colours; dark mode in scope? | The page's palette, no new colour. Dark mode exists. Halo 1.74:1 recorded; pending and uncertain share a hex, told apart by shape | measured above |
| 4 | Does the type scale fit the density; any font preferences? | System stack and sizes unchanged; long lines wrap | L7, L18, L74 |
| 5 | Do the components cover every interaction; any missed states? | Added: a selected box hides its ring; layout reset per revision; the reader's first-visit page; the user's rings on the reader's page | L48-49, L519; ADR-006; api contracts |
| 6 | Where to write? | `specs/20-product/map-recheck-ui-spec.md` and its row in `index.md`, not `specs/26-ui/` | initiative brief, Setup |
| 6 | A tokens file (6.2)? | Not written: no token changes, and the run allows this file and the index row only | the run's task |
| 6 | Branch, staging, commit, push (6.3)? | Skipped. Two other skills share this worktree, and the orchestrator commits each skill's files apart | the run's task |

## Next steps

- Phase 6: the session file (`references/recheck.md`) holds T8's line order as above. The task file says rings the reader did not cause are someone else's.
- Phase 7: the T8 X and T1 render checks above; W21 at a browser load of the reader's address (FR-009 AC 3).
- Phase 9: users' remarks on rings, halos and the layout reset (D1).
