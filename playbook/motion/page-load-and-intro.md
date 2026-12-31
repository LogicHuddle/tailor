# Page load and intro

The first two seconds of a visit. This file covers how the first screen assembles: what waits for what, the order things arrive in, how the entrance hands over to the hero's own motion, and how it cleans up after itself so the page is plain and fast once it's done. It applies at every motion level:

- **None:** no entrance at all, but the load still has to be clean: no white flash, no layout jump, nothing hidden waiting for a script.
- **Subtle:** one short orchestrated entrance on the first screen, then stillness.
- **Animated:** the entrance, then a hand-off into the hero's signature and its scroll-linked moment. A loader only when a real wait exists (`sections/21-loader-and-preloader.md`).

The entrance is seen once a visit. It earns more room than a button hover, and it still costs the visitor time, so it has to finish fast and never stand between them and the one action.

Related files: Study: `studies/s01-variant-stage-retint.md` (the intro for a product stage). Study: `studies/s02-media-hero-arrival.md` (a media hero's opening in depth). Study: `studies/s03-scroll-camera-move.md` (a headline that departs into a scrubbed camera move). Study: `studies/s05-phone-stage.md` (an entrance list per drawing that a tier change never replays). Study: `studies/s08-range-ring-arc.md` (the intro and idle of a line of items). Study: `studies/s11-pointer-turns-footage.md` (the intro of a subject that answers the pointer). Study: `studies/s15-claim-beside-basis.md` (arrival inside a proof card, basis before figure). Study: `studies/s19-wander-a-large-body.md` (a large body that forms in place, then comes alive). Study: `studies/s20-place-as-the-menu.md` (the intro of a place that is the menu). Study: `studies/s24-working-surface-hero.md` (for a real working tool only: a surface usable from first paint, with only its accent arriving).

## When to use / when not

**Use an entrance when:**
- the first screen is a composition (a poster, a staged product, a photo with type set into it) and the order it assembles in helps it read;
- the product has a natural "start-up" order the entrance can mirror (a tool's panel filling in, a document being laid out, a kitchen opening);
- the first screen waits on something real (a font that changes the layout, the first frame of a video, a 3D model) and an entrance hides that wait better than a blank.

**Skip it when:**
- the page is a utility: a booking screen, a sign-up form, a menu people open daily. A form that is the hero works instantly, with no entrance on the form;
- returning visitors make up most traffic (a clinic, a shop people reorder from). Keep the load clean and give the motion to scroll instead;
- the entrance would put the call to action more than about 1.2 s away.

**Budgets:**
- The lead element starts within 150 ms of the start signal.
- The primary action is visible and clickable by about 1.0–1.2 s.
- The whole entrance is done by about 1.6–2.1 s.
- Anything longer needs a reason from the subject and a skip.

## Techniques

### 1. The gated start: hidden only when it's safe to be hidden

**Move:** Start states (hidden, offset, clipped) exist only while an entrance is really going to run. A tiny script in the head adds a "pending" marker to the root before first paint, and only if motion is allowed and the animation API exists. The entrance starts when what it needs is ready. A failsafe removes the marker whatever happens. When the last animation ends, every entrance style and running animation is removed in the same frame.

**Why it works:** The static, finished page is always the truth. With no script, a failed script, a stalled video or reduced motion, the visitor gets a complete page, never a blank one waiting for an observer. After the entrance nothing lingers: no leftover transforms fighting hover styles, no `will-change` layers holding memory.

**How to build it:**
- All entrance selectors are scoped to "root is pending". The start state lives in the animation's backwards fill, not in plain CSS.
- **Start signal:**
  - fonts ready, capped at 0.9–1.2 s so a slow font host can't hold the page;
  - the key image decoded, or the video's first data;
  - then two animation frames, so the browser has painted the start state.
- **Failsafe:** 2.5–4 s from first paint. It removes the pending marker and shows everything.
- **Starting values (s15):** for a proof block, set the failsafe a little longer than its full arrival, 3–4 s.
- **Teardown:** listen for the last element's animation end, with a safety timeout about 0.5 s past the planned end. Then remove the classes, cancel all animations, and restore split text to its original markup if it was split only for the entrance.
- **Retire it for good.** Mark the root "entered" so a breakpoint change that reveals a hidden element (the phone menu button) doesn't replay the entrance on resize.
- **Animate independent properties.** Use `translate`, `scale` and `opacity`, never the `transform` shorthand, whenever layout already uses `transform` (centring, a scaled stage). The entrance then can't overwrite layout.
- **Play it from CSS or the Web Animations API, not the main loop.** The main thread is busy during load, and compositor-run animations don't drop frames while scripts parse.

**Starting values (s02):** for a media opening, the deadline equals the opening's planned length, since waiting longer for a show than the show lasts is a bad trade; floor it at 1.5 s and keep the 4 s ceiling above. A clip that hasn't arrived by the deadline is dropped for this visit and the still stands in: only a presented frame counts as ready. The inline head code that sets the marker also sets its own watchdog to remove it, at deadline + opening length + 0.5 s and never later than the failsafe above, so a script that dies mid-opening still leaves a finished page. Give a start state only to elements inside the first view, tested against the viewport at the start signal at every breakpoint, so a visitor who scrolls, follows an anchor or resizes mid-opening never meets a hidden block; a form or other task control is never hidden at all. One teardown runs once, called by the last element's end event, a safety timer 0.5–1 s past the planned end and the head watchdog. Under reduced motion the head script never sets the marker and the style sheet's own reduced-motion rule restores whatever the marker hides, so the content shows even if the two disagree. When the font ships with the page (inlined or preloaded), cap the wait for it at 0.3–0.5 s; at the ceiling a masked headline rises as one block instead of being split. A fourth check catches an entrance that never began: two frames after the start signal, ask the browser whether any entrance animation is running, and if none is, call the teardown then, not at the timer.

**Starting values (s05):** on a stage with several drawings, the entrance list belongs to the tier: it names the elements that exist in that drawing and runs once, when the gate's start signal fires. A tier change never replays it, and one that arrives while it runs ends it at once and paints the new drawing finished, since items would otherwise park at positions measured for the old frame.

**Phone:** The same gate. Many phones load slower, so set the font ceiling by the clock, not the network. Test cold and throttled at 390 wide.

**Motion level:** All three. At "none" the gate simply never sets the pending marker.

**When not to use it:** Never skip the gate when an entrance exists. The only reason to leave it out is when there's no entrance at all.

### 2. Cast the elements, then order them by reading and importance

**Move:** Before any timing, give each element a role:
- **frame:** nav, edge rules, corner text. It settles first and moves least;
- **lead:** the headline, or the object that carries the hero. It moves first and furthest;
- **support:** the lede, the action, the product panel. Shorter moves, smaller travel;
- **decoration:** marks, ticks, small labels. They fade in place or arrive last;
- **proof:** real logos, ratings, certifications. They arrive last, as the final beat.

**Why it works:** The order tells the eye where to look, and it matches how the page is read: where am I, what is this, what do I do, why believe it. Ending on proof or on the action gives the entrance a point.

**How to build it:**
- Frame at 0–120 ms, small drops of 8–20 px. Nav links ripple 40–55 ms apart.
- Lead from about 120–380 ms, 0.9–1.1 s on the arrival curve (`cubic-bezier(.16,1,.3,1)`). Headline lines 55–90 ms apart.
- Support from about 500–900 ms with 10–16 px rises.
- Action at about 0.9–1.0 s.
- Proof or decoration at 1.0–1.25 s.
- Gaps shrink as the group goes on, never a metronome (`MOTION.md`, choreography).
- Two curves are enough: a long settle for type and the lead, and a softer one (`cubic-bezier(.25,.8,.3,1)` or similar) for support.
- Scale travel distances from one measured thing, for example the button height divided by its design height, so rises stay in proportion on every screen. Round them to whole pixels.

**Starting values (s01):** on a product stage, the room's colour is there at first paint, the product arrives within 0.4 s, the buy action lands last, and elements of the same rank enter in reading order.

**Starting values (s02):** over a camera settle of length S, frame items begin at 0.25–0.55 of S (later when the picture pans, since a nav fading in over fast detail is unreadable), and a headline that leaves a short mask at 0.3–0.4 of S. Support follows by 0.15–0.35 s and the action follows support by the same gap, while that still lands the action inside 1.2 s. When S is long, the nav and the action leave the order and begin by about 0.6 s on their own shade, leaving room for a 0.5–0.6 s wipe inside 1.2 s. A headline that is scenery (rising more than half the frame, or a word at poster size) waits for the settle to end; the action does not wait for it. On a still scene with a landing of L = 1.4–2 s, a lead-first order suits a page whose headline is the signature and whose frame is plain: headline within the first tenth of L, frame items at 0.25–0.35 of L with a lift under 10px while the headline still moves, support at about a third, and the action at 0.5–0.6 of L, last to finish and usable by 1.2 s.

**Starting values (s15):** inside a proof card the order runs outside in, then top down: what it is called, the drawing, the figure, then the words under it and the action, because the basis arriving first makes the figure land as a result. Parts are 0.1–0.2 s apart, a study value wider than the 30–80 ms stagger in `MOTION.md`, because under a tenth of a second the order is not seen as a sequence; with five parts the action still lands within about a second. The drawing resolves in 0.6–1 s, the longest part, as it is the basis. The figure starts once the drawing is at least half resolved and takes 0.5–0.8 s, sharpening from 2–4px of blur (no blur on phones, `MOTION.md`); no false digit is ever shown.

**Phone:** Multiply travel by 0.75–0.8 and staggers by 0.8. On a short screen, animate only what is above the fold. Everything below is simply there.

**Motion level:** Subtle and animated.

**When not to use it:** An app-like screen opened many times a day. There, everything is just present.

### 3. A verb for each kind of element

**Move:** Each kind of element enters with its own verb, used every time that kind appears:
- the nav drops;
- an edge rule grows from its end;
- a pill label wipes left to right;
- headline lines rise from masks;
- the lede fades up;
- buttons fill like containers (a wipe up or across) before their labels fade in.

**Why it works:** A small, fixed vocabulary reads as one system rather than a pile of effects. "Container, then content" gives the buttons a beat of attention last.

**How to build it:**
- Wipes use `clip-path: inset()` on an in-out "shutter" curve (`cubic-bezier(.76,0,.24,1)`), 0.5–0.8 s.
- Labels follow 80–120 ms after their container finishes.
- Keep it to four or five verbs a page. Write them in the motion map so section entrances later reuse them.

**Starting values (s02):** where the site's verbs give the action no wipe, it settles: a rise under 10px with a scale from about 0.96–0.99, over 0.6–0.8 s on the headline's own long-settle curve (below about 0.95 it reads as a pop); a second action follows 0.05–0.08 s behind. Every element's last keyframe is its resting style, optical nudges included, so a capture after teardown matches a capture with the entrance switched off. Where the interface performs alone, it needs four verbs: display lines and large figures rise from masks at §2's lead length; small text (a label, the support, a caption) lifts by opacity and half to one line of its own height in about half the lead's time, because type that small cannot be read through a mask; surfaces settle with opacity, a short rise and a scale set by edge travel, each edge moving 2–4 px (more is a pop, less is not seen); rules, meters, dots and bars draw along their own axis from their origin in half to two-thirds of the lead's time, so a quantity reads as a reading being taken. On a button of ordinary width that edge travel gives the 0.96–0.99 above. On a control under about 48 px it gives 0.83–0.92, a study value below the floor above (which stays the default), because 4 px is a far larger share of a small box.

**Phone:** The same verbs, shorter. Wipes of 0.4–0.5 s.

**Motion level:** Subtle (two or three verbs) and animated (four or five).

**When not to use it:** If the verbs start to compete with the hero's signature. The signature always moves most.

### 4. Structure first, then identity, then words

**Move:** The page draws its structure before anything sits in it:
- a centre hairline grows down, or an axis line runs out from the middle;
- thin arcs or rules draw from their own midpoints outward;
- then the logo and nav arrive;
- then the headline wipes up into the space the lines defined.

**Why it works:** It reads like a drawing or a printed sheet being made. For grid-led, architectural, legal or engineering clients, the structure *is* the message: order, measured space, nothing arbitrary.

**How to build it:**
- Lines are strokes with dash length equal to path length. Starting the offset at minus half the length makes a line grow both ways from its midpoint.
- Draw curves on a slow-in, fast-middle curve over 1.1–1.4 s. Centre lines start first (100–400 ms), side lines later (400–560 ms).
- Then type rises with the usual settle.
- A line-art logo can draw path by path the same way: about 80 ms plus 45 ms per path, 0.8 s each. A secondary mark then scales in from 0.92.

**Starting values (s02):** when the interface is the whole performance, one line the layout really hangs from opens it, growing from the end or the middle the layout is anchored to. It is the one element on the in-out curve (`MOTION.md` principle 8), because a stroke that gathers speed and then slows looks made by a hand while everything on the arrival curve looks delivered. Identity and the headline begin while it is still drawing, in the first fifth of the landing, so it opens the entrance without delaying it. Lines of a grid, and the parts of a callout (its label, its line, then the thing it marks), step 0.1–0.2 s apart, above rule 8's 30–80 ms (`MOTION.md` choreography), because each is a stroke the eye has to follow and closer than a tenth of a second the order is not seen. Marks where grid lines cross wait until the lines have passed and are all in within a third of the landing.

**Phone:** Keep only the lines that still frame the phone composition. Lines that run across a desktop spread usually have no job at 390.

**Motion level:** Subtle (the lines only) or animated (lines, then the full cast).

**When not to use it:** If the lines are decoration with nothing to frame. Hairline grids drawn "to feel designed" are a generated-page tell.

### 5. The product boots up

**Move:** When the hero contains the product's first interaction (an input, a panel, a control row), the entrance plays the product starting:
- the nav settles;
- the headline comes into focus;
- the panel rises;
- its contents fill in, in the order the product would draw them;
- the main action pops last, then proof fades up.

**Why it works:** The visitor watches the tool get ready for them. The final pop lands on the thing they should press.

**How to build it:**
- Headline: blur of 6 units to 0 over 1.0 s.
- Panel: 0.9 s from scale 0.985 with a small rise.
- Contents: 4-unit rises in a tight 0.88–1.0 s band.
- The action: from scale 0.82 to 1 with the long settle.
- Proof items: 60 ms apart.
- The panel must be real (a form, a working control) or route to sign-up. A panel that looks interactive and does nothing breaks trust.

**Starting values (s24, for a real working tool only):** when the panel is the client's real working tool, it does not rise or fill in. The surface, its field, the example, the primary, the secondaries and the quick starts are painted and operable at first paint, never transparent, offset, disabled or out of the tab order, because a task control that is hidden makes a ready visitor wait for a show (§1). Nav and headline keep the order above. After the headline only three things arrive, in this order: the accent on the primary (an accent edge opens from the centre outward, so the last place it reaches is the action's corner), the ring, and a settle of the primary's scale by a few percent. Any key press, focus or pointer-down ends the entrance at once and paints the finished state. Reassurance, the answer strip and proof may fade up after the accent.

**Starting values (s02):** proof, a product panel or sample cards are a second wave: they begin as the action lands and finish inside 1.6–2.1 s, and the action is usable by 1.2 s whatever follows it, because proof answers "why believe it" and the action never waits for it. A panel cropped by a screen edge rises from that edge, since that is where the rest of it is. The bars of one chart step 30–40 ms apart from the baseline. They keep stepping past rule 8's cap of five or six as a study value, because they are one chart drawn in reading order and not a list of leads, with the run held under a second. Figures rise whole and never count (`MOTION.md` principle 15).

**Phone:** The panel's controls usually restack into two rows. Fill them in row by row, and never centre the primary action between chips.

**Motion level:** Subtle or animated.

**When not to use it:** Services whose first action is a call or a visit. There's nothing to boot.

### 6. The camera settles on a still

**Move:** A still photograph becomes a filmed opening:
- the whole image settles from a slight zoom (1.05–1.18) to 1 while type rises over it;
- or two parts of the same photo move at different speeds, so the near band rises with a small overshoot while the sky pans.

**Why it works:** The slow settle reads as a camera coming to rest, and it says "arrival". Two layers of one plate moving apart give depth from a single image.

**How to build it:**
- Background settle: 1.2–1.8 s on the arrival curve, starting at 0–300 ms.
- Two-plate pan: longer than the single settle, because two things move. The near band starts once the pan is under way and finishes after it, with a small overshoot. Starting values, and the rules for an opening this long, are below.
- If footage plays only in one band of the photo (water, a street), mask the video to that band and keep the rest still and crisp.
- Never let a pan reveal an image edge. Extend the plate with colour sampled from it (a gradient continuing the sky, a floor colour continuing the floor).
- The headline lands after the camera, not with it.

**Starting values (s02):** start scale 1.08–1.15 to read clearly as a camera. Two values from the study sit outside the range above, which stays the default: 1.02–1.05 for a calm or serious subject, because there the frame's edge drifts by only a few dozen pixels, "felt, not seen"; and up to 1.25, only with no headline or text over the picture during the move, because at that scale "the first frame already shows under two-thirds of the plate, and beyond it the visitor meets a detail, not the place". The near band starts a third to a half into the pan and passes its resting line by 3–8% of frame height: under 3% the overshoot isn't seen, over 8% it is a bounce. Extend the plate on the revealed side by about 1.5 × the pan, the extra half covering the overshoot and tall phones.

**Phone:** Recrop for portrait first. A pan designed for 16:9 often shows nothing useful at 9:19. Halve the zoom range on phones: large scaled images stutter on weak GPUs.

**Motion level:** Subtle (the settle only) or animated (the two-plate move).

**When not to use it:** Heavy images. If the image isn't decoded, the zoom stutters. Gate it on decode (technique 1) and keep source sizes modest.

### 7. Media arrives without a black frame

**Move:** A video hero opens on a still, never on black:
- the poster is taken from frame one of the video, so "paused" and "loading" look the same;
- for a long video, the still gets a very slow push-in;
- the video takes over only when it reports that it is *playing*, not merely loaded.

**Why it works:** "Loaded" is not "playing". Waiting for real playback removes the black flash and the jump. The slow push keeps the still from looking frozen while it waits.

**How to build it:**
- Still push: a scale change of under a tenth, back and forth, over a time measured in tens of seconds. It should be too slow to see moving and just enough that the picture is not the same a few seconds later.
- On the first playing event, fade the still out over 0.4–1.2 s.
- If autoplay is refused, retry on `canplay`, when the tab becomes visible again, and on the first pointer, touch or scroll. Ignore a rejected play request silently.
- For a glow or atmosphere loop, paint a fallback first (a canvas or gradient from a small colour table). Fade the clip in over 0.8 s once ready.
- A loop is made seamless in the edit, its tail dissolved into its opening. Playing it forward then backward to hide a seam is allowed only for footage with no direction (mist, water); never for directional motion (`MOTION.md` principle 13).

**Starting values (s02):** fade still to clip over about a second when the still was drifting and the clip is at rest, since only a long dissolve hides a difference in scale. When still and clip are registered in one container, the study's value is 0.3–0.5 s, shorter than the range above (which stays the default), because "a few frames is enough, and a longer dissolve double-exposes whatever is moving". A loop under a cover starts about 0.1 s before the cover begins to clear, so it is already moving when first seen. A short twin loop of the same frame over a still scene fades in once its first frame has been presented and is never a beat of the landing; where nothing else in the picture moves and the twin's motion is slight, the fade may take 0.6–1 s, inside the range above, since there is little to double-expose and a slow fade gives the motion no visible start. Keep 0.3–0.5 s while the picture is settling or the twin moves a lot.

**Phone:** Serve a smaller file. Many phones show the painted fallback or the still only. On iOS a video shows no picture until it has been played once: the first touch can play and instantly pause it to get a frame.

**Motion level:** All levels that use video. At "none", show the still.

**When not to use it:** If bandwidth matters more than atmosphere (a rural service, a mostly-phone audience), ship the still alone.

### 8. Scene first, interface second

**Move:** For an immersive first screen (a 3D scene, a simulation, a large film), the interface waits until the scene's own opening has finished, then fades in as a second beat.

**Why it works:** The scene gets its moment unopposed, and the text arrives when the eye is ready for it.

**How to build it:**
- Listen for the scene's "intro done" signal, guarded so it runs once even if the signal fires every frame.
- Fade the interface in over 1–1.6 s.
- Cap the wait at about 2.5 s with a failsafe: the nav must never be missing for longer.

**Starting values (s02):** for an opening shot (a cover that parts, a tile that grows, a short film), the headline and support wait for the reveal, but the nav and the action are usable by 1.2 s, above or beside the cover on their own shade. In an opening longer than about 2 s, the first scroll, key, tap or click ends it and the page scrolls in the same gesture; past 3 s, add a visible skip control. Scroll is never locked. It plays once a session; a return visit gets the plain landing.

**Starting values (s08):** for a line of items, the intro takes 1.5–2 s, because items arrive in order of distance; past 2 s it delays the first throw. Spread from the centre, or front first with each item delayed 5–8% of the intro per slot so the outermost still starts in the first third. Chrome fades in over the last third. With no intro, a short hint in words teaches the input instead.

**Starting values (s20):** for a place that is the menu, the place first, then its spots, then the list and routes (each route after both its ends land), then the invitation. Spots start as the place is two-thirds in, 90–150 ms apart in list order, a study value beside `MOTION.md` choreography rule 8, so the eye is walked through the list once. Routes draw after their two ends have landed, and the invitation is last, so the entrance ends on what to do. The whole sequence takes 2–2.5 s, a study value beyond this file's 1.6–2.1 s budget, because here the drawing is the content, and no longer because the first choice waits on it; the s02 values above on ending an opening longer than about 2 s still apply.

**Phone:** The scene is usually lighter, so its intro is shorter. Keep the same order, and cap the interface wait at 1.5 s.

**Motion level:** Animated only.

**When not to use it:** If the scene's intro is long. A hidden nav is a usability cost that grows with every second.

### 9. A living element that starts after the entrance lands

**Move:** Anything that keeps moving starts only after the entrance has settled:
- an instrument in the background (a meter, a signal trace, a ticking readout);
- a physics object;
- a hero that performs its own action if the visitor doesn't.

**Why it works:** Two kinds of motion at once fight for the eye. Starting the live element 0.3–0.7 s after the last entrance beat makes it read as "and now it's alive".

**How to build it:**
- A live meter starts a beat after the last entrance step lands, inside the 0.3–0.7 s gap above, never during the entrance.
- A self-performing hero (a lid that opens, a seal that breaks) waits about 0.7 s after the intro ends, and any visitor input triggers it sooner.
- Give the live element the grammar of what it stands for. A voice comes in bursts of uneven length, a couple of seconds or so each, with short breaths of silence between them, and the level inside a burst rises and falls with the syllables. A heartbeat is two close beats and a rest. A machine cycle is regular but has stages. Time the real thing, or a recording of it, and take the pattern from that. Steady pulsing says nothing.
- Anything still moving after 5 s gets a pause control (`MOTION.md` principle 11).

**Starting values (s01):** on a product stage, idle motion and autoplay start only after the last entrance has ended.

**Starting values (s02):** an entrance into a continuous drift decelerates over 5–10% extra travel (enough to be seen arriving, not enough for an item to pass twice) and ends at the loop's own speed. The loop resumes from where the entrance reached, at the moment the last headline line lands, so entrance and idle read as one motion.

**Starting values (s08):** on a line of items, each sways about 1% of its height (0.5–2%) on its own phase, over 4–6 s, about the pace of slow breathing, starting after the last item lands.

**Starting values (s11):** for a subject that answers the pointer, the subject settles first, from a few percent oversize over about two-thirds of a 1.5–2 s total, so it is still easing as the copy lands; the hint or play control comes last. Gate on fonts and the clip's first picture, with a 3 s failsafe.

**Starting values (s19):** a large body forms in place along its own direction of flow, staggered by distance along the form, the whole arrival done within the budget above (by about 1.6–2.1 s). This is a study value beside `MOTION.md` choreography rules 2 (no uniform stagger) and 8 (cap the stagger after five or six items), because the pieces are many and small and read as one form arriving, not as separate lead elements. Each piece's fade lasts three to four times the delay between neighbours, so several are always arriving and none pops alone; it grows from 0.8–0.9 (below pops, above is not seen at tile size) with a glide shorter than the gap between pieces, so none cross. End by writing every piece's final state once, so a dropped frame cannot leave one half-arrived. Idle motion eases up from rest 0.3–0.7 s after the last piece lands.

**Phone:** Same timing. Physics and simulations run at lower counts (`TOUCH.md` §7).

**Motion level:** Animated.

**When not to use it:** When the live element doesn't stand for anything in the client's world. A pulsing dot is not life.

### 10. The entrance hands over to the scroll

**Move:** On an animated website the entrance's last frame is the first frame of the hero's scroll-linked moment. As the visitor scrolls, the entrance runs backwards in a new form: the copy leaves first, then the scene moves.

**Why it works:** The hero never feels like a finished slide. The first scroll continues the same shot.

**How to build it:**
- Copy exits on scroll with an ease-in, so it seems to be picked up and carried off (the arrival curve mirrored works), fading as it drops about a line of body text, and it is gone before any camera move starts. Text never travels with the camera.
- Or foreground items leave with the scroll at its own speed, and each one dissolves on its own schedule, by where its own centre is on the screen. Start an item's fade when its centre is between a third and a half of the screen height from the top, and finish before it gets there (about a tenth of the height short), so nothing is cut by the edge. Add blur in proportion to the opacity lost, up to 6–10 px, and apply no filter at all while the item is fully opaque. The background does not move; the following section slides over it.
- Smooth the scroll progress with a time constant of about 0.19 s so the move glides. It is still native scroll, so the scrollbar and keyboard work.

**Starting values (s03):** before a scrubbed camera move, the headline is gone by 10–25% of the scene's budget, and the picture stays parked near its first frame until it has mostly faded. Its exit reads as the camera passing it: for a forward glide, it tips back round its baseline, stopping between 45° and 70°, where the strokes thin to hairlines (sooner for a light face).

**Phone:** Native scroll only. Drop the blur on long lists of elements; use opacity and translate alone.

**Motion level:** Animated.

**When not to use it:** If the hero has no scroll-linked moment of its own, a plain scroll is better than an invented exit.

### 11. The reversible doorway

**Move:** The hero is a looping scene that contains a threshold (a screen, a window, a door, an oven, a shopfront). The first scroll or press plays a short pre-made camera move through it, and the move's last frame is the still that opens the next section. Scrolling back up at the very top plays a reverse clip that lands on the live hero again, as often as the visitor likes.

**Why it works:** Going *through* something makes scrolling feel like entering the client's world. Matching first and last frames hide every cut, and because the move can be undone, it is a feature to play with, not a toll.

**How to build it:**
- Three clips and one still, frame-matched: the loop (its first frame equals the move's first frame), the move (its last frame equals the next section's still), and a return clip (its last frame equals the loop's first frame).
- Fade the move's wrapper in over about 0.45 s, with a copy of the hero's vignette on top fading out over about 1.8 s, so the vignette dissolves instead of popping. Headline lines can part to the sides as the move starts (`motion/text-reveals.md`, technique 10).
- Triggers: a click or Enter/Space on the threshold, or the first downward scroll or swipe. Never start it on a timer; the visitor chooses.
- Scrolling during the move fast-forwards it to its last frame. A visible "Skip intro" link does the same.
- Accept "go back" (wheel up, swipe down, Home, the logo at scroll 0) only after the move has finished and the visitor has been scrolling the next section for about 0.7 s, so a sloppy flick doesn't bounce them back. The return clip can play at about 1.4× and skip its first, static second.
- Any text running inside the scene restarts with a fresh token, so an old loop never overlaps the new one.

**Phone:** The same triggers from swipes, with a smaller file for each clip. Make sure "go back" needs a deliberate pull at the very top, not the browser's own overscroll bounce. On slow connections, show the still and skip the move.

**Motion level:** Animated only.

**When not to use it:** Visitors who need the content fast (a plumber, an emergency service, a booking page). It is a lot of state: one bug here locks scrolling, so test the skip, the fast-forward and the return before anything else.

### 12. One clock

**Move:** All live motion on the first screen (entrance progress, ambient loops, smoothed scroll) is a function of one page clock and one loop.

**Why it works:** Nothing drifts out of sync. Given the same clock reading the scene always draws the same picture, so a reviewer can step it to any instant and capture it, and one switch pauses everything.

**How to build it:**
- The loop from `MOTION.md` recipe A keeps two values: intro seconds and smoothed scroll.
- Advance the clock only by drawn frame time, capped at 0.1 s. A background tab then starts the intro when it is first seen, not halfway through.

**Starting values (s02):** skip sets the clock to its end, so skipping is one line. A resize mid-opening re-measures and keeps the clock running, never restarting it. Number each play request and ignore answers from an older one, or a retry after a blocked autoplay fades the wrong layer.

**Phone:** Pause the clock when the tab is hidden or the hero is off screen.

**Motion level:** Animated.

**When not to use it:** A subtle entrance that is pure CSS doesn't need it.

## Reduced motion

- The pending marker is never set. The page paints finished: no entrance, no delays, no hidden states.
- Video: pause it (CSS can't reach a video) and show the poster, which is its first frame or its most explanatory frame. A hero clip that plays once is shown already finished, on its final frame.
- Simulations and physics: pre-run them off screen for a few seconds and draw one settled frame, redrawn on resize. The reduced version looks composed, not empty.
- Two-state stories (a city, then the room with the listings) show their states as plain settled layouts, with no tweens between them.
- A doorway move is skipped: the hero still, then the next section, as ordinary scroll.
- Keep what explains state: a 150 ms opacity change is fine. Remove travel, scale and blur.
- Listen to the preference live. If it changes mid-visit, stop what is running and show the finished state.

## Phone and performance

- Check 360, 390 and 430 wide, plus phone landscape. On a short landscape phone the entrance must not push the action below the fold. A short-height query (max-height around 500–640 px) compresses gaps and headline size.
- Use `100svh` for the hero, or a viewport height set in pixels from the window and updated only when the width changes or the height moves by more than about 120 px. The collapsing address bar then can't restart a layout. Floor stored heights at 1 px so a hidden tab can't divide by zero.
- No blur in phone entrances, or 2–5 px at most.
- Load the cold page throttled at 390 and 1440 and watch for layout shifts. Reserve sizes for media (`aspect-ratio`) and for fonts (a metric-matched fallback). Never fade something in to hide a shift.
- Autofocus an input in the hero only on a fine pointer. On a phone it pops the keyboard over the page.

## How it turns into slop

- **The stock wave:** every element fades up 24 px on the same curve, with the same 100 ms stagger, on every page. It is the most common entrance there is, and it says nothing about the client.
- **Blur plus word pull-up on the headline** as the whole idea. Fine as one verb; slop as the only one.
- **Waiting to act:** the button appears after 2 s because the headline types itself first.
- **Blank on failure:** content at opacity 0 until a script or observer runs. Test with the script blocked: the page must be whole.
- **Entrance replay:** resize the window and the hero animates again.
- **The hidden nav:** no menu until the intro finishes.
- **Scroll cues:** a bouncing chevron or "scroll to explore" under the hero.
- **Takeover:** a hero that auto-advances into the next section after a few seconds whether or not the visitor asked.

**Checks:** block scripts and reload. Throttle to slow 4G and reload cold. Resize mid-entrance. Switch reduced motion on and off mid-visit. Time when the button becomes clickable.
