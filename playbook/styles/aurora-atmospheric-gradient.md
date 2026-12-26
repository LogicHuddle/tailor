# Aurora and atmospheric gradient

Light as the subject. The page is a dark or deep field, and **one source of light** gives it shape: a horizon glowing from the bottom edge, dawn coming up behind a headline, a ring of light too large for the screen, the coloured halo of one card. The idea is not "gradient background". It is that **light arrives somewhere**, and the content sits where the light falls.

This is one of the most common defaults: a glow, aurora or radial wash turns up everywhere on animated websites, and purple-to-blue on dark is the first thing models reach for (`README.md`, `COLOR.md`). So the style only works when the light has a reason in the client's world: the hour they work in, the thing they make that glows, the moment they sell.

## Suits, and why

- **Things that happen at night or at dawn:** observatories, night tours, festivals, sleep products, a bakery that starts at four in the morning. The light is the hour.
- **Products made of light or energy:** lighting designers, solar and power, screens, lasers, stage lighting. The glow is the product.
- **Launches and events:** a single moment of arrival; a light rising reads as "something is starting".
- **Music, audio and film:** dark rooms lit by one source are where the work is experienced.
- **Retreats and wellness built around a sky:** night-to-dawn colours carry rest and renewal.
- **Abstract services that need one memorable image** without photographs, when a light can stand for what they do (a horizon for a long-term plan, a beam for a focused service).

## Avoid when

- **The light means nothing to the client.** "Tech, so purple glow" is the rut.
- **The page needs proof and detail more than mood.** Atmosphere with no proof is all promise.
- **People and warmth must carry the page:** family services, care, local trades.
- **The ground must be light for long reading.** Glows on white wash out; this is a dark-ground style.
- **Violet-blue on near-black,** unless that is the brand's own colour. It is the model default, and the playbook treats it as spent.

## Ranges

- **Colour:**
  - *Ground:* near-black tinted toward the light's hue (never `#000`), deep night blue, deep green, or the brand's darkest shade.
  - *Light:* one hue family from the brand or the world (dawn amber, sodium orange, ice cyan, ember red, chlorophyll green), with a whiter core where it is brightest. Two families only when the subject has two light sources.
  - *Glow strength:* the accent at low alpha (0.3–0.45) with a large blur (`COLOR.md`). Never a new colour just for the glow.
  - *Grain:* a fine noise at 10–20% over gradients to stop banding on dark grounds.
- **Type:**
  - large, light or regular sans set tight (−0.03em), white or near-white;
  - a serif for a dreamy, slow version (dawn, rest);
  - a headline may pick up the light: a gradient fill from near-white to the light's hue, angled from the light's direction. Only when there is a visible light source in the scene; gradient text on its own is a tell.
  - Faces in this range: Sora, Outfit, Fraunces for the slow version, or the brand's own face.
- **Layout:** the top half silent for the message and the light rising from below; or a huge object cropped by the frame so only an arc shows; or the light behind the headline from one side. Cards on dark with each its own halo for a set of distinct items.
- **Imagery:** mostly drawn light (CSS gradients, canvas, a short looping plate of real light), rarely photographs. If photography, night or dawn skies, long exposures, lit objects in dark rooms.
- **Depth:** from light alone: a bright core, a falloff, a floor gradient so light doesn't stop abruptly, things silhouetted against it.
- **Motion level:** subtle or animated. What moves: the light breathes or drifts very slowly, a drawn object turns, the light's colour shifts through a page's mood, a ripple answers the pointer. Text and controls stay still.

## Keeping the client's brand in this style

- **The light is the brand colour.** Build its ramp in OKLCH: the brand hue at the falloff, the same hue lighter and less saturated toward a near-white core. The light now speaks the brand.
- **A brand with a dark colour** makes that colour the ground, and a lighter step of it the light.
- **A brand with several colours** can give each its own light: one per product, one per card, one per section. The shape stays the same and the colour changes.
- **Brand fonts stay.** Set them lighter and larger on dark grounds.
- **Re-tint, don't redraw:** to make one set of glossy or 3D assets match each brand colour, desaturate a master set and colour it with a colour-blend layer masked to its own shape; shading survives and hue follows the brand.

## Signature moves

### The horizon light

**Move:** Leave the top half of the screen dark and calm for the message; let a single source of light rise from the bottom edge like a horizon.

**Why it works:** Drama anchored at the bottom frames the text without competing. The eye reads the headline first, then falls to the light. A sunrise is understood by everyone as "beginning".

**How to build it:** A still plate of the light, plus an optional short muted loop of the same art at identical size. Make the loop seamless in the edit by dissolving its tail into its opening, so the light neither jumps at the seam nor runs backwards. Keep the video transparent until it has a frame to show, then fade it up in under a second. A gradient floor beneath the light so it doesn't end abruptly on tall screens. Scale the composition with a stage unit using `min()` so nothing crops, light pinned to the bottom, nav to the top.

**Phone:** The light scales up from the bottom; type switches to fluid `clamp()` sizes; the message stays in the calm top half.

**Motion level:** Subtle (a slow loop) or none (the still).

**When not to use it:** Brands that need warmth or faces; it is all mood and no proof, so the next section must prove something.

### An object bigger than the screen

**Move:** A huge drawn object (a ring, a sun, a flower of light, a lens) is cropped by the frame so only its lower arc shows above the headline.

**Why it works:** Cropping makes it feel larger than the page. A dark centre frames the words.

**How to build it:** Draw it in code (canvas or SVG): many strands or ribbons, coloured by radius, the leading edge of each added in a lighter blend so overlaps glow. A bloom pass: draw the bright edges at about a third of the size, blur, add back. Spin very slowly (a full turn taking a minute or more) and let it breathe by a few percent to a tenth of its size. Start drawing from the off-screen part so seams are never visible. Cap pixel ratio at 2; pause when the tab is hidden.

**Phone:** The object and the headline shift together to stay centred; the object may crop more.

**Motion level:** Subtle to animated. Reduced motion: one still frame.

**When not to use it:** Calm or literal brands.

### A constant promise, a changing light

**Move:** A headline with a fixed second line (the promise) and a first word that cycles through what the client offers. Each word gets its own light, so each offering feels like its own room.

**Why it works:** The constant half anchors the brand; the changing half lists offerings without a list. The colour change makes the visitor count them.

**How to build it:**
- Roughly 1.5–2.5s per word. Enter over about half a second (rising a fraction of an em out of a light blur while scaling up a few percent, ease-out); leave in the last few tenths of a second (drift up, blur out).
- The light crossfades over a window that straddles the change (most of a second), so it passes through a soft mix instead of snapping.
- Each state is a stacked gradient: a base vertical gradient plus one or two radial glows, drifting by a couple of percent, scaled up slightly so edges never show.
- Drive everything from one clock (a time value), not chained timers, so it can be paused and scrubbed. Pause when the tab is hidden.
- Screen readers get the full list as text.

**Phone:** Same, with headline `clamp()` sized so the longest word fits at 360 wide.

**Motion level:** Animated. Reduced motion: one still state, the full list as text below. Because it moves for more than 5 seconds, give it a pause control (`MOTION.md` principle 11).

**When not to use it:** A product that does one thing; a rotating word then looks like indecision.

### One light, twice: halo and edge

**Move:** In a set of equal items, each gets its own light used twice: as a thick gradient border, and as a blurred halo behind the card.

**Why it works:** The shape keeps them a set; the colour gives each an identity; the halo makes each card seem to emit light and lift off the dark ground.

**How to build it:** Two layers: a back layer with the gradient, heavily blurred (several dozen pixels) at around half to two-thirds opacity; a front card with a thick transparent border (several pixels) showing the gradient through padding-box and border-box background clipping, with a solid dark fill. Same gradient angle on every card. Tight gaps when side by side; gaps three or four times larger when stacked so halos don't merge.

**Phone:** Stack with the large gaps; halo blur reduced by about a third.

**Motion level:** None or subtle. A scroll-linked moment: the halo brightens as each card reaches the middle of the screen.

**When not to use it:** Serious subjects; more than three or four saturated halos in a row overpower text.

### Light across the length of the page

**Move:** A fixed backdrop of two or three light states crossfaded by scroll: for example dawn for the hero, a neutral working light for the dense middle, dusk or night for the closing action.

**Why it works:** The page tells a story of arrive, work, close through light alone; the neutral middle keeps dense content readable; returning to a scene at the end bookends the visit.

**How to build it:** Three stacked fixed layers; crossfade with smoothsteps on scroll position (for example, first to neutral over the first screen, neutral to final over the last screen before the closing section). The first layer may push in slightly (a few percent) as it fades. Pause any video once its layer has fully faded.

**Phone:** Same, with shorter ranges; use stills, not video.

**Motion level:** Animated. Reduced motion: hard steps between the states at section boundaries.

**When not to use it:** Pages visited by deep link, where the mood depends on scroll order.

### The scene answers the pointer

**Move:** The light field ripples gently around the pointer, with a faint colour split at the ripple's edge, and the view leans about a degree toward it.

**Why it works:** A small physical response that stays below the copy. See `motion/pointer-reactive.md`, "A ripple in the background".

**How to build it:** As there; with a drawn object, ease its centre a small distance toward the pointer (very slowly) and let its scale shift by a few percent.

**Phone:** Off; the light breathes on its own.

**Motion level:** Subtle.

**When not to use it:** When something else on screen already answers the pointer.

### The secondary action belongs to the light

**Move:** The primary button is solid (white or the brand's solid colour); the secondary is glass tinted in the light's own hue.

**Why it works:** The secondary sits inside the scene instead of on top of it, and the two levels of commitment are obvious.

**How to build it:** Tinted fill at 15–25% of the light colour, a lit rim, white text. Hover: the primary gains a soft glow in the light's colour; the secondary's tint deepens.

**Phone:** Both full width, primary first.

**Motion level:** All.

**When not to use it:** n/a.

## How it turns into slop

The stock version: violet-to-blue blobs on near-black, a glowing orb, glass pills, a "New" badge, gradient text in the headline, centred everything, Inter. It could sell anything.

Checks:
- **Name the light.** What is it in the client's world: an hour, a product, a moment? If you can't say, choose another style.
- **One light source.** Count glows. More than one family of light needs a reason.
- **Hue check:** is the light the brand's hue or from the subject? Violet-blue (OKLCH hue about 270–330°) on dark without a brand reason fails.
- **Banding:** look at the gradient on a cheap screen. Add grain if it steps.
- **Proof follows:** the next section after an atmospheric hero must prove something real.
- **Text contrast** measured against the brightest part of the light it can overlap.

## Phone

- Large blurs and canvas drawing are expensive: halve blur radii, cap pixel ratio at 2, and use stills instead of video loops.
- The light anchors to the bottom or one side; the message stays in the calm zone at the top.
- Check at 360, 390 and 430 wide and in landscape that the light doesn't sit behind the headline in any crop; in landscape, the light may shrink to a band at the bottom.
- Reduced motion: one still frame of the light at its most complete; colour changes happen as instant steps.
