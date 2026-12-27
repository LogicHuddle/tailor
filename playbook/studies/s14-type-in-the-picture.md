# s14: Type in the picture: the name behind, between or in front of the subject

## 1. The idea

The name and the subject occupy one space, so the visitor reads the word as part of the place or the thing itself, and reads the subject as solid, because something real is standing in front of something else.

## 2. How the parts fit

There are six parts.

- **The word** is one name or one short word at poster size. It is real text in a real heading.
- **The occluder** is whatever stands in front of part of the word: the subject, or a nearer part of its scene.
- **The crossing** is the line where the occluder's edge meets the letters. It is the whole effect, and it is designed, not left to the crop.
- **The lock** ties the word to a feature of the picture (the occluder's top edge, a ground line), so the crossing lands in the same place on every screen.
- **The readable line** is whatever the visitor must read in full: the message, the action. It is the top layer: no part of the picture overlaps it or crops it.
- **The plain text underneath** is the heading a screen reader, a search engine and a selecting pointer get, whatever the picture layer does to its copy.

What breaks when a part is missing: without the occluder the word is a large headline on a photo. Without a designed crossing the subject covers the letters that identify the word, or misses the word on a tall screen. Without the lock the overlap holds at one window size and drifts at every other. Without a readable line in front, the page has traded its message for a texture. Without the plain text, the name exists only as pixels.

**What this study covers, and what it leaves to others.** It adds what `sections/03-hero-media-and-legibility.md` ("Subject in front of the title") and `styles/kinetic-type-poster.md` ("The subject in front of its own name") leave open: which depth position to pick, where the crossing goes, how to lock it, and how to get an occluder without hand-cutting one. It does not restate these:

- Fitting a name to a width, the gap for a two-word name, the contact shadow, the sequence guard for stale updates and the gate with its failsafe: `studies/s01-variant-stage-retint.md`.
- Registered layers in one moving container, where each layer scales from, layers that weren't produced as a set, the gate's deadline and the letter cascade at poster size: `studies/s02-media-hero-arrival.md`.
- Covering the middle of the word and never its ends, the bottom-anchored subject and occluders that ignore the pointer: the poster style section named above.
- A second line anchored to the word's box: the sections/03 layout named above.
- One label for split letters, refitting after fonts and on a change of width, and the height cap for a fitted word on a phone held sideways: `motion/text-reveals.md` §2 and "Phone and performance".
- How a drifting row is made and stopped (the doubled content, the masked ends, pausing on hover and on focus, the pause control): `motion/ambient-and-loops.md` §9 and `motion/carousels-and-sliders.md` §16. This study adds what changes when the drifting row is the name and a subject stands in front of it.
- A word that parts at a letter gap into a window on the picture: `styles/kinetic-type-poster.md`, "The name that opens". A second state painted along the pointer's trail over the same subject: `studies/s17-two-states-one-promise.md`.

**Which crossing rule applies.** The windows below (20–40% of cap height on a landscape screen, 5–15% on a phone) are for a word in a picture: a photograph, footage or a layered scene. On s01's stage, where a product stands over its name on a flat room, s01's own values apply, including its phone crossing.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Pick the depth position by what the word must say: behind the subject, between far and near parts of a scene, split so the object stands inside the name, or set on the subject's own surface | Each position makes a different claim. Behind says "this is the thing called this". Between says "the name stands in this place". Split, with a word in front of the base, gives the object something to stand behind, as a counter or a ledge would, so it reads as resting there. On the surface says "this belongs to them". Choosing by claim stops the layering being a trick applied to any photo. |
| The occluder crosses the lower part of the letters, not the top | Letters are identified mostly by their upper halves. Cover the bottoms and the word still reads at a glance; cover the tops and it becomes a puzzle. A low crossing also matches how things stand: what is near us rises from the bottom of the view. |
| The crossing has a window, and every frame stays inside it | Too shallow and the overlap looks like an accident of the crop; too deep and the word is lost. A window, not a single value, is what lets the same rule govern the resting frame, the phone crop and every frame of scroll or pointer movement. |
| The word is locked to a recorded feature of the picture, not to the viewport | The overlap is a relationship between two things. Positioning each against the screen means every crop changes the relationship. Positioning the word against the feature means the crop can change and the crossing cannot. |
| Word size is the smaller of two ceilings, and the result must pass one test | One ceiling keeps the ends of the word on the screen, the other keeps the capitals out of the nav; the smaller is safe on every screen shape. The test asks whether the word is still wide enough to show round the occluder. A ceiling can be met by shrinking; the test cannot, so failing it changes the composition instead of the size. |
| Whatever must be read in full sits in front of every layer | A line the occluder can cut will be cut at some size. With the giant word carrying scale and a small uncut line carrying meaning, nothing the visitor needs depends on the crop. |
| Get the occluder from the cheapest honest property of the asset: a simple silhouette, a flat ground, a keyed backdrop, or draw order inside a rendered scene | A hand-cut mask is the expensive part and the part that fails at the edges. Matching the method to what the asset already is makes the move affordable for a small client, and each method's condition says plainly when the move is not available. |
| The edge of the occluder is treated for its new neighbour | A cut-out carries a rim of the ground it was cut from. Against its own photo the rim is invisible; in front of a bright letter it shows as a halo and the subject becomes a sticker. |
| The word takes one quiet tone when it is scenery, and text contrast only when it is the message | A backdrop word that shouts competes with the subject it was meant to frame. A quiet tone lets the subject win the first look and the word the second. The message then needs real contrast elsewhere in the same screen. |
| The occluder arrives last and is seen crossing the letters | Seeing the overlap being made is the proof of depth: for a moment the word is whole, then something passes in front of it. If everything arrives together, the composition reads as one flat image. |
| The word stays live text wherever the method allows, and where it cannot, the heading in the markup is the word | Blends, clips and stacking leave the letters selectable, translatable and readable by machines. Only a word painted into a scene loses that, so only then does a hidden heading stand in, and it stands in from first paint. |
| A word that drifts is crossed in time, not in place | A still word must keep its identifying parts uncovered for good, so its crossing is shallow and chosen. A drifting word shows every letter whole before it goes behind the subject and whole again after, so the occluder may cover the full height and the reader carries the letter across the gap. The limit moves from depth to width and pace: enough letters open at once to form a word, passing slowly enough to be read. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved for a reason.

### Choosing the position

- **Behind the subject.** Use when the subject has a clean silhouette and the word is its name. Needs the least: ground, word, subject.
- **Behind, drifting.** Use when the subject is too wide or too central for a chosen crossing (a portrait that fills the middle of the frame), or when the name is two words or a short phrase that will not fit the width at poster size. The word then never has to fit: it passes. It is scenery by definition, so the name is also stated as still text in the same screen. Values are under "A word that drifts behind" below.
- **Between parts of a scene.** Use for a place or a setting whose picture has real distance in it. The word sits above the farthest plane and below every nearer one. The nearer the plane, the more of the word it may cover: the nearest does the designed crossing, and anything between it and the word only meets the baseline (see the far-plane contact below). One near plane is enough.
- **Split.** Use for an object with a base and a two-word name. The first word goes behind; the second sits in front of the base. It must not reach the part of the object a buyer would check before buying.
- **Inside a rendered scene.** Use only when the object is transparent or reflective and the bending of the letters is the point (`styles/kinetic-type-poster.md`, "Content that passes behind the pinned product").
- **On the subject's surface.** The name sits on a plain, flat, front-facing area of the subject as a small plate or label, fixed in picture coordinates so it moves with the surface. Keep it under a third of the surface's visible width: wider and the surface stops reading as a surface and becomes a background for a logo. Never on skin or a face, never across the detail that identifies the subject, never on a surface that moves in footage (`sections/03-hero-media-and-legibility.md`, "Interface placed on the footage"), and never drawn as signage or a mark on a real place or product that doesn't carry one; that is an invented fact.
- **No separable subject.** Don't fake the layers. Put the picture inside the line of type instead: a small image standing where a word would stand, between the cap height and the full line height tall (shorter than the capitals reads as a bullet; taller than the line pushes the lines apart), or one word set as a window, a tight frame round the word showing a calm piece of the picture that still holds text contrast.

### The crossing

- **Depth: 20–40% of the cap height on a landscape screen.** Under 20% it looks like an accident of the crop. Past 40% it reaches the upper halves of the letters. Rest near the middle of the window when anything will move, so there is room each way. Move toward 20% for an unfamiliar word or a face whose letters differ little; toward 40% for a short, known name.
- **Which letters.** The poster style gives the rule for ends and middle. Within the middle, prefer repeated and round letters, and avoid any letter whose identity is in its lower half. Nudge the word sideways by up to half a letter width to land the occluder on the right letters; the composition tolerates that better than a hidden key letter.
- **A far plane's contact.** A plane between the word and the nearest occluder meets the baseline and rises no further than about 5% of the cap height into the letters. That is about the stem width of a heavy display face, so contact is visible and no stroke loses a part that distinguishes it; for a light face, contact only.
- **Edges of the frame.** A scenery word may run off the sides by up to half a letter each, or drop below the bottom edge by up to a third of its height. A word too large to fit reads as scale without costing size. Never crop a word that is the only place the name appears.
- **A seated base.** Where no occluder reaches part of the baseline and the ground beneath it is one continuous tone (a floor, a backdrop), the word's fill may fade toward its baseline so the letters seem to stand in the ground instead of on top of it. Keep full strength through the upper half, because the upper halves carry the reading, and fall to about a third of full strength at the baseline (a quarter to a half): lower and the baseline vanishes and the word floats; higher and nothing seats. It is one colour fading in strength, never a second colour (`COLOR.md` Step 5 lists gradient headlines as a cliché). It is for a scenery word only: on a word that states the name, the faded baseline, composited on the ground, must still hold 3:1, which usually leaves no visible fade.
- **Length.** The move weakens past about ten letters. Fitted to a phone's width, a ten-letter word in a heavy face has capitals of roughly 40 px, so even the full window is a crossing of a few pixels and can no longer be placed on chosen letters.

### A word that drifts behind

- **The band.** The word runs in one horizontal band and the subject crosses it at any depth up to the full cap height. Put the band where the subject is narrowest for its height (neck and shoulders, the neck of a bottle, a roofline), never across a face: a face under moving letters loses the first look to the letters. Cap height a sixth to a quarter of the stage height: large enough to be scenery, small enough for the limit under Stopping.
- **The open run.** On the wider open side of the subject, at least four letters are in view at once. Fewer and the eye gets shapes going past, not a word. This replaces the three-times test for a drifting word. If the run fails, shrink the band until it passes or let the word pass clear above the subject.
- **Pace: a quarter to half a cap height a second.** A letter in a heavy face is about one cap height wide, so each takes two to four seconds to pass a point. Take the slow end for an unfamiliar name or a wide open run; the fast end for a short, known one. Faster and the word pulls the eye off the subject for good; slower and it reads as a still word that is misplaced. The pace is the value, not the cycle: a period of about eight to sixteen letters lands inside the library's 20–40 s, and outside that the pace is kept and the cycle differs.
- **The repeat.** One period is the phrase plus a gap of about one letter width, with a separator if the phrase is a full name, so repeats read as the name said again and not as one run of letters. Sizes come from the stage unit, so the period scales with the picture and the seam never shows. Ends are not masked: the word runs off the stage edges.
- **Constant speed, one direction,** against the reading direction (leftward for left-to-right scripts), so each word's first letter arrives first.
- **One mover in the stack.** When a layer of type drifts, every other layer of type is still, and a moving row in front means a still word behind. Two drifting layers at different depths give the eye no resting plane and the subject between them stops reading as solid.
- **A moving row in front.** A row of the client's real pictures may pass in front of the subject instead, made and paused as the library's marquee is. What this study adds: it never covers the face or the line where the subject crosses the word, because that line is the depth cue. On hover or focus it eases to a full stop and back (0.2–0.4 s: long enough to be seen slowing, short enough to answer the pointer); slowing without stopping is not a pause.
- **Stopping.** A drifting word runs for longer than five seconds, so it has the visible pause control `MOTION.md` principle 11 asks for: a labelled button in the page's own interface style that shows its pressed state and stops the word, any footage and any figure loop together (`motion/ambient-and-loops.md`, one clock). It also stops when the tab is hidden. It stops while the hero is off screen. Only the band moves: ground and subject are still, and the band stays under a third of the screen height, so it is never a full-view moving background. Hover on the band eases it to a full stop as the row in front does; it holds nothing focusable.
- **What machines read.** Every repeat is hidden from assistive technology. The heading in the markup states the name once.

### The lock

- **One stage, one ratio.** Every picture layer shares one covering box (s02). The word lives in that box or is placed from it, and its sizes are shares of the stage width, so type scales and crops with the picture.
- **The feature.** Record the height of the edge the word must meet as a fraction of the reference frame. Convert it to a screen position with the same scale and offset the picture uses. Set the baseline below that edge by the chosen crossing depth.
- **The subject's axis.** Horizontally, the word follows where the subject is on screen. When a focal point re-aims the crop, the word moves with the subject, not with the middle of the box, so the chosen letters stay crossed.
- **Size: the smaller of two ceilings, then one test.**
  1. *On the screen.* Width no more than the viewport less the page's own gutter each side, so the end letters sit on the same margin as everything else. A scenery word that is meant to bleed skips this ceiling.
  2. *Under the nav.* Cap height no more than the distance from the nav's lower edge to the baseline, less a clearance equal to the nav's own top margin, so the gap above the word matches the gap above the nav.
  3. *The test: clear of the occluder.* The resulting word must be at least three times as wide as the occluder where it crosses, so two thirds or more of the word shows (s01's quarter-to-a-third cover, turned round). If it fails, don't enlarge the word past a ceiling; the Phone composition applies.
  Turn the smaller ceiling into a font size from the measured ink box, as the library describes.
- **Make the box match the letters.** Measure the ink box and cap height, or set the line height near the face's own cap ratio so the top of the box is the top of the capitals. A position written against a box with hidden air above the letters is never where it looks.
- **Fit to the part of the stage that shows.** A covering stage is cut at the sides on a narrow window, so a word sized to the whole stage loses its ends. Work out the stage's visible left and right edges in stage units from its own scale and offset, bring each in by a small margin, and fit the word to that span. Set the margin as a distance on screen and convert it to stage units through the scale, so the gap the visitor sees does not grow and shrink with the stage. Anything else that must stay in view (a front word, a hanging thing) is placed from the same two edges.
- **Fit by size, never by stretching the letters.** Reach the span by font size first, up to the cap-height ceiling, then by tracking (up to about +0.03em; past that a heavy word reads as spaced letters). If the span is still wider than the word, the word stays narrower and centres on the subject's axis. `TYPE.md` allows compressing and forbids stretching: widened glyphs fatten their vertical strokes against their horizontals, and at poster size that is the first thing seen. A per-letter correction that widens is stretching too; an optical compress is `TYPE.md`'s, and lives on the fit wrapper.
- **Type on the contained unit** (`sections/05-hero-composition-and-scaling.md`, "Cover plate, contained foreground"), pinned to whichever edge each piece belongs to: the two scales agree only at the reference shape, so the crossing drifts as the window leaves it. Check the crossing at the widest and the tallest shapes the layout serves, and hand over to the phone composition where it leaves its window. A drifting word tolerates this drift best, since it has no chosen letters.
- **Transforms stay apart.** The fit lives on one wrapper and the entrance on an inner one, so an entrance can never overwrite the fit (`TYPE.md`, "Type in motion").
- **When to fit.** After the font is ready and on a change of width (`motion/text-reveals.md`, "Phone and performance"), with s01's sequence guard so a late measurement can't overwrite a newer one. The word stays hidden until its first fit and is released by the page's gate and its failsafe (s01, s02); it has no timer of its own.

### Getting the occluder without a hand-cut mask

Pick by the asset. Each method has a condition; if it isn't met, use a produced cut-out or drop the move.

- **A traced silhouette over a second copy of the photo.** For a subject with straight or simple edges. Lay a second copy of the same picture above the word and clip it to a polygon in picture coordinates, with one point per corner of the silhouette. Where the subject has a soft part (hair, foliage, a lit edge), add a blurred patch to the mask there, about 1% of the stage width, so the edge dissolves instead of ending in a line.
- **A band mask on an existing cut-out.** When a cut-out holds more than the occluder, mask it to the band that holds the subject, with feathered ends 2–3% of the stage wide. Only the wanted shape then crosses the word.
- **A blend on a flat ground.** A darken blend shows whichever of two pixels is darker. On a pure white ground, a pale word therefore appears on the ground and disappears wherever the subject is darker than it. Sample the subject's lightest pixel across the whole clip and set the word as dark as that allows, leaving a small margin for compression noise. Darker than the subject's highlights and the letters print through them; too pale and the word is invisible on the ground. A black ground with a lighten blend is the mirror case. The word remains live text.
- **A keyed backdrop, drawn after the word.** For a subject filmed or rendered on one flat colour. Measure how far the key channel exceeds the other two, and ramp transparency between two thresholds read from the asset: the lower just above the strongest key tint found on the subject, the upper just below the weakest value found on the backdrop. A ramp, not a cut, keeps partial alpha on edges and on anything translucent, so the word is dimmed by it, not cut off at its outline. On kept pixels, hold the key channel just under the larger of the others to remove spill. A subject that contains the key colour can't use this.
- **Draw order in a rendered scene.** The word is drawn into the scene before the object, and redrawn whenever its measurements change.
- **Edge treatment for any cut-out.** Pull the alpha in by about one delivered pixel and soften it by the same amount, scaled with pixel density. Less leaves a rim of the old ground against the letters; more eats thin parts such as fingers, stems or straps.

### The readable line, and small type with the big word

- **A second line in front.** Anchor it to the word's box (sections/03). It may overlap the top of the capitals by a small fixed amount, no deeper than its own descenders: tails enter the large letters and fuse the pair, and no letter body is lost.
- **A front word.** At 0.9–0.95 opacity, so a trace of the object shows through and the word reads as standing just in front of it. It covers the base and no more than the lower quarter of the object.
- **A second voice in front.** A short word in a contrasting hand (a hand against a set face, a small text face against the giant one) may sit in front of the stack. The difference in kind lets the eye sort the layers before it reads depth, so two layers of type do not fuse into one headline. It bridges two layers: across the foot of the first letters of the back word, or over the subject's softest edge, so one stroke is seen passing in front of each. A few degrees off the baseline (start at 5°), since handwriting is not set on a rule; past about 10° it reads as a sticker. It is text: it holds `COLOR.md`'s text contrast against everything it crosses, lightest and darkest: 3:1 only at 24 px or larger, 4.5:1 below, and a soft shadow tinted from the plate may help but never supplies that contrast alone. Use it only for a word the client would write by hand (a signature, the name of the craft), in a face `TYPE.md` admits. A script laid over capitals for flavour is the stock version.
- **A thin thing in front.** A strap, a cord or a stem that hangs or rises across the word is narrower than a letter's stroke, so it may cross anywhere, ends included, and hides nothing. It is a second depth cue for almost no cost. Whatever hangs from it stays whole and clear of the letters at every window shape; when height runs short, the thin part gives, not the object. An idle sway follows `motion/ambient-and-loops.md` §3: about a degree each way, there and back in 2–3 s as a short pendulum swings, on an object under about a tenth of the screen, so it is never the large slow sway `MOTION.md` principle 11 rules out. A pointer reaction composes with the sway instead of replacing it. A sway is a loop, so the pause control stops it too.
- **A short line inside the word's outline.** Any gap the outline leaves between the cap line and the x-height (beside an ascender or a capital, above a run of lower letters) can hold a small line, which makes the two one sentence. Size it at the page's label size or larger, never as a fraction that falls under the text floor on a phone.
- **Tone and contrast.** A scenery word takes the page ground's off-white on a light page, or the plate's own highlight tone on a dark scene. It is decoration: it needs no text contrast, only to be visible, and the name must then appear as real, readable text in the same screen (the nav wordmark or the readable line), held to `COLOR.md`. A word that is the page's only statement of the name is text: its visible parts hold `COLOR.md`'s floor for large text, 3:1, against the lightest and the darkest thing behind them.
- **Where the action goes.** In the quiet zone, outside the stack of layers, landing early (s02, The landing). Never under an occluder.

### Order

Back to front: ground or far plane; word; contact shadow; secondary objects; subject or near plane; front word; readable line and controls; nav. The contact shadow lies on the floor, so it is above a back word and below the subject (values in s01).

### Intro

- **Order:** far plane and ground at first paint; the word (timings in s02); then the occluder.
- **The occluder travels across the letters.** It rises or lands from outside the word's box, and the stretch of its move that crosses the letters takes 0.3–0.6 s. Under 0.3 s the pass is too few frames to register as one thing moving in front of another and reads as a pop. Over 0.6 s the word sits half covered while the visitor is trying to read it.
- **Over-travel, optional.** The occluder may pass its resting place and settle back once, covering a little more for a moment. The extra cover stays inside the 40% limit. Overshoot size follows s01.
- **Scale on arrival: within about 2%.** The occluder may settle from just under or just over its size. More than that moves its edge across the letters by scale alone, and the crossing seen during the move is not the one the visitor is left with.
- **A drifting word is revealed vertically.** It is already drifting at its resting speed when it appears, and it appears by a rise or an upward clip, so the horizontal motion has no start to notice (s02, matching the speed of a loop).
- **A word seated in the ground enters from the ground:** clipped at its baseline and moved up into place, so the first thing seen is the tops of the letters coming out of the floor they will stand in.
- **A hand-written word writes on last,** through a clip in its writing direction over 0.6–1.2 s (`MOTION.md`'s scene range; longer for a longer word), starting as the back word finishes: fast enough to be a gesture, slow enough to be seen as writing. It is the one element allowed to land after the occluder, since it sits in front of it.
- **Length.** The whole opening is gated and timed by s02's scale; this move adds no time of its own.

### Movement after the intro

- **Scroll and pointer share one bound: the crossing stays inside its window on every frame while the hero is in view.** Any frame is one a visitor may stop on, and outside the window it is either an accident or an unreadable word. Work the allowed travel out from the resting depth: resting at 30% leaves 10% of the cap height each way, and the rates are set so the hero's full exit, or the pointer's full reach, spends no more than that.
- **Direction.** The word moves slower than the occluder (library). Where the word is hidden behind a high edge in the scene, move word and scene together so it never climbs out.
- **A word that travels past.** In a scrubbed scene a giant word can pass sideways behind a settled subject. Start it only once the subject is at rest, so the eye has one moving thing, and keep the vertical crossing fixed.
- **Variant swaps.** A changing name refits and keeps its crossing; order and guard are s01's.

### Without script

The stack is plain layout: word under the cut-out, real heading, real action. Without script the word takes a size in stage or viewport units chosen to under-fit (a little small, never overflowing), and script only refines it. A runtime key or clip has a produced still as its image, which script replaces. A word painted into a scene has its real heading visible underneath until the scene has drawn.

## 5. Phone

A portrait screen changes the picture more than the type: a covering stage is cropped at the sides, so the subject grows against the screen while the word, fitted to the width, shrinks against the subject. The desktop crossing cannot survive that. Decide three things.

1. **When the phone composition takes over.** Switch by what the fit produces, not by a fixed shape: when the test fails, because the word at the smaller ceiling is less than three times the occluder's width, the landscape crossing no longer works and the portrait values apply. They are a second recorded feature position, not a scaled copy of the first.
2. **A contact, not a cover.** The occluder meets the lower edge of the word and covers 5–15% of the cap height. Letters this small have no upper half to spare. If even that hides a key letter, lift the word clear above the subject as an ordinary heading, free to break onto two lines, and keep the layering between subject and far plane only. A clean stack beats a wrong overlap. The height cap for a phone on its side is in `motion/text-reveals.md` §2.
3. **Text and action low, off the layers.** The readable line and the action sit in the thumb zone on their own shade, above the safe-area inset, at 44 px or more. A one-screen stage follows `studies/s05-phone-stage.md`.

Input: no pointer drift. Scroll movement keeps the bound, now inside the 5–15% window, which usually means word and occluder move together. Offsets authored in pixels are restated in stage units; they do not carry over at face value. A runtime key runs once on a still when footage would cost more than it shows.

**A drifting word on a phone.** The band takes about half to two thirds of its desktop share of the screen height, since the height is needed for the subject and the low text. Keep the pace in cap heights, so the smaller letters cross no faster than a reader can take them. Then apply the open-run rule. A portrait crop usually widens the subject past it; the band then moves clear above the subject, the subject takes the screen under the copy, cropped by its focal point, and the depth is kept between subject and ground. A word that opens into a window follows the poster style's phone rule. The front items on a phone: a second voice keeps the text floor or goes; a hanging thing is dropped if it would cover the subject; a row in front moves below the subject as an ordinary row.

## 6. Reduced motion

The move is a composition before it is a motion, so nothing is lost.

- The finished stack is present at first paint: word in place, occluder in place, crossing made, shadow on.
- No cascade, no travel, no over-travel. If anything is kept, it is one short fade of the whole stage.
- No pointer drift. On scroll, word and occluder move together as one picture.
- Keyed or looping footage becomes its still, keyed once. A rendered scene draws one frame and stops.
- A word that would travel past behind the subject rests where it reads best, with the subject crossing its chosen letters.
- A drifting word stands still, with one repeat starting at the left gutter, where reading starts, and the subject over the middle of a repeat. If no offset keeps the ends of that repeat readable, it is set as a still word by the rules above.
- A moving row in front becomes a still row. A hanging thing hangs straight. A hand-written word is simply there.
- The pause control is separate and stays: it works for everyone, with motion allowed or not.

The test: a screenshot of the reduced-motion page is the hero image the client would print.

## 7. Use it when / not when

**Use it when**

- **A person** with a clean, well-lit portrait or figure and a short name: the word behind, crossing at the shoulders or below, never across the face.
- **A person** whose portrait fills the middle of the frame, with a full name and little else to say on the first screen: the name drifting behind.
- **One product in variants**: the name behind the product, or split for an object with a base. The stage rules are s01's.
- **A range** on one floor: the range name behind the front item. Each item's own name belongs in the readable line.
- **A place** whose picture has real distance in it: the word between far and near. The strongest case, because the name then stands in the place.
- **A service** with one real object or tool on a flat ground: the word behind it by blend or key.

**Not when**

- **The word must be read in full to be understood**, or the audience doesn't know the name yet and nothing else on the screen states it.
- **The name is long** (see Length) or comes from a content system and changes; a crossing can't be chosen for words not yet written. A translated page needs the crossing checked per language.
- **No honest occluder exists.** A photo that is busy everywhere, a subject with wispy edges and no budget for a cut-out, a ground that is nearly flat but not quite.
- **The subject has light and dark extremes** and the plan relies on a blend.
- **The hidden region carries information** the visitor needs: a front word or a surface plate would sit on what identifies the product.
- **The picture has no near and far**, or its layers weren't produced as a set and anything must move (s02).
- **The subject is sober and the buyer anxious.** A name used as scenery is a confident gesture and reads as careless there.
- **More than one such word on a page.** The second turns a composition into a habit.
- **A drifting word beside anything that must be read or chosen at once.** Movement behind the subject competes with a form, a price or a list; the first screen then needs a still word and a clear action.
- **A drifting word on a screen that already moves** (footage, a reactive figure, another loop): past three movers the subject is no longer the calm thing in the middle (`motion/ambient-and-loops.md`).
- **A script or hand-written word with nothing written by hand in the client's world.**

## 8. Don't take

- Don't carry over a subject, a setting or a kind of scene. The layers come from this client's own picture.
- Don't reuse a word, a headline, a small line or its phrasing. The word is the client's name or a word only they would say.
- Don't take a typeface, a weight, a width or a pairing of faces; choose by `TYPE.md`.
- Don't take a palette or a ground colour. Tones come from `COLOR.md` and from the client's plate.
- Don't lift feature positions, silhouette points or key thresholds. They belong to one picture; measure this one.
- Don't add effects or props to make depth the picture doesn't have.
- Don't put a person in the frame who is not the client or their customer.
- Don't show invented names, places, figures or labels on the picture.
- Don't stretch a face to fill a span, and don't carry a width correction made for another face.
- Don't take any dressing drawn round the picture.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/03-hero-media-and-legibility.md`, "Subject in front of the title" | Where the crossing goes and how it is locked | In a picture, the occluder crosses the lower 20–40% of the cap height; the baseline is set from a recorded feature of the picture; on a phone the crossing becomes a contact of 5–15%. |
| Same file, same section, Desktop | Size limits | Word size is the smaller of two ceilings (the viewport less its gutters; the clear height under the nav) and must then be at least three times the occluder's width at the crossing, or the phone composition applies. |
| Same file, same section, "When not" | Occluders without a hand-cut mask | Choose by the asset: a traced silhouette on a second copy of the photo, a darken blend on a white ground with the word as dark as the subject's lightest pixel allows, or a ramped key drawn after the word. |
| Same file, "Choosing a layout" | Depth position by claim | Behind for a named thing, between far and near for a place, split for an object with a base, on the surface for ownership. |
| Same file, "Interface placed on the footage" | The name on the subject's surface | A plate under a third of the surface's visible width; never on skin, on identifying detail, or as signage the real thing doesn't carry. |
| `styles/kinetic-type-poster.md`, "The subject in front of its own name" | Which middle letters, and the edge | Cross repeated or round letters; pull a cut-out's alpha in by about one delivered pixel and soften by the same. |
| Same file, "Outline behind, solid in front" | The front word | A front word at 0.9–0.95 opacity covers the base and no more than the lower quarter of the object. |
| Same file, "How it turns into slop" (its checks) | Scenery word or message | A scenery word needs no text contrast if the name is readable text in the same screen; a word that is the only statement of the name holds 3:1 over its visible parts. |
| `motion/text-reveals.md` §2 "2. Letter by letter: wipes, lids and baselines" | What the layers do after the letters land | The occluder arrives last and its pass across the letters takes 0.3–0.6 s. |
| `motion/text-reveals.md` §8 "8. Text that reacts to the scene" | Blend as depth | A darken or lighten blend on a flat ground puts live text behind a filmed subject; check the subject's lightest (or darkest) frame against the word's tone. |
| `motion/pointer-reactive.md`, "Depth that parts as you move" | The bound on layered movement | Pointer movement, and any scroll movement of the same layers, keeps the crossing inside its window on every frame; allowed travel is the distance from the resting depth to the nearer limit. |
| `motion/ambient-and-loops.md` §9 "9. Drifting type and marquees" | The name drifting behind a subject | A drifting word may be crossed at full height; keep at least four letters open at once on the wider side, at a quarter to half a cap height a second, and let no other layer of type move. |
| `TYPE.md`, "Type in motion" (fitting a word to a width) | Fitting on a cropped stage | Fit to the visible span of a covering stage, by size up to the cap ceiling and then by tracking; if the span is still wider, the word stays narrower. |
| `sections/03-hero-media-and-legibility.md`, "Subject in front of the title", Desktop | A second voice and a seated base | A front word in a contrasting hand bridges the back word and the subject at a few degrees and holds text contrast; a scenery word may fade from full at mid-height to about a third at its baseline on a continuous ground. |
| `sections/05-hero-composition-and-scaling.md`, "Cover plate, contained foreground" | Type that must never crop | Picture on the covering scale, type on the fitting scale pinned to its edge; check the crossing at the widest and tallest shapes served. |
