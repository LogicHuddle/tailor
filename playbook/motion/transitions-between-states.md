# Transitions between states

A transition explains what just changed: this variant replaced that one, this detail came out of that item, this scene became that scene. It is the answer to "what happened?" when the visitor presses something, and done badly it is the moment a page looks cheap: a flash of black, two products ghosted on top of each other, a detail view that appears from nowhere.

- **None:** states swap instantly, but the layout never jumps and nothing blinks. Text and focus still move to the right place.
- **Subtle:** short, plain versions: an out-then-in slide, a quick grow from the clicked item, a colour fade.
- **Animated:** scene-scale transitions that carry meaning: a cut hidden behind fog or a turning object, a panel that becomes a sheet, a whole room re-tinting, a camera push through an object into the next view.

`MOTION.md` gives the curves and durations (scene 600–1200ms, in-out `cubic-bezier(.65,0,.35,1)` for swaps). This file is about how to make one state become another without the seams showing.

Related files: Study: `studies/s01-variant-stage-retint.md` (a variant switch as one budget). Study: `studies/s04-detail-opens-from-item.md` (an open and its way back in depth). Study: `studies/s06-buying-moment.md` (a bag drawer and a goal fill as continuous values). Study: `studies/s17-two-states-one-promise.md` (two states of one subject: when to cover, blend or reveal). Study: `studies/s20-place-as-the-menu.md` (returning to a place with the same choice active). Study: `studies/s21-specimen-label.md` (swapping one record for the next). Study: `studies/s23-chapter-rail-one-stage.md` (chapter copy exchanged by length, and a rail that retargets mid-fade). Study: `studies/s03-scroll-camera-move.md` (a push into an opening as the arrival of a camera move).

## When to use / when not

**Use a designed transition when:**
- the visitor chose something (a variant, a scene, a detail) and should see that their choice caused the change;
- two states share an object, and keeping it on screen keeps the visitor oriented;
- the change itself says something about the client (a before and after, a day and night, a closed and open).

**Don't, or keep it to the plain version, when:**
- the action happens many times a visit (tabs in a dense tool, filters someone toggles rapidly): those get 150ms or less, or nothing (`MOTION.md`, "Should it animate at all?");
- the visitor is comparing quickly: 1.2–1.6s per variant change is lovely once and slow the tenth time. Offer a faster path (a thumbnail strip, a list) beside it;
- the content behind the transition matters more than the trip (navigation, a legal page).

## Techniques

### 1. Out, then in

**Move:** when one product or image replaces another, the old one leaves completely before the new one arrives. Never two half-faded objects on top of each other.

**Why it works:** a crossfade between two different objects makes a muddy third object for a moment. A strict out-then-in reads as one thing being replaced, and the direction tells the visitor which way they moved.

**How to build it:**
- Exit short and accelerating (about 250–400ms, an ease-in or a power curve); entry long and decelerating (about 700–900ms, strong ease-out). The asymmetry keeps attention on the arrival, and the long settle reads as weight.
- The entry starts as the exit ends, or overlaps by a hair; never earlier. If a second object would otherwise collide with the leaving one, hold it off stage for the first part of its own timeline.
- Direction follows the control: "next" exits left and enters from the right; "previous" mirrors it. Clicking a tab picks direction from its position relative to the current one.
- A small tilt change on exit (a few degrees) gives life. Never spin the product during a swap unless the spin is the idea (see technique 4).
- The ground shadow dips while the stage is empty and returns with the new object.
- Mid-switch input: keep the latest request, one deep (technique 12).

**Starting values (s01):** the product exits about a third of its own width with a 5–8° tilt; incoming letters stagger about twice as far apart as outgoing ones.

**Phone:** the same, with swipe direction setting the direction. Shorten the entry slightly (600–700ms).

**On a product stage:** the full spec (frame, variants, intro, switch, commerce) is in `sections/09-product-showcase-and-commerce.md`, "The stage", "Build it to spec".

**Motion level:** subtle and animated. None: instant swap.

**When not to use it:** very rapid browsing, where even 1s per change feels slow; then use a short slide (300ms) or an instant swap.

### 2. Change the details while nobody is looking

**Move:** in a multi-part change, text and colour change while their container is invisible, then the container returns already updated.

**Why it works:** the eye can follow one moving thing. If the panel, its text, its colour and the product all move at once, the change reads as noise.

**How to build it:**
- A strict order: the info panel fades out (a quarter to a third of a second; linear is fine for opacity) → while it is hidden, its colour and text change → the product row slides one slot (roughly 0.8–1.2s, in-out) → the panel fades back in, in its new colour.
- A single variable word in a headline swaps through a mask: out upward quickly, in from below in about twice the time (roughly 0.2–0.3s out, 0.4–0.6s in).
- For a caption over an image: the caption fades out and drops a few pixels, the text swaps at the invisible moment, it fades back; the images under it crossfade a little longer.
- Swap text only when it is nearly invisible. A hover label that changes text while visible flickers.

**Starting values (s21):** swapping a record, the old lines leave together in the clearing time of 0.2–0.35 s (the s04 value in §13), travelling a quarter to half a row pitch; the new lines take longer than the exit and travel about twice as far, half to one row pitch, because arrival is what should be read and the exit only makes room. They arrive top to bottom 30–60 ms apart, with the gaps tapering as the entry goes on (`MOTION.md` choreography rule 2), the tight end for eight or more lines: a study value beside choreography rule 8 for long entries, because the stagger is shared out of a budget of about a second, so the whole entry still lands together while the eye is walked down it in reading order. Text, scale number and marker target change while the entry is out; the marker then glides to its new place under the arrival.

**Starting values (s23):** for chapter copy, heading and paragraph exit in 0.35–0.55 s, longer than the panel fade and word swap in §2 because the heading travels behind its mask: the short end for one heading line and a short sentence, or under a dwell clock; the long end for a two-line display heading, which has further to travel behind its mask. The paragraph fades and sinks by a third to two-thirds of its line height, a little faster than the heading, so the heading is the last to go and the first back. A one- or two-line caption is short enough to cross in view: stack old and new in a fixed-height box and cross them in 0.15–0.25 s. Under a dwell clock, the whole exchange stays under a quarter of the dwell.

**Phone:** identical.

**Motion level:** subtle and animated.

**When not to use it:** when the visitor needs to read both old and new values side by side (prices across plans): then show both.

### 3. Hide the cut behind something

**Move:** when two states can't share pixels (a day scene and a night scene, a 3D globe and a flat photo, a film and a live object), put something in front of the change at the moment it happens: fog, a whiteout, a liquid wipe, a dissolve, or the object's own turned-away back.

**Why it works:** the occluder is believable in the scene, so the visitor sees a transformation instead of a cut. A dip-and-return rhythm also feels like time passing.

**How to build it:**
- **Sink and rise:** the subject sinks a short way into a rising occluder (fog, water, dust) quickly (roughly 0.2–0.35s); swap the image on the first frame where it is fully covered; it rises back in the new state more slowly (roughly 0.7–1s) with a strong ease-out. The visitor sees the same subject, the same outcome, under a new condition. The occluder surges with the sink and recedes with the rise.
- **Whiteout:** as a camera dives toward a subject, a bright haze fills the screen; the new layer rises behind it in parts (ground first, foreground later, title between them), and the haze clears.
- **Dissolve from the object:** cover the old state with cells (squares, bubbles, pixels) that fill in order of distance from the shared object plus a little seeded randomness, so the change spreads outward from what the visitor is watching. Draw cells a pixel oversize to avoid seams; seed the randomness so it is identical every time.
- **On-theme wipe:** a wipe edge shaped by the client's world (a wave for a swimming school, a torn edge for a stationer, a shutter for a photographer). Let interface colours change as the edge passes each element, not all at once.
- **Turned-away swap:** an object that spins during the change gets its new label or face at the moment its back faces the viewer.
- Drive everything from one clock started at the click (technique 10), not separate CSS transitions.
- **Starting values (s17):** blend two states only when the halfway picture is something that exists. Halfway between two light levels on one scene is a light level that occurs, so a place may crossfade (technique 11); halfway between two shapes is a shape that never existed, and the eye reads it as a fault. Those get a cover over the cut, an edge that is one state or the other, or a line.

**Phone:** the same, with a cheaper occluder: a gradient band or a solid wash instead of a noise shader.

**Motion level:** animated. Subtle: a plain crossfade of about 300ms. None: instant swap.

**When not to use it:** without assets of the same subject in both states; an occluder that doesn't belong to the subject (fog for an accountant) is a gimmick.

### 4. Hold the last frame

**Move:** when states are video clips, never crossfade two scene states and never change the source of a visible video. Keep the last good frame on screen until the next clip has a decoded first frame, then flip instantly.

**Why it works:** a hard cut between matched frames reads as one continuous shot. A crossfade exposes ghosting; a source swap shows a black frame.

**How to build it:**
- Author paired clips: one forward and one reverse per change, every clip starting and ending on the same reference frame. Offer only the combinations the clips support; a state machine goes base → forward → chosen → reverse → base, never chosen-to-chosen when no clip exists for it.
- Preload every clip as its own hidden video layer. Enable a control only when its clips are ready.
- Pause a clip a hair before its end (a frame or two, found by testing) so it holds a clean final frame.
- Flip visibility only after a frame callback shows the new clip's media time near zero, so a stale end frame isn't mistaken for the new start. A timeout never counts as success.
- A token per transition ignores late events from an older one. Lock input in the same tick as the click, so a double click can't queue a second clip.
- On failure, keep the last good frame and show a "Try again" button.
- For a clip that sits between two stills (an intro still and a detail still), make its first frame equal the first still and its last frame equal the second: both cuts vanish. Its playback rate can follow a curve (slow start, fast middle, slow landing) so a long clip plays as a short eased move.
- For a still that must come alive: show the poster at once and fade the video in only when it has frames. Never a black box.

**Starting values (s03):** where the clip pushes into an opening that was in the first picture, the opening frame covers the stage, and the arrival fits the whole frame-object between the nav and the foot of the screen, scaling down from cover only where cover cannot show it; the picture moves between the two fits on the move's own duration and curve, as one transform for every layer. Edges the smaller fit exposes are feathered into the ground by 7–15% of the frame each side, deepest where the ground's tone is furthest from the picture's, growing from nothing over the same glide; a cut-out subject in front is never feathered. A 4–6 s clip lands in 1.5–2 s; 2 s is past the 1.8 s for a stepped camera (`motion/pinned-scenes-and-scroll-stories.md` technique 9) because the move crosses the whole screen. If the clip is not ready, the arrival cross-fades in at the arrival fit over about half a second; the gesture never waits for a download. Remove the opening still once the clip has drawn twice wherever edges are feathered. The content then appears in the opening, fitted whole and never cropped, settling from 3–6% oversize over 0.4–0.7 s with one lift in brightness, under half strength, of 0.3–0.6 s.

**Phone:** a lighter encode per clip; a still for each state if the connection is slow (check `navigator.connection` where available, or time the first load).

**Motion level:** animated. Subtle and none: stills per state.

**When not to use it:** without the budget to produce paired, frame-matched clips.

### 5. Where you point is not what is shown

**Move:** separate the state the visitor is asking for from the state on screen. Fast pointer movement only updates the request; the screen moves through complete, authored states toward it.

**Why it works:** hovering over three hotspots in half a second would otherwise start, abandon and restart three clips: jump cuts, black frames, impossible poses. A pose machine always shows something physically plausible.

**How to build it:** keep a "wanted" value and a "settled" value. Every clip, once started, plays to its end: the way in completes before the way out begins, and the way out completes before a different way in. The forward and return clips are separate takes with their own timing, so a jump to a midpoint of one in the hope of matching the other shows a pose that neither take contains. Only cut between them at the poses they share, their ends. Ignore input only while loading; otherwise accept it as a new target. A state machine (overview → entering → detail → returning → overview) with Escape and a Back control returns to the overview.

**Phone:** taps set the target directly; the same machine runs.

**Motion level:** subtle or animated.

**When not to use it:** for transitions short enough to retarget mid-way (CSS transitions do this for free); this is for clips and multi-stage scenes.

### 6. Grow it from where it was

**Move:** a detail view starts exactly over the item that was clicked, at its size, and grows into place. The original is hidden, so there is never a duplicate. Closing flies it back onto its slot, then the original reappears.

**Why it works:** spatial continuity: the visitor always knows where the detail came from and where it goes back to. A transform-only lift, with no fade, preserves identity.

**How to build it:**
- Measure the clicked item's rectangle. Place the large view with the inverse translate and scale, transitions off, force a reflow, then clear the transform so it animates home (0.6–0.8s, in-out). Origin at the item's natural pivot (a hanging point, a base).
- Hide the source in the same frame the clone appears.
- Instead of a dark modal backdrop, wash the page itself out (low opacity, a couple of pixels of blur, over about 0.7s), so the brand's atmosphere stays.
- Info and controls fade in after a short delay, once the lift is under way.
- Inside the detail, next and previous slide with direction and depth: the old image slides away, shrinks a little and blurs; the new one arrives from the other side. Keep the context behind in sync (the background rail shifts to the new item).
- Cancel running animations before starting new ones; a token stops a late close from clearing a newer open. A tab that crossfades front and back images waits until the new image has loaded.
- Escape closes; focus returns to the item. Pair with a real URL so Back works.
- When the item sits inside a 3D-turned plane, put the flying card outside the plane so the turned surface can never cover it.

**Starting values (s04):** one budget, press to action button usable, of 0.9–1.3 s; past about two seconds a returning visitor is waiting for a button they already know. The close control shows about a third of the way into the flight, placed from the landing pose so it can appear before the item arrives: late enough not to flash over an unchanged scene, early enough that the exit comes before the content.

**Phone:** the detail grows into a full-screen sheet with a visible close at the top.

**Motion level:** subtle (a short grow) or animated (with washed-out page and staged text). Reduced motion: the detail appears in place.

**When not to use it:** detail views with long text, which want their own page; heavy blur on low-end devices (drop the blur, keep the opacity).

### 7. The container becomes the next thing

**Move:** the element the visitor pressed morphs into what it opens: a panel grows into a side sheet, a button becomes an email field with the cursor in it, a dropdown frame reshapes to fit whichever menu is active, a control bar collapses into one pill holding the chosen word.

**Why it works:** the visitor's object of attention never disappears, so the new state feels like opening something, not going somewhere.

**How to build it:**
- Animate the container's rectangle (or clip-path) from its measured start to its end over 0.5–0.7s. A slight overshoot on the leading edge, then a settle, gives a spring feel without physics. Content appears after the shape is mostly there, in a short stagger.
- Close is simpler: content out first and fast (about 250ms), shape back without overshoot.
- A label that changes width: measure old and new width with a hidden copy, animate width and colour, and fade the new text in slightly after.
- A collapsing control bar: other options blur and fade (a few hundred milliseconds); the chosen word travels by a measured translate into the pill, which then offers a way back ("Reset", "Change"). The reverse expands everything at once, in step with whatever the reset triggers.
- Focus moves into the new container and returns to its trigger on close.

**Phone:** side sheets become top or bottom sheets; the morph still starts from the pressed element.

**Motion level:** subtle and animated.

**When not to use it:** when the destination needs many steps; a morph can't carry a real form wizard.

**Starting values (s04):** when the container is a full-screen flat field folding into a page's image box, the fold takes 0.9–1.2 s, a study value above the range above (which stays the default), because every pixel on screen changes and a full-screen change that starts fast reads as a flash; it stops at 1.2 s (`MOTION.md` principle 9) since the page's text is still to come. One edge is held, usually the top, so the field reads as a blind drawn back rather than a picture going away, and the box takes 30–40% of the width and 55–65% of the height on a wide screen. The fold runs backwards only while most of the box is in view (scrolled less than half its height); deeper in the page the scene comes back as any page change on the site does.

### 8. Scenes on a wheel

**Move:** mount each state's scene on a giant invisible wheel whose centre sits far below the screen. Changing state turns the wheel one step: the old scene swings away in a huge arc, the new one swings in, overshoots and settles.

**Why it works:** a flat swap becomes a physical sweep, like turning pages of a picture book. If the page's scroll story uses the same wheel, the whole site has one physics.

**How to build it:** a circle several viewport widths across, centred horizontally, with only its top slice visible; slots at even angles (repeat states to fill the circle). Wind up past the target with a short ease-in, then settle with a loose elastic. Change the background colour a beat after the swing starts, so it lands mid-swing.

**Phone:** a smaller wheel and a gentler elastic; swipe turns it.

**Motion level:** animated.

**When not to use it:** serious or information-first clients; the bounce reads as toy-like.

### 9. A wipe with depth

**Move:** the new state uncovers the old like a turning page or a sweeping light: the old slide is clipped from one edge while its contents drift the same way, and the new slide's layers arrive at different speeds.

**Why it works:** the clip reads as a physical edge; per-layer travel (deeper layers move less) makes the arrival feel composed rather than swapped.

**How to build it:**
- Coverage follows a shaped curve: a slow start, a rush through the middle, a long settle (about 0.9–1s total).
- Give each layer its own travel factor: the background word moves moderately, the product least, foreground props most.
- Variants: a circle that grows from the object's centre (about half a second) so the change has an origin; a top-to-bottom scan wipe with a thin glowing line at the edge for technical subjects.
- Wrap-around still plays forward. Ignore or queue clicks mid-wipe (technique 12).

**Starting values (s01):** the product travels least and the foreground most; write each layer's share of the frame into the spec.

**Starting values (s17):** a button that shows a revealed second state whole opens it as the circle variant above, from the subject's centre in 0.4–0.6 s and leaves it until pressed again; it is the keyboard route and the route for anyone who would rather not hunt.

**Phone:** fewer layers (drop the corner props); same curve.

**Motion level:** animated. Subtle: a plain clip wipe. None: instant.

**When not to use it:** slides heavy with text; the wipe is a showpiece.

### 10. One number drives the whole state

**Move:** describe the whole screen as a function of one value (0 → 1 for a toggle, 0 → 1 → 2 for a three-state hero, a fractional position for a carousel). Transitions animate that number; everything else is computed from it each frame.

**Why it works:** every element stays in sync, reversing is exact, and interrupting is free: the number simply heads somewhere else.

**How to build it:**
- Animate the number linearly in time and put all easing inside the render function, so each element maps its own sub-range through its own curve (the headline from 10–40%, the button from 70–100%).
- Colours: mix them from the number with `color-mix()`, never swap themes. A second, later number for one phrase gives a two-step change.
- Durations can differ per segment (long where the story happens, short for plain changes); crossing two segments adds their durations.
- Write each value from where it is on screen when a new target arrives; never snap to a stored start.
- A single frame loop writes every value in the scene, and the scene's elements carry no CSS transitions of their own, which would ease the same values a second time (`MOTION.md` principle 2).

**Starting values (s01):** for a glide, the first half of the time covers under a fifth of the distance, and the last third only settles.

**Starting values (s17):** prove ink on ground at 0, at 1 and at 0.5; the midpoint is where a mixed ink over a mixed ground is weakest.

**Starting values (s04):** where the scene already runs on followers or springs, an open is a new target for the same followers, carrying this frame's position, turn and speed, never a reset to a home pose; damp them critically and tune stiffness so the item is within a pixel or two of the landing in the flight's budget, since an item that passes its landing and comes back reads as loose. Pointer drift, bob and lean scale by the progress still to run, so they reach zero at a hand-over to a static page.

**Starting values (s16):** where the number is a take between two scenes of one view, a slow-in, slow-out master is allowed when every part should share one departure and one arrival, and the slices then use ease-out only, because two in-out curves stacked leave dead time at each end. Each slice starts before the one ahead is four fifths done; a moment where nothing moves splits the take in two. Input follows the picture: the old scene's controls stop taking presses as the take starts, and the new scene's take them as soon as its action is visible. A new request mid-take runs from the current value, forwards or back, and never restarts or snaps.

**Phone:** identical; this is what makes the phone version cheap to keep correct.

**Motion level:** any. Under reduced motion, the number jumps to its target.

**When not to use it:** never; it is how multi-part transitions should be built.

### 11. Crossfade, when a crossfade is right

**Move:** when states are moods of the same place (scenes a visitor picks, background loops, times of day), a crossfade is the honest transition.

**Why it works:** the visitor is choosing an atmosphere, not replacing an object, so blending is what they expect.

**How to build it:**
- Stack every scene, preloaded; only the active one at full opacity. A crossfade of about a second, in-out. A cooldown as long as the fade ignores clicks mid-transition, so layers never double-fade. Pause hidden videos.
- Retune text contrast per scene instead of using a global scrim: when a light scene is chosen, the copy turns dark, with a colour transition shorter than the crossfade so the text is ready as the scene lands.
- Tie one small accent to the chosen scene (a full stop, an availability dot) to show deliberate art direction.
- Bridge two states that differ a lot with a slight blur during the change (`MOTION.md`).
- For a seamless loop from a clip that doesn't loop: two copies; shortly before the end, start the hidden one from zero underneath and fade the top one out over less than a second, then swap. A still of the first frame shows until playback starts.

**Starting values (s17):** for two conditions of one place, 0.8–1.1 s in-out: the short end when the pictures are close in brightness, the long end when they are far apart, because a fast change of overall brightness reads as a flash. The ink finishes between half and three-quarters of the way through: before half the old picture still dominates, after three-quarters the new one has sat under old ink.

**Starting values (s23):** for chapters of one subject, preload whole only a light set (about three short loops), so every change is instant; otherwise load the first and the rest on first choice, since most visitors open one or two. Keep a still of the reference frame under the stack, or keep the old layer opaque until the new one is fully up, so the middle of the blend never shows the page ground.

**Phone:** load inactive scenes only when chosen; a still per scene on slow connections.

**Motion level:** subtle and animated.

**When not to use it:** between two different products or objects (technique 1); between scene states of a demo (technique 4).

### 12. What happens to input during a transition

**Move:** decide, per transition, whether new input retargets, queues or is ignored, and write it in the brief.

**Why it works:** dropped input feels frozen; stacked input skips three scenes; a transition that restarts from zero looks broken.

**How to build it:**

| Transition | Input mid-way |
|---|---|
| Continuous (a carousel position, a drawer, a menu) | **Retarget** from the on-screen value. Never jump. Blend any difference out over about 0.25s |
| Authored scene step (a stepped story, a fog swap) | **Queue one**, the latest, and play it as soon as possible. Expire the queue after a second or two |
| Paired video clips | **Lock** in the same tick as the click; unlock on the held frame |
| A one-gesture-one-scene stepped page | Queue one; never chain more; never let trackpad momentum count as a new gesture |

A new click can also finish a running reveal instantly instead of stacking it. Whatever the rule, the visible controls never stay locked after an error.

**Starting values (s01):** for a variant switch, queue one at any length; ignoring input is tolerable only when the switch is under a second.

**Starting values (s06):** a bag drawer and the page inset it pushes run from one progress value, so there is never a gap or an overlap at the seam; a change mid-move, of the drawer or of a goal fill, retargets from what is on screen. Several adds in one press move a goal fill once, to the final value, after the last landing.

**Starting values (s04):** for an open, each open takes a number that every delayed step checks, so a slow step from an earlier open cannot refill a slot whose item is out. Browsing input is ignored during the flight; the close paths never are. Next and previous inside the detail remember the latest press only and run it when the step ends.

**Starting values (s23):** a chapter rail does not take the crossfade's cooldown (§11): its marker has already answered in the frame of the press, so a stage that then settled on another chapter would be a broken control. Each layer's opacity heads for its target from where it is (the newest to full, every other to nothing), so a third layer joining a blend can't pop and the latest choice wins. Where the fades can't retarget, keep the cooldown, hold the latest press and run it when the fade ends. Copy caught mid-exit keeps leaving and returns with the latest words; caught mid-return, it reverses from where it is.

**Phone:** the same rules; a swipe is one gesture.

**Motion level:** all.

**When not to use it:** never; leaving it undecided is the bug.

### 13. The way back is the way out

**Move:** a transition that takes the visitor somewhere returns them by the same path in reverse: pieces that flew out fly back, a camera that pushed in pulls out, a detail that grew shrinks onto its slot.

**Why it works:** a reversible trip feels like taking something apart and putting it back, not like navigation. The visitor trusts they can always get back.

**How to build it:** reuse the same paths with an ease-out (often with a slight overshoot) on the return; keep the return a little shorter. A blurred zoom-out works well as a return: the detail blurs out while the earlier view zooms from slightly enlarged and soft to sharp. "Back" sits where the eye expects it and Escape does the same.

**Starting values (s04):** for a detail, the content clears first, every line together in about 0.2–0.35 s, quick enough to read as clearing. Item and scene then come back together at 0.75–1× of the open (the full length when the open carried a panel morph or a scene-wide change, since unwinding those faster looks like a collapse). Re-measure the slot at close, and return focus to the item.

**Starting values (s20):** returning from a place opened from a map, globe or scene, the reverse lands on the same active choice, with its preview and invitation as they were, and focus returns to that choice's row. While open, the place is inert to pointer, keyboard and assistive tech except the Back control.

**Starting values (s03):** the way back from a push into an opening plays the same move in reverse in about half the approach.

**Phone:** a visible Back at the top; the browser's Back works too.

**Motion level:** subtle and animated.

**When not to use it:** primary navigation between unrelated pages.

## Reduced motion

- **Swaps become instant** but stay correct: the right variant, the right colours, focus in the right place. Keep opacity fades under about 150ms where the fade explains a change (`MOTION.md`, interaction layer).
- **Grow-from-item becomes appear-in-place.** The page behind still dims, so the state is clear.
- **Hidden cuts become plain cuts.** No fog surge, no whiteout, no dissolve; the new state simply appears.
- **Video transitions jump to their end still.** A requested clip may play once if the visitor asked for it; nothing autoplays.
- **Colour themes still change**; they explain the variant. Make them quick.
- **Every function still works.** A buy button that does nothing under reduced motion is a failure, not a fallback.

## Phone and performance

- Pre-decode everything a transition needs before it is offered: images via `decode()`, clips with a first frame ready, textures uploaded one per frame, shaders compiled up front. The first transition is the one people judge.
- Animate transform, opacity and clip-path. Blur sparingly (under 10px on phones) and drop it first on weak devices.
- Hide full-screen layers that are idle (`visibility: hidden`), and remove leftover composited layers after a transition. Empty full-screen layers are a common cause of dropped frames on integrated graphics.
- Keep one transition in flight per region; cancel before starting.
- Wide footage on portrait phones: anchor it to the bottom and feather its top into a blurred, enlarged copy of its own poster frame, so scene changes never reveal bars or a lost sky.
- On phones, side sheets become bottom sheets; nothing a transition reveals may sit under the home indicator (`env(safe-area-inset-bottom)`).
- Test interruption by hand: click twice fast, press Escape half-way, swipe back mid-wipe (`MOTION.md`, choreography 5).

## How it turns into slop

The stock version: every change is a 300ms opacity crossfade, including between two different products, so for a moment there are two ghosts; modals fade in from nowhere over a black backdrop; a video source swap blinks black; clicking twice restarts the animation from zero.

Checks:
- **Pause any transition at its midpoint.** Are two different objects visible half-faded? Fix with technique 1 or 3.
- **Is there a black or white flash** between clips or images on a throttled connection?
- **Click an item, then close it.** Does the detail come from the item and go back to it?
- **Click fast, five times.** Does it skip, stack, freeze or jump? It should retarget or queue one.
- **Does the transition say anything about this client,** or is it the same fade any site would use? An occluder or wipe from their world earns its time; a generic one doesn't.
- **Turn on reduced motion.** Does every state still arrive, with focus and text correct?
