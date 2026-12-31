# s17: Two states, one promise: the visitor reveals or switches a second state of the same subject

## 1. The idea

The visitor changes the subject's state with their own hand and sees what did not change, so the claim is tested by them instead of told to them.

## 2. How the parts fit

There are six parts.

- **A registered pair.** Two pictures of the same subject from the same position, fitted by the same rule, so the only difference on screen is the condition. The pair may be two pictures made together, one picture and its own dimmed self, or a still and its moving twin.
- **The constant.** The thing the claim is about: the subject's place and outline, the promise in the same words, the action in the same spot. It is on screen in each state.
- **The driver.** How the visitor moves between the states. It comes in four families (below).
- **The join.** What the eye sees where or when the states meet: a cover, an edge, a line, or a blend. An edge may carry the thickness of the surface it cuts.
- **One state value.** A single number from 0 to 1 that every colour and every dependent part reads.
- **A stand-in for the hand.** Touch, keyboard, an idle demonstration and a parked still, so the proof never depends on a mouse.

What breaks when a part is missing. Without registration the change reads as a different photograph, and the visitor credits the camera, not the condition. Without the constant there are two nice pictures and no claim. With the wrong driver the second state is either never found or given more weight than it has. Without a designed join there is a moment when a picture that never existed is on screen. Without one value the text is still in the old colours when the new ground arrives. Without the stand-in, most visitors get the first state only.

The four drivers, and the claim each one fits:

- **Switch.** A control with two named options changes the whole frame and it stays changed. For "this holds in either condition": the states are equals.
- **Lens.** The second state shows only inside a soft area under the pointer and is gone when the pointer leaves. For "there is more underneath": the first state is the surface. What the lens is comes from what the first state is: a light carried into an unlit scene, a look at the still in motion, an opening in a surface.
- **Trail.** The pointer paints the second state in strokes that close again by themselves. For "one subject has another side": the gesture is play, and the first state always comes back.
- **Boundary.** A fixed line divides a band of the frame. The subject, alone or as a row of examples, is in its first state on one side of the line and its second on the other, and the visitor drags the subject through the line, forwards and back. For "we turn this into that": the change is a process with a direction. A place may be scrubbed in time instead, by scroll, with no line.

The switch and the occluded swap, the lens, the healing trail and the one-value build are already written up in the library (section 9 lists where). This study adds how to choose among them, how to make the pair, and the values that join them into one move.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The subject keeps its position, size and outline across the states; only the condition changes | The eye compares the new picture with its memory of the old one, place by place. When nothing has shifted, every difference it finds belongs to the condition. A shift of a few pixels is seen first and explains the change away as "another photo". |
| The visitor causes the change, and can undo it | Evidence a person produces themselves is trusted more than evidence shown to them. Being able to go back and forth rules out a trick: a change that only plays one way could be a film. |
| Something stays the same word for word and place for place: the promise, the subject, the action | A change is only readable against something that didn't change (see `studies/s01-variant-stage-retint.md`, decision 4). Here the still thing is also the message. Identical wording under each option says "the outcome doesn't depend on which you pick" without a sentence arguing it. |
| The driver is chosen by what the second state is to the claim: an equal (switch), something beneath (lens), another side of the same subject (trail), or a result (boundary) | Each driver states a relationship before any copy is read. A toggle says "either"; a lens says "hidden under this"; a stroke that closes again says "also this"; a line with a direction says "becomes". A mismatch argues against the headline. |
| A switch opens on the more striking state (as the library's "Condition switch, constant promise" has it); a reveal opens on the familiar one, and rests a little open on the subject | The opening state is the page for anyone who never touches the control, so a switch starts where the picture is strongest. A reveal needs the opposite: the ordinary view first, so that the second state is news when it appears. A resting opening puts the two states and their join into the first paint, so nobody has to find the reveal to learn that it exists. |
| Blend two states only when the halfway picture is something that exists | Halfway between two light levels on one scene is a light level that occurs, so a place may crossfade. Halfway between two shapes is a shape that never existed, and the eye reads it as a fault. Those get a cover over the cut, an edge that is one state or the other, or a line. A picture and its own dimmed or moving self share every outline, so the soft band between them is a real picture. |
| Inside a revealed area the first state is removed, not painted over | The two states rarely share an outline exactly. If the first is still underneath, it shows round the rim and through any transparent part of the second, and the reveal reads as a sticker. |
| A reveal is temporary and a switch is permanent; a light on an unlit first state is the one reveal that never closes | A lens or trail is a look at something that is there all along, so the resting picture returns and the composition is never left damaged. A switch sets a condition, and a condition that reverted by itself would say the promise has a time limit. Closing a light on a scene that is dark without it switches the page off, so there the last lit view is the resting picture. |
| Ink changes early and out of sight, not across the whole change | The least legible instant in any change is text in one state's colour over the other state's picture. If the ink finishes while the picture is covered, or while the old picture still dominates a blend, that instant is never on screen. |
| Fast input changes what is wanted, never what is half-shown | An authored swap or a reveal clip is only convincing whole. The latest request is kept and played when the current change ends, so quick hands get the state they asked for without seeing a jump (`motion/transitions-between-states.md` §5 and §12). |
| Every visitor gets a route to the second state: a hand, a thumb, a key, or a still that shows it | On most visits there is no hover. If the proof needs one, the page makes a claim and then withholds the evidence from the majority. |
| The states are named in the visitor's words, and nothing they need lives only in the second one | A named state is a condition someone recognises from their own life, so switching feels like checking their own case. Price, offer and action stay outside the reveal, because some visitors will never open it. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Layout

- **The subject is large enough to explore.** Its changing area takes 45–60% of the frame's shorter side on a desktop. Below that the reveal area falls under its minimum size (see Lens); above it there is no room left for the constant to stand clear of the change.
- **The middle of the frame belongs to the subject.** The headline sits in a top band (the upper fifth to a quarter) or a side column. Supporting copy and the action go to a lower corner or a strip under the stage. The centre half of the frame, by width and by height, carries no text, so nothing is read through a moving edge.
- **A reveal stays out of the text zone.** Clip the second layer below the headline, as `motion/pointer-reactive.md`, "The pointer as a lens", says. For a switch the rule turns round: text sits above the cover layer, so the cover hides the subject and never the promise.
- **Text over the stage lets the pointer through,** with pointer events restored only on links and buttons (`motion/pointer-reactive.md`, "Let interactive 3D sit under text"). Otherwise the reveal goes dead exactly where the headline crosses the subject.
- **A boundary takes a band, not the page.** Give it the lower 50–60% of the first viewport at full width, with headline and action above it. The band needs the width for the row to travel, and the copy needs to stay still while the row moves.

### The pair

- **Shoot or draw the pair as a pair.** Same position, lens, crop and subject pose; only the condition differs. Check by flicking between the two at full size: the subject's outline must not move. Accept under about a pixel of drift at design size. A soft join hides that much; a larger error shows as a shimmer along every edge.
- **A small measured offset is corrected on one layer, in place.** Nudge that layer by the measured amount instead of re-exporting; the files stay as supplied and the correction is one written number.
- **One fit rule, one anchor.** Fit each picture into the same box by the same rule, anchored to the edge the subject stands on (usually the bottom). Files of different pixel sizes then still land on each other, and a change of screen shape crops the two alike. The subject's base is the shared floor: it must sit on the same line in each state.
- **One focal point for the two layers.** When the frame narrows, move the focal point toward the subject on every layer by the same amount. Moving one alone breaks registration at exactly the widths nobody tested.
- **Overscan from the travel, not by habit.** A layer that shifts or blurs needs extra size on each side equal to its furthest shift plus its blur radius. As a scale that is 1 + 2 × (shift + blur) ÷ the layer's shorter side, plus one percent for rounding. A 10px drift with an 8px blur on a 900px-tall layer needs about 5%. Less and the page colour shows at a corner; much more and the subject is cropped for nothing.
- **A crisp subject over a soft ground.** If the subject moves during the change, give it its own cut-out above the ground layer. A cut-out keeps a clean outline against a softened backdrop, and only the subject has to move.
- **A pair made from one picture.** When the second state is the same scene in light, make the first state by dimming the second, not from a second file. The pair is then registered by construction and costs one download. Dim by layer, not as a whole, and stop when two tests pass. First, the lens reads plainly as light: put it over the dimmed picture and the step up is seen at a glance. Second, what tells the visitor where they are (the structure, the subject's outline) can still be told from the rest, which means dimming it noticeably less than everything else. Take some colour out as well, but not all of it. A flat dim leaves either nothing to aim at or nothing to find. Holding colour back means the lens returns colour as well as light, so the difference reads at a glance. The dimming goes on the first state's layers only (the base-layer rule in `motion/pointer-reactive.md`, "The pointer as a lens"). The name, the promise and the action stand in the unlit state at full strength, and their contrast is proved twice: over the dimmed picture, and over the lightest lit pixels the lens can bring under them (`COLOR.md` step 8).
- **A moving twin.** When the second state is the first state in motion, the still is a frame exported from the encoded clip (`sections/03-hero-media-and-legibility.md`, "The still comes first"), the camera is locked off, and the two are fitted by the one rule above. Whatever moves in the clip stays inside the subject's outline and well inside the frame, so the still's edges remain true. The lens stays shut until the clip has presented a frame; a lens that opens on a frozen frame shows nothing and reads as broken. The loop's seam follows `studies/s02-media-hero-arrival.md`, "A filmed loop". A parked lens plays the clip for one pass of under 5 s, then holds its last frame until the pointer arrives; a loop that runs longer unasked gets a visible pause control (`MOTION.md` principle 11).
- **The contact shadow is part of each state's picture.** Light differs between conditions, so a shadow drawn once for the pair is wrong in one of them. Added shadows and filters follow the base-layer rule in `motion/pointer-reactive.md`, "The pointer as a lens".
- **First state at first paint, second state on demand.** The first state is a plain image in the HTML. The driver and its hint appear only when the second state has decoded. If it fails, the page stays a good still and offers no dead control. A second state that is footage follows the play-only-when-shown rule in the same library section.

### One state value

- **Every colour mixes from the value**, as in `motion/transitions-between-states.md` §10. Prove contrast at 0, at 1 and at 0.5; the midpoint is where a mixed ink over a mixed ground is weakest.
- **Ink changes inside the covered part of the swap.** In a covered swap of length T, start the value when the cover is about half risen and finish it by the middle of T, while the subject is still on its way back. Nobody is reading during those frames, so the ink's own midpoint is never read.
- **In a crossfade, the ink finishes between half and three-quarters of the way through.** Before half, the old picture still dominates and the new ink sits on the wrong ground. After three-quarters, the new picture has been dominant for a while under old ink.
- **An optional second beat.** One low-priority phrase may read a copy of the value delayed by about a fifth of T. Use it only when that phrase changes role between the states (quiet in one, full strength in the other). The delay then shows the role change as its own small event; with no role change, a single value is cleaner.
- **Dip what is not needed mid-change.** Secondary text falls to 15–35% of its strength through the middle of the change, low enough that its weakest-contrast frames are not on show. The action never falls below the strength at which it still holds 3:1 against the midpoint ground (usually 40–50%), so it can be found at any instant. The promise stays at full strength throughout: it is the constant, and it should be seen not changing.
- **Controls invert with the ground.** A filled button mixes its fill and its label from the same value in opposite directions, so it is always the strongest contrast in the frame.

### Switch

The control's markup, the promise line under each option and the opening state are in `sections/04-hero-interactive-and-try-it.md`, "Condition switch, constant promise". The cover's base rule is in the same file, "Hide the swap behind something that belongs to the scene". This adds the budget and the margins.

- **Budget T = 0.9–1.2 s.** Shorter and the cover has no time to read as an event; longer and a second test of the claim feels like a wait. The visitor will switch several times, so stay at the short end unless the subject is large and heavy.
- **Depth of the dip.** If the subject sinks into the cover, a fifth to a third of the frame height. Set it from the picture: the highest point that differs between the states must be under full cover at the swap. Less leaves the top of the subject changing in plain view; more and the subject leaves the frame, which reads as an exit.
- **Margins round the swap, counted in frames.** The cover reaches full strength two to four frames before the swap and starts to clear three to six frames after it. A dip of a quarter of a second is only fifteen frames, so a percentage hides how thin the margin is. With these margins one dropped frame cannot expose the swap.
- **The control answers first.** Pressed state and focus change in the frame of the press (`studies/s01-variant-stage-retint.md`, "Frame 0: acknowledge"). The fill may ride the state value, so control and scene finish together. With two options, crossfade the fill: a sliding marker needs a row to travel along to show direction.
- **For a place, where a blend is honest:** a crossfade of 0.8–1.1 s in-out, per `motion/transitions-between-states.md` §11, with no cover and no dip. The short end when the two pictures are close in brightness; the long end when they are far apart, because a fast change of overall brightness reads as a flash.
- **Mid-change presses** follow `motion/transitions-between-states.md` §12 (queue one). For two states, add one rule: drop a queued press that asks for the state already arriving, or a double press plays the change twice.
- **Late steps check their number,** as in §12 and `studies/s01-variant-stage-retint.md`, "A sequence number per switch". Here the risk is specific: an image from the previous change finishes decoding late and lands under the new state's colours.

### Lens

Build, falloff, the resting place and the presence value are in `motion/pointer-reactive.md` ("The shared plumbing", "The pointer as a lens"). Smoothing stays in that file's 0.08–0.12 s. This adds what to set the rest from.

- **Radius from the subject.** Start where the lens shows a quarter to a third of the subject's shorter side: enough to recognise a part, too little to see the whole. A lens that shows everything leaves nothing to look for. Never above half that side.
- **A floor from the hand.** The solid core must be wider than what hides it. A cursor or fingertip covers about 44px, so the core is at least twice that across, which puts the radius at 90px or more with a core at half the radius. If the subject is too small for that floor, enlarge the subject or use the switch.
- **Edge by outline.** Where the states share an outline and differ in surface, feather the rim: the soft band is a real halfway state. Where outlines differ, take the hard end of the library's range (core at 60% of the radius) and a short feather, so the band of ghosting is thin.
- **Arriving and leaving.** The presence value rises in 0.15–0.25 s and falls in 0.3–0.5 s. The rise is at the speed of an interface response, since it answers the first movement. The fall is about twice as long, so the second state is seen closing and not vanishing.
- **On a cut-out subject, confine the lens to the subject's box** and remove the first state inside it. Over empty ground a lens shows nothing and looks broken.
- **A soft lens for a pair that shares every outline.** For a dimmed pair or a moving twin, keep the solid core only as wide as the floor from the hand above requires, and let the strength fall evenly from there to the rim, with no step. This is softer than the library's 40–60% core, for a reason: every pixel in the band is a real picture at a lower light or an earlier moment, so a wide band reads as light falling off, and a hard core reads as a hole. The feather also hides movement being cut at the rim of a twin.
- **A lens on a whole scene takes the library's scene radius** (`motion/pointer-reactive.md`, "The pointer as a lens"), not the subject rule above. Its ceiling matters most: a light that shows the whole frame leaves no dark to compare it with.
- **Parked open at first paint.** The lens rests on the part of the subject that differs most, at its working radius, from the first frame. Where the first state is a full picture, the opening may arrive once instead: hold a quarter to half a second after the pictures decode, long enough for the surface to be seen whole and short enough not to read as a stall, then grow over 0.9–1.2 s on a strong ease-out with under 5% overshoot (the scene range in `MOTION.md` principle 9). The action is clickable throughout and any key or press ends the arrival (`MOTION.md` principle 6). Where the first state is unlit, there is no arrival: the light is already on the subject, because a dark frame that waits looks like a failed load. Waiting and its time limit follow `studies/s02-media-hero-arrival.md`.
- **Where a light is left.** A lens over a full picture closes on leave, as above. A light on an unlit scene stays lit. It holds where it was left if that spot shows part of the subject; left on empty ground or at an edge, it eases back to its resting place (`motion/pointer-reactive.md`, "The shared plumbing").
- **An instant answer for the hand, a lag for the light.** A carried light may trail the pointer, as long as something answers the hand at once: the native cursor, the leader of a trail, or a small mark drawn at the pointer. A drawn mark shows only after a fine pointer has moved, so it never sits stranded where no pointer is, and never on touch, where the finger is the mark.
- **Depth under a lens moves as one picture.** If layers part with the pointer, each layer is present in each state and shifts by the same amount in each: put the mask on the parent that holds one whole state, never on single layers. The layers follow the lens's smoothed position on a second, longer constant (0.18–0.22 s, the layers-with-weight value in `motion/pointer-reactive.md`, "The shared plumbing"); the rest is in that file, "Depth that parts as you move". With a cut-out subject the simpler choice is better: the subject that carries the reveal stays still, and only its surroundings part. Stillness makes it the nearest plane, and a pair that never moves cannot lose its registration.

### Trail

`motion/pointer-reactive.md`, "Marks that heal", builds the trail as a buffer that decays, which gives a soft mark that fades. Use that build when the states share an outline, because the fade is then a real halfway state. When outlines differ, use the build below instead: a list of stamps, each with its own age, drawn hard-edged and shrunk. The two are alternatives; don't mix them.

- **Stroke width from coverage.** One stroke uncovers a band a fifth to a third of the subject's width, so the whole subject takes three to five passes. Narrower and nothing recognisable appears in a pass; wider and one pass ends the game.
- **On touch, the band clears the finger.** Its width is at least twice the fingertip's contact (about 96px), whatever the rule above gives, or the mark is made entirely under the finger.
- **Continuous strokes.** Fill the gap between two pointer samples with stamps a quarter to half a radius apart. Closer wastes drawing; wider shows scallops along the edge. Limit the stamps added in one frame to what draws in a couple of milliseconds on a mid-range phone, and when a move would exceed that, widen the spacing for that move. A long jump then costs no more than a short one.
- **Life of a stamp: 0.8–1.4 s.** It holds its full size for the first 20–35% of that, then shrinks to nothing. The hold lets the stroke be seen as one shape before it starts to close. The short end for a small subject crossed quickly; the long end for a large one, where a stroke takes longer to make.
- **Shrink, don't fade.** A fading stamp is a blend, and this build is for states that must not blend.
- **Edge.** Each stamp is a few overlapping rounds of different sizes, so the rim is irregular. It reads as paint and is always one state or the other.
- **The head opens and closes.** The stroke's head grows from nothing on entry and shrinks on leave with the presence times under Lens (quick in, about twice as slow out). A head that appears at full size on the first sample reads as a stamp dropped on the picture.
- **Width answers speed, within a cap.** A slow stroke is two-thirds to three-quarters of the width the coverage rule gives; it reaches the full width once the pointer travels about one radius between samples, and grows no further. Speed then reads as pressure, a slow hand can pick out a detail, and a flick still cannot clear the subject in one pass.
- **A lift ends the stroke.** The first sample after a lift or a re-entry starts a new stroke, and so does a gap of more than two to three radii between samples (`motion/pointer-reactive.md`, "Marks that heal"). Joined to the last point, it would draw a bar the visitor never made.
- **A ceiling on live marks.** Keep two to four dozen at once (start at 32) and retire the oldest, which is also the smallest. Cost per frame is then bounded however long the hand keeps moving.

### A join with thickness

Use this only when the first state is a real surface in the subject's world (a cover, a coating, a sheet, a skin) and the claim is "there is more underneath". Where there is no such surface, use a plain edge, or an accent line drawn only where the mark's gradient is steep (`motion/pointer-reactive.md`, "Marks that heal"). That file names the three bands; this gives their sizes, as shares of the frame's shorter side so they hold on every screen.

- **One outline for every opening.** Merge the resting opening and all live marks into a single shape before any edge is drawn, with neighbours blending across about half a mark's radius. Edges drawn per mark cross one another inside the opening and show the trick. Merged, two marks that touch become one opening. The resting opening is a third to a half of the frame's shorter side across, clear of the text zone: large enough to show the second state and the edge, small enough that most of the surface is intact.
- **Inside the rim, a shadow.** The second state starts at 40–50% brightness at the edge and is full within 6–8%. This is the shadow the surface casts on what lies beneath it, and it is the cue that puts the second state behind the first.
- **At the rim, a light core.** A band 0.5–2.5% wide in the material's own pale tone, its width wandering along the edge. A constant width reads as a drawn outline, a varying one as a thickness seen at changing angles.
- **Outside the rim, a darker lip.** The first state darkens by 10–15% at most, across a band of 4–6%. More reads as scorching. The shadow, the core and the lip take one light direction, the one already in the pictures.
- **An irregular edge in three scales.** A large one shapes the outline, a middle one makes it ragged, a fine one gives it grain. Each is about a third of the amplitude and three times the frequency of the one before. One scale alone reads as a wobble. The edge moves only while a mark is alive; at rest it is still, so nothing runs past the five-second limit in `MOTION.md` principle 11.
- **Something that crosses the join.** One element of the second state may reach over the edge onto the first. The part inside the opening takes the opening's own shadow, at roughly half to two-thirds brightness, so it belongs to the second state; the part outside is at full brightness and drops a soft shadow on the first state, so it sits above it. Overlap across an edge is the strongest depth cue available. It arrives in the last fifth of the opening (`MOTION.md`, "Choreography", "Secondary motion syncs to its cause"). Use it only if the subject truly has such an element.
- **A material closes slowly.** A mark grows in over the first 5–10% of its life, so it opens and does not pop, then shrinks over 2.5–4 s. This sits beside the 0.8–1.4 s under Trail, which is for paint: a surface that closes within a second reads as liquid.
- **A press makes a larger mark.** Roughly 1.4–2.2 times the radius, lasting about a third longer and never more than 5 s in all (`MOTION.md` principle 11). A deliberate act gets a bigger answer than a passing one, and a single tap shows the second state without a drag.
- **The same edge may return once, still.** Lower on the page, one fixed line with this edge can divide the two states, each shown whole, for anyone who never touched the first. Text over it is shaded per side (`COLOR.md` step 8).

### Boundary

The row, the clip and the hover slow-down are built as `MOTION.md` recipe C. That recipe also holds the pause control and the reduced-motion still.

- **The line is fixed; the subject moves.** The line stands at the centre of the band and never travels. The visitor drags the row through it. Because only the row moves, the eye has one place to watch and the two sides keep their meaning: not yet changed on the side the row comes from, changed on the side it leaves into.
- **A row or a single subject.** Use a row of four or more different examples when the claim is "whatever you bring": variety is then the proof, and the row wraps. Four is the fewest that keeps a repeat off screen: with about two items in view at once, a visitor must not see the same one enter while its last pass is still leaving. Use a single subject when there is one thing to show. A single subject does not drift: it rests part-way across and waits for the hand.
- **One cut position per item,** shared by its two layers (recipe C). Soften the join over 2–6% of the item's width and never under 8px: wide enough to hide a pixel of registration error, narrow enough that the line still reads as a line.
- **The line shows its direction in a still.** Give it the accent, and let any glow fall only on the side still to be changed.
- **Drag is 1:1 in either direction.** The cut is a pure function of the row's position, so moving the row the other way undoes the change exactly. There is no separate reverse animation to keep in step. Release follows `motion/pointer-reactive.md`, "Drag, fling and hand back".
- **Drift speed from reading time.** If the row drifts unattended, an item takes 5–8 s to cross the line: long enough to read each half while it is partly shown. Speed is the item's width divided by that time, so it holds on every screen.
- **Open part-way.** The first item starts a tenth to a quarter of the way across. The second state then shows a readable strip at first paint, while most of the item is still in its first state.
- **A figure at the line only if it is measured.** It grows with the crossing, in tabular numerals with the width reserved for its longest value. Digits of different widths would shift the label sideways on every change, and a label that twitches pulls the eye off the line. Label it as an example when it is one.

**Scrubbed in time.** A place whose two states may blend can be scrubbed by scroll with no line at all: the state value follows scroll position across the whole frame.

- **Distance: 1.25–2 viewport heights for the whole change.** One wheel notch should move the value by about a twentieth, so any halfway state can be held. Shorter, and a notch skips a tenth of the story.
- **Ease toward scroll, as `motion/scroll-scrubbed.md` §1 builds it,** with that section's time constant of 0.1–0.2 s and the frame step capped at 0.05 s (`motion/pointer-reactive.md`, "The shared plumbing"). Take the upper half of the range, 0.15–0.2 s: the picture is a whole frame changing its light, and a shorter constant lets each wheel notch show as a step in brightness. The change then settles about half a second after the hand stops.
- **A slow start.** The first quarter of the distance gives no more than a tenth of the change, so the page rests in its first state before it starts to turn. Anything that belongs only to the second state (a caption, a title band) arrives in the last third.

### Hint, idle and keys

- **A hint in the words of the input in use,** switched live and removed after the first use (`sections/04-hero-interactive-and-try-it.md`, "A hint that leaves after the first use").
- **Idle demonstration for lens and trail.** Start it as "The idle demonstration" in the same file says (reading time plus a second, never under 2.5 s). A virtual pointer wanders over the part of the subject that differs most, a fifth to a third of the subject's width each way: enough to show the second state is there, too little to show all of it. Use two sines, one for each axis, with periods that share no factor (start at 7 s and 11 s). The path then closes only after their product, over a minute, which is longer than anyone watches an idle hero, and each period is slow enough to read as looking round, not as shaking. It writes to the pointer's own target, so a real hand takes over in the same frame.
- **A button that shows the other state whole.** For a switch it is the control. For lens, trail and boundary it sits beside the hint, labelled in the client's words, 44px or more, with a pressed state. Pressing it opens the second state from the subject's centre in 0.4–0.6 s (an outline-safe growing shape, `motion/transitions-between-states.md` §9) and it stays until pressed again. This is the keyboard route and the route for anyone who would rather not hunt.
- **Arrow keys on a boundary.** With the band focused, an arrow moves the row by a twentieth of one item's crossing, eased over 0.15–0.2 s. Twenty presses take an item from one state to the other, and a single press is small enough to hold a halfway state. Home and End jump to the two whole states.
- **Focus that survives each state.** Draw the focus ring from the state value, or in two tones, and inset it when the control is translucent over the picture.
- **Announce the visitor's own change, once.** A polite status names the new state when a press or a key completes a change. Pointer movement, the idle demonstration and drift are never announced: they would fire many times a second and bury the page for a screen-reader user. The mask or canvas layer is hidden from assistive tech; each picture has its own text alternative.

### With no script

The first state, the promise and the action are in the HTML and visible. The second state follows as a second labelled picture directly beneath or beside the first, so the pair can still be compared. Script then stacks the two and adds the driver. A control that needs script is added by script. So is the dimming of a pair made from one picture: with no script that page is the lit picture, never the dark one. A moving twin follows the still as the clip with its own controls, not playing by itself.

## 5. Phone

Choose the phone's driver; don't shrink the desktop one. Scrolling rules are in `TOUCH.md` §2 and §3 and are not repeated here.

- **Switch.** This is the family that needs least change. Width and reframing follow the library's "Condition switch, constant promise" (full width, capped at 400–480px). Make it 56px or more tall for its two lines of text, at the bottom inside the safe area where the thumb rests. Measure the dip against the visible height (`LESSONS.md` #23). The cover is the cheaper one from `motion/transitions-between-states.md` §3.
- **Lens.** There is no hover, so decide by how much the second state matters. If the claim rests on it, the phone version is a switch: one tap shows the second state whole, another returns. If it is a discovery, the phone version is the trail, painted while the finger is down, with the idle demonstration so the picture is never dead. The lowest tier, for a weak device or a failed layer, is the two pictures stacked with labels.
- **Trail.** The touch stroke width from Craft, and the hint as a pill near the bottom centre, clear of the subject's most telling area.
- **A carried light.** The phone is never left dark (`sections/05-hero-composition-and-scaling.md`, "A light that reveals the scene"). The light rests on the subject; a tap moves it to the finger, a sideways drag carries it, and the whole-state button lights the scene. When the page takes a vertical scroll the light holds where it is. The stage takes every touch only when the page is one fixed screen (`TOUCH.md` §2); otherwise vertical scrolling stays with the page.
- **A moving twin.** A tap plays the clip whole in place of the still and a second tap returns to it, labelled as such: the switch, as under Lens above.
- **A join with thickness.** The press mark is the main input, so a tap is enough. Drop the fine scale of the edge, which is below what a phone screen resolves and is the costliest of the three, and cap the pixel ratio (`motion/pointer-reactive.md`, "Phone and performance").
- **Boundary.** Drag sideways on the band, with the gesture decided as `TOUCH.md` §2 gives. An item takes 70–80% of the screen width, so at least a tenth of the band stays open on each side of it: the side it comes from and the side it leaves into. The band drops to about half the visible height.
- **Scrubbed in time.** Keep the scrub and cut the distance by 35–45% (`TOUCH.md` §3), budgeted on the visible height.
- **Everywhere.** The action stays in the first viewport, outside the area that takes drags.

## 6. Reduced motion

Each family becomes a still that shows the proof, with the same controls.

- **Switch:** one cut. Picture, every colour and the pressed state change in the same frame; no dip, no cover, no second beat. Any movement inside the cover layer stops as well.
- **Lens and trail:** no lag, no wander, no trail. The stage is parked as a fixed split across the subject, each side labelled, with the button that shows either state whole. The button's opening shape becomes a cut.
- **A carried light:** it rests on the subject and moves with the pointer with no lag; nothing parts. The button lights the scene in one cut.
- **A moving twin:** the clip never plays by itself. The still stands, with a labelled control that plays the clip whole and pauses it (`MOTION.md` principle 10).
- **A join with thickness:** the opening is there, fully open, from the first frame. Its shadow, core and lip stay, since they are part of the picture; the edge does not move and the surface takes no marks.
- **Boundary:** the still from `MOTION.md` recipe C. Release has no coast, and arrow keys step without easing.
- **Scrubbed in time:** as `motion/scroll-scrubbed.md`, "Reduced motion". The tall track becomes a section of normal height showing the two settled states as labelled stills, one after the other, with the promise between or above them. No spring, no opening sequence, no scrub.
- **Ink still follows the state.** Contrast is part of the content.

The test: a screenshot taken at any moment shows a finished picture in which the claim can be read.

## 7. Use it when / not when

**Use it when**

- **A service** makes an "always" or "in any case" claim that a picture can show holding: the switch. Or it turns one thing into another that looks different: the boundary.
- **A place** has two conditions seen from one spot (two times of day, two seasons, open and closed): a switch (a crossfade where the halfway picture exists, a covered swap where it doesn't), or a scrub in time.
- **A person** has two true sides of their work that share a pose (at the desk and on site, in rehearsal and on stage): the trail, on a cut-out.
- **One product in variants** has an inside, a second material or a second finish that can be shown in register: the lens. With three or more variants, use `studies/s01-variant-stage-retint.md` instead.
- **A place** sells the feeling of arriving and the visitor is not after facts: a carried light on an unlit scene, with the name, the promise and the action readable in the dark.
- **A service or product** whose point is that it is at work (it tracks, responds, runs): a lens onto the moving twin of its still.

**Not when**

- **The pair can't be registered.** Different angle, lens or pose: show two pictures side by side and say so.
- **Visitors must compare carefully.** A lens moves and a trail heals. For a judged before and after (clinical, structural, legal) use a fixed split or a slider handle that stays where it is put.
- **The second state is the main message,** or holds a price, a warning or the action. Many visitors never trigger a reveal.
- **The condition doesn't bear on the promise.** A toggle that changes the scenery and proves nothing is decoration.
- **There are more than two states.** Three or four moods of a place suit the scene chooser in `sections/04-hero-interactive-and-try-it.md`; a range is not this move at all.
- **The second state is sensitive,** or the reveal would feel like exposing someone.
- **Image quality is uneven.** A soft second picture under a sharp first one is seen at once through a lens.
- **The first state can't stand as a page.** A dark or blank opening with no words asks for a mouse before it says anything.
- **Opening a surface would read as damage** to a serious or regulated subject (`motion/pointer-reactive.md`, "Marks that heal").
- **The audience is nearly all on touch and the only honest driver is hover.** Start from the switch.

## 8. Don't take

- Don't carry over a subject, a setting or a pair of conditions from another build. The two states come from this client's own claim.
- Don't reuse a cover. What hides the cut must belong to this subject's world, or the cut is a plain one.
- Don't borrow a palette, a ground colour or an accent. The two ends of the state value are steps of this client's own tokens (`COLOR.md`).
- Don't reuse a typeface, a headline shape, a control style or a cursor.
- Don't carry over a light, a material, its edge colour or anything that crosses the join. What the lens is comes from this subject's world, or it is a plain soft circle.
- Don't reuse option names, hint wording or the promise's phrasing. They come from the client's facts.
- Don't show a figure at a boundary that the client hasn't measured.
- Don't lift radii, depths and timings as a set. Derive them from this subject's size and outline by the reasons above.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/04-hero-interactive-and-try-it.md`, "Choosing a layout" | Picking the driver from the claim | Equal states: switch. Something beneath: lens. Another side: trail. A result: boundary. A reveal opens on the familiar state. |
| Same file, "Condition switch, constant promise" | Budget and the dip | T = 0.9–1.2 s; dip a fifth to a third of frame height, set so the highest changing point is under full cover at the swap. |
| Same file, "Two aligned states, revealed by the pointer" | Layout, the pair, and the phone choice | Subject's changing area 45–60% of the frame's shorter side; one fit rule and one anchor; drift under a pixel; on a phone, a switch when the claim rests on the second state, a pressed trail when it is a discovery. |
| Same file, "Hide the swap behind something that belongs to the scene" | Margins round the swap | Cover full two to four frames before the swap; clearing starts three to six frames after it. |
| Same file, "One value drives every colour" | When the ink moves | Value starts when the cover is half risen and ends by the middle of T; secondary text dips to 15–35%, the action never under 3:1 at the midpoint. |
| Same file, "The idle demonstration" | Wander for a reveal | A fifth to a third of the subject's width each way over the part that differs most; periods of 7 s and 11 s. |
| `motion/pointer-reactive.md`, "The pointer as a lens" | Radius, floor and presence | Lens shows a quarter to a third of the subject's shorter side; radius 90px or more; presence in over 0.15–0.25 s, out over 0.3–0.5 s; first state removed inside the lens. |
| Same file, "Marks that heal" | The hard-edged build for differing outlines | Stroke a fifth to a third of the subject's width, at least 96px on touch; stamps a quarter to half a radius apart; life 0.8–1.4 s with a hold of 20–35%, shrinking, not fading. |
| Same file, "Let interactive 3D sit under text" | A reveal under a headline | Centre half of the frame free of text; overlays click-through. |
| `motion/transitions-between-states.md` §3 Hide the cut behind something | When a cover is needed at all | Blend only when the halfway picture exists; otherwise cover, edge or line. |
| Same file, §9 A wipe with depth | The whole-state button for a reveal | Second state opens from the subject's centre in 0.4–0.6 s and stays until pressed again. |
| Same file, §10 One number drives the whole state | Contrast across the value | Prove ink on ground at 0, 0.5 and 1. |
| Same file, §11 Crossfade, when a crossfade is right | Length and ink timing for a place | 0.8–1.1 s by brightness difference; ink finishes between half and three-quarters of the fade. |
| `MOTION.md` recipe C | Row, speed and keys | Four or more items or one resting item; a crossing of 5–8 s; join softened over 2–6% of the item, 8px at least; open a tenth to a quarter across; an arrow key moves a twentieth of a crossing. |
| `motion/scroll-scrubbed.md` §1 Scroll sets a target; the loop eases toward it, and §9 One constant object, changing state | A two-state scrub in time | 1.25–2 viewport heights; time constant in the upper half of §1's range, 0.15–0.2 s; first quarter of the distance no more than a tenth of the change. |
| `motion/pointer-reactive.md`, "The pointer as a lens" (lantern variant, and a second layer that is video) | A pair that shares every outline | First state dimmed by layer until the lens reads as light and the structure can still be told from the rest; core no wider than the hand floor, then an even fall; parked on the subject at first paint; a light on an unlit scene never closes; lens shut until the clip presents a frame. |
| Same file, "Marks that heal" | Sizes for a material edge, and the stroke's manners | Shadow inside from 40–50% to full within 6–8% of the shorter side; core 0.5–2.5%; lip 10–15% darker over 4–6%; marks merged into one outline; life 2.5–4 s; a press 1.4–2.2 times the radius; head opens and closes with presence; two to four dozen live marks. |
| Same file, "Depth that parts as you move" | Parting under a reveal | Each layer shifts alike in each state, driven by the lens; or the subject stays still and only its surroundings part. |
| `sections/05-hero-composition-and-scaling.md`, "A light that reveals the scene" | Words, rest and phone for a carried light | Name, promise and action readable unlit and under the light; contrast proved over each; with no script the page is the lit picture. |
| `sections/03-hero-media-and-legibility.md`, "The still comes first" | A clip seen only through a lens | Still exported from the encoded clip; movement kept inside the subject's outline; on touch and under reduced motion a labelled control plays it whole. |
