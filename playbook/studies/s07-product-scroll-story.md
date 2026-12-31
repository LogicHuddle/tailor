# s07: One product carries the scroll story

## 1. The idea

One object stays in view from the first screen to the last, and every claim the page makes is shown as something that object does (it turns, it shows its evidence, it ends where it belongs), so the visitor follows one thing and reads each section as being about it.

## 2. How the parts fit

There are seven parts, and each does one job for that idea.

- **The travelling layer** draws the product once, in front of every section's ground, so no section ever has to cut to a new picture of it.
- **The poses** are one authored still per beat: where the product stands, how large, which face it shows. Each beat's pose is a new view, so each beat is new information.
- **The clock** is one position number for the whole story. Every visible thing reads from it, so the story runs backwards as exactly as it runs forwards.
- **The path** is how the product gets from pose to pose: a bent line with weight, finished early so the words arrive to a still object.
- **The proof beat** turns the product so the face that carries the evidence points at the visitor, and the copy stands level with the fact it names.
- **The landing** is the last pose: in its package, in the place it is used, or on the person who uses it. It is matched exactly and partly covered by what receives it.
- **The plain route** is the same content with no story: a visible position, a way to jump, and every beat readable as an ordinary section.

What breaks when a part is missing: without the single layer the product is redrawn per section and the page is a list of pictures again. Without distinct poses the product only floats past copy and the motion says nothing. Without one clock, a fast scroll backwards leaves a caption from one beat over the pose of another. Without path craft the product slides in straight lines like a cursor. Without the proof beat the claims are still only words beside a picture. Without a landing the story has no end; the product drifts off with the page. Without the plain route, a visitor who wants the price has to sit through a film.

The move comes in two families, and most choices below depend on which one a site is in:

- **Stepped:** a fixed stage. One gesture plays one complete, timed beat. Every resting frame is composed, and a time-based payoff is always seen whole. It costs the page its normal scroll.
- **Scrolled:** the page scrolls natively and the product's pose is a function of the scroll position, smoothed. The page keeps its scrollbar, anchors and search. Resting frames can fall between poses unless the beats are designed to forgive that.

Choose stepped when the story is the whole page, has three to five beats and ends in a payoff that must play in full. Choose scrolled when the story is part of a longer page, or has more beats, or visitors may need to skim. A scrolled story of composed states can borrow the stepped feel with a settle on release (`sections/08-how-it-works.md`, "Settle on release").

## 3. Decisions

| Decision | Why it works |
|---|---|
| The product is drawn once and never cuts; when its medium must change (drawing to photograph, film to live object), the change happens while the two coincide | The eye tracks an object by continuity of position. If the thing being watched never jumps, everything that changes around it reads as the world changing, and no attention is spent re-finding the subject. |
| Every beat gives a different view or relation: standing, close and cropped, turned, opened, held, placed | A pose that repeats tells the visitor the beat is the same as the last one. A new face or a new scale is information before a word is read, so the layout says "next point" by itself. |
| The whole story is one position number; easing lives in how each element reads it | With a single number in charge nothing can run ahead of anything else, and scrolling back costs no extra work: the same number falling replays every element in reverse. Timers and one-shot triggers are what leave things stuck half-open. |
| The product finishes moving before the words of its beat arrive | People can track a moving thing or read a sentence, never the two at once. If the object is at rest for the last third of the beat, the copy lands beside a still picture and is read as a caption to it. |
| The path bends, and vertical movement outlasts sideways movement | Equal timing on every axis draws a straight line, which only machines follow. Sideways first and then a longer sink is how something is set down by hand, and an accelerating fall is how gravity does it; either tells the visitor the object has weight. |
| The destination is shown with a gap the size of the product before the product arrives | An empty place the right size is a question. The visitor sees where the object must go and scrolls to finish the picture, so the landing is a resolution they caused, not an animation they watched. |
| The landing is registered to the picture, and a piece of the destination overlaps the product | Exact registration removes the tell that two flat pictures are stacked. Overlap settles depth without any thought from the viewer: whatever covers the product's lower edge is nearer, so the product is inside it or gripped by it, not pasted over it. |
| Claims are pointed out on the product itself, one at a time, level with their copy | A fact shown on the object's own surface feels checkable in a way a sentence beside it doesn't. With one fact lit and its sentence at the same height, the eye makes one short hop from evidence to explanation and back. |
| Text and actions sit in front of the product layer, or the product keeps to the other side | A large moving object crossing a sentence stops the reading, and one crossing a button makes a moving target. Deciding the layering once, for the whole page, means no beat needs a special case. |
| A product that changes form (opens, unfolds, extends) does so in the middle of a journey and is closed again before it lands | Shown in passing, the feature reads as a property of the object and needs no beat of its own. Leaving and landing in the one familiar silhouette keeps the departure recognisable and lets the landing register against a known shape. |
| In the stepped family one gesture is one beat, beats are unequal, and an early gesture is never silently lost | The beat is authored and can't be skimmed without showing half-states, and time should go where the story happens. But a page that swallows input feels frozen, so an early gesture is kept for one turn, or the wait is short enough to be felt as weight (`studies/s01-variant-stage-retint.md`, "Input"). |
| After it lands, the product is still, and the last thing to arrive is the action | Stillness after a journey reads as arrival. Ending the choreography on the buy action puts the decision at the moment the story has just made its case. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason. The design frame, the shared floor box and the contact shadow follow `studies/s01-variant-stage-retint.md` ("Frame and units"); only what differs for a travelling product is given here.

### Layer and units

- **One viewport-pinned layer for the product: in front of every ground, behind all type.** This only works when sections don't isolate their contents into separate stacks. If they do, the product can only be wholly in front of a section or wholly behind it.
- **A pose is a contact point plus a size.** Store the base centre (where the product touches whatever it stands on) and a width, not a top-left corner. Scaling from the base keeps it standing while it grows, and the landing then needs no correction.
- **Never upscale.** Size the image or canvas once for the largest pose, with a few percent to spare for a settle, and only scale down from there. An enlarged small image is soft exactly when the visitor is looking hardest.
- **Two fit units.** A pose that must stay registered to a full-bleed photograph is mapped through that photograph's cover fit. A pose that must stay registered to interface (beside a text column, among callouts) is mapped through the contain-fit design unit. Mixing them is what makes a product slide off its surface on a wide screen.
- **Landmarks, not guesses.** On every picture the product lands on, choose one crisp landmark on the pictured product and note where it is and how wide. Those two measurements fix the landing's position and scale on any crop, so no screen is tuned by eye.
- **A drawn 3D product uses page pixels.** Set the camera so one world unit is one CSS pixel at the product's depth. Empty placeholder boxes in the layout then give the anchors directly, and the product can dock onto real layout elements.
- **A shared safe box.** Define one rectangle per layout that the product's bounds must stay inside at every rest pose: clear of the nav, the text column and the buy action. Check each pose against it at build time. A cropped close-up is the one pose allowed to leave it, and only through one edge.
- **Hidden means past the real edge of the window.** Measure off-stage positions from the viewport edge plus the object's own height. A design frame fitted inside the window doesn't reach every edge on a screen of another shape, and a part parked at a frame-relative offset sits in plain view in the leftover margin.
- **Re-measure** whenever the window changes size and once web fonts have swapped in; keep the current position number and snap every value to it. Hide any layer that is fully off screen, since an empty full-screen layer still costs the compositor.

### Poses

- **How many.** Stepped: three to five beats. Fewer is a transition, not a story; more and the locked scroll outstays its welcome. Scrolled with composed states: up to about seven at a viewport each, which already sits at the top of the pin budget in `motion/pinned-scenes-and-scroll-stories.md` §1.
- **Hero pose:** 45–55% of viewport height for an upright product. Large enough to be the subject, with room left for type and controls.
- **Story poses:** a little over half to three quarters of viewport height, off-centre, the centre a quarter to a third of the width in from one edge. Larger than the hero because the copy now shares the screen and the product must still win. Alternate sides between beats: the copy alternates with it, and each move crosses the screen, which is what makes the travel visible.
- **Close-up pose:** larger than the screen, cropped by one edge. A crop reads as nearness and uses the asset already on the page. Keep the part the beat is about inside the screen, and crop with the edge the product stands on.
- **Landing pose:** the product's true scale in that scene, matched to something of known size in the picture. It will often be a third of the hero size or less; that is correct, because the last beat is about the place.
- **Tilt.** Keep a rest pose within about 15° of upright on any axis; past that a standing object reads as falling, and a flat cut-out shows it has no sides. Lean it a little (under 10°) for life. One beat may break the limit to show a top or a base: tip it until the opening reads as an ellipse, not a line, which takes 15–25°, and stop before the printed face foreshortens.
- **Turns.** A half turn shows the back. Pivot at the base for anything that stands, so a turn never lifts it off its floor. A slow continuous roll through the story lets wrapped artwork pass across the front; use it only when no single side must stay readable.
- **Design each pose as a still first.** Paused at any beat, the page should pass as a finished composition.

### The clock

- **One number from 0 to the count of beats.** Animate or scroll that number plainly; apply curves where each element reads its own sub-range of a beat. Two elements with different curves on one number stay in step. Two timers don't.
- **Stepped durations.** A plain change of section takes half a second to under a second, like a page turn. A beat where the product travels takes 1–2 s: under a second a screen-wide move blurs, past two the visitor's next gesture is already waiting. The payoff beat is a chain of sub-events (travel, contact, settle, copy), each within those limits, about 3 s in all. If it needs more, split it.
- **Stepped curves.** The product is the answer to a gesture, so it leaves at once: about half the distance in the first quarter of the time, and the final third of the time only settles, which is when the landing is watched. Grounds and panels use the same shape over a little more than half the product's time, so the world is in place while the product is still arriving.
- **Scrolled lengths.** About one viewport of scroll per pose change. A proof beat: 0.8–1 viewport per fact, enough to read a headline and two lines. A handover between scenes: half to three quarters of a viewport. Nothing is read in it, but it must be several wheel notches long or one notch jumps a third of the move. Compute step length from the viewport height at load and again only when the width changes, so a phone toolbar sliding away doesn't shift every beat.
- **Scrolled smoothing.** The shown position follows the scroll with a time constant of about 0.1–0.2 s: the short end for a small object that should feel carried, the long end for a large, heavy one. It must never overshoot; on a scroll-follow, overshoot reads as wobble, not weight. Cap the frame step as `motion/scroll-scrubbed.md` §1 does.
- **Words read the raw position, pictures the smoothed one** (`motion/pinned-scenes-and-scroll-stories.md` §4).

### The path

- **Finish early.** The product moves over roughly the first two thirds of a beat and then holds. Begin with a dead zone of about 3% of the beat (some 25 px of scroll on a laptop: more than the error of a resting scroll position, less than a felt delay). When the only thing after the move is a line triggered by the landing, the path may use nearly the whole beat, with a short still tail.
- **Bend it, timed.** In a stepped beat the drop and the change of size take about twice as long as the sideways travel (`motion/product-in-motion.md` §3 has the durations).
- **Bend it, scrubbed.** With no clock to split, bend with curves: height on an accelerating power curve (exponent 1.5–2; nearer 2 for a dense object, nearer 1.5 for a light one), sideways drift and size on a smooth in-out.
- **Lean into the travel.** Tilt peaks mid-path at 5–10° and is back to the rest tilt before the landing. A lean says the object is in the air; level says it has stopped.
- **Form change in transit.** Keep the product closed for the first and last sixth of the path, where the eye checks the departure and the landing, and fully open at the midpoint, where the lean peaks. The frames are drawn from a cache (`motion/scroll-scrubbed.md` §3).
- **The new surface comes to meet it.** The ground the product will stand on starts rising after about a fifth of the product's fall and arrives first, so the product settles onto something already there.
- **Parts that gather.** Give each piece its own window on the beat with staggered finishes, so they arrive one by one and can be counted. The container closes after the last.
- **Siblings clear the stage.** When the story starts from a row of variants, the others leave sideways and are gone by the midpoint of the handover, ahead of the chosen one's move, so the travelling product is alone before it travels. They may return in the last beat as the family.
- **Every value starts from where it is.** A reversal mid-flight continues from the live position.

### The proof beat

- **Turn to the evidence first.** In a scrolled beat the turn and push in take a tenth to a sixth of the stretch: long enough that one wheel notch can't snap it round, short enough that most of the scroll is spent on the evidence. As a timed move, a half turn takes about three quarters of a second on an in-out curve, so it reads as mass turned by hand.
- **Change the words as the face disappears.** The outgoing copy is gone just before the product is edge-on, and the incoming copy arrives over the second half. A new face and a new sentence finish together.
- **Three or four facts, one lit.** Brighten the surface behind the active fact and leave its lettering at full strength, so emphasis never costs legibility. Dim the rest more than halfway toward the surface colour: clearly off, still visible as "more to come". A sweep of light along the line takes about half a second, longer than a blink and shorter than reading the line.
- **Move the product, not the copy.** Shift the product so the active fact sits level with its headline. The copy block keeps one position and only its words change.
- **Hold, then change.** Each fact holds for about two thirds of its step and the move to the next takes the rest, so most scroll positions show a still, readable frame.
- **Only real facts.** If the client has no evidence on the object, use a document or a screen as the surface, or drop the beat.

### The landing

- **Order, as rules.** Destination arrives, product descends, contact, a breath, the scene settles, words, action. The descent may take up to half the beat. Contact is the shortest event in it. No word starts until the scene has stopped moving. The action is last.
- **Align the contact point** (the base, or the part that is gripped) to the target, never the centre of the image. Measure it per cut-out.
- **Going into something.** A second copy of the container, clipped to the part nearer than the product, sits in front. Start fading it in when the product is about its own height from the opening, and have it fully on as the base crosses the front edge. Earlier hides the approach; later shows the product lying on top.
- **Held by something.** Draw the holder in front, overlapping a thin strip of the product's base: enough to be seen at phone size, not enough to hide what is printed there. Derive the holder's size and the grip point from the product's width, so the grip holds at every screen size.
- **The swap to a real photograph.** Use two registered photographs of the destination, without and with the product, and crossfade at contact over a handful of frames (start at a tenth of a second): quick enough to go unseen, not a one-frame pop. Nothing else moves during it.
- **From film to a live object.** Follow `motion/product-in-motion.md` §1. In a story, also hold the film's final frame under the swap, re-enter the film just short of its end when stepping back so the rewind is seen, and end any scrub momentum at the swap so it can't also trigger the next beat.
- **Landing-triggered copy.** It turns on at a threshold near the end of the path and off a little below it, so it can't flicker. It rises about one line of its own height and fades in over most of a second, slower than interface feedback because it is a reward, with later lines a tenth of a second apart.
- **Crossing a gap between framed panels.** Give each panel its own clipped drawing of the product, placed by one shared calculation. The product is then absent in the gap, so the visitor reads it as passing behind the page surface and reappearing. A lone layer floating over everything would put the product in front of the page instead.
- **Letting go (scrolled).** After the last beat the product stops following poses. It either rests in a placeholder in normal flow, or its position takes on the scroll past the last section's start, so it leaves at page speed with that section.
- **Shadow through the journey.** At rest, the contact shadow from s01. In flight it fades and is gone by mid-path; it returns at contact, tinted for the new ground. When the product turns edge-on the shadow narrows with it to about a third of its width, thin enough to read as turned and never gone. Hide it when the product is off screen.

### Ground and seams

- **Section edges are the flat base colour;** any variation lives in the middle, so stacked sections join with no line.
- **The light follows the product.** A soft glow about half the width (well wider than the product, so its edge is never read as a shape round it), centred where the product rests in that section, makes each section the same stage lit from a new place.
- **A change of ground is on the same clock,** with its midpoint at the midpoint of the product's move.
- **Save the sharp change of lightness for the last beat.** A jump in value is read as a chapter break, so spending it between middle beats cuts the story in two.

### Input

- **Stepped family.** The gesture detector and the single queued request are in `studies/s01-variant-stage-retint.md` ("Input"). What a story adds:
  - Sum wheel movement to about 30 px before stepping: a third of a typical mouse notch, so one click always steps, and several times a resting finger's noise.
  - About a second between the starts of two beats, and never less than the beat: a trackpad's inertia runs most of a second, so closer starts can be one push counted twice.
  - A queued gesture expires after about a second and a half. Older than that, the visitor has stopped asking.
  - A beat whose payoff runs on time may refuse input until the payoff has actually finished (its real end, not a guessed timer). Cap that at 5 s, the point where motion nobody asked for needs a pause control, and use it only for the beat the story exists for.
  - A jump across several beats is one longer move, about a third longer than a single beat, not a chain: longer because it goes further, but far from proportional, so it still reads as one move.
  - Touch uses s01's swipe of about 50 px; go toward 80 only when the stage also holds something dragged sideways. Arrows, Page keys and Space step; Home and End go to the ends. At the first and last beat, wheel and swipe return to the page.
  - A control inside a beat works only while its beat is at rest.
- **Scrolled family.** Native scroll is the input. Any wheel smoothing is for fine pointers only and gives way as soon as the visitor uses the keyboard or presses a pointer.
- **Stale updates.** Anything fired by a delay carries the number of the beat that asked for it and checks it is still current before acting.

### Position, the plain route, intro and idle

- **Always show position:** a row of marks, one per beat, each a named button. In the scrolled family a mark scrolls to the middle of its beat, where the state is fully on. Add a visible next control and a skip early in the tab order.
- **Content is in the page.** Each beat is a real section with its heading, copy, a still of the product in that pose and, on the last, the buy action. The script adds the travelling layer and only then hides the stills. If a model or frame cache isn't ready after s01's gate (start at 3 s; about twice that for a 3D model, with a poster), the stills stay (`motion/pinned-scenes-and-scroll-stories.md` §14).
- **Intro** follows s01, and stays within s01's 1.5 s so the input lock is never felt. A calm subject rises a short way, slowly; a playful one comes from off screen in under a second. When the product stands in a scene, scene and product rise as one piece and the type only fades.
- **Idle hands over to the scroll.** Any bob or sway is scaled down to nothing within the first tenth of the first beat. A constant turntable suits only a product with no front.

## 5. Phone

Decide four things; don't shrink the desktop story.

1. **Which family.** On touch, scroll belongs to the visitor. A stepped stage is acceptable only when the story is the whole page, and then a visible next control and the marks do everything the swipe does. Otherwise use the scrolled family. Where s01's shape test picks the phone design and the story depends on side-by-side panels, drop the travelling layer and show the product still in each section.
2. **A second set of poses.** Text takes one half of the screen and the product the other, so alternation becomes top and bottom. A phone has no side to give away, so the product stays on the centre line, at about a third of viewport height in story beats (more for a squat product, less for a tall one that would crowd the text). The hero and the close-up may be wider than the screen and cropped. Compute the close-up from what it must not cover (the lowest line of copy plus a gap).
3. **A shorter story.** Cut the scroll budget by the usual 35–45% (`motion/pinned-scenes-and-scroll-stories.md` §1), and take it from the travel, not the rests. A proof beat keeps every fact. Parts that gather arrive in two groups.
4. **The landing from the phone crop.** Map the contact point through the photograph's fit on the phone, so the product still lands on its spot when the picture is a tall slice.

Smaller points: on wide, short phones spread positions outward from the centre so a composition drawn for a tall phone doesn't huddle. Marks stay; secondary chrome goes. Targets are 44 px. Never smooth touch scrolling; the follow still smooths what is drawn.

## 6. Reduced motion

It becomes a sequence of stills that tell the same story in the same order. How much travel stays depends on who is driving it.

- **Stepped:** each gesture cuts to the next beat's finished composition. No intro, no curves. The landing beat shows the "with" photograph and its copy at once.
- **Scrolled:** the pose still follows the scroll, because the visitor causes it and the change of view carries meaning. The follow closes the gap within two or three frames: enough to hide wheel notches, too short to see as a glide. Turns of more than a quarter become a crossfade between the two faces, and nothing accelerates or leans. If the poses are far apart, show the product still in each section.
- **Always off:** turntable, bob and sway, autoplay, smooth wheel, form change in transit, one-shot bursts, looping footage (its still is shown).
- **Proof beat:** the product is already turned to its evidence. Facts light without a sweep. Changed copy is set as final text at once, so a screen reader gets one clean sentence.

The test: stop anywhere and the screen is a finished composition, and the landed state with the buy action can be reached with a keyboard alone.

## 7. Use it when / not when

**Use it when**

- **One product in variants,** with one clear hero. The picked variant is the one that travels, and the choice sits in the first beat (`studies/s01-variant-stage-retint.md`).
- **A product with a natural journey:** it is made from things, goes into something, is used somewhere, is worn or held.
- **A small range** only when the last beat opens out to the family, with the travelled product taking its place.
- **A service** only when a real object stands at its centre and has a true destination. Inputs that become a result can use composed states.
- **A place** rarely: the travelling thing must be an object that arrives there.

**Not when**

- **A catalogue with no lead item.** No object has the right to carry the page.
- **A person.** People aren't posed, turned and set down.
- **The assets aren't there.** It needs one clean cut-out or model for every face shown, and registered photographs of the destination with and without the product. A product whose angle or light changes between beats reads as several products.
- **No evidence on the object,** or **no true destination.** The first makes the proof beat a spin; the second leaves no landing.
- **Visitors need to scan or compare.** Specs and prices that must be seen together go in a plain section after the story.
- **More than about five stepped beats,** or more than two or three lines of copy per beat.
- **The product would cover what must be read** at phone size.
- **A product that would look damaged by turning or dropping.** Keep it still and move the ground.

## 8. Don't take

- Don't carry over a subject, its packaging, its setting or its user from any existing site. The beats come from what this client's product really goes through.
- Don't reuse a journey's plot. Which stops exist, and in what order, comes from the brief and the visitor's questions (`STRUCTURE.md`).
- Don't reach for the ground, mood or lighting most often seen with this move. Colour comes from `COLOR.md`.
- Don't reuse a typeface, a headline treatment or a type placement because it suited another story; type comes from `TYPE.md`.
- Don't borrow interface dressing: diagram shapes, decorative lines, icon sets, caption furniture and marks belong to the subject's world or are left out.
- Don't reuse names, headlines, fact wording, labels or button text. Copy comes from the client's facts.
- Don't show invented figures on the product or beside it. A lit fact is a claim.
- Don't lift a set of poses, durations and curves from any finished story. Derive this site's numbers from the reasons above.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `motion/product-in-motion.md` §2 The object that travels | The landing as rules, the occluder, siblings, form change | Descent up to half the beat, contact shortest, no word until the scene is still; front-edge copy starts fading in one product-height out and is fully on as the base crosses the edge; siblings gone by the handover's midpoint; form change closed for the first and last sixth of the path. |
| Same file, §6 The pose follows the scroll | Pose sizes, tilt limit, follow, release | Story poses a little over half to three quarters of viewport height, a quarter to a third in from alternating sides; rest tilt within 15°; follow at about 0.1–0.2 s with no overshoot; after the last beat the product leaves at page speed. |
| Same file, §3 Paths that bend | The scrubbed bend and the stepped curve | Height on a power curve of 1.5–2, lean 5–10° mid-path; timed: half the distance in the first quarter of the time, the last third only settles. |
| Same file, §1 The world changes, the product doesn't | The swap inside a story | Crossfade over a handful of frames (start at 0.1 s) with nothing else moving; hold the film's last frame; step back into the film just short of its end. |
| `motion/pinned-scenes-and-scroll-stories.md` §6 One set of objects, re-posed | Early finish | Dead zone of about 3% of the beat, move done by two thirds, still while copy arrives. |
| Same file, §9 Stepped scenes: one gesture, one scene | Unequal beats and the limits of the lock | Under 1 s for a plain change, 1–2 s for a travelling beat, about 3 s for the payoff; about 30 px of wheel to step; about 1 s between starts; a queued gesture expires after about 1.5 s; never hold input past 5 s. |
| Same file, §3 Beats and rests | The proof beat's pacing | 0.8–1 viewport per fact, held for about two thirds of each step; handovers half to three quarters of a viewport. |
| Same file, §11 Wayfinding inside a long scene | Where a mark lands | A mark scrolls to the middle of its beat. |
| `motion/scroll-scrubbed.md` §12 The product travels into its place | Contact, landing copy, idle | Align the contact point, not the image centre; landing copy has separate on and off thresholds and rises one line over most of a second; idle gone within the first tenth of the first beat. |
| `sections/08-how-it-works.md`, "One product, posed per step" | Proof on the product's own surface | Turn in a tenth to a sixth of the stretch; three or four facts, one lit on its surface with lettering untouched, the rest dimmed more than halfway; sweep about 0.5 s. |
| `sections/09-product-showcase-and-commerce.md`, "The stage" | Hand-over from a variant stage | The picked variant travels; hero pose at 45–55% of viewport height. |
| `TOUCH.md` §3 Scrolling | Phone poses | Product on the centre line at about a third of viewport height, opposite the text; cut travel, not rests. |
| `studies/s01-variant-stage-retint.md` | Shared craft, not repeated here | Frame and units, floor box, contact shadow, gesture detector, 50 px swipe, intro gate. |
