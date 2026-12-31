# Carousels, rails and sliders

Anything that browses a set by moving it: rings of products, sliding rails, turning drums, depth queues, endless marquees, a spinning globe of pictures. They answer "what else is there?" without a grid, and the best make browsing feel like handling a real thing: turning a dial, walking a shelf, spinning a rack.

They are also where animated websites most often fight the visitor: autoplay that moves what you were reading, a hijacked wheel, a swipe that throws you three items too far, a marquee with no pause. This file covers the physics and input rules that avoid that.

**Motion level.** A plain scroll-snap row with buttons works at *none*. Drag with momentum, snap and depth fit *subtle*. Rings, drums, depth queues, idle drift and loaders that become the carousel are *animated*.

Related files: `sections/09-product-showcase-and-commerce.md` and `sections/10-gallery-and-portfolio.md` (layouts), `motion/pointer-reactive.md` ("Drag, fling and hand back"), `motion/transitions-between-states.md` (opening an item). Study: `studies/s01-variant-stage-retint.md` (the travel stage). Study: `studies/s04-detail-opens-from-item.md` (opening an item in place). Study: `studies/s08-range-ring-arc.md` (a thrown ring or arc settled by a spring). Study: `studies/s10-walk-past-things.md` (a rail, floor or corridor walked past). Study: `studies/s19-wander-a-large-body.md` (a large body with no front spot). Study: `studies/s23-chapter-rail-one-stage.md` (autoplay on a chapter stage where words and stage change together). Study: `studies/s16-one-continuous-place.md` (a row placed by scroll across a join, technique 23).

## When to use / when not

**Use when**
- **The set is small and each item deserves a moment:** 4–12 collections, products, rooms, works.
- **The display has a physical form in the client's world:** a rack of bikes, a shelf of jars, a record bin, a board of keys at a locksmith's. Borrowing it makes the interface feel like the trade.
- **Browsing is the pleasure:** a gallery, a seasonal range, a menu.
- **A continuous stream is part of the subject:** a live ticker, today's bakes, real partner names.

**Don't use when**
- **Visitors must compare items side by side** (plans, specs, prices). Use a grid or table.
- **The set is large** (more than about a dozen) or people arrive looking for one item. Give search and a list.
- **The content needs more reading time than any autoplay interval:** testimonials, key benefits, terms.
- **It would hold the scroll on a page with more below.** Never trap the wheel mid-page.

## Techniques

### 1. One position, every input

- **Move:** the carousel has one number, its position in items, unbounded so it can wrap. Every input (drag, wheel, keys, buttons, dots, autoplay) only moves a *target*. Every visual (place, scale, blur, rotation, caption) is a pure function of the *current* position.
- **Why it works:** inputs interrupt each other without fighting, reverse plays the same path backwards, and pausing or scrubbing means changing one value.
- **How to build it:** in the page's single loop (`MOTION.md` recipe A), move current toward target: an exponential ease (`current += (target − current) × (1 − e^(−rate·dt))`, rate roughly 5–10 a second) for glides, or a critically damped spring (settling in about half a second, no overshoot) when wheel notches should merge into one glide. Sub-step the spring and cap frame time near 50–60ms so a dropped frame never jumps. Stop the loop when settled or off screen. For a loop, wrap indices modulo the count and take the shortest way round.
- **Starting values (s01):** on a stage whose room takes the variant's colour, the room is one more reader of the position: each frame, mix the two neighbouring base colours by the position's fraction, in a perceptual space so the mix never greys out, then derive the whole ramp from that one colour. One mix a frame is cheaper than one per stop, and every stop stays a shade of one colour.
- **Starting values (s08):** light updates (the name, the accent) change when the position crosses a half. Costly updates (a panel refill) fire only when the position is within a few hundredths of a slot of a new whole item, a pixel or two at the front, and each delayed step checks a sequence number before writing.
- **Starting values (s10):** a row the hand pushes directly catches up inside half a second (an easing constant of 0.15–0.2 s), or it feels loosely attached; a walking camera in about a second. Keys and buttons step exactly one item and land on the item grid, wherever the display was resting.
- **Starting values (s19):** a body with no front spot rests where it is left: there is no snap and no settle onto a whole item, so a fling has no wrong landing. Renormalise a looped position by whole loops once it wanders a few loops from zero, so long sessions keep their precision.
- **Phone:** the same model; touch is one more input.
- **Motion level:** subtle or animated. Reduced motion: current equals target (instant), every input still works.
- **When not to use it:** never; even a plain slider benefits from one source of truth.

### 2. Glued while held, thrown when let go

- **Move:** while the pointer is down the carousel tracks it 1:1, unsmoothed. On release it carries the finger's speed, coasts, then snaps to an item.
- **Why it works:** easing during a drag trails like syrup; a release that ignores speed makes every fling land the same.
- **How to build it:** start a drag only after 6–10px, and only if horizontal movement clearly beats vertical (about 1.2×); otherwise hand over to page scroll. Capture the pointer, keep the grab offset, ignore a second finger. Divide pixels by the on-screen item spacing so the item stays under the finger. Smooth velocity over the last few moves; treat it as zero if the last move is older than about a tenth of a second. Project where the throw stops and snap to the nearest item; cap a fling at one or two items on desktop, one on phones. Suppress the click that ends a drag; a drag never opens an item.
- **Starting values (s01):** for a stage row on an authored curve, commit above roughly 0.5px/ms, cap at one item, and enter the settle curve part-way so the speed carries through release; a cancelled pointer counts as a release.
- **Starting values (s04):** a press is any release before the drag threshold above; anything past it is a drag and cannot open. When a detail closes, the scene resumes from the position it held, and any drift restarts gently.
- **Starting values (s08):** on a spring-settled line, each new speed sample counts for a third to a half of the running average (nearer a third where samples jitter, nearer a half so a quick flick isn't dulled), and the speed is zero after about a tenth of a second of rest before lifting. Land on the whole item nearest to position + speed × a fifth to a quarter of a second; less and a flick is no different from a drag, more and the line feels icy. A release faster than roughly half an item a second always goes at least one item that way, never snapping back against the flick. Distance commits too: a drag past about a fifth of a slot moves one item even when released slowly, unless the release speed points the other way, since by then the front item has visibly left its spot and a return reads as a refusal. Let the throw's allowance grow with the distance dragged (a fifth to a quarter of an item plus the distance, up to the cap), so a short twitch can't run two items and a long pull can. Measure the drag from where the threshold was passed, not from the press, or the line jumps by the threshold on its first frame.
- **Starting values (s10):** on a display that glides freely instead of snapping, an ordinary flick coasts about a third of a screen: less for a few heavy items passed singly, up to half for a long rail. A tenth of a second's pause before lifting cancels the throw, and the click that ends a drag is swallowed.
- **Phone:** pointer events cover touch; `touch-action: pan-y` so vertical scrolling still works.
- **Motion level:** subtle or animated. Reduced motion: drag still tracks; release snaps without coasting.
- **When not to use it:** when items are links that non-draggers must hit reliably; add buttons.

### 3. Wheel notches to steps

- **Move:** one wheel notch moves one item, and trackpad inertia never throws the visitor several items on.
- **Why it works:** mouse wheels send big steps; trackpads send many small ones with a long tail. Unnormalised, one feels dead and the other overshoots.
- **How to build it:** convert line-mode (×16 or so) and page-mode (× viewport height) deltas to pixels; use the larger axis; normalise by the distance to the next item so mixed widths turn evenly. Then either:
  - *Continuous:* add delta to the target at a rate matching item spacing; snap 120–200ms after the wheel goes quiet, biased toward the direction of travel so one notch commits.
    - **Starting values (s08):** on a thrown line, a sideways trackpad uses the same gain as a drag (one slot per first-slot spacing of delta), so finger travel matches item travel on either input. On a page that never scrolls, measured as the document being no taller than the window, the vertical wheel may drive the line at one item per on-screen slot spacing; where the page does scroll at some zoom or size, the wheel goes back to the page. After a change of direction, restart the target from the whole item nearest the position, or the old direction's leftover must unwind first, and keep the target within one full set of the position so a free-spinning wheel can't queue laps. Leave Ctrl-wheel to zoom.
  - *Stepped:* accumulate past a threshold of a few tens of pixels, step once, lock for around half a second; reset on a direction change or short quiet. A delta spiking well above the recent decaying peak is a new gesture. Queue one step requested mid-animation rather than dropping it.
- **Phone:** not applicable; swipes and buttons.
- **Motion level:** subtle or animated.
- **When not to use it:** on a page that scrolls past the carousel, the wheel belongs to the page unless carousel and delta are both horizontal.

### 4. Browse is not the same as step

- **Move:** in a multi-step flow with a carousel of options per step (frame, size, colour), only explicit controls change the step. Wheel, swipe and arrows browse within it and stop at its ends; clicking an option previews it, never advances.
- **Why it works:** a clear mental model, and trackpad inertia can't fling anyone into the next step.
- **How to build it:** separate inputs and states; the option carousel rubber-bands at its ends.
- **Phone:** swipes browse; a full-width "next" steps.
- **Motion level:** any.
- **When not to use it:** single-level carousels.

### 5. One gesture, one item, then let the page go

- **Move:** a pinned carousel section moves exactly one item per wheel gesture or swipe, and releases the scroll at the first and last item.
- **Why it works:** nobody gets stuck or skips items; the section ends naturally into the page.
- **How to build it:** a tall section (one viewport plus most of a viewport per extra item) with a sticky stage; position follows the section's scroll with frame-rate-independent damping and snaps shortly after scrolling stops. Step by smooth-scrolling to the item's offset, so position and view stay in sync and native scroll is never blocked. Keep locks short for trackpads. Say once, in a few words near the stage, which gestures turn it, and remove the words when the visitor has used one.
- **Phone:** a shorter section (`TOUCH.md` §3) or no pin: a swipe row under the heading.
- **Motion level:** animated.
- **When not to use it:** content-first pages, where a pin delays the information.

### 6. Autoplay that yields

- **Move:** autoplay sells to the passive visitor and gets out of the engaged one's way: it pauses whenever they might be reading or acting, stops for good once they engage, and always has a visible pause.
- **Why it works:** autoplay is the enemy of a decision; stopping on engagement respects intent without a hunt for the pause.
- **How to build it:** advance every 3–6 seconds (longer with captions). Pause while hovered, focused, dragged or pressed, while the tab is hidden or the carousel off screen, and for several seconds after any touch. Stop for good when the visitor touches anything item-related (a size, add, open). A manual step gets a full interval. Progress as thin segmented bars, the current one filling linearly. A real pause/play button with `aria-pressed` (`MOTION.md` principle 11). Announce the current item in a polite live region without moving focus.
- **Starting values (s01):** on a stage, set the timer only when the row is at rest, since a timer that fires mid-move changes the page while the visitor is mid-gesture. Count the rest after a browsing step from the moment the row lands. When focus leaves the stage, check again a moment later before resuming, since focus passing between two controls rests briefly on nothing. Watch the reduced-motion setting during the visit, not only at load.
- **Starting values (s08):** one marker segment per item, each a button with a 44px hit area however thin the bar is drawn. The active segment grows to about three times the others' width and shows the item's name; its fill runs linearly over the dwell, because it is a clock. Stop for good once the visitor engages with the item.
- **Starting values (s23):** on a chapter stage, where words and stage change together, dwell in the upper part of the range. The first advance comes no sooner than 3 s after the intro ends and no sooner than one full dwell, whichever is longer, because the first chapter has words to read. Add a hold while a menu or sheet covers the stage. Announce a choice the visitor made; while the clock runs the region stays silent (this narrows the announce rule above) and speaks again as soon as focus enters the stage, the clock is paused or a choice is made, and the current item stays readable throughout as the rail's current state and the visible copy, since a voice that interrupts every few seconds with a change nobody asked for is the spoken form of what the pause control solves. Stop for good after a choice wherever a chapter carries copy to read or an action to take; only a caption-only showpiece may resume, after an idle of at least three dwells, so the clock's return can't be mistaken for an answer to the choice.
- **Phone:** the same rules (touch sets a hold); pause button at least 44px.
- **Motion level:** subtle or animated. Reduced motion: no autoplay.
- **When not to use it:** key information, testimonials, anything that must be read in full.

### 7. Drift, with the visitor's push on top

- **Move:** the set drifts slowly and constantly; every scroll, drag or key press adds a push of speed that decays back to the drift. After a backward push, the drift continues backward.
- **Why it works:** the page never looks frozen, yet the visitor can speed up, stop or reverse at will.
- **How to build it:** a base speed of a small fraction of an item a second; inputs add clamped velocity that decays exponentially to the base (faster from above than below), with a top-speed cap. Space or a pause button holds it. After a grab, wait a second or two, then ramp back over most of a second.
- **Starting values (s08):** on a slow-turning ring, each item spends 4–5 s at the front, long enough to recognise it and read a short name, and the full turn stays within about half a minute, or the visitor never sees the whole set. A ring that is only a backdrop of real work turns about 2° a second and takes no input. A turn with a dwell stays continuous but bends its time: take the position's distance from the nearest whole item, double it, raise it to a power of 3–5 (start at 4) and halve it again; under 3 the pause is not felt, over 5 the crossing becomes a jerk. A full beat of 7–9 s allows up to four items within the half-minute check; for five to eight use 4.5–5.5 s and put no name on the item. Advance it by elapsed time, never a fixed amount a frame, multiply its clock by the idle weight, which drops to 0 under hover and keyboard focus on the stage, and give it a visible pause control. A near-stop is not a rest, so where the visitor should pick, use stepped autoplay that yields.
- **Starting values (s19):** where pieces are there to be picked, about a tenth of a piece width a second. For a path or tunnel watched like a stream, a quarter to two-thirds of a piece width a second, a study value above the small fraction above, so a new piece passes any point every three or four seconds. Pushes feed in with a time constant of 0.08–0.15 s, quick enough to feel caused and slow enough to hide wheel steps; clamp one wheel event to about three ordinary notches, or a free-spinning wheel throws the visitor round the loop.
- **Phone:** drag pushes; a pause button.
- **Motion level:** animated. Reduced motion: no drift; input only.
- **When not to use it:** when people must stop on one item to read.

### 8. Hand the throw back to the idle turn

- **Move:** on a ring that turns by itself, a drag takes over, a fling coasts, and the idle turn fades back in under it instead of restarting.
- **Why it works:** no fight between visitor and autoplay, and a throw never ends looking broken.
- **How to build it:** an autoplay weight from 0 to 1 multiplies the idle speed. It drops to 0 on grab; on release the fling decays (a per-frame factor a little under 1, made frame-rate independent) while the weight recovers over a second or so.
- **Starting values (s08):** the throw dies away with a time constant of a fifth to a third of a second, and the idle weight recovers over a second or a little more, longer than the decay so the two never push at once. Cap a throw at about one full turn a second.
- **Phone:** the same with a finger.
- **Motion level:** animated. Reduced motion: no idle turn.
- **When not to use it:** carousels without an idle turn.

### 9. The cheap ring

- **Move:** items float on an invisible horizontal ring: the front one largest, highest and upright; side items smaller, lower and leaning out; back items lower still and behind.
- **Why it works:** a few depth cues fake 3D for almost nothing, and one item is always the subject.
- **How to build it:** each item's angle gives a cosine and sine. Front-ness k = (1 + cos) / 2 drives scale (from roughly 0.6–0.7 up to 1), drop, z-index and opacity; the sine drives an outward lean under about 10°. Add a little blur per slot from the front, capped at a few pixels, and fade items a few slots back. For a stronger read, scale by P / (P + z) with P a bit larger than the stage width, and move each item's base from a floor line toward a horizon. Align items by their contact point (base, hook), found from the image's alpha if needed. At rest, swap the front item for a still copy so the interactive item never moves. Viewed nearly level the ring shows a handful of items; a vertical drag that tilts it toward top-down gives an overview with the same control.
- **Starting values (s08):** choose a scale profile. Subject: the first neighbour drops to about 0.7 and further slots lose a few percent each, which suits a front spot carrying copy and a buy action. Queue: 5–8% off at the first slot, growing steps to about three-quarters by the third, for tall items packed close. The back of a ring sits at 0.6–0.75. Standing items rise toward a horizon 30–45% down the stage; floating items drop 10–15% of stage height at the back, so the front item is also the highest. The study leans the first neighbour 8–15°, past the under-10° above, because under 8° looks like careless alignment; keep the low end for tall items and tight spacing, since over 15° the top crosses into the neighbour's space.
- **Phone:** a larger stage so side items run off the edges, or a diagonal line where further items follow with more lag.
- **Motion level:** subtle or animated.
- **When not to use it:** large catalogues; items that need detail to judge; serious subjects where motion undercuts trust.

### 10. The trade's own mechanism

- **Move:** build the carousel from a mechanism the trade knows by heart: a compass rose for a sailing school, a radio dial for a repair shop, a potter's wheel for a ceramics studio, a combination lock for a security firm. Turning it brings the next item to a fixed mark, and the markings turn with it.
- **Why it works:** operating the carousel proves expertise; turning it feels like using the thing.
- **How to build it:** for a dial, a ring much larger than the screen with its centre off screen, so only a shallow arc shows. Angular step = on-screen spacing / item radius; each item sits at (index − position) × step. Draw static markings once on resize; redraw the turning layer only when rotation changes, only for the visible arc. Set rim text glyph by glyph along the curve. The fixed mark names the current item's key fact. Optional: the focused item gathers small related things around it on staggered springs that scatter when it leaves; neighbours dim with distance; motion blur only while turning, in coarse steps. A brand mark echoing the mechanism ties brand and carousel together.
- **Phone:** recentre the mechanism; items take most of the width.
- **Motion level:** animated. Reduced motion: no blur or scatter; instant steps.
- **When not to use it:** subjects without a mechanism; catalogues where people want many items at once.

### 11. A rail with weight

- **Move:** the trade's display becomes the browse: items along a rail, rack or shelf (aprons on hooks, pans on a rack, tools on a pegboard). It slides sideways; hanging items swing against the travel in proportion to speed, then settle.
- **Why it works:** the physics proves the scroll is real, and the shop's own display packs many items into one screen.
- **How to build it:** the rail is a curve recomputed on resize; items are placed by their hook point. Nest wrappers: position, intro drop, sway around the hook, hover lift. Sway is a damped spring toward an angle proportional to −velocity, clamped to a few degrees; longer items swing slower. Items hung edge-on can turn face-on for hover or focus, scaling from the hook while neighbours part in a falling-off pattern, so a whole range fits one row and the reveal is the browse. Labels at a few repeating angles break the repetition.
- **Starting values (s10):** the study clamps the sway at 5–8°, more than the "few degrees" above (which stays the default), and reaches the clamp at one to one and a half screen widths a second, so that "ordinary scrolling then shows two to four degrees and only a real flick reaches the stop". An under-damped spring with a period of 0.4–0.6 s, scaled by the square root of each item's length so mixed lengths drift out of step, at rest inside a second. Zero the swing's velocity after any re-layout, so a resize isn't read as a push.
- **Starting values (s10):** face by image swap in about a quarter of a second (a third at most, since the middle is no real view), or by a true turn in 0.6–0.8 s. Grow a quarter to a half from the hang point, capped so the lowest edge stops on the floor line. Clear the grown width less its silhouette's empty margins, half from each side, and never part faster than the item faces.
- **Phone:** first tap turns the item face-on, second opens; swipe slides; sway still follows speed.
- **Motion level:** subtle or animated. Reduced motion: no sway or drop.
- **When not to use it:** products with no hanging or shelf display; services.

### 12. The depth queue

- **Move:** items stand in a receding line; a step sends the front item out (up the line, aside or past the camera) while the rest move forward a place and grow, and the old front reappears quietly at the back.
- **Why it works:** it reads as a place with a queue, and the leaving item's path shows where it went.
- **How to build it:** an art-directed depth table (scale, x, y, blur, opacity per slot), interpolated by the fractional position. A ghost strength peaking mid-step (a sine of the fraction) lets the leaving item pass visibly back through the line. Discrete version: throttle to around ten steps a second so a fast flick runs several items; once the leaver is gone, move it to the last slot with transitions off for a frame, then fade it in. Scale uniformly; never squash. Hovering a partly hidden item can pull it forward as a peek; clicking runs the queue until it reaches the front.
- **Starting values (s08):** table rows at 0, 1, 2, 3 and one just past the visible edge, each gap 60–80% of the one before (shrinking gaps are what perspective does on a curve). Blur 1–2px at the first slot and 2–3px more per slot to a 6–8px cap, rounded and written only when it changes. Fade items out between slots 3 and 4, over most of a slot, so nothing pops in. The leaver goes behind the whole line, lowest in the stacking order, with about two-thirds of its opacity gone and its blur at the cap at mid-step; raise the sine to a power of 0.6–0.8 so it is ghostly for most of the trip, since a leaver that stays solid looks as if it is pushing through the others. Everything else takes a soft focus from speed: none under half an item a second, so a slow drag stays sharp, rising to 2px at two items a second; use the larger of this and the slot blur, never the sum, zero at rest and dropped on phones. A far click two or more slots back takes full light and the top of the stack in about a tenth of a second, then travels, while the old front starts leaving in that same frame. A hand arriving mid-glide starts from the glide's eased progress and its slope at that instant, and whatever still differs on screen fades out over about 0.3 s; a click mid-throw starts its glide from what is on screen.
- **Starting values (s10):** for a rail seen along its length, allow 8–12 steps a second at most, so a strong push becomes a riffle in which every item still takes its turn at the front. An opened item stays still while the rest draw together behind it into a soft stack.
- **Phone:** a diagonal or vertical line; one swipe, one step.
- **Motion level:** animated.
- **When not to use it:** items that must be seen together; sets with a strong order (price, size) where looping confuses.

### 13. The drum and the bowl

- **Move:** a column or row wrapped round a drum that turns with wheel, drag and arrows; the front item flat and full size, the rest foreshortening away. Or a row bent into a shallow bowl, items shrinking, darkening and turning inward at both edges.
- **Why it works:** the curve gives a natural focus, and turning a wheel is a familiar gesture.
- **How to build it:** one item of rotation equals the on-screen spacing, so wheel travel matches what the visitor sees. Push the drum back by its radius so the front item renders at 1:1 and stays sharp. A critically damped spring merges quick notches into one glide. For the bowl, space items by the integral of their scale, so they pack tighter as they shrink. Reuse the same spring for the intro so the first motion teaches the physics.
- **Starting values (s08):** a critically damped spring with ω of 5–10 radians a second (stiffness ω², damping 2ω) covers nine-tenths of a step in about 4/ω seconds: towards 5 for few, heavy items, towards 10 when throws cross many. Step it in fixed slices with frame time capped at about 30–60 ms, so a dropped frame never throws the line, or solve the critically damped spring exactly for each frame's time. A line of pictures that are only looked at may rest wherever it is left (landing on a whole item stays required wherever the front item carries a name to act on, a price or a button); throw it to position + speed × 2/ω, where the spring's pull and damping cancel at release, so it leaves the finger at the finger's speed with no kick and no brake. Never hand a critically damped spring more speed than it can absorb: clamp the release speed to ω × the distance left when it points at the target, and use zero when it points away, so the no-overshoot decision holds for any flick.
- **Phone:** turns with a swipe on a clearly bounded stage; the page scrolls outside it.
- **Motion level:** subtle or animated.
- **When not to use it:** long pages, if it takes the wheel. Always give screen readers a plain list.

### 14. Open in place

- **Move:** the browsed item becomes its own detail view. Either it stays exactly where it is while the rest collapses behind it into a soft blurred stack, or it flies from its slot into a larger view (and later into the basket). Closing reverses the path.
- **Why it works:** the anchor never disappears, so the visitor never loses what they clicked; the collection stays as a soft background. Browse, detail and buying all happen on one screen.
- **How to build it:** for the still anchor, pull the other items toward it to a fraction of their distance, dim, blur a few pixels and desaturate them, then slide the detail panel in after a short delay, with a slower, stronger in-out curve than browsing uses. For the flight, animate a copy from the item's measured rectangle to the target box (`motion/transitions-between-states.md`). Escape, the item again, or a back control closes.
- **Starting values (s04):** still anchor when the item is already the largest thing on screen; otherwise fly. Budget about 0.4 s for the flight, the least in which the eye can pick up and follow a moving thing, plus about 0.1 s per quarter of the screen's diagonal crossed and per doubling in size. Start from the rectangle measured at the press, with the source hidden in the same frame, since one frame with two copies flickers.
- **Phone:** the detail moves into a normal section below the stage; opening scrolls to it.
- **Motion level:** subtle or animated. Reduced motion: an instant swap or short fade.
- **When not to use it:** detail that needs a lot of text.

### 15. Endless without seams

- **Move:** a looping carousel never shows an end, a jump or the same item twice at once.
- **Why it works:** a visible seam breaks the illusion of one continuous object.
- **How to build it:** place each item by its index relative to the position, wrapped and centred (no duplication), or render the list two or three times and re-centre invisibly. Stepping row: slide one card, then move the first to the end with transitions off for a frame. With a small set, show fewer slots.
- **Starting values (s19):** on a path, ramp opacity up over the first 8–12% and down over the last 8–12%, so no tile pops and the wrap happens unseen, with stacking rising with distance along the path; build the curve from 12–24 smooth segments a turn, or pieces tick at every corner. On a lattice, columns = √(count × column pitch ÷ row pitch), so the repeat block is square on screen and a filtered subset still tiles without holes.
- **Starting values (s10):** loop up to about eight items, with a period at least one pitch wider than the screen so no item is on screen twice; otherwise clamp and show a progress mark whose thumb is the visible share of the range.
- **Phone:** the same.
- **Motion level:** any.
- **When not to use it:** sets where the end matters ("you've seen all 6").

### 16. Marquees that pause

- **Move:** a continuous row of words or images at constant speed: real partner names, today's menu, places served.
- **Why it works:** a stream says "there's more, and it's live" without asking for attention.
- **How to build it:** duplicate the content an even number of times and translate from 0 to −50% linearly; measure one repeat after fonts load. Slow enough to read (a cycle of 20–40 seconds; never faster on a phone). Pause on hover and focus; a visible pause control if it runs over five seconds. Two rows in opposite directions add depth; on an animated page tie them to scroll. Names without logo files can each take a different weight, case and tracking, for real partners only.
- **Phone:** one row, same or slower.
- **Motion level:** subtle. Reduced motion: still, or a static list.
- **When not to use it:** a "trusted by" row without real names; key information.

### 17. Spin the object, don't autospin the page

- **Move:** a single object (a globe of photographs, a product on a turntable) turns when asked: drag spins and tilts it with momentum, page scroll adds a little spin, and it coasts to a stop. Any idle turn resumes a second or two after release.
- **Why it works:** stillness keeps the page calm; motion that answers only the visitor feels connected, and handling makes the object real.
- **How to build it:** divide drag gain by the object's on-screen radius so it feels the same at any size; inertia decays over a few tenths of a second; tilt clamped, easing back to rest. Half-turn buttons and arrow keys for keyboards; thumbnails glide to a named view the short way round. A flat object can fake handling: a modest tilt around its base that springs back.
- **Starting values (s19):** to keep steering apart from choosing on a globe, the rim is the handle: the steering weight begins about half a piece inside the silhouette, is full half a piece outside it and tails off over a further half radius, so leaving the body doesn't stop the turn dead; nothing in the middle moves under a resting pointer. Tilt clamped to about ±30° around the rest tilt, past which the poles bunch. Release coasts with a time constant of 0.25–0.4 s: shorter feels geared, longer turns on after the eye has chosen. An idle turn's speed is multiplied by one minus the pointer's presence, so it yields.
- **Phone:** horizontal drags spin; vertical ones release to the page after a few pixels.
- **Motion level:** subtle or animated. Reduced motion: no idle spin; drag works.
- **When not to use it:** if the object hides content the visitor needs.

### 18. The loader becomes the carousel

- **Move:** loading progress is the carousel's first frame: a ring of marks lights up with real progress, then the items appear on the ring, spin up and spread into place as the navigation arrives.
- **Why it works:** an honest wait builds trust and pays off instead of being dead time.
- **How to build it:** progress from bytes received, or items with a frame ready (hold an estimate below 100% until confirmed). Pause briefly at 100, then move items to their places with small random delays on an in-out curve. A clear failure message. First visit only, never for a fast load, skippable by any key or tap (`STRUCTURE.md` §6).
- **Phone:** fewer items, same choreography.
- **Motion level:** animated. Reduced motion: skipped.
- **When not to use it:** small assets; repeat visits.

### 19. Walk past them

- **Move:** the set hangs in a space the visitor walks through: a corridor of framed pieces, a street of shop windows, a greenhouse aisle. Scroll or drag walks; one click approaches a piece, a second opens it. A list toggle gives a flat route.
- **Why it works:** context sells (scale, setting), walking gives browsing a pace, and the two-step click separates "look closer" from "commit".
- **How to build it:** a ring-shaped path so it never ends, the two walls offset. The camera follows the target with an exponential ease (around a third of a second). The approach eases position ahead of turn, so the piece settles centred with neighbours peeking. Opening flies a flat copy of the image into the page's image box. Fog in the wall colour dissolves distant items. Escape, wheel or a click away steps back.
- **Starting values (s10):** the camera catches up in about a second (a constant near a third of a second), since a body starts and stops more slowly than a shelf. The approach takes just under a second, travel eased harder than turn, and the framed piece fills 55–65% of screen height with its label and the wall still in view. Any travel input while approached first steps back to the walk.
- **Phone:** wider field of view in portrait; drag walks; the list one tap away.
- **Motion level:** animated. Reduced motion: camera cuts.
- **When not to use it:** large catalogues; low-end devices; products not meant for a setting.

### 20. A dive through linked pictures

- **Move:** browsing as an endless zoom: the centre of each picture is the next (a coastline, a harbour, a boatyard, a hull being caulked, the grain of the wood, and round again), so the set is one path. Or a zoom from overview to region to ground that ends on the action.
- **Why it works:** an unbroken path feels like travelling through; the spatial logic tells the story; a loop has no end to hit.
- **How to build it:** position counted in pictures, as a whole part and a fraction. The current picture fills the screen and grows exponentially with the fraction; the next sits centred at a fixed smaller ratio (often a half). Feather inner edges slightly and close the soft edge as the hand-over nears. Drive it with drift plus pushes (technique 7). Change headlines only at a few chapter boundaries; small cards carry fast details ("next: the boatyard", a live readout). Low resolution everywhere, medium nearby, sharp only near the view and ahead; never decode inside a frame. Hide a change of media (map to photograph) behind a bright atmospheric veil.
- **Starting values (s19):** fetch sharp only for what the next second or two of travel will show, in the direction of travel, since a sharp file takes about that long to arrive and decode; at a fast push nothing sharp starts until the pace drops. Feather inner pictures over 2–5% of their side, enough to hide a pixel of mismatch and too little to ghost the content, and close the feather over the last quarter to third of each step.
- **Phone:** smaller texture budget; headline clear of the bottom edge; side rulers hidden.
- **Motion level:** animated. Reduced motion: no drift.
- **When not to use it:** without purpose-made pictures whose centres truly match. It holds the scroll, so give a way past it.

### 21. Change the slide without a crossfade

- **Move:** when one fixed frame swaps content (a variant, a step, a case), the new state arrives by a wipe or mask with a physical origin (the click, the button, the edge of travel), and captions roll through a mask in the direction of travel.
- **Why it works:** a wipe shows before and after at once, and starting where the visitor acted makes the change feel caused by them. Crossfading two different images shows a muddy middle.
- **How to build it:** register variant images pixel for pixel, so a few one-change photos cover every combination. Clip the new layer in over up to about a second on an in-out curve: a straight edge with a thin line riding it, or a soft radial spread from the click. Decode the next image first; a token keeps only the latest of rapid clicks. Captions leave upward through an overflow-hidden mask as new lines rise from below, a few tens of milliseconds apart (`motion/transitions-between-states.md`).
- **Phone:** the same.
- **Motion level:** subtle or animated. Reduced motion: an instant swap.
- **When not to use it:** images that aren't aligned; the wipe exposes it.

### 22. Say what a drag does

- **Move:** the carousel tells the visitor how to use it, in words matching their input.
- **Why it works:** physical carousels aren't discoverable; a hint that adapts is always true.
- **How to build it:** a small hint ("drag or scroll to turn") that fades for good after first use. On fine pointers, a cursor ring reading "drag" over the stage and "open" over the focused item, lagging slightly and widening while dragging. Wording swaps for touch, listening for changes (a tablet gaining a keyboard).
- **Starting values (s10):** one caption in a fixed place: idle, it teaches in the live input's verbs; with attention, it names and prices the item. It swaps inside a quarter of a second, about the time the eye takes to travel from item to caption, fired from a timer, latest only.
- **Phone:** a centred pill; no custom cursor.
- **Motion level:** any.
- **When not to use it:** plain scroll-snap rows with visible buttons.

### 23. A row placed by scroll

- **Move:** a row of items (pictures, names, products) slides sideways as the page scrolls, and stops when the scroll stops. Its position is read from where it sits on the screen, so scrolling back runs it back. It is not technique 7's drift: nothing runs on a clock, and with no scroll nothing moves.
- **Why it works:** the row answers the hand while it crosses the screen, so it can carry a join between two sections: it straddles the edge and moves while the edge goes by, and the visitor reads one place instead of two blocks meeting. Read from position, it runs back the same way and lands in the same place every time.
- **How to build it:** one progress per row from recipe B in `MOTION.md` (0 as the row's top meets the foot of the screen, 1 as its bottom leaves the top), mapped to a sideways offset in the site's one block-move direction, written from the one loop (`MOTION.md` recipe A) and never as a timed transition. Make the row wider than the screen by its travel at each end, so no end ever shows. A picture that also moves inside its frame reads its own frame's progress the same way and is larger than the frame by its travel, fitted to cover it. Motion added only to fill a gap is not a join: the row has to belong to both sections or to what the page is saying there.
- **Starting values (s16):** the row travels 8–15% of its own width while it crosses the screen, in the set's one direction: under about 5% it reads as jitter; past a fifth, an item is carried off before it is read. It overhangs the screen by its travel at each end. A picture moving inside its frame travels 8–12% of the frame's height over the frame's crossing of the screen, and is larger than the frame by that travel: the frame's edge is a fixed reference beside the picture, so a smaller difference is seen than between two full-screen layers; under about 5% it is not seen, past 15% the oversize crops away too much of the subject. Use the long end for frames under about a third of a screen tall. Study: `studies/s16-one-continuous-place.md`.
- **Phone:** the row keeps the short end of its travel; a picture's travel inside its frame is dropped, since on a narrow screen it reads as jitter and costs an oversized layer. The scroll is the phone's own.
- **Motion level:** subtle. Reduced motion: the row rests in place at full width and every picture sits inside its frame; the join is its still join.
- **When not to use it:** a row people must read item by item or pick from (use a rail with buttons, technique 1); on a quiet site; as motion added to a join that has nothing to cross it.

## Reduced motion

Per technique above; in summary (`MOTION.md` recipe G): autoplay, drift, idle turns and marquees stop (marquees sit still or wrap into a list). Drag, wheel, keys and buttons still work, with instant steps and no coasting. Springs, swing and sway are off. Rings and queues park with the first item in front, depth cues kept because they show which item is current. Loaders are skipped, endless zooms move only on input, and opening an item is an instant swap or short fade.

## Phone and performance

- **One swipe, one item;** vertical intent goes to the page (technique 2).
- **Bounded stages.** A carousel that takes all touch input must be a clearly separate block; never `touch-action: none` on a large element mid-page (`TOUCH.md` §2).
- **Buttons always:** previous and next at least 44px, even with drag.
- **Latch the stage height;** re-measure only on width or large height changes, so the browser bar doesn't resize the ring.
- **Native scroll-snap** for a plain row; hand-roll only when the physics is the idea.
- **Pay only for what's seen:** pause videos on items facing away (with hysteresis), play previews only for the focused item on touch, lazy-load beyond a screen or two.
- **Redraw only on change;** stop the loop when settled, off screen or hidden; clamp frame time.
- **Sprite sheets** for many small images (crop in pixels from layout size, inset slightly so neighbours never bleed); fetch the images a turn is about to bring round before they are needed, so no side ever arrives blank.
- **Check at 360, 390, 430 and landscape:** no sideways page scroll, the current item fully visible, captions readable, controls in thumb reach.

## How it turns into slop

- **The stock version:** a testimonial slider auto-rotating every three seconds with dots and no pause; a marquee of companies the client never worked with; a hero carousel of stock photos; arrows covering the images.
- **Other tells:** a hijacked wheel on a page with more below; a fling that throws three items; autoplay moving the item you're reading; identical cards in a row with no reason for their order.
- **Checks that catch it:**
  - Would a grid or list be clearer?
  - Does anything that moves by itself have a visible pause, stop on engagement, and stop under reduced motion?
  - Does one notch or one swipe move exactly one item?
  - Can a keyboard user move through it and know which item is current?
  - Does the page still scroll when a thumb lands on the carousel?
  - Are marquee names real?
  - Does the form come from the client's world (their rack, shelf, dial), or is it a generic swiper?
