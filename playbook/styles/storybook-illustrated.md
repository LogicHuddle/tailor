# Storybook and illustrated worlds

The page is a picture someone drew, and the interface lives inside it. A painted valley, an ink line drawing on parchment, a flat-vector town at night, a single hand-drawn object: the illustration is not decoration behind a layout, it is the place the visitor is in. Text sits on patches of sky, nav words sit on a carved ledge, buttons look like keys printed in the same ink. Motion, when there is any, comes from the picture's own life (grass, water, a lantern) rather than from interface effects.

The style works because illustration can show what a photograph can't: a feeling, a promise, a world that doesn't exist yet, a process too slow or too invisible to film. Its risk is that a beautiful picture says nothing. Every storybook page still has to tell a stranger, in five seconds, what the client does.

Related files: Study: `studies/s16-one-continuous-place.md` (one long take between two scenes, slice by slice).

## Suits, and why

- **Children, families and education** (a nursery, a reading programme, a children's dentist, a museum's family days). Illustration is the native language of the audience, and it can show welcome without stock smiles.
- **Places and experiences** (a mountain hut, a campsite, a riverside restaurant, a festival). A painted scene can hold the mood of a place at its best hour without needing perfect weather on the day of the shoot.
- **Brands with a story or a character** (a bakery with a mascot, a cider maker with a legend, a game studio). The world is the brand.
- **Invisible or abstract services** (insurance, software, a charity) where a drawn metaphor explains better than a screenshot, if the metaphor is chosen from the client's world.
- **Seasonal and campaign pages** (a winter fair, a holiday menu, a launch). A short-lived page can afford one beautiful picture.

## Avoid when

- **Visitors need facts quickly:** prices, opening hours, services, emergency contact. Illustration slows the scan.
- **The client has no illustrator and no budget for one.** Generated or clip-art illustration is worse than a good photograph.
- **The subject is technical or regulated and needs to look exact** (a laboratory, a bank's main site). Use illustration in one section, not as the whole page.
- **The brand already has a photographic identity.** Don't replace it; illustrate one moment at most.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Taken from the illustration's own palette, which is taken from the client's world: the night sky of their town, the greens of their valley, the ink and paper of their trade. A cold scene with one warm accent for the action (complementary contrast pulls the eye). Flat ink-and-paper palettes allow two or three colours plus paper. Shadows on text are tinted to the sky (a blue-tinted shadow on white text over a blue sky), never black. |
| **Type** | Chosen to match how the picture was made. Rounded, friendly display faces for painted children's worlds (Fredoka, Baloo, Nunito at heavy weights); tight-tracked heavy display faces for flat ink line art (tight headline, widely tracked small eyebrow for contrast); light or italic serifs for calm, adult worlds (Cormorant, Fraunces, Newsreader). Body always in a plain readable face. |
| **Layout** | Art-directed: the picture is authored on a fixed reference canvas, and the interface is placed in the picture's quiet areas (sky, ground, a carved band). One unit derived from the canvas scale sizes everything. Separate compositions for landscape and portrait, not one squeezed. |
| **Imagery** | Commissioned illustration: painted plates, ink line art, flat vector, cut paper. Layered (sky, midground, figures, foreground) when anything will move. Sprites cropped from sheets. |
| **Depth** | From the layers: parallax between painted planes, a foreground that overlaps type, a soft dappled shadow over everything. No drop shadows on UI except a hard printed offset where the style is flat ink. |
| **Motion level** | None, subtle or animated. *What moves:* the world's own life (water, grass, clouds, a lantern, a vehicle on a road), layers parting as the camera moves, the interface arriving onto a still scene. Never UI effects pasted on top (glows, glass, particle bursts). |

## Keeping the client's brand in this style

- **The brand palette becomes the illustration's palette.** Brief the illustrator with the brand colours as the inks. The action colour stays the brand accent.
- **Brand type goes on the interface,** not into the picture. If the brand face is a plain sans, it can still carry headlines; let the picture be the expressive part.
- **The logo sits on the scene as an inscription** (on a ledge, a sign, a flag), or in a clear band. It never gets painted into the art where it can't be read.
- **Brand characters and mascots** are the starting point for the world, if they exist. Never invent a mascot the client doesn't have without asking.
- **If the brand is strict and corporate,** keep the illustrated world to one section (the hero or the footer) and let the rest of the page be the brand's normal system.

## Signature moves

### A painted plate that breathes

- **Move:** a still illustration loads instantly, and a short, seamless video loop of the same plate, matched exactly to it, takes over on top. Grass, hair and clouds move because the loop was rendered that way; no script adds motion to the picture.
- **Why it works:** there is no pop when the video starts, because the first frame is the still. Gentle movement says "this is alive" without pulling eyes from the headline.
- **How to build it:** render the loop from the plate itself (with padding at the edges so nothing tears), with the first and last frames identical; 4–8 seconds, muted, `playsinline`. Position the video so its centre lines up exactly with the still at every size (if it was rendered with extra height, offset it by half the extra). The still is a real `<img>`; the video is decorative.
- **Phone:** a smaller file; on slow connections, the still alone.
- **Motion level:** subtle. Reduced motion: no video.
- **When not to use it:** when a matched loop can't be produced. A mismatched overlay looks worse than a still.

### The picture is the canvas

- **Move:** design the whole first screen on one fixed reference canvas, scale the art to cover the window, and size every interface measurement in one unit derived from that scale, so the headline always lands on the same patch of sky.
- **Why it works:** art and type stay locked together like a printed poster; the headline never collides with the subject.
- **How to build it:** art scale = the larger of width over canvas width and height over canvas height. Interface unit u = the smaller of that scale and a height-based cap, so the UI never outgrows a usable size. Every size is a token times u. Clamp the stage's translation so it always covers without letterbox bands. Choose the layout mode by what actually fits (width *and* height, measured in script, written to a data attribute that the CSS keys off), not by width alone: a short wide window and a tall narrow one need different answers. Re-measure on resize, orientation change and after fonts load. Better still, commission the art with a designed empty band for the copy (a stretch of sky, a plain wall), then anchor the art so that band always lands where the text is, re-anchoring at extreme aspect ratios.
- **Phone:** a separate mode: the art becomes a normal block with its object-position chosen so the subject is in view and the headline sits on empty sky. In landscape phones, cap the text column so the subject stays visible beside it.
- **Motion level:** any; this is layout.
- **When not to use it:** content-heavy or long-scrolling pages; absolute text is fragile under translation and user zoom, so keep long copy in normal flow.

### The interface arrives onto a still world

- **Move:** the illustration never animates on load. Only the interface enters: header items rise softly, headline lines slide up out of clip windows, the paragraph rises, and the button is drawn in from its left edge last.
- **Why it works:** a still scene with moving UI feels calm and keeps the picture the hero; the edge wipe makes the button feel drawn by hand.
- **How to build it:** start once fonts are ready and the art has a frame, raced against about a second. Headline lines rise from just over 100% inside clip windows padded generously at the top so ascenders aren't cut, on an arrival curve, 100–150ms apart; the button's clip-path wipe comes last. Set initial states before first paint; if script fails, the page is already finished. Clear inline styles at the end.
- **Phone:** the same order; shorter distances.
- **Motion level:** subtle. Reduced motion: a short fade.
- **When not to use it:** when the scene itself is the animation; then the UI should arrive with it, not after.

### The pointer is a lantern

- **Move:** the illustration is drawn in two states that line up exactly, and the pointer carries a soft-edged patch of the second across the first. Choose the pair from what the place is: the scene by night and with its lamps lit, the pencil drawing and the finished painting, one season and the next, the still picture and the same view with its water and windows moving. The visitor finds the second state a patch at a time.
- **Why it works:** what a visitor uncovers by hand reads as found, not shown. The pair also makes a claim of its own (this place is worth arriving at after dark; there is more under the surface), and seeing both states in one frame makes the comparison without a caption.
- **How to build it:** the mechanism is `motion/pointer-reactive.md`, "The pointer as a lens": the second state stacked over the first and masked by a radial gradient whose centre the loop sets. Three decisions belong to this style.
  - *Which state rests.* The resting state is a finished picture in its own right, with the name and the action readable on it. If it is the darker of the two, keep its main forms legible, so there is something to aim at; a scene that is only black gives no reason to move.
  - *How the patch is carried.* Ease it toward the pointer on a short time constant (`MOTION.md` principle 3), and give the hand an instant answer of some kind, so the lag reads as weight and not as slowness: a small unsmoothed mark at the pointer, a short trail of shrinking patches behind the leader, or the native cursor left visible.
  - *Where it rests.* Park the patch on the main subject at first paint, so the first frame already shows both states and explains the game. Whether it stays or closes when the pointer leaves follows `studies/s17-two-states-one-promise.md`.
- **Phone:** let a finger steer the patch only where the scene is a stage clearly set apart from the scrolling page; elsewhere tie it to scroll progress across the scene, or let it wander slowly on its own. Always state what the place is in visible text; a hidden heading is not enough.
- **Motion level:** animated. Reduced motion: the reveal stays, smoothing and parallax go.
- **When not to use it:** when visitors need facts first, or most come on touch and won't drag. Never as the only way to see the second state: give a keyboard or button path that shows it whole.

### Layers that part around the light

- **Move:** the painted planes shift by different amounts as the patch of light (or the pointer) moves away from the centre, so gaps open and close between them.
- **Why it works:** planes that move differently show new slivers of the picture between foreground shapes, so one flat painting reads as a place with depth. Driving them from the light, not from the raw pointer, keeps the page to one motion system.
- **How to build it:** `motion/pointer-reactive.md`, "Depth that parts as you move", gives the build. Decide each plane's share from the painting: how far it may travel is set by how much spare picture it has beyond the frame, and no plane ever moves further than that, so an edge never shows. Planes that move against each other part most; planes that move the same way by different amounts are calmer. Give the planes a longer time constant than the light (the weighted-layer value in `MOTION.md` principle 3), so they follow it instead of matching it. A wide scene usually needs the sideways axis only. Nav and logo never move.
- **Phone:** driven by scroll progress or parked centred.
- **Motion level:** subtle or animated. Reduced motion: off.
- **When not to use it:** art without separable layers.

### A journey through the picture

- **Move:** a pinned scroll scene plays one continuous camera move through many cut-out illustration layers, each rising at its own speed. A foreground frame (a gate, an arch, a window) rises, frames the next scene, then grows until its opening becomes the new world.
- **Why it works:** layered parallax gives depth; the frame becoming a doorway is a satisfying spatial metaphor for going in.
- **How to build it:** a tall scroll track with a sticky stage. Measure progress with small dead zones at both ends so the scene rests before moving. Key every value at the same few moments (start, a middle point, end) and interpolate with a monotone cubic spline, so motion never pauses at the middle key and never overshoots. All layers start and stop together; only their travel distances differ: that difference is the parallax. Fade each lifting layer's cut edge with a mask that grows with its offset (none at rest), and reveal the inner scene through the frame's opening with a moving soft mask. Split one image into horizontal depth bands along natural seams to fake depth without cutting figures.
- **Phone:** a shorter track (`TOUCH.md` §3); the same choreography in frame-relative units, centred.
- **Motion level:** animated. Reduced motion: no track; one frame frozen at the most telling middle moment, not the first.
- **When not to use it:** pages where the visitor needs information fast. Always pair it with a visible sentence saying what the client does; the scene alone fails the five-second test.

### Line art that draws itself live

- **Move:** in a flat ink style, the moving parts (water, wind, smoke, a road) are drawn in code as stacked wavy lines rebuilt every frame; some filled, some broken partial strokes. The main object rides the main line and tilts with its slope.
- **Why it works:** procedural motion never loops visibly, and an object sitting on real geometry has weight.
- **How to build it:** each line is a sum of two sines at different frequencies and speeds; points every 20 or so design pixels; round caps. Partial lines draw only a fraction of the width, which fakes hand-drawn breaks. Sink the riding object slightly into the line and set its rotation from the line's slope, softened.
- **Phone:** fewer lines; the same look.
- **Motion level:** subtle or animated. Reduced motion: frozen at one moment.
- **When not to use it:** painted or photographic worlds.

### One long take between scenes

- **Move:** a transition between two scenes runs on a single progress value of two seconds or so, and every element has its own slice of it: the ground rises over the first headline, the subject shrinks toward the horizon, new elements slide in, the foreground lifts, the second headline rises "through" the ground.
- **Why it works:** overlapping sub-ranges of one clock read as one camera move with overlapping action, not a series of effects.
- **How to build it:** one in-out eased progress; each element maps its own start and end inside it (a heading appearing between about 40% and 80%, the button last with a slight overshoot). Opacity squared for elements passing "through" something. Trigger from a button or a scroll step, never by trapping the wheel.
- **Starting values (s16):** 1.8–2.2s when a step plays it, or one screen of scroll when it is scrubbed; this sits past the 1–1.8s for a stepped camera (`motion/pinned-scenes-and-scroll-stories.md` technique 9) because the shortest slice, the action's final sixth, needs about a third of a second to be seen as its own move; shorter, the slices collapse into one flash. The continuer (the cover or the incoming scenery) runs from inside the first twentieth to about the last tenth, and the eye follows it across. The old headline is hidden under the cover's front layer, its own fade short and late, a safety and not the exit; chrome that belongs only to the first scene goes in the first third. The old subject shrinks to a fifth to a third of its size on the ground it stood on: smaller it is lost, larger it competes. Foreground pieces enter across the second half on an ease-out from outside the frame. The heading takes about the middle two fifths, starting just before halfway; body copy starts when the heading is four fifths in; the action takes the final sixth, growing from about 0.8 with one overshoot under 5%, the take's only overshoot, so the last thing to move is the thing to press. Each slice starts before the one ahead is four fifths done. Each scene is drawn for a landscape and a portrait frame and fitted whole; a layer with no natural end is extended past the frame by the spare screen plus its own largest movement.
- **Phone:** the same take; portrait composition.
- **Motion level:** animated. Reduced motion: instant cut.
- **When not to use it:** if the second scene holds critical information; it must also be reachable without the take.

### A dappled light over everything

- **Move:** a soft moving shadow (leaves, clouds, water caustics) falls over art and type alike.
- **Why it works:** one shared light unifies separately drawn layers into one place; it costs almost nothing.
- **How to build it:** a tiny canvas (a few dozen pixels across) of stroked curves, stretched a little past the whole frame (low resolution is the blur), multiply-blended at well under half opacity, drifting by a percent or two and rotating by about a degree on slow sines.
- **Phone:** lower opacity.
- **Motion level:** subtle. Reduced motion: still.
- **When not to use it:** dark themes (multiply disappears).

### Keys printed in the same ink

- **Move:** buttons in a flat ink world look like physical keys: a pill with a hard offset base under it in the ink colour, separated by a thin ring of paper colour. Hover presses it down and shortens the base.
- **Why it works:** depth without soft shadows; it reads as a key in a printed game box.
- **How to build it:** two stacked hard box-shadows (a paper-coloured gap ring, then the ink base 5–8px below); hover and press move the pill down by most of that distance and shrink the base to match, over about a quarter second.
- **Phone:** press only; at least 44px tall.
- **Motion level:** subtle.
- **When not to use it:** painted or soft worlds; there a rounded, slightly translucent button tinted from the scene's own colour belongs better.

### A frame that makes it a page

- **Move:** a thick ink frame with rounded corners, inset from the viewport edge, drawn above everything, so the screen feels like a storybook page or a game box.
- **Why it works:** it signals "a made object" at once and gives the composition a boundary.
- **How to build it:** a pseudo-element, 4–8px stroke, inset 10–16px, radius 24–36px, `pointer-events: none`.
- **Phone:** thinner stroke, smaller inset.
- **Motion level:** none.
- **When not to use it:** long scrolling pages, where a fixed frame crops content awkwardly.

### Navigation as an inscription

- **Move:** nav words sit on a band in the picture (a carved lintel, a shop sign, a fence rail), each at a fixed position in the artwork, and the logo sits on a ledge.
- **Why it works:** type on the architecture reads as part of the world, not a layer over it.
- **How to build it:** place baselines using real font metrics measured on a canvas, never closer than about 16px to the screen edge. Link size clamped. Links get padding with an equal negative margin so tap targets reach 24px or more without moving the text. Legibility over bright art comes from a soft halo shadow in the scene's light colour. Keep hover and focus states.
- **Phone:** lift the links off the artwork into a single centred row above it.
- **Motion level:** none; nav never moves with parallax.
- **When not to use it:** sites with more than five or six links.

### The visitor's input grows the world

- **Move:** the visitor types and their word becomes the picture: set large in the centre, with the brand's motif growing out of every letter (vines, icing, rivets, constellations). Each key has a verb: a letter grows, space finishes the word with a flourish, backspace withers, enter clears. They can export the result.
- **Why it works:** instant authorship; the visitor's word becomes the hero image. A four-verb grammar is learnt in seconds. An export is a shareable thing that carries the brand.
- **How to build it:** size the word as the smaller of a share of the height and a share of the width over its measured width; wrap with a binary search when a phrase grows too long. Glide letters and size toward targets so the word re-flows smoothly. Make the drawing feel hand-made with a "boil": every 100–150ms each element jumps to a tiny new offset and rotation, hashed from its id and the time step so it's deterministic. Weave stems over and under letters. One seed per word so its letters share a character. Cap extra elements so cost stays bounded. On phones, mirror a hidden real text field (16px font) and diff its value on each input event; key events don't fire reliably on mobile keyboards.
- **Phone:** a "tap to type" hint; the scene follows the visual viewport so it stays above the keyboard.
- **Motion level:** animated. Reduced motion: no boil; growth shown finished; typing still instant.
- **When not to use it:** when the visitor came for information. Suits campaigns, launches, gift tools. Echo the typed text in a live region for screen readers.

### One object tells the joke

- **Move:** on small pages (a 404, a thank-you, a coming-soon), one illustrated object from the client's world sits behind the message, and two tiny decorations float at the corners of the title.
- **Why it works:** the illustration carries the personality; the small floaters add life for almost nothing.
- **How to build it:** the illustration as a contained background behind the heading; decorations bob a few pixels and rotate a few degrees over 4–5 seconds, with offset delays so they never sync, and a white drop-shadow acting as a sticker outline. Always pair with two or three real destinations (`sections/20-error-404.md`).
- **Phone:** the illustration grows to nearly full width behind the message.
- **Motion level:** subtle. Reduced motion: still.
- **When not to use it:** formal brands.

### Scenes on a giant wheel

- **Move:** each variant or step (four flavours, three seasons, the stages of a process) is a full-screen scene mounted on a huge invisible wheel whose centre sits far below the screen. Changing variant turns the wheel one step: the old scene swings away in a wide arc, the new one swings in, overshoots a little and settles.
- **Why it works:** one big physical swing makes a variant change feel like an event, and the same wheel can drive the scroll story too, so the page has one physics.
- **How to build it:** a circle several viewport widths across, centred horizontally with its top at the screen top; scenes in equal angular slots (repeat the set to fill the circle). Rotate a little past the target with an ease-in, then settle back with a soft spring, well under two seconds in all. Lock input for the duration of the swing. Panels can be cropped from one artwork with an empty middle so the product sits between the halves.
- **Phone:** the same swing, a smaller wheel relative to height; swipe or buttons change variant.
- **Motion level:** animated. Reduced motion: a crossfade or instant swap.
- **When not to use it:** more than about six variants; pages where the visitor compares variants side by side.

### Drawn seams between scenes

- **Move:** stacked illustrated sections are joined by a drawn band that straddles the seam (the floor of the upper scene over the ceiling of the lower, roots over a cellar, a hedge over a lane), never by a gradient fade. One continuous element (a stream, a path, a string of lights) can run through every scene and through openings in the bands.
- **Why it works:** the page reads as one continuous place the visitor descends through, not a stack of pictures.
- **How to build it:** a zero-height seam element between sections, layered above both, holding a full-width transparent band image shifted up by half its height so it sits on the join. Paint every scene's top and bottom edge in the page colour so any gap is invisible. Place any effects over a picture in percentages of the picture box so they stay aligned.
- **Phone:** the same bands, scaled with the width; fewer overlay effects.
- **Motion level:** none (the seams are drawing); subtle or animated for the running element. Reduced motion: the element still.
- **When not to use it:** pages of mixed photographic and illustrated sections.

### The world opens its doors

- **Move:** the first screen opens on one flat closed object from the client's world (a shop front, a barn door, a book cover, a theatre curtain) split at its centre seam. After a short hold the halves slide apart and the full scene behind unfolds into place.
- **Why it works:** the load becomes a "come in" gesture, and the closed object names the place before the scene appears.
- **How to build it:** a hold of a fraction of a second, then the halves move with a slow start and a steady pace until gone, in about a second. Clip the revealed scene to the window between the halves. Cut the scene into a few vertical strips that start packed toward the centre and spread to their true places as the doors open. Size the scene plate for the worst case across the whole animation and mirror the image slightly past its edges for the outer strips.
- **Phone:** the same opening on a portrait-composed front; under a second.
- **Motion level:** animated. Reduced motion: the scene shown open.
- **When not to use it:** repeat visits (show it once per session); clients whose visitors want facts at once. Never hold back the content behind it.

### A signature under the heading

- **Move:** a stiff, tall display heading in which the client speaks in the first person ("Hello, I'm…", "We're the…") is signed off by their name in handwriting, hanging off the heading's lower right corner and slightly tilted.
- **Why it works:** the contrast between rigid type and a loose hand gives a personal sign-off; it turns a heading into a greeting.
- **How to build it:** the signature placed inside the heading box, offset just below and past its right edge, rotated a degree or so, at slightly reduced opacity. A real signature or a script face chosen with the client; mark it decorative if the name is already in text.
- **Phone:** smaller and tucked inside the right edge so it never causes sideways scroll.
- **Motion level:** none, or subtle: the signature writes itself with a left-to-right clip wipe.
- **When not to use it:** large institutions with no single person or character to speak for them.

## How it turns into slop

- **The stock version:** a cream page, a lamplit painted cottage or a cartoon mascot nobody commissioned, a serif italic headline, "Once upon a time…" copy, floating sparkles, and no sentence that says what the client does. Warm, bookish and child-facing subjects drift to cream, serif italic and lamplight by default; treat that palette as already spent (`DIRECTIONS.md` §1).
- **Other tells:** generated illustration with inconsistent line weight and melted details; a picture from a different world than the client's (a fairy-tale castle for a dentist); glass panels and glows pasted over a painting; every element floating and bobbing.
- **Checks that catch it:**
  - Cover the logo. Is the picture recognisably the client's world (their town, their product, their trade)?
  - Five-second test: does a stranger know what the client does without scrolling?
  - Is the illustration commissioned or carefully made to one consistent hand? If not, use photography.
  - Is there any interface effect (glow, glass, gradient border) that the picture's medium couldn't produce? Remove it.
  - Does the reduced-motion version freeze on the most telling frame, not the first?
  - Does the phone get its own composition, with the subject in view and text on empty sky?

## Phone

- **A separate portrait composition,** authored, not cropped from landscape: the subject placed in the upper or lower half, the headline on empty sky, the action reachable by thumb.
- **Pointer effects become scroll or self-running:** the carried patch follows scroll or wanders; parallax follows scroll; typed toys use a hidden real input.
- **Pinned journeys get shorter tracks** (`TOUCH.md` §3), or step on tap.
- **Loops and canvases pause off screen;** canvas resolution capped at a device pixel ratio of 2; fewer procedural lines.
- **Check at 360, 390, 430 and landscape:** the subject is never cut, no text under 12px, every link at least 24px tall (44px for the main action), no sideways scroll.
