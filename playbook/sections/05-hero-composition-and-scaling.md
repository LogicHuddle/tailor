# Hero: composition and scaling

This file is about one problem: an art-directed first screen, where things are placed on purpose (a headline resting on a horizon, a product overlapping a wordmark, a name in the top-left corner and a line in the bottom-right), has to hold together on every screen shape. That means an ultra-wide monitor, a square-ish laptop window, a portrait tablet, a phone, and a phone turned sideways.

It serves the visitor's first question, **"What is this?"** (`STRUCTURE.md` §1), indirectly: a composition that breaks on their screen answers "a template that wasn't checked". Its jobs:

1. **Keep the relationships that carry the idea.** The headline sits on the horizon, the subject stays in frame, the product overlaps the name. Exact pixel positions don't matter. Relationships do.
2. **Never letterbox, never gap, never seam.** No empty bands, no image edge sliding into view, no hairline where two layers meet.
3. **Never shrink text below reading size.** A uniformly scaled stage turns into a miniature on small screens. Type needs floors.
4. **Give phones their own composition** (`TOUCH.md` §6), not the desktop one shrunk.

Use this approach for one-screen heroes, splash screens, log-in screens and poster sections. Ordinary content sections should reflow, not scale.

Related files: Study: `studies/s05-phone-stage.md` (the stage's phone drawings, budget and tiers in depth). Study: `studies/s06-buying-moment.md` (a stage laid out again beside an open bag). Study: `studies/s16-one-continuous-place.md` (feathered and flat edges as the join to the next section). Study: `studies/s03-scroll-camera-move.md` (plates that carry a whole scroll-driven camera move). Study: `studies/s14-type-in-the-picture.md` (type that must never crop over a covering plate). Study: `studies/s17-two-states-one-promise.md` (words, rest and phone for a carried light).

## Choosing a layout

| If the composition… | Use |
|---|---|
| Is a precise poster where everything relates to everything, and the copy is short and fixed | **The scaled stage** |
| Has a background picture that must always fill, with exact foreground placement | **Cover plate, contained foreground** |
| Relies on a photograph where the UI is placed *on* things in the photo (a shelf, a wall, a sign) | **The photo-locked scene** |
| Stacks a few things over an image that can take whatever height is left | **The flexible zone** |
| Is three or four anchors in corners and the centre | **Corner anchors** |
| Is a split (text and picture side by side) that must survive narrowing windows | **The ramped split** |
| Has a separable subject that must stay in frame in moving footage | **Subject-anchored media** (combine with any of the above) |
| Has copy that changes length (a CMS, translations) | **Fluid with floors**, not a scaled stage |

## Layouts

### The scaled stage

**What it is.** The composition is designed on one reference frame (say 1440×900) and every size is a multiple of one unit: `u = min(100vw / 1440, 100dvh / 900)`. The whole stage scales like a picture, so every relationship holds. Because it uses the smaller ratio it never crops (it "contains").

**Suits.** Splash screens, posters, log-in screens, campaign heroes: short, fixed copy and a deliberate layout.

**Desktop.**
- Declare a `100vh` fallback before `100dvh`; set the unit in a head script before first paint if script computes it, so the first frame is right.
- Clamp the unit (roughly 0.65–1.7px) so a huge monitor doesn't blow type up and a small window doesn't shrink it to nothing.
- Give every text size a floor: `max(floor, N × u)`, with floors of 12px for small labels and 16px for inputs (`TOUCH.md` §5).
- Leftover space (when the window is wider or taller than the frame) belongs to the background, which runs to the edges, never to bars.

**Phone.** A separate reference frame (a phone-portrait frame around 390 wide, and a landscape-phone frame around 700×400) with its own placement. Not the desktop frame scaled down.

**Starting values (s05):** the portrait unit is the smaller of width ÷ reference width and visible height ÷ reference height (width only when the page flows). Anchor the frame to the top, since the bottom edge is the one the browser bars move, and start with two-fifths of the slack above the stack: the eye's centre sits above the geometric one, and the larger share below is where the thumb and the action are. Where the frame's outer columns hold only ground, fit the wide drawing by its occupied band: unit = the smaller of height ÷ frame height and width ÷ band width, with the phone's side margin kept at the screen edge, so the empty margins leave past the sides and the smallest label meets its floor later.

**Starting values (s06):** when a drawer takes part of the window, the unit stays tied to the window, so nothing shrinks; centred things take the centre of the room left and edge things follow the new edge, and a scrolling range keeps its centre item at its centre. Things that keep their size and only move read as stepping aside, while things that shrink read as put away.

**Motion options.** Any. Distances of entrance moves should scale with the unit (phones get smaller moves; shorten durations by 10–20% on phones).

**When not.** Long copy, CMS content or translations. A fixed frame clips text that grows.

### Cover plate, contained foreground

**What it is.** Two unit systems. The background plate is scaled to *cover* the viewport (`max` of the two ratios), so it always fills. The foreground (text, buttons, cards) uses the *contain* unit (`min`), so it keeps exact proportions. The background is never letterboxed and the foreground is never cropped.

**Suits.** Most art-directed heroes with a photo or an illustration behind.

**Desktop.**
- The plate bleeds a pixel or two past every edge (or scales a fraction of a percent up) to hide subpixel seams.
- Elements carry their own position in frame units plus an anchor (top, centre, bottom, or flipped to the right edge).
- On wide screens, allow the plate extra side overscan (more image revealed at the sides) so less height is cropped, growing as the screen gets wider than a usual laptop shape.
- Keep a chosen line of the plate (a horizon, a floor, a figure's feet) in view, and never crop more than a set amount off the top.

**Phone.** A portrait plate (art-directed or recropped) and a portrait frame. If you only have a landscape plate, see "Feathered edges" and "Subject-anchored media" below.

**Starting values (s05):** words that rest on a patch of the plate take the plate's scale rather than the contain unit: unit = cover scale × the share of the plate's width still visible, so as the sides crop the words shrink with the visible part and stay on their patch. Cap it by visible height ÷ the least height the interface needs at design size (header + words block + minimum gaps), or a plate covering a wide, short window makes the words outgrow the height. Text floors (`TOUCH.md` §5) still hold; when the block can't fit at its floors, the next drawing takes over.

**Starting values (s14):** type that crosses a subject in the plate sits on the contained unit, pinned to the edge it belongs to, while the picture stays on the covering scale. The two scales agree only at the reference shape, so the crossing drifts as the window leaves it: check the crossing at the widest and the tallest shapes the layout serves, and hand over to the phone composition where it leaves its window. A drifting word tolerates this best, since it has no chosen letters.

**Motion options.** Plate parallax must stay inside its overscan (see "Parallax inside the overscan").

**When not.** When the plate has important content at all four edges.

### The photo-locked scene

**What it is.** The interface lives *on* things in a photograph: items on a real shelf, labels on a wall, links carved into a band of stone. The photo is placed on a fixed design canvas scaled to cover, and every element is positioned in canvas pixels so it stays locked to the picture.

**Suits.** Shops and collections (a shelf, a rail, a counter), hotels and venues (signage, architecture), museums.

**Desktop.** Compute the part of the photo that is actually visible after the cover crop, and treat *that* as the layout box (inset by a few pixels). Fit the UI and the number of items to it: items shown = visible shelf width ÷ item pitch. Place type on surfaces using measured font metrics (ascent and descent measured on a canvas at 100px), so baselines sit on the painted line.

**Phone.** The same rule shows fewer items. Below a set visible width, hide secondary blocks and shrink the title. If the visible part of the photo can't hold the UI, move the UI to a normal band under a cropped photo.

**Motion options.** *None:* still. *Subtle:* items lift on hover and focus. *Animated:* the opened item grows out of its exact place in the photo (`motion/transitions-between-states.md`).

**When not.** Large catalogues: physical metaphors don't scale to search.

### The flexible zone

**What it is.** A vertical stack of nav, copy, one optional strip (logos, chips, search) and an image zone that takes whatever height is left. Everything above the zone is placed in units; the zone absorbs the difference between screen shapes.

**Suits.** Product and SaaS heroes, booking pages, anything with a light rising from the bottom or a picture filling the lower half.

**Desktop.** Page exactly one screen tall; the zone is a flex item with `flex: 1` and a minimum height (about 240px). Content in the zone is anchored to its bottom (a horizon, a glow, a product) so it never floats.

**Phone.** The zone shrinks first; when it falls under its minimum, the page scrolls instead of squashing the copy.

**Starting values (s05):** with a flexible gap above the headline and one between the action and the picture, share them three to two, upper larger, so copy sits nearer the picture and reads as its caption. Each gap's minimum is one line of body text. Cap the picture row at half the visible height, so the words keep at least as much room as the image. With more flexible gaps, give them descending weights down the screen, the lowest about half the top one, and keep those ratios in every drawing: the top gap separates the nav from the claim, two different things, so it is the largest, and the lowest only holds the last row off the edge.

**Motion options.** The zone's media can be a living still (`sections/03-hero-media-and-legibility.md`).

**When not.** When the picture is the point and the copy is secondary; use a cover plate instead.

### Corner anchors

**What it is.** A poster built from three or four anchors: a name top-left, an emblem in the centre, a line bottom-right. Each anchor holds its corner; the centre object scales.

**Suits.** Studios, launches, events, personal sites, brand splash screens.

**Desktop.** Choose breakpoints by **aspect ratio**, not width, because everything is sized from viewport width and shape decides what collides:
- portrait: emblem centred, larger type;
- near-square (1:1 to about 7:5): type sized from the larger of vw and svh, emblem bounded by svh;
- wide portrait tablets: restore the corners;
- short landscape phones: cap sizes by svh.

Tune the values so that at each boundary both rules give the same size, so nothing jumps.

**Phone.** The anchors become top, centre and bottom of one column.

**Starting values (s05):** an upright tablet gets a third, mid frame from where chrome reaches its ceiling, since past that the phone drawing only gains empty margin. Its reference width is the narrowest width at which the desktop arrangement fits at its floors: the widest row at floor sizes plus margins. A single centred object doesn't need the mid frame; it keeps the phone frame with capped chrome.

**Motion options.** *Subtle:* top text wipes up out of its clip, bottom text wipes down from the opposite edge, so both point to the centre. *Animated:* the emblem assembles from its parts in build order.

**When not.** Content that needs reading beyond a line or two.

### The ramped split

**What it is.** A two-column screen (picture and form, picture and pitch) where the picture column gives width back *gradually* as the window narrows, instead of switching at one breakpoint.

**Suits.** Log-in and sign-up screens, contact heroes, product splits.

**Desktop.** For example, the picture column takes well over half the width on large screens and eases linearly down to roughly a third by the narrowest split, in two or three linear ramps. The form card's interior is designed at fixed reference pixels and scaled as one unit (`scale = min(pane width / reference, viewport height / content height)`), while the card itself stretches to its pane.

**Phone.**
- **Portrait tablet:** the picture becomes a masthead band (a bit under half the height) with the form full-width beneath.
- **Phone:** a normal scrolling document. The picture is a band, clamped to about a third of the small viewport height with pixel limits either side. The form card overlaps the band by 20–32px, with rounded top corners and an upward shadow.

**Motion options.** As the log-in section (`sections/19-login-and-onboarding.md`).

**When not.** When the picture has a subject that can't survive a narrow column; switch to a band earlier.

### Fluid with floors

**What it is.** No stage. Every token (gutters, display size, leading, gaps, button size) is a `clamp()` mostly in viewport units, with pixel floors and ceilings. The composition reflows rather than scales.

**Suits.** Any hero whose copy length isn't fixed, and every hero below a phone breakpoint.

**Desktop.** Fit the headline to its measure: size = available width ÷ (character count × the face's average advance), clamped. Use balanced wrapping. Container units (`cqw`) inside any mini-interface so it scales as one piece.

**Phone.** The natural home of this layout.

**Starting values (s05):** in a re-flowed tier, pixel nudges and per-line tracking tuned for one drawing go to zero, since left in they push re-wrapped lines off the shared margin, and a released break frees the headline's size from the line's length, so it is set from the tier's scale and can sit above its floor.

**When not.** Compositions whose meaning depends on exact overlap.

## Moves and moments

These are the build moves that make the layouts above survive. On an animated website the hero's scroll moment comes from its media or its signature (`sections/03-hero-media-and-legibility.md`, `motion/`); the moves here keep that moment composed at every shape.

### Two units: one for the frame, one for the words

- **Move:** let the frame and chrome scale with the viewport, but give type its own unit that stops shrinking, and even grows, as the screen narrows.
- **Why it works:** one scale can't satisfy both needs. The frame must fit; the words must stay readable.
- **How to build it:**
  - Frame unit: `min(100vw/W, 100dvh/H)`, clamped.
  - Text unit: the larger of the frame unit and a floor (somewhat under 1px), where the floor is itself capped by a height ratio so short screens still fit.
  - A blended type unit can lean on height and borrow a third or so from width, never smaller than the height-locked unit and never more than about 15–20% above it.
  - Every font: `max(floor, N × text unit)`.
  - At each breakpoint, make both units meet at the same value so there is no visible step.
- **Starting values (s05):** thumb targets (nav, bag, the action bar) pin to the real screen edges plus safe-area insets, so they are in the same place every time. Anything that overlaps or aligns with the object (the name, the shadow, a label beside it) stays on the scene unit. The name's top is the larger of its drawn position and the nav's bottom plus the nav's own vertical padding.
- **Phone:** the frame unit is tied to width (so display type can't outrun the frame); reading text, controls and the insides of components use the floored unit.
- **Motion level:** any.
- **When not to use it:** fluid layouts, which have floors already.

### Breakpoints where something measurably fails

- **Move:** put each breakpoint at the width or shape where a measurable thing breaks, not at a device size.
- **Why it works:** composition breaks because of shape and content. Device lists miss tall tablets, split-screen windows and rotated phones.
- **How to build it:** for each candidate, write the failing measurement:
  - a label drops below 12px;
  - the side margin falls under 24px;
  - a hand-broken paragraph starts wrapping raggedly (measure the width it needs and start the phone layout a little above it);
  - the gap between logo and links falls below an eighth of the frame;
  - the button pair stops fitting.

  Key tiers by shape too: a "compact" tier that triggers on a near-square aspect, a narrow width *or* a short height (any one is enough); a "phone or tall" query that combines a width limit with a portrait aspect catches tall tablets.
- **Starting values (s05):** in script, take the widest drawing whose unit in this window stays at or above floor ÷ the smallest label's drawn size (a 16-unit label on a 12px floor gives 0.75). This is the label-floor trigger as a ratio, and it covers height too, since each unit carries its height cap. Record the tier's name on the root for each drawing's rules to select on. Everything that touches a side edge starts from one side margin per tier: 24px on a phone, the least the margin trigger above allows, growing at about 5% of the width to a cap of 48px, so it stays a similar share of the screen.
- **Phone:** a short-landscape tier (rotated phones) gets its own scale; never let it inherit the portrait-phone layout.
- **Motion level:** any.
- **When not to use it:** never.

### Shrink in steps before changing layout

- **Move:** when the composition doesn't fit, shrink parts in a fixed order, re-measuring each time, and change layout only when shrinking has failed.
- **Why it works:** the desktop arrangement survives as long as it can, and small screens still never get unreadable text.
- **How to build it:** write the order down before building. For a hero with cards around a picture, a typical order is: shrink the secondary pieces first (cards, badges) down to a set minimum, then give back some of the picture's share of the height, then regroup the pieces into one row or a simple grid. When a piece gets small, change its inner layout too (a side-by-side label and value become a stack) rather than shrinking its text further. Make collisions explicit: an element's position is the larger of its design position and its neighbour's edge plus a gap.
- **Starting values (s05):** when shrinking ends in exits, each layer leaves at its own measured width, ranked by what the visitor loses without it (a nav with a complete substitute soonest, what only this drawing can show last, the claim and the action never), while a layer drawn behind the content stays because it costs no width, and the one relationship that identifies the composition stays in every tier.
- **Phone:** lay cards out at real size; never shrink text with transforms on phones.
- **Motion level:** any.
- **When not to use it:** simple heroes with nothing to collide.

### Subject-anchored media

- **Move:** position the image or video by where its subject is, not by its centre.
- **Why it works:** `object-fit: cover` centres the frame, not the subject. Off-centre subjects drift out of view on narrow and very wide screens.
- **How to build it:** choose by budget.
  - **Focal point per breakpoint:** `object-position` moved toward the subject, for example centred on desktop and moved most of the way toward the subject on phones. Cheap and usually enough.
  - **Measured box:** size the video box to cover at its aspect yourself: width `max(100vw, 177.78vh)`, height `max(100vh, 56.25vw)` for 16:9. Then translate it by the subject's measured offset from centre instead of a plain −50%. Scale by 5–10% more if anything else (parallax) will move it. Verify at three extreme aspects.
  - **Focal point with constraints:** a script places a chosen point (the product, a face) at a fixed spot in the frame, with a minimum zoom, always covering the stage, and on compact layouts with a rule that keeps a named lower detail clear of the copy. Recompute on resize, on a resize observer and after fonts load.
  - **Taller than the hero:** make the video a quarter to a third taller than the hero, anchored to the top, so the top of the frame (the subject's head) is always in view and the bottom crops.
- **Starting values (s05):** rather than stepping a focal point per breakpoint, shift the crop toward the subject as the crop grows: shift = the subject's offset from the picture's centre × the share of width cropped away, clamped so the picture always covers. Nothing moves when the whole picture shows, and one rule covers every width. On a tall drawing, size the picture from the height and place it by the subject's own fraction across, so the subject keeps its size and spot on every tall window.
- **Phone:** check the subject at 360, 390 and 430 wide and in landscape.
- **Motion level:** any.
- **When not to use it:** abstract footage with no subject, or a subject that moves around the frame.

### Lock the copy to a line in the picture

- **Move:** tie the composition to a feature inside the media (a horizon, a skyline, a tabletop, the top of someone's head) and keep it a fixed distance from the copy.
- **Why it works:** the copy seems to rest on the landscape, or the subject seems to stand under the headline, and that relationship survives every screen shape.
- **How to build it:** know the image's size and the feature's height in image pixels. Measure where the copy block actually ends. Then scale and place the media so the feature lands a set gap below it (a few dozen units on desktop, about half that on phones).
  - Scale = the larger of cover scale and the scale that fits the part below the feature into the remaining height, capped at roughly 1.3–1.5× cover so it never zooms into blur.
  - For video, make the media region a size container that takes the leftover height and compute the video height from the horizon's position in the frame.
- **Starting values (s05):** re-run the lock whenever the copy's height changes (a released break, a font load, a tier); at the zoom cap let the gap grow, since a wider gap reads as air and a blurred picture as a fault; and on a very wide window, once the subject's first telling part would leave the far edge, hang the picture from the opposite edge and add the shade the words now need, proved as for any drawing.
- **Phone:** recompute with the phone's copy height; the gap shrinks.
- **Motion level:** any.
- **When not to use it:** media without a clear horizontal feature.

### Feathered edges by screen shape

- **Move:** where the cover crop runs out, dissolve the picture into the ground instead of ending it at a hard edge: which edges need it depends on the screen's shape. A very wide window runs out of picture at the left and right; a tall phone runs out above or below.
- **Why it works:** the image belongs to the page instead of looking cropped.
- **How to build it:** mask gradients on the media plate, switched by aspect ratio and width. A steep, multi-stop bottom fade looks natural: almost nothing until three-quarters or more of the way down, then a fast drop and a slow tail. Side fades should reach solid exactly at the media's edge.
- **Phone:** usually a top and bottom vignette plus a side scrim on the text side.
- **Starting values (s16):** where the fade is the join to the next section, a study value holds it fully solid for the final 2–3% of its height, because sub-pixel rounding where two boxes meet can leave one row of picture showing. On a phone, a picture that cannot cover becomes a band feathered top and bottom into the ground, so the join is two fades, not a crop with a line under it.
- **Motion level:** any.
- **When not to use it:** images with key content at the edges.

### Extend, don't reveal

- **Move:** when a pan, zoom or parallax could show past the image's edge, extend the image instead.
- **Why it works:** a visible image edge is the cheapest-looking failure a composed hero can have.
- **How to build it:**
  - Size the plate to cover the *worst case over the whole animation*, not just the resting frame.
  - Extend skies and floors with gradients sampled from the photo's own edge colours, running past the image (half a plate height or more).
  - Mirror-pad loops rendered at a different aspect.
  - For a short gradient background image, treat it as a 3-slice: top rows pinned to the top, bottom rows to the bottom, the middle stretched.
- **Phone:** test the end states of every animation, not just the start.
- **Starting values (s16):** every section's top and bottom edges are its flat ground, with pictures, glows and vignettes kept inside, so two edges of one colour can't show a seam at any width or zoom. A held-back picture overhangs its box by the hold-back times the scroll, so clip it on its section.
- **Motion level:** subtle or animated.
- **When not to use it:** never; this is a floor.

### Parallax inside the overscan

- **Move:** pointer or scroll parallax on layered plates, limited so no edge can slide into view.
- **Why it works:** depth without risk.
- **How to build it:** clamp each layer's shift to its overscan minus half the visible width. Layers moving in opposite directions (back against the pointer, middle with it, front with it but less) open new views between foreground shapes; keep every gain well under half the driver's travel. Smooth twice, once for the driver and once per layer, so the layers trail the input by a fraction of a second and feel weighty. Text and navigation never parallax.
- **Starting values (s03):** when the plates carry a whole scroll-driven camera move rather than a shift, the values are in `motion/pinned-scenes-and-scroll-stories.md` technique 7. Here too a built picture never shows how it was built: at rest there is no mask at all, and a cut edge fades only by as much as its layer has moved, so the resting picture stays exactly as drawn; a figure is never cut.
- **Phone:** off for pointer; scroll-driven at half strength if at all.
- **Motion level:** subtle or animated.
- **When not to use it:** images without separable layers.

### Short landscape crops instead of shrinking

- **Move:** on very short landscape screens (rotated phones), size the stage from a shorter reference height so it crops top and bottom rather than shrinking everything.
- **Why it works:** a uniformly scaled stage at 390px tall is unreadable. Losing some sky is better than losing the words.
- **How to build it:** on short landscape screens, divide by a reference height somewhat shorter than the desktop one, or switch to a compact-landscape tier that keeps copy and picture side by side with lower floors. Hide the supporting paragraph on very short screens rather than clipping it.
- **Starting values (s05):** choose by how much text the stage carries. Little text: crop, no further than the measured empty band above and below the composition. Some text: gather the side blocks on one side, with chrome on a height unit referenced to the rotated-phone height (375), so one unit is again about a pixel. A full buying panel: scroll in two columns, keeping name, price and action above the fold.
- **Phone:** this *is* the phone landscape rule.
- **Motion level:** any.
- **When not to use it:** if the cropped band holds the subject.

### Fit a wordmark to an exact width

- **Move:** set a giant name or headline so it fills an exact width (or a solid block), then let the subject or product overlap it.
- **Why it works:** a name that meets both margins reads as designed. The overlap ties product to name in one glance.
- **How to build it:** set the text at 100px, measure it (canvas text metrics give the ink box: cap height, left and right ink), then scale the font so the ink is exactly the target width. That might be three-quarters of the frame on desktop and nearly full width on portrait. Re-fit after fonts load and on resize. For a multi-line block where every line fills the same width, scale each line, or each letter, horizontally by small amounts (within about ±8%). Keep one plain accessible label on the heading and hide the visual letters.
- **Starting values (s05):** a two-word name split around the object anchors each word to the edge it hugs, so words of different lengths can't leave the frame, and keeps each no wider than about half the frame, so the object's middle stays clear.
- **Phone:** re-fit to the phone width; check the overlap still leaves the name readable.
- **Motion level:** any.
- **When not to use it:** long names; names that become ambiguous when covered.

### A screen that really doesn't scroll

- **Move:** for a one-screen hero meant not to scroll, make sure it doesn't, on any phone.
- **Why it works:** a min-height against the initial containing block can make the stage taller than the visible area. The document then scrolls and the browser bar moves, which shifts the stage, which scrolls it again.
- **How to build it:** pin html, body and stage to the dynamic viewport height on phones, `overscroll-behavior: none` there, and test down to 320px wide in both orientations.
- **Starting values (s05):** the wide-drawing counterpart to this phone rule: on the wide drawing a short window is a height tier, placed where the stack sum meets the window: gaps shrink first to a third to a half of their drawn size (never under one line of body text), then the headline to 70–80% while it stays at twice the body size or more, then controls by 10–15% (never under the 44px primary target, `TOUCH.md` §5), and the page locks to one screen only from the width where this holds.
- **Phone:** this is a phone rule.
- **Motion level:** any.
- **When not to use it:** pages that continue below the hero.

### Scroll moment: pull back to reveal where you are

- **Move:** the hero opens on a far view (a skyline, a lake, a field), and scrolling pulls the camera back through a frame inside a second picture (a window, a doorway, a shop front) to show where the visitor would stand. The section's content (rooms, tables, services) arrives once the visitor is "inside".
- **Why it works:** the same view is reframed as something you own or visit; the story ends on the offer.
- **How to build it:** a sticky stage over a tall track (`MOTION.md` recipe B). Two plates: the near one with the frame opening cut out (an alpha mask or a keyed flat colour), the far one behind. Interpolate the pull-back scale on a logarithmic curve so the motion feels even, with a monotone ease that never overshoots. Each frame, scale the far plate to cover exactly the visible opening, so it shrinks more slowly than the near plate: free parallax. Extend the near plate with edge bands so no edge shows when it drops below full size on phones.
- **Phone:** a shorter track (60–70% of desktop); the content arrives as a stack under the frame instead of around it.
- **Motion level:** animated. Reduced motion: two settled states (the view, then the room with its content), no tween.
- **When not to use it:** no real "inside looking out" relationship for the subject, or no budget for two purpose-made plates with measured coordinates.

### Scroll moment: one position turns the set and the colour

- **Move:** a small range (flavours, finishes, rooms) sits on a turning ring, mostly off-screen, with one item large at the front and neighbours peeking in. Scroll (or a slow auto-turn) moves one continuous position; each step swings the next item to the front, and the page's ground and ink colours blend to that item's own pair.
- **Why it works:** a physical turntable explains "there are more" without arrows or dots; a whole-screen colour change says "different item" before anything is read.
- **How to build it:** one continuous position drives every item: each item's offset from the front is wrapped into ± half the count, and its angle, position, scale and stacking all come from that offset. Put the ring's centre above or below the frame so the wrap happens off-screen. Give each item a ground colour and a dark ink that passes contrast on it, and interpolate both with the same eased progress. Swap the item name at the halfway point of each step: out and up, then in from below.
- **Phone:** the ring's radius follows the width; neighbours peek in smaller; swipe or scroll moves it one step at a time.
- **Motion level:** subtle (auto-turn with a pause control) or animated (scroll-driven). Reduced motion: a plain row or list, colours fixed per item.
- **When not to use it:** brands bound to one colour, ranges larger than about eight, or visitors who need to compare items side by side.

### A light that reveals the scene

- **Move:** the hero is one picture in two states that line up exactly, and the visitor carries a soft-edged patch of the second across the first. The pair comes from the subject: a place unlit and lit, a room before and after the work, a product's shell and what is inside it, a still and the same view in motion.
- **Why it works:** what the visitor uncovers by hand reads as found, not shown, and both states in one frame make the comparison for them.
- **How to build it:** the mechanism is in `motion/pointer-reactive.md`, "The pointer as a lens"; the decisions and their values are in `studies/s17-two-states-one-promise.md`. Three things belong to the hero's composition.
  - The resting state is a complete first screen: the name, the promise and the action are readable on it before anything is touched. A heading hidden from sight is not enough.
  - Both states share one frame, one crop and one focal point, so they register at every width. Author them on the same frame, as in "The scaled stage" or "The photo-locked scene" above.
  - Size the patch from the shorter screen side: large enough to show a recognisable part of the subject, small enough that most of the frame stays in the first state, because the contrast between the two is the point. If layers part with the pointer, drive them from the patch's smoothed position, not the raw pointer, so the hero has one motion system.
- **Phone:** there is no pointer, so choose one and design it: a tap moves the patch and a sideways drag carries it, scroll moves it along a set path, or it drifts slowly on its own. Add a control that shows the second state whole. Never leave the phone with the first state only.
- **Starting values (s17):** when the first state is the second without its light, make it by dimming the lit picture layer by layer, so the pair is registered by construction and costs one download. Dim until two things hold: the patch reads plainly as light against its surroundings, and the subject's main forms can still be told from the rest, which means dimming them noticeably less than everything else. The name, the promise and the action stand readable in the unlit state at full strength, with contrast proved over the dimmed picture and over the lightest lit pixels the patch can bring under them. There is no arrival: the light is already on the subject at first paint, since a dark frame that waits looks like a failed load. The light never closes; left on empty ground or an edge, it eases back to its resting place. With no script, the page is the lit picture. On a phone the light rests on the subject; a tap moves it to the finger, a sideways drag carries it, a button lights the whole scene, and vertical scrolling stays with the page unless the page is one fixed screen.
- **Motion level:** animated (subtle: the two states behind a labelled switch, no carried patch).
- **When not to use it:** any page where the visitor needs facts fast (prices, services, opening hours); when the second state is the message itself, since some visitors never move the pointer.
- **When not to use it:** any page where the visitor needs facts fast (prices, services, opening hours).

### A small motion vocabulary by role

- **Move:** give the whole first screen three or four entrance behaviours, each assigned by what an element is: a masked rise for headline lines and big figures, a quiet lift for labels and taglines, a soft settle (slight scale and fade) for buttons and panels, a draw for lines, meters and dividers.
- **Why it works:** a small vocabulary mapped to roles makes the screen feel like one engineered system; data elements that draw look measured.
- **How to build it:** list the roles, give each one duration and easing, then order them in one timeline (brand, nav, headline, supporting pieces, data, final call to action), with 50–150ms between groups. Pre-hidden states sit behind a class added before first paint; the timeline removes it at the end so the resting page is the authored CSS, with a failsafe timer if anything stalls.
- **Phone:** the same roles; durations and delays 10–20% shorter.
- **Motion level:** subtle or animated. Reduced motion: no class, the page paints finished.
- **When not to use it:** content that arrives late from a CMS; a staged timeline then fights loading.

### Clean mode switches

- **Move:** when the layout changes mode on resize (desktop scale to fluid, landscape to portrait), wipe every inline style that script set before measuring again.
- **Why it works:** otherwise the old mode's measurements latch, and the new layout looks right only after a reload.
- **How to build it:**
  - Clear inline styles, force a reflow, then measure.
  - Re-run on resize, orientation change, visual viewport resize, `pageshow` and font load.
  - Ignore resize changes of a few dozen pixels in height, which are the phone's address bar.
  - Reuse one set of nav markup for both modes (a wrapper that is `display: contents` on desktop and a panel on phones), so nothing is duplicated.
- **Starting values (s05):** number each layout pass, since a resize, a rotation and a font load can arrive within one frame; a late measurement (a fitted name, a decoded image) writes only if its number is still current. The current variant or step survives the rebuild.
- **Starting values (s06):** beside an opening drawer, anything placed by measurement is redrawn from the current width inside the page's one loop on every frame of the push; redrawn only at the end, it holds and then jumps. Switch between pushing and covering on resize without animating.
- **Phone:** test by rotating with the page open.
- **Motion level:** any.
- **When not to use it:** never.

## Content rules

- **Fixed frames need fixed copy.** A scaled stage holds a headline of a known length. If the client's copy might change, use fluid with floors.
- **Hand-set line breaks are for desktop.** Release them on phones and use balanced wrapping. A headline that enters per line on desktop can enter as one block on phones.
- **Nothing under 12px** at any size, and no tap target under 24px (44px for primary controls) (`TOUCH.md` §5). Floors are part of the composition, not an afterthought.
- **Text never over a face** at any crop.
- **A visually hidden heading** names the page when the composition is mostly image.

## How it turns into slop

The stock version: a hero designed at 1440×900 and checked only there. On a laptop it is fine. On an ultra-wide monitor it sits in the middle with grey bands. On a phone it is either the desktop stage shrunk to a miniature with 7px labels, or "everything stacked" with the subject cropped out and the headline on top of the photo's busiest part. Rotated sideways, it scrolls.

Checks:
- **Audit a grid of sizes,** both end states of any animation, at each: 2560×1440, 1920×1080, 1440×900, 1280×800, 1024×1366, 768×1024, 430×932, 390×844, 360×740, 320×568, and landscape 932×430, 844×390, 568×320. Check for no overlap, no off-screen UI, no sideways scroll, no text under 12px, and no image edge.
- **Letterbox bands** on any shape fail.
- **The subject** is in frame at every size.
- **Rotate the phone** with the page open: the layout must re-measure without a reload.
- **Fonts loaded late:** fitted text must re-fit.
- **Count the breakpoints** and name what fails at each. A breakpoint with no reason is a guess.
