# The place tour

A place someone sells, rents or books, built in 3D and shown the way a good host shows it: one unbroken ride through it on scroll, then the visitor goes where they like. They fly to the pool, walk into a room, change the hour, and what they picked follows them to the price and the form. A hotel, a campus, a venue, homes not built yet, a shared office.

It belongs to the **animated** and **cinematic** motion levels and is the page's one signature. At **subtle** or **none**, use stills of the scene.

**Every number here is a starting value,** from two builds: a campus of homes, and one room that fills with furniture. Neither was timed on a real phone. Write the value you end on in `plan.md`.

Related files: `realistic-3d-model.md` is how to make it look real. **Read all of it before modelling**; nothing in it is repeated here. `3d-and-webgl.md` (whether to use 3D, accessibility, clean-up). `changeable-object.md` (a room or object the visitor builds up or changes). `pinned-scenes-and-scroll-stories.md` (the pin). `../LESSONS.md` #15, #25, #43, #46, #47, #48, #49, #50, #51. `../sections/21-loader-and-preloader.md` for the look of the loader. The code is in `engine/kit/place/`; its `README.md` says what each file does.

## When to use / when not

**Use it when:**
- people decide by imagining themselves there, and "what is it like to walk round it?" is the first question;
- the place has several parts worth going to, and how they lie to each other matters;
- it isn't built, isn't ready or has no good footage; or the plan, the sizes and the view are the point.

**Don't when:**
- there is real footage or good photographs of the real place. Use them (`scroll-scrubbed.md`). People trust a photograph of the room they will sleep in over any model of it;
- the place is one room with one view. Use stills, or `changeable-object.md` if the visitor can alter it;
- the visitor comes to do a quick task (opening hours, a repeat booking);
- most visitors are on old phones or weak data, and the stills would say as much;
- there is no time for many rounds of looking. A tour that looks like a toy sells the place short.

**A model is a sample of the place, and the page says so,** beside the scene and not only in the footer. Surroundings that are made up are a false promise on a real project: for a real place, build the real ones, or show none and say why.

## Techniques

### 1. Settle the place on paper

**Move:** none. A plan of the whole place, a list of stops and a list of places, before any geometry.

**Why it works:** a tour is judged by whether it makes sense as a place. Corridors that lead nowhere and doors into walls are found by the people who know buildings, and those are the buyers.

**How to build it:**
- **Show the whole place, not one building** (`LESSONS.md` #46). List everything a visitor would ask about: the gate, the parking, the water, the food, where children go, what is next door. Each is modelled, or left out on purpose with the reason in `plan.md`.
- Draw the site in metres, with north marked. Write the size table (`realistic-3d-model.md` technique 1).
- **Every interior is one plan file** with its walls, doors, rooms, furniture footprints and stops. The 3D walls, the walk and the drawn plan are all made from it (`LESSONS.md` #47). Never type a wall's position twice.
- Choose 5 to 8 stops for the ride, each answering one question from the plan, and 6 to 9 places to fly to. Each place has one sentence that says something the picture doesn't.
- Use real minimums: a door 0.8 to 0.9 m wide, a corridor 1.1 m, a ceiling 2.7 to 3 m, 0.7 m to walk past a bed.

**Phone:** the same place.
**Reduced motion:** the same place.
**When not to use it:** never skip it.

### 2. The ride: one camera, close enough to touch

**Move:** the page opens on the whole place in its best light. Scroll carries the camera in: over the ground, through the entrance, along the path people take, into a room, out to the view, and back to see it all in the evening.

**Why it works:** a slideshow of views says what there is. One unbroken move says how it connects, and that is what a visit is for.

**How to build it:**
- `makePath` with a key for each stop and more between them to shape the way: round a corner, up to a door. Every key gives the eye, where it looks, the lens and the hour.
- Travel at the height people do, 1.6 to 1.7 m, for at least half the ride. High views are for the opening, the change of scale and the ending.
- **Change scale at least three times:** wide, at eye height, near enough to see the weave or the wet stone.
- Pass close to things. A branch, a post or a door frame crossing the edge of the picture is what makes it feel filmed.
- To go indoors, use the door. Or lift the roof off and come down, once, as the ride's turn.
- One strong moment, with quiet before it (`MOTION.md` principle 18). Usually it is the first step out to the view.
- The ride plays by itself after a few seconds and gives way at the first touch. Play and scroll move along one path, so taking over never jumps (`pin`).
- The words are one card a stop: a heading and a sentence or two, off the subject. Never a column of text over the scene ("The 3D gets the screen" below).

**Starting values:** 0.9 to 1.2 screens of scroll a stop. Playing: 6 s a stop, the last quarter of it still, for reading. Lens 36 to 46° from above, 56 to 64° at eye height outdoors, 64 to 70° in rooms. Follow the scroll at a rate of 4.5 a second.

**Phone:** wider lenses, about 1.25 times, and up to 82° in rooms. Move the high views back by about half, so the place fits the width. Words below the middle of the screen, the subject above them.
**Reduced motion:** no ride. See "Reduced motion, and no 3D".
**When not to use it:** never as a set of separate camera positions with cuts between.

### 3. Bird's-eye view and fly-to

**Move:** a row of place names stays in reach. Press one and the camera flies there, over the rooftops, and settles in a slow turn round it. Drag to look round, press to go closer, press to go back.

**Why it works:** after the ride, people have one thing they want to check. This lets them go to it without scrolling to find it.

**How to build it:**
- `makeOrbit` for the places and `makeFlight` for the way there, with `over` set above the tallest thing between, so a flight never goes through a building.
- **Limit how far each view may turn, so a drag never puts the camera inside a building** (`LESSONS.md` #47). Give every building, large tree and boat as a solid; the kit then cuts each swing back to what is clear. Limit the distance and the height too.
- The first place is always the whole site from above. It is the map.
- Each button is a real button, marked `data-fly="<id>"`, with `aria-pressed`. The name and the sentence appear in the page, in a live region.
- Scrolling, Escape and a "Back to the tour" button all leave.
- The slow turn is movement that goes on by itself: give it a pause button, and stop it for good once the visitor has dragged.
- The rest of the page links into it: "See the pool" beside the words about the pool.

**Starting values:** a flight of 2.4 s, turning at 0.9° a second, or 1.6° from above. Lens 34 to 46°. Shadow box about 60 m round a place, 235 m from above.

**Phone:** the names in one row that scrolls sideways, 44px tall, with the next one cut off at the edge so the row shows that it moves. 1.25 times the distance, 1.5 from above.
**Reduced motion:** each name leads to that place's still and sentence, further down the page.
**When not to use it:** a place with fewer than four parts worth going to.

### 4. Walk from room to room

**Move:** inside, the drawn plan is beside the view with an arrow on it. Tap a room and walk there, through the doors. Drag to look round. On a keyboard, W, A, S and D.

**Why it works:** size is what photographs of rooms hide. Walking gives it back, and the plan says where you are.

**How to build it:**
- `makeWalk` on the plan. Each named stop is where you stand in a room, facing its best side from a corner. Nameless stops between them are waypoints.
- **Put a waypoint on each side of every door and at every turn,** in line with the door. A straight line from one room's middle to the next goes through the wall beside the door, which is the commonest fault in a first build.
- `checkPlan` lists every leg that crosses a wall or furniture. Run it on every build of the scene, and fail the build on it.
- Furniture footprints come from the models themselves (`footprint`), so moving a sofa can't leave the walk going through it.
- Draw the plan with `drawPlan`. The rooms on it can be pressed, and each room also has a real button, `data-room="<id>"`. The page always says which room this is.
- **Furnish every room a visitor can enter.** An empty room in a furnished home looks like a fault, and its size can't be judged.
- Rooms get their light from the nearest window by day and from their own lamps in the evening. The view out of the window is the real scene.

**Starting values:** eye height 1.6 m, pace 1.9 m a second, lens 68°, doors wide open. A body is 0.3 m wide.

**Phone:** tapping rooms is enough; leave out the keys' hint. The plan is small and can be opened large.
**Reduced motion:** tapping a room shows its still; no walk.
**When not to use it:** the inside isn't part of what is sold.

### 5. The hour

**Move:** the light moves through the day as the ride goes on. A slider, or three or four named hours, lets the visitor choose.

**Why it works:** "does it get the evening sun?" is a question about a real place, and a model with a true north can answer it.

**How to build it:**
- `makeSky` with the site's own table of hours. The sun, the sky, the haze, the reflections and the lamps all change together.
- Begin in the morning or soft day, and keep the evening for the ending.
- The sun's path fits the place's latitude and the way it faces. If it does, say for which month. If it doesn't, don't offer the slider as an answer.
- Look at the darkest hour as carefully as the brightest. Lamps, windows and water carry a night scene.
- Named hours ("Breakfast", "Sunset") are easier than a clock, and can say what happens then.
- When the visitor sets the hour, it stays until they move on along the ride.

**Phone:** named hours as buttons.
**Reduced motion:** two stills, day and evening.
**When not to use it:** indoor places with no windows, or a place whose direction isn't known.

### 6. Carry the choice to the price and the form

**Move:** what the visitor picked in the scene is already filled in further down: the room, the floor, the seats, the set-up. The price is for that. The form says it back.

**Why it works:** a tour that forgets everything at its edge is a toy. This joins the looking to the asking.

**How to build it:**
- One store for the choice (`makeChoice`). The scene, the plan, the price, the list and the form read it, and any of them can change it.
- The price is worked out in the open: the rate, the nights or the size, the total. Sample prices are labelled as samples beside the number.
- Each row of the price list has "See it", which takes the visitor there in the scene.
- The form shows the choice in words above its fields ("Garden room, 3 nights from Friday") with a way to change it, and sends it.
- The page's main action is on the first screen, and stays in reach all through the ride.
- Everything works with no 3D: the choice is made by ordinary controls.

**Phone:** the choice and the action in one bar at the bottom, clear of the place names.
**Reduced motion:** the same.
**When not to use it:** never leave it out. If there is nothing to choose, carry the last place seen into the enquiry.

## Build it with the kit

`engine/kit/place/` (`$T/../kit/place/`) is machinery: it holds no scene, colour, layout or words. Copy the folder into `$S/source/place/` and write the place itself round it, in files of its own (`plan.mjs`, `grounds.mjs`, `rooms.mjs`, `scene.mjs`, `page.mjs`). Its `README.md` has the order to work in.

- three.js and esbuild are installed in the site's own `source/`, never in Tailor: `npm install three esbuild` there. Bundle to `assets/scene.js`. The loader brings it ("Loading" below), not a script tag. Keep the licence notices, and the source with a short README on how to change it. Leave `node_modules` out of what is handed over.
- If the library can't be fetched, say so and build the page with what can be drawn well. Never ship a weaker 3D in silence.
- The signature section carries `data-signature`, and each stop's card `data-stop`.
- **Let the scene rest.** Turn on `rest: true` in `makeView`: it then draws only when something changed, and a visitor's laptop stays cool while they read. Call `view.ask(.8)` for a change it can't see (a door, a lamp, a new material), and `view.moves(true)` only where water, leaves or rain are in the picture. They draw 30 times a second and stop when nobody has touched the page for 45 s. Say so in `frame`, as the kit's README shows ("At rest").
- Call `exposeTour` once the scene is ready, and give it `view`. Without it `tour.mjs` can check nothing.
- **Reuse the machinery, never the look** (`LESSONS.md` #1). Two tours with the same camera path, card in the same corner and row of pills along the bottom are one template.

## The 3D gets the screen

People came to see the place. Every panel laid over it, or beside it, takes some of it away (`LESSONS.md` #50).

- The 3D runs the full width, from under the menu to the bottom edge of the screen. No solid panel, band or block takes a share of its height.
- **At most one slim bar** across the bottom: 64px high or less, 60px on a phone.
- **One compact card** holds the words and the controls of this moment, and is only as big as what is in it. The rest (the plan, the hours, the layers) waits behind a small button.
- **Together they cover about 20% of the stage at 1440x900 and 35% at 390x844.** `tour.mjs` measures it in every view.
- Aim the camera for the card: what the stop is about stays clear of it, wide and phone. When a panel goes, aim again. The picture is now taller, and a large stretch of road, lawn, cut earth or plain colour in the space you won is the same fault in 3D. The tool can't see that one; you can.
- A feature that was in a panel is still there, and still reached with the keyboard.
- **A narrow panel down one side is a good layout when the visitor works through many controls and needs to see them together:** a day's timetable with a map, a guest count with its set-ups, a price that builds up. Up to about 30% of the width, a third for an object being made to order, on wide screens only. The card and bar limits then count for the rest of the stage.

**Phone:** the card is at the bottom, above the bar, or at the top when the subject is low in the picture. Three lines of text at most.
**Without the 3D:** none of this applies. Words and stills go one under another.

## Loading

The scene's file is large and the build takes seconds, so a visitor meets the page before the tour. That wait is part of the design (`LESSONS.md` #49).

**What to show:**
- The best still, full size, from the first paint, with the first stop's words and the main action on it. All of it works at once: reading, links, the form, scrolling on.
- Over it, small and plain, that something is coming: one line in words a visitor understands ("Opening the grounds", not "Loading assets") and a bar. Style it from the subject, in the page's own type and colour, and keep it out of the way of the words.
- **Real progress only:** how much of the file has come, then how much of the scene is built. Where the length isn't known, show the stage in words and a bar that says "working", with no number.
- When the 3D is ready the loader goes and the still fades into the same view, so nothing jumps. The first still must be framed exactly as the first 3D frame, wide and phone, or the picture jumps: two stills from stop 0, each in the shape of the canvas at that size, the phone's with `phone: true`.
- Controls that need the 3D appear then, and not before.

`engine/kit/place/load.js` does all of this except the look; its `README.md`, "Loading", has the steps.

**Phone:** the same, clear of the address bar and the thumb. A large file is the visitor's data: keep it small ("Phone" below).
**Saving data:** a visitor who saves data keeps the stills and nothing is fetched. A plain button may offer it: "Load the 3D view".
**Reduced motion, no WebGL, or a failure:** no loader and no download. The stills are the page.

**How it goes wrong:**
- Nothing shows, the still doesn't move, and the visitor thinks it is a picture and leaves.
- A black screen or a full-page curtain over words that were ready.
- A percentage that runs on a timer, or reaches 100 and waits.
- The page is short until the 3D comes, then grows under someone who is reading. One line at the start of the section prevents it (kit `README.md`, "Loading").
- The download fails and the page moves a visitor who was still at the top.
- Buttons that are there and do nothing.
- A loader left on the screen when the file never comes.
- The build runs in one piece: the bar freezes and links don't answer.

## Phone

- Decide the counts, shadow sizes and lenses at the start from the width and the pointer.
- `touch-action: pan-y` on the canvas; turn the view only after a clear sideways drag. The page always scrolls.
- At most one row of controls over the scene at a time: the place names, or the rooms, or the hours.
- The scene file is the cost. Aim for under 5 MB. Say the size in the report.
- **Time it on a real mid-range phone before showing a client** (`LESSONS.md` #15). If that was not done, the report says so.

## Reduced motion, and no 3D

Both get the same page: **no pinned height, and real stills of this scene, with every word and link** (`LESSONS.md` #25).

- The section is as tall as its content. Only the class that says the 3D is live gives it height. Take it away again if the graphics chip lets go of the page.
- Each stop's words are in the HTML beside their own still. So are the places and the rooms, with their sentences.
- **Retake the stills after any change to a sign, a name or a building** (`LESSONS.md` #48): `node "$T/tour.mjs" "$S" --stills`.
- What only works in 3D (drag to turn, the walk) is hidden here, with the sentence that offers it.

## Checking it

- `node "$T/tour.mjs" "$S" --stills`, then again after each fix. It walks every path against the walls and the furniture, drags every view to its limits, presses every place and room button, looks for covered controls and for a current item scrolled out of sight, checks that a loader shows before the 3D is ready, counts triangles against the budget, warns when a still view keeps drawing, measures how much of the 3D the page covers, and reads the page with no 3D and under reduced motion. It fails on any fault.
- **Look at its sheets,** each place and room, wide and phone. It can't tell you that a room looks fake. Fix what does, and look again.
- **Then do the look step** (`realistic-3d-model.md`, "The look step"): the first view and the two closest, beside photographs. The tour isn't done without it.
- `check.mjs` measures the page on its fallback, then says whether the 3D drew.
- Run the flicker test (`realistic-3d-model.md` technique 16) on the ride.
- Click through it as a visitor: choose, price, form.
- **Check the name.** A made-up place can share its name with a real one. Search for it, and for it with the trade and the region, before using it. Say in the report how far that went: a web search is not a trademark check (`LESSONS.md` #28).

## How it turns into slop

- One finished building on an empty green plane.
- A slideshow: the camera stops, turns and jumps to the next view.
- Always above, looking down at a model, never standing in it.
- The camera passes through a wall, a tree or a sofa.
- Flat colours and bare rooms; one plant, one chair.
- A horizon where the world ends.
- Nothing moves once the camera stops: no leaves, no water, no cloth.
- Every place shown from the same height and distance.
- Two rows of pills, a slider, a plan and a card of text over one picture.
- A panel across the bottom third of the screen, with the place squeezed above it.
- A well-known building in one clean, bright colour, with its carving left off.
- Controls that do nothing on a phone.
- The price list knows nothing of the room just visited.
- A view from the window that the real place won't have, and no word about it.
- Thousands of pixels of empty scrolling with 3D off.
- Stills that show last week's name over the gate.
- The last client's ride with new signs.
