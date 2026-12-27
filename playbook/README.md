# Animated website playbook

A **design system for building classic animated websites**, made to measure for each client.

> No templates. Every page is designed from the client's world, then built with the craft below.

| File | What it is for |
|---|---|
| `README.md` (this) | The process and the principles. Start here every time. |
| `DECISIONS.md` | Every design decision a website needs: which ones a design choice locks, which stay the same in every choice, which are worked out after the pick. |
| `DIRECTIONS.md` | Proposing three design choices (world, dials, cards, first-viewport previews), the `choices.json` contract, the picking page, and the log that stops every site looking alike. |
| `COLOR.md` | How to pick a palette from the client's brand and the subject, prove it, and use it in motion and over pictures; where the accent goes. |
| `TYPE.md` | Choosing type (brand first, script, vernacular, the over-used faces to avoid), setting it, loading fonts, and type in motion. |
| `MOTION.md` | Motion principles (loops, counting numbers, pinning, checking the feel), the interaction layer (should it animate, hover, press, menus, accordions, choreography) and recipes (single loop, section progress, belt, statement, scroll-scrub, reduced motion, page-load stagger). |
| `COPY.md` | Copy that doesn't read as generated: the page's shape, banned and capped habits, over-correction, "not tells", the word budget, rewriting by paragraph, the client's voice and the build report. |
| `STRUCTURE.md` | Page structure: sections as answers to the visitor's questions, the page plan, the proof ladder, nav, forms and the one action, other screens, testing, and layout rhythm so the page doesn't read as a template. |
| `CONTROLS.md` | What working parts must do for mouse, touch, keyboard and screen reader: dialogs, popovers and tooltips, tabs, choosers with suggestions, and announcing changes. Open it when the page has one. |
| `TOUCH.md` | Phones and touch: detecting the input, a designed touch version of every hover, scrolling, viewport units and safe areas, sizes, compositions on a phone, performance, and how to test. |
| `SPEED.md` | How soon the first picture shows, how fast a press answers, and a page that doesn't jump: hero loading, picture sizes, late content, other people's scripts. Open it for the shell and the hero. |
| `MODERN-CSS.md` | Container queries, view transitions, scroll timelines, anchor positioning: when each earns its place, how it fits the one loop, and the page without it. |
| `SCORECARD.md` | The 19-line critique card used before calling a build done, with persona walks and counted checks as evidence. |
| `styles/` | One file per visual style: what it suits and when to avoid it, ranges, keeping the client's brand, signature moves, slop tells, phone. Start at `styles/INDEX.md`. |
| `sections/` | One file per section type: choosing a layout, layouts, scroll-linked moments, content rules, slop tells. Start at `sections/INDEX.md`. |
| `motion/` | One file per kind of motion: when to use it, techniques, reduced motion, phone and performance, slop tells. Start at `motion/INDEX.md`. |
| `studies/` | One file per design move learned in depth: the idea, each decision with its why, the craft as starting values, phone, reduced motion, and what not to take. Start at `studies/INDEX.md`; `studies/README.md` says how a run uses one. |
| `../engine/tools/` | The Node tools (Node 22, no install): `brand.mjs` (run first: pulls the client's brand from their live site), `palette.mjs` (OKLCH and contrast check), `choices.mjs` (validate, render and pick design choices), `cutout.mjs` (cuts a white-ground photo out to alpha), `check.mjs` (the quality gate), `export.mjs` (export a finished site to html, astro or next; `compare` checks it against the source). |
| `REPEATS.md` | Faults past critiques raised in two or more runs, each recorded once with the one place it is caught. Search it before adding a lesson. |
| `LESSONS.md` | Feedback from real client reviews. Read it before starting; add to it after every critique. |
| `SOURCES.md` | The open-source design skills this playbook learned from, their licences, what was taken and what was rejected. |

---

## The process

### 1. Understand the client before designing anything

- **Audit their existing brand first:** `node engine/tools/brand.mjs https://client.com/`. Keep their colours and fonts unless the brief asks for a rebrand. Your design job is *how* the brand is used, not replacing it (see `COLOR.md`, step 0).

- Read their real site and real copy. Write down:
  - **What they sell**, in one sentence;
  - **who buys it**;
  - **the one action** the page must cause;
  - **the proof they actually have**. Never invent stats, logos, people or testimonials.
- List the **things in their world**: materials, tools, documents, places, sounds. Colour, imagery and the hero metaphor all come from this list (see `COLOR.md`, step 1).
- Write the brief into `sites/<slug>/brief.md` before designing. Each site's brief lives with the site, never in the playbook.

### 1b. Plan the page from the visitor's questions

Before the hero, decide what the page must answer, in the order a visitor asks: what is this, is it for me, how does it work, why believe it, what does it involve, what could go wrong, what do I do now. Each section answers one question. Write two or three page structures and choose one with reasons (`STRUCTURE.md` §1b). Write the **page plan** table in the brief (§2), sketch three ideas for the signature section and two others (§2b), have a separate critic review the plan (§2c), and choose proof from the proof ladder (§3). For each section's layout and moment, read `sections/INDEX.md` and open only the files this page needs.

### 2. Propose three design choices, let the person pick, and find the hero idea inside each

Follow `DIRECTIONS.md`: name the rut, list seven candidates from the subject's world, choose allowed styles before the hero idea (§2, "Style before idea"), add candidates from other families and references from outside the category (§2b), turn three into choices (familiar, very different, Tailor's pick) from at least two families (thesis, world, family, dials, first viewport, signature element), have a separate critic review them before any preview (§3b), recommend one and say why these and not others, preview each, and write them to `choices.json`. For candidates' looks and each choice's motion, read `styles/INDEX.md`, `motion/INDEX.md` and `studies/INDEX.md`, then open only the files that fit. `engine/tools/choices.mjs` validates them, renders the picking page and records the pick as `design.json`; everything after is built in the picked design. The hero idea is chosen inside a choice, with the patterns below (motion is one option, not a requirement).

Ask: *what does the product do to something?* Then make the hero perform that transformation.

| Pattern | What it looks like done well | Use when |
|---|---|---|
| **Transformation belt:** before → line → after | Messy inputs (a stapled invoice, a forwarded email chain) ride a belt, cross the brand's line and come out as finished work, with a readout naming each step | The product turns X into Y (documents, data, tickets, raw → refined) |
| **Scroll-revealed statement** | The one sentence that sums up the service arrives letter by letter as you scroll, and the background colour changes once to mark the turn | The product is a teammate or service whose value is a sentence |
| **Scroll-scrubbed film** | Footage of the operation or the place plays forwards and backwards with the scroll | You own strong footage of the product or place |
| **Typed / generative toy** | The visitor's typing *is* the artwork; or characters drawn in glyphs that react to the pointer | The product is creative, or you want play and sharing |
| **Staircase / stages** | The stages rise like steps, so the layout itself says "progress" | The value is a sequence of stages |
| **Two-state scene** | One scene that changes state on scroll (closed → open, before → after) | Before/after, closed/open, a single dramatic reveal |
| **Editorial monochrome + photo** | Grey and black with strong photography, and a variable font whose width animates | The brand is people, taste or fashion |

Sketch two or three candidates in ASCII before choosing. Reject any that would work equally well for a competitor.

### 3. Engineer the techniques

Work out each technique you need from `MOTION.md`: how it measures, what it lerps, how it degrades. Fonts, colours, copy and assets come from the client, never from another site. Write down in the brief which technique each section uses (`MOTION.md`, "The technique vocabulary").

### 4. Build the token system: colour, type, units

- **Colour:** follow `COLOR.md`. Roles first, colours from the subject, designed in OKLCH, proved with `engine/tools/palette.mjs`.
- **Type:** follow `TYPE.md`. One or two families, chosen for the subject, never by habit (Inter is the most common habit).
- **Units:**
  - Fluid `clamp()` for type.
  - `cqw` container units inside any "mini-UI" card, so it scales as one object.
  - An artboard unit `u = min(100vw/1440, …)` for art-directed compositions.

### 5. Place the boldness once, and give every section motion

One signature element: the hero mechanic. Then fill in the **motion map** columns of the page plan, one row per section: what moves, what it explains, and its **touch version** (`TOUCH.md`). Every section of an animated website needs a row. Supporting motion is tied to scroll (reversible), not one-shot fade-ups.



### 6. Build to the quality floor and critique

- Responsive to 360px and in phone landscape, with no horizontal scroll, and a designed touch version of every interaction (`TOUCH.md`).
- Visible `:focus-visible` everywhere; works by keyboard.
- `prefers-reduced-motion`: the idea must still read with motion off. Park the animation in its most explanatory frame.
- Contrast passes (`engine/tools/palette.mjs`).
- Real content only: claims, numbers and names from the client.
- Take a screenshot, look at it, remove one accessory (Chanel's rule).
- Score the build with `SCORECARD.md` and put the card, with evidence, in `report.md`. Ship only with no zeros and every ★ line at 2.

### 7. Polish pass: the interaction layer and the words

Last, once the page is built and checked. It changes details, never the direction.
- Every control: hover (fine pointer only), press, focus, timings and curves from `MOTION.md`, "The interaction layer". Choreography rules on the page-load sequence.
- Every form state written and working: empty, error (says what to do), sending…, sent.
- Copy against `COPY.md`, then read the page aloud.
- The persona walks in `SCORECARD.md`.

---

## Principles (the short version)

1. **The hero acts out the product.** Motion explains; it doesn't decorate.
2. **Motion density follows the brief.** For a *animated website*, every section has a scroll-linked moment that explains something, plus one signature motion that is the boldest. All of it is driven by scroll position or the pointer from a single requestAnimationFrame loop. "Sparingly" applies only when the brief asks for calm (see `LESSONS.md` #8).
3. **Interaction beats autoplay.** Hover slows, drag scrubs, typing creates. The visitor participates.
4. **Structure is information.** Numbers only for real sequences, proportions drawn to scale, groups that are real groups.
5. **Real content inside the visuals.** Whole, realistic artefacts make an effect believable, but every number, name and date in them comes from `facts.json`. Where there is no fact, use texture (placeholder lines, blank cells, an error mark) or show it as a sample reading, labelled as one on the page (`LESSONS.md` #6).
6. **Restraint is specified.** Every brief carries a "do not" list, so it's clear what must not happen.
7. **Reduced motion is designed**, not a kill switch.

## What separates the best animated websites from the rest

These are about craft, not a look.

1. **The hero acts out the product.** The strongest heroes don't describe the product, they perform it: inputs cross a line and come out transformed, with a readout of what changed; a statement reveals itself as you scroll. The weakest put a stock video behind a headline any company could use.
2. **Motion has one job and one moment.** One *signature* system carries the boldest motion and nothing competes with it. That is about where the boldness goes, not how much moves: on an animated website every other section still gets a quieter scroll-linked moment (`LESSONS.md` #8). The best scroll scenes are keyframed against one planned animation, not effects scattered around the page.
3. **Real content inside the visual.** The things inside a visual are complete, realistic artefacts (a whole invoice, a full email thread, a real spreadsheet), sized in container units so each scales as one piece. Believability comes from the whole artefact, not from invented figures: invoice numbers, file names and timestamps appear only when they are in `facts.json`; otherwise the artefact carries texture (placeholder lines, error cells) or a plain "sample" label (`LESSONS.md` #6).
4. **Units decide everything.** Design art-directed compositions on a fixed artboard and scale it (`u = min(100vw/1440, …)`); use `cqw` inside cards. Complex compositions then survive any screen without breakpoint hacks.
5. **Interaction makes the visitor a participant.** Pointing at a moving scene calms it, grabbing it lets the visitor push it along (and it keeps coasting when let go), and pushing it back reverses what happened; in a type toy the visitor's typing is the artwork. Interaction that answers an action beats motion that just plays.
6. **Reduced motion is designed, not switched off.** With reduced motion an animation parks in its most explanatory frame (halfway through the change) and stays interactive. The idea still comes across without autoplay.
7. **Structure carries information.** A staircase of rising stages says "progress" by its shape. Numbered markers appear only where content really is a sequence.
8. **The "do not" lists are the real design system.** The strictest specs say what must *not* happen: no extra glows, no opacity crossfades, no swapped fonts, no extra badges or stats.

## Common defaults: avoid them unless the brief asks

The common defaults of animated websites, roughly most common first:

- a hero with little page behind it;
- glass panels (`backdrop-blur`);
- a video background;
- oversized display type (8xl / vw / clamp);
- a glow, aurora or radial-gradient wash;
- staggered word or letter entrances;
- blur-to-sharp text;
- sticky or pinned scroll scenes;
- a serif italic accent word;
- WebGL or shaders;
- a "trusted by" logo marquee;
- scroll-scrubbed video.

Fonts: Inter is the most common, then Helvetica and Instrument Serif, then Geist, Archivo, JetBrains Mono and Newsreader. Colours: near-black (`#0a0a0a`, `#111`, `#141414`) and white dominate; accents are rare.

So the default is a dark video hero with glass panels, Inter, a large white headline with a drop shadow and fade-up reveals. A page built from these alone is indistinguishable from all the others. Also avoid:
- ALL-CAPS tracked mono eyebrows above every heading;
- one italic serif word in a sans headline;
- cream + terracotta, or near-black + acid green;
- identical rounded cards with the same soft shadow;
- `→` on every button;
- "A · B · C" metadata strings;
- invented social proof ("100+ businesses", logo grids of made-up companies).

The tells a script can see are in the slop list in `SCORECARD.md`; `engine/tools/check.mjs` warns on each one it finds.

**Decoration that pretends to be information.** Each of these reads as generated because it imitates data the client doesn't have:
- micro-labels with numbers: section numbers as eyebrows ("01 / Services"), "01 / 4" pagination on tiles, "Stage 1" or "Phase 01" in place of the step's verb, version labels (V0.6, BETA, invite-only) in a hero that isn't a launch, build or sync footers ("v1.4.2", "last sync 4s ago"), stock counters ("412 of 800 left");
- more than one eyebrow per three sections (the hero counts);
- status dots before nav items, list rows or badges, pulsing "live" dots, blinking cursors and a static "live" clock, unless the thing really is live;
- scroll cues of any kind: "scroll to explore", a bouncing chevron, a mouse icon;
- city, local time or weather strips in the nav or footer, unless the client is a place or really works across time zones;
- a mono-caps strip of three capability words along the hero's foot; rotated vertical text; hairline or crosshair grids drawn to look designed; a small paragraph floating in the top-right of every section header;
- pills or tags laid over photographs; photo credits or captions as decoration, or a caption apologising for a visual ("representative image");
- a "New" badge when nothing is new; the middle dot as the separator on every line (one per line at most); "WORD — fragment" labels;
- an icon in a rounded tile above every card heading; a coloured stripe down one side of a rounded box; gradient text; cards inside cards; sparklines or progress rings as ornament; CSS bevels and embossing; a rule between every section.

**Fake proof and fake controls:**
- an initials-on-gradient avatar row, or a row of stock faces, beside a user count; "join 10,000 makers" beside a log-in form;
- stat bands of filler figures ("99.9% uptime", "24/7", "150+ countries"), and numbers that count up on load;
- three pricing cards with the middle one glowing "Most popular", and "Save 20%" toggles with an invented figure;
- testimonial carousels that autoplay, with dots, five stars and first names only;
- about sections built on three single-noun values ("Integrity. Innovation. Impact.") and a "10+ years" counter;
- product cards with stars, a heart and a swatch row that aren't in the client's data;
- controls that do nothing: a theme toggle, a search field, a hero input that accepts typing and goes nowhere, a player that doesn't play;
- a loader counting 0 to 100 while nothing loads.

**Stand-ins and stock motion:**
- an orb, chrome torus, noise blob or glass blob turning in a purple-blue void where the product has a real face, screen or shape; violet-blue glow on near-black;
- three phones floating at angles showing shrunken web pages;
- a uniform dark overlay over the whole hero video instead of shade where the text sits;
- a glowing circle following the cursor, tilt on every card, magnetic pull on every button; glass on everything, the primary action included;
- heroes that auto-advance into the next section; pinning every section; useful content (prices, a carousel) only at the end of a long pin;
- stock drone or aurora loops with a visible seam, and an ambient loop in every card;
- the premium-consumer kit: cream or paper grounds, brass, clay, oxblood or ochre accents, espresso text; for wellness, sage and cream with a serif italic and a stock photo of someone meditating;
- 404 clichés: astronauts, lost in space, a broken cable, a glowing 404 over a space video, no nav or footer.

The section files (`sections/`) list the tells for each section in "How it turns into slop", and the style files (`styles/`) do the same for each style.

The four looks that model-made pages fall into, whatever the subject, are listed in `DIRECTIONS.md` §1. Avoid them too unless the brief asks.

## Checklist before shipping

- [ ] The client's existing brand was audited (`engine/tools/brand.mjs`), and its colours and fonts are kept unless a rebrand was asked for.
- [ ] The brief names the subject, the audience, the one action and the real proof.
- [ ] The page plan maps every section to a visitor question, with proof from `facts.json` (`STRUCTURE.md`).
- [ ] The one action works for real: no faked form submission.
- [ ] Three design choices were proposed and one picked (`DIRECTIONS.md`, `choices.mjs`); the build follows `design.json`; the pick is logged in `sites/DIRECTIONS-LOG.md`, and the recommended card doesn't repeat the skeleton and lead study of a recent recommended or picked card, or lead with a blocked style (`DIRECTIONS.md` §5).
- [ ] The hero mechanic couldn't be used, unchanged, by a competitor.
- [ ] Palette roles are defined, colours came from the subject, contrast is proved.
- [ ] Type is chosen deliberately, with a clear scale and line length under 80ch.
- [ ] A motion map in the brief: every section has a scroll-linked moment, with one signature motion; all from one loop.
- [ ] Motion reviewed by scrolling in a real browser, not judged from reduced-motion screenshots.
- [ ] Reduced motion still tells the story.
- [ ] Keyboard and focus work, responsive to 360px, no horizontal scroll.
- [ ] Every hover or mouse interaction has a designed touch version; checked in portrait and landscape (`TOUCH.md`).
- [ ] Five-second test done on desktop and phone (`STRUCTURE.md` §7).
- [ ] `SCORECARD.md` filled in `report.md`: no zeros, every ★ at 2.
- [ ] No invented stats, logos, people or testimonials.
- [ ] Copy checked against `COPY.md`; every control has hover, press and focus; every form state works.
- [ ] The "do not" list was written and obeyed.
