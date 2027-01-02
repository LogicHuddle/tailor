# The modelled object

One real object from the subject's work, modelled in code and drawn in real time, that comes apart, shows what is inside and goes back together as the visitor scrolls: an appliance on a repair bench, a watch, a lock, a camera, a bicycle hub. Its job is to make a physical subject feel physical. Light moves over it, parts pass in front of each other, and the camera moves with them.

It belongs to the **animated** and **cinematic** motion levels and is the page's one signature. At **subtle** or **none**, use one still of it.

**Every number here is a starting value, from one build** (a toaster of 22 parts, in three.js). It held 60 frames a second on a laptop with a graphics chip. It has not been timed on a real phone, and one installed Chrome took about half a minute to show it when automated. Start here, look at full size, and write the value you end on in `plan.md`.

Related files: `3d-and-webgl.md` (accessibility, clean-up, drawing only on change). `realistic-3d-model.md` (a place, a building or a landscape). `changeable-object.md` (the visitor builds it up or changes it, and the price follows). `drawn-object.md` (the same story in 2D). `product-in-motion.md` §13 (the client's own photo cut into parts). `../LESSONS.md` #15, #43, #44, #45.

## When to use / when not

**Use it when:**
- people would name the object from its outline, and its inside, its parts or its mechanism is what the subject knows, fixes, makes or teaches;
- opening it answers a visitor's question: what is in there, what breaks, what do I learn, why does it cost that;
- there are no photographs that could show the same thing coming apart;
- it is made of plates, tubes, wires, screws, discs and turned shapes. These model well in code.

**Don't when:**
- the client has footage or photographs of the real thing opening. Use those (`scroll-scrubbed.md`, `product-in-motion.md` §13);
- the buyer must judge this exact item: this ring, this flat, this dish. A model is a sample and is labelled as one;
- it needs a face, a body, food, cloth or fur;
- only a generic object fits (`drawn-object.md`, "When to use / when not");
- the chosen style is flat or print by nature and the card needs that style. Then draw it, and say so in `flat_reason`;
- the client's own words ask for calm, or most visitors are on old phones.

**Modelled or drawn?** For a physical object this question is asked first, before the style of drawing. Modelled wins when the object has depth to show: things inside things, metal or glass, a mechanism. Drawn wins when the change is flat (a level rising, a page filling), when the style is print. The card says which and why.

## Techniques

### 1. Settle the parts before the code

**Move:** none. A parts list, agreed before any geometry.

**Why it works:** an object with too few parts opens into nothing, and one with invented parts is wrong to the only people who would care.

**How to build it:**
- List the real parts, from a manual, a teardown or the client's own words. Each has a name, a rough size against the whole, and the way it is really fitted.
- Aim for 15 to 25 parts. Under about 10 the opened view looks empty; far over 25 nobody reads it.
- Choose the one part the story is about (the broken element, the worn bearing). It gets the most detail and the accent.
- Never add a part, a movement or a fault the real thing doesn't have. A part count shown on the page is a number: it comes from `facts.json`, or it is the count of parts in the model and says so.

**Phone:** the same parts.
**Reduced motion:** the same parts.
**When not to use it:** never skip it.

### 2. Start whole

**Move:** the first frame shows the object complete, closed and large. Nothing is open, lifted or loose until the visitor scrolls.

**Why it works:** taking something apart is a change, and a change needs a before. A hero that opens on an object already half apart has spent its best moment before anyone arrived.

**How to build it:**
- The object fills about half the first screen or more, and may pass behind or in front of the headline. It is the picture, not an illustration beside the text.
- Beside it: the headline, one line, one or two actions. The list of steps, the quote and the small print go below.
- Movement on load is small and leaves it whole: the light travels across it, the camera settles, the pointer shifts the view. It never starts the opening.
- The first tenth of the scroll moves only the smallest parts (screws turning out). That short quiet is what makes the opening land.

**Phone:** the object gets its own framing, above the words, in the upper 58%.
**Reduced motion:** the first frame is the whole object.
**When not to use it:** when the story is an assembly, start from the laid-out parts and end whole.

### 3. Three poses for every part

**Move:** each part has a pose when assembled, a pose in the air and a pose laid out in rows. Scroll carries it from one to the next.

**Why it works:** two poses give an explosion that stops. Three give a story: whole, open, understood. The laid-out rows are the frame people read and remember.

**How to build it:**
- Store the poses as data: position and rotation for assembled, air, laid out wide and laid out tall.
- In the air, each part moves along the axis it is really fitted on. Panels go sideways, the shell goes up, the insides stay near the middle.
- Laid out, the parts lie flat in rows, square to each other, grouped by where they came from, with names that appear only once everything is still.
- No stall: between the first part moving and the last one landing, every tenth of the scene changes the picture clearly. If two neighbouring tenths look alike, bring the next part's start forward.
- One function of progress sets every part, so scrolling back rebuilds the object exactly. Nothing is kept between frames.

**Starting values:** opening from 0.03 to 0.56 of the scene, laying out from 0.52 to 0.82, names from 0.82 to 0.88, then a hold. The scene is about 4.8 screens long.

**Phone:** a second laid-out pose, tall and narrow, not the wide one scaled down.
**Reduced motion:** two states, whole and laid out, cut between. The scene is about 2.4 screens long.
**When not to use it:** an object with fewer than about eight parts: use whole and open.

### 4. Every part keeps its own time

**Move:** screws first, then knobs and levers, then end panels, the shell, and last the insides.

**Why it works:** parts that all leave at once look like an explosion effect. Parts that leave in the order a person would remove them look like work being done.

**How to build it:**
- Give each part its own start and end inside the opening, in the real order of taking it apart. Neighbours overlap.
- A screw turns out along its own axis before it flies. A plate slides before it lifts.
- Ease every part with a curve that is still at both ends (`x*x*x*(x*(x*6-15)+10)`).
- Give a part a small lift on its way to the rows, so it is placed and not dragged. Stagger the rows slightly.

**Starting values:** starts at 0 to 0.03 for screws (0.008 apart), 0.05 knob, 0.06 lever, 0.10 end panels, 0.12 shell, 0.2 to 0.3 for the insides, base last. A screw turns about two times. Drift in the air 0.03 of a unit; lift on landing 0.5 of a unit; row stagger 0.045.

**Phone:** the same.
**Reduced motion:** none of it.
**When not to use it:** never optional.

### 5. Move the camera as well

**Move:** the camera starts low and close at three quarters, pulls back as the parts spread, and rises to look straight down on the rows.

**Why it works:** parts moving in front of a fixed camera read as a diagram. A camera that moves too gives each stage its own view, and the change of view tells the visitor a new stage has begun.

**How to build it:**
- Three views and one for the ending. Between them, move the direction and the distance separately, so the camera travels round the object on an arc. A straight line between two views cuts through the middle and swells the object on the way.
- Work out each distance from the width and height the view must hold, so nothing is cropped at any screen shape.
- Follow the scroll with a short lag, and the pointer with a longer one. Let the pointer's effect fade in the view from above, where the names must stay readable.

**Starting values:** field of view 28°. Lag per frame at 60 a second: 0.16 for scroll, 0.07 for the pointer (write both so they don't depend on frame rate, `MOTION.md` principle 3). Pointer effect down to a quarter in the view from above.

**Phone:** its own three views. No pointer effect.
**Reduced motion:** cut between views; no pointer effect.
**When not to use it:** never optional. If the camera can't move, use `drawn-object.md`.

### 6. Give metal something to reflect

**Move:** build a small room of lights round the object, and let its surfaces show it.

**Why it works:** chrome has no look of its own. It shows what is round it. In an empty scene it is grey plastic, which is the usual reason a coded model looks like a toy.

**How to build it:**
- Make the surroundings in code: long strip lights, one large soft window, one warm lamp, and **dark bars between them**. The dark bars give metal its edges. Judge it on the first frame: bright metal shows a near-white band and a near-black band side by side. If the whole panel is one mid grey, darken the bars and narrow the lights before touching anything else.
- Tint the floor of that room with the page's ground colour, so the object reflects the page it stands on.
- Two or three materials with a real difference: bright metal, dull metal, dark plastic with a clear coat.
- Round every edge a little. A perfectly sharp edge catches no light.
- One soft shadow on the ground, tinted with the page's colour. The canvas is transparent, so the page's own colour is the bench.
- Put the detail where the eye stops: screw heads with slots, a coiled cord, the wire wound on its card, the scorch at the break.

**Starting values:** bright metal: metalness 1, roughness 0.1. Shadow from four slightly offset lights on desktop, two on a phone.

**Phone:** half the shadow lights and a smaller shadow map.
**Reduced motion:** the same light.
**When not to use it:** a matt object still needs the soft window and the rounded edges; skip the strips.

### 7. Finish what the opening started

**Move:** the last screen brings the object back whole, with its fault put right, and the visitor makes it work: push the lever, turn the key, press the shutter.

**Why it works:** the opening asks a question, and this answers it. People remember the strongest moment and the last one. Here they are the same object, and the last one is something the visitor did.

**How to build it:**
- One action, by a real button in the page and by clicking the part itself. The keyboard works.
- It answers within a frame and finishes in about three seconds, with a settle that suits the material. It can be done again.
- It must be able to work: the plug is in, the lid is on, the battery is fitted before the visitor acts. Anyone who knows the object will look for that first.
- Leave room in the canvas for the whole shadow and for anything that pops up. A shadow cut off in a straight line gives the canvas away.
- Say the result in words too, in a live region: "It works."
- The page's main action stands beside it, and is there before the visitor plays.
- It is the same model and the same code as the hero, drawn into one canvas that moves between the two places, or a second canvas that runs only when seen.

**Phone:** the button is at least 44px and in reach of a thumb.
**Reduced motion:** the states change without travel.
**When not to use it:** a page whose ending is a long form. Put the working object above it, at a still size.

### 8. Use the same workshop for the other pictures

**Move:** the page's smaller pictures (one a course, one a service, one a tool) are stills of other objects made with the same materials and light.

**Why it works:** a 3D hero over a page of flat icons looks like two sites. One set of materials makes the page one place, with no photographs needed.

**How to build it:** render each once to a transparent WebP while building, and ship only the picture. Only the hero object is live. Label them as illustrations where a visitor might take one for the real thing.

**Phone:** smaller files.
**Reduced motion:** they are stills already.
**When not to use it:** when the client has photographs of these things. Theirs come first.

### 9. Never make the page wait for it

**Move:** a still of the finished scene is there from the first paint. The live object takes its place when it is ready.

**Why it works:** building the model, preparing its materials and loading the library can take a second, or on some machines many. The visitor must never see an empty box, and must never be held up.

**How to build it:**
- Save stills of the scene's own frames, wide and phone, for the hero and the ending. Put them in the HTML under the canvas.
- Put the library and the scene in their own file, `assets/<name>.js`, loaded after the page's words (`realistic-3d-model.md`, "Checking it"). Bundle a fixed version with the site; keep its licence notice. No outside address at run time. To get it: `npm install --prefix <a new temporary folder> three esbuild`, then bundle the scene's source with that `esbuild` (`--bundle --minify --format=iife`) into `assets/<name>.js`, and keep the source in `$S/build/scene/`. If the library can't be fetched during the run, build it as a drawn object and say so.
- Build the parts a few at a time and give the page a turn between them. Compile the materials before showing anything (`compileAsync`).
- Join the page's one loop. Draw only when progress, pointer or size changed, and stop off screen and in a hidden tab.
- Take the pinned height away when there is no live scene.

**Starting values:** pixel ratio at most 1.75 on desktop and 2 on a phone. The whole scene file, library included, about 800 KB before compression.

**Phone:** lower the shadows first, then the pixel ratio.
**Reduced motion:** the stills and the two states; the library need not load.
**When not to use it:** never optional.

## Phone

- The words sit below the object and never over it. Check 360 and 390 wide, and landscape.
- Frame the object for the phone at every stage, not only the first: it spans most of the width, and object and words together fill the screen. Half an empty screen under the words is a fault.
- `touch-action: pan-y` on the canvas. The page always scrolls.
- Time it on a real mid-range phone before calling it fast. A headless browser can't tell you.

## Checking it

- Look at it at six points or more, wide and phone: `look.mjs <site> --section <id> --motion --webgl --at pin:0,0.15,0.35,0.55,0.8,1`. The first must show a whole object. No two in a row may look the same.
- Cover the words. Can you still tell what happened?
- `check.mjs --only webgl` says whether it drew and how long it took. More than a few seconds on a computer with a graphics chip is a fault to look into, in a normal browser window.
- Run the flicker test in `realistic-3d-model.md`, technique 16.
- Scroll back to the top. The object must be whole again, exactly.

## How it turns into slop

- Open, floating or in pieces on the first screen.
- Small, in the right half, with a column of text beside it.
- The camera never moves.
- All the parts fly out at once, away from the centre.
- Grey plastic that is meant to be chrome.
- It runs with its plug lying loose, or its shadow stops at a straight edge.
- A glossy object turning slowly for no reason, over a gradient.
- Parts nobody can name, or a mechanism that doesn't exist.
- It opens in the hero and is never seen again.
- An empty box while it loads.
- The same toaster, camera path or blue bench on the next client's site (`LESSONS.md` #1).
