# How it works

This section answers the visitor's third question, **"How does it work?"** (`STRUCTURE.md` §1). Its jobs:

1. **Show a real sequence as a sequence.** The layout itself should say "this comes before that": steps, a staircase, a line things cross, a timeline to scale.
2. **Make the invisible visible.** Most services worth explaining happen out of sight: a document is checked, data is encrypted, a loaf proves overnight, a case is prepared. This section gives that process a picture.
3. **Put the client at the point of change.** The product, the firm or the person is the thing that does the transforming. The visitor should see where.

It is the section where motion explains most and decorates least. On an animated website this is often where the signature motion lives.

Related files: Study: `studies/s07-product-scroll-story.md` (one product posed per beat, with a proof beat and a landing). Study: `studies/s23-chapter-rail-one-stage.md` (one stage that takes a new condition per chapter: a panel, an object on a ruler, or a playhead). Study: `studies/s26-one-object-step-by-step.md` (one product used step by step, its real parts moving, a note per step).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A process whose stages build on each other (a method, a programme, a renovation) | **Staircase of stages** |
| A product that turns X into Y, many times over (documents, photos, translations, tax returns) | **Line the work crosses** (the belt) |
| Many kinds of input passing one check or gate (compliance, quality control, triage) | **Many in, one gate, all out** |
| One input, one transformation, one output (encryption, a scan, an appraisal) | **Three-node pipeline** |
| One input that produces many results (a photo into campaign images, a brief into options) | **One in, many out** |
| A tangible making process told as a story (ingredients to product, raw to finished) | **Composed states, scrubbed** |
| A journey through places or stages with footage of it (a service route, a site, a building) | **Pinned film with a list that takes over** |
| Four or five distinct steps, each with its own picture | **Steps that fall away** |
| A software workflow shown in the product itself | **Stages over one demo panel** |
| A choice process (configure, customise, book) | **Camera moves on one object** |
| A lifecycle or history of one thing | **One object, changing surface** |
| An input-led product understood from one example | **The filled-in example** |
| One physical product whose sides each answer a step (what's inside, how it's sealed, how it's used) | **One product, posed per step** |

## Layouts

### Staircase of stages

**What it is.** The stages are laid out as a rising staircase: each stage chip sits a little higher than the one before, with a thin line hanging from it and the stage's tasks listed beside the line. Height maps to progress, so "this builds up" is shown, not claimed.

**Suits.** Methods that compound: a consultancy's four phases, a fitness programme, a school year, a garden designed then planted then established. Up to five stages.

**Desktop.** A box with a fixed aspect (wide, roughly 5:2), stages positioned in vw so the whole figure scales as one piece. Space the stages evenly across the box and raise each one by a small, constant step (2–4% of the box width reads as climbing without looking like a chart). From each chip hang a 1px line about 40–45% of the box height, fading to transparent at its foot so it dissolves instead of stopping. Name each stage with one active verb, and list three or four short nouns of what happens in it.

**Phone.** A different structure, not the desktop one shrunk: stages stacked vertically, alternating left and right, each line on the outer side, line height at least 100–140px so the path still reads. The zigzag keeps a sense of path while reading as a list. Keep both structures fed from the same content so they can't drift apart.

**Motion.** *None:* the shape carries it. *Subtle:* the stages rise into their steps once, lowest first. *Animated:* scroll draws the path from stage to stage; each chip settles on its step as the path reaches it, and its line drops and its tasks appear.

**When not.** Stages that don't build on each other, or more than five.

### Line the work crosses (the belt)

**What it is.** A row of "before" items drifts through a fixed line. On one side each item is raw; at the line it changes; on the other it is finished. A readout fixed at the line names what is happening to the item crossing it. The line is the client. Fully specified as `MOTION.md` recipe C; this is where it belongs.

**Suits.** Any "we turn X into Y" offer: translation, retouching, bookkeeping, tailoring alterations, document drafting.

**How designs vary it.** The line can be a plain rule, a scanner glow, or the client's mark. The change at the line can be a clean clip, a dither of pixels pinned to the item that thins away from the line, or a short spark of particles. The "after" side can fade out toward the screen edge (transparent at 0, solid by about 24vw) so attention stays at the line. The raw items should be complete, real-looking artefacts of a single plausible type each (`README.md`, "Real content inside the visual"), sized in `cqw` so each scales as one piece.

**Phone.** Card size switches to vw; the belt takes about 55% of the small viewport height. Holding pauses, dragging scrubs, `touch-action: pan-y` keeps the page scrolling.

**Motion.** Fits *animated* best. *Subtle:* the belt moves only when scrolled. *None:* one item stopped halfway across the line.

**When not.** If before and after don't look different, or if items must be read carefully.

### Many in, one gate, all out

**What it is.** A small flow diagram: several kinds of input on the left, one central hub carrying the client's mark, the same number of approved outputs on the right. The shape is the value: many things go in, one place checks them, all come out clean.

**Suits.** Screening, compliance, quality control, triage. Also a vet practice (many worries in, one clinic, all pets seen), an editor (drafts in, one desk, finished pieces out).

**Desktop.** A card beside the headline or the section heading: grey input pills with icons, connector lines into a hub tile, output pills edged in the accent. Lines at about 40% ink so the diagram stays secondary to the words. A line can leave the hub and be clipped by the card edge, hinting the system continues. Anchor the card to its side and scale it (around 0.8) so it never crowds the copy.

**Phone.** Stack below the copy and turn the diagram vertical: inputs on top, hub in the middle, outputs below.

**Motion.** Play the process in causal order: the card appears, connectors draw from the inputs to the hub, the hub answers (a small scale pop from .9, or a ring), then outputs light up one by one. About 1.8s if timed; on an animated website, scrubbed across the section. Static and complete under reduced motion.

**When not.** Many branches; sequential lighting then takes too long.

### Three-node pipeline

**What it is.** Input → the product's mark → output, joined by one line. A bright pulse travels along the line, bursts at the middle node, then carries on to the output, which lights up on arrival.

**Suits.** One clear transformation: encryption, a medical scan, a valuation, a cleaning service (dirty → the van → clean).

**Build.** Measure the three nodes and draw the connecting path through their centres; redo it whenever the layout changes. The pulse is a gradient with a short bright band (a tenth of the path or less) moved along the stroke, with a blurred duplicate of the stroke underneath for glow. Split one cycle into four beats of roughly equal length: the pulse travels in (the input node brightens as it leaves), the centre bursts (a ring scaling from well under to well over its size while fading), the pulse travels out (the output lights once the pulse is most of the way there), then a longer rest. A cycle of 3–4s feels calm.

**Phone.** Same diagram, nodes shrunk; or vertical.

**Motion.** *Animated:* scrub the pulse with scroll instead of looping, so it plays once per pass and reverses. *Subtle:* loop it, with a pause control and a stop after a few cycles. *None and reduced motion:* the pulse parked at the centre burst, the most explanatory frame.

**When not.** More than about three nodes; the story gets muddy.

### One in, many out

**What it is.** A wide panel: one plain input on the left, an arrow, and a grid of results on the right that runs off the edge of the screen, with a few results marked as chosen.

**Suits.** Products and services that produce options: a photographer's single shoot into a set, an architect's brief into schemes, a florist's order into arrangements.

**Build.** The results grid has rounded corners on the left only and no right border, so it reads as continuing. Selected cells get an inset 2px outline and a check badge, which shows the visitor's role: they choose.

**Phone.** Replace, don't squeeze: a simpler three-column collage under the input.

**Motion.** *None:* the full grid with its marks. *Subtle:* the grid fades in as one block, marks a beat later. *Animated:* results fill in cell by cell as the section scrolls, from the arrow outward; the selection marks land last.

**When not.** Output that isn't visual.

### Composed states, scrubbed

**What it is.** A short run of complete layouts, each good enough to stand as a poster, set in the order of the process: what goes in, how it is brought together, the change, the result. Scrolling moves from one layout to the next, and nothing is swapped on the way. The same things are on stage throughout; only where they sit, how big they are, how they are turned and whether they show differ from layout to layout. So the visitor sees the inputs themselves turn into the product. Use as many layouts as the process has real steps, and few enough to scroll through in one sitting.

**Suits.** Any tangible "inputs become result" story: a bakery's flour to loaf, a carpenter's timber to table, a law firm's documents to a filed case.

**Build.**
- Author every layout on one frame, in frame units (`sections/05-hero-composition-and-scaling.md`, "The scaled stage").
- One progress number from scroll sets everything, so the story runs backwards as readily as forwards. A step is about one screen of scroll, with a floor so that a short, wide window doesn't make the steps too small to control. Fix the step length when the width changes, not on every resize, so a phone's toolbar sliding away doesn't shift the story.
- Choose one way to move between layouts and keep to it. *All together:* every element blends from its place in one layout to its place in the next at once; it is calm, and each rest reads as a poster. *In turn:* each element owns its own overlapping slice of the step, so parts land one after another; it reads as assembly and lets the visitor count the parts.
- Write offstage places relative to the real viewport edges ("just below the bottom"), not as fixed numbers, so hidden parts stay hidden on every aspect ratio.
- Rests, settling and keys are in `styles/collage-cutout.md`, "Ingredients become the product".

**Phone.** Author a second, portrait frame and choose between the two by aspect, not by width. On a phone wider than the portrait frame was drawn for, spread the side positions outward from the centre in proportion, so the composition fills the width.

**Motion.** *Animated* only. Reduced motion: still a scroll-driven story, but settling and key jumps snap; no autonomous movement.

**When not.** No tangible process; long reading pages.

### Pinned film with a list that takes over

**What it is.** A pre-rendered camera move (a drive along a route, a fly-through of a site) is scrubbed by scroll in a pinned scene, while a numbered process list takes over one corner. As the film reaches each part of the journey, the matching step in the list opens.

**Suits.** Services that move through places: staffing to a site, delivery from depot to door, a tour, a building process.

**Build.** A tall track (3–5 screens, one per step plus a little) with a sticky full-height scene. Scrub as in `MOTION.md` recipe E; have the clip encoded with frequent keyframes (every few frames) so seeking is instant, and keep a lighter clip for small screens. The list enters early in the progress (within the first quarter), each step owns its own progress range, and an open row expands by animating its grid row from 0fr to 1fr.

**Phone.** A shorter pin (`TOUCH.md` §3), the smaller clip, and the list below the scene rather than in a corner if the corner would cover the subject.

**Motion.** *Animated* only. Reduced motion: replace the film with stills, one per step, beside the list.

**When not.** Many steps; long pins tire people.

### Steps that fall away

**What it is.** Each step is a full-screen panel. As you scroll past one, it pins, tips back in 3D, shrinks and fades while the next slides up over it, like a stack of cards being worked through.

**Suits.** Four or five steps with a strong picture each: an onboarding, a treatment plan, a course's modules.

**Build.** Give the wrapper a very large perspective (two to three times the viewport width) so the tip looks like a slow fall, not a flip. Each panel pins for about one viewport and scrubs toward a backward tilt of 30–45°, a scale near 0.7 and a twist of a few degrees, chosen at random once per visit so the stack looks handled. Fade it out across the last half viewport. The final panel never moves.

**Phone.** Panels become a two-column grid or a plain sequence; no 3D tipping.

**Motion.** *Animated.* Reduced motion: the panels simply scroll.

**When not.** Text-heavy steps; visitors hunting for one detail.

### Stages over one demo panel

**What it is.** A segmented control naming the stages of the workflow, over one large media panel. Each stage swaps a small interface card over the same background, each with a concrete state (a progress bar at a quarter, a checklist half done, all checks passed) so the sequence reads as progress.

**Suits.** Software; also service tracking (a repair from booked to collected).

**Build.** One row of segments on desktop with thin dividers, a 2×2 grid on phones. Overlay fades about 0.4s; the inner card 0.5s. The states use the product's own interface words.

**Motion.** If it auto-advances (every 4s), it pauses on hover and focus, stops after a manual choice and has a pause control (`MOTION.md` principle 11). On an animated website, prefer scroll: pin the panel and let each stage own a quarter of the scroll.

**Starting values (s23):** the background loop or picture never restarts; only the card changes. The old card clears quickly or cuts before the new one arrives, so two different cards never sit half-visible in the centre. Where consecutive stages share a chart or a meter, animate its values to the new state in under a second, with a short stagger so the eye is walked across it, and keep the chart itself in place.

**When not.** If the stages don't match the real product.

### Camera moves on one object

**What it is.** A multi-step choice is one continuous scene. Each step is a camera move on the same object: zoom into the part being chosen, open a circular portal from that part into the next view, end on a light summary sheet that wipes in. The visitor always knows where they are.

**Suits.** Configuring something physical: a sofa, a kitchen, a garden room, a made-to-measure suit, a wedding cake.

**Build.** Put the whole scene on one layer and zoom it around a point on the ground line, so the object stays planted instead of floating up as it grows. Aim the zoom so the part being chosen sits a little left of centre on desktop (about a third of the way across, leaving room for options) and dead centre on phones. A portal is a growing circular clip that follows the part's live position on screen; the view inside starts zoomed in two to three times and settles to normal size as the circle opens. A new variant appears inside a circle spreading from the object over about half a second. The summary sheet wipes in on a fast-start, long-tail curve (1–1.5s) and lists each choice beside its swatch.

**Input rules (the important part).** Only tabs and a "next" button change step. Wheel, swipe and arrows only browse options within a step and stop at the ends. Clicking an option previews it and never advances. Keep one pending request: whatever the visitor asked for last runs when the current animation ends, so fast input is never lost. Treat input as a new gesture only after a short quiet gap (150–250ms) or a change of direction, so a trackpad's momentum can't throw anyone two steps ahead. On touch, count a swipe only past about 40–60px and when it is plainly vertical rather than horizontal.

**Phone.** Tap halves of the screen to step back and forward; swatches in a bottom sheet.

**Motion.** *Animated.* Reduced motion: cuts instead of zooms; the summary appears without the wipe.

**When not.** Dozens of options; services without consistent, well-registered imagery.

### One object, changing surface

**What it is.** One constant object stays centred while its surface or state changes per stage, with a two-line caption (when, and what). A tree through the seasons, a building through its renovation, a garment through its fittings.

**Desktop.** A pinned stage with the object at the centre, a stage counter or thin timeline along one edge, and the caption in a fixed spot so only its words change. Each stage gets an equal share of the scroll.

**Phone.** The same stage at full width, the caption under the object; a shorter pin (`TOUCH.md` §3), or tap steps along the timeline.

**Motion.** *Animated:* scroll drives the stage; the object never leaves and its surface crossfades or wipes between states. *Subtle:* tap or click the timeline to change stage. *None:* a row of small stills, one per stage, with captions.

**Starting values (s23):** on a ruler, two to four minor ticks between each pair of stages give a drag somewhere to be while the stage still lands on whole stages. Ticks within two or three places of the pointer swell by a third to a half of full height, eased with a 40–80 ms time constant, and always stay below the active tick, so "where I am" outranks "where I would land". The object's state lands within 0.25–0.5 s, the short end when it is scrubbed, so each landing is crisp; it never changes size. A one- or two-line caption crosses old and new in a fixed-height box in 0.15–0.25 s, since it is short enough to cross in view.

**When not.** If the stages don't happen to one thing.

### The filled-in example

**What it is.** For an input-led product, the input is shown already filled with one specific, realistic request in the client's domain, with the result beside or below it. No diagram needed.

**Desktop.** The input at real size, the request already in it, the result card beside or under it with the product's own layout.

**Phone.** Input above result, the request shortened to one line, field text at 16px so the browser doesn't zoom.

**Motion.** *None:* both filled. *Subtle:* the request types in once (12–20 characters a second), then the result settles. *Animated:* scroll types the request and builds the result, reversibly.

**Rule.** A field that looks real must either work or take the visitor straight to the real thing (sign-up, booking). A dead field that swallows typing is a faked interaction. The example request must be one the product really handles.

**When not.** Products whose input is not text or a simple choice; the example then needs a diagram instead.

### One product, posed per step

**What it is.** The product is drawn once, in a fixed layer above the section backgrounds and below the text, and each step of the explanation gives it a new pose: lid open to show what's inside, turned to show the seal, tipped to show how it pours. Scrolling glides it from pose to pose while the words change beside it. The page becomes a guided turnaround of one object.

**Suits.** One physical product with several sides worth explaining: a packaged food, a bottle, a tool, a piece of hardware, a watch.

**Build.** Store each pose as fractions of the screen (centre x and y, height as a share of the viewport, tilt), with a separate set for small screens. Between two steps, remap progress so the move finishes in the first two thirds of the step and the object sits still while the text settles; then damp the shown pose toward the target each frame so fast scrolling stays smooth. Fully reversible. Let a soft light in the background move with the product's pose, so each section reads as the same stage lit from a new angle, and keep the section edges flat so they join without seams.

**Starting values (s07):** the turn to the evidence takes a tenth to a sixth of the stretch, so one wheel notch can't snap it round. Three or four facts, one lit: brighten the surface behind it and leave its lettering at full strength, dim the rest more than halfway toward the surface, and sweep light along the active line in about 0.5 s. Move the product so the fact sits level with its headline; the copy block stays put.

**Phone.** Separate poses: the product in the upper half, text below, smaller turns.

**Motion.** *Animated* only. *Subtle:* a still pose per step, crossfading as each section arrives. Reduced motion: still poses, no glide.

**When not.** Products without a strong shape, or text-dense steps where a large moving object competes with reading.

**Steps of use.** When the steps are the buyer using the product (fold, fit, switch on, choose a colour), this is the "one object, step by step" choice (`DIRECTIONS.md` §3): name each step with a handwritten note and an arrow on the product (`motion/product-in-motion.md` §14), move its real parts where they move (§13), and end on the buy card.

## Moves and moments

### Park the change halfway

- **Move:** whatever the process, the still and reduced-motion version shows it mid-change: one item half across the line, the pulse at the centre node, the stage halfway up the stairs.
- **Why it works:** the halfway frame shows before, the agent of change and after in one picture. The explanation survives without movement.
- **How to build it:** set the starting position so that the page loads with one item caught part-way through the change, far enough in (a tenth to a quarter of its width) that both its before and its after can be read; under reduced motion set speed to 0 and keep dragging on (`MOTION.md` recipe C).
- **Phone:** identical.
- **Motion level:** all three; it is the "none" version of every layout above.
- **When not to use it:** never skip it.

### Every state is a function of progress

- **Move:** in a scrubbed scene, every piece of interface (list rising, step opening, cue fading) is computed from the same scroll progress, never from timers or one-shot triggers.
- **Why it works:** scrolling back reverses exactly; nothing drifts or gets stuck half-open.
- **How to build it:** one progress value per scene, smoothed once (close a fixed fraction of the gap each frame, around a fifth). Write each element's state as a range on that value: "list fades in over 0.1–0.25", "first step open until 0.6". Expose a way to drive progress from a timeline so you can record exact previews.
- **Starting values (s23):** a timed tour works the same way as a playhead: every pose, reading and label is looked up from the current time alone, so dragging backwards or jumping across needs no special case. One full pass of a self-running stage takes 20–30 s, so a visitor who watches sees everything once; the dwell floors outrank the pass. A jump to a stage lands a few frames before its first movement, so the visitor watches it begin. Leave a text node alone when its words are unchanged, or layout is recomputed every frame for nothing.
- **Phone:** same, with the native scroll as input.
- **Motion level:** animated.
- **When not to use it:** never in a scrubbed scene; one-shot triggers belong only to timed, subtle entrances.

### Settle on release

- **Move:** in a scene of composed states, when the visitor stops scrolling between two states, the scene finishes to the nearer one, biased toward the direction of travel.
- **Why it works:** every resting frame is a designed composition; small nudges spring back, intentional scrolls advance.
- **How to build it:** wait for a short pause in input (100–200ms with no wheel, or the finger lifted and the page still). Then finish the step in the direction the visitor was going if they are more than a small fraction into it (10–15%); otherwise return. Make the settle take time in proportion to the distance left, never under about a quarter of a second, on an ease-out. Any new input cancels it at once. Keyboard: the step keys (arrows, Page, Space) move one state and Home and End jump to the ends, with the duration growing with the distance, from a third of a second to about a second and a half. Touch keeps its own momentum.
- **Phone:** as above; never smooth touch scrolling.
- **Motion level:** animated.
- **When not to use it:** long reading pages; snapping fights slow readers.

### Play the process in causal order

- **Move:** when a diagram enters, it animates in the order the real process runs: inputs, then the path, then the change, then the outputs.
- **Why it works:** the visitor watches the product work once; the order is the explanation.
- **How to build it:** one sequence after the heading has settled. Connectors draw with `stroke-dashoffset` or a `clip-path` wipe left to right; the hub answers on arrival; outputs light 80–120ms apart, gaps shrinking. Total about 1.8s, or the same order mapped to scroll.
- **Phone:** the same order, vertical.
- **Motion level:** subtle (timed, once) or animated (scrubbed).
- **When not to use it:** diagrams with many branches, where a strict order takes too long; light the branches as groups instead.

### The headline lies down

- **Move:** at the start of a pinned scene, the heading tips back and lies into the ground as the camera moves forward, instead of fading.
- **Why it works:** it feels like flying over the words; it clears space with a direction.
- **How to build it:** inside a perspective stage, over roughly the first third of the scene's progress, move the heading up by about a third of the viewport, tip it back around its bottom edge (50–65°) and shrink it slightly (10–15%). Fade it out early, finishing by about a quarter of the progress, so it is gone before it flattens.
- **Phone:** shorter distances (0.66×) or a plain fade.
- **Motion level:** animated.
- **When not to use it:** headings that must stay readable longer.

### A counter at the point of change

- **Move:** a readout riding on the line shows what changes for the item crossing it, at the moment it changes.
- **Why it works:** it names the gain exactly where the eye already is.
- **How to build it:** tabular numerals, a true minus sign, a fixed minimum width (about 8ch) so it doesn't jiggle; ease toward the new value and snap when a new item arrives. The values must come from `facts.json`; otherwise the readout names the step in words ("checking clauses", "matching colour"), not a number.
- **Phone:** above the belt, not on it, if it would cover the item.
- **Motion level:** subtle or animated.
- **When not to use it:** when the change has no single measure; name it in words or leave the readout out.

### Grab the process

- **Move:** the visitor can slow, drag and reverse the process: hover slows it, dragging scrubs with inertia, dragging backwards rebuilds the original from its finished form.
- **Why it works:** reversing proves nothing is faked and invites play.
- **How to build it:** hover eases a 0–1 value in over a quarter second or so and cuts speed by up to about two thirds; while the pointer is down the process follows it exactly; on release, keep the smoothed drag velocity as inertia that decays back to the normal speed. Arrow keys nudge for keyboard users.
- **Phone:** hold to pause, drag to scrub, `touch-action: pan-y`.
- **Motion level:** animated.
- **When not to use it:** processes that must not look reversible (a legal filing, a medical result); dragging backwards there makes the outcome feel provisional.

### Approach, then open

- **Move:** in an explorable scene (a room of products, a map of sites, a model of a building), the first click glides the view up to one item and the second opens its detail, with the item's picture flying from where it sat into the detail view.
- **Why it works:** it separates "look closer" from "commit to the details", and the flying picture keeps the visitor's eye on the same object across the change.
- **How to build it:** the glide takes about a second, with position, turn and height eased on different curves so travel leads and the turn trails, settling the item in the centre with neighbours at the edges. To open, measure the item's on-screen rectangle, animate a flat copy of it to the detail view's image box (about 300ms), and show the real image only when it lands. Escape, a click away or a scroll steps back one level. Always offer a plain list of every item as the fast route.
- **Phone:** first tap approaches, second opens; a back button stays visible.
- **Motion level:** animated; subtle opens the detail with a crossfade.
- **When not to use it:** large catalogues, or visitors who want to compare; give them the list.

### Browse versus step

- **Move:** keep two kinds of input apart: one that browses options inside a step, one that moves between steps.
- **Why it works:** people keep a clear picture of where they are; inertia can't fling them forward.
- **How to build it:** see "Camera moves on one object". One pending request, and a floor of about a second between step changes.
- **Phone:** step buttons always visible; swipes browse.
- **Motion level:** any interactive process.

## Content rules

- **Only a real sequence gets numbers or steps** (`README.md` principle 4). If the client's work isn't sequential, this section is a different layout (features, `07-features-and-services.md`).
- **The steps are the client's steps,** in their words, with their real durations if they give them. "Two weeks from first call to fitted kitchen" as the heading, not "How it works" (`STRUCTURE.md` §1).
- **Step labels are verbs:** "Measure", "Draft", "Fit", not "Phase 01".
- **Three to five stages** is the comfortable range; up to eight only in a scrubbed story.
- **Artefacts inside visuals** (the items on the belt, the input in the example) are complete and of the right type, with placeholder lines for figures (`LESSONS.md` #6).
- **Leave out:** stages invented to fill a row; diagrams with arrows between things that don't cause each other; durations the client hasn't stated.

## How it turns into slop

The stock version: "How it works" with three numbered circles (1, 2, 3) joined by a dotted line, each over an icon and "Sign up / Customise / Launch", fading in left to right.

Checks:
- **Generic steps.** If the steps would fit any product ("Sign up, set up, succeed"), they explain nothing. Name what actually happens.
- **Numbers on a non-sequence.** Three parallel services numbered 01–03 is a tell.
- **A diagram that loops forever** with no pause and no reduced-motion stop. Park it.
- **A pinned scene that is longer than its content.** Every screen of pin should change something the visitor can read.
- **Hijacked scrolling on touch** for a step-by-step scene. Use native scroll or tap steps (`TOUCH.md` §3).
- **Fake interactivity.** An input that accepts typing and does nothing, or tabs that look clickable but aren't.
- **Numbers on the counter or in the vignettes** that aren't facts.
- **The process told twice:** once in the hero and again here in the same words. Pick one home for the full version.
