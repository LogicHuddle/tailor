# Product in motion

Motion where the product is the protagonist: it turns in the visitor's hand, travels from section to section, opens up to show how it is made, or lands on its next surface. Its job is to make a thing on a screen feel like a thing in the world: it has sides, weight, a back label, a place it goes.

- **Subtle:** the visitor turns it (drag, front and back buttons); it lands with a shadow; it is still otherwise.
- **Animated:** the product carries the page. It travels through sections, its pose follows scroll, it spins on variant changes, it takes itself apart on a guided tour.
- **None:** good photographs of the sides that matter, in a row, with captions. Nothing in this file is needed to sell a product; it is needed to make the product the page's signature.

It fits any client with one photogenic object: a kettle, a fountain pen, a bottle of olive oil, a pocket knife, a skateboard, a loaf. A service can use it only when it has a real object at its centre (a locksmith's key, a notary's seal, an architect's model). `sections/09-product-showcase-and-commerce.md` holds the layouts; this file holds the motion.

Related files: Study: `studies/s01-variant-stage-retint.md` (who moves at idle on a variant stage). Study: `studies/s03-scroll-camera-move.md` (a hand-off from scrubbed film to a live object). Study: `studies/s07-product-scroll-story.md` (one product carrying a whole scroll story). Study: `studies/s09-turn-in-hand.md` (turning the product by hand, in depth). Study: `studies/s10-walk-past-things.md` (items arriving on a rail or floor). Study: `studies/s16-one-continuous-place.md` (crossing a gap between panels). Study: `studies/s12-shop-the-picture.md` (side labels beside a subject that moves). Study: `studies/s26-one-object-step-by-step.md` (one product used step by step: the parts rig and a note per step).

## When to use / when not

**Use it when:**
- the product has a shape worth seeing from more than one side, or parts worth opening;
- one object can tie a page together (hero → what it is made of → how to use it → buy);
- the client has good assets: a clean cut-out, a 3D model, a turntable clip, or photographs of the same object in registered poses.

**Don't when:**
- the range has many equal products and no hero;
- the product is a service, a document or an interface (use `sections/08-how-it-works.md`);
- the assets aren't there. A product moving on a badly cut-out photo looks worse than a still. Never fake a model from a stock render. With no assets at all, `motion/drawn-object.md` draws the object in code and labels it as a sample.

## Techniques

### 1. The world changes, the product doesn't

**Move:** across a scene change, the product stays exactly where it is and the world around it changes: the background dissolves outward from the product, the stage colour changes, the props swap. The product is the shared element between scenes.

**Why it works:** the visitor's eye is on the product. If it never jumps, the cut around it reads as a transformation, not a new page. It also bridges two media: a film can hand off to a live 3D object, or a 3D object to a photograph, without anyone seeing the seam.

**How to build it:**
- End the outgoing scene (a clip, a still, a 3D pose) on a frame where the product sits at a known place. Compute the incoming version's position from that frame's fit on screen (the product's width as a share of the drawn frame, its base as a share of the height), not from guesses.
- Cover the old scene with a dissolve that starts at the product and spreads outward (cells filled in order of distance plus a little seeded randomness).
- Only then start the product's own motion (a part settles into place, a label turns), so the moment of the swap has no movement to compare against.
- Change the stage colour per scene; let the dissolve use the next scene's colour.

**Starting values (s01):** at idle, either the product floats (about 1.5% of its width, its shadow widening about 5% in step) or the props around it bob, never both.

**Starting values (s07):** inside a story, the swap to a real photograph crossfades at contact over a handful of frames (start at 0.1 s), quick enough to go unseen and not a one-frame pop, with nothing else moving. From film, hold the film's last frame under the swap, and step back into the film just short of its end so the rewind is seen.

**Starting values (s03):** inside a scrubbed scene, the order is park, swap, cover, act: the film reaches its last frame and the smoothing settles first. Where the object stays in view above the cover, the swap is the crossfade from 0.1 s above, with nothing else moving, finished before the cover starts; a one-frame swap is allowed only under a whole cover, where the cover passes over the object as well and the exchange cannot be seen. The stretch takes half to three-quarters of a screen of the arrival: cover about half, act about a third, at least a tenth held, since under half a screen one flick passes cover and act unseen and past three-quarters the visitor scrolls through a change already made. Register the pose from the frame's fit, base line first, and work it out again on every resize and for the phone crop. The filmed object fills at least a sixth of the frame's width, so a fit error of a pixel or two stays under one per cent of it. Cells are 1–1.5% of the stage width and never under about 8px, from a fixed seed so the cover is the same in both directions. The cover waits for one drawn frame of the object at its pose; until then the film's last frame holds as the arrival.

**Phone:** the same hand-off, with fewer, larger cells; the product's fit is computed from the phone frame.

**Motion level:** animated. Subtle: a crossfade of the background only, product fixed.

**When not to use it:** without a controlled final frame or a matching model. A misaligned hand-off is worse than a plain cut.

**For one product in variants on one screen,** the stage and its build spec are in `sections/09-product-showcase-and-commerce.md` ("The stage", "Build it to spec", "When there are no cut-outs").

### 2. The object that travels

**Move:** one product moves through the whole page: it stands in the hero, drops into its packaging, becomes the card in the buy section, lands where it is used. Each section is a stop on its journey.

**Why it works:** a single continuous object is the thread that ties sections into one story (discover → understand → choose → own), and everything each section says is read as being about that object. If it is the variant the visitor picked, every section is about *their* choice.

**How to build it:**
- A fixed top layer holds the travelling object above the scrolling sections. The page holds empty placeholder boxes where the object should be; their live rectangles are the anchors.
- Blend between anchors with scroll progress (or a stepped position), interpolating every field: x, y, size, rotation, depth, opacity, shadow. Ease inside the render function so scrolling back replays exactly in reverse.
- **Hand-off into a photograph:** at each stop, land the moving cut-out pixel-on-pixel on the same object printed in the next photo (in the box, on the table, in a hand), then let the photo take over: an invisible swap. This needs measured anchor points per image (the centre of a key feature and its width in source pixels).
- **Going into something:** a second copy of the container image clipped to its front lip, layered in front of the object and faded in near the end of the landing, turns two flat pictures into a believable "in".
- **The payoff:** for the last stop, two registered photos of the place of use, without and with the product; at the moment of contact the "with" photo crossfades in. A real photo of the product in use gives the realism a composite can't.
- If a 3D canvas draws the object, match the scene's scale to the page: at the object's depth, a scene unit should span one CSS pixel, so the object can be placed from an element's bounding box with no conversion.
- Hide sections that are fully off screen.

**Starting values (s16):** where page surface shows between panels, the object must pass behind it: put a copy inside each panel, place every copy from the same page coordinates, and let each panel's mask, rounded corners included, cut it, with frame, size and rotation identical. Where sections meet edge to edge, the single fixed top layer above is cheaper.

**Starting values (s07):** the landing runs destination, descent, contact, a breath, the scene settles, words, action: the descent takes up to half the beat, contact is the shortest event, and no word starts until the scene is still. The front-edge copy starts fading in when the product is about its own height from the opening and is fully on as the base crosses the edge; earlier hides the approach, later shows it lying on top. Siblings leave sideways and are gone by the handover's midpoint, so the travelling product is alone before it travels. A form change stays closed for the first and last sixth of the path, where the eye checks departure and landing.

**Phone:** fewer stops (hero, one explainer, buy), shorter distances; on small screens the object can simply be shown in each section in the chosen variant.

**Motion level:** animated. Reduced motion: each section shows the product still, in its pose for that section.

**When not to use it:** brands with many equal products; a journey with no natural stops. Very costly to build and to maintain; fragile on low-end phones.

### 3. Paths that bend

**Move:** when the product moves from one surface to another, each axis gets its own duration and curve: it slides sideways quickly, then keeps sinking and shrinking for longer, landing as the new surface rises under it.

**Why it works:** equal timing on every axis gives a straight, robotic line. Different timing per axis gives an arc, like a hand setting something down.

**How to build it:**
- Describe each pose as a bottom-centre point plus a width. Map some poses through a cover-fit unit (to stay locked to a background photograph) and others through a contain-fit unit (to stay locked to the interface).
- Give the image a fixed CSS width equal to its largest pose and scale it down from its bottom centre, so it is never upscaled.
- Horizontal travel over about 0.6–0.8s; vertical and size over about 1.4–1.8s with a delayed-drop curve; the new surface rises with a short delay.
- Each animated value is a channel that always starts from its live value, so an interruption is seamless.
- **Held in a hand:** draw the hand in front of the object so the fingers overlap its base; fix the object at a set fraction along the hand. A few pixels of overlap sell "in the palm".

**Starting values (s07):** scrubbed, put height on an accelerating power curve of exponent 1.5–2 (nearer 2 for a dense object) and drift and size on a smooth in-out; lean 5–10° at mid-path, level again before landing, since a lean says the object is in the air. Timed, it leaves at once: about half the distance in the first quarter of the time, and the last third only settles, which is when the landing is watched.

**Phone:** the same channels with phone poses; keep the close-up pose from covering labels.

**Motion level:** animated; subtle uses one shorter move.

**When not to use it:** never for UI responses; this is for scene-scale moves.

### 4. Turn it in your hand

**Move:** drag turns the product; letting go keeps its momentum; left alone, it spins slowly by itself; "front" and "back" turn it the short way round.

**Why it works:** direct manipulation builds the confidence of handling it in a shop. The idle spin advertises that it turns; resuming gently means it never fights the visitor.

**How to build it:**
- Source: a 3D model, or a real 360° clip decoded once into cached frames (one decode at a time; drop the duplicate last frame; fill any gaps from neighbours).
- While the pointer is down, the angle tracks the drag directly, without smoothing. On release, hand over the smoothed velocity (blend recent samples), clamp it, and let it decay exponentially. If the pointer rested for about a tenth of a second before release, there is no fling.
- Idle spin: after a few seconds of quiet, ramp up over most of a second to a slow speed (one turn every several seconds). Never snap to full speed.
- "Spin to side" takes the short way round with an in-out curve, duration growing with distance.
- Keep the front/back indicator true to the real angle, even mid-spin (front when the cosine of the angle is positive).
- A small readout (a dot on a bar, the angle in degrees) suits technical products.
- Cap frame time so a dropped frame doesn't fling the object.

**Starting values (s09):**
- **Drag and release.** A stroke across the stage turns the object half a turn to just over one, set from stage width so every screen agrees. Give the newest speed sample a half to two-thirds of the weight; zero the speed after about a tenth of a second parked. Clamp the release at 1.5–2 turns a second (at 2, each frame is 12° on, about where the eye loses the direction) and decay it with a time constant of 0.3–0.45 s, written against elapsed time. The study caps frame time near four frames (about 65 ms), above the 50–60 ms in `motion/carousels-and-sliders.md` §1, which stays the default, because that is "longer than an ordinary dropped frame, so normal jank still catches up, and short enough that a stall or a tab switch can't swing the object far in one step".
- **Idle, chosen by whether the front matters.** No privileged side: a constant turn of 4.5–6 s, held 2–4 s after any interaction and ramped back over about a second. Front matters, calm page: after the same quiet, about 20 s a turn, so the front stays near square for over three seconds a pass. Front matters, lively page: one demonstration turn of 1.4–2 s, then a 20–30° lean toward the pointer. After a named side is asked for, wait 6–10 s, since studying a side takes longer than glancing at it.
- **Named sides.** Always the short way; 0.6–1 s for a quarter turn and half as long again for a half (under half a second a half turn is a blur). Arrows step from the pending target, so quick presses never land mid-way. One owner of the angle at a time, in the order hand, target, coast, idle.
- **Frames.** 120 or more a turn unblended (a slow hand notices steps over about 3°), about 60 with neighbour blending (6°). Frames at 1–1.5× the stage's CSS size, starting at 1.25×. Drop the repeated last frame, or the object hesitates once a turn. One decode at a time, newest request wins. Give up after about three clip-lengths and keep the stills.
- **The lean.** With one cut-out, lean to 30° each way (about 20° for a deep object), pivoting at the base centre so it stays on its shadow. The limit is reached over a third to half the stage width; on release it returns in 0.4–0.7 s with no overshoot.

**Phone:** horizontal drag after a small intent threshold; vertical gestures go to the page. No wheel spin. Front/back buttons at 44px.

**Motion level:** subtle (drag only) or animated (idle spin, flick). Reduced motion: no idle spin; dragging still works.

**When not to use it:** products whose sides look the same; models of tens of megabytes without a poster and a progress ring where the object will appear.

### 5. The spin is the change

**Move:** a variant change turns the product a full revolution: a quick wind-up quarter turn, the new label or colour applied at the moment its back faces the viewer, then an elastic settle. In a line-up, every item turns once as the row glides, then the centre one sways and settles.

**Why it works:** swapping the face while it is turned away hides the cut; the wind-up and settle give weight. A full turn per step also shows the back of every variant as a bonus.

**How to build it:** wind up a fraction of a turn with a short ease-in (roughly 0.2–0.4s), continue to the full turn with an elastic settle (roughly 1–1.5s), and swap the label texture at the wind-up's end. A small sideways nudge and return adds life. Lock clicks until the settle is mostly done, or queue one. For a row: each item's spin is a full turn mapped through an ease-out of the step's progress; the centre item then sways a few degrees on a decaying sine.

**Starting values (s09):** on a turnable product, a variant spin cancels any coast and holds the idle until it has settled.

**Phone:** the same; shorten the settle slightly.

**Motion level:** animated. Subtle: out-then-in swap (`motion/transitions-between-states.md` §1).

**When not to use it:** formal clients (the elastic reads playful); products that would look damaged spinning (a cake, a bouquet).

### 6. The pose follows the scroll

**Move:** a product pinned in the middle of the screen changes its pose as the page scrolls past it: a slight tilt that levels out, a slow roll so its label travels round, a final turn to face the visitor at the end.

**Why it works:** each section shows a different face of the product, the change is gradual and reversible, and the last section gets a "look at me" moment.

**How to build it:**
- Write each rotation as a pure function of scroll (in viewport heights): smoothsteps between chosen scroll points, never accumulated deltas, so it reverses perfectly.
- Pivot at the base, so turns keep it standing.
- A soft shadow plane under it that shrinks as it turns toward the viewer; hide the shadow when the product is off screen.
- If the product is transparent (glass, liquid), let page content scroll *behind* it so the content is visibly bent through it: refraction is proof of a real material. Split content into a back layer that may be refracted (outline words, props, photographs) and a front layer that never is (every button, the solid headline words).
- Props that scroll faster than the page (a parallax factor above 1) and spin slightly with distance read as tossed past in a nearer plane.

**Starting values (s07):** story poses a little over half to three quarters of viewport height, centred a quarter to a third in from alternating sides, so each move crosses the screen. Keep rest tilt within about 15° of upright; past that a standing object reads as falling. The shown pose follows scroll with a time constant of about 0.1–0.2 s and never overshoots, which on a scroll-follow reads as wobble. After the last beat the product leaves at page speed with the last section.

**Phone:** a smaller product in the upper half, content below it, not behind it; pose changes over shorter distances.

**Motion level:** animated. Reduced motion: keep the scroll-driven pose (it is content, driven by the visitor), drop idle float and autoplay.

**When not to use it:** opaque products for the refraction part; any page where the content passing behind must be read.

### 7. The guided tour

**Move:** a looping tour takes the product apart one assembly at a time: the camera pushes to a part, it opens the way it really opens (unscrews, hinges, slides out), labels name its pieces, it closes, the tour moves on; it ends with an exploded view and reassembly.

**Why it works:** an exploded view is the clearest way to explain construction. Closing each part before the next keeps the whole object legible.

**How to build it:**
- Make everything a pure function of one playhead time: object pose, camera, labels, every readout. Each property has a keyframe track (time, value) sampled with smoothstep between keys. Sections are a table of start times with the label set and state for each.
- Because nothing accumulates, scrubbing and jumping are always correct.
- Labels: a few per section (more crowds the object), each anchored to a point inside the moving part, projected to the screen every frame, joined by a thin leader line to a label held in a fixed column left or right of the object.
- Controls: play/pause (a button and Space), a timeline rail with section ticks, a button per assembly that seeks slightly before its start so its opening plays. Manual toggles override the tour only until the next section begins. Drag to orbit, with pitch clamped.
- Readouts around the object may react to the same playhead, but only with real values. Invented telemetry is invented proof.

**Starting values (s12):** side labels only while the movement is slow and guided: if a mark travels more than its label's own width in the second or so a name and a detail line take to read, hide the labels and wait for rest. Two to four labels at a time, each a name and at most one detail line; past four the lines fence the subject in. Each label has a composed place in its column, clamped inside it, and shifts sideways by about a fifth of its mark's sideways distance from the centre (a sixth to a quarter: less looks pinned to the page, more blurs the text) at a fixed height. Keep a line's height of air between lanes and order them by the height of their marks, so no two lines cross; a label keeps the side it took while its set lasts, with words right-aligned in the left column and left-aligned in the right. The line is 1px and stops about half the text's size short of the words; the mark is a filled dot 4–6px, too small to look pressable, since it is not a control. Line and mark hold 3:1 against the ground and the subject's lightest and darkest areas; the words hold 4.5:1 at 12px or more. Marks read the playhead in the frame the subject is drawn, never eased separately; line and words fade out together when the mark goes behind the subject or out of frame. A new set fades in over 0.15–0.25 s in the same few label slots. Marks, lines and labels ignore the pointer. On a phone, labels and lines drop for one caption line under the subject, name first; the marks may stay.

**Phone:** keep the object, the current part's name and the assembly buttons; drop side panels. The tour waits for a tap to start.

**Motion level:** animated. Reduced motion: no autoplay; the assembly buttons jump to each opened pose, still.

**When not to use it:** products with nothing interesting inside; services. A long loop that hides the one thing the visitor came for.

### 8. Footage and interface as one object

**Move:** interface changes happen on exact frames of a real clip, so the person on screen seems to operate the page: an element reacts the moment a hand touches it, a choice changes the moment the hand moves it.

**Why it works:** cause and effect across media. The human in the footage becomes part of the interface.

**How to build it:** decode the clip into a frame cache and draw it to a canvas, scrubbed by a tweened playhead, so you control exactly which frame shows when. Never play footage backwards: reset with a hard cut to frame 0 hidden behind a card or a wash. Spring the interface element back after the hand lets go. Footage can also be steered directly: horizontal pointer movement scrubs a paused clip, measured as movement since the last event (not absolute position), and a new seek is issued only after the previous one has finished, so the browser is never flooded. Encode such clips with frequent keyframes.

**Phone:** a lighter clip; the same sync. Pointer-steered footage gets a drag or scroll version on touch, or a still.

**Motion level:** animated. Reduced motion: the result state, still, with the interface working.

**When not to use it:** without footage shot for it; serious services where play feels flippant.

### 9. Physics that match the thing

**Move:** give the product the physics of what it is. A hanging object swings from its hook when the pointer pulls it; items on a rail sway against the direction of scroll; a bottle rocks on its base when recoloured; a heavy object lands without bounce.

**Why it works:** matching physics feels natural instead of decorative, and tells the visitor something true about the object (it hangs, it is heavy, it is glass).

**How to build it:**
- **Pulled by the pointer:** work from how far the pointer is from the middle of the object as it is drawn, not from the middle of its box. The attraction weakens with distance and is gone about one object-width out. Move a few dozen pixels at most and lean a few degrees, pivoting at the real hanging point so the hangers stay attached. Frame-rate-independent easing (`1 − e^(−dt/τ)`, τ roughly 0.1–0.25s). Drift back to rest when the pointer leaves. Fine pointers only.
- **Sway against scroll:** each item a damped spring whose target angle is minus the scroll velocity, clamped to a few degrees.
- **Landing:** drop with a vertical-only motion blur proportional to speed, turned off before the end so the landing is crisp; a contact shadow that widens as the object nears the floor; a settle curve with no overshoot for heavy things, a small bounce only for light, playful ones.

**Starting values (s10):** items arriving on a rail drop 2–5% of frame height. The stagger is half a second to a second divided by the count, never under about 30 ms, below which neighbours read as simultaneous. Each landing is nudged into a short swing, neighbours in opposite directions, before the row goes still.

**Phone:** no pointer pull; scroll-driven sway still works; landings unchanged.

**Motion level:** subtle (pointer pull, landing) or animated (sway on scroll).

**When not to use it:** objects that shouldn't move (a logo, a face, a legal seal).

### 10. Still is a choice

**Move:** the product arrives once, beautifully, then stays completely still. Props, light and the world may move; the product doesn't bob.

**Why it works:** stillness reads as weight, value and confidence. An expensive object that floats looks like a screensaver. When props move and the product doesn't, the product reads as the anchor and the closest plane.

**How to build it:** the opening: fade from black almost still, then a short rise with a strong ease-out while a glow or light pool blooms behind it. Then nothing. Give idle motion to props instead, each on its own period and phase so nothing moves in step. A faint, squashed, mirrored reflection below a luxury product (low opacity, masked to fade) grounds it.

**Phone:** identical.

**Motion level:** any; this is the default for calm and premium clients.

**When not to use it:** playful brands where a gentle bob is part of the personality; even then, keep it small and stop it under reduced motion.

### 11. The ritual is the interaction

**Move:** the product arrives closed, with a hand-drawn arrow and a tag inviting one action (open it, pour it, light it, unwrap it). The action plays the product's own ritual, and what the ritual releases becomes the transition to the next section (the poured colour floods the screen; the steam becomes the next background).

**Why it works:** a tiny invitation turns watching into doing, and the payoff is the product's signature moment. Letting the release carry the visitor onward makes the brand's story the page's structure.

**How to build it:** many inputs trigger it: a tap, Enter, the first downward scroll, a drag that scrubs the ritual live and springs back if released early. If the visitor does nothing, it performs itself shortly after the entrance settles, so everyone sees it. The next section's background is the released material, rising from below with an edge shaped like it.

**Starting values (s16):** when the released material is the next section's own ground, its leading edge is that section's top: it starts as the top meets the foot of the screen and is complete one screen of scroll later, so no scroll is spent on a hold; start the section's content below the edge by the depth of the edge's shape. The edge leans and ripples across the width by up to a fifth of a screen on a slow clock, so it still moves when the visitor stops mid-way, with its position from scroll alone; past a fifth it stops reading as one edge. Give it a lit rim 1–2% of the screen deep, 8–15% lighter than the ground; stronger, and it is a stripe. Display words on the new ground may wait in a tone near the ground and turn solid as the material reaches them, solid before they cross mid-screen; nothing a visitor must read waits in the faint state. On a phone the edge follows the finger with a quarter of the desktop lag or none, since a trailing edge parts from its own content.

**Phone:** a tap or the first scroll triggers it; it never blocks scrolling.

**Motion level:** animated. Reduced motion: the opened state, still; the section below in place.

**When not to use it:** sites visitors come to with a task. Never lock the page's scroll waiting for the ritual: the first scroll should *be* the trigger, and scrolling must still move the page.

### 12. What it is made of, around it

**Move:** the product sits in the centre of a dotted ring; real ingredients or components sit on the ring; short callouts around it each carry a dot on the side facing the product.

**Why it works:** the ring reads as "everything belongs to this"; inward-facing dots tie each claim to the product without drawn lines.

**How to build it:** position everything in ring radii from the product's centre so the diagram scales with it. The ring fades in, the pieces pop in staggered with a slight overshoot from roughly half to two-thirds scale, then bob gently on their own phases; callouts fade in one by one. A short one-shot burst of the same pieces flying outward can mark the end of the section; one wave reads as a transition, a loop as decoration.

**Phone:** there is no room beside the ring, so the callouts stack over and under it and are held within the screen's edges.

**Motion level:** subtle (pop-in, no bob) or animated (scroll-linked pop-in, bob, burst).

**When not to use it:** products whose parts aren't real or can't be photographed cleanly; invented ingredient claims.

### 13. The parts rig: real parts, moved along their real paths

**Move:** one photo of the product is cut into its parts, and the parts move the way the product does. A slider extends out of the band, the cups swivel on their hinges, a lid lifts, a drawer slides out. Each movement is one step of using the product, and the scroll plays them in order.

**Why it works:** a buyer's question is often "how does it fit, fold or open?", and a still photo can't answer it. Moving the real parts of the client's own photo answers it with the real product, at full photo quality, with no model and no generated frames. Because only real mechanisms move, along their real paths, the motion is a fact about the product, not decoration (`from-the-images.md`, "Real parts, real paths").

**How to build it:**
- **Cut out first.** The photo is keyed to transparency (`engine/tools/cutout.mjs`, `from-the-images.md` §1b), so parts can overlap each other and the page. A part can't move inside a white box.
- **Draw from one photo, in photo coordinates.** Keep the source square (for example 1500 × 1500) and map it to the screen with one box: an offset and a scale. Every part, pivot, hotspot and note anchor is written in photo pixels and converted through that box, so all of them stay on the product at every size.
- **The cut line.** Cut where the real part separates: across a slider's shaft, at a hinge, along a lid's seam. A straight horizontal cut across both shafts of a headband is enough when the parts below it move together. Note the cut's height in photo pixels.
- **An overlapping seam.** Draw the piece above the cut one pixel past it, and the piece below from one pixel above its own top. Two pieces that only touch leave a hairline of page showing through when scaled; one pixel of overlap hides it.
- **Stretch a strip to extend a slider.** Take a thin strip of the shaft just under the cut (about 1% of the photo's height). To extend by `ext`, move the part below the strip down by `ext` along the shaft, and draw the strip scaled vertically by `(strip + ext) / strip`, so the shaft grows to fill the gap. If the shaft slants, shear the strip by the shaft's slope (`k`, horizontal pixels per vertical pixel) and move the part sideways by `k × ext` as well: `transform(1, 0, k·ext/strip, (strip+ext)/strip, 0, 0)` from the cut. The grown shaft is the shaft's own pixels, so its colour and shine match.
- **Rotate about the real pivot.** Find the point the part turns about in the photo (for cups on a headband, where each shaft crosses the cut line, so the cup assembly swings from the slider) and rotate the part about that point, mirrored on the other side (`+angle` on one, `−angle` on the other). Apply the rotation outside the slider's move, so the cup swivels on the extended shaft.
- **One damped playhead drives every step.** The playhead is the scroll position in screen heights, followed with frame-rate-independent damping (`v += (target − v)(1 − e^(−k·dt))`) and snapped when within a tiny distance. Every part's value is a function of that one playhead (`ease(ramp(v, start, end))`), never a timer or its own tween, so scrolling back plays every step backwards and the steps can never drift apart. Pin each step's section (`position: sticky`) and give it enough height for its steps.
- **Shadow and controls follow the parts.** The contact shadow drops with the extension; a hotspot over a real button in the photo is placed from the button's photo coordinates every frame.
- **Draw only on change.** Build a key from the playhead and the size; redraw the canvas only when it changes.

**Starting values (s26):**
- A 1500px photo, cut at 44% of its height across both slider shafts; a 14px strip (about 1% of the height) stretched; seams overlapping by 1px (strip drawn 0.6px taller).
- Shaft slopes of about 0.22–0.25 (each side its own, measured on the photo).
- Extension up to 44 photo pixels (about 3% of the photo's height, enough to read as "fully extended" without the shaft looking stretched), then back by 55% for "tighten to fit". Untested past that: check by eye that the stretched strip doesn't show.
- Cup swivel ±3.2°, as one out-and-back arc (`sin(π · progress)`) during the fit step; check larger swings by eye before using them.
- Damping `k` = 8 (a lag of about an eighth of a second); snap when within 0.0005 of a screen.
- Each step's section 180–260% of the screen's height. Timings are in screens of scroll from the section's top: extend from 0.05 to 0.5 of a screen, tighten from 0.68 to 1.05, swivel from 0.48 to 1.0. In a 200% section the movement takes roughly its first half, and the rest holds the end state while its note is read.

**Phone:** the same rig, the photo box sized to the stage's share of the screen (about two thirds of its height, the product up to 106% of its width) and the copy below. Notes stay above the product, never on the copy.

**Motion level:** animated. **Reduced motion:** each step jumps to its end state (the slider extended, then tightened, the cups at rest), with no tween and no damping; the parts never move between states on their own, and the step's note is shown beside the end state.

**When not to use it:** a product whose parts don't move, or whose moving part is hidden in the photo (the path can't be seen, so a moved part would be invented); a ground that won't key cleanly; a mechanism no review or spec mentions. Never add a part, a movement or a range the product doesn't have.

### 14. A handwritten note per step, with an arrow

**Move:** each step of the product's story gets a short note in a handwritten face, with a drawn arrow from the end of the words to the part it names: "fully extend the slider", "…then tighten to fit", "12 microphones listening", the name of the colour on show. One note at a time; it fades in as its step starts and out as the step ends, and its arrow follows the part as it moves.

**Why it works:** the note names the step the way a person would mark up a photo for a friend, so the visitor reads what is happening without a heading or a label list. The arrow ties the words to one part, which a caption under the picture can't do. Notes in the buyers' own words carry the review into the picture.

**How to build it:**
- **One note element and one arrow** (an SVG path), fixed above the stage and below the controls, both `aria-hidden`. The same words are in the copy for screen readers.
- **The anchor is a point on the product,** written in photo coordinates and converted through the photo's box every frame, so the arrow lands on the part while it moves (§13).
- **Place each note by its own offset from its anchor,** set per note, never one offset for all: the note's right end sits a little left of and above the anchor, then clamped inside the screen (12px from the sides, below the nav, 8px above the foot).
- **Compute each arrow per note** from where that note landed: it starts just past the end of the words, about two thirds of the way down their height, and ends on the anchor. Draw it as a cubic curve that leaves the words heading out and slightly up and comes into the anchor along the last stretch, with a two-stroke head laid along that last direction. Because the start depends on the clamped note, the arrow never points from where the note would have been.
- **Never over a control or the copy.** Before fixing a note's offset, check its box (and its arrow's) against every control on screen and the copy block, at desktop and phone sizes; move the offset until neither covers them. A note over a button blocks the button for the eye even when pointer events pass through.
- **Measure the note's width when its words change,** and again when the web font has loaded, or the arrow starts inside the words.
- **One handwriting face, one colour** (the accent's text colour), tilted a few degrees, used for these notes only.

**Starting values (s26):**
- Note size `max(22px, 36 × u)`, where `u = min(100vw / 1440, 100vh / 900)`; 23px on a phone. Tilt −5°.
- Default offset: the note ends 70px left of and 50px above its anchor; a note near a control gets its own (for a button, 90px left and 200px above).
- Arrow: stroke 2.2px, round caps and joins. First control point `(|dx| × 0.55 + 6, −6)` from the start, second `(dx × 0.15, dy × 0.55 + 4)` back from the end; head strokes 6px either side, 11px back from the tip.
- Fade in and out over 0.12 of a screen of scroll at each end of the step's window, with a gap between windows so two notes never show at once. The first note waits about 0.9 s after load and fades in over 0.5 s.
- On a phone the note sits 60px higher, its top kept at least 76px down (a 64px bar plus a gap).

**Phone:** the same notes, above the product and never on the copy below it; shorter words where a note would wrap (notes never wrap).

**Motion level:** any. With motion 1–3 the notes stand still at each step. **Reduced motion:** each note shows at its step, at its end-state position, with no fade and no movement.

**When not to use it:** notes that would repeat the heading; more than one note on screen at once; a page whose copy already sits on the product. The handwriting is for naming steps, never for prices, legal lines or anything the visitor must read to act.

## Reduced motion

- **The product is always shown,** in its most explanatory pose for each section (front, or the opened state, or the pose where the annotations are true).
- **No idle spin, no float, no autoplaying tours.** Turning by hand still works.
- **Travelling objects become still objects** in each section, in the chosen variant.
- **A parts rig shows each step's end state,** cut to without a tween (§13).
- **Scroll-driven pose may stay** when the visitor's scroll drives it and it is small; drop large swings and camera dives. A parts rig is the exception: it jumps to each step's end state (§13), because a part moving under the visitor's scroll is still a mechanism in motion.
- **Spins on variant change become instant swaps;** flights to the bag become a count update and a spoken confirmation.
- **Starting values (s09):** a turnable product starts at the front; dragging still turns it, with no coast; named sides cut; no opening turn; the front notes are always present.

## Phone and performance

- Cap canvas resolution at a device pixel ratio near 2. When the average frame time goes over budget, drop post-processing first, then extra objects, then resolution, never below 1.5; climb back slowly.
- **Starting values (s09):** on a turning stage, cap the pixel ratio at 2 and fall to 1.5, last, when frame time runs over. Keep a sharp still at rest and cache only the band the object occupies over it, so memory falls to a fraction. Crossfade from the still to the live source over 0.6–1 s, slow enough to hide the small difference in sharpness. When 3D can't run, the named sides swap pre-rendered stills and the drag hint never shows.
- Compile shaders and upload textures before the first reveal, one per frame, so the first movement has no hitch. A poster image sits where the object will appear; a progress ring there shows real loading.
- Model files: keep them small (compress geometry and textures); a turntable clip at modest width is often lighter than a model.
- Re-render the 3D canvas only when something changes; pause it when off screen and when the tab is hidden.
- Sprite sheets for cut-outs give one request and instant swaps; crop them in place.
- On phones, drop the props layer and the parallax first, then the shadows' blur; keep the product.
- A product moving across the screen must never cover the buy button or text being read. Check at 360, 390 and 430 wide, and in landscape.

## How it turns into slop

The stock version: a glossy product render floating and bobbing in the middle of a gradient, spinning forever on its own, with three-word benefit labels drifting around it and a "drag to explore" hint nobody needs. Or a 30-megabyte model that loads behind a spinner, jumps when the page scrolls, and covers the copy.

Checks:
- **Does the product's motion say something true** about it (it opens, it pours, it hangs, it has a back label)? If it only floats, cut it.
- **Is the product the anchor** in each scene change, or does it jump?
- **Does anything spin or loop by itself** for more than five seconds without a pause?
- **Are the assets real?** A clean cut-out or real model of the client's product, not a lookalike.
- **Are any numbers on or around the product invented?**
- **Load it throttled on a phone.** Is there a poster, a real progress indicator, and a usable page before the 3D arrives?
