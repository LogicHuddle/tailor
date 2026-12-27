# Collage and cut-out

The page is built like a collage on a table: photographs of real people and objects, cut out from their backgrounds, laid in layers on flat colour, with paper labels, tickets and handwritten notes added on top. Depth comes from overlap (a word behind a person, a title sandwiched between objects), not from rendering. Motion, when there is any, treats each cut-out as a physical piece of paper or a real object: it hangs, swings, slides, gets picked up and moved.

The idea is honesty with a sense of play. A cut-out is clearly a real photograph of a real thing, so it carries the truth of photography, but arranging it by hand shows a point of view. It suits people and makers who want to look human and inventive without looking unserious.

## Suits, and why

- **Makers with tangible ingredients or parts** (a soap maker, a bakery, a brewery, a florist, a bike builder). Cut-out ingredients can be shown gathering and becoming the product, which explains the craft as cause and effect.
- **Personal brands and creative freelancers** (an illustrator, a photographer, a stylist, a chef, a coach). A cut-out of the real person in front of their own name is warmer than a headshot in a circle.
- **Small product ranges** (a handful of collections, editions or flavours). Each can own a colour field and three objects.
- **Editorial and cultural organisations** (a small museum, a literary festival, a local magazine). Collage is a print tradition they already know.
- **Before and after stories** (a renovation, a haircut, a restoration). Two aligned cut-outs of the same subject make the change visible.

## Avoid when

- **There are no good cut-outs.** The style lives on clean edges; rough masking or busy backgrounds keyed out badly look cheap.
- **The client is formal or high-risk** (a bank, a hospital, a law firm's main site). The playfulness undercuts trust.
- **Large catalogues.** Collage is for a handful of pieces arranged with care, not hundreds.
- **The real person or product can't be photographed** for the purpose. Stock cut-outs make the collage generic.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Flat colour fields, one per collection or chapter, taken from the client's products or materials. Bold single grounds (a deep green, a warm pink, a sky blue) or soft pastel fields. Paper whites for labels and tickets. Text in one deep ink colour. |
| **Type** | Often one family doing everything, colour-coded by role (UI in a deep neutral, headline in the accent, a giant pale word behind the subject); a single serif gives a collage editorial discipline. A handwritten line (the client's real handwriting where possible, or a script face) for annotations, used once or twice. |
| **Layout** | Layered planes: a giant word, the subject in front of it, and foreground objects in front of both. Art-directed compositions on a fixed frame, with separate landscape and portrait frames. Paper labels as navigation. |
| **Imagery** | Real photographs of the client's people and objects, shot for cut-out (even light, plain background, same pose for before and after). Transparent assets, or sprite sheets with clean crops. Soft oval shadows under each object. |
| **Depth** | From overlap, oval contact shadows, hard "ledge" shadows on paper labels, and different parallax speeds per layer. No glass, no glow. |
| **Motion level** | None, subtle or animated. *What moves:* paper behaving like paper (hung tags swing, labels lift and press), objects travelling between composed states, layers separating as the camera moves, a brush revealing a second photograph. |

## Keeping the client's brand in this style

- **Brand colours become the colour fields.** One field per collection or chapter, all from the brand palette; the accent stays for actions.
- **Brand type sets the giant word** behind the subject; it can be stretched to fit only if the brand allows it. Otherwise set it at a size that fits and let the subject overlap it.
- **The logo stays flat and readable,** never cut out or rotated like a sticker unless the brand already does that.
- **The client's own photographs are the material.** Their products, their hands, their workshop. Brief a cut-out shoot rather than keying out existing images if possible.
- **Handwriting:** the client's own, scanned, is best. A script font is the fallback, used sparingly.

## Signature moves

### Ingredients become the product

- **Move:** a making story told with the same cut-outs from start to finish. What goes in is shown and named, brought together, put through the step that changes it, and ends as the product. From one moment to the next nothing is swapped for a new picture: each cut-out is only moved, resized, turned, covered or shown, so the eye can follow any one of them the whole way.
- **Why it works:** keeping the objects the same turns a process into cause and effect. The visitor watches the oils and lye become the bar of soap, instead of reading that they do.
- **How to build it:** one progress number, taken from scroll, sets everything, so the story runs backwards as readily as forwards. There are three ways to spend it; pick by what the story must say.
  - *Whole layouts, blended.* Design a short run of complete layouts and give every cut-out a place, a size and a turn in each; between two neighbours everything moves together. This is the calmest, and every rest is a poster (`sections/08-how-it-works.md`, "Composed states, scrubbed").
  - *Parts in turn.* Give each cut-out its own slice of the progress, overlapping its neighbours', so pieces arrive one after another into the bowl, the box or the frame. This reads as assembly and lets the visitor count the parts.
  - *One gesture, one change.* Each flick of the wheel or swipe plays one whole change in time (`motion/pinned-scenes-and-scroll-stories.md` §9), for a short story where every change must be seen in full.
  - *Rests.* With the first two, every resting frame is a designed composition. If scrolling stops between two rests, wait a moment for the wheel or the finger to finish, then ease to one of them, favouring the direction of travel, so a deliberate scroll advances and a nudge returns. The further there is to go, the longer the ease. New input always interrupts. Arrow keys, Page and Space step one rest; Home and End jump. Keep a visible step indicator; never hide the scrollbar.
  - *Going in.* To make one cut-out go into another (into a jar, under a lid), lay a copy of the container's front edge over it as it lands.
- **Phone:** a portrait frame authored separately; native touch momentum is kept and the settle starts when the finger lifts and the page stops.
- **Motion level:** animated. Reduced motion: still a scroll-driven story (no autonomous movement), with settles and key jumps instant.
- **When not to use it:** products with no tangible process; long reading pages, where settling fights slow readers. The idea transfers to any "inputs become a result" story: a solicitor's papers become a signed deed, a builder's materials become a room.

### The word behind the subject

- **Move:** a huge word (the client's name, the product, the place) sits behind a cut-out of the subject; the subject overlaps it; foreground objects overlap both.
- **Why it works:** three planes give depth from flat photographs. The name reads as the set the person stands in.
- **How to build it:** the word as SVG text with a forced text length, sized to the visible part of the frame on every resize so it is never cut by an odd viewport. A fill that fades toward its base so it melts into the floor. The subject is never masked (hair stays crisp). A handwritten note can be written onto the composition by a left-to-right clip wipe after the word rises out of its own baseline.
- **Phone:** the word fills the width above the subject's shoulders; the subject is bottom-anchored and centred.
- **Motion level:** subtle (the word rises once, the note writes on) or animated (the word rises with scroll).
- **When not to use it:** very long names; stretching distorts.

### The object in the photo becomes the frame

- **Move:** an object in the opening collage (a sketchbook the person holds, a shop window, a picture frame, a recipe card) becomes the viewer for the work. The first scroll pushes the camera into it until it is straight-on and fills the view; the work then plays inside it.
- **Why it works:** the transition explains the site's structure: "the work is in here". The intro is no longer a cover to get past.
- **How to build it:** a pre-rendered push-in clip whose first frame matches the intro still and whose last frame matches the viewer still, so both swaps are invisible. Drive its playback rate each frame along a curve (slow start, fast middle, easing into the landing) so a few seconds of footage play in under two. Fetch the clip whole before use, since clips with few keyframes stall on seek. Hide the intro photo a couple of frames after the clip shows, so it can't ghost through. If the clip isn't ready, or under reduced motion, cut straight to the end still.
- **Phone:** the object sits at the bottom with the UI above, measured from real UI heights; the camera only ever glides downward.
- **Motion level:** animated.
- **When not to use it:** if there's no natural container in the intro. A push into nothing feels arbitrary. Never take over the page's scrolling to do it: trigger it with a scroll step that releases, or a button.

### Paper that hangs and swings

- **Move:** small pieces of interface are physical paper: a ticket card for a title, a hung tag for a label, an ID badge on a strap carrying the real contact details. They drop in on a string, idle with a slow sway, and swing when touched.
- **Why it works:** contact details and metadata become objects with physics; the idle sway signals "touchable".
- **How to build it:** pivot at the top of the string. The drop overshoots a few degrees and settles in a second or two. Idle sway of a degree or so each way over a few seconds. A hover swing that decays through a few smaller swings, added on top of the sway so they don't fight. Clamp the badge's position so it stays fully visible; on short screens, run the strap further off the top instead.
- **Phone:** a tap swings it; the details on it are real links with 44px targets.
- **Motion level:** subtle or animated. Reduced motion: hanging still.
- **When not to use it:** serious corporate or legal clients.

### Labels you can press

- **Move:** navigation items are paper labels with a hard ledge shadow under them. Hover lifts and tilts them slightly; press pushes them down onto a flattened ledge.
- **Why it works:** a tactile press state makes flat paper feel like an object.
- **How to build it:** a hard offset shadow of a few units plus a soft drop. Hover lifts the label a little with a slight tilt; press pushes it down and flattens the ledge. Labels drop in on load with a springy overshoot and a small tilt, 60–100ms apart.
- **Phone:** press only; labels at least 44px tall.
- **Motion level:** subtle.
- **When not to use it:** dense menus.

### A colour field for each collection

- **Move:** a full-screen slider where each collection owns a flat colour field, a two-line title and three cut-out objects. A side list of the collections doubles as table of contents and autoplay progress.
- **Why it works:** colour per collection makes each memorable; the list keeps the whole set visible, so nothing feels hidden.
- **How to build it:** one smoothed looping index that takes the shortest way round. Slides travel vertically; each object multiplies the travel by its own depth speed (a little under 1 for back objects, somewhat over 1 for front ones), so layers separate as they move. The background colour crossfades with the slide. Autoplay of about five seconds, shown as a progress line in the active list item, with a visible pause, and pausing while dragging, with the menu open, and when the tab is hidden. A drag flick past about a third of a slide moves on.
- **Phone:** objects clamped clear of the title; the side list becomes a row of dots with names.
- **Motion level:** subtle or animated. Reduced motion: no autoplay, instant changes.
- **When not to use it:** more than about six collections.

### Objects sandwich the title

- **Move:** one cut-out object sits behind the title and two in front of it, each with its own blurred oval shadow, its own parallax depth and its own small drift with the pointer.
- **Why it works:** sandwiching the title creates depth instantly; separate shadows ground each object.
- **How to build it:** shadow = a soft, very flat ellipse a little over half the object's width, just under it, fainter for back objects. Pointer drift of well under 1% of the pointer offset for back objects and a few percent for front ones, each eased separately.
- **Phone:** objects clamped clear of the title; drift follows scroll.
- **Motion level:** subtle or animated.
- **When not to use it:** objects without clean cut-outs.

### The colour field becomes the card

- **Move:** opening a collection morphs the full-screen colour field into the product page's card, while the objects fly into their card positions. The new page is built with those elements at exactly the same pixels. Going back from the top of the page reverses it.
- **Why it works:** continuity says "you went inside this", not "you went somewhere else".
- **How to build it:** one 0–1 value drives the card's scale and position (from viewport to card size), the colour, each object's offset from home to card, the pointer influence fading out, and the title drifting away. About one and a half seconds on an in-out curve. Product text then rises in a short stagger. Other page changes are plain fades.
- **Phone:** the same morph into a full-width card.
- **Motion level:** animated. Reduced motion: an instant change.
- **When not to use it:** if pages aren't built from the same elements.

### A brush that shows the other side

- **Move:** two aligned cut-outs of the same subject (before and after, work and weekend, raw and finished). The pointer paints a brush trail that shows the second inside the trail, and the trail heals after about a second.
- **Why it works:** the visitor discovers the change themselves, and healing invites them to keep playing.
- **How to build it:** two offscreen canvases: a mask of brush stamps and a buffer of the second image clipped to it. Each frame, draw the first image, erase it inside the mask (so it never shows through transparent parts of the second), then draw the clipped second image. Each stamp is a few overlapping hard circles for a torn edge, sized from the figure's width (a little larger on touch), interpolated between pointer samples so fast moves leave a continuous stroke. Each stamp lives about a second: full size for the first quarter, then shrinking. Both images cover-fitted and bottom-anchored so they line up exactly.
- **Phone:** dragging paints (with vertical panning still allowed); after a couple of seconds idle the brush wanders on its own along two slow sine paths, so the effect never looks dead. Hint text changes with the input ("drag" or "move your cursor"), listening for changes.
- **Motion level:** animated. Reduced motion: no wander; a static split or a before/after toggle.
- **When not to use it:** when the two states must be compared carefully (a before/after slider is clearer); images not shot in identical poses.

### Words running behind a figure

- **Move:** two huge rows of text behind a cut-out figure, moving in opposite directions, one faint and one solid.
- **Why it works:** opposite motion gives depth; the figure overlapping the type feels in front of a set.
- **How to build it:** duplicated rows translated by half their width in linear loops of 30–40 seconds, the two at slightly different speeds; tight tracking. On an animated page tie the rows to scroll instead of a timer.
- **Phone:** one row.
- **Motion level:** subtle or animated. Reduced motion: still (not just slower).
- **When not to use it:** if the words compete with a real headline.

### Hand-drawn notes on the photographs

- **Move:** a few handwritten annotations (an arrow, a circled detail, "this one's ours") drawn over the photographs, written on as they come into view.
- **Why it works:** a person pointing at their own work is warmer and more specific than a caption.
- **How to build it:** SVG strokes with a stroke dash offset mapped to scroll progress or played once; the text of each note in HTML for screen readers.
- **Phone:** fewer notes, larger, never over faces.
- **Motion level:** any.
- **When not to use it:** more than three per screen; they become noise.

### One object carried through the scenes

- **Move:** one cut-out of the product stays on screen while the scenes change around it. Each scene answers one question about it (where it comes from, what is in it, how it is used, where it lives) and gives it a new pose: its place, its size, how much of it is in frame.
- **Why it works:** the product is the thread, so every scene is read as being about it, and a change of scale or crop does the work of new photography.
- **How to build it:** the whole move is in `studies/s07-product-scroll-story.md`. For a cut-out:
  - Draw the object once, in a fixed layer above the scenes, and store a pose per scene as an anchor point and a size. Anchor it where it touches the world (its base, if it stands), so it stays seated as it scales. Give the image the size of its largest pose and only ever scale it down, so it is never blown up past its pixels.
  - Tie each pose to what it sits on. A pose that rests on something in a photograph is measured in that photograph's cover-fit unit; a pose that belongs beside copy is measured in the layout's unit.
  - Choose how it travels. *Scrubbed:* the pose is a pure function of scroll, with the move finished early in each scene so the object is still while the copy is read. *Stepped:* one gesture plays one whole move, and input during it is dropped, not stored (`motion/pinned-scenes-and-scroll-stories.md` §9).
  - Bend the path. A straight line between two poses looks dragged. Let the sideways move finish before the vertical move and the change of size do, so the object leaves one surface and settles onto the next, and bring the next scene in underneath while the object is still on its way, so it has something to land on. In a stepped move, start every channel from its value on screen at that moment, so a change of mind never jumps.
- **Phone:** portrait poses authored separately; a vertical swipe of a few tens of pixels steps.
- **Motion level:** animated. Reduced motion: the object cuts to each pose; scenes swap instantly.
- **When not to use it:** services with no object; long pages where stepping fights reading. Never trap the page's scroll beyond the stepped section.

### Through a parting foreground

- **Move:** cut-out photographic layers act as a shallow stage set for a pinned scroll story in chapters. Between chapters, the foreground frame (an arch, a pair of shutters, two trees) splits and swings out past the screen edges while growing, as if the camera pushed through the gap, and a close-up layer fades in behind. While a story panel is open, the background blurs, dims and takes a wash of the scene's own sky colour.
- **Why it works:** passing through the set makes each chapter feel like arriving somewhere, and the dimmed set keeps text readable without a grey box.
- **How to build it:** split scroll into chapters, each with an enter range and an exit range (smoothstep each; active = enter × (1 − exit)). Write the values to CSS custom properties and let CSS do the transforms. Each foreground half moves out on an accelerating curve, pivoting near its own outer edge.
- **Phone:** a shorter track (`TOUCH.md` §3); halves swing out sooner; panels sit at the bottom.
- **Motion level:** animated. Reduced motion: chapters as stacked still compositions.
- **When not to use it:** content-heavy pages; places or products without a natural frame to pass through.

### A curved strip of moving cards

- **Move:** a row of tall cut-out or video cards arcs across the lower part of the screen like the inside of a cylinder, drifting sideways slowly; it can be grabbed, flung, and handed back to the drift (`motion/carousels-and-sliders.md`).
- **Why it works:** a distance-based curve turns a flat strip into a surround, so a handful of cards feels like a world.
- **How to build it:** compute each card's geometry every frame from its normalised distance to the centre: width and outer-edge height grow with that distance (outer edges taller than inner, so cards lean), and centres are pushed outward so gaps stay even. To play many clips cheaply, pack them into one video as a tile grid and offset each card to its own tile, so all stay in sync from one file.
- **Phone:** fewer cards, a gentler curve; drag with `touch-action: pan-y`.
- **Motion level:** subtle or animated. Reduced motion: still, with a poster frame per card.
- **When not to use it:** without real clips or photographs of the client's work.

### The explainer post

- **Move:** for a client who teaches or advises, ideas are published as square collage posts with one fixed grammar per slide: a short paragraph at the top, an overlapping collage of a few images in the middle, a small coloured number and a large two-line heading at the bottom. The collage pieces can be dragged like a moodboard.
- **Why it works:** a fixed grammar makes a series instantly recognisable and reusable for any expertise; the draggable pieces invite play.
- **How to build it:** size the square from the smaller of the window's width and height, and set the font size to 1% of the side so every measure is in em and the whole post scales. Pieces wipe in from the bottom with a short stagger; heading lines rise through masks. Dragged pieces lift, scale slightly and tilt in the direction of travel (clamped to a few degrees), flattening on drop.
- **Phone:** the square fills the width; dragging needs a deliberate hold so the page still scrolls.
- **Motion level:** subtle.
- **When not to use it:** clients with nothing to explain.

## How it turns into slop

- **The stock version:** a stock cut-out person with a jagged halo, pointing at nothing, on a lime green field, surrounded by floating 3D emoji, stickers, a scribbled underline under one headline word and a "Hi, I'm…" in a script font. Collage turned into clutter.
- **Other tells:** objects pasted with no shadow (floating), every element bobbing, cut-outs from different light sources, keyed-out edges with fringes, a different style of handwriting on every note.
- **Checks that catch it:**
  - Are the cut-outs the client's own people and objects, shot for the purpose?
  - Does every object have a shadow from one consistent light?
  - Is each layer there for depth or meaning? Remove anything that only decorates.
  - Do things move like paper and objects would, or like UI?
  - Does the brush, swing or morph have a designed touch version?
  - Is the main message readable in five seconds with all the play switched off (reduced motion)?

## Phone

- **Portrait compositions are authored:** subject bottom-anchored and centred, the giant word across the top, foreground objects clamped clear of the title. A horizontal spread factor pushes objects outward on wider phones.
- **Pointer play becomes touch play or self-play:** the brush paints with a finger and wanders when idle; hung tags swing on tap; drift follows scroll.
- **Collections slider:** swipe with `touch-action: pan-y`; the side list becomes a named dot row.
- **No scroll hijack:** state chains use native momentum and settle after it.
- **Check at 360, 390, 430 and landscape:** no sideways scroll, no text overlapping objects, every label at least 44px tall, no cut-out cut by the screen edge unless on purpose.
