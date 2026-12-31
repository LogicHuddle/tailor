# Hero: interactive and try-it

This hero answers the first question, **"What is this?"** (`STRUCTURE.md` §1), by letting the visitor do the thing instead of reading about it. Within a few seconds they type a question, flip a switch, drag a part or move a light, and the page answers with the product's own result. Its jobs:

1. **Let the visitor perform the product's function.** Reveal, protect, switch, choose, try. If it would work just as well for a competitor, it isn't acting out this product (`README.md`, principle 1).
2. **Say plainly what to do.** A hidden interaction is no interaction. The headline, a hint line or the cursor itself tells people what they can do.
3. **Keep the one action in reach.** The toy sits beside the primary button, never in front of it. Someone who doesn't want to play can still act in one click.
4. **Never trap the page or the phone.** Scrolling still works from everywhere except the object itself, and there is a designed touch version (`TOUCH.md`).
5. **Still make sense with the toy off.** No JavaScript, no WebGL, reduced motion, a keyboard user: each one gets the same message from a parked or still state.

Use this hero when the product's value is easiest to feel by touch. If the subject is a statement, a place seen at its best or a sequence, other heroes do it better.

Related files: Study: `studies/s01-variant-stage-retint.md` (one photograph tinted per colourway on a variant stage, with its preview label). Study: `studies/s11-pointer-turns-footage.md` (filmed footage that turns with the pointer, and its phone version). Study: `studies/s17-two-states-one-promise.md` (a second state of the same subject, revealed or switched by the visitor). Study: `studies/s18-show-the-work.md` (a still fragment of real output in place of a working miniature). Study: `studies/s20-place-as-the-menu.md` (a place as the menu: preview before commit, open in place, and the way back). Study: `studies/s24-working-surface-hero.md` (for a real working tool only: the wiring, the recorded run and the card build). Study: `studies/s08-range-ring-arc.md` (the inside-view curve of a reel).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A product whose input is a question, a request or a piece of text (a search tool, a planner, a quote form) | **The product's own input, filled in** |
| Software with one core gesture (drag a step, connect two things, set a time) | **A working miniature of the product** |
| A promise that holds in every condition ("rain or shine", day and night, any device) | **Condition switch, constant promise** |
| Something that protects, hides, cleans or transforms (a coating, glazing, a renovation, a filter) | **Two aligned states, revealed by the pointer** |
| A product in variants that differ by colour or finish | **Variant picker that re-tints the subject** |
| A control that changes something physical (light, heat, sound, speed) | **A control that changes the world behind it** |
| A range of physical things on display (books, jars, records, tiles) | **A shelf you run your hand along** |
| Many small, similar works (a maker's archive, a photographer's prints) | **An endless flow you push** |
| Places matter: branches, service areas, regions, venues | **The map as the menu** |
| A studio whose craft is the proof | **One object to handle** |
| An experience offered in moods or settings (calm, focus, sleep; morning, evening) | **Scene chooser** |
| A large library of short media (clips, lessons, recipes) | **A reel you can grab and fling** |

**Starting values (s17):** for two states of one subject, pick the driver by what the second state is to the claim: an equal, the switch; something beneath, the lens; another side of the same subject, the trail; a result, a boundary the subject is dragged through (`MOTION.md` recipe C). Each driver states the relationship before any copy is read, and a mismatch argues against the headline. A switch opens on the more striking state; a reveal opens on the familiar one, so the second state is news when it appears.

## Layouts

### The product's own input, filled in

**What it is.** The hero's main control is the product's own input field, placed between the headline and the description. It is already filled with one specific, realistic example, trailing off as if mid-typing, and the submit button sits inside the field.

**Suits.** Anything that starts with the visitor asking: a holiday-rental finder, a legal-question service, a parts finder, a recipe tool, an accountant's "what can I claim?" checker.

**Desktop.** A wide field (roughly 560–720px) with generous height (enough for three or four lines of request), the primary action pinned bottom-right inside it and an optional secondary input (upload, voice) bottom-left. Set the example in a warm colour distinct from interface ink, so it reads as a person's words. The example must be detailed enough to teach the format: a duration, a date, a preference, one dislike. Repeat the same action label in the nav, which routes to the field rather than submitting.

**Starting values (s24, for a real working tool only):** this layout is used only where the client has a real working tool; Tailor never fakes one, and a labelled demonstration follows "Content rules" instead. Before any layout, name one wiring in `plan.md`: live in the page (for answers that return within about 10 s, the usual limit for holding attention on one task), hand-off to the client's real tool or results page with the words filled in, enquiry to a person, or a player with a real audio file. Run the example and every quick start end to end through it before the build, and record for each the exact text, the date it was run and what came back. A request that fails or answers badly is rewritten or dropped; if no wiring can be built and run, the layout is not used.

**Starting values (s24, for a real working tool only):** card height comes from three or four request lines, a one-line gap, the control band and padding: fewer than three and the example can't show its detail, more than four and the card pushes its own answer off the screen. The example runs two to three lines at the card's width, since one line can't hold several particulars and four becomes copy to read. On live and hand-off wiring, send on an empty field writes the example into the field as a real value and runs it, so what was sent is visible; on enquiry wiring it only moves focus to the field, since a sample message must never reach a person.

**Phone.** Field at full width minus 24px each side, example text at 16px or more (iOS zoom), submit button 44px. The example may shorten to two lines; keep the specific detail and drop the adjectives.

**Motion.** *None:* the example sits there. *Subtle:* the example types itself once on load, then the caret blinks and stops after a few seconds. *Animated:* as the visitor scrolls out of the hero, the request is "answered": the field lifts and the first result card unfolds from it into the next section.

**When not.** If the field doesn't really work, it is a fake control (`STRUCTURE.md` §5). If the product doesn't start with a query, don't make one up.

### A working miniature of the product

**What it is.** A coded, cut-down version of the product's main screen that really responds to its core gesture and shows the consequences: move one thing and whatever depends on it updates, the secondary controls around it work, there is a way back to the start, and the interface confirms each change as the real product would.

**Suits.** Workflow tools, schedulers, editors, configurators, any software whose core gesture can be felt in ten seconds.

**Desktop.** A panel of about 60–70% of the hero width, set low so it runs off the bottom edge (the cut says there is more below). Interface text at 11–13px, built with the client's tokens so it matches the page. A short label names the gesture in the product's own words ("Move a booking", "Try a colour") and goes away once the visitor has made it, since by then it has done its job. The panel may lean very slightly toward the pointer (a few degrees at most, see `motion/pointer-reactive.md`).

**Phone.** Don't shrink it to illegibility. Drop the side panel, keep the working area, and offset it so its left part shows clearly rather than the whole thing tiny. Dragging works by touch with a clear "held" state (ring plus deeper shadow).

**Motion.** *None:* a still miniature in its most explanatory state. *Subtle:* one demonstration run on load (a step moves, the status updates), then it waits. *Animated:* scrolling plays a short scripted session inside the miniature (an item flows from step to step), reversible with scroll.

**When not.** If the miniature behaves differently from the real product, it's a promise the product breaks. Hide its fake data from screen readers and give the region a label that says what it demonstrates.

**Starting values (s18):** the still alternative is a lead fragment of real output, a smaller object than the working panel above (60–70% of hero width), which stays. It takes 40–45% of the stage width at the design size and is the last step of the page-load sequence, after headline and action, so it is what the eye ends on. On a taller window it grows into the spare height, up to about 1.5 times its design size, where its 11–13px labels reach body size and it stops looking like a piece of something. The frame cuts 10–20% of its height through a repeating row: less looks like a misfit, more hides rows the visitor needs.

### Condition switch, constant promise

**What it is.** A two-state toggle (day and night, summer and winter, office and home) that changes the whole scene, while the promise under both options stays word-for-word the same. The visitor tests the claim themselves.

**Suits.** Any "always" claim: a boiler engineer's same-day promise, a bakery open from dawn, a support line that answers at 3 a.m., a heating system, an uptime promise.

**Desktop.** Two real buttons in a labelled group with a pressed state, each with a large label and the restated promise beneath it at about 70% strength. Open on the more dramatic state. Hide the swap behind something that belongs to the scene (mist, steam, dust, a shutter): the subject is covered quickly (a fifth to a third of a second), the image swaps at full cover, and the new state emerges about three times slower on a strong ease-out. One number from 0 to 1 drives every colour on screen, so text, buttons and logo change in step; a muted phrase can change a beat later for a two-step feel.

**Phone.** Toggle full width (capped somewhere around 400–480px), subject re-framed so it stays in view (move the image's focal point toward the subject rather than centring it). The swap works the same by tap.

**Motion.** *None:* an instant swap with the promise unchanged. *Subtle:* a plain crossfade of about 300ms. *Animated:* the occluded dip-and-rise, plus a scroll-linked moment as the hero leaves: the scene drifts toward the other state, so the promise is seen holding while you read on.

**When not.** If the conditions don't matter to the promise, the toggle is a gimmick. Needs the subject photographed in both states from the same position.

**Starting values (s17):** a budget of T = 0.9–1.2 s for the whole change: shorter and the cover has no time to read as an event, longer and a second test of the claim feels like a wait; stay at the short end, since the visitor will switch several times. If the subject sinks into the cover, a fifth to a third of the frame height, set from the picture so the highest point that differs between the states is under full cover at the swap. Less leaves the top of the subject changing in plain view; more and the subject leaves the frame, which reads as an exit.

### Two aligned states, revealed by the pointer

**What it is.** Two pixel-aligned images of the same subject: what the visitor sees now, and what the product changes, hides or protects. The pointer is a soft lens that shows the second state. Marks fade back within a second or so, so play never ruins the picture.

**Suits.** Window film, insulation, a dentist's before and after, a garden designer's plan over the plot, a restorer's cleaned and uncleaned painting, a security product showing what it blocks.

**Desktop.** The lens and trail are built as in `motion/pointer-reactive.md` ("The pointer as a lens", "Marks that heal"). Keep the revealed area out of the headline zone (clip the second layer to the lower half or two-thirds of the screen if the type sits on top). Pair it with a small, always-visible hint: "Move to see what's underneath."

**Phone.** No hover, so either the finger paints only while pressed (with `touch-action: pan-y` on the stage so vertical scrolling survives), or the lens wanders on its own along a slow path, or a split line is driven by scroll. Change the hint wording: "Drag to reveal".

**Motion.** *None:* a fixed split, half and half, with a label on each side. *Subtle:* the lens follows the pointer; no idle motion. *Animated:* the lens plus a scroll-linked moment: as the hero leaves, the reveal widens across the whole frame so the second state is what the visitor carries into the next section.

**When not.** When the hidden state is the information people need (a price, a safety notice). When the second state is sensitive.

**Starting values (s17):** the subject's changing area takes 45–60% of the frame's shorter side on a desktop: below that the reveal area falls under its minimum size, above it there is no room for the constant to stand clear of the change. Fit both pictures into the same box by one rule, anchored to the edge the subject stands on, so files of different sizes still land on each other and a change of screen shape crops them alike. Accept under about a pixel of drift at design size: a soft join hides that much, and more shows as a shimmer along every edge. On a phone, decide by how much the second state matters: a switch (one tap shows it whole) when the claim rests on it, the trail painted while the finger is down when it is a discovery.

### Variant picker that re-tints the subject

**What it is.** A row of round swatches or thumbnails; choosing one re-colours the hero subject itself rather than swapping the photo. One asset serves every variant. Shuffle and next buttons let people cycle quickly.

**Suits.** Paint, upholstery fabric, furniture finishes, bike frames, enamel cookware, a printer's paper stocks.

**Desktop.** For colour shifts within one hue family, store hue and saturation per swatch and write them to variables on the subject, transitioning a filter over a few tenths of a second. For true recolouring, shoot the item once in white or a keyable colour, fill a colour layer masked by the item's own shape, and multiply the original on top: real shading survives. The colour word in the copy follows the choice. Selected swatch: a ring with a small gap; hover grows the swatch slightly (around a tenth).

**Phone.** Swatches in one scrolling row under the subject, 44px targets with 8px between them. The subject sits above the fold with the row.

**Motion.** *None:* an instant re-tint. *Subtle:* a colour ease of a few tenths of a second and, for hanging or standing items, a small settling sway (a few degrees, damping out in well under a second). *Animated:* scrolling steps through the variants in order, each one held long enough to see.

**When not.** When variants differ in shape, not colour. Colour accuracy is a claim: check re-tints against real samples.

**Starting values (s01):** one value per variant fills the dot, the tint and the room, so they can never disagree. Dots are fair here because the subject itself is the large preview; each is a 44px target with 8px between targets, and the colour's name stands as text beside the row, since a dot is not a name and some visitors can't tell two hues apart. Up to about seven dots in one row; past that, a windowed row.

### A control that changes the world behind it

**What it is.** The interface floats over the real environment it controls, and moving a control changes that environment live: a brightness slider dims the room, a speed dial makes the footage move faster, a volume knob opens the soundstage.

**Suits.** Lighting designers, blind and shutter makers, heating engineers, audio products, any service with a visible physical outcome.

**Desktop.** Map the control's value to a layer over the background (a dim layer that never darkens past roughly a third, a warm glow following the same value), transitioning over most of a second. A "scene" button that moves several controls at once, each visibly easing to its new value, then a short toast lists what changed: one press showing a whole routine.

**Phone.** The page scrolls normally, controls become a two-column grid, the environment sits at the top and still responds. Sliders get 44px thumbs.

**Motion.** *None:* the controls change the environment instantly. *Subtle:* eases of most of a second. *Animated:* plus a scroll-linked moment where the environment moves through a day as you scroll, and the controls follow it.

**When not.** No visible outcome to map to. Then choose another mapping (a count, a sound, a speed), or another layout.

### A shelf you run your hand along

**What it is.** A long row of physical items standing on edge, overlapping, running from one corner off the opposite edge. Items near the pointer rise in a smooth wave, neighbours rising less, like a hand running along a shelf. The row running off-screen says there is more.

**Suits.** Record labels, a spice merchant's jars, a tile showroom, a perfumer's bottles.

**Desktop.** Each item has its own spring toward a target lift set by how close the pointer is (`motion/pointer-reactive.md`, "Proximity wave"). A giant wordmark sits behind the row so raised items pass in front of it. A row of category links under the wordmark gives a direct route for people who don't want to play.

**Phone.** No pointer, so a virtual pointer sweeps slowly back and forth along the row (position from a slow sine, somewhere around 10–20s per sweep); a tap on an item opens it. The same sweep runs on desktop after a few seconds without pointer movement so the shelf never looks frozen.

**Motion.** *None:* a still row with one item raised. *Subtle:* the wave follows the pointer only. *Animated:* items spring up one by one from back to front on load, and on scroll the row slides sideways as the page moves, linked to scroll.

**When not.** Services and anything without a collectible physical product. Give the row an accessible list of the items it shows.

### An endless flow you push

**What it is.** Many small works travel slowly along one shape (a spiral, a loop, a wave) that is itself a metaphor for the craft: a loop for a knitter, a river for a ferry company's routes, a rising line for a climbing-rope maker. The visitor pushes the flow forward and back; there is no end to hit.

**Suits.** A jeweller's body of small, similar pieces; a photographer's daily prints; a florist's season.

**Desktop.** Items ride a path built from smooth curves (cubic segments with exact tangents; a polyline makes rotating items visibly step at each corner). Drift slowly (the whole path taking a minute or two). Wheel, swipe and arrow keys add to a pending push that eases out over a fraction of a second, then drift resumes. Fade items in near the start of the path and out near its end so the wrap is never seen. Give the moving shape something still to hang from: a single word set as wide as the screen. Measure the rendered word and scale it to fit, after its font has loaded, because a guessed size is wrong on some width.

**Phone.** Size the shape wider than the screen, so the left and right edges crop it and the items stay large enough to see; swipes push the flow.

**Motion.** *None:* the shape, still. *Subtle:* drift only. *Animated:* drift plus pushing.

**When not.** Any page with content below. Capturing the wheel is only acceptable when the hero is the whole page; on a scrolling page, push with drag only and leave the wheel to the page.

### The map as the menu

**What it is.** A real line map is the navigation. Regions, dots and a text list are three linked controls for one choice: point at any of them and all three highlight together. The active region fills with a moving picture of that place; clicking slides the map aside and opens that place's story, leaving a sliver of map with a "Back" control.

**Suits.** A restaurant group, a builder with service areas, a walking-tour company, a charity working in several places.

**Desktop.** Build the map from real geodata, simplified, with hairline non-scaling lines: precision reads as credibility. The active dot grows into a marker that says, in a few words, what clicking does. Detail slides in over about a second; the remaining narrow sliver of map is the breadcrumb.

**Starting values (s20):** three to seven spots: under three is a toggle; over seven the list stops being read at a glance and the spots begin to collide. One choice is active from first paint, since a place with nothing lit gives no clue that it responds; the default spot shows the preview, the invitation and the linked list in their working state. The preview inside a region arrives in 0.5–0.7 s and leaves in about two-thirds of that, the leaving picture clearing first so two full previews are never on the map at equal strength. The active dot grows to about four times its width (56–64px), room for a simple glyph and a full touch target and still smaller than the smallest region, after the preview has started, with two or three words naming the real action, so the order is "this place, this is what's there, press here". Only the active spot carries it.

**Starting values (s20, opening):** the slide aside is one move of 1.0–1.2 s on a strong in-out curve, the place travelling about a third of the frame's width and the content stopping against a strip of the place about 5% of the frame wide and never under 56px: the narrowest strip that still shows recognisable lines and holds a 44px Back control. Back is the same move in reverse at 0.75–1× of the opening (`motion/transitions-between-states.md` §13), landing on the same active choice with its preview and invitation as they were.

**Phone.** Regions become a scrolling chip row that auto-scrolls to the active chip; the map sits above; stories stack picture over text.

**Motion.** *None:* list and map, still, linked by colour. *Subtle:* highlight fades of about half a second, leaving slightly faster than arriving. *Animated:* the lines draw themselves on load, and a scroll-linked moment as the hero leaves zooms toward the active region.

**When not.** When location doesn't matter to the content, or each region has nothing to show.

### One object to handle

**What it is.** One physical object the client makes (a label, a garment, a poster, a bowl, a rope) that the visitor can grab anywhere, drag in space and release; it falls back and settles. The headline is a dare to touch it.

**Suits.** Studios whose craft is the proof: a printer, a textile mill, a sign-maker, a design studio, a toy maker.

**Desktop.** Physically simulated where it matters (cloth, rope, a spring), with a warm-up before the first frame so it appears already at rest, never flat. Grab with no jump (`motion/pointer-reactive.md`, "Grab a point in space"). A slight asymmetry in how it hangs or sits reads as real. Cursor changes to "grab" when a grab would succeed.

**Starting values (s11):** for a filmed object, one full turn per drag of about two-thirds of the stage width, so any view is one gesture away. On release keep the speed and decay it with a time constant of about 0.3 s (0.25–0.4 s by weight), so a flick brings the next face round without spinning past. A position marker under the subject shows the range; named views turn the short way at about 0.3 s per quarter turn.

**Phone.** Block default touch only when the finger lands on the object, and only block moves while dragging; everywhere else the page scrolls. A styled still of the same object (tilted, shadowed) for missing WebGL, failed shaders or a lost context.

**Motion.** *None:* the still. *Subtle:* the object at rest, grabbable. *Animated:* plus a faint wind or breath at rest, and on scroll the object eases out of frame or settles flat as the next section arrives.

**When not.** Serious, conservative subjects; objects unrelated to what the client does. Give the canvas a label saying what it shows and that it can be tugged.

### Scene chooser

**What it is.** Several full-screen scenes stacked, with a row of named text buttons ("Morning", "Rain", "Fireside") that crossfade between them. The visitor chooses the mood, which is the product's promise made literal.

**Suits.** A spa with distinct treatment rooms, a hotel with distinct rooms, a sound designer, a lighting shop, a café's spaces.

**Desktop.** Real buttons with a pressed state, one scene playing at a time (pause the hidden ones). Crossfade of most of a second, bridged with a light blur if the scenes differ sharply, and ignore clicks until it lands. Tune text contrast per scene (dark ink over a light scene, light over a dark one, changing slightly before the crossfade finishes) rather than one heavy scrim over all of them.

**Starting values (s20):** for two to four choices that trade places, every state's pictures are already mounted in every position and the switch shows or hides them, since an element whose file is changed at the press has nothing new to paint until the download ends and the previous picture lingers under the new name. Name, text, spot labels and the things in the spots change in one frame. A study value beside the crossfade of most of a second above, which stays the default for a mood chooser: only the backdrop takes time, a 0.2–0.3 s crossfade, short because the frame-0 change has already answered the press. The order of the set is fixed, so stepping round returns to the first state exactly.

**Phone.** Buttons in one row at the bottom, inside the safe area. Smaller video files.

**Motion.** *None:* still frames per scene. *Subtle:* the crossfade. *Animated:* plus a slow push-in on the current scene tied to scroll.

**When not.** When the moods are interchangeable stock footage; then the choice says nothing.

### A reel you can grab and fling

**What it is.** A row of tall media cards drifting slowly sideways, curved like the inside of a cylinder so the visitor feels surrounded. Grab it, it follows 1:1; let go, it coasts, then hands back to the slow drift instead of stopping dead.

**Suits.** Course libraries, a recipe channel, a music school's student clips, a dance studio's class reels.

**Desktop.** Card geometry from each card's distance to the centre: outer cards wider and taller so they lean. To play many clips cheaply, pack them as a tile grid in one video file and offset each card to its tile: one download, one clock, all in sync. Momentum dies away within a second or so.

**Starting values (s08):** edge cards start a quarter to a third larger than the middle one: enough to feel surrounded, not so much that the edges hide the middle. Width grows with the square of the distance from the centre and height a little faster (a power of 2.5–3), so the middle three stay near-rectangular; each side edge of a card takes the height for its own distance, so each card is a wedge of the wall. Push each centre outward by the width its neighbours gained, so the gap stays constant. No blur and no dimming, since nothing is ranked, and nothing to choose rides on it. On a phone keep the curve and the drag in a band a quarter to a third of the screen high, under the copy and above the action.

**Phone.** Same row in a shorter band (roughly a third of the screen height); drag works by touch with `touch-action: pan-y`.

**Motion.** *None:* a still row with poster frames. *Subtle:* drift. *Animated:* drift, fling, and a scroll-linked change in drift speed.

**When not.** When cards must also be clicked: separate drag from click (a drag of more than a few pixels cancels the click). Heavy per-frame clipping costs CPU on phones.

## Moves and moments

### The dare headline

**Move:** The headline tells the visitor what to do, in a few words, as an invitation or a dare. The rest of the copy explains the product.

**Why it works:** It removes the "what do I do?" pause. A goal in two words is a reason to touch.

**How to build it:** Two lines: the instruction at full ink, the dare or the softer half at about 50% ink. Keep it under eight words. The interaction must answer within one frame of the first touch.

**Phone:** The wording changes with the input: "Move" becomes "Drag" or "Tap". Detect it from `pointer: coarse`, not from width.

**Motion level:** Subtle and animated.

**When not to use it:** When the action is buying something serious; a dare trivialises it.

### A hint that leaves after the first use

**Move:** A small line or badge says what can be done ("Move a booking", "Hover to see inside"), and fades away once the visitor has done it.

**Why it works:** Hidden affordances fail silently. The hint costs nothing once it has done its job.

**How to build it:** A quiet panel or caption near the object, 12–14px. Fade it out quickly on the first successful interaction and remember that for the session.

**Phone:** Always shown on touch until the first tap or drag; wording matches the gesture.

**Motion level:** All levels where something is interactive.

**When not to use it:** When the object's affordance is already obvious (a real button, a text field).

### Marks that heal

**Move:** Anything the visitor does to the scene (a reveal, a tear, a ripple, a wipe) fades back to the original within one to three seconds.

**Why it works:** Play leaves no damage, so people play again; the composition is always restored for the next look.

**How to build it:** Store the marks in a small offscreen buffer that decays exponentially (a time constant under a second feels lively; two to three seconds feels like slow healing). Stop the loop when the remaining energy falls below a threshold.

**Phone:** Marks are made only while the finger is down.

**Motion level:** Subtle and animated.

**When not to use it:** When the mark is the point (a drawing toy the visitor wants to keep).

### The idle demonstration

**Move:** Before anyone touches it, the toy shows itself once: the object turns a full circle, a virtual pointer sweeps the shelf, a step moves along the workflow.

**Why it works:** It teaches the interaction without words, and on touch devices it is how people see what a mouse would show.

**How to build it:** One run on load (a second or two on an eased curve), then wait. After several seconds with no input, a gentle repeat may run. Any input cancels it at once.

**Starting values (s11):** for filmed footage, start the drift after the headline's reading time plus a second (about four words a second, never under 2.5 s), on a slow sine 15–20° each way, capped half-way to either end so it never shows an end pose the visitor hasn't reached, at 8–12 s a cycle. Write it to the pointer's own target, so a hand takes over at once. For a full-turn object, the demonstration is one turn of 1.2–2 s.

**Starting values (s17):** for a lens or trail, a virtual pointer wanders over the part of the subject that differs most, a fifth to a third of the subject's width each way: enough to show the second state is there, too little to show all of it. Two sines, one per axis, with periods that share no factor (start at 7 s and 11 s), so the path closes only after over a minute and each period reads as looking round, not shaking. It writes to the pointer's own target, so a real hand takes over in the same frame. It runs longer than five seconds, so the pause rule under "When not to use it" applies.

**Phone:** Runs on load and when the toy scrolls into view.

**Motion level:** Subtle and animated. With reduced motion, show the end state of the demonstration instead.

**When not to use it:** When it would loop forever: anything that moves on its own for more than five seconds needs a pause control (`MOTION.md` principle 11).

### Hide the swap behind something that belongs to the scene

**Move:** When the scene changes state, something from its world (fog, steam, a sparkle of light, a shutter, a passing cloud) covers the subject at the moment of change, and the new state emerges from it.

**Why it works:** The visitor sees a transformation instead of a cut, and the dip-and-return has a physical rhythm that reads as time passing.

**How to build it:** Cover fast (a fifth to a third of a second), swap on the first frame past full cover, reveal about three times slower on a strong ease-out. Drive everything from one clock measured from the click, and queue clicks that arrive mid-change.

**Starting values (s20):** inside a dive into a place, the swap happens under a cover from the scene's own world, with the timing above. The new picture's layers rise from below, far layer first and near layer last, each starting 6–8% of the step later; set the place's name in the gap between two of those layers, so part of the picture passes in front of the letters and the name belongs to the scene instead of lying on top of it. The action arrives in the last 10–15% of the step, alone.

**Starting values (s17):** margins round the swap, counted in frames: a study value beside "swap on the first frame past full cover", which stays the default. The cover reaches full strength two to four frames before the swap and starts to clear three to six frames after it, because a dip of a quarter of a second is only fifteen frames and with these margins one dropped frame cannot expose the swap.

**Phone:** Same, on tap.

**Motion level:** Animated. With reduced motion, swap instantly.

**When not to use it:** When the occluder has nothing to do with the client (fog for a law firm).

### One value drives every colour

**Move:** A single number from 0 to 1 describes the scene's state, and every colour (background, text, buttons, logo) is mixed from it.

**Why it works:** Nothing drifts out of step; buttons invert exactly when the ground behind them changes.

**How to build it:** `color-mix()` between two tokens by that value; ease the value over the middle part of the change rather than all of it, and a second, slightly later value for one phrase if a two-step change helps. During the change, dip non-essential UI a little in opacity and keep one phrase fully solid as an anchor.

**Starting values (s17):** two study values beside the defaults above, which stay. In a covered swap of length T, the value starts when the cover is about half risen and finishes by the middle of T, while the subject is still on its way back, because nobody is reading during those frames, so the ink's own midpoint is never read. Secondary text falls to 15–35% of its strength through the middle of the change, the study value in place of "a little" above, low enough that its weakest-contrast frames are not on show. The action never falls below the strength at which it still holds 3:1 against the midpoint ground (usually 40–50%), so it can be found at any instant, and the promise stays at full strength: it is the constant, seen not changing.

**Phone:** Same.

**Motion level:** Subtle and animated.

**When not to use it:** When the two states use unrelated palettes; mix only between colours that are steps of one brand system.

### The scroll hand-off

**Move:** On an animated website, the hero's toy ends with a scroll-linked moment that carries its result into the next section: the answer unfolds from the input, the reveal widens to fill the frame, the miniature shrinks into a feature card, the map zooms to the chosen place.

**Why it works:** The hero stops being a separate gadget and becomes the first sentence of the page's argument.

**How to build it:** Map the hero's exit progress (0 when its bottom reaches the bottom of the viewport, 1 when it leaves the top) to one property of the toy. Linear mapping; the scroll is the easing. Keep it reversible.

**Phone:** Works the same; shorten the distance (about 60% of desktop).

**Motion level:** Animated.

**When not to use it:** At still or subtle levels, the toy simply scrolls away.

### Footage the pointer scrubs

**Move:** A short clip from the client's world (steam off a cup, a flag of fabric in a draught, water over stones) stops being a backdrop: the pointer's horizontal position chooses its frame, so moving across the page drags the motion along.

**Why it works:** Direct cause and effect makes a decorative layer something the visitor owns, and it costs one small clip instead of a 3D scene.

**How to build it:** Capture a few dozen frames of a short loop once, map smoothed pointer x (0 to 1) to a frame index and blend the two nearest frames so it never steps. A slow idle sway keeps it alive when the pointer rests. Key the clip onto the page colour if it sits over the layout. Show one still frame until the frames are ready.

**Starting values (s11):** for a filmed subject, choose the phone driver by purpose. Inspection: drag on the subject plus named views at 44px, with the gesture decided in the first 6px. Presence: the idle drift alone, starting at once.

**Phone:** No cursor, so drive the frame from scroll progress through the hero, or from a drag on the band only (`touch-action: pan-y`).

**Motion level:** Subtle (scrub only) and animated (scrub plus the scroll version).

**When not to use it:** When the footage means nothing to the client, or the audience is almost all on touch. Reduced motion shows the still.

### Hand off from a clip to the live scene without a jump

**Move:** An opening clip ends on a frame identical to the still layers of the interactive scene, then fades over them, so the visitor sees one continuous shot that suddenly answers the pointer.

**Why it works:** The cut is invisible; the only sign of the switch is that the scene starts responding.

**How to build it:** Produce the clip and the layered stills as matching assets from one framing. Crossfade the clip in over its first frame and out over its last. Drive every intro element from one master clock (paused animations whose time is set from elapsed time each frame) so nothing drifts, and add a time-out that starts the scene even if media stalls. Keep the whole intro short (a few seconds) and play it once per session.

**Phone:** Smaller clip, same hand-off; if data saver is on, skip the clip and start on the still.

**Motion level:** Animated. Reduced motion skips the clip and shows the final frame.

**When not to use it:** When the footage and stills can't be made to match exactly; a visible jump is worse than no clip.

### Two levels of commitment side by side

**Move:** The primary action ("Book a demo", "Start a commission") sits beside a lighter one: a round play button with no label, or "Try it here", which scrolls to the toy.

**Why it works:** The visitor chooses how much to commit; the play icon is understood without words.

**How to build it:** Solid primary pill; secondary as a 44–56px circle with a soft shadow and an accessible label.

**Phone:** Both stay visible in the first viewport, primary first.

**Motion level:** All.

**When not to use it:** When there is no second thing to offer; don't add a play button with no video behind it.

## Content rules

- **The toy is real or it is clearly a demonstration.** A field that doesn't send, a player that doesn't play, a "saved" that saves nothing: each is a fake affordance. Either wire it, or label the region as a demonstration.
- **Example content is specific and true to the product.** A filled-in request names real things the client handles. Sample readings and figures are marked as examples. Health, money and safety numbers never pass as claims.
- **Headline:** under eight words, saying what to do or what the product does. Supporting line: one sentence, under 25 words.
- **Hints:** under five words.
- **Nothing essential lives only in the revealed or hovered layer.** Prices, the offer and the action are visible without interaction.
- **No invented proof around the toy.** No user counts, ratings or logo rows unless they come from `facts.json`.
- **Leave out:** a second toy in the hero, autoplaying sound, instructions longer than a line.

## How it turns into slop

The stock version is a cursor spotlight or a tilt card added to a generic hero because it is fun, with nothing to do with the product: a glowing circle following the mouse over a stock photo, a 3D blob you can spin, a "Try it" field that only shakes. On a phone it does nothing.

Checks:

- **The competitor test:** would this toy work, unchanged, for a competitor? Then it doesn't act out the product.
- **The five-second test** (`STRUCTURE.md` §7): can someone say what the company does and what to click without touching anything?
- **The thumb test:** try it with a thumb at 360, 390 and 430 wide and in landscape. Does it do something, and can you still scroll past it?
- **The keyboard test:** can the action, and any choice the toy offers, be reached and operated without a pointer?
- **The off test:** with reduced motion, no WebGL and no JavaScript, does the hero still say the same thing?
- **The honesty test:** does every control do what it looks like it does?
