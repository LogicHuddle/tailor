# The drawn object

One object from the subject's own world, drawn in code, that changes from a start state to an end state as the visitor scrolls, picks or waits: a glass fills, a building lights up floor by floor, loose receipts become one closed file. Its job is to give a signature to a client who has no footage, no cut-out and no model, by showing what they do as a change in one thing.

- **Subtle:** the object stands in its end state and one small part lives (steam, a light, a hand on a dial).
- **Animated:** the hero is pinned and scroll plays the change once; it ends on the best frame, beside the action.
- **None:** the end state as a still. Always built, because it is also the first paint, the reduced-motion page and the no-script page.

A drawn object looks illustrated, never photographed. It explains; it does not prove. **If the object is physical and its inside or mechanism is the point, ask first whether it should be modelled in 3D** (`modelled-object.md`, "Modelled or drawn?"); the card says why it is drawn. **It starts in its start state:** an object that opens is whole on the first screen (`LESSONS.md` #45). Where the client has real photographs of the thing, use those first (`from-the-images.md`).

Related files: `product-in-motion.md` (a real product with real assets; §13 the parts rig). `pinned-scenes-and-scroll-stories.md` (the pin). `ambient-and-loops.md` §15–16 (only run what is seen; one clock). Study: `studies/s25-picture-from-marks.md` (a picture drawn from small marks, and the still behind it). Study: `studies/s26-one-object-step-by-step.md` (one object, a note per step). `MOTION.md` recipes A and G. Worked examples: `examples/INDEX.md` (20 scenes by camera and material; open at most two, for how a thing is drawn, never for a look to reuse, `LESSONS.md` #1, #31).

## When to use / when not

**Use it when:**
- the subject has one object people would name from its outline, and the change in it says something true about the work;
- there are no images of the subject, or only ones too weak to carry a first screen;
- the site is a person's, and their work leaves an object behind.

**Don't when:**
- only a generic object fits: a laptop, a globe, a light bulb, a rocket, a handshake, a cup on a desk;
- the buyer must judge the real thing (this ring, this flat, this dish). A drawing of a product for sale is a sample and is labelled as one;
- it needs a face, a body or realistic food. Never draw a likeness of the client;
- visitors come for one fast task (opening hours, login, documentation);
- the client's own words ask for calm. Then use the still.

## Techniques

### 1. Choose the object

**Move:** none yet. This decides whether the rest is worth building.

**Why it works:** the same drawing skill gives a cliché or a signature, and the choice of object is the whole difference.

**How to build it:** write three candidates, each as object, change and the fact id it comes from. Score each 0–2 on four questions and take the highest. Under 5 in total, or 0 on the first question, use another motion file.
1. **Theirs:** would it look wrong on a competitor's page?
2. **Readable:** is it named from its outline alone, at phone size?
3. **Changes:** does the change itself carry the claim?
4. **Drawable:** is it made of cylinders, boxes, discs, sheets and lines?

**For a person,** ask what would be on their bench that tells a stranger what they do. Tie the stages to three to five real projects or roles, one a stage, each also a real link in the HTML, so the drawing is a way in and not decoration. Fewer real stages beat more; never fill one with an invented project, employer, date or number.

| Subject | Object and change |
|---|---|
| Building-systems engineer | A building at dusk; a floor lights per project |
| Architect | A plan line rises into a model |
| Photographer | A print develops into one of their own photographs |
| Solar installer | The sun crosses, a battery fills, the windows light at night |
| Freight company | A van reaches the door and the parcel is put down |
| Accountant | Loose receipts gather into one closed file |

These show the kind of answer wanted. Find the client's own.

**Phone:** judge "readable" at 390px wide.

**Motion level:** any.

**When not to use it:** if all three candidates score 0 on "theirs", say so and drop the idea.

### 2. Settle the picture in five lines first

**Move:** none. Five lines, agreed before any code.

**Why it works:** most rework on a drawn object is about what is in the frame and its proportions, not about the drawing. In the trial, one glass went through four versions for that reason alone.

**How to build it:** write these on the design card, and let the still preview show the end state:
1. the object and its proportion as a ratio, taken from a real one (a small chai glass is 1.36 times as tall as its rim is wide);
2. the camera: front and slightly above, straight down, or isometric;
3. what else is in the frame: by default one surface, one wall and nothing more (the scene's `sky`, `ground` and, if needed, `bg`, `dark` or `flat`: "Build it with the kit");
4. what moves, and from which direction;
5. the start state and the end state.

**Phone:** the same five lines; the object sits above the words.

**Motion level:** any.

**When not to use it:** never skip it. Unattended, take the plainest reading, write it in the report and go on.

### 3. One function of progress

**Move:** the object goes from start to end as a number goes from 0 to 1, and back again the same way.

**Why it works:** scroll, a tap, a real value and a video export can all drive the same drawing, and scrolling back is correct without extra work.

**How to build it:**
- `draw(t, live)` draws the whole picture. `t` is the place in the story. `live` is seconds on the shared clock and moves only small endless things (steam, a flicker, a turning gear). It never changes the story.
- The same `t` and `live` give the same picture: no `Math.random()`, no dates, nothing kept between frames. Use a seeded number per particle.
- Draw in the object's own units, with 0,0 where it touches the surface, then place it with one x, one base and one scale. Take these from the canvas size, never from the measured text.
- Give each part a start and end inside `t`. Parts overlap their neighbours by about a third and ease to a stop. Finish the story by about 0.95.
- Join the shell's loop: `Tailor.add({ read, write })`. Read the section's position in `read` and draw in `write`. Never start a second loop.

```js
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, k) => a + (b - a) * k;
const step = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const seed = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
```

**Starting values:** a pinned track of 2.6–3.2 screens. Progress runs over the first 90% of the pinned stretch, so the end state holds before the page moves on. The shown value follows scroll as `shown += (want - shown) * (1 - Math.exp(-9 * dt))`; if the page scroll already glides (recipe J), use the glided value and drop this.

**Phone:** the same function on a shorter track, 2–2.4 screens.

**Motion level:** animated.

**When not to use it:** an object with no in-between states. Show two stills (`studies/s17-two-states-one-promise.md`).

### 4. Make it look solid

**Move:** the object reads as a thing with weight, standing somewhere.

**Why it works:** flat fills read as clip art. Light, thickness and contact are what make a drawing look designed.

**How to build it:**
- Order, back to front: ground (drawn once and kept), shadow, far side, contents, near side, bright edge, anything passing in front, steam or glow.
- Two shadows: a small dark one at the contact and a wide soft one away from the light. Draw them as radial gradients.
- One light direction for everything on the page.
- Round forms: a gradient across the width, dark edge, light at about a third, mid tone, dark edge.
- Every ellipse in one drawing has the same flattening; about 0.2 of the width for a camera slightly above.
- Boxes and rooms: three tones of one colour, about 1.25, 1 and 0.72 of its brightness for top, left and right.
- Clear glass: about a tenth white in the middle and four tenths at the edges, a thick base, two or three narrow streaks, a bright rim.
- Texture at 1–3% opacity. If you notice it, halve it.
- Colours come from the design's tokens. The ground contrasts with the object in hue or in lightness.

**Phone:** drop texture and half the small parts first; keep light and shadow.

**Motion level:** any.

**When not to use it:** a flat or print style in `design.json`. Then hold that style's own rules: flat fields, one outline weight, no gradients.

### 5. Make it move like what it is

**Move:** liquid falls and settles, plates land without a bounce, paper slides, light fades up.

**Why it works:** the material is recognised by how it moves (`product-in-motion.md` §9).

**How to build it:**
- Falling: `y = y0 + v * a + g * a * a / 2`, with `a` the time since that piece was let go. A stream is one outline of about 90 slices placed this way, narrowing as `(v0 / v) ** 0.24`. Fade the flow in and out at its source, and both ends taper.
- Settling: `Math.sin(8 * a) * Math.exp(-1.5 * a)`, small: under 0.03 of tilt for liquid in a glass.
- Bubbles, sparks and dust: each has a birth, a life and a seeded place. Some go and some stay.
- Assembling: far parts first, each along the axis it is really fitted on.
- Steam and glow: draw at about 1/14 size on a second canvas and scale it up; the scaling is the blur. Avoid `ctx.filter`, which some browsers ignore.
- To empty or undo something, run the level back. Never cross-fade contents: halfway, chai over a teal wall turned green.

**Phone:** half the particles.

**Motion level:** animated.

**When not to use it:** rigid things need no wobble.

### 6. Choose what drives it

| Driver | How | Use for |
|---|---|---|
| Scroll | Pinned track, progress 0–1 | The hero, a "how it works" |
| A pick | Ease to that variant's value over 0.6 s from the live value | Colours, sizes, plans |
| A real number | Ease to it once; print the number as text beside it | Stock, a goal, a reading. Only from a fact id |
| On its own | Plays once and rests on the end state | A first screen with no pin |

**Why it works:** one drawing serves several places on the page, so the object can come back small in a step or an empty state without a new asset. Use the big version once a page.

**Phone:** scroll and pick work as they are.

**Motion level:** animated for scroll, subtle for the others.

**When not to use it:** a loop that never rests. Anything that moves on its own for more than 5 seconds, steam included, needs a visible pause control (`MOTION.md` principle 11); or let the small motion fade out within 5 seconds of the last input. The kit's `live` does that already ("Build it with the kit").

### 7. One object, several stops

**Move:** the object stays pinned for the first few screens while the words beside it change. At each stop it rests one step further on. It stays in one place; only its own change and the words move.

**Why it works:** a hero that only plays leaves the visitor scrolling with nothing new to read. With stops, each scroll pays twice: the object has changed, and there is something new to know about it. Because the object never leaves its place, its change is the one thing the eye follows, and the stops read as one scene.

**How to build it:**
- Three to five stops, four by default, each answering the visitor's next question from the page plan. Give each a different kind of content, not four headlines: the opening line with the action, a short story, details as rows, the close with the same action.
- The words match what the object is doing at that stop. If the text says "the first plate", one plate is on the bar.
- Give each stop its own `t`, chosen by looking at the frames. Progress runs 0 to n − 1; whole numbers are the stops.
- Object and words take turns. In one step from stop to stop: words out over 0.2–0.36, `t` eases over 0.2–0.84, new words in over 0.66–0.82. Nothing changes in the first and last sixth, so there is a rest to read in.
- **One place for the object, chosen once for the page.** On the right with all the words on the left is the default. In the centre, with the heading on its left and the story, rows or action on its right, suits a narrow object (a ring, a bottle, a loaf, an envelope: up to about 0.7 of the screen height wide). Don't slide it from side to side: the first trial did, and the slide competed with the object's own change, worst where the object stands on a ground or in a room. The owner asked for it to stay put.
- Words never overlap the object at a stop; check the widest pose, not only the finished one. No part is caught half-faded at a stop: move that stop's `t` a little.
- Every stop is in the HTML in reading order. A stop that is not showing gets `visibility: hidden`, so its links can't be tabbed to; keep the full text reachable by screen readers (`LESSONS.md` #13).
- One 44px button per stop jumps to it and marks where you are.

**Starting values:** 1.4 screens of track per stop (about 560vh for four). The object's centre at 0.72 of the width with words at most 38% wide, or at 0.5 with a middle column of `min(72vh, 42vw)` between the two columns of words, headings about a quarter smaller.

**Phone:** the object stays centred in the upper 58% and only the words below it change, heading first.

**Size:** the object fills at least about 55% of the stage's height on both widths; the stage sizes it, so don't scale it down yourself. On phone, move or crop parts (labels, arrows, an end view) to make room rather than shrinking the whole object. `still.mjs` prints each stop's box and warns when the widest stop is under 0.45 of the canvas height, or on wide under 0.35 of its width; the first trial's cylinder filled about a third of the wide width and shrank on phone so its arrow fit, leaving 40% of the hero empty.

**Motion level:** animated. Reduced motion: the finished object, then the stops one under another as ordinary text.

**When not to use it:** fewer than three real things to say, or facts people came to find fast (price, timings, phone number). Put those in the first stop or in the nav. The rest of the page follows straight after the last stop; don't pin a second scene next to it (`MOTION.md` principle 16).

## Build it with the kit

The drawing helpers, the stops and the loop are already written, so a build writes only the object. In the signature block:

- Copy `engine/kit/draw.js`, then `engine/kit/stops.js`, unchanged into the block's `<script>`, before the scene.
- Write only the scene's `draw`, in object units. Take the helpers from the kit at the top, every frame: `draw({ left, right }, K) { const { g, t, live, s, land, P, El, soft, glow, steam, box, I } = K; … }`, listing only the ones you use.
- **Give the scene its wall and floor; leaving them out is the most common miss.** The scene always gives `sky` (two or three token colours, top to bottom) and `ground` (the surface the object stands on, in token colours): `{ sky: [...], ground: [...], draw }`. Add `bg(w, h, cx, base, S, gy)` when the card calls for a pattern or texture behind, `dark: true` for a night or dark ground (no light pool) and `flat: true` for a lower horizon with no floor (then `ground` may be left out). The kit's stage paints them and sizes and places the object; never fill the canvas yourself or choose your own scale and position. With no `sky` the kit paints a plain wall from the section's background, and the check warns `the scene has no ground`. In the first trial the scene gave neither, and a small cylinder floated on one flat colour.
- Call `TailorStops({ section, canvas, stops, buttons, t, scene, side, stills })` with the stops' `t` values from the plan in §7.
- Mark the canvas `aria-hidden`, or `role="img"` with a label for the end state.
- Put the two stills under the canvas: `<img class="still wide" src="assets/<id>-wide.png" alt="">` and `<img class="still phone" src="assets/<id>-phone.png" alt="">`, shown by `.still.phone{display:none}@media(max-width:760px){.still.wide{display:none}.still.phone{display:block}}.is-live .still{display:none}` (760px or the page's phone breakpoint), and pass both to `TailorStops` as `stills: { wide, phone }`.
- A first build has no stills yet: run `engine/tools/still.mjs <site> --section <id>`, which writes those two files, then the check.
- The kit rests `live` (steam, a bob) 5 s after the last scroll or stop button press, so it needs no pause control.
- On phones keep the object in the upper 58% with the words below it. That is page CSS; the driver cannot do it.

## Reduced motion

- The section is a normal height with no pin, and shows the end state, drawn once.
- The headline, words, action and any per-stage links are the same as in the moving version.
- If the change is the argument, show start and end side by side, each with a caption.
- Read `calm` inside the loop, so a change of setting takes effect without a reload.

## Phone and performance

- First paint is a still: a frame of this drawing exported at the end state, one for the wide layout and one for the phone, set under the canvas. Export them with `engine/tools/still.mjs <site> --section <id>`.
- Phone layout: the object in the upper 55–62% of the small viewport, the words and the action below it on a flat ground, at the same fill as wide (§7, "Size"). Nothing passes behind text at any `t`.
- Cap the canvas at 1.5–2 device pixels and rebuild it only when its box changes size.
- Draw only while the section is on screen; free the canvas (1 by 1) when it is far away.
- Keep the ground and every part that is finished moving on their own canvases. The kit's stage already holds the wall, light and floor this way when `sky` and `ground` are lists; give them as functions only when they change with `t`.
- Measure at `prove` (`LESSONS.md` #15). If it is slow, in this order: keep still layers, cut particles, lower the pixel cap to no less than 1.5, then degrade to the still.
- The canvas is `aria-hidden` when the words beside it say the same thing; otherwise `role="img"` with a label describing the end state. Every word and link is HTML.

**Check before handing in:** step through the pinned stretch at several points with `look.mjs --at pin:0,0.35,0.7,1` (with stops, one point per stop and one between), wide and phone, and look at the sheets. Draw one `t`, then another, then the first again: the two pictures must be identical.

## How it turns into slop

- The object fits any company in the trade, or any company at all.
- One finished drawing recoloured for the next client.
- Extra props around it because the frame felt empty.
- Everything bobs, glows or spins while nothing changes.
- It ends on a worse frame than it began with, or empties itself again beside the action.
- A drawing of a product for sale with no "sample" label, or stages filled with invented projects or numbers.
- Two of these on one page.
- A part turned edge-on that reads as broken; turn it less, or show the turn on a face.
