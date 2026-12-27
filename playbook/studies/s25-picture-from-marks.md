# s25: A picture drawn live from small marks, quiet where the words sit, with a still behind it

## 1. The idea

The first screen's picture is being made in front of the visitor, out of the page's own ink, so a client with no footage still shows something of theirs that is alive, and the words sit in a space the picture leaves for them.

## 2. How the parts fit

There are seven parts, and each does one job for that idea.

- **A source** says what the picture is: a photograph the client owns, read as numbers and never shown, or a rule written for this subject (a closed form, a set of lines, a density ramp).
- **The marks** are what is drawn: dots on a lattice, free points, or stroked lines. They take their colour from the page's tokens, so the picture belongs to the page.
- **The quiet zone** is computed inside the drawing. Marks shrink to nothing where the words and the action sit.
- **The idle** keeps the picture alive on one clock: each mark on its own timing, the picture drifting slowly as a whole.
- **The event** is an occasional change in place: one part of the picture becomes another, mark by mark.
- **The pointer answer** is local (marks near the pointer swell or move aside) and, more weakly, global (the whole picture leans).
- **The still** is one frame of the same drawing, chosen by a designer. It is the first paint, the reduced-motion page, the weak-phone page and the page with scripts off.

What breaks when a part is missing: without a source from the client's world the page has a particle backdrop any competitor could use. Without marks in the page's ink it is a filtered photograph in a box. Without the quiet zone the headline sits on texture and a scrim has to dull everything to rescue it. Without the idle the picture is a still that cost a canvas. Without the event the eye learns the loop in ten seconds and stops looking. Without the pointer answer nothing tells the visitor the picture is drawn now and not played back. Without the still, a blocked script or a slow phone gets an empty rectangle.

The move comes in three kinds of mark, and most choices below depend on which one a site is in:

- **Lattice:** dots at fixed places whose size follows the tone of the source. It carries shading, so it suits a subject read by its light and shadow, and a ground that needs texture with a direction.
- **Free points:** thousands of points placed where the source's edges are. It carries a silhouette, and it can re-form into a second shape.
- **Lines from a rule:** a few strokes rebuilt each frame from a formula. It carries a surface or a path, and needs no image at all.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The picture is something only this client has: their own photograph read as data, or a rule written from their subject. The photograph itself is never shown | A modest photograph becomes a drawing, so its resolution, backdrop and lighting stop mattering and only its form is used. The subject still has to be theirs: the abstraction changes how it looks, never what it is, and that is what separates it from a decorative particle scene. |
| The mark is chosen by what must be read: tone needs a lattice, a silhouette needs free points, a surface or path needs lines | Each mark spends its detail differently. A lattice has an even budget and shows shading inside a form. Free points can crowd onto an outline and leave the inside nearly empty. A line states one edge and nothing else. The wrong mark spends the budget where nothing is read. |
| Marks are crisp and few in kind: a handful of sizes, one or two colours from the tokens, hard edges | A stepped size reads as something made by a device or a hand, with a visible grain. A smooth range reads as a blurred photograph. Few colours let the picture sit beside type as part of the same printed surface. |
| The budget goes where the shape is read: a tone window that ignores the backdrop and saturates early, or sampling weighted to edges and rims | The eye recognises a subject from its outline and its strongest shadows. Marks in flat pale areas cost frames and add haze. Spending them on the outline makes the subject readable at a count a phone can draw. |
| On a lattice the marks keep their places and the picture passes through them | Nothing travels across the screen, so a large picture can move without the whole view sliding, which is the kind of motion that makes some visitors unwell. Fixed places also keep the texture steady, so the eye reads the change as the picture and not as noise. |
| The quiet zone is part of the drawing: marks fade to nothing round the copy and the action, with a soft edge, and the picture is composed to leave that gap | Letters are read by their edges, and small marks behind them add edges of the same scale. Taking the marks away removes the competition at its cause and leaves every other part of the picture at full strength, where a scrim lowers contrast everywhere to fix one patch. An empty patch inside a textured field is also the strongest place on the screen, so whatever sits there is seen first. |
| Anything that must be read closely sits on a solid or near-solid panel; only display type and the action use the quiet zone | A quiet zone is shaped for a few large lines. Body text, lists and form fields need a ground that never changes, and a panel also tells the visitor which things are content and which are picture. |
| Every mark runs on its own timing and the picture's slow movements are kept out of step with each other | Things that move together read as one sheet on a loop. Unshared phases read as weather or breathing, and the pattern never visibly repeats, so there is no seam to notice. |
| Every few seconds one part changes in place, mark by mark, and comes back before the loop closes | Peripheral vision reports a change of pattern even when nothing shifts position, so attention returns to the picture while the words and the action hold still. Deciding the change per mark, from a number each mark keeps, means every mark is at each instant drawn from exactly one state: there is no blend, so no third picture that the client never supplied. |
| The pointer gets two answers of different size: marks nearby respond clearly and fast, the whole picture faintly and slowly, and both return to rest | A near, fast response tells the visitor the picture is drawn now. A far, slow one makes it one object with weight, and the gap between the two speeds reads as depth. Returning to rest keeps the designed composition as the state the visitor sees most. |
| The whole drawing is a function of one time value | A drawing with no hidden state can be paused, frozen at a chosen frame for the still, exported as that still, looped without a seam and checked frame by frame. Each of those would otherwise need its own code path. |
| Cost is capped by rule: a floor on pitch, a ceiling on pixels, a smaller count on phones, and nothing drawn when unseen | The scene runs every frame for as long as the page is open, so its cost is paid for the whole visit. Caps written into the sizing mean a small or dense screen gets a coarser picture and never a slower page. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Source and sampling

- **A photograph the client owns,** of one subject on a plain, flat backdrop, lit from one side so the form has shading. The backdrop matters more than the resolution: the reader needs to tell subject from ground by a simple test (lighter than a threshold, or a colour difference), and a busy background fails it. To isolate a subject that came with a backdrop, see `s13-seat-the-picture.md`.
- **Size it for the marks, not the screen.** A lattice needs one source pixel per dot, so draw the subject into an offscreen buffer exactly as many pixels wide and high as there are columns and rows, and let the browser's scaling do the averaging. Keep a pre-shrunk copy of each source about twice the widest buffer (a few hundred pixels) so every frame scales from something small. Free points are sampled once from the full image, since placement happens a single time.
- **The image must be readable.** Serve it from the same origin or with cross-origin permission, and test on the real host. An image that can be shown but not read leaves the canvas empty; the still then stays (Arrival, below).
- **Never display the source.** It has no place in the markup. The still that stands in for the drawing is a frame of the drawing.
- **A rule instead of an image.** A closed form, a ring, a set of lines or a density ramp, written from the subject: what the client makes, where they are, what their work does. The rule has parameters that can breathe (a curl, a radius, a phase), and those are the idle.

### Lattice and mark

- **Pitch about half a percent of the frame width (0.4–0.8%), with a floor of 5–6px.** That gives 125–250 columns. Toward the fine end when the subject has shading inside it that must read; toward the coarse end when only a silhouette matters. Under the floor, dots on an ordinary screen merge into a grey tone and the cost climbs with the square. For a texture ground behind panels, where no picture is carried, go two to three times coarser, with a floor of 12–16px, since a ground has no detail to resolve. Treat these as first guesses and settle them against the real photograph.
- **Row pitch: equal to the column pitch, or about double it.** Equal spacing, with alternate rows offset by half a pitch, has no grain and suits a ground. At about double, the eye joins the dots within a row before it joins them across rows, so the picture gains a horizontal grain and the count halves. Take one or the other: a ratio in between gives a grain too weak to look intended.
- **Largest dot diameter 75–90% of the pitch,** the band `s15-claim-beside-basis.md` gives for dot-built figures, for the same reason: above it neighbours merge and a dark area becomes a bar, below it the darkest tone is too pale to hold an outline. The denser end suits ink on a light ground; the lighter end suits bright dots on a dark ground, which bloom to the eye.
- **A tone window, not the whole range.** Darkness below 10–20% draws nothing, so the backdrop, its noise and the brightest highlights stay empty. Full size is reached by 50–65%, because a photograph of a pale subject rarely gets darker than that and the picture would otherwise never reach full weight. Check the window against the real photograph: the outline should be continuous and the highlights should still break it open.
- **Four to six sizes.** Map the windowed tone to the nearest step. Draw the smallest step smaller than its share, at about 0.35–0.4 of the largest, so light areas read as a fine sprinkle and not as a weak version of the dark ones. Use a continuous size only when each mark is itself breathing, since a breathing mark crossing a step would pop.
- **Skip any mark under about 0.6px radius.** Below that the screen draws a grey smear, and the skip is free frame time.
- **What the starting pitch yields.** A 1440 by 900 frame at a 7px pitch draws about 13 thousand marks with rows at double pitch and about 26 thousand with equal rows; a phone draws a quarter to a half of that. These are results of the pitch, not a budget. The limit is the frame rate measured by `LESSONS.md` #15, and when it is missed the pitch gets coarser.
- **Colour.** One ink from the tokens for a picture. A ground may ramp between two or three token colours by height, set per row and never per mark, so a row is one fill. Marks are always fully opaque: tone comes from size, and half-transparent dots lose the hard edge the look depends on.

### Free points

These values rest on a narrow base. Treat each as a first guess and confirm it on the real photograph.

- **Place by weight.** Give every subject pixel a small base weight so the interior is never empty, then add most of the weight where tone changes sharply and on the subject's rim. Blur the tone slightly before measuring change, by a few pixels on an image about a thousand wide, or surface grain counts as edges and the points scatter. Draw points from the weights at random, with a small jitter inside the pixel so no grid shows.
- **Count: some tens of thousands for one silhouette object** drawn as GPU points, starting near 40 thousand. Under about 20 thousand, thin features break into dashes. The top of the range is set by overlap, not by the device: once neighbouring points on the outline touch, more of them add brightness and cost but no new edge, which for an object filling half a desktop frame happens somewhere near 100 thousand. A simulated cloud that must hold a surface while being stirred needs several times that, because its points keep moving off the outline.
- **Point size a few screen pixels, the same at any depth.** Large enough to be a round mark and not a single pixel, small enough that neighbours on an edge stay separate. Size that shrinks with distance turns far points into haze; a fixed size keeps the picture crisp and makes the count, not the size, state the form.
- **Depth is a relief, not a model.** Depth taken from brightness, with a little random spread, gives the cloud thickness when it leans. It is not the object's real shape, so keep any lean to a few degrees; past that the visitor sees a flat sheet with bumps.
- **Shuffle the order once.** If one cloud has a second or third form to become, pair the points at random between forms. Paired in scan order, the cloud slides across as a sheet; paired at random, it crosses through itself and reads as re-forming.
- **Fit the object to the frame by one factor,** the smallest of three guards: never above design size, a term that shrinks it as the frame gets narrower than the design's proportion, and a term that shrinks it as the frame gets shorter than the design's height. Each guards one case, so the object never outgrows either dimension.

### Lines from a rule

These values rest on a narrow base. Treat each as a first guess and confirm it by eye at the real size.

- **A surface as stacked lines.** Each line is a sum of two waves whose lengths and speeds do not divide into each other, the second about twice as fine, under half as tall and running the other way. One wave repeats in plain sight; two unrelated ones never line up the same way twice.
- **Stroke weight 0.15–0.25% of the frame width, never under 1.5px,** with round ends and joins. A line is the only mark here, so it needs the weight of the headline's thinner strokes to belong to the same page; under 1.5px it shimmers as it moves across pixel rows, and much heavier it reads as a shape with an inside.
- **A point every 1–1.5% of the frame width.** Finer wastes path data every frame; coarser shows corners at the stroke's weight.
- **Vary the lines' rank.** One main line, drawn across the full width; one or two behind it, filled to the bottom so nearer lines cover farther ones; and a few short spans drawn across only part of the width. The broken spans stop the stack reading as a plotted chart.
- **An object that rides a line** takes its height from the line under its centre and sits sunk into it by a few percent of its own width. That overlap is its contact with the ground: resting exactly on the stroke, it looks pasted above it. Its tilt comes from the line's slope measured across a span near the object's own footprint and is applied at less than full strength, so short ripples do not rock it.
- **A closed form larger than the frame.** Size a ring or disc so the stage's edge cuts through it and only part of its curve is on screen. The eye completes a cut curve beyond the edge, so the form is judged by its implied size, and the space inside the curve is a ready place for the headline. Let it turn slowly, a full turn taking a minute or more: at that rate it is scenery, yet the pattern at any spot has changed within the two to four seconds `motion/ambient-and-loops.md` §17 asks for. Begin the drawing order inside the part that is cut away, so the join between the last stroke and the first is never on screen.

### Frame, box and bounds

- **One unit fitted to the stage** (the smaller of width and height shares) places the picture, the headline and the action together, so the gap the picture leaves stays where the words are at every size. The stage's fitting and its phone drawing are in `s05-phone-stage.md`.
- **The picture has a box, in shares of the frame,** and marks are never drawn outside it: under the nav, or over a row of small text at the foot. On a lattice this is a second, straight-edged fade.
- **Nothing shows a cut end.** Any part of the picture that crosses the box's edge extends past it by more than its greatest movement, at every point of the loop.
- **Lines that should be endless are.** When a fitted frame leaves spare space at the sides or below, extend the lines across it by the size of the spare plus a margin. A picture box may letterbox; a horizon may not.
- **Redo the sizing on resize and again when fonts arrive,** since the quiet zone is measured from the copy. Per-cell values that survive a resize are in `motion/ambient-and-loops.md` §8.

### Quiet zone

- **Measure it, do not type it in.** Take the box of the headline and support line as rendered, add a margin of about one line of the headline on every side, and fit an ellipse round that. Re-measure with the sizing. An ellipse, because a text block is wide and low, and a rectangle's corners show in the texture as a box.
- **A soft edge about 40% of the ellipse's radius wide,** on a curve with no corner at either end, centred a little outside the measured ellipse so the marks are fully gone before the margin ends. Narrower and a ring is visible; wider and the picture looks faded across half the stage.
- **Fade the size, before the steps.** Multiply the windowed tone by the zone's value and then pick the size step. Marks near the zone step down through the sizes and vanish, staying crisp. Fading their opacity would put grey dots next to the words.
- **A second zone for the action.** The button's box plus 24px or more on every side stays empty, as its own fade. Place the picture so that this gap falls where the composition already has a pause, and the action reads as part of the picture.
- **A ground's zone is a ramp:** sparse under the heading, dense below it, with a ragged top edge. The technique is in `motion/ambient-and-loops.md` §8 and is not repeated here.
- **Prove it on pixels.** Measure the headline, action and nav against the drawing at several times in the loop, with the pointer parked at the zone's edge so the swell is at its largest (`LESSONS.md` #14). Other ways to keep words readable over a picture are in `sections/03-hero-media-and-legibility.md`.

### Idle

- **A loop of 15–25 s for the picture's own movement,** every component a whole number of cycles in that time, so the last frame meets the first. Shorter and the visitor learns it; longer adds nothing a visitor stays for. This also keeps whole-picture movement several times slower than the large slow sway that the vestibular limits in `MOTION.md` (principle 11) rule out.
- **The picture stays in its box.** Those limits also rule out a full-viewport background that moves on its own. A lattice complies by construction, since no mark changes place. Free points comply by being one object with a box smaller than the viewport and a drift that stays inside it; a cloud never fills the screen. Lines comply by moving only up and down within a band, with no sideways travel of the whole set, and by filling less than the viewport. A turning closed form complies by showing only a cropped arc inside its box, at a minute or more a turn.
- **Small amplitudes, out of step.** Position moves by a few percent of the frame width, scale by well under a tenth, rotation by two or three degrees, each on its own phase so their extremes never coincide. Where the picture has more than one part, give each part its own phase as well.
- **Per-mark breathing for a ground** is the "Fields of small things" technique in `motion/ambient-and-loops.md` §8. Start each mark's period at one to a few seconds, with no two neighbours alike, and never let a mark shrink to nothing, so the field keeps its density while it moves.
- **A shimmer for a picture.** Vary each mark's tone by a tenth to a fifth over a couple of seconds, on its own phase. On a stepped lattice this makes marks near a threshold change size now and then, which is enough life that the picture's drift can stay small.
- **A rule breathes through one parameter,** by about a tenth, over ten seconds or more. One parameter, because two changing at once read as the object deforming.
- **A pause control, visible, from the first frame.** The picture moves for longer than five seconds (`MOTION.md` principle 11). Pausing stops the clock; the frame it stops on is always a finished picture, because every frame is.

### The event

- **Mark by mark, by a stored number.** Each mark holds a number from 0 to 1. A mix value rises from 0 to 1 over one to two seconds, and a mark reads from the second state once the mix passes its number. Much under a second it is a flicker; past two, the half-changed state, which is the least readable, lasts too long.
- **Give the number a bias along the lattice:** up to about half from the row, the rest random per mark. The change then runs in streaks along the rows, in the grain of the texture, and not as even static.
- **A live front.** Marks whose number is within about a tenth of the mix are shrunk in proportion to how close they are, and some are dimmed at random. The front then thins and sparkles as it passes, and no mark is seen to jump between two sizes.
- **Timing.** One part at a time, each held 6–10 s in its second state, starts at least 3 s apart, and every part back in its first state before the loop closes. The first event no sooner than 2 s after the arrival ends, so it is not mistaken for loading.
- **Between forms on scroll,** for free points with more than one shape: the cloud swells outward and scatters most at the middle of the change, on a curve that stays near zero for the first and last tenth, with points fading and shrinking a little at the peak. The scatter hides the moment when the cloud is neither shape. Tie it to scroll position so it reverses exactly. Carrying one object through a page is in `motion/3d-and-webgl.md` §6.

### Pointer

The plumbing (one loop, time constants, presence, fine pointers only) is in `motion/pointer-reactive.md`. Only what this move adds is given here.

- **Local answer on a lattice: swell.** Marks near the pointer grow by up to about two-thirds, capped at just over full size so swollen dots nearly touch and never merge. The gain falls to half at 60–90px from the pointer or four pitches, whichever is larger, and is gone by about twice that: wide enough to be seen round the cursor, narrow enough to stay local. The quiet zone still wins, since the swell is applied before its fade.
- **Local answer for free points: aside and larger.** Points within about a third of the object's width move away from the pointer by a few percent of that width and grow by a few pixels. Growth without movement looks like a highlight; movement without growth is hard to see in a dense cloud.
- **A stir, where the cloud is simulated.** Force follows how far the pointer travelled since the last frame, so a pointer at rest does nothing and the shape is whole again within a couple of seconds after the hand stops. A force tied to position would leave a dent for as long as the cursor is parked.
- **Global answer: a lean.** The picture's centre eases toward the pointer by 1–1.5% of the frame at most, and may stretch by a few percent along one axis. More than that moves the quiet zone off the words.
- **Two speeds.** The local answer follows the pointer with a time constant of 0.1–0.15 s, so it feels attached. The lean takes 0.25–0.35 s, so it feels heavy.
- **Quiet over everything that is not picture.** The local answer fades out while the pointer is over a link, a button, a field, a block of text or a panel, so a control's own hover state is the only response there and nothing stirs behind words being read. The marks are decoration: none can be chosen, focused or pressed, so the rule that hover never resizes a control or pushes its neighbour (`MOTION.md`, the interaction layer) is about controls and does not reach them. If a mark ever becomes choosable, that rule applies and the swell goes. The system cursor is always shown.
- **Listen on the window, not the canvas,** so text and panels above the picture do not block it and stay selectable. The alternative is in `motion/pointer-reactive.md`, "Let interactive 3D sit under text".
- **When the pointer leaves,** presence falls to zero and the picture returns to its idle. Nothing is left swollen at the last position.

### Arrival and loading

- **First paint is the still,** as `motion/3d-and-webgl.md` §1 and `sections/03-hero-media-and-legibility.md`, "The still comes first" already require. What this move adds: the still is a frame of this drawing, exported from the render function at the designed time, one per layout (the wide drawing and the phone drawing at least), set as an image under the canvas. A rule-drawn picture has nothing to wait for and may draw at once.
- **The picture forms from the still, never from nothing.** The still is already on screen, so the canvas starts by drawing that same frame and takes over in a fade of 0.3–0.5 s; nothing is emptied first. From there the picture comes alive over 1.5–3 s: the idle's amplitudes rise from zero, and free points may tighten from a slightly loose state onto the shape. Headline and action do not wait for it; their order and budget are in `s02-media-hero-arrival.md`.
- **A wait only if the scene cannot exist without it,** with progress from real milestones, by `sections/21-loader-and-preloader.md`.
- **If the source fails,** the still stays and nothing else changes. The still is a finished page.

### Clock, cost and guards

- **One clock.** The loop adds the frame's time, capped at 0.05 s, to one value, wraps it at the loop length and passes it to the render function. Nothing else keeps time.
- **Pixel ratio capped at 2,** per `motion/ambient-and-loops.md`. Marks this small gain nothing beyond it.
- **A generation number.** `motion/3d-and-webgl.md`, "Phone and performance", says to ignore a stale load. Here that means each resize, source load and form change takes the next number, and any sampling that finishes late checks it is still the latest before it replaces the buffers.
- **Read back only what changed.** A picture that drifts needs its small buffer read every frame; a still source is read once and kept.
- **Stop when unseen or settled:** off screen, in a hidden tab, and when paused (`motion/ambient-and-loops.md`, technique 15, and `motion/3d-and-webgl.md`, "Phone and performance").
- **For assistive tech,** the canvas is hidden and the still carries one description of what the picture shows. If the picture is only texture, the still's description is empty.
- **With scripts off,** the still, the headline, the support line and the action are in the markup and styled at rest. Nothing waits hidden for the script.

## 5. Phone

Decide four things; do not shrink the frame.

1. **Where the picture goes.** On a wide screen the picture sits beside or round the copy. On a phone the copy takes most of the width, so the picture becomes a band of its own below the action, wider than the screen, and the quiet zone moves up with the copy.
2. **What the picture keeps.** At a 5px floor a 390px screen has under 80 columns, against 200 or so on a desktop. A subject that needed 200 columns to show its shading will not survive at 80. Crop to the part that carries the meaning and let it fill the band, or change to the coarser row pitch so each row is worth more. Check the phone picture with the real photograph before anything else is built.
3. **What answers, with no pointer.** Nothing answers touch. The idle and the event carry the phone version, so the event stays; the swell, the push and the lean are dropped, and the canvas never takes a gesture (`TOUCH.md`).
4. **How much is drawn.** Cut the count by the cost of a mark: a lattice by the screen's own size, sampled points to about half or less, simulated points to a small fraction of the desktop count. Where a cloud now sits behind text it did not sit behind on desktop, draw it at clearly reduced strength. If the phone preview cannot hold about 30 frames a second under throttle (`LESSONS.md` #15), or the visitor asks for reduced data, the phone gets the still and its own crop.

A short phone on its side fits the object by height, by the same one-factor rule as above, and keeps the wide layout.

## 6. Reduced motion

It becomes a print: one frame of the drawing, chosen, at full quality.

- **The frame is designed.** Pick the time in the loop where the composition is at its best: every part in its first state, the gaps at their clearest, breathing marks parked at two-thirds to three-quarters of full size so the field looks neither empty nor swollen. This is the same frame as the still.
- **Draw once, then stop the loop.** Redraw only on resize.
- **No forming, no event, no drift, no lean, no stir, no push on free points.** No wait screen.
- **Only the lattice swell may stay,** without smoothing: the visitor causes it, no mark changes place, and each state is a finished picture. If in doubt, leave it out.
- **Forms tied to scroll change in one cut** at each section's boundary, with no scatter between.
- **The pause control stays,** shown as already paused, and an on-page motion switch sits beside it (`MOTION.md` principle 10), since the signature is ambient.

The test: a screenshot of the reduced-motion page could be printed as the client's poster.

## 7. Use it when / not when

**Use it when**

- **A person** with a good portrait or a craft that has a recognisable tool, gesture or object, and no footage. Put the likeness in outline, hair and props.
- **A service** whose skill is making pictures or objects, shown as an object it makes: the medium is then a sample of the work. Or an abstract service with one true gesture or object that stands for what it does.
- **A place** that can be drawn from a rule: a surface, a ridge, a route. Or a closing section that needs a ground with a sense of arrival.
- **A range,** rarely: one emblematic object for the whole range, never the items on sale.

**Not when**

- **The visitor must see the real thing.** Food, clothing, a room to book, anything bought on its look: show the photograph. This includes **one-product-variants**.
- **A good photograph or film exists.** Use it (`s02-media-hero-arrival.md`). This move is for when the client's own material is thin, not a replacement for strong material.
- **The subject has no outline anyone would recognise,** or the only photograph has a busy background that cannot be cut away.
- **A face has to be recognised at phone size and fails the test.** Render the portrait at 80 columns, the most a phone gets, and show it to someone who knows the person. If they hesitate, crop to the head, let the outline and hair carry it, or use the photograph.
- **The picture would be the only idea.** If a competitor could keep it unchanged, it is decoration (`motion/3d-and-webgl.md`, "How it turns into slop").
- **The section is for reading.** Long answers, prices and forms need a still ground; a field behind them must sit under solid panels or go.
- **The audience is mostly on old phones,** or the subject is urgent or utilitarian.
- **The pointer could do the client's job instead.** Then a reveal says more (`s17-two-states-one-promise.md`).

## 8. Don't take

- Don't carry over a subject, gesture, object or scene. The source is this client's photograph or a rule written from their world.
- Don't reuse an ink-and-ground pairing or an accent; colour comes from `COLOR.md`.
- Don't borrow a typeface, a type scale, a label style or any interface dressing; type comes from `TYPE.md`.
- Don't give the marks a borrowed character, such as a device, a print process or a fault. Their character comes from the subject or stays neutral.
- Don't reuse headline words, labels or button wording; copy comes from the client's facts.
- Don't invent partners, logos, counts or integrations to fill the frame round the picture.
- Don't use a stock or generated image as the source. If the client has no usable photograph, use a rule.
- Don't lift pitch, window, loop length and event times as a set. Take the ranges and reasons above and derive this site's numbers from its own photograph.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `motion/ambient-and-loops.md` §8 Fields of small things | Lattice size for a ground | Ground pitch two to three times a picture's, floor 12–16px; largest diameter 75–90% of pitch; no mark ever shrinks to nothing. |
| Same file, §8 | A picture carried by the field | Pitch about half a percent of frame width, floor 5–6px; rows at equal or double pitch; tone window from 10–20% to 50–65% of darkness; four to six sizes; marks stay put and the picture moves through them. |
| Same file, §17 Noticeable, not nervous | Whole-picture drift and the occasional event | Loop 15–25 s with whole cycles; position a few percent of width, rotation two or three degrees, out of step; one mark-by-mark change of one to two seconds every 6–10 s. |
| `motion/pointer-reactive.md`, "A shy crowd" | Two answers at two speeds, on marks that are decoration | Local swell up to about two-thirds, capped just over full size, half strength at 60–90px or four pitches; lean at most 1–1.5% of the frame; local time constant 0.1–0.15 s, lean 0.25–0.35 s; quiet over controls, text and panels. |
| Same file, "Marks that heal" | A stir driven by travel, not position | Force from distance moved since the last frame; shape whole within a couple of seconds after the hand stops. |
| `motion/3d-and-webgl.md` §8 Shaders over footage, "A rendering rule as a signature" | Sampling a photograph into marks | One source pixel per mark; the source never shown; points weighted to edges and rim over a small base; some tens of thousands of points a few pixels across, fixed size. |
| Same file, §6 One guide through a long page | Re-forming between shapes | Points paired at random between forms; scatter peaks mid-change and is flat for the first and last tenth; tied to scroll position. |
| Same file, "Phone and performance" | Counts by kind of mark | A lattice's count follows its pitch and the screen; sampled points about half or less on a phone; simulated points a small fraction; the limit is the measured frame rate. |
| `sections/03-hero-media-and-legibility.md`, "Moves and moments" | A quiet zone computed in the drawing | Ellipse round the measured copy box plus one headline line, with a soft edge about 40% of its radius wide; fade the size before the steps; a separate clear zone of 24px round the action. |
| Same file, "The still comes first" | The still for a drawn picture | A frame of the drawing exported at the designed time, one per layout; it is the first paint, the reduced-motion page and the no-script page. |
| `sections/21-loader-and-preloader.md`, "Count becomes image" | When the picture forms without a loader | The canvas starts on the still's own frame and comes alive over 1.5–3 s; first event at least 2 s after; headline and action do not wait. |
| `TOUCH.md` | The phone drawing of a marks picture | Picture as a band under the action; nothing answers touch; under 80 columns at the floor, so crop to the part that carries the meaning. |
