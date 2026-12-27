# Warm minimal paper

The page as a sheet of good material in daylight. A warm, quiet ground taken from something the client actually handles (raw linen, unbleached card, plaster, oak, wool), one deep ink, and photographs of real things doing all the colouring. Nothing is drawn to look expensive: no glows, no glass, no heavy shadows. When there is depth, it is the depth of an object on a table, with a shadow tinted by the surface it falls on. The idea is **calm made by restraint and by the client's own materials**: a page that feels made by hand because its few decisions are exact.

A warning before anything else: cream ground, a high-contrast serif and a terracotta accent is the look generated pages fall into whatever the subject (`DIRECTIONS.md` §1), and warm, crafted and bookish subjects pull hardest toward it. This style is not that look. Its ground comes from the client's material, not from "warm"; its accent comes from their product; and it is often a sans-serif page.

## Suits, and why

- **Makers and small workshops** (a bookbinder, a joiner, a wool mill, a knife maker): the material is the brand, and a quiet page lets photographs of it carry the colour.
- **Small shops with a short range** (a tea merchant, a stationer, a florist): few products, each worth looking at closely.
- **Practices built on care and attention** (a physiotherapist, a midwife, a counsellor, an architect): calm, legible pages read as considered and accountable.
- **Calm software and tools** (a note-taking app, a desk utility, a scheduling tool for small teams): warmth sets it apart from the dark technical default of its category.
- **Personal pitches and letters** (a studio writing to one prospective client, a freelancer's introduction): paper is the natural ground for a letter.
- **Financial or legal products that want a human tone:** a warm ground and plain type lower the temperature without looking playful.

## Avoid when

- **The client's world has no warm material,** and warmth would be a costume (a cyber-security firm, a logistics control room).
- **Every competitor already looks like this.** Check the category; if it is cream and serif from end to end, this style is the rut.
- **The subject is urgent or dense:** an emergency plumber, a trading tool, a data product with many figures.
- **The brand is loud and saturated** and the client wants it felt everywhere. The style can host a strong brand (below), but if the brand must fill the screen, choose a style built on colour fields.
- **There are no good photographs.** This style has nowhere to hide weak imagery.

## Ranges

- **Colour:**
  - *Ground:* sampled from a material in the client's world, then pushed toward neutral (OKLCH lightness 0.93–0.97, chroma under about 0.02). Linen, bone, plaster, birch, oatmeal, unbleached card, pale stone. Light grey is valid too. Match the page, `html` and `body` and any media backgrounds to it exactly, so nothing shows a seam.
  - *Ink:* one deep ink, warm or cool as the material suggests, never pure black; body text at comfortably above 4.5:1 (closer to 6:1 reads calm and is easy).
  - *Secondary text:* the same ink at lower lightness steps (not opacity over a photo), still passing 4.5:1.
  - *Accent:* from the product or the client's brand, used once or twice per screen: the action, a link, the selection colour.
  - *Shadows:* tinted with the ground's hue (a brown or grey-green at a few percent alpha), never neutral black.
- **Type:** one sans family is often enough: medium weight at most, tight negative tracking on headings, generous body. A serif only when the client's world is editorial or printed, and then often only for the wordmark. Emphasis by tone, not by a second face: grey the less important phrase. Faces in this range: Hanken Grotesk, Public Sans, Familjen Grotesk, Source Serif 4, Literata, or the brand's own (`TYPE.md`).
- **Layout:**
  - a narrow centred column with wide margins, like a letter;
  - a quiet text column beside one oversized media card;
  - full-bleed media panels edge to edge, labelled with a single word;
  - an intro on the left and a big featured card on the right;
  - an endless shelf of objects on an invisible floor.
- **Imagery:** real objects and places in soft daylight; studio shots on plain walls; hands at work; materials close up. One grade across the page. Photographs are the only shapes: no frames, borders or decorative rounded cards around them unless the client's world has frames.
- **Depth:** an object's soft contact shadow; a card's shadow tinted by the ground with a 1px inner light hairline to keep its edge crisp on a light ground; recessed panels a step darker instead of raised ones. No glass, no glow, no gradients for show.
- **Motion level:** none or subtle by default. What moves: photographs coming alive as slow loops of the same frame, text lines rising from masks, a nav turning to paper after the first scroll, products sliding on a shelf. Animated as a physical story: an object carried by scroll into its place in a real scene. Never: bounces, flashing, scenery drawn in code.

## Keeping the client's brand in this style

- **A warm brand palette** fits directly: the brand's light neutral is the ground, its dark is the ink, its accent marks the action. Make it distinctive through usage, not by swapping colours (`COLOR.md` step 0).
- **A cool or saturated brand colour** becomes the accent and the one brand band, on a ground pushed toward the brand hue at very low chroma. The "warm" then comes from the photographs and the tinted shadows, not from cream.
- **A brand serif** can carry headings; set it at one weight, tightly. **A brand sans** carries everything; emphasis by tone keeps one texture.
- **A brand with a dark identity** can still use this style on its reading pages, with the brand's dark in one closing band.

## Signature moves

### The quiet hero

- **Move:** a first screen with only a precise headline, top-left over a calm picture, and nothing else in the hero body: no subtitle, no button. The nav carries the one action.
- **Why it works:** restraint reads as confidence; removing the extras makes the one sentence carry the message, and the action is still one glance away.
- **How to build it:** headline in a light weight, left-aligned at every size, padded from the top; the picture anchored to its important edge (a horizon to the bottom) so it holds at any ratio. At most a small announcement link above the headline if there is real news.
- **Phone:** the same; check the nav's action is visible without opening the menu.
- **Motion level:** none or subtle.
- **When not to use it:** visitors who need an obvious next step on the first screen; a headline that isn't exact enough to stand alone.

### Emphasis by tone

- **Move:** inside a headline, grey the connective words or the secondary phrase instead of italicising one word or switching typeface.
- **Why it works:** the sentence stays one texture, and a long headline can be skim-read through its strong words alone.
- **How to build it:** the quiet words in the secondary ink (about 45–65% of the way from ground to ink, measured for contrast at display size, 3:1 or more). Same weight and face. The grey run can be its own sentence ("Repairs for old books. Collected from your door."). Use it once per page as the emphasis device (`TYPE.md`).
- **Phone:** the same; check the grey part doesn't land alone on one line.
- **Motion level:** any. On animated, the grey phrase can settle a beat after the main one.
- **When not to use it:** headlines with nothing secondary to quieten.

### Photographs are the only shapes

- **Move:** no borders, card frames, shadows or rounded corners on photographs; the edge of each picture is the edge of the layout.
- **Why it works:** with nothing decorating them, the photographs read as the work itself, and the page feels like a printed catalogue rather than an interface.
- **How to build it:** square corners (or the client's own radius, applied to everything), images aligned to the grid, consistent ratios per row, one grade. Captions small, beside or below, never over.
- **Phone:** images full width of the content column; ratios kept.
- **Motion level:** any.
- **When not to use it:** when the photographs are weak or inconsistent. Fix the photographs first.

### Shadows that belong to the surface

- **Move:** tint every shadow with the ground's hue, in two layers (a tight contact shadow and a wide soft one), and give cards on a light ground a 1px inner light hairline.
- **Why it works:** a grey or black shadow on warm paper looks dirty; a tinted one looks like daylight on the same surface. The hairline keeps a painted or photographed card crisp against a pale page.
- **How to build it:** the shadow colour is the ground's hue at low lightness, at a few percent alpha for the wide layer and about a tenth for the contact layer. The hairline is an inset 1px line in a lighter tone of the card.
- **Phone:** reduce the wide layer by about a third.
- **Motion level:** any. On hover (fine pointer), a card lifts 2–3px and its wide shadow deepens slightly.
- **When not to use it:** flat directions with no depth at all.

### The nav that turns to paper

- **Move:** the nav sits transparent over the first screen; after a few pixels of scroll it gains a solid paper ground, a soft shadow and a faint blur.
- **Why it works:** the first screen stays whole, and the nav becomes a sheet laid over the content the moment it needs to be legible.
- **How to build it:** after a short scroll (a few dozen pixels), transition the ground to a nearly opaque paper colour, plus a light blur and the tinted shadow, over a short UI duration. Links in the ink; the one action on the right.
- **Phone:** the same; the menu opens as a full paper sheet.
- **Motion level:** subtle and animated; none can keep it solid from the start.
- **When not to use it:** heroes whose top edge is busy; then make the nav solid from the start.

### Video as a horizon

- **Move:** on a light page, push the video down below the headline and fade it into the paper at its top and bottom, so the headline sits on clean ground and the motion lives below as a horizon.
- **Why it works:** text contrast never depends on the footage, and the moving picture seems to grow out of the page.
- **How to build it:** the video starts a fair way below the top of the hero; a gradient from the paper colour to transparent and back to the paper colour lies over it. Or mask the video's top edge so it fades into the paper from transparent to solid over its first fifth or so.
- **Phone:** the band shortens; the fade at the top gets longer.
- **Motion level:** subtle (a loop of the same frame over a still, `motion/ambient-and-loops.md`); none uses the still.
- **When not to use it:** footage with nothing light at its top edge.

### Words on the light part of the picture

- **Move:** place dark text directly on the lightest, quietest area of a photograph or loop, with no scrim.
- **Why it works:** the image stays pure, and text and picture read as one composition.
- **How to build it:** choose or commission images with a reliably light, empty area where the text goes; measure contrast against the lightest and darkest frames of a loop under the text (`COLOR.md` step 6). Re-check at every crop: the phone crop moves the light area.
- **Phone:** if the phone crop loses the quiet area, the text moves below the image.
- **Motion level:** any.
- **When not to use it:** footage without a guaranteed quiet area. Then use the horizon move.

### The letter

- **Move:** write the page as a letter to one named reader: a greeting heading, a paragraph about their world, a short note on who the writer is, one pull-quote of the belief, selected work, a signature and two buttons.
- **Why it works:** being addressed directly is rare and disarming; the letter sets a calm, low-pressure tone.
- **How to build it:** one narrow centred column (around 40–45% of a wide screen, clamped), body at reading size, generous spacing, no navigation except the logo. The signature is a script image revealed left to right by a clip wipe over a second or so, hidden from assistive tech, with the typed name below it.
- **Phone:** wide gutters; the pull-quote loses any forced line break.
- **Motion level:** subtle; the column's lines rise from masks once.
- **When not to use it:** general marketing pages. A letter to "you" with no name is just a long intro.

### One loud thing in a quiet page

- **Move:** keep everything quiet except one tactile object built from the client's world: a draggable globe of their materials, a shelf of their products, a stack of their pages.
- **Why it works:** restraint everywhere else makes the one object unmistakable; it shows taste and research better than any claim.
- **How to build it:** one object per page; it moves only when touched (or with scroll), then coasts to a stop. Everything else stays still. See `motion/3d-and-webgl.md` for live objects.
- **Phone:** the object near full width; dragging with `touch-action: pan-y`.
- **Motion level:** animated for the object; the rest subtle.
- **When not to use it:** when the imagery can't be made coherent in one palette.

### Panels labelled like shelf spines

- **Move:** split the screen into a few tall, edge-to-edge media panels, one per category, each labelled with a single lowercase word set vertically, reading bottom to top.
- **Why it works:** each panel is picture and label at once; the vertical word reads like a spine on a shelf, so three panels feel like three aisles, not three cards.
- **How to build it:** no gutters; panels tall (stepping up with screen height). The label in vertical writing mode turned 180°, large. The button pinned to the panel's foot names the category in the client's words. On hover (fine pointer): the media scales slightly and slowly, a light overlay deepens a little, the label lifts a few pixels; all transforms.
- **Phone:** one panel per row, shorter, the label horizontal.
- **Motion level:** any.
- **When not to use it:** more than about four categories; categories without a strong picture.

### Delivered into its place (animated)

- **Move:** an object from the first scene travels, driven by scroll, into a reserved empty spot in a photograph of its real setting in the next section; the benefit line appears only when it lands.
- **Why it works:** the empty spot creates a small tension that the landing resolves, and the visitor's scroll "delivers" the object. It turns a page break into cause and effect.
- **How to build it:** progress from the hero's scroll, smoothed; nothing moves for the first couple of percent; the fall uses an accelerating curve and a small tilt that peaks mid-fall and levels for the landing. Map the landing spot from image coordinates through the cover-fit maths so it holds at every aspect ratio, and align the object's base (not its centre) to the spot. Draw the object once inside each panel it crosses, so it passes behind the page between panels. The idle before scrolling fades out within the first few percent (`motion/ambient-and-loops.md`, technique 3).
- **Phone:** the same, measured from live layout; the object passes behind the cards between panels.
- **Motion level:** animated. Reduced motion: the object already in place, the line shown.
- **When not to use it:** subjects without a physical object; long pages where the story delays key facts.

### Ink-on-paper ending

- **Move:** the footer's text and its artwork share one ink colour, so the end of the page reads like a printed illustration; on portrait screens the artwork stops being a background and becomes a block below the links.
- **Why it works:** one ink ties the type to the picture; moving the art into the flow keeps both whole on a phone instead of zooming a wide scene behind the links.
- **How to build it:** a slow, static-camera loop (or a still) anchored to the bottom; on narrow screens it becomes a full-width block after the content, at its own ratio, with a short paper-to-transparent fade on its top edge only. No scrim over the art on desktop; contrast measured.
- **Phone:** the art as a block at the bottom; links with about 40px of tap padding.
- **Motion level:** subtle. Reduced motion: the still as background.
- **When not to use it:** busy, high-contrast artwork where text on top fails.

## How it turns into slop

The stock version: a cream page (#F4F1EA or near it) with a big italic serif headline with one word in terracotta, grain over everything, small tracked capitals above every section, rounded beige cards with identical soft grey shadows, stock linen and dried-flower photographs, "Handcrafted with love" and "Thoughtfully made" in the copy, and every block fading up.

Checks:
- **Where did the ground colour come from?** Name the material in the client's world. If the answer is "warm", it is the rut.
- **Could the client's competitor use this page** by swapping the logo? If yes, the imagery isn't theirs.
- **How many emphasis devices?** One.
- **Are shadows tinted,** and are there any on photographs? (There shouldn't be.)
- **Virtue words** ("thoughtful", "intentional", "honest") are banned (`COPY.md`); does every warm word have a fact behind it?
- **Contrast** of grey text and text on images, measured at every crop.

## Phone

- The column becomes the full width minus generous gutters (20–24px); body text stays at 16px or more.
- Media panels and horizon videos get their own phone crops; text never relies on a light area that the phone crop removes.
- Wide scenes become blocks in the flow on portrait screens, not cover backgrounds.
- Hover lifts and spine-label reveals have tap equivalents or are shown by default (`TOUCH.md` §2).
- The nav's paper ground appears after a short scroll; the menu is a full paper sheet with Escape and focus handling (`STRUCTURE.md` §4).
- Check at 360, 390, 430 and in landscape that the seam between page and media never shows.
