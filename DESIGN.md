---
name: First Line
description: Security basics for new hires, set as a police case file the trainee examines, rules on, and signs closed.
colors:
  evidence-table: "#e6e4de"
  custody-paper: "#ffffff"
  sunken-paper: "#efeee9"
  case-ink: "#141414"
  ink-secondary: "#4a4946"
  form-rule: "#c9c6bd"
  photo-grid: "#e8e6e0"
  marker-yellow: "#f2c230"
  marker-ink: "#141414"
  evidence-tape: "#c8102e"
  tape-ink: "#ffffff"
  cleared-green: "#1d6b3a"
  kraft-folder: "#c7a36a"
  focus-blue: "#1f4fbf"
  band-black: "#141414"
  band-ink: "#ffffff"
typography:
  display:
    fontFamily: "\"Arial Narrow\", \"HelveticaNeue-CondensedBold\", \"Helvetica Neue Condensed\", \"Avenir Next Condensed\", \"DIN Condensed\", \"Roboto Condensed\", sans-serif-condensed, \"Liberation Sans Narrow\", Arial, sans-serif"
    fontSize: "clamp(3.25rem, 11vw, 7.5rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Arial Narrow\", \"HelveticaNeue-CondensedBold\", \"Helvetica Neue Condensed\", \"Avenir Next Condensed\", \"DIN Condensed\", \"Roboto Condensed\", sans-serif-condensed, \"Liberation Sans Narrow\", Arial, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 4rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  title:
    fontFamily: "\"Arial Narrow\", \"HelveticaNeue-CondensedBold\", \"Helvetica Neue Condensed\", \"Avenir Next Condensed\", \"DIN Condensed\", \"Roboto Condensed\", sans-serif-condensed, \"Liberation Sans Narrow\", Arial, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "\"Arial Narrow\", \"HelveticaNeue-CondensedBold\", \"Helvetica Neue Condensed\", \"Avenir Next Condensed\", \"DIN Condensed\", \"Roboto Condensed\", sans-serif-condensed, \"Liberation Sans Narrow\", Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  field:
    fontFamily: "ui-monospace, \"Cascadia Mono\", \"SF Mono\", Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 700
    fontFeature: "\"tnum\""
  stamp:
    fontFamily: "\"Arial Narrow\", \"HelveticaNeue-CondensedBold\", \"Helvetica Neue Condensed\", \"Avenir Next Condensed\", \"DIN Condensed\", \"Roboto Condensed\", sans-serif-condensed, \"Liberation Sans Narrow\", Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "0.12em"
rounded:
  tent-ghost: "2px"
  stamp: "4px"
  card: "6px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  base: "1rem"
  lg: "1.25rem"
  xl: "1.75rem"
  xxl: "2rem"
  section: "2.75rem"
components:
  button-primary:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.marker-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-primary-hover:
    backgroundColor: "{colors.case-ink}"
    textColor: "{colors.marker-yellow}"
  button-secondary:
    backgroundColor: "{colors.custody-paper}"
    textColor: "{colors.case-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.card}"
    padding: "0 1.25rem"
    height: "2.875rem"
  button-secondary-hover:
    backgroundColor: "{colors.sunken-paper}"
  ruling-button-scam:
    backgroundColor: "{colors.custody-paper}"
    textColor: "{colors.evidence-tape}"
    rounded: "{rounded.card}"
    padding: "1rem 1.25rem"
  ruling-button-legit:
    backgroundColor: "{colors.custody-paper}"
    textColor: "{colors.cleared-green}"
    rounded: "{rounded.card}"
    padding: "1rem 1.25rem"
  evidence-tent:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.marker-ink}"
    typography: "{typography.field}"
    width: "1.75rem"
    height: "1.5rem"
  evidence-tent-ghost:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.tent-ghost}"
    width: "1.75rem"
    height: "1.5rem"
  stamp-scam:
    textColor: "{colors.evidence-tape}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "0.25rem 0.75rem"
  stamp-legit:
    textColor: "{colors.cleared-green}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "0.25rem 0.75rem"
  exhibit-tape:
    backgroundColor: "{colors.evidence-tape}"
    textColor: "{colors.tape-ink}"
    padding: "0.375rem 0.875rem"
  evidence-card:
    backgroundColor: "{colors.custody-paper}"
    textColor: "{colors.case-ink}"
    rounded: "{rounded.card}"
  remember-card:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.marker-ink}"
    rounded: "{rounded.card}"
    padding: "1rem 1.125rem 1.125rem"
  text-input:
    backgroundColor: "{colors.custody-paper}"
    textColor: "{colors.case-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    padding: "0.375rem 0.75rem"
    height: "2.875rem"
  case-band:
    backgroundColor: "{colors.band-black}"
    textColor: "{colors.band-ink}"
    padding: "0.5rem 1rem"
  nav-link-current:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.marker-ink}"
    typography: "{typography.label}"
    padding: "0 0.875rem"
    height: "2.75rem"
---

# Design System: First Line

## Overview

**Creative North Star: "The Case File"**

Every scam is an exhibit and the trainee is the examiner who rules on it. The whole product is set as a police case file lying on an evidence-room table under one even light: white custody-form paper keylined in black ink, evidence-marker yellow tents with black numerals standing on the parts that matter, a strip of red evidence tape across every exhibit, a black-and-white photo scale under every plate, and rulings that land as rotated rubber stamps. The light is daytime office by default; a night scheme swaps the paper and table for warm near-blacks while the black case band stays black in both.

Density is form density, not brochure density. Codes, counts and case fields are set in one tabular monospace at small sizes and ruled into strips and grids like a custody form; headings are heavy condensed capitals; reading text is a plain system sans at a comfortable 17px. Color is a committed, narrow vocabulary: yellow means "marked", red means tape or SCAM, green means LEGIT, and everything else is ink on paper. Exhibits are the one place that departs: an email, text thread, link inspector or sign-in prompt keeps its own native UI (soft radii, avatars, bubbles, link blue) inside the uniform evidence card, because the trainee has to recognize the real thing.

The system refuses the glowing-shield cyber deck (no neon, no glows, no dark-mode-by-default hacker aesthetic) and the beige course portal (no soft pastel cards, no progress donuts, no mascot cheer).

**Key Characteristics:**
- Ink-keylined paper surfaces (3px black) on a pale grey evidence table.
- Evidence-marker yellow as the single committed accent; red tape and green cleared are verdict colors only.
- Heavy condensed uppercase display; tabular monospace for every code, count and field.
- Designed absence: what is not yet examined or ruled is a dashed empty tent, never a hidden slot.
- Examine, then rule: the exhibit always precedes the choice in reading order.
- Motion is physical and once-only: markers set down, stamps press in; reduced motion removes all of it.

## Colors

A one-accent case-file palette: ink and paper neutrals, evidence-marker yellow as the committed color, and two verdict colors that only ever mean a ruling or tape.

### Primary
- **Evidence-Marker Yellow** (marker-yellow): the tents, the primary button, the current nav item, the case-cover folder tab, the "remember" takeaway card, text selection, and the outline that lights a marked exhibit part when its finding is hovered or focused. It always carries black ink (marker-ink) on it, in both schemes.

### Secondary
- **Evidence-Tape Red** (evidence-tape): the tape strip across the top of every exhibit card, the SCAM stamp and ruling button, the border of a wrong verdict, and tape-red lines inside plates. Brightens to #ef4b55 with black tape-ink in the dark scheme.

### Tertiary
- **Cleared Green** (cleared-green): the LEGIT stamp and ruling button and the "Case closed" stamp on the certificate. Never decorative. Lightens to #5fd39c in the dark scheme.

### Neutral
- **Evidence Table** (evidence-table): the page ground every card lies on. Dark: #111110.
- **Custody Paper** (custody-paper): cards, the cover, exhibits, plates, verdicts, inputs. Dark: #1c1c1a.
- **Sunken Paper** (sunken-paper): hover fill for buttons and findings, the quiz row in the evidence log, native-UI fills inside exhibits (bubbles, avatars, the real-link well). Dark: #252522.
- **Case Ink** (case-ink): text and every structural keyline. Dark: #edebe6.
- **Secondary Ink** (ink-secondary): metadata, hints, field labels, empty-tent outlines. Dark: #b6b3ab.
- **Form Rule** (form-rule): 1px interior rules between log rows, field cells and points. Dark: #3b3a36.
- **Photo Grid** (photo-grid): the 20px measurement grid behind exhibits and plates. Dark: #232320.
- **Kraft Folder** (kraft-folder): envelope and folder fills inside plates only.
- **Band Black / Band Ink** (band-black, band-ink): the case-file header band, black in both schemes, underlined by a 3px yellow rule.
- **Focus Blue** (focus-blue): the 3px focus outline everywhere except on the dark band (where focus turns yellow), and link blue inside exhibit native UI. Dark: #8fb0ff.

### Named Rules
**The Marked Means Yellow Rule.** Yellow is reserved for evidence markers and the things the examiner is pointed at (the primary action, the current place, the takeaway). It is never a background wash or a decorative stripe.

**The Verdict Colors Rule.** Red and green only appear as tape or as a ruling, and a ruling always carries its word (SCAM, LEGIT, Case closed). Color never carries a verdict alone.

## Typography

**Display Font:** the platform's shipped condensed sans (Arial Narrow on Windows, Helvetica Neue Condensed / Avenir Next Condensed on Apple, Roboto Condensed on Android, Liberation Sans Narrow on Linux), falling back to Arial.
**Body Font:** system-ui (with -apple-system, Segoe UI, Roboto).
**Label/Mono Font:** ui-monospace (Cascadia Mono, SF Mono, Consolas), tabular numerals.

**Character:** heavy condensed capitals read like the stencilled headings on a case folder; the monospace is the typewriter on the custody form; the body sans stays out of the way so the scenarios read as plain prose. The display stack is a constraint (system faces only, no font files approved) rather than a chosen face; only Arial Narrow on Chrome/Windows has been seen rendering. If a condensed font file is ever approved, it replaces the stack in the display role without changing any size or weight.

### Hierarchy
- **Display** (700, clamp(3.25rem, 11vw, 7.5rem), 0.9, uppercase): the course title on the case cover only.
- **Headline** (700, clamp(2.25rem, 6vw, 4rem), 0.95, uppercase): the exhibit-sheet and ruling titles; the certificate title is the same role at clamp(2.5rem, 7vw, 3.75rem).
- **Title** (700, 1.375 to 1.75rem, 1.1): section heads such as the evidence log (1.75rem, uppercase), verdict title (1.625rem), missed list (1.5rem), chain-of-custody steps (1.375rem).
- **Body** (400, 17px, 1.6): all reading text. Summaries and intros step to 1.125rem with max-width 40 to 42rem; the case-note scenario is 1.1875rem at 1.45.
- **Label** (700 condensed, 0.8125rem, 0.08em, uppercase): form-field labels and small section names ("What to know", "Case note", findings title). Field labels inside ruled strips drop to 0.75rem. Buttons and nav use the same role at 0.9375rem, 0.06em.
- **Field** (monospace, tabular, 0.8125 to 0.875rem): every code (EX-01, Q-03, Case 001, Plate 04), count, date and score, and the numerals on tents.
- **Stamp** (700 condensed, 1.5rem, 0.12em, uppercase, rotated -5deg): rulings; ruling-button words use 2rem at 0.12em.

### Named Rules
**The One Tabular Face Rule.** Every code, count, number and case field is set in the monospace with tabular numerals. Prose numerals stay in the body face.

**The Markers Own the Numerals Rule.** On an exhibit sheet the only numerals are the evidence markers. Lists of points use a small ink square, never a number.

## Layout

A single centered column, max-width 68rem with 1rem side padding, under a full-bleed black band. Page padding is 2rem top, 4rem bottom. Spacing is rem-based on the observed steps 0.25, 0.5, 0.75, 1, 1.25, 1.75, 2 and 2.75rem; 2.75rem separates major sections (cover to log), 1.75rem separates a title block from its stage, 1 to 1.25rem is the gap inside stages.

Strips and grids behave like custody forms: case fields are an auto-fit grid of minmax(8.5rem, 1fr) cells inside a 2px ink box with 1px rule dividers; the custody strip under a title is a wrapping flex row bounded top and bottom by 2px ink; the evidence log is a four-column grid (tent, code, title, status) that collapses to two columns under 40rem.

Breakpoints: under 30rem the progress rail tightens; under 40rem the log and certificate fields go single-column; at 56rem the exhibit sheet puts plate beside notes (1.1fr / 1fr), the exhibit stage sits beside its findings (1.5fr / 1fr), and the quiz uses grid areas to put the case note and the ruling act on the left (0.8fr) and the exhibit on the right (1.2fr); at 64rem results put the certificate beside the missed list.

**The Examine-Then-Rule Rule.** In DOM and reading order the case note comes first, then the exhibit, then the choice or verdict. Wide layouts may move the exhibit beside the note and verdict with grid areas, never ahead of them in source.

## Elevation & Depth

Depth is physical and minimal: papers lie on a table. The four "objects" (the case cover, the certificate, the exhibit card and the plate frame) cast one soft, low ambient shadow each; everything else is flat and separated by ink keylines and rules. There are no glows, no gradient fills, no layered elevation scale, and no hover lift. The photo grid behind exhibits is drawn with repeating 1px lines (a measurement surface, not a gradient effect).

### Shadow Vocabulary
- **Folder on the table** (`box-shadow: 0 14px 30px var(--shadow)`): the case cover and the certificate, the two whole documents.
- **Exhibit on the table** (`box-shadow: 0 10px 24px var(--shadow)`): exhibit cards and plate frames.

The shadow color is rgb(20 20 20 / 0.14) in light and rgb(0 0 0 / 0.5) in dark; print removes it.

### Named Rules
**The One Light Rule.** One flat light over the whole table: no glows, no colored shadows, no gradient fills. Only whole documents and exhibits cast a shadow, and they cast it straight down.

## Shapes

Gently squared corners (6px) on every card, button, input and folder; 4px on stamps and findings rows; 2px on the empty tent. Structure is drawn with ink: 3px keylines for objects and buttons, 2px for form strips, field boxes and case notes, 1px form-rule lines inside them, and a 3px ink divider between an exhibit's stage and its findings. The ruling buttons and stamps use a 4px border in their own verdict color. The folder tab on the cover is a 3px-keylined yellow tab with only its top corners rounded, joined to a body whose top-left corner is square.

The evidence tent is the signature silhouette: a trapezoid (clip-path polygon 16% 0, 84% 0, 100% 100%, 0 100%), 1.75 by 1.5rem, yellow with a black monospace numeral; plates draw the same trapezoid in SVG with a 3px ink stroke. The chain of custody joins its steps with a 3px dashed ink line. Exhibit native UIs keep their own radii (8px email and link cards, 1rem sign-in prompt, 1.25rem phone thread, round avatars, tailed bubbles); those belong to the artifact, not the system.

## Components

### Buttons
Plain, square-shouldered, keylined controls that read as form stamps rather than app chrome.
- **Shape:** gently squared (6px), 3px ink keyline, min-height 2.875rem, 0 1.25rem padding, label type at 0.9375rem uppercase.
- **Primary:** marker yellow with black ink. Each screen has one: "Open the case", "Next exhibit", "Make your rulings", "Next question", "Close the case".
- **Hover / Focus:** primary inverts to ink with yellow text; secondary fills sunken paper; 120ms ease-out color transition; 3px focus-blue outline at 3px offset. Disabled is 50% opacity.
- **Secondary:** paper with ink text ("Previous exhibit", "Start over").

### Ruling Buttons
The quiz's two choices, Legit and Scam, as paper cards with a 4px border in their verdict color, the word in 2rem condensed capitals at 0.12em and a plain-language hint beneath ("It's genuine", "Report it"). Hover fills sunken paper. They sit in an auto-fit grid of minmax(13rem, 1fr) and are replaced by the verdict once ruled.

### Evidence Tent (signature)
The numbered yellow marker used in plates, exhibits, the findings list, the evidence log and the progress rail. A filled tent means examined, ruled or marked; a ghost tent (transparent, 2px dashed secondary-ink outline, no clip) means not yet. In exhibits, tents are set down on marked parts with a 260ms ease-out drop of 8px (findings rows follow, staggered 60ms); in the quiz they appear only after the ruling. In forced colors the tent becomes a Canvas box with a CanvasText outline.

### Stamp (signature)
A ruling: condensed capitals at 1.5rem and 0.12em inside a 4px currentColor border, 4px radius, rotated -5deg, SCAM in tape red and LEGIT or "Case closed" in cleared green, always with its word. On the verdict it presses in once (220ms ease-out, from 1.35 scale and transparent). A small variant (0.8125rem, 2px border, -3deg) tags items in the missed list. The case cover shows the case status as a tape-red stamp.

### Cards / Containers
- **Corner Style:** gently squared (6px).
- **Background:** custody paper; the "remember" takeaway card is marker yellow with black ink and its text in 1.375rem condensed.
- **Shadow Strategy:** only cover, certificate, exhibit card and plate frame (see Elevation & Depth).
- **Border:** 3px ink for objects and the verdict (tape red when the ruling was wrong); 2px ink for the case note.
- **Internal Padding:** 0.75rem (plate frame) to 1.25 to 1.5rem (verdict), cover clamp(1.25rem, 4vw, 2.75rem).

### Exhibit Card
A paper evidence card: a red tape strip across the top ("EVIDENCE" at 0.875rem and 0.18em, the artifact kind, and its code right-aligned in monospace), a stage on the 20px photo grid holding the artifact in its native UI, and a findings list under a 3px ink divider (beside the stage at 56rem, divider turning vertical). Hovering or focusing a finding outlines the matching part in 3px marker yellow at 3px offset.

### Plate
A 320 by 220 SVG evidence photograph inside a 3px-keylined paper frame: paper ground, 20px photo grid, flat token fills by role (paper, sunken, kraft, tape, ink, marker), 3px round-joined ink lines, a black-and-white scale ruler bottom left, and one numbered marker on the detail that matters. A monospace placard strip under it reads Case, code and plate number. Fills come only from tokens, so plates follow both schemes and forced colors.

### Inputs / Fields
- **Style:** custody paper, 3px ink keyline, 6px radius, min-height 2.875rem, body type; label above in 650 weight.
- **Focus:** the global 3px focus-blue outline at 3px offset.

### Custody Strips and Field Grids
Case fields on the cover and certificate are a ruled grid: 2px ink box, 1px rule between cells, 0.75rem condensed uppercase labels in secondary ink over 600-weight values in the tabular face. The custody strip under a sheet title is a single wrapping row between two 2px ink rules, code in bold monospace first.

### Navigation
- **Case band:** full-bleed black, 3px yellow bottom rule, the wordmark in 1.375rem condensed capitals beside "Case 001" in yellow monospace.
- **Links:** label type at 0.9375rem, 0.06em, min-height 2.75rem; hover turns yellow; the current page is a solid yellow block with black ink; focus outlines turn yellow on the band.
- **Progress rail:** one tent per exhibit or question in a 2.75rem hit area, filled or ghost; the current one stands raised (translateY -6px, scale 1.15) over a 3px ink underline.

### Certificate
A sign-off form: a black tape header ("Certificate of completion" and "Case 001"), the title in headline type, a two-cell ruled field grid (Date, Rulings correct), a signature line in 1.75rem condensed over "Examined and closed by", and a green "Case closed" stamp. Print shows the certificate alone, ink on white, with the tape kept by print-color-adjust.

## Do's and Don'ts

### Do:
- **Do** keyline every paper object in 3px ink and every form strip in 2px ink, with 1px form-rule dividers inside.
- **Do** put every code, count, date and score in the tabular monospace.
- **Do** show what is not yet done as a dashed ghost tent, in place, rather than hiding it.
- **Do** keep each exhibit's native UI inside the uniform evidence card: tape strip, photo-grid stage, findings under a 3px ink divider.
- **Do** give every ruling its word on a stamp; red for SCAM, green for LEGIT.
- **Do** keep one primary (yellow) action per screen.
- **Do** keep the header band black in both schemes and default to the light (daytime office) scheme.
- **Do** order quiz content case note, exhibit, then ruling in the DOM; rearrange only with grid areas.
- **Do** gate every animation behind prefers-reduced-motion: no-preference, and keep motion to the 260ms tent drop, the 220ms stamp press and 120ms color transitions on the ease-out curve.

### Don't:
- **Don't** use glows, neon, colored shadows or gradient fills; the room has one flat light.
- **Don't** use yellow, red or green as decoration; each means marked, tape or SCAM, and LEGIT respectively.
- **Don't** number anything on an exhibit sheet except the evidence markers.
- **Don't** let color carry a verdict alone; the stamp word and the verdict heading always state it.
- **Don't** add shadows to anything other than the four table objects (cover, certificate, exhibit card, plate frame), and don't lift on hover.
- **Don't** reveal quiz markers or findings before the trainee has ruled.
- **Don't** give plates their own colors; their fills come from the tokens only.
