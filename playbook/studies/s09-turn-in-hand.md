# s09: Turn it in your hand

## 1. The idea

The visitor turns the product themselves, at their own speed, and comes away sure they have seen all of it, as if they had picked it up in a shop.

## 2. How the parts fit

There are seven parts, and each does one job for that idea.

- **The source** is what gets turned: a filmed turn cached as frames, a real 3D model, or (when neither exists) a flat photo that only leans.
- **The angle** is one number. The picture, the side indicator, the notes and the shadow all read from it.
- **The hand** is the drag: locked to the finger while held, coasting when let go.
- **The idle** is what the object does when nobody is touching it. It shows that the object turns, then gets out of the way.
- **The named sides** are buttons for "front", "back" and sometimes the quarters. They are the way round for anyone who doesn't drag.
- **The notes** are feature pins that exist only on the side they describe, and only at rest.
- **The seat** is how the object sits in the page: a floor, a contact shadow, and a backdrop that melts into the page colour so there is no player rectangle.

What breaks when a part is missing: without one angle, the highlight says "front" while the back is showing, and the visitor stops trusting the controls. Without the coast, the object stops dead on release and feels like a slider with a picture on it. Without the idle, nothing says the picture turns, and most visitors never try. Without named sides, keyboard and switch users get one view. Without pose-bound notes, a pin points at a feature that has rotated out of sight. Without the seat, a clip looks like a video and a model looks like a render pasted on a colour.

The move comes in three families, and the assets decide which one a site is in:

- **Frames:** one filmed turn, decoded once and shown by angle. Photoreal, cheap to draw, fixed to one axis.
- **Model:** real geometry, lit and rendered live. Any angle, any light, but heavy to load and only as honest as the model.
- **Lean:** a flat cut-out on a drawn platform that leans a limited way and returns. It implies handling without claiming a back view.

## 3. Decisions

| Decision | Why it works |
|---|---|
| One angle drives everything that describes the object: picture, side highlight, readout, notes, shadow | Things that read from one number can't disagree. A side highlight worked out from the angle stays true through a drag, a coast and the idle spin, so the controls describe what is on screen and not what was last clicked. |
| While held, the object follows the finger exactly; smoothing is used only to estimate the speed at release | Any lag between hand and object reads as a machine in between. Exact tracking is what makes a drag feel like holding. The speed estimate needs smoothing because single pointer events are noisy, but that noise never reaches the picture. |
| Release keeps the momentum and lets it fade; a finger that had stopped throws nothing | A thing with mass keeps going, and the fade tells the eye how heavy it is. A finger that came to rest before lifting was looking, not throwing, so the object must stay on the side being looked at. |
| The idle shows that the object turns, yields the instant it is touched, and comes back gently after a wait | Seeing it move is a better hint than a label. An idle that keeps running under the hand is a fight; one that snaps back to full speed feels like the page taking the object away again. |
| How the object idles depends on whether its front carries information | In a steady spin each side faces the viewer for only a fraction of every turn. A front with a name, a face or a screen can't afford that, so it rests facing forward and proves once that it turns. An object with no privileged side can turn all the time. |
| Named sides go the short way round, and a longer trip takes a little longer | Going the long way to reach a side a quarter-turn away looks like a mistake. Letting duration grow with distance keeps the speed believable for one object, whatever the distance. |
| Notes appear only on their side and only at rest, and leave faster than they arrive | A leader line says "this feature is here", and that holds only while the feature faces the viewer. Binding notes to that pose keeps them accurate and makes the front the place where more is explained. A quick exit clears the way the moment the hand moves. |
| Side thumbnails are made from the turning source itself | A thumbnail from a different shoot is a slightly different product. Taking the front and back images from the same frames or model means the button always shows what it leads to, in the current variant. |
| The backdrop of the source becomes the page, and the edges of the picture fade out | A visible rectangle says "media player". When the page takes the clip's own backdrop colour and the edges feather away, the object stands in the page's space and the layout can come right up to it. |
| Sharp at rest, light in motion | The eye forgives softness in something moving and inspects something still. A full-quality still at the resting pose with lighter frames during the turn puts the bytes where the looking happens. |
| Loading is shown where the object will be, with a still in place, and the turn is offered only when it is ready | A turntable is a heavy asset on a buying page. A still means the product is never missing; real progress in its place explains the wait; an object that half-turns on missing frames looks broken. |
| A flat photo leans within a limit and springs back; it never pretends to turn | Past a certain angle a cut-out shows it has no sides. A limit and a return promise only what the asset has, while a platform, a shifting shadow and a moving floor mark still say "object on a stand". |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Choosing the source

- **Frames** when the product can be filmed on a turntable or with an orbiting camera against a plain backdrop. The clip must make exactly one turn, start and end on the same front view, and keep the object locked in place. Any drift in framing shows as a wobble when the visitor scrubs.
- **Model** when a real, checked model of the client's product exists and compresses to a few megabytes. A model of tens of megabytes is not a buying page, whatever the poster. Check every mark and line of lettering on the model against the real product; where one is wrong, correct the texture or don't use the model.
- **Lean** when there is one good cut-out and nothing else. Say so in the plan; don't dress it as a 360° view.
- Frames usually beat a model on weight for a single axis. Choose the model only when the page needs more than a spin: a tilt to show the top, a pose per section, live lighting.

### Frame and seat

- **Object size:** start at three-quarters of the stage height for an upright object, which leaves an eighth above for clearance and an eighth below for the shadow and floor mark. Give up about a tenth of the height for each strip that shares the stage (a control row, a readout), down to about 60%; below that the object stops being the subject.
- **Fit by the object, not the image.** Each source crops the object differently, so lining up image edges puts it in a different place every time. Find the rectangle the object itself fills in each source (a thumbnail-sized copy is enough; separate object from background by colour distance) and map those rectangles onto one rectangle on the stage. A change from still to moving frames then shows no shift in size or position. In a range, set each item's stage height from its real height, so a small item looks small beside a large one. This is the shared floor box of [s01](s01-variant-stage-retint.md) applied to a moving source.
- **Room to turn.** An object's outline changes as it turns, and anything that sticks out sweeps a wider circle than the body. Measure the widest frame of the whole turn and fit the drawing area to that, not to the front view, or the widest pose is clipped.
- **Backdrop match.** Read the backdrop colour from a pixel a few pixels in from a corner of the first frame (the outermost pixels carry compression noise) and give it to the page background. Fade the outer tenth to sixth of each side to transparent: wide enough to hide the gap between the sampled colour and the backdrop's own gradient, narrow enough never to reach the object in its widest pose. Add a narrower fade at the top only when the picture sits over another image.
- **Still under, strip over.** When the object stands in a scene, keep the scene as one sharp still and cache only the vertical band the object occupies, measured from the widest frame. Feather the band into the still as above. Memory falls to a fraction, and the resting picture is the sharp one.
- **Contact shadow.** An ellipse on the floor line, slightly narrower than the object and 8–15% as tall as it is wide (a flat ellipse reads as a floor seen from standing eye height; flatter for a low camera, rounder when the view looks down on the object), dark in the centre and gone by the rim. On a model or a lean, shift it slightly with the angle, opposite to the side that swings forward; a shadow that never moves under a moving object is the first thing that looks pasted. When an object lands, keep the shadow faint through most of the descent and firm it up in the last third: a contact shadow only darkens as two surfaces meet.
- **A mark on the floor.** A tick, a ring segment or a dot under the object that travels round with the turn shows the angle the way a dial does, with no numbers. In the lean family it is the one thing that visibly keeps moving, so tie its speed to the drag speed.
- **Readout.** Where the buyer cares about exact orientation, add the angle in figures with a small linear gauge. Elsewhere the floor mark and the side highlight are enough.

### Caching frames

- **How many.** Work from degrees per frame. A hand turning slowly notices steps larger than about 3°, so unblended frames need 120 or more a turn. With the two nearest frames mixed by the fractional angle, steps of about 6° pass, so 60 or so will do. Fewer, blended frames suit a short ceremonial turn; more suit slow inspection, where the visitor parks between frames.
- **How large.** Between 1× and 1.5× the stage's CSS size, starting at 1.25×. Under 1× a dense screen shows softness even in motion; over 1.5× memory grows with the square of the size for detail nobody sees in a moving picture. If the total passes the memory budget, shrink frames before dropping any, since coarser steps show sooner than softness.
- **Capture once.** Play the hidden clip through a single time and file each decoded frame under the slot its timestamp maps to. Played at its natural rate, the clip yields a picture for every slot. Played faster, the decoder skips some; choose that only when frames are plentiful enough that a borrowed slot is a degree or two off.
- **Close the loop.** The last frame repeats the first, so drop it, or the object hesitates once a turn. A slot left empty borrows the closest slot that has a picture.
- **One decode at a time, newest request wins.** When a decode finishes, compare the slot it was for with the slot now needed. If they differ, discard it and start the newer one. A fast drag then never queues a backlog and never paints an old angle over a newer one.
- **Give up cleanly.** One pass needs one clip-length of time. Allow about three clip-lengths for buffering, retry a failed pass a few times with growing delays, then stop. An object whose frames never arrive keeps its still, its named-side stills and its buy action, and never offers the drag.
- **Order.** Stills first, then the cache, one object at a time in the order the visitor will meet them. Repaint only when something visible is different from the last paint (a new angle, a new tint); a turntable at rest costs nothing.

### Rendering a model

- **Camera:** a narrow field of view, 20–30°, the range of a short telephoto lens. The object then keeps the proportions of a product photograph as it turns, and its near side doesn't swell.
- **Pixel ratio:** cap at 2, and fall to 1.5 when frame time runs over budget and there is no lens blur or extra object left to drop. Above 2 the fill cost more than doubles for no visible gain on a lit, moving surface.
- **When 3D can't run** (no context, or the context is lost): the poster stays, the named sides swap pre-rendered stills, and the drag hint is never shown.
- **Render only while something moves,** and pause off screen and in a hidden tab.

### The angle and the hand

- **Sensitivity:** a drag across the stage turns the object between half a turn and a little over one turn. The low end suits large, detailed subjects that are studied; the high end suits small objects where one short stroke should reach the back. Set it from the stage's width so the same stroke gives the same turn on every screen.
- **Direction:** the surface nearest the viewer goes with the finger. The opposite feels like turning a dial, not an object.
- **Held:** add each pointer movement straight to the angle. No easing, no spring.
- **Speed estimate:** each move, give the newest sample between a half and two-thirds of the weight, which averages over roughly the last three or four events. Less weight and the estimate lags a deliberate flick; more and one stray event sets the fling. Floor the time between events at a fraction of a frame, or two events in one frame divide by nearly zero.
- **A parked finger throws nothing:** if the pointer has not moved for about a tenth of a second before lifting, release with zero speed. A moving drag reports every frame, so six silent frames mean the hand had stopped; a pause any shorter is not one a person knows they made.
- **Release:** clamp to 1.5–2 turns a second, then decay exponentially with a time constant of 0.3–0.45 s. At 2 turns a second each frame is 12° from the last, about the limit before the eye loses the direction of the turn; use the lower clamp with coarse frame steps. Short decay when the visitor needs to stop on a side precisely; long when the object should feel like it sits on a free bearing. Write the decay against elapsed time, not per frame, or it coasts twice as far on a slow screen. Below roughly a degree a second, call it stopped.
- **Frame time cap:** about four frames' worth (near 65 ms). That is longer than an ordinary dropped frame, so normal jank still catches up, and short enough that a stall or a tab switch can't swing the object far in one step.
- **Wheel, only on a stage that doesn't scroll:** the wheel adds speed instead of setting the angle, with the same clamp, so it coasts like a flick. On any page that scrolls, the wheel belongs to the page.
- **Keys:** with the stage focused, left and right turn by a twelfth of a turn a press (twelve presses go round, and each step is small enough to see as a turn, not a cut). Home goes to the front.
- **Guards:** a press that starts on a button never starts a drag. Capture the pointer so a drag that leaves the stage keeps working, and treat a cancelled or lost pointer as a release. Keep the grab cursor visible; it is the only hint a mouse user gets.

### The lean

- **Limit:** start at 30° each way. Up to there the foreshortening (about an eighth off the width) reads as a turn; beyond it the eye expects a side face and finds none. Bring it down to about 20° for a deep object, which would show its side early.
- **Pivot:** the centre of the base, on the floor line, so the object stays planted. A pivot at the object's middle makes the base swing off its shadow. View it from a distance of several object-heights, so the far edge shrinks only gently.
- **Sensitivity:** reaching the limit takes a stroke of a third to half the stage width. Shorter and the limit is hit at once and feels like a wall; longer and the lean seems not to respond. Halve the response over the last fifth of the range, so the limit is felt as resistance.
- **Return:** on release, back to square in 0.4–0.7 s with no overshoot. Quick enough that the front is restored before the next look, slow enough to read as the object's own weight; something heavy on a stand doesn't wobble.

### Idle

Pick one pattern by the decision in section 3. Idle begins only after the intro has ended and the source is ready.

- **Constant turn** (no privileged side): 4.5–6 s a turn, so each side faces the viewer for over a second, enough to register though not to read. Slow it to 10–12 s when the surface is the point. Any interaction holds it for 2–4 s (a glance at what was just chosen takes a second or two; allow more for a detailed object), and it then ramps back over about a second, slower than any interface transition, so the restart is noticed only once it is under way. It must stop while the stage has keyboard focus, off screen and in a hidden tab, and it needs a visible pause control, as anything that runs for more than five seconds does.
- **Late, slow turn** (front matters, page is calm): nothing during the same 2–4 s of quiet, then ease up to about 20 s a turn. At that speed the front stays within 30° of square-on for over three seconds each pass, long enough to read, and the motion never competes with text beside it. Approach idle speed several times more slowly than a coast decays, so the start is imperceptible.
- **One demonstration turn, then follow** (front matters, page is lively): when the source is ready, one eased full turn in 1.4–2 s, once. Each quarter is then on screen for at least a third of a second, and the turn is over before a hand reaches a control. After that the object leans 20–30° toward the pointer's side of the stage, enough to show a side plane while the front stays legible, eased with a time constant near a quarter of a second: slow enough to smooth out hand tremor and quick pointer crossings, quick enough that the lean still reads as an answer to the pointer. Fine pointers only.
- **After a named side is asked for,** the idle waits two to three times the usual hold (6–10 s), or until the pointer has left the stage. The visitor asked for that side by name, and studying a side takes longer than glancing at it.

### Named sides

- **Short way:** aim for the copy of the target angle nearest to the current one, so the trip is never more than half a turn.
- **Duration:** 0.6–1 s for a quarter turn and about half as long again for a half turn. Under half a second a half turn is a blur that shows nothing on the way; past a second and a half the visitor is waiting on a button. Either grow an in-out curve's duration with distance (weight: slow away, slow in), or approach the target exponentially (response: it moves on the frame of the click). Choose weight for a showpiece and response for a working product panel.
- **Stepping arrows** turn a half when the object has two meaningful sides and a quarter when it has four. Step from the pending target, not the current angle, so three quick presses land exactly three steps on and never mid-way.
- **A drag cancels** any pending target and any coast in the frame it starts. A named side cancels any coast. Only one thing owns the angle at a time: hand, target, coast, idle, in that order.
- **Highlight:** front while the cosine of the angle is zero or more, back otherwise; with four sides, the nearest quarter. It follows the angle during idle too. Real buttons, with their pressed state set, at 44px or more.
- **Thumbnails:** on frames, crop them from the cached frames at the named angles. On a model, render them once with a small off-screen pass at those angles, then throw the pass away. Unselected thumbnails sit back (less colour, lower opacity) so the current side is the only full-strength one.
- **The opening turn for a range.** When an item is opened from a row, one full turn in place takes 0.9–1.3 s (each quarter gets at least a fifth of a second, the least in which a side registers, and the whole stays shorter than a demonstration turn) on a symmetric slow-in, slow-out curve, so it leaves and returns to the front at rest. It is shorter than a demonstration turn because it stands between the visitor and the detail they asked for. Input waits while it runs: drags are ignored and only the latest other request is remembered, as in s01. An item whose frames aren't ready opens without the turn.

### Notes and variants

- **When notes show:** first, the object is at rest (nothing held, no named-side trip running, speed near zero). Then the angle must be within 10–15° of the notes' side. At 15° a point on the front has already slid a quarter of the object's half-width from where a square-on pin expects it; wider than that and pins miss their features. When a coast ends inside the window, ease the last degrees to square, so every pin sits exactly.
- **Timing:** each pin takes 0.25–0.4 s, quick enough to feel caused by the stop, with a small overshoot. Space them 60–100 ms apart, so three or four finish within about half a second and read in order. Leader lines take 0.5–0.8 s, slower than the pins because the eye travels along a line from label to feature. Everything leaves together in 0.2–0.3 s with no stagger; the hand is already moving. A callout opens away from the object's centre line, so its text lands on empty stage.
- **Colour on a turning object:** when one filmed turn is recoloured live (`sections/09-product-showcase-and-commerce.md`, "One photo, every colourway"), run the change over 0.25–0.5 s. Shorter reads as a different item swapped in; longer is still going when a coast ends. Every picture derived from the source (thumbnails, a separate product card, a floor reflection) takes its colour from the same function on the same frame. One stale thumbnail undoes the claim that it is one object.
- **Variant change as a spin** is its own move (`motion/product-in-motion.md` §5). If the room also takes the variant's colour, the order and timings come from [s01](s01-variant-stage-retint.md).

### Loading and intro

- **Still at first paint,** in the front pose, fitted by its object bounds.
- **Progress where the object will be:** a thin ring or a percentage in the hint line, driven by real bytes or real frames cached. The drag hint replaces it when ready.
- **Crossfade to the live source** over 0.6–1 s. The source sits pixel-aligned on the still, and a slow fade hides the small difference in sharpness and colour between them; a quick one shows a pop.
- **Entrance:** if the object enters, it may arrive already turning; the idle then needs no start of its own. Text and controls follow s01's intro order, with the turn hint last.
- **Failsafe:** start the page's entrance without the object after roughly twice s01's gate (4–8 s). A turning source is several times heavier than one image, and the copy and the buy action should not wait for it.

### Buying feedback

- A flight to the bag (s01, "Buying feedback") carries a snapshot of the object at the angle the visitor was looking at, taken from its on-screen bounds. Hold the idle for the length of the flight, so the copy and the original agree as they part. Before the source is ready, only the count changes.

### Without script

- The page shows the front still, the back still beside or under it, the notes as a plain list, the price and the buy action. Named-side buttons that would do nothing are not in the markup; script adds them.

## 5. Phone

Decide four things; don't shrink the desktop stage.

1. **Whose gesture it is.** Don't decide at touch-down. Let the finger travel a few pixels (more than a resting thumb's jitter, less than anything felt as lag), then compare its sideways travel with its vertical travel. Sideways larger: the stage keeps the gesture and turns. Otherwise the stage gives it up and the page scrolls. Declare vertical panning as allowed on the stage, so the browser agrees. There is no wheel, and no pointer lean.
2. **Where the stage goes.** First in the column, above the copy, with the object at 60–70% of the stage height: less than on desktop because the controls crowd closer, and never so little that the turn stops being the subject. Seat it below centre, so its top clears the header. Keep the stage shorter than the screen, so a strip of page stays reachable for a thumb that wants to scroll.
3. **What the idle becomes.** Without a pointer to follow, the demonstration turn carries the teaching alone; keep it, and keep a late slow turn only if nothing beside the stage needs reading. A drag across the phone's width gives the same half-to-full turn as on desktop, because sensitivity is set from stage width.
4. **What drops.** The quarter-side strip (front and back stay, at 44px), the figure readout, the wheel, always-on pins. Notes move behind a "show details" control that turns the object to the front first. Cache frames by the same 1.25× rule against the phone's smaller stage.

Buying controls sit under the stage or in a bottom row inside the safe area, never over the object.

## 6. Reduced motion

It becomes a product you can still turn by hand, and nothing turns by itself.

- The object starts at the front and stays there. No idle turn, no demonstration turn, no opening turn, no pointer lean, no moving floor mark.
- Dragging still turns it, since the visitor is causing that motion. It stops where the finger lifts, with no coast.
- Named sides cut to their side in one frame. Arrows cut by their step.
- Notes for the front are simply present, because the object is at the front and at rest. They return without a pop when the visitor comes back to it.
- If the frame cache is heavy, it is fair to skip it entirely here and offer front and back stills behind the same buttons.
- A lean family object doesn't lean; the platform and shadow stay as drawn.
- Adding to the bag changes the count and confirms in words.

The test: left alone for a minute, the page is a still product photograph with working buttons.

## 7. Use it when / not when

**Use it when**

- **One product in variants** whose sides differ and matter: a back with its own features, a profile that explains the shape. The native case. Recolouring from one filmed turn covers plain-coloured variants.
- **A small range** when each item earns a turn on its own: use the opening turn (section 4, "Named sides") as the moment an item is opened from the row, and fit every item by its object bounds so the sizes stay true.
- **A place** only as a physical model of it (a site model, a floor plate). A room is walked through, not turned.
- **A service** only when it comes with a real device or kit whose sides matter.

**Not when**

- **The sides look alike.** A turn that shows the same thing four times is decoration.
- **The front is the product** (a label, a cover, a screen) and the back is blank. Show the front, and at most swap variants with a spin.
- **A person as the subject.** Someone may wear or hold the product on a turntable if the footage is real and theirs to use; a person is not themselves an object to turn.
- **No real source.** A lookalike model or generated turn of something that isn't the client's product misleads about what is for sale. With one cut-out, use the lean family or a still.
- **Exact colour is the sale.** A live recolour is a close guess; check it against real samples, and photograph each colour where the shade is the decision.
- **Patterned or multi-material items** in the recolour case: a keyed tint flattens them.
- **Heavy files with no still.** If the turn can't arrive within a few seconds on a phone connection, it is an extra on top of a page that already sells, or it is cut.
- **Visitors need to compare items side by side,** or the range needs filters. One object in the hand is the opposite of a grid.
- **Dense text beside it.** A constantly turning object next to paragraphs loses to them or beats them; neither helps.

## 8. Don't take

- Never copy an existing site's subject or kind of subject. The move is for what this client sells.
- Never copy an existing site's backdrop, setting or lighting mood. The backdrop comes from this client's own footage and `COLOR.md`.
- Never copy an existing site's typeface, pairing or label style; choose type by `TYPE.md`.
- Never copy any panel, badge or marker styling. Interface dressing belongs to the subject's world or is left out.
- Never copy product names, feature names, note wording, hint wording or button labels. Copy comes from the client's facts.
- Never show invented prices, sizes, reviews or measurements beside the object.
- Never copy an existing site's sensitivity, decay, idle speed and timings as a set. Take the ranges and reasons above and derive this site's numbers for this object's size and weight.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `motion/product-in-motion.md` §4 Turn it in your hand | Drag feel and release | A stroke across the stage gives half to just over one turn; newest speed sample weighted a half to two-thirds; zero speed after a tenth of a second parked; clamp 1.5–2 turns/s; decay time constant 0.3–0.45 s; frame time capped near four frames. |
| Same section | Idle as a choice of three | Constant turn at 4.5–6 s a turn with a 2–4 s hold and a ramp of about a second; or about 20 s a turn after the same quiet; or one demonstration turn of 1.4–2 s, then a 20–30° lean toward the pointer. Wait 6–10 s after a named side. |
| Same section | Named sides and ownership of the angle | Short way; 0.6–1 s for a quarter turn, half as long again for a half; arrows step from the pending target; hand, target, coast, idle own the angle in that order. |
| Same section | Frame cache | 120 or more frames unblended (3° steps), about 60 with neighbour blending (6°); frames at 1–1.5× the stage's CSS size; drop the repeated last frame; one decode at a time, newest request wins; give up after about three clip-lengths. |
| Same section | The lean family | Limit 30° (20° for a deep object); pivot at the base centre; limit reached in a third to half the stage width; return in 0.4–0.7 s, no overshoot. |
| `motion/product-in-motion.md` §5 The spin is the change | Where it meets this move | A variant spin cancels any coast and holds the idle until it has settled. |
| `motion/product-in-motion.md`, "Phone and performance" | Sharp at rest, light in motion; model limits | Sharp still at rest with only the object's band cached over it; crossfade to live in 0.6–1 s; pixel ratio capped at 2, falling to 1.5 last; stills behind the named sides when 3D can't run; entrance failsafe at 4–8 s. |
| `motion/product-in-motion.md`, "Reduced motion" | The designed still version | Starts at the front; drag works with no coast; named sides cut; no opening turn; front notes always present. |
| `sections/09-product-showcase-and-commerce.md`, "The turntable" | Stage proportions and the three families | Object at three-quarters of stage height, down to 60% when strips share it; side fades of a tenth to a sixth; drawing area fitted to the widest frame of the turn; camera field of view 20–30°. |
| Same file, "The turntable" | Opening turn for a range | One turn in 0.9–1.3 s, symmetric in-out; input waits; skipped when frames aren't ready. |
| Same file, "Notes only where they are true" | Tolerance and timing | At rest and within 10–15° of the side, easing to square; pins 0.25–0.4 s, 60–100 ms apart; lines 0.5–0.8 s; all out together in 0.2–0.3 s. |
| Same file, "One photo, every colourway" | Recolour on a turning source | Colour changes over 0.25–0.5 s; every derived picture takes its colour from the same function on the same frame. |
| Same file, "One shared floor" | Bounds for a moving source | Fit still and frames by the object's own rectangle; shadow shifts slightly with the angle and firms up in the last third of a landing. |
| Same file, "Into the bag, and keep shopping" | The copy that flies | A snapshot at the current angle; idle held for the flight. |
| `TOUCH.md` | Gesture ownership on a turning stage | A few pixels of travel, then sideways turns and vertical scrolls; stage shorter than the screen; sensitivity set from stage width. |
| `studies/s01-variant-stage-retint.md` | Where the moves meet | Shared floor box, intro order, input queueing and bag flight come from s01; this study adds the angle. |
