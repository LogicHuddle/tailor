# The realistic 3D model

A place or an object built in code and drawn in real time, meant to look like a photograph of a finely made scale model. The visitor scrolls or drags round it. This file covers what separates a model that looks made from one that looks like a cartoon: scale, surfaces, foliage, grounding, light, lens, speed, close-ups, photographed materials and sky, water, and shadows that hold still.

It belongs to the **animated** motion level and is the page's one signature. At **subtle** or **none**, use one still of the scene.

**Every number here is a starting value, from one build.** A second build, of another subject, moved several of them: see "What a second build changed" at the end. None has been timed on a range of real devices. Start there, look at full size, and write the value you end on in `plan.md`.

Related files: `place-tour.md` (a place someone sells, rents or books: the ride, flying to its parts, walking its rooms). `3d-and-webgl.md` (whether to use 3D at all, one camera with the page, instancing, accessibility, clean-up). `../styles/immersive-3d-scene.md` (the page round the scene). `pinned-scenes-and-scroll-stories.md` (the pin). `../LESSONS.md` #15 (time it on a slow phone early), #40 (study the reference first) and #51 (compare it with photographs).

## When to use / when not

**Use it when:**
- the subject is a place, a route, a building or a machine whose parts and distances explain it;
- seeing it from several sides, or travelling through it, answers a question a photo can't;
- a scale model suits the subject, so nobody takes it for a photo of the real thing.

**Don't when:**
- the client has footage or photographs that show the same thing. They look better and cost less (`scroll-scrubbed.md`);
- the visitor must judge the real thing: this flat, this dish, this ring. A model is a sample and is labelled as one;
- it needs faces, bodies or food modelled in code. For one real statue or portrait inside the scene, see technique 11;
- the page is for a fast task, or most visitors are on old phones;
- there is no time for several rounds of looking. The first version of a scene looks like a toy.

This file teaches a method. Never carry a scene, its layout, its camera path or its palette from one site to the next (`LESSONS.md` #1).

## Techniques

### 1. Scale: many small things

**Move:** make the objects small against the land and set many of them close together.

**Why it works:** the eye judges size by comparison. A tree a fifth as tall as the hill makes the hill a mound and the tree a toy. A thousand trees make the same hill large.

**How to build it:**
- Write a size table in real units before any geometry: a door, a person, a tree, a house, a vehicle, the land. Give every object its size from the table. If the land must be squeezed to fit, squeeze the land's distances and leave the objects in proportion to each other.
- **Landmarks may be larger than life, and the page says so.** At true size a famous building can be a speck on its hill. Enlarge all the landmarks by the same amount, and write the amount on the page.
- **Take a building's proportions from measurements or a plan, and keep them when you enlarge it.** When the owner says it should be bigger, ask or look at their picture for which way: a court or a hall usually needs more length and width, not more height (`LESSONS.md` #42).
- Scatter by rejection: try many spots and keep those that pass every rule. The count you set is spots tried, and far fewer are drawn. (Starting value, from one build: 62,000 spots tried on desktop, 21,000 on a phone.)
- The rules come first: a slope limit for buildings, a clear band along any route, clear ground round anything the visitor must see, and no spot inside another object. Without them houses stand on stilts and block the subject.
- Vary size, turn and tint per copy, with small sizes more common than large.

```js
for (let i = 0; i < tries; i++) {
  const p = randomSpot(), h = height(p);
  if (slope(p) > kind.maxSlope || distanceToRoute(p) < kind.clear || taken(p, kind.radius)) continue;
  const r = rnd();
  copies.push({ p, h, turn: rnd() * TAU, size: kind.size * (0.55 + 0.75 * r * r), tint: vary(kind.colour) });   // 0.55 and 0.75: starting values, from one build
}
```

**Phone:** fewer spots tried, the same object sizes.
**Reduced motion:** no change; the still shows the full count.
**When not to use it:** a single object on a stage, where the object's own detail carries the scale.

### 2. Surfaces: nothing is one flat colour

**Move:** give every surface some variation at two sizes: broad stains and fine grain.

**Why it works:** real materials are uneven. One flat colour under a light reads as plastic, whatever the shape.

**How to build it:**
- Make one tiling noise texture in code and reuse it in every material: a broad sample darkens and stains, a fine sample moves the brightness a little and drives a small bump.
- Draw building fronts per window: frame, reveal, sill, glass, a few shutters or lit rooms. Add courses to stone, streaks under edges, rust where metal meets a joint.
- **Pick one random value per wall and lock it** (a vertex attribute, or a value rounded once). If each pixel works out its own from its position, a rounding error splits one window between two styles and it looks torn.
- Use muted colours. Vary lightness and hue a little per copy; a town where every house is a different bright colour looks like a toy set. (Starting value, from one build: hue ±0.02, saturation ±0.06, lightness ×0.72 to ×1.28, on a 0 to 1 scale.)

```glsl
float broad = texture2D(noise, p * 0.4).r, fine = texture2D(noise, p * 6.0).b;   // 0.4 and 6.0: starting values, from one build
colour *= mix(0.72, 1.12, broad) * mix(0.94, 1.06, fine);                        // starting values, from one build
```

**Phone:** the same materials with a smaller texture; drop the bump before the stains.
**Reduced motion:** no change.
**When not to use it:** a page that wants an illustration. Then choose flat on purpose and light it flat (`3d-and-webgl.md` technique 7, "Matches the flat brand").

### 3. Foliage: cards of leaves with rounded normals

**Move:** build a tree crown from a few crossed cards carrying a leaf texture, and light it as if it were a soft ball.

**Why it works:** a faceted blob shows its flat sides, and nothing in a wood has them. Leaf cards give a broken outline, and rounded normals stop each card from catching the light as a sheet of paper.

**How to build it:**
- Draw the leaf texture in a canvas: several hundred small ellipses in close greens, clear between them. Use an alpha test, not blending, so the cards need no sorting. (Starting value, from one build: 620 ellipses on 256px, alpha test 0.34.)
- Place the cards round a ball, each turned a different way. (Starting value, from one build: 14 cards a crown on desktop, 9 on a phone.)
- Point each corner's normal outward from the crown's centre and slightly up. For the back of a card, use the same normal: the usual flip turns half the crown black.
- Darken the lower and inner corners with vertex colour.
- Conifers can be stacked cones with broken edges. Check their green beside the broad trees: they drift pale.

```js
normal.copy(corner).sub(crownCentre).normalize().multiplyScalar(0.8);   // 0.8 and 0.35: starting values, from one build
normal.y += 0.35; normal.normalize();
```

**Phone:** fewer cards a crown before fewer trees.
**Reduced motion:** no sway.
**When not to use it:** a tree seen close enough to count its leaves. See technique 9.

### 4. Grounding: soft shade under everything

**Move:** put a soft dark patch on the ground under each thing that stands on it.

**Why it works:** the shadow map gives the sun's shadow. It leaves out the dim edge where an object meets the ground, and without that edge things float.

**How to build it:**
- Keep one top-down canvas the size of the land. Each time an object is placed, paint a soft dark circle there, a little wider than its foot. The ground's material multiplies by it. It costs one texture however many objects there are.
- Sink objects slightly into the ground so no gap shows on a slope.

```js
const shade = (x, y, r, a) => {                                      // canvas px; a: 0.3 for a small tree (starting value, from one build)
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(12,14,20,${a})`); g.addColorStop(1, 'rgba(12,14,20,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
};
```

**Phone:** half the canvas size. (Starting value, from one build: 2048px on desktop, 1024px on a phone.)
**Reduced motion:** no change.
**When not to use it:** under things that move. Give those one soft patch each that travels with them.

### 5. Light: one warm key, soft sky, something to reflect

**Move:** light the scene with one warm sun, a soft fill from the sky, and a simple environment for shiny parts. Map the result through a filmic curve.

**Why it works:** one key gives every shadow the same direction, as outdoors. The sky fill keeps the shaded side blue and readable. Metal and glass with nothing to reflect look like grey paint. The filmic curve rolls bright areas off gently, where a hard clip gives the burnt look of cheap 3D.

**How to build it:**
- A directional light for the sun, low enough to rake across surfaces. A hemisphere light for the fill, sky colour above and ground colour below.
- A small environment map made in code: a sphere, light above, dark below, brighter on the sun's side. (Starting value, from one build: environment strength 0.42 by day, 0.1 at night.)
- Render to a half-float target and apply an ACES-style curve once, in the last pass. If the library also tone maps, turn one of the two off.
- When the hour changes, move the sun's height, its colour, the fill and the sky together. Look at night as carefully as day: it goes too dark first, and it needs lit windows and lamps.

**Phone:** a smaller shadow map. (Starting value, from one build: 4096px on desktop, 2048px on a phone.)
**Reduced motion:** one hour of the day, the clearest.
**When not to use it:** never skip choosing the light.

### 6. Lens: blur is seasoning

**Move:** blur the far and near ground slightly and keep the subject sharp in every frame.

**Why it works:** a little blur says "small and close to a lens". A lot of it hides the detail the other techniques paid for, and visitors read it as a blurry page.

**How to build it:**
- One pass after the scene, reading its depth: work out how far each pixel is from the focus distance, and average a small disc of samples of that size.
- The focus distance follows the subject every frame.
- Hold the largest radius near 5px on desktop and 4px on a phone, in CSS pixels. (Starting values, from one build, which set 5 and 4 and then scaled them by 0.8, so about 4px and 3.2px reached the screen.) Allow less behind the subject than in front of it.
- A sharp pixel must not leak into a blurred one: weigh each sample by its own blur, or the subject gets a halo.
- Take a screenshot at full size with the blur off, then on. If you notice the blur before the subject, halve it.

**Phone:** the smaller radius; the first thing to go when frames run long.
**Reduced motion:** the same light blur in the still.
**When not to use it:** a scene with no clear subject, or labels inside the scene.

### 7. Speed: draw less often, and draw copies as one

**Move:** draw each kind of object in one call, and redraw shadows only when the view of them has changed.

**Why it works:** a scene slows down through the number of separate things drawn and the passes over them. A shadow map draws the whole scene again each time.

**How to build it:**
- One `InstancedMesh` per kind (`3d-and-webgl.md` technique 16).
- Turn off automatic shadow updates. Ask for one after a resize, after an entrance, and when the scene has moved enough to notice. (Starting value, from one build: 0.02 of one stop on the scroll path.)
- Stop drawing when the scene is off screen or the tab is hidden.
- **Loading counts too.** Each different material is a program the graphics chip must compile, and the page freezes while it waits. Share materials between kinds and vary them with attributes. In three.js, await `renderer.compileAsync(scene, camera)` before the first draw, and set `renderer.debug.checkShaderErrors = false` on the finished page. Build the land and the copies in slices, giving the page a turn between them, with the still showing. (From one build: 40 programs froze a fast laptop for about 6 seconds.)
- **When it is slow, give things up in this order: lens blur, then object count, then resolution, never below 1.5×.** Corner shade, sunbeams and the water's mirror go with the lens blur. Start near a 2× cap, and on large screens also cap the total. (Starting value, from one build: about three million pixels a frame.) Softness covers the whole picture and is seen at once; a missing blur or a thinner wood is not.
- Act on a run of slow frames, never on one, and wait before the next step. Shuffle the copies first, so a lower `count` thins them evenly.

```js
// Starting values, from one build: 34 ms is a slow frame, 50 of them make a run, 0.55 of the copies stay.
slow = ms > 34 && ms < 400 ? slow + 1 : Math.max(0, slow - 2);
if (slow > 50) {
  slow = 0; step++;
  if (step === 1) blur = 0;
  else if (step === 2) for (const m of thinnable) m.count = Math.floor(m.count * 0.55);
  else if (ratio > 1.5) { ratio = Math.max(1.5, ratio - 0.25); resize(); }
}
```

If it is still slow after the last step, show the still.

**Phone:** start with fewer copies, a smaller shadow map and fewer cards.
**Reduced motion:** draw once per change and stop.
**When not to use it:** never optional.

### 8. Camera and page: the subject stays in view

**Move:** test the camera along the whole path, and give the words their own ground.

**Why it works:** a camera that frames the start well can lose its subject on one bend, or fill the screen with a hill and cover the text.

**How to build it:**
- Step through the path at 20 points or more, wide and phone, and look for the subject at each. Check the tightest bends, the steepest ground and the last stop.
- A camera that rides behind something locks to it, not to a point ahead on the path. Keep the camera above the ground at its own position, and clear objects away from where it passes.
- Put text on solid panels, and shift the scene off-centre to leave them room.

**Phone:** pull back until the subject fits the width, with the words below it.
**Reduced motion:** cut between stops with no travel.
**When not to use it:** never optional.

### 9. Close-ups: cut to something real

**Move:** when the scene must look photographic up close, cover the cut with something from the scene (cloud, steam, a tunnel, a passing wall) and reveal a real image or clip behind it.

**Why it works:** real-time detail runs out at arm's length. A cut hidden by something the scene already has reads as one move.

**How to build it:**
- Ask the owner for the image or clip at the brief, and say which moment needs it: the subject, the angle, the light, the hour.
- Match the picture's light direction and horizon to the last frame before the cut. Let the cover fill the whole screen for a few frames, and swap behind it.
- **Never fake it.** With no real picture, keep the camera back and drop the close-up. Never pass off a generated or stock picture as the subject.

**Phone:** a still in place of a clip.
**Reduced motion:** the picture beside the scene, with no cover and no cut.
**When not to use it:** when the model holds up at every distance the page uses.

### 10. The ride: carry the visitor through the model

**Move:** when the subject is a place, send one unbroken ride through it: something that belongs there travels first, and the camera follows and then flies free. It plays by itself and hands over at the first touch.

**Why it works:** a hill that turns while words change beside it is a picture with captions. Going up its cliff and through its gate shows how the parts connect.

**How to build it:**
- Make one path with a stop for each place, and let play and scroll both move along it, so taking over never jumps.
- Fill the frame. Fly low and close, and go through things: a gate, a gap, a cloud.
- Build each landmark from photographs of it, and write down which way it faces before placing it.
- Slow down at the thing people came for. Level the camera there, turn off the blur, and clear dust and other drifting things from its front.
- Leave out people and birds unless they move well up close. A few stiff ones make the whole scene look mechanical. Flags, smoke, cloud and water give life at less risk.
- Mark anything lost or imagined as imagined, at the stop where it appears.

**Phone:** a wider field of view, with the subject above the words.
**Reduced motion:** no ride. Cut from stop to stop.
**When not to use it:** a single object on a stage, or a place with only one thing worth stopping at.

### 11. A real likeness: use a photograph, never a modelled face

**Move:** when the scene holds a statue or portrait of a real person, show the real one: a credited photograph, cut out and laid over a shallow relief of the same shape.

**Why it works:** people know the face, and a modelled one that is slightly wrong is worse than none. The relief catches the scene's light and shifts a little as the camera moves, so it sits in the scene.

**How to build it:**
- Look for a sharp, front-on photograph with a licence that allows changes. Credit it on the page and say what was changed.
- Trace the outline by hand on a grid, and cut it out with a clear edge.
- Keep the relief low and smooth. A deep one stretches the face as the camera moves. (Starting value, from one build: 0.07 to 0.13 of the picture's width.)
- Give the picture some light of its own, so shade never hides the face.
- Keep the camera within a narrow angle of the front, and give it a solid back.
- **Nothing covers it:** no words, no column across the face, no blur. Check every small step of the approach and the exit, wide and phone, because a card that is clear at the stop can cover it a moment later.
- Tell the owner it is a photograph on a relief, and flat from the side.

**Phone:** the same picture, with the words below it.
**Reduced motion:** the front view.
**When not to use it:** no usable photograph. Then leave an honest gap and ask the owner for one.

### 12. Photographed surfaces: real stone, real ground

**Move:** when code-made stone, grass or rock still looks painted, tile a real photograph of that material over the model, with the bump picture (normal map) that comes with it.

**Why it works:** a photograph holds unevenness nobody would think to draw. It is the largest single step from "game" to "real".

**How to build it:**
- Use a library with a free licence that covers client work (Poly Haven is CC0). Check the licence on the asset's own page, credit it on the page, and record the credit in `facts.json`.
- **Say where it is not from.** A stock photograph of stone is a material, not a picture of the subject. One line on the page says so.
- Match the subject's own colour from photographs of it. A stock stone is usually too brown or too clean: take some colour out, darken it, and stain it with the noise from technique 2.
- Tile at real size: measure one block in the photograph against a door. Sample cliffs from three sides, by the direction the surface faces, or steep ground smears.
- Break the repeat with the broad noise, and a second, larger sample of the same picture for far views.
- **Take the bumps from the bump picture, never from the difference between neighbouring pixels** (`dFdx`, `dFdy` of a brightness). That difference changes with every step of the camera, so a whole cliff sparkles as it moves. A picture has smaller copies for distance and stays calm.
- Shrink the pictures and turn on mipmaps and anisotropy. (Starting value, from one build: three materials and a sky added about 1 MB.)

**Phone:** the same pictures; they cost loading more than drawing.
**Reduced motion:** no change.
**When not to use it:** a subject whose own look is plain or painted, or a page with no room for the download.

### 13. Corner shade and sunbeams

**Move:** darken the places where surfaces meet, and let low sun show in the air, cut by the walls.

**Why it works:** arches, steps and battlements get their depth from shade the sun's shadow doesn't give. Beams that stop at a wall show that the light belongs to the scene.

**How to build it:**
- Work both out from the depth picture in one small pass, blur it, and lay it over the full picture. (Starting value, from one build: 1/2.5 of the size, 10 samples each, a 4×4 blur.)
- For beams, step from the eye towards each pixel and ask the shadow map whether each point is lit.
- **Keep both light.** Strong beams turn the whole picture milky; strong corner shade looks like dirt. Use less of both at the main subject, and never on a real face.
- **Guard the arithmetic.** Dividing by a length that can be zero gives a value that is not a number, and the blur spreads it into black squares. Check the length first, clamp the result, and look for black squares in every test picture.
- Haze worked out from depth leaves a pale line round trees against the sky. At an outline, use the nearest depth around the pixel, over the same radius as the lens blur.

**Phone:** the first things to go with the lens blur.
**Reduced motion:** the same, in the still.
**When not to use it:** a flat, illustrated scene.

### 14. A real sky that also lights the scene

**Move:** use one photograph of a whole sky as both the background and the light.

**Why it works:** when the clouds you see are the ones that light the walls, the model and its surroundings agree.

**How to build it:**
- Take a sky-only panorama (HDRI) with a free licence. A small, compressed copy is enough for the background; build the environment light from the same picture.
- Find where the sun is in the picture, and turn the picture so it lines up with your sun light. A bright spot in one place and shadows from another give it away.
- When the hour changes, tint the same photograph rather than swapping it, and let the haze take its colour from the horizon.

**Phone:** the same picture.
**Reduced motion:** a still sky.
**When not to use it:** a model on a plain stage.

### 15. Water that mirrors what stands beside it

**Move:** draw the nearest water with a true reflection, small moving ripples and sun glitter.

**Why it works:** still blue paint is one of the first things people notice as fake.

**How to build it:**
- Draw the scene a second time from below the water line into a small picture, and bend it by the ripples. Do it only for the nearest water, and only when it is in view. (Starting value, from one build: 768×480 on desktop, 384×640 on a phone.)
- More mirror at a low angle, more of the water's own colour from above.
- **Don't let the mirror draw use up the shadow update.** Hold the request until the main draw.
- Check that the camera really passes the water. Water nobody sees is cost only.

**Phone:** a smaller mirror, dropped with the lens blur.
**Reduced motion:** a still surface.
**When not to use it:** water that is a few pixels wide on screen.

### 16. Shadows and surfaces that don't flicker

**Move:** treat flicker as its own fault, with its own test, before showing a moving scene.

**Why it works:** the eye goes to whatever blinks. One shimmering slope undoes every surface around it, and no screenshot shows it.

**Causes, and what stops each:**

| What you see | Cause | Fix |
|---|---|---|
| A tree's whole shadow appears or vanishes | The box the shadows are drawn in travels with the camera, and its edge crosses the tree | Make the box larger and fade the shadow out over its last third |
| Shadow edges crawl | The box slides by part of a shadow pixel, or the sun turns a little each frame | Move the box by whole shadow pixels, measured along the sun's own axes, and turn the sun in tiny steps. Half a degree makes tall shadows jump; a tenth didn't (starting value, from one build) |
| Crowns blink in the wind | The leaves sway and their shadows don't | Put the same sway in the shadow's material |
| Rock or stone sparkles | Bumps worked out from pixel to pixel | A bump picture (technique 12) |

**How to test it:**
- Draw about 20 frames in a row at the ride's real speed and mark every pixel that jumps by more than a small amount. Paint the marks over the frame and look at where they are.
- Do it twice: once as it is, once with the camera held still while the sun and wind go on. Then turn off shadows, leaves and corner shade one at a time. The marks that go away name the cause.
- **Find the cause before fixing.** Guesses that sound right often change nothing. Measure after each fix, and take out one that didn't help.
- Flags, leaves and moving shadows leave marks too. Judge by where the marks are, not by the total.

**Phone:** the same fixes; a smaller shadow map crawls more.
**Reduced motion:** nothing moves, so nothing flickers.
**When not to use it:** never optional.

### 17. From toy to real, in this order

**Move:** when the scene reads as a cartoon, fix the largest cause first. The order below is the order in which it shows.

**Why it works:** people know how stone, trees and streets look without being able to say it. Evenness gives a model away first: one clean colour, straight edges, the same block a hundred times. More blur or a stronger sun hides none of it.

**How to build it:**
1. **Photographs first.** Find several of the real thing (for a made-up place, of its kind) from your camera's angle and in your scene's light. Keep them open beside the work. Memory gives you the cartoon of it.
2. **Colour and wear from those photographs.** Real stone, plaster and metal are duller and more uneven than you expect: streaks under ledges, dust near the ground, joints, patches, one block darker than the next. Never one even, bright colour (techniques 2 and 12).
3. **Dense detail where the eye goes,** so that the outline against the sky is broken and busy, as in the photographs. Model a few pieces well, set many copies with small differences, and put the finest detail in pictures (bumps, depth, shade) made from a richer model. This gives the most for the fewest triangles.
4. **Softened edges.** Nothing real has a perfect corner. A narrow bevel catches the light.
5. **Natural light.** A believable sun and sky, shade where surfaces meet (technique 13), light bounced under roofs and into ceilings, so that no inside is solid black, and a little haze with distance.
6. **The surroundings to the same standard.** Ground, trees, neighbours and people give the scene away as surely as the subject does. Bring them up, or aim the camera so that they are out of the picture.

**A real building, and any figure people revere or know well, gets extra care.** Take the proportions from photographs and measurements, part by part. If a view still isn't convincing after an honest try, step back, turn to a three-quarter view, or leave it out and say so: a clumsy likeness offends the people who care most. For a face, use technique 11.
**Never fake what can be read.** A repeated pattern of letters is not an inscription. Use a photograph of the real one, or say in the model's note that the lettering is a pattern.
**Photographs as surfaces:** only with a licence that allows it, credited on the page. Ones you only compare with need no licence, and stay out of the site.

**Phone:** the same pieces and pictures, fewer copies.
**Reduced motion:** the stills show all of it.
**When not to use it:** a model meant to look like one (white card, a drawing). Then it is made well as that, all through.

## Phone

- Decide the counts, the shadow size and the card count from the pointer and the width at the start.
- `touch-action: pan-y` on the canvas, and drag only after a clear sideways move.
- Headless Chrome can't time this scene. Time it on a real mid-range phone.

## Reduced motion, and no 3D

- **Reduced motion:** the scene steps from stop to stop with no travel, drift or idle turn. A place tour shows stills instead, with no pinned height (`place-tour.md`, "Reduced motion, and no 3D").
- **No WebGL, or a lost context:** one still of the scene, one screen tall, with every word and link in the page. **Take the pin's height away with the canvas.** A pinned section left at its full height gives visitors thousands of pixels of empty scrolling.
- The still is a frame of this scene, set under the canvas, so it is also the first paint.

## The look step

No tool can say whether a scene looks real, so this is done by eye and written down. A tour, a changeable object or any large 3D scene isn't done without it.

1. Take three views at 1440x900, drawn with the 3D on: the first one, and the two that come closest to something. On a tour they are in `check/tour/`. Include any well-known building or figure.
2. For each, find one or two photographs from a similar angle, in similar light. Look at them one straight after the other, at full size. Wikimedia Commons has most known places, and can be searched from the shell: `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=<words>&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1280&format=json` gives each picture, its page and its licence. Keep the copies outside the site's folder.
3. Name what gives each view away, in plain words: "the roof is one flat orange", "the trees are balls". "Looks good" is not an answer. If nothing does, say what you checked.
4. Fix it, in the order of technique 17, or move the camera so that it is out of the picture. Look again. Three rounds at most, as for any polish (`LESSONS.md` #17).
5. Write `check/look.md`: each view, the page where its photographs are, what looked like a toy, and what was done. What is left goes in the report as well. If no photographs could be opened, say that; don't claim the comparison.

## Checking it

- `check.mjs` measures the page with WebGL off, so its full run is a test of the fallback. It then opens the page once more with WebGL on and says whether the scene drew. Read both parts of its output.
- `look.mjs <site> --section <id> --motion --webgl --at pin:0,0.25,0.5,0.75,1` shows the scene itself. On a machine with no graphics chip it is drawn in software: slow, plainer when the scene lowers its own quality, and a large scene may not load at all.
- Neither tool sees flicker: both look at single frames. Use the test in technique 16.
- Put the library and the scene in their own file, `assets/<name>.js`, and load it with a `<script src>` inside the scene's section. The export refuses a script outside every section, and reads a bundled library's error messages as page copy when the bundle is inline.

## How it turns into slop

- Big trees, big houses, a small hill.
- Flat bright colours, a different one for each house.
- One clean colour over a whole old building, with no stain, joint or chip.
- A famous statue as a smooth lump.
- Faceted blobs for trees.
- Objects that float, or stand on stilts on a slope.
- Black shadows, burnt highlights, metal like grey paint.
- So much blur that the page looks out of focus.
- A page that drops its resolution first and stays soft.
- Stiff people and birds.
- The subject small in the frame, or facing the wrong way.
- The one thing people came for missing, blurred or behind a text panel.
- Shadows that pop, crawl or blink; slopes that sparkle as the camera moves.
- Sunbeams so strong that everything looks milky.
- Stock stone in its own colour, whatever the real place is built of.
- The same hill, route and camera on the next client's site.

## What a second build changed

The first build was a route through a landscape, the second a single large landmark. Where they differ, start between the two and look.

| Value | First build | Second build |
|---|---|---|
| Leaf cards a crown, desktop / phone | 14 / 9 | 12 / 7 |
| Largest blur, desktop | 5px, then scaled by 0.8 | 2.2px over the whole model, 3.4px at most in the ride, 0 at the main subject |
| Ground shade picture, desktop / phone | 2048px / 1024px | 3072px / 1536px |
| Environment light, day / night | 0.42 / 0.1 | 0.4 / 0.12 |
| Alpha test on leaves; shadow map | 0.34; 4096px / 2048px | the same |
| Stone, grass and rock | drawn in code | drawn in code at first, then photographs (technique 12) |
| Sky and environment light | made in code | made in code at first, then one photograph (technique 14) |

Leaves also needed their shine cut to about an eighth: at full strength a whole wood turned white against the sun.
