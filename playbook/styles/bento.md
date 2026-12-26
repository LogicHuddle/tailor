# Bento

A bento is one picture made of several boxes. Tiles of different sizes and materials sit in one tight grid, and each tile holds exactly one thing: one fact, one feature, one question answered. The idea is **many small truths read in one glance**. It works when the client genuinely has several small, real things of similar weight, and when the differences between tiles (size, texture, a tiny working piece of interface) tell the visitor which is which before they read. It fails the moment tiles are filler: a bento with nothing to say is the most recognisable template on the web.

## Suits, and why

- **Freelancers, consultants and personal profiles:** a buyer's first-meeting questions (who, track record, proof, tools, contact) each get a tile, so the whole introduction fits one screen.
- **Software with several distinct capabilities:** each capability's tile can show its own mechanism or a fragment of its real interface.
- **Studios and small agencies:** services, a quote, a figure and availability side by side.
- **Apps and dashboards:** tiles are already the product's own shape, so the page speaks its language.
- **Shops with a small range** (a bakery's four breads, a bike shop's three services): one tile per item with its real photo.

## Avoid when

- **The client has one big idea.** A bento splits attention; a single statement or a single scene will do more.
- **The content is a sequence.** Steps belong in a sequence layout (`sections/08-how-it-works.md`); a grid hides the order.
- **Not every tile can be filled honestly.** An empty or invented tile (a fake figure, a placeholder logo) makes the whole grid feel hollow.
- **Formal firms** (a law practice, a bank's compliance arm), where playful tiles and personal details read as off-brand.
- **The previous sections already used cards.** A card layout at most twice a page, never in neighbouring sections.

## Ranges

- **Colour:** one page ground; tiles a step off it. Tiles can differ by *material* rather than colour (a moving image, a flat tint with grain, plain paper), or each idea can carry its own faint tint of the brand hue. Dark bentos use a subtle gradient in the tile and a border at a few percent of white; light ones use off-white tiles on a slightly darker ground.
- **Type:** one family; a small, consistent tile label (the same position, size and ornament on every tile) ties dissimilar tiles into one set. Figures in the display face. Mono only for real data.
- **Layout:**
  - three columns on desktop, two on tablets, one on phones;
  - one lead tile larger than the rest (spanning two columns or two rows);
  - bookends: the first and last tiles full width with media and copy side by side, mirrored, and lighter tiles paired between them;
  - stacked pairs in the side columns (an auto-height tile above a flexible one);
  - cells equal to items: never an empty cell.
- **Imagery:** real photos, short loops of real work, schematic line drawings of how a feature behaves, small fragments of the real interface at true size.
- **Depth:** shallow. A thin border and at most one soft shadow; one lit edge on a dark grid. Two boxes deep at most (a tile and its media panel), never a box in a box in a box.
- **Motion level:** none to animated. What moves: one quiet thing per tile (a progress bar ticking, a list drifting, a line drawing), a slow drift of light inside panels, tiles arriving in reading order. Never a perpetual loop in every tile at once.

## Keeping the client's brand in this style

- **Brand colour on one tile, or on the one action.** A bento in which every tile is a different brand colour loses the brand. Use the brand hue at low chroma for all tile grounds and the full colour once.
- **Brand fonts** carry the tile labels and figures unchanged; the bento is a layout, not a typeface.
- **Brand imagery** fills the media tiles. If the client's photographs are all one ratio, let the grid adapt to them, not the other way round.
- **A brand with strict layout rules** (a design system) can still use a bento: build it on their grid and spacing scale.

## Signature moves

### One question per tile

- **Move:** decide the questions first, then give each a tile: background and timeline, one client's quote, the one figure that matters, the tools used, how to reach us.
- **Why it works:** scanning beats reading; each tile is a self-contained proof, and the mix of tile kinds (list, quote, figure, logos, contact) keeps the grid alive.
- **How to build it:** list the visitor's questions (`STRUCTURE.md` §1), drop any without a real answer, and size tiles by importance. An intro line and one action sit above the grid. Each tile ends with its own small action in the tile's verb ("Read the case", "Book a call"), not one generic button. A contact tile gets a small round arrow in its corner so the whole tile reads as a link, and the whole tile is the target.
- **Phone:** one column, in the order a buyer asks.
- **Motion level:** any.
- **When not to use it:** when fewer than four questions have real answers.

### Alternating materials

- **Move:** alternate tile materials: some carry a moving image or loop, others are flat with fine grain.
- **Why it works:** "alive" and "paper" tiles give the grid a rhythm without new colours, so it stops looking like a template.
- **How to build it:** grain as a tiled noise texture blended softly over the flat tiles; media tiles cover-fit, full bleed. Keep moving tiles to two or three per screen.
- **Phone:** one moving tile per screen; others show a still frame.
- **Motion level:** subtle or animated; none uses stills for all.
- **When not to use it:** a light, paper-like direction where grain fights the ground.

### Draw the mechanism

- **Move:** in each capability tile, draw one schematic line illustration of *how* it behaves: a loop for a repeating workflow, a rising curve for learning, stacked rows for scheduling, a picker for choosing.
- **Why it works:** a diagram of the mechanism reads faster than a sentence, signals competence, and makes every tile different at a glance.
- **How to build it:** inline vector drawings with one stroke weight; strokes draw in once on entry. A slow drifting light inside each panel keeps it alive without moving content. Different diagram shapes per tile, never the same icon style with a new glyph.
- **Phone:** the drawings scale with their tiles (see "Tiles that scale as drawings").
- **Motion level:** subtle (draw once) or animated (draw with scroll).
- **When not to use it:** sensory products (food, fashion) where diagrams feel cold; features whose mechanisms aren't actually distinct.

### Bookend rows

- **Move:** make the first and last tiles full-width rows with media and copy side by side, mirrored (media left on the first, right on the last), with lighter tiles paired between them.
- **Why it works:** the mirroring creates a zig-zag reading path and closes the section; the half-width pair reads as secondary.
- **How to build it:** wide rows only when the container is wide enough for media and copy to sit side by side at a comfortable size; below that every tile stacks with media above copy.
- **Phone:** media above copy for all tiles.
- **Motion level:** any.
- **When not to use it:** features of truly equal weight, or a count that breaks the bookend.

### Tiles that scale as drawings

- **Move:** size everything inside a detailed tile in reference units multiplied by a container unit, so the tile scales as one drawing.
- **Why it works:** schematics, labels and small interfaces keep their exact proportions at any tile width; nothing reflows into a broken diagram.
- **How to build it:** each tile is a size container; one custom property equals the tile's width divided by its reference width; every inner measure multiplies it (`README.md`, "Units decide everything"). Text-heavy tiles reflow instead.
- **Phone:** the tile scales down whole; set a floor so labels never fall under 11–12px.
- **Motion level:** any.
- **When not to use it:** tiles that are mostly paragraphs.

### A small working thing in each tile

- **Move:** each tile holds one tiny piece of real interface doing its job quietly: a progress bar ticking, a timeline drifting upward in a fade, a step control advancing, a voice-note waveform playing.
- **Why it works:** working fragments prove craft and product better than any claim; personal details (what they're reading, where they live) build rapport for a person's profile.
- **How to build it:** one clock drives every tile, so pausing or recording captures all of them (`motion/ambient-and-loops.md`, "One clock"). One subject per tile; changes every 1–2s at most; the finished state held for the last part of each cycle. Anything that moves for more than five seconds has a pause control. Audio never plays by itself.
- **Phone:** only the tile on screen runs.
- **Motion level:** subtle or animated. Reduced motion: each tile at its finished state.
- **When not to use it:** when the fragments would be fake (a dashboard of the product that looks nothing like the real one).

### The mosaic that fits the screen

- **Move:** compose the bento on a fixed stage and scale it to fit the viewport, so the intro and the whole grid are visible at once on desktop.
- **Why it works:** the visitor sees the full picture, as designed, with even margins at any desktop size.
- **How to build it:** a stage designed at a reference size; the unit is the smaller of width ratio and height ratio (with a floor so text stays readable on small laptops). Below tablet width, or on short screens, it becomes a normal scrolling column.
- **Phone:** the scrolling column.
- **Motion level:** any.
- **When not to use it:** long tile copy; small laptops where the floor would be hit.

### A live object as the lead tile

- **Move:** the lead tile holds the product itself as a live object (a 3D model the visitor can turn, a real map, a configurator) while the smaller tiles hold facts about it.
- **Why it works:** the grid becomes a product sheet with the product in the middle of it.
- **How to build it:** the object follows `motion/3d-and-webgl.md` (still first, then loop, then live); the rest of the grid works without it.
- **Phone:** the object's still or loop; turning on tap.
- **Motion level:** animated; subtle uses a loop; none the still.
- **When not to use it:** when the object is decoration.

### Scroll moment: the grid assembles in question order

- **Move:** on an animated website, tiles light in the order a visitor asks their questions, as the section scrolls, rather than all fading up together.
- **Why it works:** the motion says "here is the order to read this in", which a grid otherwise loses.
- **How to build it:** each tile owns a window of the section's progress (`MOTION.md` recipe B), with uneven gaps (lead tile first and longest). Tiles move only a few pixels and gain contrast; the tile's content is already inside (`MOTION.md`, choreography 1). Reversible and finished before the grid is fully on screen.
- **Phone:** each tile lights as it crosses the lower third.
- **Motion level:** animated. Reduced motion: all lit.
- **When not to use it:** when the tiles truly have no order; then let the working fragments carry the motion.

## How it turns into slop

The stock version: six equal white cards with an icon in a rounded square, a two-word title and a line of grey text, one empty cell, a gradient border on the "featured" one, glass everywhere, and every card fading up on scroll with a loop running in each.

Checks:
- **Does every tile answer one real question** with a fact from `facts.json`?
- **Can you tell the tiles apart with the words covered?** At least two or three should differ in material or media.
- **No empty cells,** no box inside a box inside a box.
- **At most two or three things moving per screen,** and a pause control for anything that runs over five seconds.
- **Is this the only card layout in the neighbourhood?** Not next to another card grid.

## Phone

- One column, in question order; lead tile first.
- Moving tiles show their still frame until they are on screen; only one runs at a time.
- Tiles that are links are links all over, at least 44px tall, with the arrow visible (no hover reveals).
- Scaled drawing tiles have a floor for their smallest text.
- Check at 360, 390 and 430 wide and in landscape, where two columns may return.
