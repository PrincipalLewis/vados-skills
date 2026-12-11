---
title: "UI Spec: change detail on flagged boxes"
status: draft
created: 2026-12-10
---

# UI Spec: change detail on flagged boxes

The pop-up and the link are drawn in the page's existing visual language: its colour variables, its type sizes, its tag, button and block styles. Nothing new is added to the palette or the type; one shadow value is new.

**Confidence:** LOW, as upstream. The values below were not drawn and looked at; phase 6 may adjust a spacing value where the result looks wrong, and says so in its pull request.

## Constraints

- **Accessibility:** WCAG 2.1 AA. **Platform:** web, desktop first; the page already has rules for windows under 900 and 700 px. **Tone:** technical and quiet, as the page is. **Existing system:** complete for this change: the page's CSS variables are the tokens, and none is added.
- One HTML file, no library, no web font: the page's system font stack.
- Light and dark come from the page's variables; the pop-up names variables only, never a colour value.
- WCAG 2.1 AA: text 4.5:1, parts of controls 3:1, targets at least 24 by 24 px.
- No motion: the pop-up appears and goes at once, so reduced motion needs no rule.

## Hierarchy

1. The element's name: the one bold line.
2. The why: a tinted block, the only filled area.
3. The detail: plain text on the card; Planned in the normal text colour, Today in the muted one, so the eye lands on what is planned and finds today beside it.
4. Open lines: small, with a dotted edge.
5. The form switch and ✕: small and quiet.

## Colour: which existing variable each part uses

| Part | Variable | Light | Dark | Contrast on its background (light / dark) |
|---|---|---|---|---|
| Card background | `--panel` | #fff | #162125 | — |
| Card border, 1 px | `--existing` | #5f7f78 | #8fb0a8 | 4.4 / 7.0 |
| Name, Planned text, step text, tag text | `--ink` | #172b32 | #e3ece9 | 14.7 / 13.6 on the card; 12.5 / 10.2 on `--soft` |
| Today text, column heads, "Why" and "Open" labels, "Not there", "Gone", "↓" | `--muted` | #566d74 | #9fb3b0 | 5.5 / 7.5 on the card; 4.7 / 5.6 on `--soft` |
| Why block and tag background | `--soft` | #ddf1e9 | #1d3a36 | — |
| Why block's left edge; the link; the pressed form; focus ring | `--accent` | #146c61 | #3fb7a6 | 6.3 / 6.7 |
| Planned cell's left edge; a changed step's border | the element's status colour: `--changed`, `--proposed` or `--removed` | #b26a00, #2563a8, #a33b3b | #e0a040, #6ea8ec, #e07a7a | 4.2, 6.1, 6.5 / 7.3, 6.6, 5.7 (edges need 3) |
| A new step's dashed border | `--proposed` | | | as above |
| A gone step's border | `--removed` | | | as above |
| Open line's dotted left edge | `--uncertain` | #b0308f | #e070cc | 5.7 / 5.8 |
| Row separators, unmarked step border | `--line` | #cbd9d4 | #2c3d41 | decoration, no requirement |

Status colours are used for edges only, never for text, because `--changed` on the card is 4.2:1 in light, under what text needs.

## Type and spacing (the page's existing sizes)

| Use | Size / weight | As in |
|---|---|---|
| Name | 14 px / 700 | the side panel's `h3` |
| Why, rows, sentences, open lines | 13 px / 400, line height 1.45 | `.change` |
| Labels "Why", "Open"; form switch; step text | 12 px (labels 700) | `.label`, `.tag` |
| Column heads "Today", "Planned" | 10 px, upper case, letter spacing .06em | the small line of a box |
| Step tags "new", "changed", "gone" | 10 px / 700 | `.badge` |

Spacing uses the page's steps of 4, 6, 8, 10 and 12 px: card padding 12; 8 between blocks; 6 between rows; 4 inside tags and steps.

## Borders and shadows

| Use | Value | From |
|---|---|---|
| Card radius | 12 px | `.panel` |
| Why block, steps | 0 8 px 8 px 0; 6 px | `.explain`; close to `.toggle` |
| Tags | 4 px | `.tag` |
| Card shadow | `0 8px 24px #00000026` | new, the only new value |

## The card's layout

```
┌──────────────────────────────────────────── 430 px ─┐
│ CartService                      [changed]      ✕  │  name 14/700 · tag · close
│ ▌Why                                                │  block on --soft, edge --accent
│ ▌The cart must show tax per item; today it …        │
│ [ Rows ][ Small flow ][ Sentences ]                 │  switch, 26 px high
│              TODAY               PLANNED            │  heads 10 px
│ ─────────────────────────────────────────────────── │
│ returns      cart items with    ▌cart items, each   │  what · --muted · --ink with status edge
│              prices              with its tax       │
│ ┊Open  The design does not say who owns …           │  dotted edge --uncertain
└─────────────────────────────────────────────────────┘
```

## Narrow windows

| Window | Change |
|---|---|
| 454 px and wider | the card is 430 px wide |
| narrower | the card is the window less 24 px; the *what* column stays 84 px, the two others share the rest |
| under 900 px (the page puts the side panel under the map) | no change to the card; opened from the link, the map is brought into view first |

Dark is in scope: every colour is a variable the page already redefines for dark.

## Components

### The card (`#chg`)
- Width 430 px, at most the window less 24 px; height at most 80% of the window, then it scrolls inside.
- Background `--panel`; border 1 px `--existing`; radius 12 px (as `.panel`); shadow `0 8px 24px #00000026` (new: the page's shadows are for things on the map; this one floats over it); above the "Show panel" tab (`z-index` over 5).
- Head: name left; the status in the page's `.tag`; ✕ right, 26 by 26 px, no border, `--muted`, `--ink` on hover.

### Why
- The page's `.explain` block at 13 px: left edge 3 px `--accent`, background `--soft`, padding 8 px 10 px, radius 0 8 px 8 px 0. The label "Why" on its own line, 12 px `--muted` 700.

### Form switch
- The page's `.seg` buttons at the small size the toolbar already uses: height 26 px, padding 2 px 9 px, 12 px. Pressed as the page's pressed button. "Small flow" without steps looks like the page's disabled button (30% opacity, cursor default) but stays reachable by Tab, so its reason can be read.

### Rows (a table)
- Columns: the *what* 84 px, then Today and Planned in equal shares; 10 px between columns. The table takes the card's font (`font: inherit`), since one host shows the copy without a doctype and a table would otherwise fall back to the browser's own size.
- Head row: "Today", "Planned" in the column-head style.
- Each row: 6 px above and below, a 1 px `--line` rule above. *What*: 12 px / 700 `--muted`. Today: `--muted`. Planned: `--ink`, with a 3 px left edge in the element's status colour and 8 px padding.
- "Not there" and "Gone": `--muted`, italic.

### Small flow
- Two equal columns, 12 px apart, each under its column head.
- A step: 12 px, line height 1.35, padding 4 px 8 px, border 1 px `--line`, radius 6 px, background `--panel`. Between steps "↓" centred, `--muted`, 2 px above and below.
- New: border 1 px dashed `--proposed`. Changed: border 1 px solid `--changed`, left edge 3 px. Gone: border 1 px solid `--removed`, text struck through.
- The tag sits before the step's text: `--ink` on `--soft`, radius 4 px, padding 0 4 px, 4 px to the right.

### Sentences
- Two paragraphs, 13 px, 6 px apart; "Today:" and "Planned:" in 700 `--muted`; the Today sentence `--muted`, the Planned sentence `--ink`.

### Open lines
- Each: 13 px, left edge 3 px dotted `--uncertain`, padding 2 px 8 px, 6 px apart; "Open" 12 px / 700 `--muted` before the text.

### The flag as a way in (`.badge.has-change`)
- Cursor pointer; the word underlined with a dotted line, 2 px below; on hover background `--soft`.
- An unseen area around it makes the target at least 24 by 24 px at 100% zoom (the flag itself is about 14 px high).
- A flag without a detail is unchanged.

### The link (`.chg-link`)
- 13 px / 600, `--accent`, no border, no background, padding 4 px 0; underlined on hover and on focus; target height 24 px.
- In the side panel: on its own line under "Why: …". In the head row (panel hidden): after the one-line step text, never cut by its ellipsis.

### Side panel lines
- "Today": the page's `.label`. "Why: …": 13 px, `--ink`, "Why:" in 700 `--muted`. "Change detail was not written for this map.": the page's `.meta`.

### Focus
- The page's ring on every control: 3 px `--accent`, 2 px away. The card itself, focused when opened by keyboard, shows the same ring.

## States

| Part | States |
|---|---|
| Form choice | default, hover, pressed, focus, disabled ("Small flow" without steps) |
| ✕ | default, hover, focus |
| Flag | plain (no detail), way in, way in + hover |
| Link | default, hover, focus |
| Step | plain, new, changed, gone |
| Card | closed, open, open and scrolling inside |

## The pack's design principles, as applied

- **One thing dominates:** the Planned text is the only full-contrast text in the body; Today sits beside it in the muted colour.
- **Simplicity through elimination:** no icon, no heading for the body, no footer; the switch is the only control besides ✕.
- **Honest, not persuasive:** "Not there", "Gone" and "Open" are said in words, at the same size as the rest.
- **Stillness:** nothing moves or fades.
- **Useful first:** the values follow the page; where a value looks wrong when drawn, phase 6 changes it and says so.

## Open points

- This file is in `specs/20-product/` beside the UX design, not in the skill's default folder; no separate tokens file is written, because no token is added.

- The flag's own text is 10 px in the status colour; `changed` in light is 4.2:1. That is the page as it is today; this build makes the flag a control without changing its colour. Darkening `--changed` would change the whole map and is left to the owner.
- 10 px for column heads and step tags follows the page's smallest size; if it reads too small inside the card, 11 px is the fallback.
