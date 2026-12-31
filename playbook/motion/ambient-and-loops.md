# Ambient motion and loops

Ambient motion is the life a page has when nobody touches it: water moving in a photograph, a light breathing, a character blinking, a row of names drifting. It tells the visitor the page is alive and sets a mood, and it should never be the thing they read. Its rule: **atmosphere moves; content stays still.** Anything a visitor reads, clicks or compares holds its place.

It belongs mostly to the **subtle** motion level, where a slow loop of real footage or one breathing light may be the only motion on the page. On an **animated** website it runs underneath the scroll-linked moments and hands over to them when the visitor starts scrolling. At **none**, the loop's still frame stands in.

Every technique here obeys `MOTION.md` principle 11: anything that moves on its own for more than five seconds has a visible pause control.

Related files: Study: `studies/s20-place-as-the-menu.md` (warming previews on intent and on idle). Study: `studies/s25-picture-from-marks.md` (a picture drawn live from a field of marks). Study: `studies/s11-pointer-turns-footage.md` (blink, breath and waking for a face held as whole pictures). Study: `studies/s14-type-in-the-picture.md` (the name drifting behind a subject). Study: `studies/s19-wander-a-large-body.md` (rings that turn by the clock around a figure).

## When to use / when not

**Use it when:**
- the client has a real place, product or material whose stillness looks dead in a photograph (water, weather, steam, fabric, light);
- a single-screen piece (a hero, a footer, a sign-up step) needs to feel inhabited without adding content;
- a character or object must look alive between interactions;
- a long page needs its mood to change as it goes (day to night, quiet to busy);
- an abstract product has nothing to show: a loop of one symbolic object (not a fake screenshot) can carry the mood while the words explain.

**Don't use it when:**
- the motion would be the only thing on the page that says anything; it is not a substitute for a hero idea;
- it sits behind text that must be read closely (forms, prices, long answers);
- the subject is urgent or utilitarian (an emergency service, a tax tool);
- the footage would be stock: a stock loop is a common default and says nothing about the client;
- every other section already has its own loop. One or two ambient layers per screen at most.

## Techniques

### 1. The still that comes alive

**Move:** the page opens on a still photograph. A short loop shot from that same frame is stacked on top, kept transparent until the browser has a picture to show, then faded up. Only the ambient elements move (water, insects, grass, a small head turn, a glint); the scene's main objects stay perfectly still.

**Why it works:** the still is instant, so there is never an empty box or a flash; the loop takes over with no jump; and because anchors don't move, interface placed on the scene stays seated. The still is also the reduced-motion and slow-network version, for free.

**How to build it:**
- Image and video share the same box, the same cover fit, the same focal position and the same masks. If the clip was rendered wider than the still (padding added so it can be cropped), scale it up by that margin and shift it back by half of it so the middles register exactly.
- Fade the video in over 0.5–0.9s once it reports a decoded frame; until then it is transparent.
- Loops of 4–10s; muted, inline, no controls, remote playback off; encoded small and fast-starting (`sections/03-hero-media-and-legibility.md`, "The still comes first").
- The footage supplies all the movement inside the picture. Scripts and CSS animate the interface and never add moving things to the scene, because anything added would not share the footage's light or grain.

**Phone:** a smaller encode; on save-data or slow connections, skip the video and keep the still. iOS may refuse to paint a video that has never played: the still covers this.

**Motion level:** subtle and animated; none shows the still.

**When not to use it:** footage with fast or shaky motion; a scene where the loop would move the thing the text sits on.

### 2. Hiding the seam

**Move:** choose a way to hide the loop point to suit the footage.

**Why it works:** a jump at the loop point is the most visible flaw in background video; once seen, the visitor watches for it.

**How to build it:**

| Footage | Seam method |
|---|---|
| Rendered or edited for the loop | **Crossfade in the edit:** overlap the tail of the clip onto its opening (about a second is enough for slow scenery), so the file itself has no seam. The best option when you control the edit |
| Motion without a direction (mist, ripples, breathing light) | **Forward, then backward:** play it forward and reverse it. Never for motion with a direction (walking, traffic, falling rain, a camera move): it reads as rewinding (`MOTION.md` principle 13) |
| A clip you can't re-edit | **A dip to the ground colour:** fade it out over its last fraction of a second, hold the ground colour for a blink, restart, fade back in. It reads as breathing. On a bright page, dip to the page colour, never to black |
| Long ambient texture (rain, snow, crowd) | **Two copies crossfading:** start a second copy about a second before the first ends and dissolve between them; swap roles; a busy flag blocks double triggers |
| A path of moving items (tiles along a curve, a drifting list) | **Fade at the ends:** items fade in over the first tenth of the path and out over the last tenth, and later items stack above earlier ones so the order never flickers |

When the fade is driven by hand each frame, start each new fade from whatever opacity the last one reached, so a quick interruption never jumps.

**Phone:** the same; the dip method is the cheapest.

**Motion level:** subtle and animated.

**When not to use it:** a clip already built as a perfect loop needs no dip; adding one adds a flaw.

### 3. Idle that hands over to scroll

**Move:** an object in the first screen idles (a small bob and sway, as if hanging or floating), and the idle fades out within the first few percent of scroll as the scroll takes control of it.

**Why it works:** the idle says "this is alive, something will happen" without demanding attention; fading it out stops it fighting the scroll-linked motion that follows.

**How to build it:** bob a few pixels and sway a degree or two on two sine waves at unrelated speeds. Multiply both by a factor that falls from 1 to 0 over the first tenth or so of the scene's progress, so the idle is gone before the scroll motion is noticeable. Linked parts share the bob but can amplify the sway (a tag on a string sways more than the object). Pivot on the real hanging point (set the transform origin to it).

**Phone:** the same; the idle may be smaller.

**Motion level:** animated (it introduces a scroll scene). Reduced motion: no idle; the object rests in place.

**When not to use it:** an idle that runs forever with no scroll scene after it; then it is decoration.

### 4. Layered life for characters

**Move:** a character or mascot reads as alive through several tiny motions at once: a slow bob and sway, blinks at random intervals, a head that turns gently toward the pointer, hands or parts out of phase with the body.

**Why it works:** several small, out-of-phase motions read as breathing; random blinks break the loop; looking at the visitor is the strongest attention cue there is.

**How to build it:**
- Body bob and sway on sines a few hundredths of the body's size; head pitch and roll on different speeds; each side's limbs a phase apart.
- Eyes do most of the work: build them as separate parts drawn above everything else (so a visor or glass never hides them when the head turns), with pupils that shift a little inside the eye toward the pointer, clamped.
- Blink every few seconds at random intervals: the eye squashes almost shut and back in a fraction of a second.
- After a few seconds without a pointer, the character looks around slowly on two sine waves; the look smoothing is frame-rate independent.
- Optional states with meaning: dozes after a long idle and wakes with a shake when the visitor returns.

**Starting values (s11):** for a face or character held as whole pictures, a blink runs half-closed, closed, half-closed at 50–80 ms each, 0.15–0.25 s in all, at a random gap averaging 3–4 s and never under 2 s, and only while the subject is simply looking. Breath is a sine rise of 0.2–0.5% of the subject's height over 4–6 s, far under a drawn mascot's bob, because a photographed face that bobs by percents reads as a nodding head. A subject that starts asleep or turned away wakes through one in-between picture in 0.08–0.15 s on any input (pointer, touch, key, scroll or focus), or by itself at the idle start time, once; the first blink comes 1.5–2 s later. The still is awake, and the asleep state is set before first paint. A face with breath or blink always shows the pause control.

**Phone:** no pointer, so the slow look-around runs; tapping the character can make it look at the tap.

**Motion level:** animated; subtle keeps blinks and a slow bob only.

**When not to use it:** serious or high-trust subjects, where a mascot trivialises. Large amplitudes look nervous: keep each motion tiny.

### 5. Idle drift after the visitor lets go

**Move:** an object the visitor can drag (a globe, a sphere of work, a product on a turntable) drifts slowly on its own; dragging throws it with momentum; after release, the drift eases back in.

**Why it works:** the scene never looks frozen, touching it is rewarded with a physical throw, and the drift returning says "you can do that again".

**How to build it:** velocity damped by a constant factor just under 1 per frame (or its frame-rate independent form); idle drift blends back in shortly after release, over about a second. A drag cancels any programmed spin. Two variants: drift that always returns, or an auto-spin that stops for good after the first interaction, so the visitor owns it from then on. Offer buttons (a quarter turn each way) for visitors who won't drag.

**Phone:** pointer events with `touch-action: pan-y` on the object, so vertical scrolling still works (`TOUCH.md` §2).

**Motion level:** subtle (drift only) or animated (drift and drag). Reduced motion: no drift; dragging still works.

**When not to use it:** an object that hides content behind it; stillness serves calmer pages better (a draggable object that moves only when touched is a valid choice).

### 6. A constant drift that input pushes

**Move:** the scene moves slowly and constantly on its own (a zoom inward, a flow along a path, a shelf sliding), and every scroll, swipe or key press adds a push of speed that decays back to the drift.

**Why it works:** there is no end to reach, so exploration never feels finished; input feels like nudging something already moving.

**How to build it:** a base speed; a pending push added by input (wheel delta normalised by its mode and clamped per event; swipes weighted a little higher; keys give fixed steps, Shift reverses); each frame applies push × (1 − e^(−dt/τ)) with τ around 0.1s, so a push eases out over about half a second. Cap dt so a stalled tab never jumps.

**Phone:** swipes push; the page itself does not scroll, so this belongs only to single-screen pieces with no content below.

**Motion level:** animated. Reduced motion: still; inputs step through items.

**When not to use it:** any normal page with content below. Capturing the wheel on a scrolling page is hostile.

### 7. Breathing light

**Move:** two or three soft light layers over a photograph or a colour field breathe on alternate loops at different periods: a warm bloom swelling in one corner while a cooler glow ebbs in another.

**Why it works:** light that changes slowly reads as a real place at a real hour; periods that don't divide into each other mean the pattern never visibly repeats.

**How to build it:**
- Pure CSS gradients on their own layers; animate opacity and scale (or registered custom properties for gradient positions, so they interpolate).
- Periods that don't share factors: around ten seconds each for a page ground, a few seconds each for a livelier card. Faster periods for a call-to-action card, slower for a page ground.
- A lit card can draw from several radial blobs whose positions and radii animate independently; it needs no video and no script.

**Phone:** one layer, or the still.

**Motion level:** subtle. Reduced motion: the layers at rest at a pleasing mid-point.

**When not to use it:** serious or regulated subjects, where fast saturated colour reads as cheap; glows with no light source in the client's world (a common default).

### 8. Fields of small things

**Move:** many small elements, each alive on its own: a halftone field of dots breathing like a level meter, faint grid squares fading in and out at random, petals or embers falling.

**Why it works:** individual timing reads as living data or weather, not a loop; a density gradient (sparse at the top, dense at the bottom) can give a section a sense of rising or arriving.

**How to build it:**
- Draw on one canvas, not hundreds of elements. Give each cell stable random values (from a hash of its position) for speed, phase and whether it survives; a slow spatial wave makes neighbours drift in and out of sync.
- Dot size grows with density toward the bottom; a ragged edge at the top comes from comparing a threshold with each cell's random value.
- Falling items use negative start delays so they are already mid-fall on arrival, and different durations (roughly 9–18s) so they never fall in step.
- A pointer can swell the dots near it, with the pointer position eased so the response is fluid.
- **Starting values (s25):** for a ground, a pitch two to three times a picture's, with a floor of 12–16px, since a ground has no detail to resolve; the largest dot 75–90% of the pitch (above it neighbours merge, below it the darkest tone is too pale to hold an outline); each mark's period one to a few seconds, no two neighbours alike, and no mark ever shrinks to nothing, so the field keeps its density while it moves.
- **Starting values (s25), a picture carried by the field:** pitch about half a percent of the frame width (0.4–0.8%), floor 5–6px, finer when shading inside the subject must read; rows at the column pitch (offset by half, no grain) or about double it (a horizontal grain and half the count), never in between. Darkness under 10–20% draws nothing and full size is reached by 50–65%, so the backdrop stays empty and a pale subject still reaches full weight. Four to six sizes, the smallest at 0.35–0.4 of the largest so light areas read as a fine sprinkle; skip marks under about 0.6px radius. Marks keep their places and the picture passes through them, so nothing travels across the screen; marks stay fully opaque, since tone comes from size.

**Phone:** fewer, larger elements; or the still frame. Every other decorative item hidden.

**Motion level:** subtle or animated. Reduced motion: the still field.

**When not to use it:** behind dense text; on low-power audiences; when it runs every frame off screen (pause it, see technique 15).

### 9. Drifting type and marquees

**Move:** rows of type or tiles drift sideways continuously: two rows in opposite directions behind a card, a huge headline drifting behind a figure, a list of tools passing.

**Why it works:** opposite directions read as a mechanism rather than a ticker; type drifting behind a subject gives depth (the subject sandwiched between text layers).

**How to build it:**
- Duplicate the content; translate from 0 to −50% linearly; restart.
- Different durations per row, a few seconds apart, so they never lock step.
- Fade the edges with a mask a tenth or so in from each side, so the loop seam is never seen.
- Scroll can add to the drift (the rows move further while scrolling, then return to the slow drift).
- Pause on hover and on focus inside the row, plus a visible pause control (`MOTION.md` 11).
- **Starting values (s14):** a word drifting behind a subject may be crossed at its full cap height, since every letter is seen whole before and after the crossing; the limit moves from depth to width and pace. Run it in one band where the subject is narrowest for its height, never across a face, at a cap height of a sixth to a quarter of the stage height. Keep at least four letters in view at once on the wider open side, or the eye gets shapes, not a word. Pace a quarter to half a cap height a second (slow end for an unfamiliar name): faster pulls the eye off the subject, slower reads as a misplaced still word; a period of about eight to sixteen letters lands the cycle inside 20–40 s. One period is the phrase plus a gap of about one letter width; constant speed, against the reading direction; ends run off the stage unmasked (a study value; here the stage's own edge is the seam, so the default edge mask does not apply). Reduced motion: the word held still, crossing unchanged. Only one layer of type moves, since two drifting layers leave no resting plane. A row in front never covers the face or the crossing line, and eases to a full stop on hover or focus in 0.2–0.4 s. The band stays under a third of the screen height, with ground and subject still. The name is stated once as still text and every repeat is hidden from assistive technology.

**Phone:** slower; the rows can become a static wrapped list when the content matters.

**Motion level:** subtle or animated. Reduced motion: static rows.

**When not to use it:** content that matters for a decision (it should be readable and still); a "trusted by" row of logos the client doesn't have.

### 10. Seamless lists in a window

**Move:** a long list (a career timeline, a menu, a changelog) drifts upward slowly inside a small fixed card, fading at its top and bottom edges.

**Why it works:** any length fits a small card, and the drift reads as "a lot of history".

**How to build it:** list doubled; a slow drift of a few pixels a second, slow enough to read a line as it passes; a mask fades top and bottom. Pause on hover, focus and with the pause control. Provide the full static list elsewhere (or on expansion) for visitors who need to read it.

**Phone:** a static, scrollable list instead.

**Motion level:** subtle.

**When not to use it:** when visitors must read every item carefully.

### 11. Autoplay that shows its clock

**Move:** when a set of equal items (product ranges, rooms, seasons) rotates on its own, the list of all items stays visible beside it, and the active item's entry carries a thin line that fills as its turn runs out.

**Why it works:** the visitor sees the whole set and how long until the next change, so autoplay never feels like hidden content or a trap.

**How to build it:** a numbered list doubles as table of contents and progress. Each item holds for about five seconds; the progress line fills linearly. Changing item moves along the shortest path round the loop. Autoplay pauses while the visitor drags, while a menu is open, on hover and focus, and with the pause control; any choice from the list takes over. Each item can own its ground colour, crossfading with the change.

**Phone:** the list becomes a row of short bars under the slide; swiping takes over.

**Motion level:** subtle or animated. Reduced motion: no autoplay; the list switches items instantly.

**When not to use it:** more than about six items; items that need reading (captions, prices).

### 12. Atmosphere that becomes the transition

**Move:** an ambient layer (clouds, mist, smoke, water) idles in the first screen and then, with scroll, rises and swells to cover the scene, carrying the visitor into the next section.

**Why it works:** the atmosphere was already there, so the transition feels motivated: rising into cloud reads as take-off; mist thickening reads as going somewhere else.

**How to build it:**
- An image of the atmosphere on black, composited with screen blending so the black drops out; masked edges so no rectangle ever shows.
- Idle: front and back copies drifting a few percent over different long periods (tens of seconds), the back copy mirrored and fainter.
- Scroll: the layer rises and scales up by a fixed amount per screen of scroll while a flipped copy fades in at the top; the scene behind moves at a different rate.

**Phone:** one copy, smaller travel.

**Motion level:** animated; subtle keeps only the idle. Reduced motion: still.

**When not to use it:** subjects with no atmosphere in their world; a metaphor that doesn't fit.

### 13. Mood that changes with the page

**Move:** a long page's light changes as it goes: a fixed backdrop of two or three layers (day, neutral, night) crossfaded by scroll position; or a section whose background runs from the hero's dark at its top edge to a bright dawn at its bottom.

**Why it works:** the arc of the page (arrive, work, close) is told through light. A neutral middle keeps dense content readable; returning to a scene at the end bookends the page. A night-to-dawn section is a metaphor for change.

**How to build it:** smoothstep crossfades between layers over about a screen each, keyed to section positions; the first layer can push in and drift up slightly as it fades. Pause any background video once its layer is fully faded. For the gradient version, four stops from near-black to the light, and the top stop equals the section above.

**Phone:** the same; fewer layers if video.

**Motion level:** subtle (the gradient) or animated (the crossfade). Reduced motion: crossfades still follow scroll (they change colour, not position) or snap per section.

**When not to use it:** pages visited by deep link, where the mood depends on order; brands without a story of change.

### 14. Sound offered, never played

**Move:** a small control in a corner invites the visitor to hear the place (rain, a room, a film's score); nothing plays until they choose.

**Why it works:** it respects autoplay rules and the visitor's surroundings while hinting at a richer experience.

**How to build it:** a small round button with a short label; it toggles a real audio element (or a generated sound) and shows its state with `aria-pressed`. The sound fades in over a second. A loader screen can offer it once ("tap anywhere for sound").

**Phone:** the same button, at least 44px.

**Motion level:** any.

**When not to use it:** if there is no real sound to offer; a decorative sound icon is a lie.

### 15. Only run what is seen

**Move:** decode and animate only what is on screen and facing the visitor.

**Why it works:** ambient motion is constant, so its cost is constant; most of it is invisible at any moment.

**How to build it:**
- Pause loops and canvases when their section is off screen (IntersectionObserver) and when the tab is hidden (`TOUCH.md` §7).
- On a sphere or ring of videos, pause the ones facing away, with a little hysteresis so they don't flicker at the edge; pause all others while one is enlarged.
- Load only the featured clip; others hold their source in a data attribute and warm on intent (pointer enter or focus), at most one at a time.
- Hide idle full-screen canvases entirely when their progress is zero; leftover composited layers slow integrated graphics badly.
- **Starting values (s20):** where one choice has three ends (a region, a spot and a list row), any of the three counts as intent; the pointer reaches an end a fraction of a second before the press, which is usually enough for the first frames. A study value beside "load only the featured clip", which stays the rule for page load: fetch what is left when the browser is idle, 2–5 s after first paint, after the intro has finished (so it never competes with the first screen) and before a visitor who reads the headline first begins to point. Restart a paused loop a tenth to a fifth of a screen height before it re-enters: the low end covers ordinary scrolling, the high end a flick, and in each case the first visible frame is already current.

**Phone:** essential: fewer layers, smaller files, a capped pixel ratio.

**Motion level:** all.

**When not to use it:** never skip it.

### 16. One clock

**Move:** every ambient motion on the page reads one shared clock in the single loop (`MOTION.md` principle 2).

**Why it works:** nothing drifts out of sync; one pause control stops everything; the page can be recorded or reviewed frame by frame.

**How to build it:** the loop advances one time value by the clamped frame delta; every breath, blink and drift is a function of it. Pausing stops the clock. Timers that run on their own (`setInterval`) are not used for motion.

**Phone:** the clock pauses when the tab is hidden.

**Motion level:** all.

**When not to use it:** never skip it.

### 17. Noticeable, not nervous

**Move:** tune every ambient motion between two failures: too slow and small reads as a frozen or broken page; too fast or large reads as nervous.

**Why it works:** ambient motion is only worth its cost if it is perceived, and only bearable if it isn't watched.

**How to build it:** something should visibly change within about two to four seconds. Layer speeds: one main motion, one slow drift, one occasional event (a blink, a glint). Cap it at three layers per screen. Amplitudes in the low single-digit pixels or degrees for anything near text; larger only for the scenery itself.

**Starting values (s25):** for a picture drawn from marks, a loop of 15–25 s with every component a whole number of cycles, so the last frame meets the first (shorter and the visitor learns it). Position moves by a few percent of the frame width, scale by well under a tenth, rotation by two or three degrees, each on its own phase so their extremes never coincide. These are study values for scenery, above the near-text limit, because the computed quiet zone keeps the picture off the words; the drift stays inside a picture box smaller than the viewport, clear of the vestibular limits in `MOTION.md` principle 11. The idle and the shimmer, not this 15–25 s drift, give the visible change within 2–4 s, and the event counts as a third layer toward the three-layer cap. The event changes one part mark by mark over one to two seconds (under a second is a flicker; past two the half-changed state lasts too long), holds 6–10 s, starts at least 3 s after the last one, and is back before the loop closes; the first comes no sooner than 2 s after the arrival ends, so it is not mistaken for loading.

**Starting values (s19):** for rings of pieces turning around a figure, one on-screen speed for every ring, a quarter to half a piece width a second (slower than the tile speeds, since faces are looked at longer than tiles), so the period grows with the radius. Neighbouring rings turn opposite ways, so the eye follows each as its own track instead of one wide rotating field; each keeps its direction for good. Nudge the periods until no two share a factor, so the arrangement never visibly repeats. The rings count as one of the three layers, keep their own box (never a full-bleed ground behind copy), and have a visible pause control of at least 44px from first paint, stopping also on hover, on focus inside and off screen.

**Phone:** the same thresholds; phones are viewed closer, so amplitudes can be smaller.

**Motion level:** subtle and animated.

**When not to use it:** never skip the check.

## Reduced motion

Ambient motion is the first thing to stop under `prefers-reduced-motion: reduce`, and its fallback is almost always already built:

- **Loops:** the still frame (the poster, which is the loop's own first or best frame). Don't load the video.
- **Breathing light and fields:** parked at a mid-point that looks finished.
- **Characters:** a resting pose looking at the content; blinks off. Pointer tracking may stay, gently, since the visitor drives it.
- **Drift and marquees:** static rows; lists fully shown.
- **Draggable objects:** no idle; dragging still works.
- **Mood changes:** colour may still follow scroll (it changes tone, not position), or snaps per section.
- **Atmosphere transitions:** a plain cut or a short fade between sections.

The pause control is separate: it works for everyone, with motion allowed or not.

## Phone and performance

- Loops: a smaller phone encode, `playsinline muted`, the still on save-data or slow connections.
- Canvases: device pixel ratio capped at 2 (1.5 for full-screen effects); fewer particles below about 750px wide.
- Pause off screen and when the tab is hidden; never animate what can't be seen.
- No `touch-action: none` on ambient layers; they must never block scrolling.
- Decorative layers are hidden from assistive tech; anything meaningful has a text equivalent.
- Check at 360, 390 and 430 wide and in landscape that loops still cover their boxes and seams stay hidden at every crop.

## How it turns into slop

The stock version: a stock drone loop behind a headline with a visible jump every eight seconds, an aurora glow pulsing in every card, a marquee of logos that never stops, floating blobs drifting behind everything, and no way to pause any of it.

Checks:
- **Is the footage the client's,** or of their real place or product?
- **Can you see the seam?** Watch three loops in a row.
- **Does anything the visitor reads move?** It shouldn't.
- **How many things move on one screen?** Three at most, with a pause control for anything over five seconds.
- **Is it perceptible?** If nobody notices it in four seconds, cut it or make it larger.
- **Does it stop off screen,** in a hidden tab, and under reduced motion, with a still that looks finished?
