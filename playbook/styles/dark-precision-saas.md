# Dark precision

A page built like an instrument. A near-black ground, hairlines instead of boxes, type in silver and grey, numbers set like readouts, and one signature colour that behaves like light: it sits inside objects, at the foot of a button, along a line, rather than glowing around them. The evidence is the product itself, shown as a working preview, a result, a diagram of what passes through it. Everything is measured: compositions are drawn on a fixed artboard and scaled as one piece, entrances build the structure before the content. It says "we are exact", and it only works if the client really is.

This style sits right next to one of the generated looks (`DIRECTIONS.md` §1: near-black with one neon accent and glowing edges). It earns its place only when the client's world is genuinely dark and exact, and when the precision shows up in the object, the numbers and the build, not just in the colour.

Related files: Study: `studies/s18-show-the-work.md` (a result card with a projected part, made honest and readable in any style).

## Suits, and why

- **Infrastructure, security, data and developer tools.** Their users live in dark interfaces and read numbers; a page that behaves like their tools reads as competence.
- **Analytics, trading and fintech products** where a figure and a trend are the product.
- **Precision manufacturing and engineering** (a machine shop, a sensor maker, an audio lab). Macro footage of the product on black, a single warning colour from the factory floor.
- **Products seen in light** (screens, lamps, film, observatories, night services). `COLOR.md` step 4: dark grounds suit products that glow.
- **Sign-in and product surfaces of such tools**, where a dark brand panel sits beside a plain light form.

## Avoid when

- The client is a warm human service (a care home, a family solicitor, a nursery). Dark and exact reads cold.
- The page is long reading. Long text on dark tires the eye (`COLOR.md` step 4).
- The client has no product to show and no real figures. Without them, the style is the generated look with nothing inside it.
- The category's rut is already dark (many security and developer brands). Then the direction must differ in its object, layout and motion, or choose light.
- The brand is light. Don't force a light brand into this; use its dark sibling only if the brand has one.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Ground near-black and tinted toward the brand hue (OKLCH L 0.10–0.18, C ≤ 0.02), never `#000`. Ink silver-white (L 0.92–0.96). Secondary text as lighter alpha or a tinted grey, proved at 4.5:1; muted 50–60% white usually fails at small sizes. One accent from the brand, often with less chroma than on light (`COLOR.md` step 3). A three-stop gradient of the accent (light to deep) only where it reads as lit material. |
| **Type** | An engineered grotesque, set light or regular (weights 300–470 on variable faces), tight tracking (−0.03 to −0.05em at display size), hierarchy by weight steps and brightness. Tabular numerals everywhere numbers live. Monospace only for real data, code or measurement. On dark, add a touch of leading and tracking and one weight step compared with light. Faces in the range: Chivo, Red Hat Display, Rubik, Martian Mono for data. |
| **Layout** | Fixed artboard compositions scaled by one unit; corners used as zones (what we do, why, the claim, who to talk to); an editorial band over a full-width media stage; faint hairline guides only where they align real content. |
| **Imagery** | The product's real interface or output; macro footage of physical products on black; light-only illustrations composited with screen blend. Film blended into the page with measured edge fades. |
| **Depth** | Hairline borders (1px at 8–15% white), brighter on the top edge as if lit from above; very low fills (2–4% white); light inside objects rather than halos around them. |
| **Motion level** | Fits all three; most often subtle or animated. *What moves:* structure draws itself, lines carry pulses, numbers resolve, the product preview performs. The film or media is a stage and doesn't animate in. |

## Keeping the client's brand in this style

- **The brand colour becomes the light.** It is the one thing that glows: the pulse along a line, the pooled light under the action, the payoff phrase, the focus ring. Lower its chroma a step on the dark ground if it vibrates.
- **The brand's dark, if it has one, is the ground.** A brand navy or deep green as the ground is better than generic near-black; tint all neutrals toward it.
- **The brand face, set lighter.** If the brand face is heavy, use its lighter weights for display; if it has no light weights, let size and brightness carry hierarchy instead.
- **A light brand gets a split.** Keep the brand's light ground for reading surfaces (forms, long copy) and use one dark stage (the hero media, a brand panel) for the precision. This is the honest version of "dark" for a light brand.
- **Never import a new neon.** If the brand has no bright colour, the light is white or the brand's own hue at higher lightness.

## Signature moves

### Structure first, then content

- **Move:** the entrance draws the page's structure before its content: a hairline grows down the centre, then the mark and menu appear, then headline lines wipe up out of masks one after another, then the lead, the action, and last a small secondary element. The media doesn't animate in; it is the stage.
- **Why it works:** it mirrors how a layout is built, so it reads as engineered. The still media gives the moving parts a fixed reference.
- **How to build it:** the whole sequence fits in about a second. The hairline draws first on an in-out curve (the longest single beat, most of a second); chrome follows from a few pixels below on a decisive expo-out; headline lines rise out of masks a little over 0.1s apart, each taking most of a second; then lead, action (a short rise plus a scale from just under 1) and the last small element, each starting later rather than lasting longer. Hide the start state with a class set before first paint and remove it when the sequence ends, with a failsafe of about 3s; cancel the animations at the end so the final page is plain CSS. Skip the whole thing under reduced motion.
- **Phone:** the same order at 0.66–0.75× distances; nothing below the fold animates on load.
- **Motion level:** subtle (once per visit) and the opening of an animated website.
- **When not to use it:** repeat-visit tools; keep it under about 1s total there.

### A named motion vocabulary

- **Move:** give the page five motion verbs, each with one meaning, and assign every element exactly one: *rise* (headlines, line by line from masks), *settle* (copy and form rows: short rise and fade), *lift* (cards: rise plus a 0.985 scale), *draw* (hairlines growing from their label outward), *presence* (fine print: opacity only).
- **Why it works:** consistent verbs make motion read as one system; the visitor learns the language in the first second.
- **How to build it:** one master timeline in milliseconds, ordered by the eye path (mark, statement, greeting, form top to bottom, cards, quiet details). Expo-out for decisive beats, a quint-out for settles, in-out for drawn lines, a soft ease-out for fades. Distances in design units, 0.75× on phones. Wait up to about 400ms for fonts so line splits match the final wrap.
- **Phone:** same verbs, shorter distances.
- **Motion level:** subtle and animated; on animated, the same verbs drive the scroll moments of later sections.
- **When not to use it:** a page with motion level none; the verbs then become hover and press states only.

### Numbers as readouts

- **Move:** the few figures that matter are set like instrument readouts: dot-matrix glyphs, or plain tabular figures whose decimals sit in a muted ink that still passes 4.5:1 so the eye reads the integer first (or are left out where they carry nothing). Beside each, a visual that matches what it measures: a gauge for speed, a filled window for capacity, a bar chart whose projected bars are outlined or hatched to show a projection.
- **Why it works:** the readout form says "measured", which lends the number a factual feel; outlined or hatched projected bars say "this predicts" without a word.
- **How to build it:** dot glyphs drawn from a small bitmap font (five to seven rows) as circles filled with `currentColor`, so colour stays in CSS; bar charts with hairline gaps and square tops, the projected bars outlined or hatched against filled ones, at 3:1 or better against the card, their axis labels in a quieter ink at 4.5:1; after the card lands, bars grow from the base in quick succession (each about half a second, a few dozen milliseconds apart).
- **Starting values (s18):** decimals that carry meaning pass 4.5:1, made quieter by muted ink, never by opacity, and minor units that carry nothing are left out. Projected bars change form as well as tone, outlined or hatched against filled, at 3:1 or better against the card; a bar that is only paler reads as disabled or still loading. "Projected", or the client's own term, is set at the join with a gap twice the normal one, and the labels under that stretch take a quieter ink at 4.5:1. The projected part is the client's own published projection with its source, method and date, no more than the last fifth of the series and three items or more; the figure, its change and the hot spot use measured values only. In a first screen the series may rise as one sweep of 0.6–1.0 s in time order after the card is at rest, played once.
- **Phone:** one figure per row; dot glyphs fall back to tabular figures below about 24px where dots lose legibility.
- **Motion level:** subtle or animated; blur-to-sharp on the figure (2.5px to 0) reads as locking on.
- **When not to use it:** any figure not in `facts.json`. With no real figure, show the product working instead.

### Light inside the object

- **Move:** the accent appears as light caught by an object, not a halo around it: light pooled at the foot of a dark button and clipped by its own shape, a faint edge light fading up its sides, a thin streak along a top edge.
- **Why it works:** it reads as a physical thing lit from below; it avoids the outer-glow look that marks generated dark pages.
- **How to build it:** a gradient band at the button's foot, strongest at the bottom edge and gone by about the middle of the button, with the button's own rounded clipping (`overflow: hidden`) shaping it; side light as two narrow gradients masked to fade upward; any outer shadow kept tiny and faint. Hover lifts 1px and brightens a little (10–15%). Card surfaces: a 2–4% white fill and a hairline brighter on top.
- **Phone:** unchanged; press darkens.
- **Motion level:** any.
- **When not to use it:** light themes. Never let the light escape the shape.

### Film that dissolves into the page

- **Move:** footage that isn't the screen's shape blends into the black ground with measured fades, so wide screens see darkness, not bars.
- **Why it works:** the film becomes part of the page; content can sit in the fade and stay readable.
- **How to build it:** size the video to the artboard; fade its bottom fifth into the ground with many stops so it drops fast and then tails off slowly (a straight two-stop fade shows a visible edge); side fades that reach the ground colour exactly at the video's edge. Portrait swaps to a heavier side scrim and a top and bottom vignette, and moves the focal point. A poster in the ground colour so nothing flashes before the video loads.
- **Phone:** a smaller clip, poster first, `playsinline muted`.
- **Motion level:** subtle or animated; under reduced motion, the poster only and the video paused.
- **When not to use it:** bright footage, light pages.

### A pulse through the product

- **Move:** a diagram of the product's job (input → the product's mark → output, or many inputs through one gate) carries a pulse of the accent that bursts at the product's mark. See `sections/08-how-it-works.md`.
- **Why it works in this style:** the accent as moving light is the style's native gesture, and the burst gives the product credit for the change.
- **Phone, motion level, when not:** as in that file (vertical on phones; parked at the burst when still; not for processes with many branches).

### The payoff painted in

- **Move:** a headline in three values: the first line full ink, the connecting words grey, the payoff phrase in the accent, painted over in two soft-edged passes after the headline has risen.
- **Why it works:** the delayed colour makes the payoff the last thing read; two passes feel like ink soaking in rather than a switch.
- **How to build it:** two copies of the phrase over the grey base, each revealed by a horizontal mask with a wide soft edge (several letters' width) that sweeps across; a pale pass starts once the headline has landed and the accent pass follows a third of a second or so behind it, each lasting about a second. Keep the phrase on one line (the mask runs per box, not per line). Under reduced motion, the phrase is simply in the accent.
- **Phone:** shorter phrase or a plain accent colour if it would wrap.
- **Motion level:** subtle; on animated, scrub the two passes with the section's progress.
- **When not to use it:** if there's no single payoff phrase; and only once a page.

### The artboard unit

- **Move:** compose one-screen pieces on a fixed artboard and scale everything by one unit tied to the tighter of width and height; let type borrow a little from width on very wide screens.
- **Why it works:** editorial alignments never drift between screens; ultra-wide screens get slightly larger type instead of gaps.
- **How to build it:** u = min(100vw ÷ artboard width, 100svh ÷ artboard height); a type unit that never goes below u and only a little above it (10–20%), blending in some width. Pixel floors on small text (at least 12px). On tablet widths, short windows or portrait, drop the absolute layout for a flowing grid with `clamp()` type (`README.md`, "Units decide everything").
- **Phone:** a separate portrait frame and a flow layout; never the desktop canvas shrunk.
- **Motion level:** any.
- **When not to use it:** long, content-led pages; the artboard is for one-screen compositions.

### Guidance and result in one frame

- **Move:** a large working mock of the product shows the input side and the finished output side by side: the instructions, prompt or settings on one side, the result they produce on the other.
- **Why it works:** input and payoff are read in one glance, so the visitor sees both how it feels to use and what they get.
- **How to build it:** a frame whose aspect steps from portrait to wide as the screen grows, split into a narrow input column (a fixed width of a few hundred pixels) and a wide result area. Input lines appear one after another (about 0.1s apart); the result runs its own short entrance after them. Let the frame bleed off one edge so the product reads as bigger than the screen.
- **Phone:** show only the result, with one line naming the input that made it.
- **Motion level:** subtle (plays once in view) or animated (scroll types the input and builds the result).
- **When not to use it:** products whose output can't be shown honestly in a mock.

### The finished thing lands last

- **Move:** for a client who builds things (sites, interiors, campaigns), a slow ring or wall of real past work turns in the background, and one finished piece rises in front of it, overlapping its lower part, as the final beat of the entrance.
- **Why it works:** the ring says range, the piece in front says "a real finished job", and landing it last makes it the payoff.
- **How to build it:** cards on a cylinder seen from its centre, so each faces the viewer and perspective does the slanting; hide the back half, dim cards toward the edges, turn at a slow constant rate with frame time capped so a hidden tab doesn't jump. The front piece rises from the bottom edge and crops there rather than shrinking.
- **Phone:** a flowing column: claim, action, then the front piece at legible size; the ring becomes a still row behind it or goes.
- **Motion level:** subtle (the ring still, the piece rising once) or animated.
- **When not to use it:** without real work to show; invented examples are fake proof.

### The menu as a miniature of itself

- **Move:** the menu icon is a small version of the menu it opens: a ring of dots that, on open, flies out to an orbit of destinations, each with a one-line reason to go there.
- **Why it works:** the icon promises the menu's shape, so the transition explains itself; the reasons give the menu a voice.
- **How to build it:** a circular wash grows from the icon (a clip-path circle, around a second, closing a little faster); the orbit radius follows the viewport and is recomputed on resize; hover or focus dims everything else so the chosen destination stands out. Escape, backdrop click and link close it; focus is kept inside while open. About six items at most.
- **Phone:** a plain stacked list.
- **Motion level:** animated; subtle uses a simple fade-in sheet.
- **When not to use it:** sites with many pages; task-driven users.

### Dark panel, light form

- **Move:** on a sign-in or sign-up page, the dark precision lives in a brand panel beside a plain light form.
- **Why it works:** the brand gets its stage, and the task gets the most readable surface. The safest method comes first as the one dark full-width button with a short tag saying why, then a divider, then the alternatives; nothing is hidden.
- **How to build it:** brand panel around 40% wide but always leaving the form its full comfortable width; inside it, slow light layers over a still image (two radial gradients in screen blend breathing on periods that don't divide into each other, several seconds each) instead of video, off on phones and under reduced motion.
- **Phone:** one column: image band with the logo and headline, then the form, then a second image band for quotes and marks.
- **Motion level:** none to subtle; a sign-in page is a task.
- **When not to use it:** brands with no dark side at all; then keep the panel in the brand's own colour.

## How it turns into slop

The stock version: a black page, a purple-to-blue gradient blob behind a centred headline with one gradient word, glass cards with glowing borders, a starfield, an all-caps monospace label over every section, a fake "live" clock in the header, a ticker of logos from companies the client never worked with, and fade-ups on scroll.

Checks:
- **Remove the colour: is anything left?** If the precision is only black plus a glow, there is no style here.
- **Glow audit.** Count coloured halos, outer glows and blurred coloured shadows. The light belongs inside objects or on one line.
- **Violet and cyan.** Purple gradients and cyan-on-black are generated defaults unless they are the brand.
- **Mono caps labels.** Small tracked monospace strips over headings as decoration. Monospace is for data.
- **Fake live signals.** A static clock, a pulsing "live" dot, a blinking cursor, a "last sync" line: each needs a real live source or goes.
- **Invented numbers.** Dashboards, readouts and charts filled with made-up figures are invented proof (`LESSONS.md` #6). Use placeholder bars without values, or real figures.
- **Grid lines with nothing on them.** Background grids and crosshairs only where a real canvas, map or measurement sits.
- **Contrast.** Grey at 50–60% white on near-black often fails; prove every pairing with `engine/tools/palette.mjs`, measured on the lightest frame behind it.
- **Glass on everything.** Blur only on a fixed element where something really passes behind.

## Phone

- **A designed portrait composition,** not the artboard shrunk: stack the claim, the action, then the product preview at legible size (a storefront mock at two products a row, not a miniature).
- **The menu folds into a sheet** with `aria-expanded`, inert hidden content, Escape and outside tap to close, focus moved to the first link; the primary action visible without opening it.
- **Shorter entrances:** distances at 0.66–0.75×, one shared delay for cards so later items don't wait.
- **Light layers and pointer effects off;** idle states must still explain.
- **Video:** smaller files, posters, paused when off screen; the frame cache capped and DPR capped at 2 (`TOUCH.md` §7).
- **Touch targets** enlarged with an invisible inset (about 6px) without changing the drawn size.
- **Check 360, 390, 430 and landscape;** short landscape gets a flow layout, never a clipped absolute one.
