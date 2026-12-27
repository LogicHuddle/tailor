# Scroll-scrubbed motion

Scroll position becomes the playhead. A piece of footage, a sequence of frames, an object's state or a block of text moves forward when the visitor scrolls down and backward when they scroll up, at the speed of their hand. Nothing plays by itself, and the visitor can stop at any frame to look.

It explains change over distance or time: a camera arriving somewhere, a thing being assembled, a material being worked, a day turning to night. Because the visitor controls time, it feels like inspecting rather than being shown.

It belongs to the **animated** level. A short, small scrub (a still that zooms out a little, a heading that fills as it passes) can sit in a **subtle** site. At the **none** level the same idea is shown as its most explanatory still, or as two or three stills side by side.

`MOTION.md` recipe E gives the basic frame-cache build and `motion/3d-and-webgl.md` ("Fake it with footage first") covers pre-rendered footage standing in for real-time 3D. This file is the full craft: measuring, preparing the asset, pacing copy against the picture, and leaving the scrub cleanly. Pinning and chapter structure are in `motion/pinned-scenes-and-scroll-stories.md`.

Related files: Study: `studies/s02-media-hero-arrival.md` (an arrival that hands over to a scrub). Study: `studies/s03-scroll-camera-move.md` (a filmed camera move driven by scroll, end to end). Study: `studies/s07-product-scroll-story.md` (a product landing at the end of a story). Study: `studies/s11-pointer-turns-footage.md` (footage seeked by the pointer). Study: `studies/s17-two-states-one-promise.md` (two conditions of one place scrubbed in time). Study: `studies/s16-one-continuous-place.md` (the washed-out rise as a join).

## When to use / when not

**Use it when:**
- the client owns, or can commission, footage with a steady camera move through their real place or around their real product (a boatyard at dawn, a kitchen during service, a pump being assembled);
- the point is a transformation that has a direction: raw to finished, closed to open, far to near, day to night;
- the visitor benefits from controlling the pace: inspecting a material, following a route, seeing how parts fit;
- the copy is three to five short statements that can each own a stretch of the footage.

**Don't use it when:**
- the visitor arrives with a task and wants facts fast (opening hours, prices, a booking form);
- the footage is stock, handheld or jumpy. A scrub magnifies every wobble, and stock says nothing about the client;
- the clip has no direction. Waves, smoke or a looping crowd look the same forwards and backwards, so scrubbing explains nothing;
- the message needs long reading; text fighting moving footage loses;
- most visitors are on slow mobile data and the clip can't be made small (see "Phone and performance").

One scrubbed scene a page is usually right: it is the signature. Other sections take cheaper scroll-linked moments (`MOTION.md` principle 6b).

## Techniques

### 1. Scroll sets a target; the loop eases toward it

**Move:** Read scroll progress as a target value from 0 to 1. Each frame, move the shown value part of the way toward it. Everything visible (the frame, the captions, the colour) is computed from the shown value.

**Why it works:** A mouse wheel moves in notches, so raw scroll arrives in steps. Easing toward a target turns the steps into a weighted glide while keeping real scroll: scrollbar, keyboard, screen reader and touch momentum still work.

**How to build it:**
- Give the scene a tall track (an element several viewport heights tall) and a stage inside it that sticks to the top at full viewport height. Progress = how far the track's top has passed the viewport top, divided by (track height − viewport height), clamped 0–1 (`MOTION.md` recipe B).
- Smooth with a time constant, not a per-frame fraction, so the feel is the same at 60 and 120 frames a second: `shown += (target − shown) × (1 − e^(−dt/τ))`. τ of about 0.1–0.2s feels weighted without lag (roughly 0.08–0.15 of the gap per frame at 60fps).
- Cap `dt` at about 0.05–0.1s so a stalled tab doesn't jump.
- Snap when the gap is tiny and stop drawing until the target changes.
- **Two values, not one.** Use the raw target for things that must feel instant (which caption is on, whether a button is clickable) and the smoothed value for the picture. Words then never lag behind the hand, and the image still glides.
- Keep a way to drive progress from a timer instead of scroll, for previews and repeatable tests.
- Never put CSS transitions on a value the loop writes every frame.

**Starting values (s03):** set the time constant by route: 100–180 ms from a cache, where smoothing is the only weight. One value from the study sits outside the range above, which stays the default: 50–90 ms when seeking live, because "the decoder adds its own delay and the two lags add up". Under 50 ms the gap between wheel events shows; past a quarter of a second the picture moves on after the hand has stopped.

**Starting values (s17):** a whole frame changing its light takes the upper half of the range, 0.15–0.2 s, because a shorter constant lets each wheel notch show as a step in brightness.

**Phone:** Native scrolling is the input; don't add a smooth-scroll library on touch. The easing still applies to what is drawn.

**Motion level:** Animated. A subtle site can use the same plumbing for one short scrub.

**When not to use it:** For a dragged object that must stick to the finger. Smoothing is for scroll and decorative pointer effects, not direct manipulation.

### 2. The asset is half the work

**Move:** Prepare the clip for seeking, not for playback, and deliver it so that seeking never waits on the network.

**Why it works:** Ordinary web video stores a full picture only every few seconds and the frames between as differences, so seeking backward forces the decoder back to the last full picture and stalls. Seeking a file still streaming is worse: each seek waits on the network. A laggy scrub is usually an encoding and delivery problem, not a code problem.

**How to build it:**
- **Shoot or render the right move.** A steady, slow camera move with a clear direction (a push in, a climb, an orbit) around a subject that stays put (technique 4). Eight to fifteen seconds is plenty for a scene of four or five screens.
- **Encode keyframe-dense.** Every frame a full picture is ideal for short clips; a full picture every two to four frames is the compromise for longer ones. 24–30 frames a second. The file will be several times larger than a normal encode, so keep the resolution honest (about 1280–1600 wide on desktop, 720p for phones and data-saving browsers).
- **Fetch the whole file first.** Download it as one blob with a streamed reader, show real progress from the byte count (cap an estimate below 100% if the server sends no length), then play from a local object URL. Seeking a local blob is near-instant.
- **Bail out on time.** If the download hasn't finished after 10–20 seconds, fall back to streaming; if nothing has decoded by then, or anything errors, reveal the page.
- **iOS needs a nudge.** Some mobile browsers won't paint a frame until playback has been started by the visitor; play and immediately pause on the first touch, wheel or key.

**Starting values (s03):** 30–55 frames per screen of travel (under about 25 steps show without blending; over about 60 only the file grows), so length = screens of travel × frames per screen. Map full progress to half a frame short of the end, since a seek to the exact end can return nothing. Put the ease in the footage or in the mapping, never in both, or each end goes dead. The first and last 2–4% of progress move nothing, so the scene is still as the pin takes hold and still again before it lets go: under 2% one trackpad tick crosses the margin, past 4% it adds to the stretch where scrolling seems to do nothing. In a rendered or live shot, the camera's position and its aim follow two paths on the same progress, so the aim can lead the eye to the destination and the last stretch can turn to face the arrival without bending the travel. A composed middle frame is passed, not stopped at: the curve has zero slope at the two ends only, carries through the middle key a speed between the two legs' averages, nearer the slower, and cannot pass its keys, since an ordinary smooth spline overshoots and a layer that dips back reads as a bounce. Record each landmark as a progress value as the shot is made, and key beats to those marks.

**Starting values (s11):** for pointer seeking, frames = arc ÷ 1–1.5° (70–100 for a look side to side, 240–360 for a full turn), since past about 2° per frame the scrub steps. The study puts a keyframe every five frames on a small crop, past the every two to four above, because the worst seek decodes one interval and that has to fit one refresh; measure on the real clip and drop to three for a large clip. The entire clip is on the device before the first scrub.

**Phone:** Ask whether the phone needs the clip at all. A still per caption (see "Reduced motion") or a short, small clip is often the better phone design. Never force a heavy download on mobile data.

**Motion level:** Animated.

**When not to use it:** When you can't control the source file (an embedded third-party video). Use stills instead.

### 3. Decode once, draw from a cache

**Move:** Don't seek a video element on every scroll. Decode the clip once into a bank of still frames, then draw the frame matching the shown progress onto a canvas.

**Why it works:** Drawing a ready frame is instant in either direction. Backward scrubbing becomes as smooth as forward, and the decoder never queues up seeks.

**How to build it:**
- **Getting the frames:** either a frame-level decoder fed from the downloaded file, or, as a fallback, play the clip muted once (it can be tiny and nearly invisible) and capture each presented frame with the video-frame callback. Store frames as compressed images (high but not maximum quality) at the width the screen needs, not the source size.
- **How many:** 90–150 frames covers a hero scrub. More frames cost memory with no visible gain once the scrub is eased.
- **Memory window for long clips:** keep a few dozen decoded frames around the playhead, decode a handful ahead in the direction of travel (more ahead than behind), limit decodes in flight to a few, and release frames far from the playhead. If the exact frame isn't ready, draw the nearest ready one at or behind the target.
- **Sub-frame blending:** draw the frame below the playhead, then the next one on top at an alpha equal to the fraction between them. Footage at 24 frames a second then scrubs without visible steps.
- **Start early:** the scene can respond once a small share of frames exists, drawing the nearest one. Before any exist, show a still identical to frame 0 (technique 7), and seek the video itself only when the target has moved by more than a frame and the decoder isn't busy.
- **Redraw only on change** of frame, blend or framing.
- **Cover the canvas:** scale the frame to cover the stage. On very wide screens, rather than cropping the subject or letterboxing, fill each side with the frame's own edge colour (averaged from its outer pixel columns) and feather the frame edge into it over a few percent of the width.

**Starting values (s03):** seek live when the encode is yours, use a cache otherwise. Blend neighbours whenever a cache is in use, and treat it as required under about 25 frames per screen. Keep one wanted frame and drop late decodes. Hold about one screen's worth of decoded frames, weighted at least two to one toward the direction of travel, since a hard fling crosses about a screen before smoothing catches up.

**Phone:** Fewer frames (half is usually fine), smaller width, and cap canvas resolution at a device pixel ratio of 2 (`TOUCH.md` §7).

**Motion level:** Animated.

**When not to use it:** For a clip that only ever plays forwards once (an intro). Play it normally.

### 4. The camera moves; the subject stays

**Move:** Shoot or render the clip as a camera move around or toward a subject that doesn't move in the frame. Place copy in whichever side of the frame is empty at that moment, and let a panel change sides as the camera swings round.

**Why it works:** Because the subject is anchored, the eye never has to re-find it, and empty space in the frame is predictable, so copy can be choreographed to land there. One continuous shot can run behind two or three sections, joining them into one walk around the thing.

**How to build it:**
- Plan the shot with the layout: list the moments where the left or right third is empty and attach a caption to each.
- **Reframe as you go:** interpolate the crop from a tight "hero" rectangle (the close-up) to a wider "full view" rectangle over the middle of the clip, on an ease-in-out. The opening reads as a portrait and the end as the whole object.
- Let the clip reach its last frame a little before the scroll ends (somewhere in the last fifth of the track) and hold it, so the final composition gets a moment of stillness.
- A short dash under the caption that fills across the caption's window shows where the visitor is in the turn.

**Starting values (s03):** in the passing family, lay copy in mirrored blocks either side of the subject's line, with a channel of its widest extent plus a gutter each side, usually a tenth to a fifth of the frame width. Anchor the cover crop on the subject's line, so a narrowing window eats empty ground and keeps the subject.

**Phone:** Portrait crops lose the empty side. Either put captions below the stage instead of over it, or prepare a portrait version of the shot with the empty space above or below the subject.

**Motion level:** Animated.

**When not to use it:** When there isn't one hero object (a service, a team, a range of twenty products).

### 5. One message at a time: the cue table

**Move:** Give each caption its own slice of the scroll, with deliberate empty gaps between slices where only the footage plays.

**Why it works:** Two captions on screen at once compete, and copy over moving footage is already hard to read. In the gaps, the footage carries the transition between ideas.

**How to build it:**
- Write a small table: for each caption, the progress where it starts fading in, is fully in, starts fading out and is gone. Leave gaps of 10–15% of the track between captions.
- Ramp with smoothstep and combine: `opacity = enter × (1 − leave)`. Let each caption drift a short distance (roughly 15–40px) against the scroll, travelling further out than in, so it feels like passing it.
- The first caption is fully visible at progress 0 (no fade-in: the scene must read before anyone scrolls). The last one never fades out.
- A caption accepts clicks only once it is mostly visible, so invisible buttons can't be hit.
- Lines inside a caption can rise out of masks in proportion to its opacity, with each line offset a little more than the one above.

**Phone:** Same table on the same progress; captions are shorter (one sentence each) and sit in a band that doesn't cover the subject.

**Motion level:** Animated; at the subtle level, a single caption with a single fade.

**When not to use it:** When each message is a paragraph. Give those their own section after the scene.

### 6. The knee: copy gets the calm part, the finale plays alone

**Move:** Map scroll to the clip in two parts. While copy is on screen, stretch the quiet first portion of the clip across it. Once the last caption has left, play the dramatic remainder.

**Why it works:** Good camera moves end on a climax: a door opening, a valley falling away below, the whole building revealed. If the climax plays under a caption, one of them is wasted. Splitting the mapping lets copy and spectacle take turns.

**How to build it:**
- Measure where the last caption leaves (its bottom edge in the track, or its cue-table end). The knee is that point as a fraction of the whole track.
- Before the knee, map scroll to the first part of the clip (somewhere between a third and a half, at a natural calm moment); after it, map the rest.
- Add roughly half a screen to a screen of track after the last caption so the finale has room.
- Measure the knee from the content, not by hand, so it stays right when copy changes length.

**Starting values (s03):** the finale runs three to five times faster per screen than the stretch under copy, on half a screen to a screen alone. Under twice as fast the change of gear goes unnoticed; past about six times, one wheel notch skips more frames than smoothing can hide.

**Phone:** The same, measured from the phone layout's own caption positions.

**Motion level:** Animated.

**When not to use it:** When the footage has no natural break between "travel" and "arrival".

### 7. Start on a sharper still, then swap

**Move:** Open the scene on a high-quality still that matches frame 0 exactly. Switch to the canvas only when the first frame is ready, and do the switch while something else draws the eye.

**Why it works:** The first screen paints immediately at full quality, the visitor never sees a black frame, and a swap on an identical frame, under cover of a headline leaving, is invisible.

**How to build it:**
- Export frame 0 as a sharp still (it can be better than the video's frame 0, since video compression softens it). Use it as the poster and as the first paint.
- If the opening composition layers a cut-out of the main subject in front of the headline, keep that cut-out on top during the swap so the eye stays on it.
- Fade the still into the canvas over a fraction of a second while the opening headline is leaving, and only then let the scrub move.

**Starting values (s02):** when an arrival hands over to a scrub, the dissolve finishes with the clip parked on frame 0 before scroll may move it.

**Starting values (s03):** hand over inside the departure share while the picture is parked: tie the dissolve to progress so it reverses, or, when the canvas takes over on readiness, cross-fade over 0.2–0.4 s, long enough not to flash and short enough to finish before a scroll moves the picture.

**Starting values (s11):** for footage seeked by the pointer, the rest pose is a frame of the clip. The clip stays invisible until its first seek completes, then fades in over about 0.4 s (about 0.25 s when no still lies beneath), since a cut flashes and much past half a second a moving visitor meets a half-visible subject.

**Phone:** The still may be the whole phone version.

**Motion level:** Animated; the still alone serves none and subtle.

**When not to use it:** Never skip the still; the only choice is whether anything replaces it.

### 8. Contrast by knowing the footage

**Move:** Instead of a dark veil over the whole clip, solve legibility at the moments and places where text sits: flip the text colour at the point in the scroll where the footage darkens, or shade only where text lives.

**Why it works:** Scrubbed footage changes brightness as it plays. A uniform scrim dulls the whole film to protect one sentence. Because you know exactly which frame is behind each caption, contrast can be designed per caption.

**How to build it:**
- Sample the footage's brightness behind each caption across its window (once, while building the cache). Choose ink colour per caption, and switch nav colour at the same progress if the nav sits over the film.
- Over bright footage on a light page, use a light veil only at top and bottom (where header and footer live) plus a soft vignette, with a faint noise layer to stop banding in flat washes.
- Soft text shadows (large blur, low opacity) carry type over busy patches better than a box.

**Starting values (s03):** take the lightest tool that works per message: flip the ink; then edge bands that fade out before they reach the subject; then a soft shape in colours sampled from the scene, timed to the message's ramp. Prove each against the darkest and lightest frame in its window, on the desktop and phone crops.

**Phone:** Phone crops show a different part of the frame. Re-check every caption against the phone crop; a slightly stronger veil on small screens is normal.

**Motion level:** All levels; this is how the still version stays readable too.

**When not to use it:** If the footage varies wildly inside one caption's window, fall back to a local shade behind the text (`sections/03-hero-media-and-legibility.md`, "Shade where the words are").

### 9. One constant object, changing state

**Move:** For a lifecycle or a sequence of stages (a fruit ripening, a building through its renovation, a product through its versions), keep one object the same size and place, and change only its surface or state as the visitor scrubs.

**Why it works:** If the object stays put, every difference reads as a change of state, not of subject. The page can be almost empty: the object, a two-line caption (when, and what changed) and a thin timeline.

**How to build it:**
- Define each stage as a set of parameters (colours, texture amount, shape details), not separate images. The live state eases quickly toward the target stage, landing within a few tenths of a second.
- **Make input feel physical:** each scroll or drag adds a little quickly decaying momentum to the object (a spin or a wobble); crossing a stage adds an extra kick. The smallest input gets a visible reaction on the same frame.
- **A timeline that previews:** a ruler of fine ticks with a stage on every few ticks, so there is in-between resolution. Under a fine pointer, a narrow bell of taller, brighter ticks follows the pointer, showing where a click will land; the current position stands tallest. Make the ruler a real slider: focusable, arrow keys step one stage, value text names the stage.
- Captions crossfade with a small blur, old line stacked under the new in a fixed-height box so nothing jumps. Keep the background clean around the object.

**Starting values (s17):** for two conditions of one place, 1.25–2 viewport heights for the whole change, so one wheel notch moves the value by about a twentieth and any halfway state can be held. The first quarter of the distance gives no more than a tenth of the change, so the page rests in its first state before it turns; anything that belongs only to the second state arrives in the last third.

**Phone:** Native scroll drives it; the ruler becomes a full-width slider with at least 44px of touch height. Don't take over the whole page's touch input unless the scene is the whole page (`TOUCH.md` §2).

**Motion level:** Animated. At subtle, the stages change on tap or step with a crossfade.

**When not to use it:** When each stage needs a paragraph, or the stages are genuinely different things.

### 10. Reading paced by scroll

**Move:** In a short statement, each character (or word) starts dim and brightens in order as the section passes through the viewport, with several characters mid-change at once so the front is soft.

**Why it works:** The brightening edge is a reading pacer: the eye follows it, and the visitor's scroll "writes" the sentence.

**How to build it:**
- Measure progress from when the section's top is low in the viewport to when its bottom is still well above the fold, so the reveal completes while the text is comfortably on screen.
- Give each character its own window around `index / count`, starting slightly before and ending slightly after; a window of a tenth to a fifth of the range gives a soft front. The full formula is `MOTION.md` recipe D; `motion/text-reveals.md` ("The scroll-lit statement") has the variations.
- **Start brighter than you think.** A resting opacity of 0.2–0.3 keeps unlit text readable for anyone who stops halfway; much lower does not.
- Hold each character's space with an invisible copy so layout never shifts, keep words unbreakable, and expose the whole sentence as one string to assistive technology.

**Phone:** Works unchanged with native scroll. Shorten the statement if it wraps to more than five or six lines at 360px.

**Motion level:** Animated; subtle sites can light by word rather than by letter.

**When not to use it:** Paragraphs, legal text, anything essential that must be read at rest.

### 11. Scrub the tone, not just the time

**Move:** Apply one rendering rule to every image on the page (brightness becomes line thickness, halftone dot size, stitch length, pixel blocks), then animate the rule's levels with scroll so each image draws itself in as it arrives.

**Why it works:** One rule turns mixed photos and clips into one visual language, a signature as strong as a typeface. Animating the levels (from "draws nothing" to the final setting) gives every image a free draw-in that is reversible and tied to scroll.

**How to build it:**
- Average the source down so each cell reads one tone, then draw one mark per cell sized from the tone. Drop near-empty and isolated cells so edges stay clean.
- Tween black point and white point from a setting that draws nothing to the final one over the image's scroll window.
- The same rule can draw section transitions: a band of marks in the next section's colour that thickens toward the bottom until solid, so the colour change becomes part of the art.
- Render only while an image is near the viewport; cap pixel ratio around 1.5; share one video element per source across canvases.

**Phone:** Fewer, larger cells, or the final still with no draw-in.

**Motion level:** Animated; the static rule itself works at none.

**When not to use it:** When photographic truth is the point (food, property, a portfolio a client buys from): the rule hides detail.

### 12. The product travels into its place

**Move:** Scroll carries an object from the promise scene into a reserved empty spot in a photograph of where it belongs (a lamp onto the empty side table, a bottle onto the restaurant's shelf, a part into the machine). The benefit headline appears only when it lands.

**Why it works:** Scroll becomes cause and effect: the visitor delivers the product. The empty spot creates tension the landing resolves, and the line arriving rewards finishing.

**How to build it:**
- Store the landing spot in image coordinates (0–1) and map it through the cover-fit maths to page pixels on every resize; naive percentages drift as the crop changes.
- If the object crosses a gutter between two panels, draw it twice (one copy clipped inside each panel) from the same page coordinates. It then seems to pass behind the page surface in the gutter.
- A small idle motion at rest says something will happen; fade it out early in the scroll so it doesn't fight the scrub.
- Frames of the object itself (opening mid-journey, closing before landing) can show a feature in passing.
- A variation: scattered pieces fly one by one into their container, which closes and later opens to show its contents, explaining count better than a list.

**Starting values (s07):** align the contact point (the base, or the part that is gripped) to the target, never the image centre. Landing copy turns on at a threshold near the end of the path and off a little below it, so it can't flicker, and rises about one line over most of a second, slower than feedback because it is a reward. Idle motion is scaled to nothing within the first tenth of the first beat.

**Phone:** Shorter path, usually vertical; landing spot from the phone crop of the photo.

**Motion level:** Animated.

**When not to use it:** Services with no object; photographs without a believable empty spot.

### 13. Light as the story arc

**Move:** A fixed backdrop of a few stacked, aligned layers (the place by day, a quiet neutral, the place at night, or before and after) crossfaded by the page's scroll position. The arc of the page (arrive, work, close) is told by light.

**Why it works:** Scroll becomes time of day, reversible and self-explanatory. A neutral middle keeps dense sections readable; returning to the scene for the closing action bookends the page.

**How to build it:**
- Images must be pixel-aligned (shot from a tripod, or two renders of one scene). Correct any measured offset before blending.
- Drive the mix from a lookup table on page progress, smoothed with a critically damped spring or the time-constant lerp.
- A fake camera tilt can come with it: shift columns of the image upward by an amount growing with distance from the centre, so verticals stay vertical while perspective lines appear to rotate.
- Size the plate for the worst frame of the whole animation, so no frame shows its edge.

**Phone:** Same idea on a portrait crop; the neutral layer may simply be the page colour.

**Motion level:** Animated; subtle as a single crossfade between two sections.

**When not to use it:** Without genuinely aligned sources. A visible double image looks like an error.

### 14. The pointer as playhead (desktop only)

**Move:** A clip that never plays by itself; horizontal pointer travel scrubs it forward and back (a head turning toward you, an object rotating, a door swinging).

**Why it works:** The subject seems to respond to the visitor at almost no runtime cost, with the same asset discipline as scroll scrubbing.

**How to build it:** See `motion/pointer-reactive.md`, "The pointer scrubs real footage". Add pointer travel (as a fraction of the window width, times most of the clip's duration) to the target time, clamp, and seek only when the previous seek has finished.

**Starting values (s11):** by travel, use 0.08–0.12° per pixel for hover (above that the subject twitches whenever the visitor reaches for a link) and check that a full-width sweep covers a little under the whole clip. A sweep clamps; a full turn wraps. Re-anchor when the pointer leaves the page, the window loses focus or the tab hides, so the first movement after only sets a reference. By place, the active band is the stage minus edge margins as wide as the chrome pinned there, at least a tenth a side, so reaching for the navigation never turns the subject. The wheel stays with the page. Tie the rest frame to the centre of the band wherever it falls in the clip, and map each side separately (one margin to the centre covers the frames before it, the centre to the other margin those after), since a filmed turn rarely passes face-on at its midpoint; if one side holds under half the frames of the other, re-shoot. While the idle writes the target, follow it with a time constant of 0.4–0.5 s so unprompted motion stays calm, returning to the hand's value in the same frame a hand arrives.

**Phone:** No pointer: drive the same clip from scroll progress through the section, or autoplay it once and stop on its best frame.

**Motion level:** Subtle when ambient, animated when it is the signature.

**When not to use it:** Clips not encoded keyframe-dense; footage with no clear left-right motion.

### 15. Media rising washed out to full colour

**Move:** A photo or clip rises into place with its block while it comes up from washed out to full colour and opens from an inset to its full width. One progress value drives all three, so it reads as one move: the picture arriving.

**Why it works:** Colour arriving says "this is coming into view now". Tied to the rise and the width, it gives the eye one object to follow, and the media carries the motion while the text beside it stays still. It reverses with scroll, so it is a block move (`wash` in `MOTION.md`, "Block moves"), not the stock fade-up.

**How to build it:**
- **One progress per block:** remap `MOTION.md` recipe B's progress to this stretch, from the media's top entering the bottom of the viewport to its top reaching about 40% up from the bottom. It is finished before the visitor looks at it in the middle of the screen, so nobody studies the washed-out state.
- **Colour:** opacity from about 0.4 to 1 over the page ground, which washes the picture toward the page colour; or `saturate()` from about 0.2 to 1 on desktop. Below about 0.3 opacity it reads as a broken image, and a fade should end gone or stay above about 0.2 anyway (`MOTION.md`, "The interaction layer").
- **Width:** from a starting width of about 85–92% of the full width (an inset of 4–7.5% a side) to the full width, with `clip-path: inset()` and the card's corner radius easing to the full-width radius. Less inset than that doesn't read as a change; more and the layout seems to jump.
- **Rise:** a short one, a tenth of a screen or less, on the same progress.
- Linear in progress, since the scroll is the easing; the loop's smoothing does the rest.
- **The finished state is the default.** Start states sit behind the motion marker set before first paint (`motion/page-load-and-intro.md` technique 1), so with no script the media is in full colour at full width.
- A clip plays only once it is at full colour and in view.
- Text never sits on the media while it is washed out; captions sit beside it or below.

**Starting values (s16, as a join):** the inset is the page's own side margin, inside 4–7.5% a side, so the card lines up with the column above and enters as part of its layout. The ground beside the card is the upper block's, carried down behind it: a third colour in the gutters is a seam. Clip with a mask and never resize the box, so nothing reflows. Never two widths changing at one join, or the page seems to breathe. `wash` finishes with the width on the join's one progress, so the colour, the width and the rise land together.

**Phone:** Opacity only (no `saturate()`, which costs on large layers), a smaller inset or none when the media is already near full width, and a shorter range.

**Motion level:** Animated. Under reduced motion the media is in full colour at full width, with no rise.

**When not to use it:**
- On every image of the page: it becomes the stock reveal in another colour.
- Logos, maps, diagrams, screenshots or images with words in them: washed out, they read as disabled.
- Media the visitor compares side by side, or where the true colour is the point at first look (a paint, a fabric, a dish).

## Reduced motion

Split the scene's motion into two kinds and treat them differently.

- **Ambient motion** (idle bobs, drifting grain, autoplay steps, smoothing inertia, parallax drift): remove it.
- **Visitor-driven motion** (the frame following the scroll, the caption the visitor scrolled to): keep the *state*, drop the *travel*. Concretely:
  - Don't build the frame cache at all. Show one designed still per caption (the clip's most explanatory frame for that message) and switch between them instantly, or with a short opacity change, at each cue.
  - Turn smoothing off: the shown value equals the target.
  - Scroll-lit text shows fully lit.
  - A tall track built for travel becomes a normal-height section: the stills and captions stacked as a plain sequence.
- Under reduced motion, a scene of composed states shows two or three settled states (the opening, the key middle state, the end) rather than every frame.
- Re-check the preference when it changes (`MOTION.md` recipe G); don't read it once at load.

The idea must still read: which three stills best tell the story? Choose them while planning the shot, not afterwards.

## Phone and performance

- **Decide per scene whether the phone gets the scrub.** In order of preference: the same scrub with a 720p asset and about half the frames; a still per caption, stacked; one short clip played once with a poster. Respect the data-saving signal by sending the small file or stills.
- **Shorter tracks on phones.** A thumb flick covers a lot of distance. A scene that is five screens on desktop is usually three on a phone (`TOUCH.md` §3).
- **Never hijack touch scrolling** to make the scrub feel smoother. The easing on the drawn value is enough.
- **Canvas:** device pixel ratio capped at 2 (1.5 for heavy shaders); draw only when something changed; pause the loop when the scene is off screen or the tab is hidden.
- **Memory:** release decoded frames far from the playhead; don't hold more than a few dozen full-size bitmaps.
- **Sticky needs a scrollable ancestor chain.** Never put `overflow: hidden` on the body or on the track's ancestors; clip on `html` if you must.
- **Fail open.** If the download, decoder or WebGL fails, or nothing is ready after a few seconds, the page shows the stills and every caption. Content must never stay hidden waiting for script.
- **Test:** scroll the scene in a real browser at 4× CPU slowdown, scroll backward fast, stop mid-caption, resize mid-scene, and repeat on a real phone in portrait and landscape.

## How it turns into slop

The stock version: a stock drone clip scrubbed behind a centred white headline, a dark veil over everything, three captions saying "Innovation. Precision. Trust.", a "scroll to explore" mouse icon, a dozen screens before anything useful, a huge file that stutters backward, and a phone that gets the same thing at a crawl.

Checks that catch it:

- **The footage test:** is the clip of the client's own place, product or process? Would it work unchanged for a competitor? If yes, it is decoration.
- **The direction test:** does scrubbing backward show the change undoing (assembled → parts, near → far, night → day)? If backward looks the same as forward, the scrub explains nothing.
- **The length test:** count screens of scroll in the scene. More than about five on desktop for a hero needs a reason the visitor would agree with.
- **One message at a time:** at any progress, is more than one caption readable? Fix the cue table.
- **The stutter test:** scrub backward quickly on a mid-range laptop. Any hitch means the asset or the cache is wrong, not the easing.
- **The first-frame test:** reload on a throttled connection. Is there a black or blank stage at any point? There should be a still from the first paint.
- **The stopped-reader test:** stop at random progress points. Is every visible word readable, and is the frame a composition, not a smear between two?
- **The phone test:** does the phone get a designed version (smaller asset, stills, or a short clip), or the desktop scene squeezed?
- **The reduced-motion test:** with motion reduced, do the stills tell the same story in the same order?
