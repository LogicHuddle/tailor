# s19: Wander a large body as one object: sphere, spiral, wall or endless zoom, light to load, with a plain list beside it

## 1. The idea

A large body of work or stock is drawn as one object the visitor can turn, push or travel through, so its size and character are felt in a glance, any piece is one gesture away, and nobody has to page through it to know what is there.

## 2. How the parts fit

There are seven parts, and each does one job for that idea.

- **The body** is one shape that holds every item: a globe, a path, a wall, a tunnel, a ribbon or rings. It is the first thing read, before any single piece.
- **The pose** is one or two numbers (a turn and a tilt, a pan across and down, a distance along a path, a depth). Every item's place, size, shade and stacking is computed from it.
- **The anchor** is the name and one line saying what this is, fixed inside or against the body, so the first screen is not only a toy.
- **Steering and choosing** are kept apart: one gesture moves the body, a different one picks a piece.
- **The closer levels** (a flat browse view, then one piece in focus) are the same layout seen nearer, so every item keeps its neighbours on the way in and out.
- **The budget** keeps the first paint to a handful of requests and pays for sharpness, video and decoding only where the visitor is looking.
- **The plain list** is the same items in ordinary markup, visible from the first paint, opening the same detail.

What breaks when a part is missing: without one body the page is a grid with decoration. Without a single pose, inputs fight and the idle motion jumps when a hand takes over. Without the anchor, a visitor cannot say what the page is for after five seconds. Without the split between steering and choosing, every attempt to pick a piece moves it away. Without shared neighbours across levels, zooming in feels like a page change and the place is lost. Without the budget, the body is a loading bar followed by a slow phone. Without the list, anyone who came for one item, or who cannot drag, has nothing.

This differs from a ring or a rail (`s08-range-ring-arc.md`, `s10-walk-past-things.md`) in one way that decides most of the craft: **there is no front spot.** The body never settles on a whole item. It rests wherever it was left, and a piece is chosen by pointing at it. Two forms are watched, not steered: a ribbon the page's scroll carries past the visitor into the flat view, and rings that turn by the clock around a figure. The pose is still one number (scroll progress, or time), still no piece is crowned, and the list still holds the set.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Draw the whole set as one shape with a clear silhouette, and let the shape come from the subject where it honestly can | A single outline is read in one fixation and remembered as "a ball of them", "a coil of them". Count is felt without counting. A shape with a reason (a thing that is turned, wound, hung or entered) makes the container say something a grid cannot. |
| The body rests anywhere and never snaps to an item | With dozens of pieces no one piece is the subject, so a settle that crowns one is false emphasis, and it fights a visitor who is aiming at a neighbour. Free rest also means a fling costs nothing: there is no "wrong" landing. |
| Steering and choosing use different zones or different gestures | A pointer that turns and selects with one gesture makes its own target drift. Giving the rim (or a drag, or the wheel) to steering and the middle (or a still press) to choosing removes the conflict at its cause, so hover can be generous. |
| Every level is the same layout at a different distance | The eye tracks an object through a continuous change but not through a cut. When each item moves from its place in the body to its place in the flat view, with the same neighbours, the visitor's memory of "it was near the green one" still holds. A body that is a show hands over piece by piece, each landing as it leaves, so the eye never loses one (`motion/pinned-scenes-and-scroll-stories.md` §8). |
| The far side and the rim recede into the ground colour, never into blur | Distance in air looks like fading toward the background, so the overlay takes the page's own ground, pale or dark (the overlay itself is in `sections/10-gallery-and-portfolio.md`, "The whole body as one object"). Near pieces keep full contrast, and dozens of soft pictures don't compete with the anchor as blurred ones would. |
| The loop's join is hidden where pieces are already invisible | A loop is believed only while nothing pops. Putting the wrap inside a fade, off screen, or behind the pole makes the set feel continuous, and a continuous set feels large. |
| Type is placed in the body's space, or the body dissolves before it reaches the type | Moving pictures crossing static text at full strength make neither readable. Either the line lives inside the body and pieces pass around it in depth, or a fade band keeps a clear floor for it. Each gives the motion a still thing to be measured against. |
| Idle motion is slow enough to pick from, and it yields | A piece that moves more than about its own width in a second cannot be reliably pressed. A drift that stops or thins when the pointer arrives shows the body is alive without taking the target away. Neighbouring rings turn opposite ways at one on-screen speed: with opposed motion the eye follows each ring as its own track; turning one way, the diagram fuses into a single wide rotating field, the kind of motion `MOTION.md` principle 11 limits. |
| The first paint spends few requests; sharpness arrives by nearness | The body's promise is "all of it, at once". One request per item breaks that promise on a slow connection, piece by piece. A few shared sheets land together, and larger files are owed only to what is in front or ahead. |
| Only what faces the visitor is decoded, played or drawn | Half of any closed body faces away and most of a wall is off screen. Stopping work there halves the cost with no visible change, which is what lets a phone hold the frame rate. |
| A finite, countable view of the set is always one visible control away | Endless tiling and looping make a set feel bigger than it is, which is pleasant and slightly untrue. The list restores the truth (exactly these, this many), serves keyboards and screen readers, and catches the visitor who wants one thing. A figure standing for more than is drawn is the same promise the other way round: the number is the client's real one and every piece shown is a true sample of it. |
| Any state that takes the wheel or the touch has a visible way out | Capturing scroll is only fair when leaving is obvious. A button on screen, Escape, and a list that never needed the capture mean nobody is held inside the body. |

## 4. Craft

Starting values. Each is a place to begin, with what moves it.

### Choosing the form

| Form | Holds | Choose it when |
|---|---|---|
| **Globe**: flat pieces on a sphere, curved tiles covering one, or a flat lattice projected onto a ball | 12–35 as separate pieces; 40 to several hundred as a projected lattice | The amount is the point and no order matters. Separate pieces suit work worth recognising one by one; the projected lattice suits many small, similar things. |
| **Path**: small tiles flowing along a spiral or another smooth curve | 20–40 small tiles | The pieces are glanced at, not studied, and the subject has a winding or turning form of its own. |
| **Wall**: a plane larger than the screen, as a free-panned lattice or as drifting columns | Dozens to hundreds on a lattice; any number behind drifting columns | Visitors will scan as they would a table of things. Drifting columns are a backdrop, never the browser. |
| **Tunnel**: an endless zoom where each picture's middle is the next | 12–40 pictures made for it | The subject is a real journey from outside to inside and the pictures can be produced to match exactly. |
| **Ribbon**: one strip of previews on a fixed path that passes the visitor and lands in a grid | 6–12, as many as the grid shows on one screen | The work moves and the opener has to prove it. Scroll is the only steering. |
| **Rings**: real portraits or pieces on three or four concentric rings around a real count | 8–12 shown, standing for the figure | The claim is a number of people or things too large to draw, and true samples exist. |

A row with a centre (a shelf, a drum, a bowl) has a front spot, so it is not this move: see `motion/carousels-and-sliders.md` §13 and `s10-walk-past-things.md`. Below about a dozen a steered body is sparse and shows its loop: use a ring or a rail (s08, s10). The ribbon and the rings are the exceptions: one lands in a grid, the other stands for a figure. Above a few hundred, lead with search and the list.

### Frame and units

- **Size the body from the shorter screen side:** a radius of 35–45% of it. At 45% the diameter is nine-tenths of that side, which leaves a clear margin all round so the silhouette is whole. At 35% about a third of the height is left for a line of copy and a control row. Move down the range as chrome is added.
- **Cap and floor by the piece, not by pixels of radius.** Stop the radius growing once the front piece would pass about a quarter of the screen width, where it stops being one of many. Stop it shrinking once pieces would fall under the tap size.
- **Perspective distance** about two and a half radii on desktop. Shorter and near pieces balloon; longer and the body flattens into a disc. On phones use four or more, because the body already fills the width.
- **Tilt the rest pose 3–12°** so the equator is an ellipse and not a line; a body seen dead level hides its own depth.
- **A tunnel picture is square, its side the larger screen side** at the start of each step, so it covers in portrait and in landscape.

### Density, facing and piece size

- **Pieces on a sphere cover 15–25% of its surface.** Less reads as scattered dots; more and near pieces hide each other and the central line. Piece width is then the radius × √(coverage × 12.6 ÷ (count × height-to-width)): for twenty 3:2 pieces, about 0.38–0.48 of the radius.
- **Facing the camera or facing outward.** Pieces that always face the camera stay undistorted, which suits few pieces, mixed formats and moving previews; the body then reads as a cloud, so depth shade must do all the work. Pieces that face outward foreshorten at the sides, which gives the volume for free and suits many stills around a central line. Seen from behind, an outward-facing piece is mirrored: shade it to near the ground colour or hide it, and never let mirrored lettering be read.
- **A projected lattice:** choose the columns across the ball first, six to ten. Under six it reads as a row; over ten the middle pieces drop below a recognisable size on a laptop. The visible arc is about three radii (the rim has faded before the edge), so pitch is three radii ÷ columns. Row pitch is the pieces' own proportion plus about a fifth of air.
- **Lattice period:** columns = √(count × column pitch ÷ row pitch), then rows to fit. The repeat block is then square on screen, so a repeated piece is equally far away in every direction, and a filtered subset still tiles without holes. A cell's content is its index wrapped by that period, so the plane has no edge and no copy is "the first".
- **Keep the visible slots at or under the size of the set** where possible. When a filter cuts the set below that, repeats are tolerable in the body only because the list and a count say what really exists.
- **Shuffle once, by a fixed seed,** and order sheet cells so neighbours never share a picture. A stable order means a piece is where the visitor left it.
- **On a path,** a tile is about half the gap between turns and about half the spacing along the curve, so every tile stands clear. Two to four turns (fewer is a ring, more and the inner tiles fall under tap size) puts the gap at a quarter to a half of the radius and the tile at 12–25% of it. Count = path length ÷ twice the tile side. End the curve before its radius falls under one tile, or the middle knots.
- **Keep true relative size when size is a fact** (things of one kind shot at one scale). Otherwise fit each piece by its longer side and keep its format.

### Depth and edges

The flat depth overlay and the near fade are in `sections/10-gallery-and-portfolio.md`, "The whole body as one object". This study adds:

- **The overlay is the ground colour,** so on a light page pieces recede to paper, not to black. Brightness runs from 0.1–0.2 at the far pole (quiet, but still pieces) to 1 at the front, on a curve a little above linear so the sides stay legible.
- **An open body keeps its far side visible** at that low brightness, since far pieces are what make it a volume. A body tiled solid hides back faces and lets the page show through the gaps.
- **Fade the rim** over the last fifth or so of the visible angle, so the outline is soft and nothing is sliced by an edge.
- **Near fade:** a piece drawn at more than about two and a half to three times its rest size fades out, since past that one piece covers the anchor.
- **One grounding shadow for the body, not one per piece:** a soft ellipse 70–85% of the body's width, thin, centred just under it, at 10–20% ink (the low end on a pale ground). A ball touches its floor over less than its width, so a full-width shadow reads as a plate. It fades out when the view goes flat.
- **A floor for type:** where a large word sits at the bottom edge, a fade to the page colour over the lower third to half of the screen, near-solid before the word's cap line, so pieces dissolve instead of meeting letters.

### The anchor

- **Inside a globe** (the counter-rotated line is in "The whole body as one object"): push it toward the camera by 0.55–0.65 of the radius. At that depth about a fifth of the pieces can pass in front. Further forward none do and the line looks pasted on; further back it is covered half the time.
- **Position that line by layout** (margins, an inner wrapper). The script owns the line's transform, so a centring transform placed there is overwritten on the first frame.
- **Against a path or wall:** one word fitted to the width by measuring it after fonts load (with a short failsafe), capped so the body's centre and inner turns stay clear above it. Short names only; a long one fits by shrinking to nothing.
- **Always on the first screen:** the name, one line of what this is, and the list control. A body alone is a puzzle.

### The pose and input

One pose, every input, in the page's single loop, with the frame cap of `motion/carousels-and-sliders.md` §1 and the radius-scaled turn gain of §17. What this move adds:

- **No snap.** Release coasts with a time constant of 0.25–0.4 s and stops where it stops. Shorter and the body feels geared to the hand; longer and it turns on after the eye has chosen. Zero any speed too small to see, so the loop can sleep. Renormalise a looped position by whole loops once it wanders a few loops from zero, so long sessions keep their precision.
- **Tilt is clamped** to about ±30° around the rest tilt. Past that the poles present themselves, where pieces are edge-on or bunch.
- **A push, not a step, for wheel and keys on a path or tunnel:** each event adds to a pending push, fed in with a time constant of 0.08–0.15 s (quick enough to feel caused, slow enough to hide wheel steps), then the idle drift resumes. Clamp one wheel event to about three ordinary notches (near 300px); anything larger in a single event is a free-spinning wheel, and unclamped it throws the visitor round the loop.
- **Arrow keys move one pitch** on a lattice and a fixed push on a path; Space pauses a drift. Keys act only while the body has focus, so other controls keep theirs.
- **On a page that scrolls,** the wheel belongs to the page. The body may answer without capturing: page scroll adds a spin that decays like a coast, or a short extra scroll of 10–20% of a screen (enough to feel, too short to be a dead stretch) moves the camera forward by 10–15% of the radius, short of the near fade.

### Steering and choosing

- **By zone, with a pointer:** over a globe the handle is the rim, where pieces are already faded and too squashed to choose. The steering weight begins about half a piece inside the silhouette, is full half a piece outside it, and tails off over a further half radius so leaving the body doesn't stop the turn dead. It offsets the turn by up to a quarter of the columns across, eased over 0.4–0.7 s because it is indirect. Nothing in the middle moves under a resting pointer.
- **By gesture, everywhere:** a drag steers, a still press chooses. Slop and the touch axis rule: `sections/10-gallery-and-portfolio.md`, "Drag that doesn't steal the page". A two-step open (first press brings a piece forward, second opens it) follows "Peek, then commit" in the same file.
- **Pointer swell,** for dense small pieces only. The library leaves it out: hover never resizes anything or pushes a neighbour (`MOTION.md`), so name the piece with the fixed caption below and keep the swell for a build that argues the exception.
  - *What it must do:* make one piece recognisable without moving it off the pointer. The piece is scaled about the pointer's own position.
  - *How much:* 1.4–1.6 times in the overview, where pieces are near the floor of recognition; 1.1–1.2 in the flat view, where the swell only acknowledges.
  - *How far it reaches:* a bell falloff of one to one and a half pitches. Narrower and the grown piece overlaps its neighbours; wider and the whole body breathes with the hand. Neighbours step outward by half the grown piece's extra width, which is exactly the room it took.
  - *How it follows:* pointer position smoothed over 80–150 ms (less shows hand jitter in the neighbours, more lags), strength fading in over 0.2–0.3 s, and only with a pointer present, no drag in progress and no piece in focus. Swollen pieces draw on top.
- **Naming on hover** uses the fixed caption of `motion/carousels-and-sliders.md` §22.

### Levels: overview, browse, focus

- **Overview to flat view:** every piece interpolates position, size and opacity from its body pose to its grid cell on one in-out curve, 0.6–0.9 s. Longer than a browse step, because it is a change of mode.
- **If scroll drives the levels,** the level follows scroll with a time constant of 0.1–0.2 s, and once the wheel has been quiet for the quiet delay of `motion/carousels-and-sliders.md` §3 (120–200 ms) it glides to the nearest level in 0.4–0.7 s. Nobody is left on a half-unwrapped body.
- **A free-panned flat view** parks page scroll only once fully entered. A way-out control stays visible in one fixed place, and Escape does the same.
- **Focus:** the chosen piece travels to the centre at full brightness, sized so piece, caption and action fit one screen (from about a quarter of the width on a wide screen to three-quarters on a phone; 60–70% of the visible height for moving work). The rest dim to 15–30%, the low end on a dark ground and the high end on a light one where a pale piece at 15% is gone, and clear from behind the piece. The body stops turning while a piece is open.
- **Caption and action arrive in the second half of the move.** Choosing another piece from focus re-centres on it without leaving the level; every way out goes back exactly one level.
- The travel, the stale-open guard, the image swap and the return are `s04-detail-opens-from-item.md`.

### Loop and seams

- **Path:** ramp opacity up over the opening 8–12% of the path and down over the closing 8–12%: long enough that no tile pops, short enough that most of the path is at full strength. The wrap then happens unseen. Stacking order rises with distance along the path so overlaps are consistent.
- **Build the curve from smooth segments with true tangents,** 12–24 to a turn. Pieces that rotate along short straight lines visibly tick at every corner; more segments than that add nothing.
- **Drifting columns:** as "Counter-moving rows" in `sections/10-gallery-and-portfolio.md`, with column tops staggered by part of a tile so the eye finds no grid lines.
- **Tunnel:** `motion/carousels-and-sliders.md` §20. Feather inner pictures over 2–5% of their side (enough to hide a pixel of mismatch, too little to ghost the content) and close the feather over the last quarter to third of each step. Any endless body also needs a position cue: "Navigation that indicates, not filters" in `sections/10-gallery-and-portfolio.md`.

### A ribbon that passes and lands

Even speed along the path, the flip for a piece seen from behind, landing sides and the late hover name are in `motion/pinned-scenes-and-scroll-stories.md` §8; the track length is §1 of that file (three to five screens in all: a short rest with the anchor whole, the pass and the landings as two motion beats, and a closing rest of half a screen to a screen with the grid still and pressable. The first piece has landed by the midpoint. The list control jumps straight to the grid, and this is the page's one pin, `MOTION.md` principle 16). This study adds:

- **The pose is one distance:** how far the strip has travelled along a curve that is drawn once and never animated. Far runs sit about three to five times the near distance: under three the pass is a flat band with no approach, and past five a piece is under a fifth of its near width, a speck nobody recognises. Keep the near pass shallow: depth changes by less than about a third of the near distance across it, so the piece is seen nearly square-on at the moment it is largest. A tight bend there foreshortens it to a sliver.
- **Pieces touch, nearly:** a gap of 1–2% of a piece's width. Wider and it is a row of cards; none and the pieces cannot be told apart. Each piece bends with the path, cut into 20–30 strips across its width (fewer shows hinges on the near pass, more adds nothing), and stays upright: its up is screen-up with the part along the path removed, so it banks round a turn without rolling.
- **Each landing takes 10–15% of the scene's progress** (its start is §8's). Pieces follow closer than that, so two or three are always in flight. The grid takes 70–80% of the width on a wide screen, leaving the page's chrome its margin, and 85–90% in two columns on a tall one. Below the wide shape the path was drawn for, hold the horizontal view and let the vertical one grow: the side-to-side sweep is the composition and a narrower window must not crop it.
- **Canvas and links.** The ribbon is drawn on a canvas; once a piece lands, the list's own link sits over its cell, so the grid is pressable and focusable (`motion/3d-and-webgl.md` §13). Previews play only on screen, with one pause for all.
- **The ribbon carries exactly the set the grid and list hold;** nothing is shown only in passing. At rest before any scroll, the name and line are whole and readable, the first pieces are already in view on the far run, and a scroll cue and the list control are on screen. The anchor may then leave as the body arrives: two lines running to opposite sides (`motion/text-reveals.md` §10), clear of the middle before the near pass reaches it. The heading is given whole, once, to assistive technology and the moving parts are hidden from it.

### Rings around a count

- **Three or four rings,** one or two pieces on the innermost ring and up to five further out, as the circumference allows. Two read as a dial; with five the inner ring crowds the figure or the outer one leaves the frame. The figure carries the amount, so a sparse ring is honest here, and a hairline shows each path where no piece sits. Let each line thin out and vanish over part of its circle, so it reads as a track and the figure is not fenced in.
- **Ring step: the largest piece plus at least a fifth of it,** so pieces on neighbouring rings pass without touching. The innermost ring clears the figure's box by half a piece. The smallest portrait is the recognition size in §5 (about 60px), never under 44px. Outer radius = half the figure's box + one piece + step × (rings − 1); it must fit the shorter side with half a piece of margin, or a ring goes.
- **One on-screen speed for every ring,** so the period grows with the radius: a quarter to half a piece width a second, the slow half of the watched range under "Idle", because faces are looked at longer than tiles. With that step a turn lasts about 25–50 s on the inner ring and one to two minutes on the outer; these are results of the speed, not targets. Nudge the periods until no two share a factor (`MOTION.md` principle 13) and the arrangement never visibly repeats. Each ring keeps its direction for good; none swings back.
- **Pieces stay upright.** The figure sits outside the turning elements altogether, so it never shimmers on a sub-pixel. Use two or three sizes, the largest about a third larger than the smallest: less reads as a slip, more reads as rank. Place them at uneven start angles, no two pieces on neighbouring rings starting on one spoke; a ring with one or two pieces is fine, since its hairline shows the rest of the path.
- **The figure is real, in the markup, with its noun,** width reserved, counted once, 1–1.5 s on an ease-out, the only counted figure on that screen (`MOTION.md` principle 15). With no real figure the centre holds the name and no number. **Portraits are real people the client supplies, with consent, each named in the list.** With none, the rings carry real work or the form is not used. No stock or generated faces.
- **A visible pause, and a box.** The rings turn for more than five seconds, so a pause control of at least 44px sits by the diagram from first paint; turning also stops on hover, on focus inside it and off screen (`MOTION.md` principle 11). The diagram keeps its own box and is never a full-bleed ground behind the copy. The rings are one of the three ambient layers principle 13 allows, so no ticker or looping border shares the screen.
- **Watched by default:** the rings are hidden from assistive technology and the list names everyone. If a portrait opens something, the rings take "a slow turn that yields" below and a hover names the piece without resizing it. Intro: the figure first, then rings from the inside out by the rules under "Intro". A portrait fades and grows a little; it never spins or blurs in, since a tumbling face reads as a glitch.

### Idle

Pick one, by what the visitor is meant to do.

- **None.** The body moves only when asked. For calm pages and pieces that must be studied.
- **A slow turn that yields:** speed multiplied by one minus the pointer's presence. About a tenth of a piece width per second, because pieces are there to be picked.
- **A turn that ends for good at the first interaction,** for a body that must show it is three-dimensional before anyone touches it.
- **A drift that takes pushes,** for a path or tunnel watched like a stream: a quarter to two-thirds of a piece width per second, so a new piece passes any point every three or four seconds. With 30–40 pieces the circuit then lasts about two minutes. That is a result, not a target: don't speed the drift to show everything, the list does that.

Anything that moves unasked for more than five seconds has a visible pause (`MOTION.md` principle 11). Drifting columns are hidden from assistive technology and are never the way to open a piece.

### Loading budget

Sheets, facing-away pauses, per-breakpoint downscaling and tone placeholders are in `sections/10-gallery-and-portfolio.md`, "Pay only for what can be seen"; loader rules and backstops are in `sections/21-loader-and-preloader.md`, "Never trapped". This study adds the numbers for a body:

- **Sheets:** a cell is twice the largest size the piece is drawn in the body, and a sheet is at most 4096px a side, the largest texture every phone accepts. Cells per sheet follow from those two. Keep the sheets for the first paint to six or fewer, about what a browser fetches from one host in parallel, so they land in one round. Decode to twice the largest drawn width and share the result between body and list.
- **Open the body whole.** Nothing of the body shows until its sheets have decoded; then it appears complete in one fade of 0.4–0.6 s. Pieces arriving one by one contradict "all of it, at once".
- **Tunnel tiers** (§20 gives the principle): fetch sharp only for what the next second or two of travel will show, in the direction of travel, because a sharp file takes about that long to arrive and decode and anything further is wasted if the visitor turns back. At drift speed that is the current picture and the one after; at a fast push nothing sharp is started until the pace drops.
- **Never upload inside a frame.** Hand a large texture over in strips across frames and show it only when complete. Beside the pixel-ratio cap in `motion/3d-and-webgl.md`, bound the canvas's total pixels at about what a 4K screen holds, stepping the ratio down to stay under. Skip any slot whose opacity is near zero and reuse a pool of drawn pieces.
- **Up to about 35 pieces, plain elements with 3D transforms are enough** and keep each piece a real button. Past that, draw to a canvas, and the list carries the semantics.

### Intro

- **The body forms in place, along its own direction of flow.** On a path, each tile fades and grows from 0.8–0.9 (below that it pops, above it nothing is seen at tile size) while gliding a short way toward its slot, delayed by its distance along the path, all inside two seconds. The glide is shorter than the gap between tiles, so none cross.
- **On a globe,** tiles fill in ring by ring from the base inside the same two seconds. Each tile's own fade lasts three to four times the delay between neighbours, so several are always arriving and none pops alone. On any form, end by writing every piece's final state once, so a dropped frame cannot leave one half-arrived.
- **Idle motion starts 0.3–0.7 s after the last piece lands** (`motion/page-load-and-intro.md` §9), easing up from rest so there is no jolt. The name starts when about a third of the body is in, so body and name overlap as one arrival.

### The list

- **The list is the markup** (`LESSONS.md` #13): every piece is a link or button with its image, name and one fact, and the body is built from it by script. With scripts off, the page is that list as a grid, with the action.
- **Its control is visible at first paint,** at least 44px, in the same place in every state.
- **Body to list is a level change:** the body drops out of focus and dims as the grid comes in, over about 0.6 s.
- **The list shows each piece once,** with the real count, even where the body tiles or loops.
- **Focus turns the body.** When a list item or hidden button takes keyboard focus, the body turns the short way to bring that piece to the front, and a polite live region names it.
- **Filters react in place:** the outgoing set scatters outward and fades in under half a second; the incoming set then appears in its places, not flying in, on a slightly shorter fade. The latest choice wins. A combination that would be empty is disabled and says so, and the number shown is stated.

## 5. Phone

The phone decision is which of two things the first screen is.

- **Body first,** when the amount is the pitch and the pieces are pictures: let the body bleed. A path's radius is 55–65% of the width so the outer turn leaves each side; a globe's radius is the half-width less a margin and half a piece. Pieces never go under 44px, the tap floor, and aim for about 60px where they must be recognised and not only hit. Larger than that and fewer than a dozen fit on the near side, which is the point where the body stops being a body.
- **List first,** when visitors come to find one thing, when the set is priced, or when the screen cannot show a dozen pieces at 44px on the near side. The grid is the default (two columns, one when a tile would be too narrow for its caption) and the body is a strip above it that turns under the thumb.

Input changes in kind, not only in size:

- **No hover, so no pointer swell and no rim steering.** Any drag on the body steers and a tap chooses. An idle turn, if the form has one, is what shows it is alive.
- **The page keeps vertical drags** (`TOUCH.md` §2). A full-screen single-page body may take every direction, and says so.
- **A free-panned wall takes all touch only in its entered state,** with the way-out control in thumb reach.
- **Focus becomes a sheet:** the piece, then name, fact and action in a normal column that scrolls. Stills stand in for moving previews except for the open piece, and no sharp tier is fetched above what the screen can show.
- **Stability:** latch the stage height (`motion/carousels-and-sliders.md`, "Phone and performance"); in landscape cap the anchor type by height and hide secondary chrome before shrinking the body.
- **Rings and ribbon:** rings keep their pieces at the sizes above and lose the outer ring first; if a ring still leaves the sides, the diagram is no taller than half the screen, so it never becomes a full-width moving ground; the whole diagram is never scaled down, which takes faces under recognition. They sit below the headline and action. The ribbon's track is cut as `TOUCH.md` §3 asks, or the grid arrives alone.

## 6. Reduced motion

It becomes a still arrangement that moves only when handled, with the list beside it. `motion/carousels-and-sliders.md`, "Reduced motion", gives the base (no drift or idle turn, input still works, instant steps, no coast). For this move:

- The body is complete at first paint, in its best pose: no intro, no scroll-added spin, no small life inside the pictures.
- A globe or wall still turns or pans under a drag and stops on release. A path or tunnel moves on input only, in whole pitches or pictures.
- Input is never switched off while any piece is reachable only through it.
- Level changes are cuts: body to list, list to focus, focus back. Filters swap the set in one frame.
- Moving previews show their poster; only the open piece plays, with a control.
- Pointer swell and rim steering are off; hover shows the name only.
- A ribbon is its grid at first paint, on a track of ordinary height, with the anchor whole. Rings are still in their arranged pose, the figure final.

The test: with motion reduced and nothing touched, every piece can still be reached and opened, and nothing on screen is changing.

## 7. Use it when / not when

**Use it when**

- **A person's body of work:** twelve to a few dozen pictures or moving pieces where the amount and the range are themselves the argument. The native case.
- **A range** of many small, similar things, forty to a few hundred, where choosing is by eye: the projected lattice with its flat view and a focus that carries price and the buy action.
- **A place** that is a real path from outside to inside, with pictures made to link: the tunnel. Or a set of rooms and views on a globe around the place's name.
- **A service,** rarely, and only as a globe of real finished jobs beside an offer that does not depend on it.
- **A studio** (person or service) with six to twelve moving pieces whose opener must show motion craft: the ribbon. **A network, membership or team** whose size is the claim, with a real figure and real portraits: the rings. Not rings without them, and not a ribbon where visitors need a close look at once (`sections/10-gallery-and-portfolio.md`, "Spectacle that lands in a grid", When not).
- **The page is one screen,** or the body can answer scroll without capturing it.

**Not when**

- **Fewer than about twelve** for a steered body (the ribbon needs six, the rings eight true samples). The body is sparse and the loop shows. Use s08 or s10.
- **One product in variants.** There is one subject; give it a stage (`s01-variant-stage-retint.md`).
- **Pieces must be read or compared:** documents, menus, plans, specifications. One shaded piece among dozens is the opposite of side by side.
- **Order matters** (a timeline, steps, price order). A body has no first and last; use the list.
- **Visitors arrive for one known item** and there is no search. The list leads and the body is a side door at most.
- **The pictures don't cohere:** mixed light, mixed crops, rough cut-outs. Put together on one object they read as stock.
- **Tunnel pictures can't be made to match** exactly at their centres. Anything short of that shows a seam at every step.
- **The set changes weekly** and sheets would have to be rebuilt each time; use separate files with the tiers, or a grid.
- **The first screen must state an offer** and the body would push it below the fold.

## 8. Don't take

- Don't take a subject from any existing site. The body holds what this client makes or sells, and its shape comes from their world or from no world at all.
- Don't take an existing site's ground, light, backdrop texture or mood. Colour comes from `COLOR.md` and from the pieces themselves.
- Don't choose a typeface, a fitted-word treatment or a label style because another site's body uses it; type follows `TYPE.md`.
- Don't borrow interface dressing: navigation shapes, cursor badges, filter controls, loaders, position cues, card materials, hint icons. Build only the controls this page needs, from its own tokens.
- Don't reuse any site's names, captions, hint wording, chapter lines or button text. Copy comes from the client's facts.
- Don't fill a body with pictures the client did not make or does not sell, and don't pad a small set with generated pieces. Counts, prices, dates and credits are real or absent.
- Don't adopt a set of radii, pitches, gains and timings whole from any one site. Take the ranges and reasons above and derive this site's numbers.
- Don't put a face on a ring unless the client supplied it with that person's consent: no stock, generated or scraped portraits, no invented names or roles, no figure the client cannot source.
- Don't add a second spectacle beside the body. The body is the signature; the rest of the page is calm.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/10-gallery-and-portfolio.md`, "Choosing a layout" | Which body for which count | Sphere of pieces 12–35; projected lattice 40 to a few hundred; path 20–40 small tiles; tunnel 12–40 linked pictures; under a dozen, or any row with a centre, use a ring, rail or drum. |
| Same file, "The whole body as one object" | Size and density | Radius 35–45% of the shorter side; pieces cover 15–25% of the sphere (0.38–0.48 of the radius for twenty 3:2 pieces); perspective about two and a half radii, four or more on phones. |
| Same file, "The whole body as one object" | Facing, shade and the central line | Camera-facing for few, mixed or moving pieces, outward-facing for many stills; overlay in the ground colour from 0.1–0.2 at the back; near fade past 2.5–3 times rest size; line pushed forward 0.55–0.65 of the radius and positioned by layout. |
| Same file, "Pay only for what can be seen" | Sheet and decode budget | Cell at twice the largest drawn size, sheet at most 4096px a side, six sheets or fewer for the first paint; elements up to about 35 pieces, canvas beyond. |
| Same file, "Open the piece from where it is" | Focus inside a body | Rest dims to 15–30% by ground and clears from behind the piece; body frozen while open; caption in the second half of the move. |
| `motion/carousels-and-sliders.md` §1 One position, every input | A pose with no front spot | The body rests where it is left, with no snap; a looped position is renormalised by whole loops. |
| Same file, §7 Drift, with the visitor's push on top | Drift rate and push feed | A tenth of a piece width a second when pieces are picked, a quarter to two-thirds when watched; pushes fed in over 0.08–0.15 s; one wheel event clamped near three notches. |
| Same file, §15 Endless without seams | Seams by form | Path: opacity ramps over the first and last 8–12%, stacking rising with distance, 12–24 smooth segments a turn; lattice: columns = √(count × column pitch ÷ row pitch). |
| Same file, §17 Spin the object, don't autospin the page | Steering apart from choosing | Rim handle from half a piece inside the silhouette to half a piece outside, tailing off over half a radius; tilt clamped near ±30°; coast 0.25–0.4 s; idle speed × (1 − pointer presence). |
| Same file, §20 A dive through linked pictures | Tiers and feather | Sharp only for what the next second or two of travel will show, none started during a fast push; feather 2–5%, closed over the last quarter to third of a step. |
| `motion/3d-and-webgl.md`, "Phone and performance" | A body of many textures | Total canvas pixels bounded near a 4K screen's count; large textures handed over in strips and shown only when complete; slots near zero opacity skipped. |
| Same file, §13 Accessibility of canvas scenes | The list as the scene's semantics | The body is built from list markup; with scripts off the list is the page; a fixed way-out control and Escape for any state that takes wheel or touch. The list control is visible at first paint at 44px and shows each piece once with the real count; focusing a list item turns the body the short way to it (`LESSONS.md` #13). |
| Same file, §11 Hit-test the shape, not the box | Pointer swell | Scale about the pointer; 1.4–1.6 times in overview, 1.1–1.2 in the flat view; bell falloff one to one and a half pitches; neighbours out by half the extra width; pointer smoothed over 80–150 ms. |
| `motion/page-load-and-intro.md` §9 A living element that starts after the entrance lands | A body that forms in place, then comes alive | Stagger by distance along the form inside two seconds; each fade three to four times the neighbour delay; scale from 0.8–0.9; glide shorter than the gap; final state written once; idle eases up 0.3–0.7 s after the last piece lands. |
| `sections/21-loader-and-preloader.md`, "Never trapped" | Opening a body whole | Nothing of the body shows until its sheets decode; then one fade of 0.4–0.6 s; the file's failsafes apply unchanged. |
| `TOUCH.md` §2 and §6 | Body first or list first | Path radius 55–65% of width; pieces 44px at least and about 60px to be recognised; list first for priced sets, known-item visits, or when a dozen pieces at 44px won't fit the near side. |
| `motion/pinned-scenes-and-scroll-stories.md` §8 Spectacle that lands item by item; `sections/10-gallery-and-portfolio.md`, "Spectacle that lands in a grid" | The ribbon's geometry | Far runs 3–5 times the near distance; near pass depth change under a third; gap 1–2% of a piece; 20–30 strips a piece; landing window 10–15% of progress; horizontal view held below the drawn shape; the ribbon's set equals the grid's. |
| `sections/13-about-and-team.md`, "The team as a crowd"; `motion/ambient-and-loops.md` §17 Noticeable, not nervous; `styles/flat-minimal.md`, "Variations orbiting a calm centre" | A clock-driven variant: rings around a count | Three or four rings; step the largest piece plus a fifth; one on-screen speed of a quarter to half a piece width a second, neighbours opposed, periods sharing no factor; pieces upright, figure outside the turn; client-supplied, consented portraits and a sourced figure only. |
