# Skeuomorphism and tactile objects

The interface borrows a real object from the client's world and keeps its behaviour, not just its look. A card has thickness and a back. Doors swing on hinges and press in before they open. Paper has grain and a printed emboss. A shelf holds the catalogue, and pulling an item off it unfolds it. Foil catches light as it moves. The idea is that the object's physics *is* the explanation: you already know how a drawer, a sleeve or a hanging cloth behaves, so you know how this part of the page works without being told.

The test for every skeuomorphic choice is simple: does the object come from the client's world, and does its behaviour match what the visitor is doing? A drawer of type cases for a letterpress studio, yes. Leather stitching on a calendar app, no. Faked texture with no behaviour behind it is decoration, and it is the version this style is rightly mocked for.

## Suits, and why

- **Craft and making businesses** (a bookbinder, a print studio, an architect, a tailor, a furniture maker). The page can be made of their materials and handled like their work.
- **Products that are physical objects with a thin, precious form** (bank cards, membership cards, records, books, tickets, prints). Thickness, edge and back face make the object real on screen.
- **Collections and catalogues that are physically stored** (a record shop, a library, a museum archive, a wine cellar). Shelves, spines and drawers explain browsing.
- **Studios showing craft** through one handled object (a textile printer's cloth, a sign maker's label, a poster printer's sheet) instead of a portfolio grid.
- **Finance and software that want a human, attentive face,** shown through a real filmed hand or object rather than a render.

## Avoid when

- **The metaphor is borrowed from outside the client's world.** That's the classic failure: wood grain on a notes app.
- **Speed matters more than delight** (a clinic booking, a daily-use tool). Anticipation and unfolding cost time on every visit.
- **Catalogues of thousands.** Physical metaphors don't scale to search; give the shelf a search and a list view, or choose another style.
- **The materials can't be produced to a high standard.** Cheap texture is worse than none. Real photography, real scans or careful shading only.
- **The audience includes many low-vision visitors** and the key signals (embossed marks, paper-on-paper) are low in contrast. Keep a readable version of every signal.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Taken from the real materials: paper whites with warmth (L 0.93–0.97, slight yellow or grey), card stock colours, metal greys with a hue, foil restricted to a narrow band around the brand hue. Shadows warm-tinted to the room or the paper, never neutral black. Ink colours for text. |
| **Type** | What would be printed or stamped on the object: a book serif for paper and print (Source Serif, Newsreader, Libre Caslon), a grotesk for modern cards and packaging, monospace only for numbers that are embossed or typed on the real thing (card numbers, catalogue numbers). |
| **Layout** | The object sets the layout. A photographed room or surface is placed on a fixed design canvas so elements lock to it; the visible crop of that canvas becomes the layout box on each screen. Flat interface (nav, captions, buttons) stays minimal and sits on or beside the object. |
| **Imagery** | Real photographs of rooms, surfaces and hands; scans of real paper; filmed objects; careful shading for materials (foil, metal, cloth). Deterministic small imperfections (a lean, a height difference) so rows look handmade but stable. |
| **Depth** | Physical: thickness drawn as edges, shade gradients that darken toward a hinge or fold, contact shadows, light from one consistent side. Grain multiplied over paper faces. |
| **Motion level** | Animated or subtle. *What moves:* objects behaving as their real versions do: turning to show their edge and back, swinging on hinges with anticipation and overshoot, unfolding from where they were stored, draping and settling, catching light. Nothing moves in a way the real object couldn't. |

## Keeping the client's brand in this style

- **The brand's own materials are the style.** Their paper stock, their card finish, their packaging, their shop interior. Photograph or scan them; don't use stock textures.
- **Foil and sheen stay within the brand hue.** An iridescent effect limited to a narrow range around the brand colour reads as theirs; a full rainbow reads as generic holographic.
- **The logo can be embossed or debossed,** tone on tone, but a readable ink version must also be on the screen.
- **Brand type goes where printing goes:** on the object's face, as it would be printed in reality. Interface labels can use the brand's sans.
- **Brand colours become the room or the surface** only if the client's real space or packaging is that colour. Otherwise they go on the printed parts.

## Signature moves

### Thickness, edge and back

- **Move:** a thin object (a card, a ticket, a tile) is drawn with real thickness: a front, a slim edge in its own colour, and a back face with its own content. When it turns, the edge catches and the back appears.
- **Why it works:** the eye reads mass and material from an edge, not from a picture. A card with a metal rim feels premium before anything is said.
- **How to build it:** stack a handful of parallel layers a pixel or so apart in depth; the middle layers in the edge colour (a neutral grey reads as metal, the stock colour as paper); front and back each hide their reverse side. The back can reuse the front's image heavily blurred and slightly enlarged so it reads as the reverse of the same object; numbers on the back in a monospace to imitate embossing. Size the object from width and height together (a linear function of width, scaled down when the viewport is short, then clamped between a minimum and maximum) so short laptop screens shrink it before it collides with copy. A long perspective (well over 1000px) avoids fisheye. If several objects turn on a loop, let each one dwell face-on: reshape progress with a steep power curve near each whole step so the loop pauses readably without timers.
- **Phone:** the same object, smaller; turning is driven by a swipe or by scroll, never by tilt sensors.
- **Motion level:** animated or subtle.
- **When not to use it:** objects that aren't thin slabs; many at once, since cost multiplies.

### Anticipation before, overshoot after

- **Move:** a hinged object (doors, a lid, a cover, a drawer front) pushes in slightly before it swings open, and closes a little past shut before springing back.
- **Why it works:** the small reverse movement tells the eye that force was applied. It's the difference between a picture of a door and a door.
- **How to build it:** open: press in a degree or two the wrong way over 200–300ms (in-out curve), then swing to the open angle over about half a second on a fast-start curve that covers half the travel in the first quarter. Close: an accelerating curve of 300–450ms to a degree or two past shut, then a short spring back (under 200ms). Shade each face with a gradient that darkens toward the free edge in proportion to the angle, capped well short of black. A thin strip stood at the free edge shows the material's thickness mid-swing. Light inside fades up on its own curve, a beat after the swing starts. Every new click cancels the tween in flight, so rapid clicks never fight.
- **Phone:** identical, on tap; hit areas enlarged with padding (and equal negative margin so layout doesn't move).
- **Motion level:** animated. Subtle drops the anticipation and keeps a soft settle.
- **When not to use it:** frequent, utilitarian toggles. The wind-up becomes friction on repeat.

### Size the reveal by the gap you want

- **Move:** for any perspective reveal (doors parting, a lid lifting, a cover opening), decide how big the opening should look on screen, then solve for the angle.
- **Why it works:** a fixed angle gives a sliver on a wide screen and a chasm on a phone. Solving for the gap keeps the reveal consistent everywhere.
- **How to build it:** set the target gap as a share of the viewport width, clamped to a pixel minimum and maximum. Step through candidate angles in small increments, from a shallow opening to a wide one, and take the first whose projected gap reaches the target. Narrow screens end up with a wider angle; that is correct. Recompute on resize.
- **Phone:** this is what makes the phone version work.
- **Motion level:** any reveal.
- **When not to use it:** never; it's a general rule for perspective reveals.

### The interface inside a real place

- **Move:** put the catalogue inside a photograph of a real space: items as spines on a shelf, objects on a wall, things on a table. Pulling one makes it rise from exactly where it sat and unfold.
- **Why it works:** the spatial metaphor explains browsing without instructions, and unfolding from the clicked item gives object permanence: the visitor knows where it came from and where it will go back.
- **How to build it:** lay the photograph on a fixed design canvas scaled to cover (scale = the larger of the two ratios) and place every element in canvas pixels so it stays locked to the photo. Compute which part of the canvas is visible and treat that crop as the layout box: the number of items shown is the visible shelf width divided by the item pitch. The opened item starts squeezed to its stored size and darkened, then unfolds over most of a second on a soft ease-out; its parts reveal in sequence after it lands. Closing waits for its text to fade first, then folds back faster. Items are real buttons named for what they are, lifting a little on hover or focus. The room never recolours on selection; restraint keeps the photograph believable.
- **Phone:** the crop shows fewer items; secondary blocks hide below a set visible width; swipe moves along the shelf.
- **Motion level:** animated; subtle keeps the lift and makes the unfold a quick fade.
- **When not to use it:** catalogues of thousands, and any client without a real space worth photographing.

### One object you can grab

- **Move:** the hero is a single physical object from the client's craft (a printed cloth, a flag, a label, a garment, a poster) that the visitor can grab anywhere and pull. On release it falls back and settles. The headline dares them to touch it.
- **Why it works:** the interaction is the portfolio: it proves skill directly. The dare removes the "what do I do?" problem.
- **How to build it:** a point grid with Verlet integration and several sub-steps per frame, structural, diagonal and bend links, and tethers that stop any point stretching more than a few percent past its rest distance from the pins. Run a few hundred warm-up steps before the first frame so it appears already hanging, never flat. Grab picks the nearest point (favouring points nearer the camera), keeps its offset from the pointer, and carries neighbours with a smooth falloff. Pins slightly uneven (a few degrees of roll) so it hangs believably. Physics runs on a fixed timestep, not the frame rate. A styled still (the same image, tilted and shadowed) shows if graphics fail or the context is lost.
- **Phone:** block the browser's default touch only when the finger lands on the object, and only block moves while dragging; everywhere else the page scrolls. The canvas carries a label saying what it shows and that it can be pulled.
- **Motion level:** animated. Under reduced motion, wind and idle sway are off; grabbing still works.
- **When not to use it:** serious, conservative subjects, or an object with nothing to do with the brand.

### Material that catches the light

- **Move:** foil, metal or gloss shaded so highlights travel across the surface as it moves or as the pointer moves, instead of a flat image of a shiny thing.
- **Why it works:** travelling highlights are how the eye reads material. Limiting colour shift to the brand's hue range keeps it theirs.
- **How to build it:** reflections of a few soft rectangular "studio lights" (a sharp key, a strip, side and fill), shading in linear light, gloss reduced on bright printed areas, highlights rolled off softly above about 80% so they don't clip. For a cheaper flat version: a metallic gradient panel with a blurred light streak that follows the pointer between 20% and 80% of its width.
- **Phone:** drive the highlight from scroll progress or a slow idle sweep.
- **Motion level:** animated or subtle.
- **When not to use it:** more than one shiny object on a page. It is heavy, and two compete.

### A filmed object that faces you

- **Move:** a real object held in a real hand, filmed turning, turns to face the pointer. It is footage, not a model.
- **Why it works:** a hand is instantly human, and an object that follows you feels attentive. Real footage has a quality renders struggle to match.
- **How to build it:** film the object rotating once from one side to the other on a flat green or black ground. Key it live (alpha from how far green exceeds the other channels, with spill pulled down) or film on black and screen-blend. Play once off-screen and cache its frames (a few dozen is enough for one turn); the pointer's x then picks the frame, with the centre of the screen mapped to the face-on frame. Ease the pose toward the target quickly enough to feel attentive, slowly enough to feel like a hand; never crossfade between frames. A still shows until frames are ready.
- **Phone:** a virtual pointer drifts on two slow sine waves (wide horizontally, shallower vertically) before the first touch and after a few seconds idle; dragging across the object turns it directly.
- **Motion level:** animated.
- **When not to use it:** without a clean filmed source. Under reduced motion, the face-on still.

### A range hung edge-on

- **Move:** products hang side-on in one row, like garments on a rail or boards in a rack. Pointing at one swings it round to face the visitor while its neighbours part to make room. It stays faced until the pointer leaves the whole row.
- **Why it works:** edge-on items fit a whole range into one line, and the swing is the browse: each look is a reveal. Holding the last faced item stops the row flickering as the pointer crosses gaps.
- **How to build it:** each item gets its own perspective so each has its own vanishing point; it rotates around its hanging point near the top, from steeply edge-on (60–80°) to face-on. Edge-on items are slightly dimmed and shadowed less; the faced one is full brightness with a deeper shadow. Neighbours slide apart by about half an item's width. The leave handler sits on the whole row, not each item. Arrow keys move the faced item; Enter opens it.
- **Phone:** swipe along the row; the centred item faces you and the rest stay edge-on.
- **Motion level:** animated; subtle shows all items at a slight angle and swaps the faced one with a short fade.
- **When not to use it:** products that are unreadable from the side and more than a dozen or so items.

### A hand running along the shelf

- **Move:** items standing on edge in a row (books, records, boxes, tiles) rise in a smooth wave as the pointer passes over them, the nearest highest, neighbours tapering, each on its own spring, like a hand running along a shelf.
- **Why it works:** the wave makes a dense row feel touchable and tells the visitor which item they are over without a hover box. Per-item springs make the motion organic, not mechanical.
- **How to build it:** each frame, measure every item's distance to the pointer, weighting horizontal distance more than vertical; a bell-shaped falloff gives the target lift (radius a few items wide). Each item springs toward its target independently, with a slight forward move as well as the lift. Clicking opens the item in place, from where it stands.
- **Phone:** a drag along the row produces the same wave under the finger; a tap opens.
- **Motion level:** animated; subtle lifts only the focused or tapped item.
- **When not to use it:** when the items must be compared side by side, and for rows longer than the screen can show without scrolling.

### A surface that tears and heals

- **Move:** an image behaves like a sheet of the client's material (paper, canvas, fabric) and the visitor can tear or pierce it to see what is underneath. Each tear shows the material's thickness at its edge, and heals back after a few seconds.
- **Why it works:** thickness at the edge (a fibrous core, a lifted lip, a shadow) is what convinces the eye that the sheet is real. Healing means play never ruins the composition.
- **How to build it:** a shader composites the top image, the image beneath and a hole field built from recent pointer marks, each mark growing quickly and shrinking over a few seconds. Draw an off-white fibrous band at the edge, darken a narrow lip just outside it and shade the underneath image darker near the rim. An object can drape over the edge from inside for depth. Cap the number of live marks.
- **Phone:** tear on drag over the image only; a single tear opens once by itself when the image enters view.
- **Motion level:** animated.
- **When not to use it:** when the material isn't from the client's world, or when the image on top is the message and must stay whole. Under reduced motion, show a single designed tear, held still.

### Seeded imperfection

- **Move:** rows of physical things vary slightly, the same way on every visit: spines of different heights, a small lean, pins at uneven heights, featured items spread through plain ones.
- **Why it works:** perfect repetition reads as digital; small, fixed variation reads as handmade but cared for.
- **How to build it:** a seeded random per item: heights within about ±5%, lean within about ±1°, a few degrees of roll on hanging things. Text colour on each item chosen by the luminance of its own colour so labels always pass.
- **Phone:** same.
- **Motion level:** none needed.
- **When not to use it:** data and anything that must be compared precisely.

### Paper that has a surface

- **Move:** paper faces carry a fine grain and slightly different light on each panel, as if lit from one window.
- **Why it works:** grain and directional light are what separate paper from a flat colour.
- **How to build it:** a turbulence or scanned grain tile multiplied over the face at 20–35%; each panel's gradient slightly different so the light reads as coming from one side; warm-tinted shadows. Grain sits on a fixed, pointer-events-none layer, never over body text at full strength.
- **Phone:** a smaller grain tile; check text contrast on the grain.
- **Motion level:** none.
- **When not to use it:** if the client has nothing to do with paper or print.

## How it turns into slop

The stock version: leather and stitching on a notes app, wood grain behind a calendar, a glossy fake-3D button with a drop shadow, a stock "old paper" texture under everything, and none of it behaving like the thing it imitates.

Checks that catch it:
- **Is the material from the client's world?** Name where it comes from: their stock, their shop, their product.
- **Does it behave?** If the object only looks real and never acts real (no edge, no hinge, no weight), drop the costume.
- **Is the texture real?** Scanned or photographed, at production quality. No library textures.
- **Is every signal readable without the effect?** Embossed logo has an ink twin; paper-on-paper labels pass contrast.
- **Does the physics finish?** Rapid clicks don't fight, the object always settles, nothing gets stuck half open.
- **One hero object.** Several physical toys on one page dilute all of them.

## Phone

- **Every handled object works with a thumb:** grab only on the object, page scrolls everywhere else; hinged objects open on tap.
- **Pointer-driven turning and light become idle drift, scroll-driven, or swipe-driven.** Never tilt sensors as the default.
- **Reveals are solved for the phone's width** (the gap rule), and photographed scenes use the visible crop as the layout box.
- **Weight:** cap canvas resolution at 1.5–2× device pixels, cache fewer frames, pause off screen and when the tab is hidden.
- **Check at 360, 390 and 430 wide and in landscape.** Landscape phones often need their own unit formula (based on height) for photographed scenes.
- **Text floors** of 12px or more on anything scaled with a scene; tap targets 44px.
- **Reduced motion:** instant states (doors open or closed, items unfolded), no wind or idle sway, objects already landed; every control still works.
