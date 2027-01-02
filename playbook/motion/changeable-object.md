# The changeable object

One object or one room that the visitor builds up or changes, and the price follows: a kitchen that arrives cabinet by cabinet and takes another front, a ring in another metal, a sofa a seat longer, a bare room furnished three ways. Its job is to answer "what would mine look like, and what would it cost?"

It belongs to the **animated** and **cinematic** motion levels and is the page's one signature. At **subtle** or **none**, use a still for each main choice.

**Every number here is a starting value,** from one build: a room that fills with furniture in three styles, with a bill beside it. It was not timed on a real phone.

Related files: `modelled-object.md` for an object that opens to show its inside: its parts list, its light for metal (technique 6) and its stills (technique 9) all hold here. `realistic-3d-model.md` for surfaces, shadows and speed. `place-tour.md` for several rooms or a whole site. `../sections/09-product-showcase-and-commerce.md` for a product in ready-made variants with photographs of each. `../LESSONS.md` #14, #15, #28, #44, #47, #49, #50, #51.

## When to use / when not

**Use it when:**
- it is made or fitted to order, so no photograph of the visitor's own can exist yet;
- the choices change its shape, not only its colour;
- the price depends on the choices, and people ask for it first.

**Don't when:**
- there are a few fixed variants with good photographs. Swap the photographs;
- the buyer must judge the exact item in front of them: this stone, this piece of wood. Show a photograph of it, and use the model only for size and setting;
- the choices change nothing that can be seen;
- the maker can't say what the real options are. Never invent a size, a finish or a price for a real business.

**Changed, opened or toured?** Opened to show how it works: `modelled-object.md`. Changed by the visitor: this file. Walked through: `place-tour.md`. An object may open and change; it still has one main question, and the plan says which.

## Techniques

### 1. One list of parts, made from the choices

**Move:** none. One function that takes the visitor's choices and gives back the list of parts.

**Why it works:** when the picture, the price and the plan are worked out separately, they disagree, and the visitor finds out at the worst moment.

**How to build it:**
- `parts(choice)` returns plain data: for each part its kind, size, place, material and price. It uses no 3D and no page, so it can be tested alone.
- The 3D draws that list. The price adds it up. The written list and the drawn plan print it. **Nothing else knows a size or a price.**
- Put the maker's real rules in it: cabinets come in these widths, a sink needs this much room, the corner takes this unit, a filler closes the gap.
- Work outwards from what is fixed (the wall, the pipes, the finger) and say what was done with what is left over.
- **Test every combination** of the main choices by running through them all: nothing overlaps, nothing sticks out past the wall, every price is a number, and the parts fill the space.
- An impossible choice is shown as unavailable, with the reason. It never makes a broken picture.

```js
const list = parts({ shape: 'L', wall: 3.2, front: 'oak' });     // [{ kind, x, z, turn, width, height, depth, material, price }]
const price = list.reduce((sum, p) => sum + p.price, fitting);
```

**Phone:** the same list.
**Reduced motion:** the same list.
**When not to use it:** never skip it.

### 2. Build it up on scroll

**Move:** the page opens on the finished thing for a moment, or on the bare start if the bareness is the story. Scroll brings the parts in the order a fitter would, each landing with a little weight.

**Why it works:** the order is information. It shows what is underneath, why it takes a day and what the money buys.

**How to build it:**
- Give each part a time from its place in the real order, and let neighbours overlap. One function of progress sets every part, so scrolling back takes it apart exactly.
- Each part comes from where it would come from: along the wall, down onto its base, pushed in. It eases to a stop and settles by a centimetre or two. Nothing bounces.
- Services first (pipes, sockets, the level line), then the frame, then surfaces, then light, then the small things people own.
- Only the parts being fitted move. The rest is still, and the camera moves round slowly.
- End on the thing in use: drawers open to show what is in them, the lamp on, a pan on the hob.

**Starting values:** about 0.42 of a stop for a part to arrive, from 1.5 to 2 m away. Five or six stops. The room's own floor and walls change first.

**Phone:** fewer parts in the air at once; the same order.
**Reduced motion:** two or three stills: bare, fitted, in use.
**When not to use it:** an object that is never assembled in the buyer's home. Turn it and light it instead: one ring, large, under a light that moves.

### 3. Change it in place

**Move:** a choice changes the object where it stands. Old fronts turn away and new ones close; a longer wall slides out and a cabinet fills the gap.

**Why it works:** the eye compares best when nothing else moves. A reload or a jump of the camera makes people look for the change.

**How to build it:**
- Compare the old list with the new one by part. Keep what is the same, move what has moved, and change, add or take out only the rest.
- A change of colour or material runs across the parts in a wave, not all in one frame. A change of size moves first and fills after.
- **Keep the camera where the visitor left it.** Move it only if the change can't be seen from there, and no further than needed.
- A second choice in the middle of a change starts from what is on the screen now (`MOTION.md`, the interaction layer).
- Materials are photographed surfaces at real size, side by side in the picker as the same surface lit the same way.
- Free the old geometry (`3d-and-webgl.md` technique 17). Switch twenty times and check that memory levels off.

**Starting values:** 0.6 to 0.9 s for a change, 40 ms between neighbours.

**Phone:** the picker in the lower part of the screen, the object always in view above it. Never a choice that is out of sight of what it changes.
**Reduced motion:** it changes at once.
**When not to use it:** never optional.

### 4. Controls that fit the choice

**Move:** none. Real controls, in the order people decide.

**How to build it:**
- Shape and size first, then the main surface, then details. Three to five choices; the rest wait behind "More choices".
- A size is a slider with its number written beside it in the unit buyers use, and buttons for one step up and down. A finish is a radio group of swatches, each with its name in words. An extra is a tick box with its price.
- Start from a good answer, already chosen. An empty configurator is homework.
- Say the result in words in a polite live region: "Oak fronts, 3.2 m, ₹…".
- Drag turns the object and never changes it. Limit the turn so the camera stays out of walls.
- **The object gets the screen** (`place-tour.md`, "The 3D gets the screen"). While it builds up, the words are on a small card. The choices may have a narrow panel at the side, up to a third of the width, or a small card that opens; never a strip across the bottom of a wide screen.
- "Start again" puts everything back.
- It all works with the keyboard and with no 3D.

**Phone:** one choice open at a time.
**Reduced motion:** the same.
**When not to use it:** never optional.

### 5. The price, in the open

**Move:** the total changes with each choice, and the line that caused it is marked for a moment.

**Why it works:** a price that moves for no visible reason reads as a trick.

**How to build it:**
- The bill lists the same parts as the 3D, in groups, in words buyers use. Each line can be found in the picture: point at the line and its part is picked out.
- Show what is in and what is not: fitting, delivery, tax, appliances.
- The new total appears at once. Don't spin the digits: numbers being read don't move for style.
- Sample prices say "sample price" beside the number, not in the footer (`LESSONS.md` #28).
- The choice and the total go into the form and are said back there, in words (`place-tour.md` technique 6; `choice.mjs` in the kit).

**Phone:** the total stays in view in a bar with the main action.
**Reduced motion:** the same.
**When not to use it:** the maker won't show prices. Then show what changes the price, and ask.

### 6. True scale

**Move:** something everyone knows the size of, in the same picture: a hand's width, a cup, a door, a person's height marked on the wall. Small objects can be seen at their real size.

**How to build it:**
- Model in metres (millimetres for jewellery) from real sizes, and write the main sizes on the drawn plan from the same list.
- For something small, offer "See it at real size" beside a coin or a ruler. Screens differ, so let the visitor match a bank card's width once; without that, say that it is approximate.

**Phone:** real size works best here.
**Reduced motion:** the same.
**When not to use it:** an object whose size never matters.

## Build it with the kit

Use `engine/kit/place/` for the pin, the camera path, the last image pass, the sky or light, the makers and the choice (`place-tour.md`, "Build it with the kit": the same rules on installing, bundling and never reusing a look). `orbit.mjs` turns the object, with the room's walls as solids. For a room with walls, use `plan.mjs` and `shell.mjs`: the visitor's wall length goes into the plan, and the walls, the drawing and the limits all follow.

**Let it rest** (`rest: true` in `makeView`; the kit's README, "At rest"). Each choice then has to ask for its own pictures: `view.ask(seconds)` with the time of the whole change, the wave across the parts and the settling included. After each choice, wait two seconds and look: a part caught half-way means the time was too short.

Call `exposeTour` with the ride, the solids, and the named views as places. `tour.mjs` then checks the camera, the buttons, the stills and the version with no 3D. It doesn't check prices or parts: that is your own test in technique 1.

## Loading

The same rules, the same kit and the same faults as a tour (`place-tour.md`, "Loading"): the still and its words at once, real progress, nothing blocked (`LESSONS.md` #49). Here also:

- **The choices, the list and the price work before the 3D does.** They are HTML and plain sums, so put them in a small script of their own, apart from the scene's file. What was chosen while waiting is what the object shows when it arrives.
- The first still must be framed exactly as the first 3D frame, wide and phone, or the picture jumps: the phone's still has `phone: true`.
- A visitor who saves data keeps the stills, and the choices and the price still work. A plain button may offer the 3D view.
- Words for the wait come from the making of the thing: "Cutting the fronts", "Setting the stone". Each is shown while that part is really being built.

**How it goes wrong:** a price list that can't be used until the model has come; an object that arrives in its first state and then jumps to the visitor's choice; a spinner where the object will be, with no picture of it.

## Phone

- The object keeps the upper 55 to 60% of the screen while a choice is made, and nearly all of it the rest of the time: the picker closes. `tour.mjs` may warn about the cover while a picker is open. Say so in the report; don't shrink the choices below 44px to please it.
- `touch-action: pan-y` on the canvas; sliders are at least 44px tall and don't fight the page's scroll.
- Time it on a real mid-range phone before showing a client (`LESSONS.md` #15). If that was not done, the report says so.

## Reduced motion, and no 3D

- No pinned height. Real stills of this scene, one for each main choice, and the picker swaps them. For combinations with no still, show the nearest and say which choice it shows.
- The drawn plan, the list and the price are HTML and SVG, so they work in full.
- Retake the stills when a part, a surface or a name changes (`LESSONS.md` #48).

## Checking it

- Run through every combination with no browser (technique 1).
- `node "$T/tour.mjs" "$S" --stills`, and look at the sheets. Then the look step (`realistic-3d-model.md`, "The look step"): the object beside photographs of a real one, whole and close.
- Change every control on the page itself. Read the price, the list, the plan and the form after each one. They must agree.
- Make ten quick changes in a row, then one more. The object must match the last one.
- Open a drawer, then change the size. Nothing is left hanging in the air.

## How it turns into slop

- Only the colour changes, and the page calls it "design your own".
- The camera jumps at every choice.
- Parts that sink into each other at one size, or a gap at the end of the wall.
- A price that disagrees with the list.
- Every cabinet closed: nothing to show that it holds anything.
- Flat colour swatches for wood, stone and metal.
- The picker below the fold, with the object out of sight.
- Parts that fly in from nowhere and bounce.
- A showroom with no sign that anyone cooks, sits or lives there.
- A glowing ring on black velvet.
