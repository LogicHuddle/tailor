# s11: Footage that turns with the pointer

## 1. The idea

A filmed subject turns when the visitor's hand moves and holds still when it stops, so the visitor feels the subject answering them, and the page gets the presence of live 3D from one short clip.

## 2. How the parts fit

There are seven parts, and each does one job for that idea.

- **One movement, filmed once.** A turn, a look from one side to the other, a lid opening: one action with a direction, at even speed, from a locked camera. It is the whole range of what the visitor can do.
- **A still underneath.** A sharp image of the same scene in its rest pose. It is what loads first, what stays when anything fails, and what the footage is laid over.
- **The fit.** The footage is cropped, feathered or blended so no rectangle shows. The visitor should see a subject in the page, never a video player.
- **The mapping.** One rule turns pointer movement into a position in the clip. It decides whether the subject feels like someone looking at you or like an object turned by hand.
- **The playhead.** One target value, one seek in flight, the newest target always winning. It keeps the picture close behind the hand.
- **Life at rest.** A slow drift, one demonstration turn, or deliberate stillness; for a face or a character, also a blink, a breath and a waking at the first movement. It tells the visitor the subject responds before they have tried it. Scripted acts belong only to a long pause, and any input ends them.
- **The touch version.** A phone has no hovering pointer, so the subject plays, drifts, or is dragged. It is designed separately.

What breaks when a part is missing: without the still, a slow connection leaves a hole in the composition until the clip arrives. Without the fit, the hard edge of the clip gives the trick away. Without a clear mapping the subject twitches or lags, and the visitor stops believing their hand is the cause. Without the playhead discipline, quick movements pile up requests and the subject trails the hand. Without life at rest the hero looks like a photograph and nobody discovers it moves. Without a touch version half the audience gets that photograph.

The move comes in two families, and most choices below depend on which one a site is in:

- **Place:** where the pointer is chooses the pose. Pointer on the left, subject turned left. The subject appears to look at the visitor.
- **Travel:** how far the pointer moves turns the subject by that much, from wherever it was. The subject stays where it was left. It reads as a knob or a turntable.

Place gives the stronger first second, because the subject tracks the visitor. Travel is calmer, never jumps when the pointer arrives, and extends naturally to a drag that turns an object all the way round.

The subject can be held three ways, and the mapping, the playhead rules and the idle are the same for each: a clip that is sought; a clip played once into a store of frames; or a **pose set**, a few dozen whole pictures of the subject from one framing, one for each direction of look or state. The pose set is the form for a portrait that looks in two dimensions, blinks and wakes, because those are separate states and no single filmed movement passes through them all.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The clip never plays by itself under a hovering pointer | Cause and effect is the whole effect. If the subject also moves unprompted, the visitor can't tell their movement from the film's, and it becomes a background video again. Stillness between movements is the proof that the hand is in charge. The same holds for anything scripted: nothing performed starts while the visitor is doing anything. Breath and blink are the only changes that run under a moving hand, and they are too small to be taken for a response. An act that starts mid-task reads as the page taking the controls; one that starts after a long pause and stops at the first input reads as the subject having waited. |
| Film one movement with a direction, at even speed | The hand moves along one axis, so the footage needs one axis to answer with. Even speed means equal hand travel always gives equal turn. Easing baked into the footage makes the ends sluggish and the middle twitchy, and no mapping can undo it. |
| The subject moves the way the hand moves | A subject that turns against the hand reads as a fault for the first second, and the first second is all this move has. Decide the screen direction when the clip is shot, and check it with the real clip, because "left" in the film and "left" on screen are easy to swap. A small continuous lean of the whole subject toward the pointer carries the eye across the steps between pictures, so separate poses read as one movement. |
| Choose place or travel on purpose | Place makes the pose repeatable (the same spot always gives the same view), which is what makes a face seem to follow you. Travel has no jump on entry and holds its pose, which suits a quiet backdrop and anything the visitor inspects. Mixing them gives a subject that snaps to the pointer and also drifts from it. |
| The ends of the clip are reachable without touching the screen edge | Hands stay in the middle of a screen, and the edges hold navigation. If the last frames need the last pixels, most visitors never see the full turn. Margins at the sides, or a gain below one, put the whole range inside comfortable reach. |
| A dead zone wherever a rest pose meets a moving one | A resting hand trembles by a few pixels. Without a zone where nothing happens, that tremble flickers the subject between two states at exactly the moment the visitor is trying to read. A look that follows in two dimensions needs the same zone round the eyes, for the reason in `sections/18-footer.md` ("The subject looks back"). |
| The pointer only sets a target; one seek runs at a time, and the latest target wins | A decoder can work on one request at a time. Requests sent faster than it can answer are thrown away or answered late. Sending the next one only when it is free, and always for the newest target, keeps the picture as close to the hand as the machine allows. |
| Encode for seeking, and have the whole file on the device before the first scrub | To show any frame, a decoder starts at the keyframe before it and works forward. An ordinary web encode has keyframes seconds apart, so every request costs dozens of frames of work and the subject trails the hand. Streaming adds a network wait on top. Neither can be fixed in script. |
| Move only the part that moves, over a sharper still | The eye checks edges and fine detail on things that hold still. A small moving crop over a high-resolution still gives sharp surroundings and a light clip, and feathered edges leave no line for the eye to find. What moves is always one whole picture of the subject, never parts patched onto a base, as `styles/claymorphism-soft-3d.md` ("The object notices the page") explains. |
| The subject is alive before anyone touches it, by one chosen means | A hidden interaction is no interaction. A slow drift or one demonstration turn teaches "this moves" without words. Stillness is a valid choice only when something else says what to do. Life comes in tiers, each on its own clock: breath and blink always, drift after seconds, acts after half a minute. A subject that starts asleep or turned away and wakes at the first movement answers the visitor before they know there is anything to steer, so one event teaches the response. |
| Touch is designed from the input type, not the width | The trigger for this move is a hovering pointer, so a large tablet has the same problem as a phone and a narrow desktop window does not. Keying on width gives a touch screen an effect it cannot drive. |
| Words and the action stay still and stay out of the subject's path | Attention goes to what moves. Type that sits over a turning subject loses to it and changes contrast with every frame. Still copy at the edges also reads as the nearest plane, which gives the scene depth for free. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### The clip

- **Count frames, not seconds: the arc divided by the step.** The visitor never sees the clip at speed, only frame after frame, so what matters is the turn per frame. Aim for 1–1.5°; past about 2° the scrub visibly steps. A look from side to side of about 100° needs 70–100 frames. A full turn needs 240–360.
- **Frame rate: any standard film or video rate (24–30 a second).** It doesn't change the scrub, only how long the shoot runs to reach the frame count. Standard rates are what every encoder and decoder handles; a higher rate adds frames with steps too small to see and a larger file.
- **Locked camera, fixed light, even speed.** Only the subject may change between frames, or the surroundings shimmer as the visitor scrubs. A full turn must end on its first frame so it can wrap.
- **The rest pose is a frame of the clip.** The still and the clip come from one framing, and the frame the page rests on (the middle of a sweep, or the first frame of a turn) matches the still exactly. A mismatch of a few pixels shows as a jump on the first movement.
- **Keyframes: start at one every five frames, with no frame that depends on a later one.** The worst seek decodes one interval of frames, and that work has to fit in one screen refresh (about 16 ms). As an estimate, not a measurement, a small crop decodes a frame in roughly 3 ms on an ordinary laptop, which gives five. Measure on the real clip and adjust. Drop to every three for a large clip or slow devices; stretch to eight only if file size forces it, and test with a fast sweep.
- **Size: aim under about 2 MB for a subject drawn up to roughly 1,000px tall.** The scrub can't start until the whole file has arrived, and that weight arrives in two or three seconds on an average connection, about when the visitor has finished the headline. A tight crop is what makes that possible. Put the index at the front of the file so its length is known early, and strip the audio track.
- **Scrubbing starts only when the entire clip is on the device.** Download it in full first and point the player at that local copy, so no frame request touches the network. When the download can't be done that way, let the browser buffer the clip itself: a slower scrub is better than a still that promised more.
- **Two clips for two directions** is an alternative to one sweep: each starts on the same rest frame and turns one way. It gives a true rest pose at the centre and lets each side be shot at its best. It costs two downloads and only works when the first frames are identical.

### A pose set in place of a clip

- **One framing, one light, every picture registered to the rest picture.** This is the locked-camera rule again: only the pose may differ between two pictures, or each swap jumps the whole subject. Check by flicking between each picture and the rest picture at full size.
- **Real poses only.** Each picture is the client's own person, photographed or filmed in that pose with their agreement, or a character the client owns, drawn or rendered by its maker. Never a generated face, and never an expression made by warping a picture in code: either shows a person who doesn't exist, or one doing what they never did (`styles/claymorphism-soft-3d.md`, "Keeping the client's brand in this style"; `README.md`, quality checklist, "No invented stats, logos, people"). The half-closed and in-between pictures are made the same way, never blended from two others.
- **Directions of look: 12–16 round the circle; start at 16 for a hero portrait.** At 16 the pointer travels 22.5° between swaps, about a natural glance; 12 (30°) holds where the subject is drawn under about 400px. At 8, the 45° step snaps as the pointer crosses a diagonal. Drop to 8 only for a portrait drawn under about 200px, where the eye is a few pixels and finer steps can't be seen. Change direction only once the pointer is 3–4° past the boundary, so a hand resting on a boundary doesn't flicker two pictures. Where the angle is measured from, and the straight look close in, are set out in `sections/18-footer.md` ("The subject looks back"); start that zone at about an eighth of the subject's size.
- **Swap by a cut, or a fade of two to four refreshes (about 35–65 ms at 60Hz).** Neighbouring frames of one turn are cut, because a fade between them shows two outlines. Separate poses take a fade just long enough to soften the cut and short enough that two faces are never seen together, inside the tenth-of-a-second limit in `styles/claymorphism-soft-3d.md` ("The object notices the page"). A swap that arrives mid-fade starts from whichever picture is more than half shown.
- **A picture that hasn't arrived is skipped.** The subject keeps the one it has. It never shows a gap, or the still through a hole.
- **Budget by memory as well as bytes.** A decoded picture costs width × height × 4 bytes whatever its file size: a 600 by 800 frame is about 2 MB, so 70 of them come near 135 MB. Store at the drawn size, never the source size, cap the pixel ratio at 2 as `s09-turn-in-hand.md` (Rendering a model) does, and send smaller pictures to narrow screens. A look-only set is about twenty pictures (the ring, two lid states, rest). Add a state only when the brief needs it.
- **Load by how soon a picture can be asked for:** the rest picture, then whatever the first two seconds can call (the lid pictures), then the ring outward from straight ahead, a few at a time so the first ones aren't queued behind the rest.

### Fitting the footage into the page

- **Crop to what moves.** The crop is as wide as the subject at its widest frame, plus the feather on each side. Everything else is the still. The crop must include the subject's contact shadow or reflection, or the shadow stays frozen while the subject turns above it, and the subject stops looking as if it stands on anything.
- **Feather the crop: start at 8% of its width on each side and at the top.** The feather has to be wider than any error in lining up clip and still, and wide enough to spread a small exposure difference past noticing. Widen toward 12% if a band still shows. Stop before the feather reaches the subject's outline on its widest frame, or the outline ghosts. For a round crop, keep the inner two-thirds of the radius solid and fade to nothing at the rim. Leave the bottom solid where the subject runs off the frame or meets the floor.
- **Or dissolve the clip's backdrop into the page.** This needs footage with a flat, pale backdrop and a pale page. Brighten the clip until the darkest corner of its backdrop measures pure white, and no further; set this by measuring the footage, not by a fixed amount. If it takes more than about a quarter, the backdrop is too dark for this method and the subject's highlights will burn out. Then blend it over the page colour with multiply. Multiplying by white changes nothing, so the backdrop takes the page colour exactly and no edge is left. Brightening also pales the subject, so raise saturation by a similar amount. Still fade the sides and top, since no backdrop is perfectly even. On a dark page this fails; use the crop over a still.
- **Or key it.** Footage shot on a flat key colour is made transparent by `s13-seat-the-picture.md` (Route 3: key), which also takes the key colour out of the edge pixels. Key each frame once as it enters the store, never on every draw.
- **Register with one scale and two offsets,** kept as named values. If the footage is re-shot, lining it up again means changing those and nothing else.
- **Fit the scene by its job.** A photographic scene that fills the screen is cover-fitted from one design frame, and loses its edges on extreme shapes. A cut-out subject on a coloured page with copy pinned round it is fitted whole, as in `s01-variant-stage-retint.md` (Frame and units). Place the frame by its left and top edges. A scaled parent becomes the reference for fixed-position children, so navigation meant for the screen corner would move with the scene.
- **Contrast is proved against the whole clip.** Check any text near the subject against the lightest and the darkest frame in the range, not the rest pose alone. Where a letter must cross the subject, give it a thin halo of the page colour, drawn behind the glyph so the letterform itself stays its full weight. The letter then carries its own ground across every frame.
- **The footage is not a control.** Hide the video element from assistive technology and from the tab order, and give its wrapper one text alternative that says what the subject is. Copy stays selectable, and the footage layer never intercepts clicks meant for links.
- **Where the subject does answer a press, only the subject is the target.** Test the pointer against the subject's outline, read from a small opacity map of the rest picture (100–150px a side follows an outline closely enough), so the empty corners of its box pass clicks to what lies beneath. A reaction to hovering a region waits about a tenth of a second of dwell, longer than a pointer takes to cross it on the way elsewhere. Every such reaction also has a real button or key, by the rule under Controls.

### Mapping: place

- **Active band: the stage minus a margin on each side.** Make each margin as wide as the widest thing pinned to that edge (logo, menu, scrollbar) plus its padding, and never under a tenth of the stage, because a relaxed hand rarely goes closer to the edge than that. The pointer at the inner edge of one margin shows the first frame; at the other, the last. Inside a margin the pose holds, so reaching for the navigation never turns the subject further.
- **Measure in the stage's own coordinates,** so a scaled or offset stage doesn't pull the pose away from the pointer.
- **Tie the rest frame to the centre of the band, wherever it falls in the clip.** A filmed turn rarely passes face-on at its midpoint. Map each side separately: from one margin to the centre covers the frames before the rest frame, from the centre to the other margin those after. One straight mapping would put face-on off-centre, and the subject would look past a pointer resting on it. Each side then has its own turn per pixel; if one side holds under half the frames of the other, re-shoot, or its steps will show.
- **Centre rest, for a pair of clips.** Size the dead zone from the subject: about a sixth of the subject's drawn width either side of its centre line, so pointing at the subject itself is rest. Never let it fall under 32px a side, which is about twice the drift of a finger resting on a trackpad. Inside the zone, the two clips sit on their shared first frame and whichever was last shown stays shown. The side changes only when the pointer leaves the zone. Progress on a side runs from the edge of the zone to the edge of the band, so the turn starts from zero with no step.
- **A full-turn subject follows only part-way.** The limit is the view: the visitor must still be looking at the front, which is the selling view. A three-quarter view begins at about 45°, so start the limit at half of that, about 20° each way, where the silhouette clearly changes but the front is still the front. Go up to 30° only for a subject whose side sells as well as its front.
- **The whole subject leans as well, a little.** The lean is the one in `motion/pointer-reactive.md` ("A subject that notices you"). For a photographed subject held as pictures, keep it to a shift of 1–2% of its width, a tilt of 3–4° and a roll of about 1°: enough to move between picture swaps, too little to be seen as sliding. Drive it with a lightly under-damped spring that settles in about half a second with one small overshoot, on a fixed timestep (`MOTION.md` principle 14). Transform only.

### Mapping: travel

- **Gain: set it in degrees per pixel, about 0.08–0.12 for hover.** Hover movement is incidental. Above that range the subject twitches every time the visitor reaches for a link; below it the response is too faint to notice. Then check it per window: one sweep across the full width should cover a little less than the whole clip, so a sweep that begins part-way across doesn't hit the stop early. If it covers more, lower the gain or shoot a wider arc. Scale the gain with window width so a large monitor doesn't need a longer reach.
- **A sweep clamps; a full turn wraps.** Hard stops tell the visitor the range has ended. A turntable has no end, and stopping it would feel broken.
- **Re-anchor whenever the pointer's history is meaningless:** when it leaves the page, when the window loses focus, when the tab is hidden. The first movement after any of these only sets a new reference. Without this, that movement is measured from a stale position and the subject lurches.
- **Drag, for an object meant to be inspected:** set the gain from the stage, so that one comfortable drag is one full turn. A comfortable drag is about two-thirds of the stage width; any view is then one gesture away, and the gain comes out several times the hover gain, which is right because a drag is deliberate. On a phone, where a thumb covers most of the width, one swipe across is a half turn.
- **Release: keep the speed and let it decay with a time constant of about 0.3 s.** Coasting distance is speed times that constant, so a brisk flick carries on for roughly a third of a turn: enough to bring the next face round, not enough to spin past it. Use up to 0.4 s for a heavy object, down to 0.25 s for a small one. Write it as a time constant, never as a share lost per frame, or the object coasts half as far on a 120Hz screen.
- **No wheel.** The wheel belongs to the page. A subject that takes it traps anyone scrolling past, and drag, keys and the named views already cover a full turn.

### The playhead

- **One target, overwritten.** Pointer events only write the target. Nothing is queued, so there is never an old position to replay.
- **One seek in flight.** Send the next request when the decoder reports the last one done, and only if the target has moved on from what was requested. Don't test against the time the player reports: it can only rest on whole frames, so its time rarely equals the request, and the test would keep re-sending a frame that is already on screen.
- **Ignore changes smaller than one frame's duration** (one divided by the frame rate). Two targets inside the same frame show the same image, so the second request buys nothing.
- **Smoothing for place:** ease the shown position toward the target with a time constant of 0.1–0.12 s. That is short enough to feel attached and long enough to turn a jerky hand into a turn with weight. Write it as a time constant, as in `motion/pointer-reactive.md` (shared plumbing), so it behaves the same on a 120Hz screen.
- **Smoothing for a part-way follow:** 0.25–0.3 s. The slower response reads as the subject choosing to look, not being pushed.
- **Travel needs little or none.** The one-seek rule already paces it, and extra easing on a hand-turned subject makes it feel loose.
- **Slower when nobody is steering.** While the idle writes the target, follow it with a time constant of 0.4–0.5 s. Nothing has to feel attached, and the slower follow keeps unprompted motion calm. When a hand arrives the constant returns to the hand's value in the same frame, so the first response isn't soft.
- **Frame cache, when seeking can't keep up.** Full turns, drags with momentum and anything recoloured live should not seek a video at all. Play the clip once, hidden, copy each frame's crop into a small store (a few hundred pixels wide is enough for a figure drawn at that size), and draw from the store. Play faster than real time to shorten the wait, but only as fast as the decoder still delivers every frame: count the frames captured against the number expected and slow down if any are missing. Show progress in the hint while it fills. Draw a frame only when something has changed.
- **One run at a time.** If the clip is replaced or the stage is rebuilt mid-load, give each load a number and let late frames from an older load be dropped.

### Loading and first paint

- **The still is the page.** It is in the markup, visible at first paint, and complete with no script: subject, headline and action.
- **The clip appears only once it has a picture.** A video element that has never been played or sought has no image to show. Seek it a fraction past its start as soon as data arrives, or keep it invisible until its first seek completes.
- **Fade the clip in over about 0.4 s.** A cut flashes if clip and still differ at all. Much past half a second, a visitor who is already moving meets a half-visible subject. Where the clip covers the whole stage with no still beneath, use about 0.25 s, since the page is waiting on it.
- **Nothing waits for ever.** Any entrance runs on the still if the clip is late, on the same failsafe as `s01-variant-stage-retint.md` (Intro): start at 3 s, which is longer than a normal load and short enough that a stalled file never holds the page. The scrub code lives apart from the entrance code, so skipping one never disables the other.
- **If the browser refuses to play the hidden clip,** the still stays, and filling the store starts at the first press or tap, which is allowed to start playback. Nothing announces a failure.

### Intro

- **Total 1.5–2 s, and the subject goes first.** The subject fades and settles from a few percent oversize over about two-thirds of that total, so it is the slowest element and is still easing as the copy lands on it; navigation and headline follow; the hint or the one control that invites play arrives last, so the entrance ends on what to do.
- **Gate on fonts and the clip's first picture.** On a repeat visit these are ready at once, so hold for about a quarter of a second after first paint: just long enough for the still to be seen as the starting state.
- **For a full-turn object, the demonstration is the intro:** one eased turn in 1.2–2 s when the frames are ready. Under about a second the back view blurs past unseen; over two it delays the first touch. Use the quick end for a small object.
- **Hide for the intro only under a marker the script sets,** as in `s01-variant-stage-retint.md` (Intro).

### Idle

- **Start after the headline could have been read, plus a beat.** Reading runs at about four words a second; add one second so the drift never begins mid-sentence, and never start under 2.5 s. An eight-word headline gives 3 s. Past about 5 s, a visitor has already decided the page is static.
- **Drift on a slow sine about the rest pose, 15–20° each way.** Set it in degrees of turn, not as a share of the clip: under about 10° a slow turn of a head or object is taken for a compression flicker, and a wide swing looks like the clip playing. Cap it at half the distance from the rest pose to either end, so the drift never shows an end pose the visitor hasn't reached themselves. Take 8–12 s per cycle, so no single moment of it pulls the eye from the copy.
- **The drift writes to the one target value that pointer input writes to.** It then gets the same smoothing, and the change-over in each direction is eased with no extra code. Any pointer movement takes over at once and resets the timer.
- **It comes back by the same clock.** After the hand stops, wait the start time again before the drift returns, so a pause to read isn't taken for leaving. When the pointer leaves the page there is no hand to wait for, so the drift resumes at once. A look in two dimensions uses the slow look-around in `motion/ambient-and-loops.md` (technique 4). For a look, the virtual pointer travels half to one subject-width from the eyes.
- **Stillness is the right idle** when the footage is a quiet backdrop behind a task (a form, a booking) or when the subject is serious. Then the hint carries the teaching.
- **It can be stopped, and it doesn't run unwatched.** A drift lasts longer than five seconds, so it gets a visible pause control (`MOTION.md` principle 11), or it settles on the rest pose within that time and waits for the next movement. Pause it when the stage is off screen or the tab is hidden.

### Blink, breath and waking

For a face or a character held as a pose set. `motion/ambient-and-loops.md` (technique 4) gives the layers; these are the values for whole pictures.

- **Blink: half-closed, closed, half-closed, 50–80 ms each (three to five refreshes),** 0.15–0.25 s in all, inside the 0.1–0.4 s of a real blink, and the half-closed picture stops it reading as a flash. Cut between the three, or fade for one refresh.
- **A random gap averaging 3–4 s, never under 2 s,** the pace at which people blink. Why the gap is random is in `motion/ambient-and-loops.md` (technique 4).
- **Only while the subject is simply looking, in any direction.** The blink leaves from that direction's picture and returns to it. No blink during a reaction, an act or a swap in progress. Two changes at once read as a glitch.
- **Breath: a sine rise of 0.2–0.5% of the subject's height, 4–6 s a cycle. This is far under the bob the library gives a drawn mascot, because a photographed face that bobs by percents reads as a nodding head.** The breath itself is in `motion/pointer-reactive.md` ("A subject that notices you").
- **A face with breath or blink always shows the pause control;** settling applies to drift alone. Paused, the subject still follows the pointer, since that is the visitor's doing.
- **Waking: asleep or turned away until the first input, then through one in-between picture, 0.08–0.15 s in all.** A lid opens in roughly that time, and the in-between stops it being a cut. Any input wakes it: pointer, touch, key, scroll or focus. With none, it wakes by itself at the idle start time, so a visitor who only reads never sees a subject that looks switched off. This is the one unprompted change before first input, and it happens once.
- **First blink 1.5–2 s after waking,** or the waking reads as a flutter.
- **The still is awake.** The asleep state is set by script before the subject's first paint, under the same marker as the intro, and never after the awake still has been seen.

### Long-idle acts

A short scripted performance for a visitor who has stopped. `styles/claymorphism-soft-3d.md` ("Idle life that never acts over the visitor") gives the rule; these are its clock and shape.

- **Start no sooner than 30 s after the last input of any kind, plus a random 10–20 s drawn each time.** Half a minute is longer than reading the first screen takes, so nobody is mid-task. The random part stops the subject performing on a beat.
- **Any input ends the act,** as the library entry says; count touch, key, scroll and focus with the pointer, and end it in the same frame. The subject goes back to its rest picture by the ordinary short fade and follows the pointer again. The only allowed exception is one exit step of under about 0.7 s that is itself the response, such as waking.
- **An act is 4–8 steps, each a whole picture and a hold of 0.2–1 s, 2–6 s in all.** Hold the peak longest, about 0.7–1 s, since it is the one picture meant to be read. Shorter than two seconds is missed in the corner of the eye; longer starts to look like a film playing. Drift stops while an act runs, so no more than three things ever move unprompted.
- **At least three acts,** rotated as the library entry says. Three at these gaps is over two minutes before the first repeat, longer than most stays. An act that ends, or is cut short, restarts the clock.
- **An act cleans up after itself.** Anything it added (a prop, a lean, a pose) is removed or eased back the moment it is cancelled. Nothing is left on screen that the visitor didn't cause.
- **Never while something is in hand:** a press held, a field in focus, a menu open, media playing.
- **True to the subject.** A person's acts are poses that person really made for the camera. An object's acts are things it really does. Nothing invented, and nothing at the subject's expense.
- **One pause control covers every tier:** breath, blink, drift and acts stop together (pause rules as under Idle). Hidden time doesn't count toward the next act.
- Reactions to the rest of the page (a glance at the action when it is hovered or focused) follow `styles/claymorphism-soft-3d.md` ("The object notices the page"): one or two, not a repertoire.

### Controls and feedback

- **A hint of under five words, worded for the input** (move, drag). It steps aside during a drag and goes for good after the first real use.
- **A position marker for anything draggable:** a small tick on a track or arc under the subject that moves with the angle. It shows there is a range and where the visitor is in it.
- **Named views** for an object people inspect: front, sides and back as thumbnails cut from the same footage. Choosing one turns the subject there along the shortest arc. Time it by distance, about 0.3 s per quarter turn, so a near view is quick and the opposite view doesn't whip round. They are real buttons, so the turn works without a pointer; left and right arrow keys step it as well, 10–15° a press so each press visibly changes the view.
- **A custom cursor needs a mouse or trackpad.** Swap the system cursor only where the device reports a precise, hovering pointer; on touch there is nothing to replace. The part that marks the exact pointer position moves with no smoothing, or aiming at a link becomes guesswork; only a decorative follower may trail. Over a link or button the normal affordance returns.
- **Every visible control works.** The subject has just taught the visitor that this page answers the hand. One control that looks pressable and does nothing undoes that, and makes the next control look doubtful too. Wire it or leave it out.

## 5. Phone

Decide three things; don't scale the stage down.

1. **What drives the footage.** Choose by what the turn is for.
   - *Mood* (a figure behind a headline): the clip plays by itself at the filmed speed or slower, one pass of a look taking 4–6 s. Faster than a person would turn reads as a looping sticker. A one-way sweep snaps to its start on every loop, and playing it there and back reads as rewinding (`MOTION.md` principle 13), so loop only footage that ends where it began, or cut to the still between passes. A pair of clips alternates, each starting when the other ends. It has a visible pause control, by the same rule as the idle drift.
   - *Presence* (a subject that should seem aware): the idle drift alone, starting at once and not after a wait, since no pointer is coming.
   - *Inspection* (an object seen from every side): drag on the subject turns it, plus the named-view buttons at 44px. Decide whose gesture it is in the first 6px of movement, the same threshold as `s01-variant-stage-retint.md` (Input): mostly sideways and the subject takes it; otherwise the page scrolls and the subject ignores it. Only the subject claims sideways movement; the rest of the screen is the page's.
2. **Where the footage goes.** Footage that sat behind a form moves out from under it, because the form is the task. It follows the content in the page flow as its own block, and the content gets an opaque background. Make the block 1:1 on a phone, where height is scarce, and about 3:2 on a tablet, near the footage's own shape so little is cropped. Footage that is the subject keeps the screen. Give the subject its height first (the lower 55–65% of the screen, running off the bottom), then let the copy centre itself in whatever space is left above. The copy's place is computed from the subject's, so one rule fits every screen height.
3. **What it costs.** Halve the clip's pixel dimensions, which is about a quarter of the bytes, and aim under 1 MB: on a phone it plays without being asked, so it should arrive within a few seconds on mobile data and cost the visitor little of their allowance. With data saving on, send the still. Start the clip only when its block is on screen, and stop it when it leaves.

Detect the input, not the width, and detect it live: a laptop with a touch screen can change mid-visit. Controls and tap targets are sized in real pixels, not stage units.

A face or character on touch keeps its breath and blink, and wakes at the first touch or scroll, or by itself at the idle start time. With no pointer to follow it looks straight out; the glance to the last tap is in `motion/pointer-reactive.md` ("A subject that notices you", Phone), and `styles/claymorphism-soft-3d.md` ("Idle life that never acts over the visitor") leaves acts out on a phone. With data saving on, load the rest picture only. An upward or downward drag that begins on the subject still scrolls the page.

## 6. Reduced motion

It becomes a portrait: the same composition with the subject held in its best pose.

- The still is chosen, not defaulted. Pick the frame that says most about the subject (facing the visitor, or a three-quarter view), which may not be the first frame.
- No idle drift, no demonstration turn, no autoplay on touch, no entrance. The clip is not downloaded or cached at all.
- **The hover scrub goes too, and this is the exception to keeping motion the visitor causes.** The visitor causes it without meaning to: moving toward a link sets a large part of the screen turning. Motion kept under this setting should be motion someone chose.
- Where the turn is mood or presence, the still is the whole of it.
- Where the turn is information (an object people need to see from every side), keep the views and drop the travel. The named-view buttons and a deliberate drag step between stills in one cut, and the position marker jumps.
- A pose set starts awake and stays on one picture: no asleep state, no waking, no blink, breath, lean or acts. A deliberate press on a real control may still change the pose, in one cut.
- Read the preference again when it changes, not once at load.

The test: the page looks like a finished photograph of the subject, with the same headline and action, and nothing suggests something failed to load.

## 7. Use it when / not when

**Use it when**

- **A person** who is the subject of the site and was filmed for this: a performer, a maker, a founder. The look toward the visitor is the native case. Use the place family.
- **A character or figure** a studio or product has made. The turn is the proof of craft.
- **A person or character whose manner is part of what is being sold,** with visitors who linger: the pose set, with waking, blink and a few acts. Every pose is made for real. For a real person this needs their agreement to each pose and to being steered; the library's default for real faces stays no.
- **One product, or one product in variants,** worth seeing from every side. Use travel with drag, and switch variants on the same footage; for the variant switch itself see `s01-variant-stage-retint.md`.
- **A service,** only when the footage shows something that belongs to that service and the turn is a quiet backdrop. This is the weakest fit; apply the competitor test.

**Not when**

- **The footage has no direction.** Smoke, water or a crowd look the same forwards and backwards, so the hand seems to do nothing.
- **The camera moves or the light changes.** The scrub turns every wobble into a shake the visitor causes.
- **Being watched is unwelcome.** A face that follows the visitor is wrong for health, money or legal subjects, and wrong for any real person who has not agreed to be steered.
- **The poses would have to be invented.** A pose set needs every picture made with the real person or by the character's maker. Without that, use one good portrait.
- **The firm is formal or the stay is short.** Acts need a visitor who waits half a minute, and a subject that performs makes a serious practice look unserious. Keep the look and the blink, and leave out the acts.
- **The message must land at once.** Where the visitor has a task, the footage is an ambient backdrop at most, and often should be left out.
- **A range or a place.** Several subjects can't share one playhead; they need a stage or a row. A pan across a room has no subject to respond.
- **Visitors are nearly all on touch.** They get the fallback, which is a looping clip. Build that as the main version and treat the scrub as the extra.
- **The clip can't be made small, or can't be re-encoded.** A scrub that trails the hand is worse than a still.
- **The pair of clips don't share a first frame,** or the clip and the still don't register. The jump is seen on every visit.
- **Colour must be exact.** A subject recoloured on the footage is an approximation; check it against real samples or photograph each variant.

## 8. Don't take

- Don't use a subject, pose or movement that exists on any other site. The clip is of this client's person or product, doing something that belongs to them.
- Don't copy any existing site's setting, backdrop, lighting or props. The scene comes from the brief.
- Don't let the footage choose the palette. Colour comes from `COLOR.md`, and the footage is shot or graded to sit in it.
- Don't pick a typeface, weight or headline treatment because it is common over footage; choose type by `TYPE.md`.
- Don't add interface dressing (cursor shapes, panel styles, badges, labels) that isn't drawn from the subject's own world.
- Don't use names, headline words, captions, hint wording or button labels from any existing site; copy comes from the client's facts.
- Don't take crop positions, mask stops, gains and timings as a set from any finished page. Take the ranges and reasons above and derive this site's numbers from its own clip.
- Don't show invented prices, figures or people.
- Don't take an act, expression, prop or joke from any existing site. Acts come from what this subject really does.
- Don't invent a face, or put an expression on a real person that they did not make.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `motion/scroll-scrubbed.md` §14 The pointer as playhead (desktop only) | Place versus travel, the gain, and a rest frame that isn't the clip's midpoint | Travel: 0.08–0.12° per pixel for hover, a full-width sweep covering a little under the whole clip; clamp a sweep and wrap a turn; re-anchor on leave, blur and hidden. Place: active band is the stage minus edge margins as wide as the pinned chrome, at least a tenth a side. No wheel. Tie the rest frame to the centre of the band and map each side separately; follow at 0.4–0.5 s while the idle drives, at the hand's value the frame a hand arrives. |
| Same file, §2 The asset is half the work | An encode made for pointer seeking | Frames = arc ÷ 1–1.5° (70–100 for a look, 240–360 for a full turn); a keyframe every five frames so the worst seek fits one refresh; the entire clip on the device before the first scrub. |
| Same file, §7 Start on a sharper still, then swap | The still as the permanent base | Clip invisible until its first seek completes, then faded in over about 0.4 s (0.25 s with no still beneath); the rest pose is a frame of the clip. |
| `sections/04-hero-interactive-and-try-it.md`, "Footage the pointer scrubs" | A subject, not only a backdrop, and its touch version | Phone driver by purpose: autoplay a seamless loop at 4–6 s a pass for mood, drift for presence, drag plus named views for inspection, with the gesture decided in the first 6px. |
| Same file, "The idle demonstration" | When life at rest starts and how far it goes | Drift after headline reading time plus a second (at least 2.5 s), 15–20° each way and no more than half-way to either end, 8–12 s a cycle, written to the pointer's own target; one 1.2–2 s turn for a full-turn object. |
| Same file, "One object to handle" | A filmed object as the thing handled | One full turn per drag of two-thirds of the stage width, release decaying on a 0.3 s time constant (0.25–0.4 s by weight), a position marker under the subject, named views timed at about 0.3 s per quarter turn. |
| `motion/pointer-reactive.md`, "The pointer scrubs real footage" | Playhead discipline | One target, one seek in flight, next request tested against the last request, changes under one frame's duration ignored; smoothing 0.1–0.12 s for place. |
| Same file, "A subject that notices you" | A filmed subject in place of a live model | Part-way follow limited to about 20° each way (half-way to a three-quarter view, 30° at most) with smoothing of 0.25–0.3 s; for a pair of clips, a centre dead zone of a sixth of the subject's width a side, at least 32px. |
| `motion/3d-and-webgl.md` §2 Fake it with footage first | Fitting the footage so no rectangle shows, and the cost of a frame store or pose set | Crop to the subject's widest frame plus feather, shadow included; feather 8% on sides and top, up to 12%; or brighten until the backdrop's darkest corner measures white, then multiply over the page colour. Cache frames as fast as the decoder delivers every one. Memory is width × height × 4 bytes a picture (about 2 MB at 600 by 800); store at drawn size, pixel ratio capped at 2; load the rest picture, then the lid pictures, then the ring outward from straight ahead. |
| `motion/page-load-and-intro.md` §9 A living element that starts after the entrance lands | Intro order for a responsive subject | Subject settles first over about two-thirds of the total, the hint or play control last, total 1.5–2 s, gated on fonts and the clip's first picture, with a 3 s failsafe. |
| `TOUCH.md` | Where background footage goes on a phone | Behind a form it becomes a 1:1 block after the content (3:2 on a tablet); as the subject it takes the lower 55–65% and the copy centres above. Phone clip at half the dimensions, under 1 MB. Gate on input type, read live. |
| `motion/pointer-reactive.md`, "Reduced motion" | Why the hover scrub is dropped | Incidental hover turning is removed; deliberate drag and named views step between stills in one cut. |
| `sections/18-footer.md`, "The subject looks back" | A look held as whole pictures in place of a sought clip | 12–16 directions (8 under about 200px), changed only 3–4° past a boundary; the straight-look zone starts at an eighth of the subject's size; swaps cut or faded for two to four refreshes; a lean of 1–2% of width, 3–4° of tilt and 1° of roll on a spring. |
| `motion/ambient-and-loops.md` technique 4, Layered life for characters | Blink, breath and waking as whole pictures | Blink in three steps of 50–80 ms at a random gap averaging 3–4 s, never under 2 s, only while simply looking; breath 0.2–0.5% of height over 4–6 s; wake through one in-between picture in 0.08–0.15 s on any input, first blink 1.5–2 s later, the still awake; the pause control always shown. |
| `styles/claymorphism-soft-3d.md`, "Idle life that never acts over the visitor" | The clock and shape of a long-idle act | Start no sooner than 30 s after the last input of any kind, plus a random 10–20 s drawn each time, hidden time not counted; 4–8 steps with holds of 0.2–1 s, 2–6 s in all; three acts or more; drift stops while an act runs; everything an act added is removed on cancel. |
