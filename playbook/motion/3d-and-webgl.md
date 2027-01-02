# 3D and WebGL

Real-time 3D, shaders and canvas rendering: the tools for when an object, a material or a physical effect *is* the idea. This file covers how to decide whether you need them, the cheaper ways to get the same result, how to build a scene that never blocks the page, how to mix HTML with 3D, and the budgets and fallbacks that keep it working on phones and for everyone.

It belongs to the **animated** motion level, with two exceptions: a still render or a single pre-rendered loop works at **subtle**, and at **none** the design uses the scene's best still frame. A 3D scene is almost always the page's signature. A page rarely has room for two.

Related files: Study: `studies/s03-scroll-camera-move.md` (a live object registered to the last frame of scrubbed footage). Study: `studies/s04-detail-opens-from-item.md` (an item that flies out of a set, lands and then opens). Study: `studies/s11-pointer-turns-footage.md` (filmed footage fitted so no rectangle shows). Study: `studies/s19-wander-a-large-body.md` (a body of many textures, with the list as its semantics). Study: `studies/s20-place-as-the-menu.md` (regions and spots on a map or globe). Study: `studies/s25-picture-from-marks.md` (a photograph sampled into marks and drawn live).

## When to use / when not

**Use 3D or shaders when:**
- the product is an object the visitor wants to handle (a shoe, a bottle, a piece of furniture, a toy) and turning or opening it answers a real question;
- the client's promise is a physical phenomenon you can let them drive (water clearing as it passes through a filter for a purifier, ink spreading into paper for a print studio, sound waves settling in a room for an acoustics firm);
- one rendering rule can turn all the client's images into a signature (every photograph redrawn as engraving lines, as dots, as woven thread);
- a material is the point (glass for a glazier, fabric for a textile printer, foil for a print finisher).

**Don't, when:**
- a photograph, a short loop or a pre-rendered clip would show the same thing. They look better and cost a fraction;
- the 3D is an abstract shape standing in for a product that has a real screen or a real face;
- the audience is mostly on older phones or slow connections and the scene would be most of the page's weight;
- the scene is decoration around copy that has to be read.

**The cost ladder.** Climb only as far as the idea needs:
1. A still render or photograph with real contact shadows.
2. CSS 3D: thickness from stacked layers, hinges, flips, orbits. No library.
3. A pre-rendered clip scrubbed by the pointer or by scroll, or a cached set of frames picked by input.
4. A 2D canvas or filter effect over footage (refraction, ripple, line rendering).
5. Real-time 3D with a model, lights and a camera.

When rung 5 is a whole place or machine that should look real, read `realistic-3d-model.md` before building: scale, surfaces, foliage, light, lens and speed. When it is a place people buy, rent or book, read `place-tour.md` as well. When it is one object that opens or works, read `modelled-object.md` instead; when the visitor builds it up or changes it, `changeable-object.md`. For such an object, don't stop at a flat drawing because it is a lower rung: a drawing can't show depth, and here depth is the point (`../LESSONS.md` #44). Skip `realistic-3d-model.md` for a single product on a stage, a flat illustrated scene or a shader effect.

## Techniques

### 1. The scene upgrades, it never gates

**Move:** stack the layers so there is always something finished on screen: a still image first, then a looping video of the same view, then the live canvas, each fading in only when it is ready.

**Why it works:** heavy assets improve the scene instead of blocking it. A slow connection gets a good still; a fast one gets the full thing; nobody sees a blank or a broken frame.

**How to build it:** the still is the section background and also the video's poster. The video starts muted, inline, and fades in on its first frame. The canvas sits at opacity 0 and fades to 1 over 0.8–1.5s once the model is loaded and the first frame is drawn. Directional shade gradients for text legibility sit between the video and the canvas (a darkening on the text side, a thin one under the nav). Normalise any model to a fixed size by its bounding box so swapping models never breaks the layout. If the graphics context is missing, a shader fails to compile, an image fails or the context is lost, a class on the section switches the canvas off and the still on.

**Phone:** often stop at the still or the loop. Load the model only on fine pointers or on an explicit "turn it" tap.
**Motion level:** animated for the full stack; subtle stops at the loop; none shows the still. Under reduced motion, the still.
**When not to use it:** never skip the still underneath; only drop the upper layers when the still already says everything.

### 2. Fake it with footage first

**Move:** render or film one movement (a turn, a head looking left to right, a lid opening), and let input pick the frame instead of playing it.

**Why it works:** the visitor steers the scene, which reads as real-time 3D, at the cost of a video file and with render or film quality.

**How to build it:**
- **Pointer-driven:** map pointer x to clip time, with a dead zone of 10–15% at each edge so the ends are reachable; ease the playhead toward that target each frame (a smoothing factor around 0.1–0.2 at 60fps). Only issue a new seek once the previous one has finished.
- **Encode for seeking:** a keyframe every few frames, and fetch the whole file as a blob so seeks never wait on the network. Never stream a clip you intend to scrub.
- **Frame cache for heavy scrubbing** (backwards, by scroll, or with one keyframe): decode once into images. Either play the clip once off-screen and grab frames as it plays (a frame callback where supported), or decode with the browser's video decoder in workers, convert to compressed images, and keep a small least-recently-used set in memory (a few dozen decoded frames) with prefetch ahead of the playhead and a few behind. When the playhead asks for a frame that is still decoding, show the closest one already in memory; a slightly wrong frame is better than a frozen one.
- **Sub-frame blending:** draw the frame below the playhead, then the next one on top at the fractional amount. Low frame-rate footage then scrubs smoothly.
- **Ping-pong loops:** only for gentle footage with no direction (mist, rippling water, breathing light), capture its frames once and play them forward then back, so there's never a visible restart. Never for a camera move or anything directional (`MOTION.md` principle 13).
- **Ultra-wide screens:** paint each side with that frame's own average edge colour and feather the frame into it over a few percent of its width, so no letterbox bars appear.
- Cap captured frame width (around 1,000px is plenty for a background) and de-duplicate by time.
- **Starting values (s11):** crop to the subject's widest frame plus the feather, contact shadow included, or the shadow stays frozen while the subject turns. Feather 8% of the crop on the sides and top, up to 12% if a band shows, stopping before the subject's outline. Or, over a pale page, brighten until the backdrop's darkest corner measures white (no further) and multiply over the page colour. Cache frames only as fast as the decoder still delivers every one. Budget a frame store or a pose set by memory as well as bytes: a decoded picture costs width × height × 4 bytes whatever its file size (a 600 by 800 frame is about 2 MB, so 70 come near 135 MB). Store at the drawn size, cap the pixel ratio at 2 and send smaller pictures to narrow screens. Load by how soon a picture can be asked for: the rest picture, then whatever the first two seconds can call, then the rest outward from straight ahead, a few at a time. A picture that hasn't arrived is skipped, never shown as a gap. Footage shot on a flat key colour is keyed once as each frame enters the store, never on every draw.

**Phone:** a smaller frame set, or the still. Pointer-driven scenes need an idle drift or a drag (technique 10).
**Motion level:** animated; subtle can use a ping-pong loop with no input. Under reduced motion, the still.
**When not to use it:** when the visitor needs to see the object from angles you didn't film, or change it (colour, parts). Then it needs a real model.

### 3. CSS and the 3D library share one camera

**Move:** set up the WebGL camera so its units are screen pixels and its perspective equals the CSS perspective. Then HTML elements in CSS 3D and objects in WebGL live in the same space, and an object can pass in front of an HTML panel and then behind it.

**Why it works:** the depth handoff sells the illusion that the 3D object really moves through the page, and HTML stays crisp, selectable and accessible.

**How to build it:** pick a narrow field of view (roughly 15–25°) so perspective stays gentle. Camera distance D = (viewport height / 2) / tan(fov / 2). Use D as the CSS `perspective` too; world units equal CSS pixels at z = 0. For an object that must pass behind an HTML layer, use two canvases, one above and one below that layer; each frame compare the object's z with the HTML surface at its x, and move it to the lower canvas when it falls a few pixels behind. Render only when a "needs render" flag is set.

**Phone:** the same maths; recompute D on resize.
**Motion level:** animated.
**Reduced motion:** objects already in their resting place.
**When not to use it:** when the object never needs to cross HTML. A single canvas behind the content is simpler.

### 4. Real HTML inside 3D objects

**Move:** when content appears inside a 3D object (a box that opens, a screen on a device, a page in a book), put real HTML there, positioned over the object's projected face, instead of drawing text into a texture.

**Why it works:** the text stays sharp at any resolution, selectable, translatable and readable by screen readers, while looking like it is inside the object.

**How to build it:** take the face's four corners in the final pose, project them to the screen, and use their bounding box. Fit an HTML card into it with one scale factor (the smaller of height ÷ design height and width ÷ design width) driving all inner sizes, with a compact mode when the box gets small and a pixel floor on every text size (never below about 12px). Children fade and rise a few pixels, staggered 40–80ms, once the object stops. Labels that must be painted into textures are rendered only after fonts have loaded.

**Phone:** a portrait pose where the face is large; if it can't be at least about 280px wide, show the content as a sheet instead.
**Motion level:** animated; subtle shows the object already open.
**Reduced motion:** the object is already open and the content shown.
**When not to use it:** for long reading. More than a short card's worth of text belongs on a plain page or sheet.

**Starting values (s04):** when the face is the inside of an item opened after a flight, it repeats the content column's first few facts, sized from the item's width, and is hidden from assistive tech because the column is the copy that is read out; under the 12px floor, leave the face plain and let the column do the work.

### 5. Place 3D by the layout, not by eye

**Move:** compute the object's size and position from the viewport and from the measured position of the copy, so it sits exactly beside or below the text on every screen.

**Why it works:** a 3D object placed by hand drifts into the copy on some screens and floats far away on others.

**How to build it:** on desktop, size from both axes (the side is the smaller of a share of the width and a share of the height, so it never outgrows either) and place the centre at fixed fractions of the stage. On phones, measure the bottom of the copy block and place the object below it, sized to the smallest of most of the width, under half the height, and a pixel cap. Choose the camera so z = 0 is 1:1 with CSS pixels and use a view offset to keep the object at its layout point. Recompute on a debounced resize (50–100ms) and after fonts load, because fonts change where the copy ends. Hero minimum height on phones: max(100svh, enough for copy plus object).

**Starting values (s03):** to register a live object to filmed footage, use a narrow lens, a field of view of 15–25°, in the film's last shot and in the live camera alike: at that angle the object has almost no perspective of its own, so it lies on the filmed outline and keeps its shape when it later moves. Set the camera so one scene unit is a known number of screen pixels, and the pose is arithmetic: the object's width as a share of the frame, its base line as a share of the height, and its centre, passed through the picture's own cover scale and anchor.

**Phone:** this is what makes the phone version hold.
**Motion level:** any level that shows a 3D object, including a still render.
**When not to use it:** never place by eye; the only exception is a full-bleed scene with no copy beside it.

### 6. One guide through a long page

**Move:** a single 3D object lives in a fixed layer behind the content and moves to a planned pose for each section: position, size and angle. Its idle motion speeds up while the visitor scrolls.

**Why it works:** a recurring object gives a long page continuity and gives the eye somewhere to rest between dense sections. Tying its life to scroll speed makes the page feel alive and responsive.

**How to build it:** a list of poses, one per section, keyed to section tops (offset by fractions of the viewport height). Between two poses, interpolate on the scroll progress with an in-out curve, then ease the live pose toward that target each frame with a frame-rate-independent exponential (k = 1 − e^(−rate·dt), rate a few per second). Pose values in viewport-relative units: position as fractions of the viewport, size as a share of viewport height, rotations in radians. A slow idle bob of a percent or two of its size, period several seconds, plus tiny wobbles. Shader or idle time runs faster with scroll speed: add a boost proportional to scroll velocity, capped so a fling at most doubles or so the pace. Phone poses override only position and size. It pairs well with a fixed backdrop of two or three layers crossfaded by scroll, each matching a stage of the visitor's journey (an inviting opening, a quiet working middle, a warmer close); pause any backdrop video once it has fully faded out.

**Starting values (s25):** when a cloud of points re-forms into another shape on scroll, pair the points at random between forms, since paired in scan order the cloud slides across as a sheet. Let it swell and scatter most at the middle of the change, on a curve that stays near zero for the first and last tenth, so the scatter hides the moment it is neither shape; tie it to scroll position so it reverses exactly.

**Phone:** phone poses keep the object out of the text column; consider a still version per section on low-end devices.
**Motion level:** animated, usually as the signature.
**Reduced motion:** the object snaps to each section's pose, no idle motion, redrawn only on scroll.
**When not to use it:** when the object has no link to the brand story, or sections are mostly visited by deep link (the journey depends on scroll order).

### 7. Light that matches the brand, or light that sells the real thing

**Move:** choose one of two lighting goals and set the renderer for it.

**Why it works:** most 3D looks wrong because its colours don't match the flat page around it or its objects float. Both are lighting problems.

**How to build it:**
- **Matches the flat brand:** strong ambient plus a soft hemisphere light, a weak key, a warm fill, no tone mapping, and shadows only on an invisible shadow-catching floor (roughly a fifth to a quarter opacity). Front faces then render almost exactly as the brand swatches, and the 3D sits on the page like an illustration. A narrow field of view (under about 25°) with a slight downward tilt keeps perspective nearly flat while showing tops. Surface detail from a normal map rather than geometry.
- **Sells the real object:** a long lens (13–20°) for low distortion, a warm key from upper left with soft shadows, a warm fill so shaded sides stay warm instead of grey, matte low-albedo materials so the key doesn't clip, fine grain on props, a soft contact shadow under every object that spreads and fades with height, and darkening where bases meet the floor. The floor and backdrop the visitor sees need not be 3D at all: paint them as a CSS gradient behind a transparent canvas, and give the scene an invisible ground whose only job is to catch shadows.
- For glass and metal: an environment of a few soft rectangular studio lights rather than a photograph, so reflections are clean and on-brand.

**Phone:** lower shadow-map resolution; bake shadows where the scene is static.
**Motion level:** any level that shows rendered objects; it applies to stills as much as live scenes.
**When not to use it:** never skip choosing; pick "matches the brand" for illustration-like pages and "sells the real thing" when the visitor will buy the object.

### 8. Shaders over footage

**Move:** use a shader or filter to make footage do something physical: ripple around the pointer, refract through a glass panel, or redraw itself in a brand rendering rule.

**Why it works:** the footage stays real; the effect adds the one physical behaviour that makes the panel, the pointer or the brand feel present.

**How to build it:**
- **Pointer ripple:** the video as a texture each frame; offset sampling by a sine of distance from the pointer minus time, with an amplitude well under 1% of the frame, limited to a radius around the pointer (a fifth of the screen or less) and faded by a "presence" value that eases toward 1 or 0 as the pointer enters or leaves. Split red and blue by a fraction of a percent at the ripple's edge. Zoom the view in by a few percent to leave room for a slight lean toward the pointer.
- **Glass that refracts:** a duplicate of the background drawn inside the panel every frame, aligned pixel-for-pixel with the real one (offset by the panel's screen position, sized to the viewport, same cover-fit maths). Distort it with a noise field masked to the panel's edges, so it bends strongly at the rim and barely in the middle, and bend red, green and blue by slightly different amounts (each channel 10–20% less than the one before). A faint frost sheen and an inner top highlight on top. Render the copy at 1× device pixels; it's soft anyway, and filter cost scales with pixels. Size the filtered element beyond the panel so its own edge artefacts fall outside what's visible.
- **A rendering rule as a signature:** every image and clip redrawn by one rule, such as vertical bars whose thickness follows brightness. Average the source down so each cell reads one tone, then draw per cell. Animating the tonal levels from "draws nothing" to the final setting gives every image a free draw-in reveal. The same rule can draw the transition band between two sections, so the boundary becomes part of the art.
- **Starting values (s25):** for a picture drawn live from the client's photograph, the photograph itself is never shown, only read. A lattice takes one source pixel per mark: draw the subject into an offscreen buffer as many pixels wide and high as there are columns and rows. Free points are placed by weight, a small base everywhere so the interior is never empty and most of it on edges and the rim (blur the tone by a few pixels first, or grain counts as edges). Start near 40 thousand points for one silhouette object (under about 20 thousand, thin features break into dashes; past the point where outline points touch, more add cost but no edge), drawn a few screen pixels across at a fixed size, so the count and not the size states the form.
- **Live icons from one sheet:** several animated icons cropped from one shared video and keyed against its ground colour in a shader, so the same live icon sits correctly on both a dark and a light card face. One decoder feeds many canvases.

**Phone:** ripple and lean off (no pointer); refraction at reduced size or replaced by a frosted fill; rendering rules at capped pixel ratio (about 1.5).
**Motion level:** animated; a rendering rule applied to stills also works at subtle.
**Reduced motion:** the plain still or the fully drawn final state.
**When not to use it:** over footage that already carries the message, or under text that must be read; a distorted ground costs legibility.

### 9. Physics on a fixed clock

**Move:** anything simulated (cloth, a deformable image, a spring chain, things settling in a pile) runs on a fixed timestep, independent of the frame rate.

**Why it works:** physics tied to frame rate behaves differently on a 120Hz laptop and a 60Hz phone, and tears or explodes when a frame is slow.

**How to build it:** accumulate real time and step the simulation in fixed slices (several steps per displayed frame, such as 1/120s to 1/240s), with a cap on steps per frame so a slow frame can't spiral. Clamp frame time (1/30s is a sensible cap). Add a correction pass where the model can fold (force rows and columns of a mesh back into order with a minimum gap). Cap pull distances softly with an exponential limit. Warm a simulation up before the first frame so it appears already at rest. Stop the loop when its energy falls below a threshold, and restart on input.

**Phone:** fewer points (a coarser grid), the same timestep.
**Motion level:** animated.
**Reduced motion:** no wind, no idle forces; direct manipulation can stay.
**When not to use it:** when a keyframed animation would look the same. Simulate only what the visitor can disturb.

### 10. A virtual pointer for when there is none

**Move:** pointer-driven scenes get a slow virtual pointer that drifts on its own before the first move, after a few seconds idle, when the pointer leaves, and always on touch.

**Why it works:** touch visitors never hover, and an idle desktop shouldn't look frozen. The scene demonstrates its own interaction.

**How to build it:** a slow circle or Lissajous path (two sines at unrelated speeds, a full loop taking 10–20s, sweeping most of the stage horizontally and less vertically) feeding the same target the pointer feeds, so the easing is shared. Smooth noticeably more slowly when idle than when active (around a third of the rate). Start after 3–6s without movement. Anything moving on its own for more than five seconds needs a pause control.

**Phone:** this is the phone version, plus drag where dragging makes sense.
**Motion level:** animated.
**Reduced motion:** no virtual pointer; the scene rests in its best pose.
**When not to use it:** if the drift would pull the eye from copy being read; then rest in the best pose until touched.

### 11. Hit-test the shape, not the box

**Move:** decide what was clicked or hovered from the object's real shape.

**Why it works:** canvas scenes have no DOM elements to hit; bounding boxes make empty corners clickable and steal clicks from neighbours.

**How to build it:** for a picture, a small alpha map of the image (only opaque pixels count). For regions of a photograph, rectangles and ellipses in design-frame coordinates, first match wins. For real 3D, ray-cast against simplified meshes. Change the cursor to say what will happen (grab, pointer) only over real targets; never hide the system cursor.

**Starting values (s19):** over dense small pieces, smooth the pointer position over 80–150 ms, since less shows hand jitter and more lags. (The study's pointer swell, which grows a piece and steps its neighbours out, is left out: hover never resizes anything or pushes a neighbour, `MOTION.md`.)

**Starting values (s20):** hit-test a region's outline, not its bounding box, and where a dot sits inside a region, the dot wins. Neighbouring regions' boxes overlap; their outlines don't.

**Phone:** the same, with targets enlarged to at least 44px around their centre.
**Motion level:** all levels; it is about input, not motion.
**When not to use it:** for plain rectangles, where the box is the shape.

### 12. Frame the viewer like a plate

**Move:** when a 3D model is inspected (a product, a specimen, a part), frame the viewer with the conventions of the client's own publications: corner brackets, a scale bar with a real size, a catalogue number, a short dated caption.

**Why it works:** borrowed conventions of authority (a museum plate, a technical drawing, a spec sheet) make a playful or abstract model feel rigorous, and give the canvas real information around it.

**How to build it:** thin L-shaped brackets inset at the stage corners; a scale bar under the model with a real-world measurement; buttons and keys for rotate, zoom and reset next to the canvas, not only drag; a 2D view or spec list as an alternative.

**Phone:** the info moves to a bottom sheet; controls stay reachable by thumb.
**Motion level:** subtle and animated; at none, the plate frames a still.
**Reduced motion:** no idle turn; controls still work.
**When not to use it:** for playful brands with no publishing or technical tradition; the rigour would feel borrowed. Never invent a catalogue number or measurement.

### 13. Accessibility of canvas scenes

**Move:** nothing essential lives only in the canvas.

**Why it works:** a canvas is a picture to assistive technology. Everything it does must also exist as real controls and text.

**How to build it:**
- The canvas carries an accessible label describing what it shows and what can be done with it ("A blue ceramic jug you can turn by dragging").
- Every action available in the scene has a real button somewhere: either visible controls for rotate, zoom and reset, or, where each object is itself a choice, an ordinary button for each one, kept in the page for keyboards and screen readers though hidden from view. Arrow keys work when the canvas is focused.
- Text that matters is HTML (technique 4).
- Status changes (an item opened, a variant chosen) go through a polite live region.
- `prefers-reduced-motion` gives a designed still pose; `prefers-reduced-transparency` replaces refracting glass with a solid panel.
- Hide off-screen or back-facing items from assistive technology and from the tab order.
- **Starting values (s19):** for a large body, the scene is built from list markup, and with scripts off that list is the page. The list control is visible at first paint, at least 44px, and shows each piece once with the real count; focusing a list item turns the body the short way to that piece (`LESSONS.md` #13). Any state that takes the wheel or touch has a fixed way-out control, and Escape does the same.

**Phone:** the same controls, 44px targets, reachable without dragging the canvas.
**Motion level:** every level that has a canvas.
**When not to use it:** never optional.

### 14. The pointer does the product's job

**Move:** the pointer performs what the product does: it wipes condensation off a window for a glazing firm, lifts a stain for a cleaning service, reveals the finished room under a builder's bare walls. The effect heals back by itself within a second or two, so it invites another pass.

**Why it works:** the visitor proves the promise with their own hand. Healing means there is nothing to undo and every pass feels fresh.

**How to build it:** two images aligned pixel for pixel (before and after). Paint the pointer's path into a small offscreen mask (a few hundred pixels wide is enough, since it is blurred anyway) with soft round stamps along each segment, larger when the pointer moves fast; break the stroke on big jumps. The mask fades each frame with a time constant around a second; stop the loop once nothing is left to fade. Composite the second image through the mask, with a slight wobble at the edge so it reads as a material, not a cut-out.

**Phone:** the finger paints the same way on a drag that starts on the image; a short demo stroke plays once when the image enters view. Keep vertical scrolling free outside the image.
**Motion level:** animated.
**Reduced motion:** a static half-and-half view with a draggable divider, which still shows both states.
**When not to use it:** when before and after aren't real images of the client's own work, or when the effect would be a gimmick unrelated to what they sell.

### 15. Open from the thing that was clicked, sized by the gap you need

**Move:** an object that opens (a door, a lid, a cover, a drawer) starts from the exact element the visitor clicked, and its opening is computed from how much space the content inside needs, not from a fixed angle. A small press before and a small overshoot after make it feel heavy.

**Why it works:** starting from the clicked element keeps the visitor's eye on one continuous object. Fixing the gap instead of the angle means the content fits on every screen width; a fixed angle opens too little on phones and too much on wide screens.

**How to build it:** read the clicked element's rectangle and animate from it. For hinged parts, choose a target gap (a share of the width, clamped to a minimum and maximum in pixels), then step through candidate angles and take the first whose projected gap reaches it. Before opening, press a degree or two the wrong way (200–300ms); after closing, swing a little past shut and spring back (under 200ms). Reveal what's inside in sequence once it stops: frame, then title, then details.

**Starting values (s04):** when the opening follows a flight, start the swing at touchdown (within the last tenth of the flight or a few frames after), because earlier it competes with the flight and more than about a quarter of a second later it reads as a second event. Swing 0.4–0.6 s with no press or overshoot, the short open of the subtle level, so it stays the flight's last beat; the press and settle above are for a few weighty objects and add their own time. Where the content sits on the inside face rather than in the gap, foreshortening sets the angle instead of the gap: stop at about 140–150°, since folded flat the part lies face-on and doubles the item's width. The cascade and the action never wait for the swing, and on the way home the part swings shut within the first third of the flight, so the item reaches its slot in the pose the slot holds.

**Phone:** the gap rule usually gives a wider angle on narrow screens; that is correct. Targets stay at least 44px.
**Motion level:** animated; subtle drops the press and overshoot and keeps a short open.
**Reduced motion:** the object appears already open, content shown.
**When not to use it:** for frequent actions (menus, filters). Weight and anticipation are for rare, rewarding opens.

### 16. Many of one thing, drawn as one

**Move:** when a scene repeats an object (tiles, seeds, bottles on a shelf, bricks), draw every copy in a single call.

**Why it works:** the cost of a scene is often the number of separate things drawn, not how detailed they are. A thousand simple meshes can stall a phone that would draw one large mesh with ease.

**How to build it:** in three.js, one `InstancedMesh` for copies that share a shape and a material, each with its own position and tint (`setMatrixAt`, `setColorAt`, then mark that attribute as needing an update). Copies that never move on their own can be merged into one geometry instead. Pointing still works: a ray hit reports which copy it met. After moving copies far, recompute the bounding sphere, or they vanish at the screen's edge. Look at `renderer.info.render.calls` before and after.

**Phone:** lower the count, not the detail of each copy; `count` can be reduced while running.
**Motion level:** every level that has a live scene.
**When not to use it:** a handful of objects, or copies that each need their own material.

### 17. Draw when something changed, and clean up after

**Move:** the scene draws a frame only when it has a reason to, and gives its memory back when it is taken away.

**Why it works:** an object at rest, drawn sixty times a second, drains a battery to show the same picture. Models and textures that were swapped out stay in graphics memory until told otherwise, so a page with variants grows heavier with every press.

**How to build it:**
- Set the "needs render" flag from everything that can change the picture: a drag, a scroll that moves the pose, a resize, a texture that has just arrived. Several causes in one frame still draw once. With eased or damped motion, keep the flag up until the movement has settled, or it stops short. The place kit has this ready (`engine/kit/place/rest.mjs`).
- Removing a mesh from the scene frees nothing by itself. Call `dispose()` on its geometry, its material and each of its textures, plus any render targets and controls. Shared ones go only when their last user goes.
- Keep the variants the visitor is likely to return to, and dispose of the rest. If something disposed is needed again it is uploaded again, at the cost of one slow frame.
- Check for leaks: switch variants twenty times and read `renderer.info.memory`. The numbers should level off.

**Phone:** this matters most here, since the browser may drop the whole context when memory runs out. Handle `webglcontextlost` by showing the still.
**Motion level:** every level that has a live scene.
**When not to use it:** a scene that truly never rests can skip the flag, but never the pause off screen.

## Reduced motion

The scene parks in its most explanatory pose and stays usable:
- turning objects show their best angle; persistent guides snap to each section's pose;
- scrubbed clips show their key frame; loops stop on a matching still;
- simulations have no wind or idle forces, but can still be dragged;
- shader effects show their final drawn state; ripples, drift and travelling light stop;
- buttons, hotspots and choices all still work, with instant results.

## Phone and performance

**Budgets.** Treat these as limits, not targets:
- Model files: aim for under 1–2 MB compressed for a hero object, with compressed geometry and textures. Files of 15 MB and more are too heavy for a web page whatever the effect.
- At most two or three live WebGL contexts on a page; share one renderer where you can.
- Canvas resolution for a scene that should look sharp: cap near 2× device pixels, never below 1.5×, and lowered last, after the lens blur and the object count. Soft effects stay lower: 1× for refraction and bloom, about 1.5× for a rendering rule.
- 60fps on a mid-range phone; if frames drop below about 50, simplify in that order (no post-processing, then fewer points and smaller textures, then resolution).

**Scheduling.**
- One loop for the whole page (`MOTION.md` principle 2). Render only when something changed (a "needs render" flag).
- Pause each scene when it is off screen (start rendering when within about 20% of the viewport) and when the tab is hidden.
- Load the first model; warm the next one when the browser is idle; ignore a stale load if the visitor has already switched again.
- Load textures in priority order: what's needed for the first frame, then what's needed for the first interaction, then the rest in parallel.
- Video sources: one element per file, shared between canvases and reference-counted (plays while any user is on screen). A video feeding a canvas must keep decoding: keep it tiny and nearly transparent, never `display: none`.
- Wait for fonts before measuring or painting text into textures.
- Smaller frame sets, lower-resolution textures and fewer particles on coarse pointers and narrow screens.
- **Starting values (s19):** for a body of many textures, beside the resolution cap above, bound the canvas's total pixels near what a 4K screen holds, stepping the ratio down to stay under. Hand a large texture over in strips across frames and show it only when complete, and skip any slot whose opacity is near zero.
- **Starting values (s25):** a picture drawn from marks sets its count by the kind of mark: a lattice's count follows its pitch and the screen, sampled points drop to about half or less on a phone, and simulated points to a small fraction of the desktop count. The limit is the measured frame rate, and when it is missed the pitch gets coarser.

**Touch.**
- `touch-action: pan-y` on canvases so they never trap vertical scrolling. Block default touch only when the finger lands on a draggable object.
- Drag commits to an axis after about 8px; vertical-first movement is handed back to the page.
- Check at 360, 390 and 430 wide and in landscape, on a real mid-range phone, with the scene running.

## How it turns into slop

The stock version: a slowly rotating abstract glass blob or particle sphere behind the headline, purple light, bloom on everything, a 20 MB model that loads for ten seconds, no fallback, no way to interact, and the same scene whatever the company does.

Checks that catch it:
- **Could a competitor use this scene unchanged?** If yes, it's decoration. The object, material or phenomenon must come from the client.
- **Was a cheaper rung enough?** If the visitor never handles it, a still, a loop or a scrubbed clip is better.
- **Does the page work before the scene loads?** Throttle the network and look.
- **Is there a still for phones, reduced motion and failure?** Designed, not a blank box.
- **Does every action have a button?** Tab through the scene.
- **Is it inside the budget?** Model weight, contexts, frame rate on a real phone.
- **No glow halos or radial washes** behind the object by default. Light comes from a source in the scene or not at all.
