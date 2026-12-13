---
title: "UI Design: recheck of a new map by a reader with no context"
status: draft
created: 2026-12-11
revised: 2026-12-13 (requirement change 2026-12-12; phase 5 rerun)
source: specs/20-product/map-recheck-ux-spec.md
confidence: Low
---

# UI Design: map recheck

Nothing new is drawn and `live/graph.html` does not change (ADR-013: the real-click check is not taken), so none of the hand checks H1-H18 (`specs/change-detail-on-flagged-boxes.md` L39-75) is triggered. The reader works on its own page in the Browser pane, as a user: it looks in screenshots and asks through the page's two buttons. The user's page shows its questions and answers with the page's existing signals. The owner reads chat lines and `recheck-report.md`, whose form is set below.

Wordings W1-W49 (less those removed 2026-12-12) and renders T0-T11: [`map-recheck-spec-proof.md`](map-recheck-spec-proof.md). Flow, reader rules 1-10 and decisions D1-D17: [`map-recheck-ux-spec.md`](map-recheck-ux-spec.md). The reader's address: ADR-006; the browser: ADR-012; probe numbers: ADR-014; folder check: ADR-015. Line numbers are `live/graph.html` at this branch, unchanged since the first pass.

**Rerun 2026-12-13.** Gone: every chat line and form of the path without the live page (requirement change 2026-12-12). New here: W40, W41, W46-W49, report section F, the reader's screenshots and the type size it sees, a moved box and "Only this flow" on the user's page, T8 at 27 lines with W47.

## Constraints

- **Accessibility:** WCAG 2.1 AA. Text 4.5:1, UI parts 3:1, colour never the only signal.
- **Platform:**
  - the user's tab: the local page on `127.0.0.1`, any desktop browser;
  - the reader's tab: the desktop Browser pane only (ADR-012). Measured 2026-12-13: page viewport 1024 × 768 CSS pixels at device pixel ratio 2, screenshots 800 × 600, canvas 578 × 577, two columns (the 900 px one-column rule is not hit) (plants, "Viewport");
  - chat: W1, W2, W41, W39, T8 and W35 show only in the Claude desktop app, the only host with the Browser pane; W40 also shows in a terminal or cloud session. Chat renders Markdown;
  - `recheck-report.md`: a Markdown file in the map folder.
- **Project goal:** efficiency (ux spec). The user's own review stays first; the reader's signals stay quiet.
- **Tone:** the page's own: calm, technical, plain words.
- **Existing system:** complete. CSS variables L3-6 (light) and L8-11 (dark, by media query or `data-theme`), the system font stack L7, no component library. Nothing is added.

### The reader's stored view (ADR-006, changed by ADR-012)
The reader's address has its own port, so its stored view and intro bar never reach the user's tab. It is not always a first visit: the Browser pane keeps each address's stored view, so on a reused port the reader may start on the full map or without the intro bar. The task checks the button's text and closes "Got it" only when shown.

## Visual Hierarchy

### Chat: the summary (T8)
- **Primary:** "Still unclear after the answers", which the owner acts on. It is third in the list order (D3), so line 2 names it (W23). When the folder check found other changes, W49 takes line 2: a reader that changed files comes before unclear text.
- **Secondary:** the counts line, "Found unclear", "Asked".
- **Tertiary:** W47, W5, the cost line with W12, the report and ids paths.

| Line | Holds | Source |
|---|---|---|
| 1 | W14; W15 when "done" came first; W22 on "stop recheck" | FR-013 |
| 2 | W23; W49 when the folder check found other changes | ADR-015 |
| 3-9 | `Found unclear ({n}):`, at most 5 `- ` items, W16 | section A |
| 10-16 | `Asked ({n}):`, items, W16; a layout answer reads `answered; layout changed`, never W25 | section B |
| 17-23 | `Still unclear after the answers ({n}):`, items, W16 | section C |
| 24 | W47: views looked at, those not seen, layout points | F's count, A's lines with W45 |
| 25 | W5 | - |
| 26 | the cost line, then W12 | completion notice, the session's answers |
| 27 | `Report: {path}.`, then W24 | - |

X fills all 27; O takes 19, M2b, M4 and M5 take 12 (spec proof part 3). Layout points sit in the three lists with W45 after the place (W46 for a page layout point) and add no list (FR-013 AC 5). Heads are plain lines ending in ":", with no bold, no headings and no code block.

### Chat: the one-line outputs
| Output | Place |
|---|---|
| W1 | the last line of step 3's message (T1) |
| W40 | in W1's place, no ask; also the whole reply to a yes or a later request then |
| W2 | one line on yes, right after the Agent call, before the reader's first entry |
| W41 | one line after the reader's W11, in place of T8; no report saved |
| W39 | in W2's place when the start fails with no reader run |
| W35 | in place of T8 when the server stops or restarts mid-run |

Each stands alone: no list, no bold.

### The report
`recheck-report.md`: the session's header (the path line ending with `Refused presses: {n}.` and W48; mode, cap and counts with `Views looked at: {v} of {V}`; the asked line; the cost line; W12; W5), the reader's sections A-F word for word, then `## Answers` (T7). Section F is in the report only: one line per view in walk order (each step's first view, then the flow's `{flow} at Fit (zoom {z}%)`), `not seen: {why}` for a view with no screenshot, then `Views looked at: {v} of {V}`; W42 when there is none. W47 carries F's count and A's layout count into chat.

### Where each recheck wording shows
| Wording | Chat | `recheck-report.md` | Reader's page | User's page |
|---|---|---|---|---|
| W1, W40, W2, W41, W39, W35 | as above | - | - | nothing |
| W14, W15, W22, W23, W49, W16, W47, W24 | T8 | - | - | - |
| W5, W12 | T8 | header | - | - |
| W48 | - | header, path line | - | - |
| W45 | T8 list items | A, B, C | in the typed reason (T3) | never: `pending` carries no text (`live/server.mjs` L30-32) |
| W46 | T8 list items | A, C, F | - | - |
| W6-W10, W18 | T8 lists | A, B, C | - | - |
| W19 | T8 lists of a stopped reader | A, C, F | - | - |
| W25 | T8 "Asked" items | - | - | - |
| W20, W42 | - | answers section; F | - | - |
| W13 | - | - | status bar | status bar, at each answer |
| W21, W34 | - | - | line under the note box | - |

### The user's page while the reader works
- **Primary:** the map and the user's own feedback. Nothing about it changes.
- **Secondary:** the status bar note "Updated to revision N: Recheck answer: …" (L532), at each answer.
- **Tertiary:** rings on boxes, halos on arrows and the legend's " waiting for Claude", from the reader's press to its answer; the panel lines when the user selects that element.
- **Chrome:** the watching line (L130) and the line under the note box (L133).

### The reader's page (seen in screenshots)
- **Primary:** the canvas with the lit step's arrow: the view it judges (Q5, Q6).
- **Secondary:** the step's title and text, then the selected element's panel.
- **Tertiary:** the line under the note box; a press counts when it starts with "Sent." (L479).
- **Views:** each step's first view in "Only this flow" at 100%; each flow's full map at Fit (66% on the clean cart, 41% on the gate copy, 35% on the probe copy). At step 1 of the clean cart the boxes run off the canvas's right edge: page layout (W46), not a plant. The selected element's panel needs a scroll of the side panel (ux local check 2, D14). The change detail pop-up covers the canvas, so it opens after the screenshots and closes with ✕.
- **Rings it did not cause:** `pending` carries no `sender`, so the reader sees the user's waiting entries as rings too. The task says so (rule 7 of the task draft).

### Spacing and layout
The page uses fixed pixel values (4-20 px; for example `.status` 5 px by 20 px, L18; `.notice` 6 px above, L74) and has no spacing scale. The grid is the map plus a 400 px side panel (L19), one column at 900 px and below (L77). Nothing changes.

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

## Design Tokens

### Colors

#### The page's colours these signals use (no new colour)
| Variable | Light | Dark | Role here | Used at |
|---|---|---|---|---|
| `--pending` | `#b0308f` | `#e070cc` | ring, halo, legend swatch ring | L48, L55, L197 |
| `--panel` | `#ffffff` | `#162125` | gap inside the ring; panel and note-line background | L25, L48 |
| `--soft` | `#ddf1e9` | `#1d3a36` | status bar, watching line, "Claude explains" block | L18, L71, L81 |
| `--ink` | `#172b32` | `#e3ece9` | status bar text, answer text | L7 |
| `--muted` | `#566d74` | `#9fb3b0` | line under the note box (W21), panel lines, legend, "Claude explains" label | L67, L74, L81 |
| `--canvas` | `#f9fbf8` | `#121c1f` | map background under rings and halos | L30 |
| `--accent` | `#146c61` | `#3fb7a6` | selection outline, focus ring, the answer block's left border | L16, L49, L81 |
| `--warn-bg` / `--warn-ink` | `#fff3e2` / `#704216` | `#3a2a12` / `#f3cf9a` | watching line when not watching | L6, L9, L71 |

No reader signal uses `--issue` (`#d22f2f`, rule marks). W21 is not a rule break, and the line under the note box shows every server error in `--muted` (L480). A red W21 would add a meaning and change `graph.html`.

### Borders & Shadows (surfaces)
Background `--bg` (L7). Panels are `--panel` with a 1 px `--line` border and a 12 px radius (L25). The status bar, intro strip and watching line are `--soft` strips (L18, L79, L71). No signal adds a surface; the ring is a box shadow (L48).

### Typography

The font is `ui-sans-serif, system-ui, -apple-system, sans-serif` (L7), no web font.

#### On the user's page
| Text | Size / weight | At |
|---|---|---|
| status bar note (W13) | 12 px / 400, wraps | L18 |
| line under the note box (W21, "Sent. …", "Claude handled …") | 13 px, wraps, at least 18 px high | L74 |
| panel lines ("Claude is writing an answer…", "Feedback on this is waiting for Claude.") | 12 px | L67 |
| "Claude explains" label / answer (T5) | 12 px bold / 14 px, line height 1.45 | L81 |
| legend " waiting for Claude" | 12 px | L28 |

Nothing is cut: `.status` and `.notice` have no overflow rule, so long text wraps. W21 with " Your note is still here." is 118 characters, about 3 lines in the panel's 368 px text width at 13 px (an estimate, not rendered). A 30-word W13 note (T4 cap) wraps in the status bar.

#### In the reader's screenshots
The canvas is scaled by a CSS transform (`scale(zoom)`, L319); Fit sets the zoom to fit the whole canvas, at most 100% (L325). One CSS pixel shows as 0.78 screenshot pixels (800 / 1024). So, in screenshot pixels (computed):

| Text | CSS size | 100% | Fit 66% (clean) | 41% (gate) | 35% (probe) |
|---|---|---|---|---|---|
| box name (`.node strong`, L41) | 14 px | 10.9 | 7.2 | 4.5 | 3.8 |
| arrow label (`.wire-label`, L56) | 11 px | 8.6 | 5.7 | 3.5 | 3.0 |
| box kind (`.node small`, L41) | 10 px | 7.8 | 5.2 | 3.2 | 2.7 |

Seen: at 66% box names were readable and the lit arrow's label small but readable (ux local check 2); at 35% the probe's reader wrote "text is unreadable at this zoom". Between those lies "too small at Fit" (D13), a finding. The `zoom` action returns a crop with no more detail (plants, "Viewport"), so the reader reads small text with the page's "+" or "100%" and a scroll.

#### In chat and the report
No type control: Markdown in the host's own font. See "The chat outputs and the report".

## Contrast Verification (WCAG formula on the hex values; recomputed 2026-12-13, the same as the first pass)
| Pair | Light | Dark | Need | Pass |
|---|---|---|---|---|
| `--muted` on `--panel`: W21, "Claude handled …", panel lines, legend | 5.48 | 7.47 | 4.5 | yes |
| `--ink` on `--soft`: status bar note, answer text | 12.49 | 10.20 | 4.5 | yes |
| `--muted` on `--soft`: "Claude explains" label (12 px bold), intro text | 4.65 | 5.58 | 4.5 | yes, the tightest |
| `--warn-ink` on `--warn-bg`: not-watching line | 7.73 | 9.34 | 4.5 | yes |
| `--accent` on `--panel`: selection outline, focus ring | 6.27 | 6.68 | 3 | yes |
| `--pending` ring on `--panel` gap | 5.73 | 5.76 | 3 | yes |
| `--pending` ring on `--canvas` | 5.51 | 6.07 | 3 | yes |
| halo (`--pending` at 35% over `--canvas`: `#dfb4d3`, `#5a395c`) on `--canvas` | 1.74 | 1.79 | 3 | **no** |

**The halo fails 3:1.** Existing behaviour, not caused by the recheck, not a blocker. Text carries the state: the legend item (L197, redrawn at each render, L277), the status bar count at each revision (L530), the panel lines when the arrow is selected (L467, L473). Only the halo shows *which* arrow waits; it stays faint, so it stays quiet (D1). A fix changes `graph.html` (below).

**`--pending` and `--uncertain` are one hex** (L4, L9, L11). Shape tells them apart: the ring is solid, 3 px wide, outside a 3 px gap (L48); the uncertain border is dotted, on the box itself (L47). The text says it too ("Feedback on this is waiting for Claude.", L473; the box's `uncertain` badge).

## Responsive Behavior
No change: the page's own layout, one column at 900 px and below (L77); the reader's tab is 1024 px wide, two columns (Constraints; "Responsive" under Patterns).

## Dark Mode
Built (L8-11). Every pair above was measured in both themes. The Browser pane sets its tabs' colour scheme from the app's theme (its tool notes; not seen), so the reader's screenshots may be dark; nothing changes.

## Component Specs

### Inventory (all existing)
| Element | Where | What a reader entry does to it |
|---|---|---|
| ring on a box | `.node.pending` L48, set at L268 | shows from the reader's press to its answer, in every tab that draws the box |
| halo on an arrow | `.halo` L55, drawn under the wire at L291 | the same, for an arrow |
| legend item | L197 | " waiting for Claude" while any entry waits, drawn or not |
| status bar | `#status` L110, `role="status"`, `aria-live="polite"`; text at L532 | "Updated to revision N: {W13 note}" plus " k item(s) waiting for Claude." at each answer |
| panel lines | L467, L473 | "Claude is writing an answer…", "Feedback on this is waiting for Claude." on the selected element |
| answer block | `.explain` L81, L466 | "Claude explains" and the T5 text, in every flow that holds the element |
| line under the note box | `#feedback-status` L133, `role="status"`; L479, L480, L515 | user's tab: "Claude handled N item(s) in revision M." counts reader items too (accepted cost, ux). Reader's tab: "Sent. …", W21 or W34 |
| watching line | `.watch` L71, L427-428 | unchanged; both tabs show the same `watching` |
| intro strip | `.intro` L79, L508-513 | on the reader's page when its address has not stored "Got it" |

### What the user sees on their own page during a recheck
| Case | What shows | Seen or read |
|---|---|---|
| the reader asks on an element the user's view draws | a ring on the box (L48, L268) or a halo on the arrow (L291); the legend item (L197); the panel lines when the user selects it (L467, L473). The status bar stays as it was: a new entry alone redraws the map, not the status (L534) | read from the code |
| the reader asks on an element the user's view does not draw: in "Only this flow" one outside the flow (an element no step shows among them; the full map draws it, with its ring), or a box in a closed group | the legend item only; no ring (rings are drawn on drawn elements, L267-268, L286-291). The probe's third press was on ProductService.Get, which no step shows | read from the code; the probe did not watch the user's tab |
| the reader asks on an open group (X asks on Orders) | no ring: an open group is a frame, drawn apart from boxes with no waiting mark (L260-265); the legend item; the panel line when the user selects its header | read from the code |
| a layout question | the same ring; its text never shows | read: `pending` carries no text |
| a selected box that waits | the 3 px accent outline, offset 3 px (L49), covers the ring's band (L48); the panel line is the signal | read from the CSS |
| the answer | the ring goes; the status bar note; "Claude explains" in the panel (L466), in every flow that holds the element; "Claude handled N item(s) in revision M." under the note box (L515) | "Claude explains" in both flows seen by the probe's reader (its report, section A; a run file, not in the repo) |
| a shortened text | shows at that revision | read from the code |
| a moved box | the full map keeps the old place until the user reloads (L517); "Only this flow" never shows it, since the page lays each flow out itself (L249-251). The note ends `reload the page to see it on the full map; "Only this flow" does not show it` (T4, D12) | full map: seen, ux local check 2; "Only this flow": read from the code |
| "Only this flow" at each answer | boxes the user dragged go back to the page's layout (L519); W2 says so. The probe's 3 questions took 3 revisions, each published 6-8 s after its entry and before the next press, so 3 resets in about 4 min; one revision for all waiting entries (FR-011 AC 6) needs two waiting at once, which the probe never had | probe numbers (ADR-014) |
| a refused press | nothing; W21 shows only on the reader's page | read |
| "stop recheck" or "done" | rings clear as the session answers the waiting entries (FR-011; FR-013 AC 7); no ring stays | spec |
| the page did not open (W41), or no Browser pane (W40) | nothing | spec |
| the review closed | "Review closed at revision …" (L429), note box hidden; the reader stops on it | unchanged |

### The refused press (reader's address only)
| Case | Line under the note box | Look |
|---|---|---|
| `challenge` with a typed note | W21 + " Your note is still here." (T10, 22 words, 118 characters) | `--muted`, 13 px, `role="status"`, as "Write a note before sending" today |
| `choose`, or an empty "Use this instead" | W21 (17 words, 93 characters) | the same |
| an `explain` or `note` once 60 reader entries are stored since the server started (no case reaches it; the cap is at most 20) | W34, plus " Your note is still here." when the note held text | the same |

The page adds the suffix itself (L480). The server sends only W21 or W34.

### Patterns
- **Waiting:** "Claude is writing an answer…" (L467); no spinner, no new motion.
- **Error:** W21 on the existing error path, in place.
- **Motion:** none added. The step packet hides under reduced motion (L78).
- **Screen readers:** each answer's status bar note is announced politely (L110).
- **Responsive:** at 900 px and below the panel moves under the map (L77). The reader's tab is 1024 px wide, two columns; its clicks at a point need a screenshot taken after the last navigate (plants, "What the walk needed").

## View Compositions
None new: nothing new is drawn and `live/graph.html` does not change; the user's page layout is the weight map under Visual hierarchy.

## The chat outputs and the report

The spec proof's wordings, order and caps are binding. This section fixes their form.

| Output | Form | Cap (spec proof part 3) |
|---|---|---|
| T1, the ask (W1) or W40 in its place | the last line of step 3's message, after 'Saying "done" in chat ends the review.'; nothing after it. A cloud session: W40 last in the message that carries the Artifact link | 25 words, 1 line; W40 14 or 10 words |
| T2: W2; W41; W39 | one line each, no list, no bold | W2 30 words; W41 and W39 40 words |
| W35 | one line in place of T8, once the reader is stopped | 40 words |
| T8, the summary | the 27 lines above, plain lines and `- ` items | 27 lines, 40 words a line, 5 items a list, then W16 |
| `recheck-report.md` | T7 header lines, T6 sections A-F, `## Answers` | A, B, C, E lines 40 words; D and F lines 25 |

A code block would show T8 in a fixed-width font whose long lines may not wrap (not checked), so plain lines stay.

**Markdown risk, not checked here.** In CommonMark a plain line right after a `- ` item joins that item, and plain lines in a row form one paragraph, run together where the host shows a single line break as a space. In T8: W16 and the next head join the 5th item of each list, so the three lists show as one; W47, W5, the cost line and the report line join the last "Still unclear" item; lines 1-3 form one paragraph. The same holds in `recheck-report.md`: the six header lines form one paragraph, and D's count line and F's `Views looked at` join the item before them. T8 shows only in the desktop app's chat, which this phase did not see render. **Phase 7:** post T8 X there and open the saved report as the owner does; check for 27 separate lines and 3 lists. If lines join: one blank line between T8's 9 blocks (line 1; line 2; each list with its head; W47; W5; the cost line; the report line), 8 blank lines, and W16 still joins its 5th item unless it gets one too. That breaks the 27-line cap unless the cap counts lines with text (a conditional change, below).

T1 has the same risk: 'Saying "done"…' and W1 may run together; the question stays the message's last sentence. T0 is 578 bytes of 600 (144.5 tokens), too tight for an extra instruction. No change; phase 7 notes how T1 renders.

### The forms against the probe's report (phase 5 probe walk, ADR-014)
The first probe's reader ran the task draft before its six changes (task draft, "Changed after the probe"; the second probe ran them all, and three more came after it). Its report is a run file, not in the repo (its numbers are in ADR-014). Counted per line with `wc -w`, the leading `- ` included, as part 3 counts:

| Check | Result | For |
|---|---|---|
| F lines, cap 25 words | 6 of 12 over (28, 29, 32, 33, 34, 38) | phase 6: the task keeps the caps; phase 7 counts them on the gate run |
| B lines, cap 40 words | 3 of 3 over (42, 42, 49) | the same |
| D lines, cap 25 words | 1 of 10 over (26) | the same |
| A, C and E lines, cap 40 | all within (12-36); E's tools line exactly 40 | - |
| W47's `{k}`, A lines with `layout: ` after the place | 1 (one A line holds it in brackets), against 12 F lines with a layout problem | phase 6: the report form says each layout point in F also goes in A with W45; until then W47 under-counts |
| T8 built from it | 23 lines (A 13: 5 items and W16; B 3; C 5) | within 27 |
| A places | 8 of 13 use no place form (for example `Placement:`, `Step 5 (Open the cart) has …`) | the owner reads T8's items as written; phase 7 scores places |

None of these is a wording change.

### X's layout case
X asks about products DB "cut off at the right edge", moves it and looks again: `gone`. The walk cannot produce that case. At Fit the canvas holds the right-most box plus 40 px (L267, L325), and in "Only this flow" an edge cut is the page's (W46), not asked (plants, "Dropped before the probe"). The forms it shows hold for any layout answer that moves a box: T3's `layout: ` reason, T4's moved-box note, T7's `layout changed`, T8's `answered; layout changed`. A fault a box move does fix is an arrow that runs through or behind a box on the full map (gate L1, probe PL1). Not edited: the spec proof calls X's faults made up, and its counts stand. Phase 6 takes no example from it; phase 7 plants no such case.

## Options that would change `graph.html`

None is taken. Each would trigger all 18 hand checks and the two live-page checks; the table names those most at risk.

| Option | Would change | Most at risk | Stays because |
|---|---|---|---|
| The real-click check (ADR-013) | L481-482 send `trusted: ev.isTrusted`; the reader's listener refuses others | no hand check sends feedback; the rule runs all 18 | it blocks only a script's `.click()`; the record check finds every form (ADR-013) |
| D2: arrows in the accessibility tree | SVG roles and names, focus | H2, H4, H5, H8, H13, H14, H15, H17 | the probe's 2 of 5 elements no step shows was a task gap, not the page (ADR-014); switch if the gate reads fewer than 5 of 5 |
| D4: a sentence in the watching line that a reader is on the page | `renderWatch` (L427) and a new `/api/state` field read by the poll (L533) | the two live-page checks | no new evidence: the probe did not watch the user's tab |
| D10: the flow list as buttons | the flow select | H12 (pick another flow), H13 (Tab order) | the probe opened its second flow by its `#flow=` address |
| D12: the open full map takes a moved box | `mapPos` kept at L517 | H10, H11, H17; the live-page check on a new revision | no layout answer in the probe; the note tells the user (T4) |
| a halo that meets 3:1 | `.halo` width or opacity (L55) | H4, H5 if the halo takes clicks from the 16 px hit path | existing; text carries the state |

D2, D4, D10 and D12 stay as the ux spec decided, as its next steps asked this step to confirm.

## Spec-proof changes

1. First pass, made in its review: T4's heading says the page writes `Updated to revision N: ` before a note on an answer (L532); `Revision N. ` shows only on page load.
2. Conditional, not made: only if phase 7 sees lines join, one blank line between T8's blocks in every T8 render, and FR-013 AC 5's 27 lines count lines with text.

This rerun made no edit: every wording this spec shows holds as written, and X's layout case is a made-up fault in a render, not a wording (above).

## Questions and answers

Automatic mode: no one was asked. Each question a step asks, answered from the docs.

| Step | Question | Answer | Source |
|---|---|---|---|
| 1 | What feature or screen; primary action; hierarchy? | No new screen: the user's page while the reader works, the reader's page, W21, the chat outputs and the report. The primary action is the user's own review | ux spec, "Interaction design", "Information hierarchy" |
| 1 | `specs/25-ux/` to read? | No such folder; the ux spec is in `specs/20-product/` | initiative brief, Setup |
| 1 (rerun) | What changed for the look? | The reader judges the page in screenshots; the path without the live page goes, with its lines; W40, W41, W46-W49 and section F are new; a moved box reaches the user's page | the requirement change; ux spec, rerun note; spec proof |
| 1 (rerun) | Constraints right; platform? | AA; the reader in the Browser pane at 1024 × 768, screenshots 800 × 600; a run's chat lines only in the desktop app; the page's CSS variables and system font are the whole system | ADR-012; plants, "Viewport"; `graph.html` L3-11 |
| 1 (rerun) | Checkpoint | Not asked: the owner's decisions, automatic mode | the requirement change |
| 2 | Does the priority order fit; is the density right? | Yes: the user's work first, the reader's signals third; T8 keeps its order with W47 after the lists and W49 in line 2 when the folder check found other changes; the reader's page puts the canvas first. Density unchanged | ux spec, "Information hierarchy"; ADR-015 |
| 3 | Does the palette fit; wrong colours; dark mode in scope? | The page's palette, no new colour; contrast recomputed, the same; halo 1.74:1, existing; dark mode built | measured above |
| 4 | Does the type scale fit; font preferences? | Unchanged on the page. At the reader's scale a box name is 7.2 px at 66% and 3.8 px at 35%: "too small at Fit" is a finding | L41, L56, L319, L325; the probe's report |
| 5 | Do the components cover every interaction; states missed? | Added: a press on an element the user's view does not draw (legend only); the status bar unchanged until the answer; "Claude explains" in every flow with the element; a moved box; a reset of dragged boxes per answer revision | L267-291, L517, L519, L534; the probe |
| 5 (rerun) | Do D2, D4, D10 and D12 stay with no change? | Yes, each with its switch condition | ux spec, next steps; ADR-013, ADR-014 |
| 6 | Where to write? | This file in place and its row in `index.md`, not `specs/26-ui/` | initiative brief, Setup |
| 6 | A tokens file (6.2)? | Not written: no token changes, and the run allows this file and the index row only | the run's task |
| 6 | Branch, staging, commit, push (6.3)? | Not run: other skills write in this worktree at the same time, and the session commits each skill's files apart | the run's task |

## Next Steps

- Phase 6: `references/recheck.md` holds T8's 27-line order as above. The task's report form says each layout point in F also goes in A with W45 (W47's `{k}`). The task keeps rule 7 (rings may be the user's).
- Phase 7: T8 X and T1 in the desktop app's chat, and the saved report as the owner opens it (lines joined?); the user's tab during a press on an element no step shows (legend only) and during a layout answer (a moved box after a reload; "Only this flow" unchanged); resets of dragged boxes per answer revision; word caps of B and F lines on the gate run; W21 at a browser load of the reader's address (FR-009 AC 3).
- Phase 9: users' remarks on rings, halos, the layout reset and moved boxes (D1, D12).
