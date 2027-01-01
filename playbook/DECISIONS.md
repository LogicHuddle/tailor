# Design decisions: what a design choice decides

This engine starts **after** the subject is understood. An intake agent elsewhere reads the name, the LinkedIn profile and the social data, and hands over `facts.json`: who it is, the kind of subject, the audience, the one action, the proof, the voice, and the brand if one exists. This file covers what the design must decide from there.

The decisions fall into three groups:

- **Locked by a choice.** These differ between the 3 options the person sees. Picking an option fixes all of them at once (`design.json`).
- **The same in every choice.** Facts, structure and the one action come from the intake, not from taste.
- **Worked out after the pick.** The details, done once, inside the picked design.

Each decision says what is decided, how to decide it, and where in the playbook to learn it. Never take another site's look, copy or assets.

**This is about websites, not only animated websites.** Motion is a strength of this playbook, not a requirement. A choice can be quiet and typographic, photo-led, or a full motion piece. How much moves is one decision (8) among the others.

---

## 1. Locked by a choice (these vary between options)

| # | Decision | Options | How to decide | Learn from |
|---|---|---|---|---|
| 1 | **Concept ("world")**: the idea the whole page is built on | Something concrete from the subject's world: their medium, tools, outputs, places | Seven candidates, five cards written, three shown (`DIRECTIONS.md` §2, §3). The decision that matters most | `DIRECTIONS.md` |
| 2 | **Hero idea and signature element**: the one thing the page is remembered by | A layout (an oversized name, an index, a document), an image, an interaction (something to try), or a motion (belt, scroll-revealed statement, scrubbed film, stages; `README.md` step 2) | It shows what the subject does or makes; a competitor couldn't use it unchanged | `README.md` step 2, `MOTION.md` recipes |
| 3 | **Theme** | Light, dark, or a mix by section | From where and how visitors read it (a recruiter at a desk, a client on a phone at night), never from the category ("tech = dark") | `COLOR.md` |
| 4 | **Colour** | With a brand: which brand colour carries the page and in which role. Without: a palette from things in their world | Roles first, then colours; proved with `engine/tools/palette.mjs` | `COLOR.md` |
| 5 | **Type** | Display and body faces, scale ratio | The brand face if one exists; otherwise from the subject's vernacular, avoiding the overused faces | `TYPE.md` |
| 6 | **Layout variance** (dial, 1–10) | Centred and symmetric → offset → asymmetric | Fits the concept; always one column on a phone | `DIRECTIONS.md` §3 |
| 7 | **Density** (dial, 1–10) | Gallery → normal → packed | Low for profiles and craft, higher for data and tools | `DIRECTIONS.md` §3 |
| 8 | **Motion intensity** (dial, 1–10) | 1–3 still (hover and press only), 4–6 supporting motion, 7 kinetic, 8–10 cinematic | From the concept and the audience. If the brief asks for an animated website, at least 5, with a moment in every section (`LESSONS.md` #8) | `MOTION.md` |
| 9 | **Imagery** | Type-led, photo-led, illustration, diagrams, the subject's own artefacts, an object modelled in 3D | From the photos the subject owns or licenses. A LinkedIn headshot is not licensed to us: type-led until the person agrees | `STRUCTURE.md` proof ladder |
| 10 | **Interaction feel** | Crisp (fast, no overshoot), soft (slower, `ease`), playful (a little spring) | Matches the concept and the audience; one family for the whole page | `MOTION.md`, "The interaction layer" |
| 11 | **Navigation pattern** | Minimal top bar, side index, a menu that is part of the concept, none (one screen) | The page's length and the concept | `STRUCTURE.md` nav section |

## 2. The same in every choice

| # | Decision | Comes from |
|---|---|---|
| 12 | **Kind of site and page structure:** which sections, in which order | The visitor's questions (`STRUCTURE.md`) and the intake's audience. A choice may *treat* a section differently, but not drop a question |
| 13 | **Content:** every claim, name, number and quote | `facts.json` only, in the subject's own words where they exist (`COPY.md`) |
| 14 | **The one action and the contact route** | The intake: hire, book a call, see the work, read the writing |
| 15 | **Brand colours and fonts, when a brand exists** | The intake's brand audit. Choices then differ in how they use the brand, never in which colours |

## 3. Worked out after the pick

| # | Decision | How |
|---|---|---|
| 16 | **Motion map:** what moves in each section and what it explains (none at intensity 1–3; one moment per section at 5 and above) | `MOTION.md`; written in the brief before building |
| 17 | **Micro-interactions in full:** hover, press, focus, every form state | `MOTION.md` interaction layer, using the picked interaction feel (10) |
| 18 | **Phone and touch version** of every interaction | `TOUCH.md` |
| 19 | **Copy polish:** headlines, buttons, microcopy | `COPY.md` |
| 20 | **Page details:** title, description, sharing image, favicon, theme-color | From the picked design and `facts.json`; the favicon is an SVG of the design's mark at `assets/favicon.svg` (inline `data:` in a preview), warned by `check.mjs` if missing |

## 4. Fixed for every site (never a design decision)

Accessibility, contrast, reduced motion, phone performance, no invented facts. These rules are checked by `engine/tools/check.mjs` and the scorecard loop, whichever tool runs that loop.

---

## How the choices must differ

Choices that differ only in colour are one choice. Each choice records six axes as fixed values (`DIRECTIONS.md` §3, "Philosophy and six axes"): `skeleton`, `type_voice`, `colour_use`, `density`, `motion_idea` and `imagery`. Then:

- every card has its own `skeleton`, the two benched cards included;
- every pair of shown cards differs on at least **3** axes;
- `different` (`b`) differs from `familiar` (`a`) on at least **4**, including `skeleton` and `motion_idea`, when both are shown.

`engine/tools/choices.mjs validate` checks this from the fields, never from wording. When a brand exists, the colours and fonts (4, 5) are the same in every choice; `type_voice` and `colour_use` then say how the brand is used, so they can still differ. There is no exemption for the brand.
