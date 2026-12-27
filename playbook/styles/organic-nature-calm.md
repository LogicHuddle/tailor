# Organic and nature calm

The outdoors does the calming. A real place (a field, a ridge, a shoreline, a sunlit wall) carries the page, and the interface keeps still and quiet in front of it. The idea is **the place breathes, the page doesn't**: the scenery may move slowly, as itself, but all of that movement is filmed or rendered footage. Code animates the interface and adds nothing to the landscape. Calm comes from space left empty on purpose, soft daylight, ink that is a deep green-grey rather than black, and data that reads like a field note.

## Suits, and why

- **Outdoor gear, hiking and trail apps:** the place is the reason to buy; the widgets show what the product does there.
- **Wellness, mental health and sleep products:** daylight and nature lower the pulse before any words are read.
- **Conservation, environmental nonprofits, land trusts:** the place they protect is the proof of what's at stake.
- **Landscape architects, gardeners, nurseries, farms, orchards:** their work is the landscape.
- **Eco lodges, retreats, outdoor schools, river and lake operators:** a visit begins with the view.
- **Everyday objects held in the hand** (a cup, a tool, a small device, a jar of honey): a hand in sunlight against a plain wall gives scale and closeness.
- **Calm audio and nature recordings:** the place is literally what you hear.

## Avoid when

- **The client has no real place or photographs of it.** Stock forests and yoga silhouettes are the slop version.
- **The subject is urgent, technical or dense.** Calm slows people down; a trading tool or a plumbing emergency line needs speed.
- **The client's world is indoors and urban.** Forcing leaves onto a law firm is a costume.
- **"Sage and cream" is the default for every wellness brand** in the client's category. Then it is the rut (`DIRECTIONS.md` §1); find what in this client's place is different.

## Ranges

- **Colour:**
  - *Ground:* the colour of the photograph's own wall, sky or soil, sampled so page and photo meet without a seam; or a deep forest or river dark for a quiet night version.
  - *Ink:* dark green-grey, peat brown or slate (OKLCH lightness 0.2–0.3, low chroma), not black.
  - *Accent:* one natural colour from the place (moss, lichen yellow, berry, kingfisher blue), reserved for status, units and the primary action.
  - *Muted labels:* the ink tinted warm at partial alpha, not neutral grey.
- **Type:** a soft serif for headlines (warmth, slowness), a clear humanist or geometric sans for body, and optionally a third rounded face for numbers and labels so data reads as its own layer. Lowercase headlines suit an independent, quiet voice. Faces in this range: Newsreader, Fraunces at low contrast, Figtree, Nunito Sans, or the brand's own faces.
- **Layout:**
  - photograph full-bleed with a planned empty centre or side for the words;
  - widgets hugging the edges of a big landscape, middle left open;
  - a product rising out of the landscape, a foreground strip of grass or rock in front of it;
  - a hand rising from the bottom edge holding the product;
  - two columns on desktop (words, framed photo card), the photo becoming the background on phones.
- **Imagery:** real places in daylight or soft dusk; textures from the place (bark, stone, water); people at rest, faces never cropped. Plan the picture with the text: commission or choose images whose detail sits at the edges.
- **Depth:** layering (foreground strip over product over landscape), daylight shadows already in the photograph, no added drop shadows on cards or photos. Recessed panels in a slightly darker tone instead of shadows.
- **Motion level:** none or subtle by default; animated as a slow, scroll-linked journey through a place. What moves: a slow aligned loop of the scenery itself, charts drawing, numbers counting to real figures, interface settling in reading order. Never: scenery drawn in code, bouncy UI, fast cuts.

## Keeping the client's brand in this style

- **Brand colour as the one accent,** placed on status words, units and the action. If it clashes with the landscape's palette, choose photographs whose light warms or cools toward it rather than changing the brand.
- **A brand with a strong, saturated colour** can carry a whole section as a flat field with light serif headings on it; the landscape returns in the next section.
- **Brand fonts stay.** If the brand face is a hard geometric sans, set it lighter and looser and let the photographs bring the softness.
- **The brand's ground colour** can be matched by choosing images whose sky or wall is close to it, so page and photo join.

## Signature moves

### The still that comes alive

**Move:** The photograph is the first frame. A slow loop of the same scene (grass in wind, drifting mist, a gentle forward glide) sits on top in perfect register, invisible until it can show a picture, then fades up.

**Why it works:** The still paints instantly and the loop takes over with no jump, so the page never shows a blank or a mismatched frame. The place breathes on its own, which is the whole mood.

**How to build it:**
- Image and video share the identical box, cover fit, focal position and masks. If the clip was rendered with extra margin, scale it up by that margin and shift it back by half of it so it registers exactly.
- Keep the video transparent until it reports a decoded frame, then fade it up in under a second.
- Hide the loop point: dissolve the clip's tail into its opening in the edit, or play forward then backward for motion without direction (mist, water), never for motion with a direction (walking, driving).
- Scale the container up a few percent if edges might show.
- Let the entrance wait for the still, the fonts and the first video frame (with a time-out so it never hangs), then remove its own animations once done, so no leftover transform or fill sits on the final styles (this also keeps backdrop blur working on glass children).
- All movement in the landscape comes from the video. Don't script or draw extra moving things into it; code moves the interface only.

**Phone:** A smaller, shorter video file, or the still alone on slow connections. Shift the focal point upward on tall screens so the subject stays in view.

**Motion level:** Subtle. Reduced motion: the still only.

**When not to use it:** Busy or shaky footage that fights the text and widgets over it.

### The planned empty centre

**Move:** The image's detail sits at the edges (trees left and right, a ridge at the bottom) and the middle is soft and empty, where the words go. No overlay.

**Why it works:** Art direction makes room for text, so there is no scrim and no dirty shading over the place.

**How to build it:** Choose or commission photographs with a calm zone; check the calm zone survives each crop. Where it can't be planned, use a shade tinted to the scene's temperature (a cool tint over snow, a warm one at sunset), strongest behind the text and gone by about half the width.

**Phone:** Re-crop for the phone, don't shrink: a separate focal point that keeps a calm zone above or below the subject for the words.

**Motion level:** All.

**When not to use it:** When you can't control the imagery.

### A dashboard floating on the destination

**Move:** Small working widgets (a map, an elevation line, the weather, key facts, a photo) lie over one big photograph of the place, hugging the edges.

**Why it works:** The photograph sells the reason to go; the widgets sell the help. Both are seen at once.

**How to build it:** Place widgets on a fixed artboard covering the viewport; edges only, centre open. Make cards near-opaque (around nine-tenths) with a light blur, recessed inner panels in a slightly darker tone, and no shadows: legible over a busy photo without looking muddy. Labels in small mono caps with one consistent bullet mark.

**Phone:** The photograph fills a bit over half the screen with the title over it; cards stack full width below in a sensible order (most useful first).

**Motion level:** Subtle: the interface arrives in reading order and its charts draw; the place stays a slow loop.

**When not to use it:** Without real data. Empty or invented widgets look fake fast.

### Done and still to come

**Move:** A route, a programme or a season drawn as one line: the part already done is thick and solid, the rest thin and dotted with waypoint dots.

**Why it works:** Solid versus dotted reads as "done versus ahead" with no legend.

**How to build it:** One path; the done part drawn with a stroke dash offset from 1 to 0 on entry (path length normalised to 1); the rest drawn dotted from the start. Small axis labels. A gauge version: a thick half-circle with a thin arc showing where today sits in a range, the number counting up as it draws.

**Phone:** Full width; labels under the line rather than beside it.

**Motion level:** Subtle; animated as a scroll-linked moment where the solid part advances with scroll.

**When not to use it:** When progress isn't meaningful to the reader; for values with no natural range (no gauge).

### Readings, not features

**Move:** Instead of a feature list, two or three small cards beside the product each show a real-looking reading (a label, a light large numeral, a unit or status) or a person at rest with one piece of data over their photo.

**Why it works:** Sample output shows what the visitor will get; they imagine their own numbers.

**How to build it:** Cards rise in turn after the headline; light-weight numerals against a heavier headline; the accent colour only on status and units. Each reading is labelled as an example. Face-safe crops on portrait photos.

**Phone:** Cards in one row of three if they fit at 360 wide, otherwise a horizontal scroll row with the next card peeking.

**Motion level:** Subtle; bars grow and lines draw after the cards arrive.

**When not to use it:** When the readings could be mistaken for medical or financial claims and can't be clearly labelled.

### The product rising out of the land

**Move:** The product (an app screen, a device, a bottle) rises from below and is partly hidden by a foreground strip of the landscape (grass, a stone wall, a wave) in front of it.

**Why it works:** Layering puts the product in the place; the dark product against light land becomes the heaviest object on screen.

**How to build it:** Three layers: landscape, product, foreground cut-out (non-interactive, full width). The product rises a short distance (a few dozen pixels) from a few percent smaller over about a second, after the copy. Bleed it off the bottom with a negative margin that grows with screen size. A strong soft upward shadow.

**Phone:** Same layering at a smaller scale; the product may crop more.

**Motion level:** Subtle; animated with a scroll-linked moment where the product rises further as the hero leaves.

**When not to use it:** When the landscape has nothing to do with the subject.

### A word that is a window

**Move:** One word of the headline sits in a rounded box filled with a crop of the hero photograph, in white.

**Why it works:** The key word becomes a tiny window onto the place: a highlight that is also an illustration.

**How to build it:** Inline block with the photo as a cover background, positioned on the photo's cleanest, most on-brand region; a generous radius, a little smaller on phones; box decoration cloned so a wrap keeps rounded ends. Check white-text contrast on that crop.

**Phone:** Same.

**Motion level:** All; animated: the crop slowly pans with scroll.

**When not to use it:** When the photo has no clean, contrasty area.

### Field annotations

**Move:** Labelled pins on a photograph of the real place: a white ring, a short line drawn outward at an angle, then a pill label naming what's there.

**Why it works:** It reads like a naturalist's notes and teaches the visitor what to look at.

**How to build it:** Clip the line so it starts at the ring's outer edge. Entrance: ring pops (from about three-quarters size), line draws (scale from 0 along its angle), label lands. Pins move and shrink at smaller widths.

**Phone:** Pins hidden or replaced by a numbered list under the photo.

**Motion level:** Subtle.

**When not to use it:** When the photograph isn't the real place, or the labels aren't true.

### A menu that opens slowly and closes fast

**Move:** The menu opens with a slow, staggered reveal and closes all at once, quickly.

**Why it works:** Opening is worth savouring; closing is a dismissal and should get out of the way.

**How to build it:** Open over well over half a second on an ease-out; close in roughly two-thirds of that on an ease-in. Links stagger a short step apart after a brief delay on open, and leave together, quickly, on close. Keep it visible until the exit finishes, then hide and make links untabbable. Escape, the scrim and any link close it; focus returns to the toggle.

**Phone:** Full-height sheet, `100dvh`.

**Motion level:** All.

**When not to use it:** n/a.

## How it turns into slop

The stock version: a sage-green and cream page, a stock photo of a woman meditating on a rock, a serif headline with one italic word, leaf icons, "Find your balance". It is the same for every spa, therapist and supplement brand.

Checks:
- **Is the place theirs?** Real photographs of the client's land, trail, garden or room, or clearly labelled stand-ins listed for replacement.
- **Has code added anything that moves to the scenery?** Scripted leaves and particles are out; the footage moves the place and code moves the interface.
- **Does the ink read as black?** Tint it toward the landscape.
- **Is the palette the category default?** If every competitor is sage and cream, move to this place's own colours (the river's grey, the soil's red).
- **Are the readings labelled** as examples where they aren't the visitor's own?
- **Are there drop shadows?** Remove them; daylight in the photo is the only shadow.

## Phone

- Re-crop each photograph with its own phone focal point; the calm zone moves above or below the subject.
- For a one-screen hero, size everything from one unit that respects both width and height (the smaller of the two ratios, with a floor), so it truly fits one screen on short laptops and landscape phones.
- Where words and a photo card or widgets could collide, measure the overlap at run time and switch the layout when it happens, instead of guessing a breakpoint.
- The two-column hero becomes a full-bleed photo with a soft top-and-bottom shade and white text; in short landscape, size the headline by height (vh) and drop the minimum height so nothing forces a scroll.
- Cards stack full width under the photograph, most useful first.
- Video loops are smaller files or replaced by stills on slow networks; `playsinline muted` with a poster.
- Check at 360, 390 and 430 wide and in landscape: faces never cropped, text over the calm zone, pins or labels not covering the subject.
- Reduced motion: stills only, charts fully drawn, numbers at their final value.
