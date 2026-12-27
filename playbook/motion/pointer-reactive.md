# Pointer-reactive motion

Motion that answers the pointer or the finger: a lens that reveals what's underneath, layers that part as you move, an object that leans toward you, a row that rises under your hand, a cursor that says what a click will do. It makes the visitor a participant (`README.md`, "What separates the best", 5). Its job is to show something about the subject that can't be shown by looking: what is inside, what is protected, how deep the place is, what can be picked up.

It belongs to the **subtle** level when it is small and quiet (a slight lean, a light that follows, a contextual cursor), and to the **animated** level when it is the hero's signature (a reveal, a toy, a shelf). At the **none** level, pointer response is limited to the interaction layer in `MOTION.md`: hover colour, press, focus.

Related files: Study: `studies/s10-walk-past-things.md` (room depth behind a display). Study: `studies/s11-pointer-turns-footage.md` (footage that turns with the pointer). Study: `studies/s14-type-in-the-picture.md` (layers that must keep a word's crossing in its window). Study: `studies/s17-two-states-one-promise.md` (lens and trail as drivers for a second state of one subject). Study: `studies/s25-picture-from-marks.md` (two answers at two speeds on a picture drawn from marks). Study: `studies/s12-shop-the-picture.md` (a part's name that travels with the system cursor).

## When to use / when not

**Use it when:**
- the pointer can perform the product's function: revealing, cleaning, protecting, lighting, choosing;
- the subject has depth worth exploring: a place, a landscape, a room, layered artwork;
- there is a physical object that rewards handling: a product, a print, a collection;
- a control needs to say what it does before it's clicked (a drag area, an "open" target).

**Don't use it when:**
- the visitor arrives with a task and wants facts fast (prices, hours, a form);
- the effect has nothing to do with the subject; a cursor glow on a tax adviser's page is decoration;
- most visitors are on phones and there is no designed touch version;
- it would sit on body text, forms or anything that must be read steadily;
- more than one pointer effect would compete on the same screen. One per screen; a page may have two or three in total, in different sections.

## The shared plumbing

Every technique below rests on the same few rules. Build them once.

- **One loop.** Pointer handlers only record the latest position. The single `requestAnimationFrame` loop (`MOTION.md` recipe A) moves everything toward its target.
- **Measure in the stage's own coordinates.** Normalise the pointer to −1…1 from the centre of the stage (or 0…1 across it). If the stage is scaled by a transform, divide pointer coordinates by that scale (element width ÷ rendered width), or the effect drifts away from the cursor.
- **Smooth with time constants, not frame counts.** Each frame, move by `1 − e^(−dt/τ)`, with `dt` capped at 0.05s so a stalled tab never makes things jump. Useful values of τ: 0.06–0.1s for something that should feel attached (a cursor ring), a little longer (0.1–0.15s) for something carried, such as a light or a lens, 0.18–0.22s for layers with weight, 0.3s and more for slow, drifting backgrounds.
- **A presence value.** When the pointer enters, a value eases toward 1; when it leaves (or the window loses focus), toward 0. Multiply the effect's strength by it, so nothing snaps on or off.
- **A resting place.** Decide where the effect sits when nobody is pointing: centred, parked on the subject, or off-screen. Return there on leave.
- **Stop when settled.** If nothing has moved more than a fraction of a pixel and no input is pending, stop drawing until the next input.
- **Keep it off what must stay still.** Navigation, the primary action and the headline never move with pointer effects; that stillness is also what makes them read as the nearest plane.
- **Use the separate `translate` and `rotate` properties** for pointer offsets, so they never fight transforms the element already has.
- **Gate by input,** not width: `(hover: hover) and (pointer: fine)` for mouse effects (`TOUCH.md` §1).

## Techniques

### The pointer as a lens

**Move:** Two layers of the same subject, aligned to the pixel: the one the visitor sees, and a second state (in motion, lit, transformed, protected, an alternate version). Where the pointer goes, a soft-edged circle shows the second layer.

**Why it works:** The visitor does the revealing, so the second state feels discovered, not presented. With the still on top and the motion beneath, the page is calm until touched.

**How to build it:**
- Mask the top layer with a radial gradient whose centre comes from two custom properties set by the loop. A CSS mask with variables is far cheaper than re-encoding a canvas image every frame.
- Falloff: solid to about 40–60% of the radius, then feather to clear at the edge over three or four steps that fall fast at first and slowly at the end. A harder core reads as a torch; a softer one as mist clearing.
- Radius: roughly 200–320px for a product, 400–500px for a full-screen scene; on a scaled artboard, tie it to the smaller screen side (somewhere around 40–50% of it) with a ceiling.
- Smoothing: τ around 0.08–0.12s for the lens.
- **Comet variant:** a short chain of circles (four to six); the leader eases toward the pointer, each follower eases toward the one ahead a little faster, and each step is smaller and weaker than the last. The smear makes it feel physical.
- **Lantern variant:** the first state is the scene's own dimmed self and the lens shows it at full strength, so the lens reads as a light. A light is expected to have some weight, so let it lag the pointer a little, and answer the hand at once by other means: an unsmoothed mark at the pointer, the comet's leader, or the native cursor left visible.
- Keep the revealed area out of the text zone (clip the second layer to below the headline).
- Put shadows and colour filters on the base layer only, never on a shared parent, or the revealed shape casts a halo into empty space.
- If the second layer is video, play it only while the lens is over it, and pause it otherwise.
- **Starting values (s17):** for two states of one subject, start where the lens shows a quarter to a third of the subject's shorter side, never above half: a study value below the radius range above, because a lens that shows everything leaves nothing to look for. Its floor comes from the hand: the solid core is at least twice a 44px fingertip across, so the radius is 90px or more with a core at half the radius; if the subject is too small for that, enlarge the subject or use a switch. Where the states' outlines differ, take the hard end of the falloff (core at 60%) and a short feather, so the band of ghosting is thin. Presence rises in 0.15–0.25 s, at the speed of an interface response, and falls in 0.3–0.5 s, so the second state is seen closing, not vanishing. Inside the lens the first state is removed, not painted over, or it shows round the rim; on a cut-out, confine the lens to the subject's box. For a pair that shares every outline (a picture and its own dimmed self, or a still and its moving twin), make the lantern's first state by dimming the lit picture, by layer: the structure and the subject's outline noticeably less than the rest, and some of the colour taken out throughout, so there is something to aim at and something to find; the name, promise and action stay at full strength, proved over the dimmed picture and over the lightest lit pixels the lens can bring under them. Such a pair takes a softer lens than the 40–60% core above: the solid core only as wide as the floor from the hand requires, then an even fall to the rim, because every pixel in the band is a real picture and a hard core reads as a hole. Park the lens open at first paint on the part of the subject that differs most; over a full picture it may instead arrive once, holding 0.25–0.5 s after decode and growing over 0.9–1.2 s with under 5% overshoot, ended by any key or press. A light on an unlit scene never closes: it stays where it was left if that shows the subject, otherwise eases back to rest. A mark drawn at the pointer shows only after a fine pointer has moved, never on touch. With a moving twin, the lens stays shut until the clip has presented a frame, and a parked lens plays one pass of under 5 s, then holds.

**Phone:** Pick one and design it: the finger paints while pressed (stage gets `touch-action: pan-y`); or the lens wanders slowly on its own along a path; or the lens position is driven by scroll progress through the section. Hint wording changes to "drag".

**Motion level:** Animated as a signature; subtle when small and confined to one image.

**When not to use it:** When the hidden layer holds information people need. When the two layers aren't truly aligned (the seam shows at once).

### Marks that heal

**Move:** The pointer leaves a trail that changes the surface (paints a reveal, tears paper, ripples glass, clears frost) and the trail fades back by itself.

**Why it works:** Speed and gesture matter, so it rewards play; healing means it never ruins the composition and invites another go.

**How to build it:**
- A small offscreen buffer (a few hundred pixels wide, aspect-corrected so brushes stay round). Each frame, stamp soft blobs along the segment from the last pointer position to the new one, spaced at a fraction of the radius so the stroke is continuous; a large jump (the pointer leaving and re-entering) starts a new stroke.
- Strength grows with pointer speed (capped) and decays each frame.
- The buffer decays exponentially: a time constant under a second feels lively; two to three seconds feels like slow healing. Subtract a tiny constant as well as multiplying, so it really reaches zero.
- Mix the two layers through a smoothstep of the buffer plus a little moving noise for a living edge.
- If you add an edge colour, draw it only where the trail's gradient is steep, so a fading trail never floods into a flat colour.
- For a material, render its thickness: a light core at the edge, a darker lip outside, the inner image shaded near the rim. Thickness is what sells paper, frost or glass.
- Stop the loop once total "energy" is below a threshold. Cap resolution at a pixel ratio of 1.5.
- **Starting values (s25):** to stir a simulated cloud of points, take the force from how far the pointer travelled since the last frame, so a pointer at rest does nothing and the shape is whole again within a couple of seconds after the hand stops; a force tied to position leaves a dent for as long as the cursor is parked.
- **Starting values (s17):** the decaying buffer above suits two states that share an outline, since its fade is a real halfway state. When outlines differ, use instead a list of stamps, each with its own age, drawn hard-edged; don't mix the two. One stroke uncovers a band a fifth to a third of the subject's width, so the whole takes three to five passes, and at least 96px on touch so the mark isn't made entirely under the finger. Stamps sit a quarter to half a radius apart: closer wastes drawing, wider shows scallops. A stamp lives 0.8–1.4 s, holds full size for the first 20–35% so the stroke is seen as one shape, then shrinks to nothing; it never fades, because a fade is a blend. The stroke's head grows in on entry and shrinks on leave, with the lens's presence times. A slow stroke is two-thirds to three-quarters of full width and reaches full width once the pointer travels about a radius between samples, no further. A lift, a re-entry or a gap over two to three radii starts a new stroke. Keep two to four dozen live marks (start at 32), retiring the oldest. For a material join (only where the first state is a real surface in the subject's world), sized as shares of the frame's shorter side: merge the resting opening and all marks into one outline before drawing any edge (neighbours blending across about half a radius); the resting opening is a third to a half of the shorter side across, clear of the text; inside the rim the second state runs from 40–50% brightness to full within 6–8%; the light core is 0.5–2.5% wide and varies along the edge; the lip outside darkens the first state by 10–15% at most over 4–6% (more reads as scorching), all from the pictures' own light direction. Shape the edge with three scales of irregularity, each about a third the amplitude and three times the frequency of the one before, moving only while a mark lives. A material mark opens over the first 5–10% of its life and closes over 2.5–4 s, since a surface that closes within a second reads as liquid; a press makes a mark 1.4–2.2 times the radius, lasting about a third longer and never more than 5 s.

**Phone:** Paint only while the finger is down; `touch-action: pan-y` so vertical scroll still works.

**Motion level:** Animated.

**When not to use it:** Regulated or serious services where "tearing" or "breaking" reads as damage. Pages that must paint fast on low-end phones; show a plain still there.

### Depth that parts as you move

**Move:** The scene is split into layers, each given a depth number; as the pointer moves, layers shift by their depth. Usually they move away from the pointer, as if the scene makes room for you.

**Why it works:** Layers moving at different speeds and directions open new views between them, so one picture reads as a place. The one layer that doesn't move reads as nearest.

**How to build it:**
- Depths: the furthest shapes move most (a couple of dozen pixels at the screen edge), the nearest small elements a third or less of that. Vertical movement a bit less than horizontal. Never more than a small share of a layer's overscan.
- Smoothing τ around 0.18–0.25s, so it settles in just over half a second.
- Opposite directions add depth: back layer against the pointer, middle with it, front with it but less.
- Clamp each layer's shift to its overscan, so an edge can never slide into view.
- Drive layers from one smoothed source (the light's position, or a single eased pointer), not each from the raw pointer, so everything moves as one system.
- A hand-made depth map of a photo can drive a per-pixel version: deep areas move most.
- Return to centre on leave.

**Starting values (s10):** behind a display, the room shifts under 1% of frame width at the screen edge, far surfaces most and the floor and items least, eased with a constant of about a quarter of a second. Keep an overscan margin larger than the greatest shift.

**Starting values (s14):** when the layers include a word crossed by a subject, pointer movement, and any scroll movement of the same layers, keeps the crossing inside its window on every frame, since any frame is one a visitor may stop on. Allowed travel is the distance from the resting depth to the nearer limit: resting at 30% of the cap height in a 20–40% window leaves 10% each way.

**Starting values (s17):** under a lens or trail, each layer is present in each state and shifts by the same amount in each: mask the parent that holds one whole state, never single layers, or the pair loses its registration. Drive the layers from the lens's smoothed position on a second, longer constant of 0.18–0.22 s. With a cut-out subject, the simpler choice is better: the subject that carries the reveal stays still and only its surroundings part.

**Phone:** Off. Replace with a small scroll-linked drift of the same layers, or none.

**Motion level:** Subtle (small, slow); part of an animated hero.

**When not to use it:** Never on body text. Not where it competes with a lens or toy on the same screen.

### Opposing planes

**Move:** The background drifts one way while the interface floating over it tilts and shifts the other way.

**Why it works:** Two planes moving against each other is the cheapest way to make a flat screen feel spatial, especially for a floating window over a real environment.

**How to build it:** Ease toward the pointer slowly (τ of a third of a second or more). Scale the background a few percent so its edges never show, and let it drift a dozen or two pixels; the interface rotates a few degrees at most inside a long perspective (well over 1000px) and shifts a similar small distance the opposite way.

**Phone:** Off on coarse pointers; the planes rest at a slight fixed offset.

**Motion level:** Subtle.

**When not to use it:** Dense interfaces that must be read; a tilting table of numbers is hard work.

### Lean toward the pointer

**Move:** One object (a card, a cover, a panel, a product) tilts slightly toward the pointer, like something held in the hand.

**Why it works:** It makes the object feel present and selected. It works best on one thing at a time.

**How to build it:** ±4–9° around the vertical axis, ±3–6° around the horizontal, smoothing τ about 0.14s. Only the front or active item tilts; neighbours get a faded share or none. Tilt only once a carousel has settled, so it doesn't fight the movement. A whole block can tilt as one while the piece under the pointer tips a little further toward its nearest edge.

**Phone:** Off; the active item rests at a fixed, slightly turned angle.

**Motion level:** Subtle.

**When not to use it:** On every card in a grid. That is the stock tilt-card effect.

### A subject that notices you

**Move:** The hero subject (a figure, a character, a mascot, a portrait made of points) turns its head or body toward the pointer, leans into the turn, and breathes.

**Why it works:** Gaze is the strongest attention cue there is. A product or character that looks back feels alive.

**How to build it:** Measure the pointer relative to the subject's head on screen, normalised by half the viewport. Turn up to roughly 25–40°, tip much less vertically, roll slightly into the turn, add a tiny sine breath and bob. Smooth with `dt` capped at 0.05s. Near the pointer, the subject may brighten as if lit by it.

**Starting values (s11):** for a filmed character, figure or object (not a real person's face, per the rule below), a part-way follow stops at about 20° each way, under the 25–40° above, because a three-quarter view begins near 45° and the front must stay the front; 30° at most when the side sells too. Smooth it over 0.25–0.3 s, so it reads as choosing to look. With a pair of clips, a centre dead zone of a sixth of the subject's width a side, at least 32px, makes pointing at the subject rest.

**Phone:** The subject idles with slow breathing and an occasional glance; or it looks toward the last tap.

**Motion level:** Animated.

**When not to use it:** Real people's faces; anything where being "watched" is uncomfortable (health, finance, legal).

### Proximity wave

**Move:** In a row of items, the ones near the pointer rise and the lift tapers smoothly to the neighbours, like a hand running along a shelf.

**Why it works:** The visitor browses by moving, not clicking; the taper reads as physical.

**How to build it:**
- Influence per item: a Gaussian of its screen distance to the pointer, with a radius that is a small fraction of the larger screen side (wide enough to lift three to five items), and vertical distance weighted down so it favours a horizontal sweep.
- Target lift from influence (a forward move about a third as big adds depth).
- Each item has its own spring (moderately stiff, damped just enough for a small overshoot), integrated in a few sub-steps per frame with `dt` capped, so it's smooth at any frame rate. Tilt each item slightly by its speed.
- Lift returns to zero when the pointer leaves or the window loses focus.
- **Magnifier variant** for a grid: the item under the pointer grows and stays exactly under it, neighbours grow less.

**Phone:** A virtual pointer sweeps slowly along the row (position from a slow sine, between items near each end, roughly 10–20s per round trip). The same sweep runs on desktop after a few seconds without movement.

**Motion level:** Subtle to animated.

**When not to use it:** Items that must be compared at the same size (prices, specifications).

### A shy crowd

**Move:** Small elements (creatures, leaves, particles, icons) drift on their own and glide away when the pointer comes near.

**Why it works:** It gives a page personality and rewards exploration without blocking anything.

**How to build it:** Repel within a radius of a couple of hundred pixels; the push grows faster than linearly as the pointer gets closer (a power of about 1.5 on the remaining distance) up to roughly the element's own size; ease back with τ around a third of a second.

**Starting values (s25):** when the crowd is a picture drawn from marks that are decoration, give two answers. Near the pointer, marks on a lattice swell by up to about two-thirds, capped just over full size so they nearly touch and never merge, with the gain at half by 60–90px or four pitches, whichever is larger; free points move aside by a few percent of the object's width and grow by a few pixels. Far, the whole picture leans toward the pointer by 1–1.5% of the frame at most, since more moves the quiet space off the words. The near answer follows with a time constant of 0.1–0.15 s so it feels attached, the lean with 0.25–0.35 s so it feels heavy, and both return to rest. The near answer fades out over links, buttons, fields, text and panels, so a control's own hover is the only response there. The marks are decoration and never choosable, so the no-resize hover rule (`MOTION.md`, interaction layer) is about controls and doesn't reach them; if a mark becomes choosable, the swell goes. Fine pointers only.

**Phone:** Elements react to taps nearby, or simply drift.

**Motion level:** Subtle.

**When not to use it:** Near forms, prices or anything serious; B2B pages where play distracts.

### A light that follows

**Move:** A soft light, warm or in the brand's colour, follows the pointer across a dark scene.

**Why it works:** It turns the pointer into a lamp in the scene's own world; it adds warmth without a new element.

**How to build it:** A large radial gradient (a third to half of the screen width) in screen blend, smoothed with τ around 0.1s, fine pointers only. Its colour is the accent at low alpha (`COLOR.md`). On a scene with real light sources, let it brighten nearby glows rather than sit on top.

**Phone:** Off, or parked on the scene's focal point.

**Motion level:** Subtle.

**When not to use it:** As decoration on a light page; a glowing circle chasing the cursor is a stock effect.

### A cursor that says what a click will do

**Move:** A custom ring cursor that changes by target: smaller over ordinary items, small over buttons, and a filled disc with a word ("Open", "Drag", "Hold to zoom", "Play") over the thing the click acts on.

**Why it works:** The affordance is visible before the click, and in a collection or slider it removes guessing.

**How to build it:** A ring of roughly 40–64px following with a short τ (well under a tenth of a second); shrink it for ordinary items and buttons, and grow it to well over its size when it carries a word; state transitions of a few tenths of a second. Labels set in the UI face at 12–13px. Hide the native cursor only on fine pointers, and only inside the area where the custom one is active.

**Starting values (s12):** where the system cursor stays and a part's name travels beside it over regions of a picture, set the name 12–20px to the right of and below the pointer's point (the low end clears a standard arrow, the high end a hand or an enlarged cursor; farther and it stops reading as attached), flipping to the other side near the right or bottom edge. It moves in the same frame as the pointer with no lag, since any lag shows as a gap from the visible cursor; it ignores the pointer, so it never takes the hover from the region beneath. It shows the part's name and a few words saying what a press does, on its own ground at 12px or more and 4.5:1. The first appearance waits about 80 ms, so a pointer crossing the picture raises nothing, then fades in over 0.1–0.16 s; between neighbouring regions the words change at once, and leaving clears at once. Fine pointer only: focusing the part's pin shows the same name fixed at the pin.

**Phone:** Hidden. The words move into visible hints or button labels.

**Motion level:** Subtle.

**When not to use it:** Text-heavy pages; anywhere it lags (a lagging cursor is worse than none). Never on every page of a site by default.

### Drag, fling and hand back

**Move:** A row or object follows the pointer 1:1 while held, coasts with momentum when released, and then hands back to its slow idle motion instead of stopping dead.

**Why it works:** Auto motion invites, drag rewards, and the hand-back avoids a stop that feels broken.

**How to build it:**
- Every input (drag, wheel, keys, arrows, dots, tabs) only sets a target position; one spring moves the current position toward it: `current += (target − current) × (1 − e^(−k·dt))`, with k low normally and several times higher while dragging. Inputs then feel the same and can interrupt each other.
- Momentum dies away within about a second.
- Ends: rubber-band past the first and last item, then snap to the nearest with an expo ease (most of a second). Or snap a short beat (well under a quarter second) after the wheel goes quiet.
- For a browsable collection, keep one continuous position (not a current index) and shape each item's pose from its distance to it with a smooth step, so the selected item turns out and pushes its neighbours aside as one movement.
- A drag starts after a few pixels and cancels the click it ends on.
- For "next / previous" drags, let the item follow at a fraction of the finger's travel with a faint rotation, show the destination on the cursor ("Next"), and spring back if released short of a threshold.
- When the drag ends, join the idle motion's own easing midway instead of starting a new animation.

**Phone:** Pointer events cover touch; `touch-action: pan-y` on the row so the page still scrolls vertically.

**Motion level:** Subtle to animated.

**When not to use it:** When the items need to be read side by side.

### Grab a point in space

**Move:** In a 3D object or a simulated material, the visitor grabs exactly where they clicked and that point, with its surroundings, follows the pointer.

**Why it works:** No jump at the grab, and the surrounding area follows like real material rather than one point pulled on its own.

**How to build it:** Pick the nearest point to the pointer, slightly favouring points nearer the camera. Remember its depth and its offset from the pointer, then carry nearby points with a smooth falloff (weight `(1 − d²)²` inside the radius). Use pointer capture; release on up, cancel or lost capture. Show "grab" when a pick would succeed and "grabbing" while held.

**Phone:** Cancel default touch only when the finger lands on the object, and only block moves while dragging.

**Motion level:** Animated.

**When not to use it:** n/a; it is the right way to grab anything.

### The pointer scrubs real footage

**Move:** A short clip of something in the client's world (steam from a cup, water in a pool, a curtain in a draught) is controlled by the pointer's horizontal position: moving the mouse drags a gust across the scene.

**Why it works:** Cause and effect with something real; the backdrop becomes a toy the visitor owns.

**How to build it:** Play the clip once hidden and capture a few dozen frames at even intervals. The smoothed pointer x (0–1) chooses a frame; blend the two nearest for continuous motion. A small idle sway (two slow sines, a few percent of the range) keeps it alive when the pointer rests. Show the first frame as a still until frames are cached.

**Starting values (s11):** when seeking the clip itself, pointer events only overwrite one target, and one seek is in flight at a time: send the next when the last reports done and only if the target has moved from what was requested, not from the player's reported time, which rests on whole frames. Ignore changes under one frame's duration. The study smooths a place mapping with a time constant of 0.1–0.12 s, above the 50–90 ms that `motion/scroll-scrubbed.md` §1 gives for live seeking, because that is "short enough to feel attached and long enough to turn a jerky hand into a turn with weight".

**Phone:** Scroll progress through the hero drives the frame instead.

**Motion level:** Animated.

**When not to use it:** When the footage has no link to the subject.

### A ripple in the background

**Move:** The background scene ripples gently around the pointer with a faint colour split at the edge, and the whole view leans about one degree toward it.

**Why it works:** A small physical answer that stays below the copy in importance.

**How to build it:** A sine ripple of distance and time with a tiny displacement (well under 1% of the screen), limited to a circle around the pointer and scaled by the presence value; red and blue sampled a hair apart for the colour split. Zoom the scene in a few percent to leave room for the lean. Fall back to the plain video if WebGL fails.

**Phone:** Off.

**Motion level:** Subtle.

**When not to use it:** Sober brands; touch-first audiences.

### Live readouts

**Move:** Small numbers that respond to the pointer: coordinates in a corner, the value under the pointer on a chart, a reading that changes with a dial.

**Why it works:** It proves the frame is live from the first movement and makes numbers tangible.

**How to build it:** Update on pointer move, fixed-width numerals (tabular figures, zero-padded) so the text doesn't jitter.

**Phone:** The readout follows the last tap, or the reading under a dragged marker.

**Motion level:** Subtle.

**When not to use it:** If the numbers are meaningless; random coordinates are decoration.

### Let interactive 3D sit under text

**Move:** A live scene fills the hero, text sits on top of it, and the scene still receives the pointer.

**Why it works:** Otherwise the text layer swallows every pointer event over the busiest part of the screen and the scene feels dead exactly where people look.

**How to build it:** Make the content layer click-through (`pointer-events: none`) and re-enable pointer events only on links and buttons.

**Starting values (s17):** over a reveal, the centre half of the frame, by width and by height, carries no text, so nothing is read through a moving edge; the overlay stays click-through, or the reveal goes dead exactly where the headline crosses the subject.

**Phone:** Same; text remains selectable where it matters.

**Motion level:** Any level with a scene behind text.

**When not to use it:** When text must be selectable everywhere.

### Slide to commit

**Move:** A deliberate step (confirm choices, start a plan, send a request) is a thumb you drag along a track, not a tap.

**Why it works:** The extra effort marks the moment as a decision, and it can't be triggered by a stray tap while scrolling.

**How to build it:** A track about 48–60px tall with a thumb of at least 44px. The thumb follows the pointer 1:1 along the track; released past most of the way (around 80–90%), it snaps to the end and commits; otherwise it springs back. Pointer events cover mouse and touch. Pair it with preselected sensible defaults on the choices above, so the visitor sees what a selected state looks like before they start. Give it a keyboard path (Enter on the focused thumb) and a visible label of what happens.

**Phone:** Its natural home; track full width minus the page margin, `touch-action: pan-y` on the track so the page still scrolls.

**Motion level:** All levels; the snap is the only motion.

**When not to use it:** For ordinary links and buttons, or anything the visitor does often. One per flow at most.

### Borrow a control people already know

**Move:** When the interaction is unusual, dress it in an interface the audience already knows from elsewhere (a radial pick menu, a dial, a turntable, a slider from a camera app), so nobody needs instructions.

**Why it works:** The visitor brings the rules with them; the only learning is the content.

**How to build it:** Copy the behaviour, not the look: the radial menu opens around the subject and highlights the item under the pointer; a dial turns with a drag around its centre. Hover gives a small speed-up or glow, a click a brief boost that decays over a second or two. Restyle it fully in the client's tokens.

**Phone:** Use the touch version of the borrowed control (press and hold opens the menu, drag selects, release confirms).

**Motion level:** Subtle to animated.

**When not to use it:** When the audience doesn't share the reference (a game menu for a pension provider), or when a plain button would do.

## Reduced motion

Pointer-reactive motion is interaction, so `MOTION.md` principle 10 applies: keep the interaction, remove the movement it doesn't need.

- **Lens and lantern:** keep the reveal, but without smoothing or trails; or park it in its most explanatory frame (half revealed, centred on the subject) with a toggle to switch between the two states.
- **Healing marks:** show the second state through a fixed shape, or skip the effect and show a split.
- **Parallax, opposing planes, ripples, shy crowds:** off.
- **Lean and gaze:** off; the subject rests in a slightly turned pose.
- **Proximity wave:** one item raised; no idle sweep.
- **Drag and fling:** dragging still works; springs become instant, no momentum, no idle drift.
- **Custom cursor:** keep the label states (they are information); drop the follow lag.
- **Scrubbed footage:** a still frame.
- **Starting values (s11):** incidental hover turning is removed; a deliberate drag and the named views step between stills in one cut.

A visible motion on/off control in the page, as well as honouring the system setting, is good practice for any hero where pointer motion is the signature.

## Phone and performance

- **Every technique above has a touch version written in the brief.** The common ones: paint while pressed; drive the effect from scroll progress; an idle path; park it in its best frame.
- **Detect touch live,** not once at load: a laptop with a touchscreen changes mid-visit. Change hint wording with it ("Move your cursor" ↔ "Drag").
- **`touch-action: none` only on the object itself** or on a full-screen piece that is the whole page (`TOUCH.md` §2). Everywhere else, `pan-y`.
- **Check at 360, 390 and 430 wide and in landscape** that the touch version does something and the page can be scrolled past it with a thumb.
- **Cap pixel ratio** at 1.5 for shader effects and 2 for canvases.
- **Stop when settled, pause when off screen** (IntersectionObserver) or hidden (`visibilitychange`).
- **Cheap masks first:** CSS masks with custom properties before canvas-to-image encoding; a low-resolution buffer before a full one (soft effects don't need resolution).
- **Missing WebGL or a lost context:** show the still, never a blank.

## How it turns into slop

The stock version: a glowing blob chasing the cursor, tilt on every card, magnetic pull on every button, a custom cursor that lags, parallax on a hero headline, all on one page, with nothing on a phone.

Checks:
- **What does it reveal?** Say in one sentence what the pointer shows about the subject. "It looks cool" fails.
- **One per screen.** Count pointer effects in one viewport. More than one means cut.
- **The still parts are still.** Nav, headline and primary action don't move with the pointer.
- **The touch version is designed,** written down, and checked with a thumb.
- **Nothing essential is hover-only.** Every revealed fact is reachable by keyboard and touch.
- **It never lags.** Anything attached to the pointer (a cursor, a dot) updates within one frame; only weight is allowed to trail.
- **It stops.** No loop runs when nothing is moving.
