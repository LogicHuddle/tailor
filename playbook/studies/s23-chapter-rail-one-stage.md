# s23: A rail of chapters drives one stage: the stage stays one subject and takes a new condition, the copy swaps with it, and the rail keeps its own clock

## 1. The idea

A short, always-visible list of chapters changes one thing that never leaves the screen, so the visitor reads the chapters as several truths about one subject, sees at a glance how many there are, and can take them in any order or let them play.

## 2. How the parts fit

There are six parts.

- **The stage** is one scene, object or media panel. It keeps its place, its size and its framing for the whole visit.
- **The states** are what the stage can be, one per chapter. Every state is registered to one shared reference: the same frame, the same object, or the same background under a changing card.
- **The copy slot** is a fixed box holding a heading and a sentence or two, or a two-line caption. Only its words change.
- **The rail** is the list of chapter names with one marker. It is the control, the table of contents and the position indicator at once.
- **The clock** is optional. It advances the rail by itself, shows how long is left, and gives way to the visitor.
- **The guard** makes the latest choice the only one that lands, however slowly a picture loads.

What breaks when a part is missing. Without a shared reference the stage is a slideshow: each chapter looks like a different thing and the visitor counts pictures, not qualities. Without the fixed copy slot the page below jumps on every change. Without the rail the chapters are hidden content that most visitors never find. A clock with no visible fill makes the stage change under the visitor for no reason they can see. A clock that does not yield takes the words away from someone reading them. Without the guard a slow picture from an abandoned choice lands under the wrong words.

Three choices shape everything below.

- **What the stage is.** A *scene* (pictures or clips of one subject) changes by blending. An *object* (one drawn thing with a surface, a pose or a set of values) changes by easing its own properties. A *panel* (one background with a small card over it) changes its card.
- **What the rail is.** A *list* suits three to seven chapters that can be taken in any order. A *ruler* suits an ordered run of up to about ten stages, and gives the visitor somewhere to be between two of them.
- **Whether there is a clock.** None, a *dwell* clock (each chapter is held for a set time, then the next takes over), or a *playhead* (time runs along the ruler and every part of the stage is computed from it).

The active chapter is one value drawn several times (marker, stage, copy, accent, clock), in the sense of `s20-place-as-the-menu.md`. That study's choice is spatial and opens content in place. Here the choice changes a state, and may run on a clock.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The stage holds its outline, position and framing through every chapter; only what it shows inside them changes | A viewer judges change against whatever held still. With outline and position constant, a difference can only be a new condition of the same subject. Let the outline move as well and each chapter looks like a separate item, and the chapters no longer add up to one subject. |
| Every state starts from one shared reference (a common first and last frame, one object, one background) | With a common reference any chapter can follow any other, so the work grows with the number of chapters and not with the number of pairs. It also means a late or half-finished change still shows the right subject. |
| The rail shows every chapter name at once, in one or two words each, with one marker | A complete list answers "how much is there?" before the visitor commits a click, which is what makes sampling feel safe. Short names can be scanned in a glance; the sentence belongs in the copy slot, where it has room. |
| Each chapter's state shows its claim, and no two states look alike at a glance | The stage is the evidence for the word in the rail. If two states can't be told apart, the visitor concludes that the rail does nothing and stops pressing it. |
| The marker moves in the frame of the choice; the stage follows when it is ready | Acknowledgement has to be instant, but a picture can't be. Splitting them lets the control feel immediate while the stage takes the time it needs. |
| Copy and stage run as separate tracks from the same choice; the copy never waits for the picture | Words are local and pictures come over the network. Tying them together makes the whole change as slow as the slowest file. A moment of new words over the old state is acceptable only because every state is the same subject. |
| The copy leaves, changes while hidden and returns, in a box sized for the longest chapter | The visitor sees a finished line go and a finished line come, never letters changing in view. The fixed box keeps everything below the stage still, so the change stays inside the stage. |
| The first paint loads one state; the rest load on first choice, unless the whole set is light | Most visitors open one or two chapters. Paying for every state up front slows the first screen for content that may never be seen. A small set of short loops can be fetched whole, and then every change is instant. |
| A newer choice replaces the one in flight; nothing queues and nothing is locked out | Chapters are peers and the change between them is a blend or an eased value, so there is no authored exit that must finish. The rail has already moved in the frame of the press, so a stage that ignored the press would contradict its own control. Queueing would show chapters nobody is waiting for. |
| The clock is drawn where the eye already is: a line that fills at a constant rate in the active item | A change that is announced is a feature; one that arrives unannounced is an interruption. A steady fill lets the visitor judge whether they have time to finish the sentence. |
| The visitor outranks the clock: pointing or focusing holds it, choosing stops it, and an override lasts for the chapter it was made in | The clock is a courtesy for someone who has not yet acted. Once they act, they have shown what they want to look at. Taking it away again teaches them not to touch the stage. |
| On a ruler, the marks near the pointer rise before anything is chosen, and a chosen stage begins at its opening | The rise shows where a press will land, which makes a thin control easy to hit and safe to explore. Starting a stage just ahead of its opening shows how it begins, so the visitor never lands inside a change already under way. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved for a reason.

### Stage and reference

- **One box, sized once.** The stage takes its size from the layout, never from the current state. For a panel in a section, set the height from the tallest state and keep it for every chapter.
- **Scene: a common frame.** Every clip begins and ends on the reference frame, and a still of that frame sits under the whole stack as the poster and the background. The still and the first loop follow `s02-media-hero-arrival.md`; the seam of each loop follows `sections/03-hero-media-and-legibility.md`, "A loop with no seam".
- **Scene: frame on the subject.** A cover crop keeps the middle of the picture, and the subject is rarely there. Record how far off the middle the subject sits in the reference frame and shift the media box to cancel it, so the subject lands on the same spot of the screen in a wide window and on an upright phone. Check the widest, the squarest and the tallest window the site will meet. If the stage drifts with the pointer, overscale the media by enough to cover the drift at its largest, so no edge shows.
- **Object: constant size, and something under it.** The object never grows or shrinks between chapters. Ground it with a contact shadow or a pool of its own light that reads the current state's colour (`s01-variant-stage-retint.md`, "Contact shadow"). On a narrow window the object is scaled once to fit the width, then held.
- **Panel: the background never restarts.** A loop or picture runs under every chapter untouched. Only the card over it changes. Cards share one centre and one maximum size, so the eye does not hunt for the new one.
- **A small accent may follow the chapter:** one mark, one dot, a status colour or the ground itself. Keep it to one element. It retunes as in `motion/transitions-between-states.md` §11.

### Rail

- **Count.** Three to seven names in a list. Under three is a toggle (`s17-two-states-one-promise.md`). Over seven the list stops being a glance and starts being a menu. A ruler carries up to about ten stages, because it shows ticks and not names.
- **Numbers.** A two-digit index before each name gives the total and the order for free. Keep it when order matters or the set is small enough to count. Drop it first when space runs out.
- **Inactive strength.** Inactive names are text, so the dimmed colour passes 4.5:1 against the worst frame it can sit on (`COLOR.md`). Inside that limit, set them as far below the active ink as the ground allows: further on a flat ground, where the step in strength can carry more of the signal; closer over a picture, where they need the strength to stay readable. Dim with a proven colour, never with opacity, which usually fails the same test. The marker is a second cue, so the active item is never told apart by strength alone.
- **Hover and focus.** A hovered name rises part of the way to full strength, visibly short of the active one, and may shift a few pixels along the reading direction: enough to say "this can be pressed", too little to move its neighbours. Timings follow the interaction layer in `MOTION.md`. The focus ring uses the accent with a visible offset.
- **Marker.** A block beside the active name, a fill behind it or a bar under it. It starts in the frame of the choice and glides on an in-out curve. Take the length from `sections/10-gallery-and-portfolio.md`, "Navigation that indicates, not filters" (0.5–0.6 s), and shorten it towards 0.4 s for a hop between neighbours and whenever a dwell clock runs, where the marker must be home in under a quarter of the dwell. The stretch-then-contract form for a long hop is in the same section.
- **Semantics.** A list rail is a set of real buttons or links, with the current one marked for assistive tech. Arrow keys step when focus is in the rail. A ruler is a slider: focusable, stepped by arrow keys one stage at a time, with its value text naming the stage, not a number. A choice the visitor made is announced in a polite live region without moving focus, as `motion/carousels-and-sliders.md` §6 says. This study narrows that rule in one respect: while the clock is running the region is silent, and it speaks again once the visitor pauses or chooses. A voice that interrupts every few seconds with a change nobody asked for is the spoken form of the problem the pause control exists to solve.

### The ruler

- **Resolution.** Put two to four minor ticks between each pair of stages. They cost nothing at rest and give a drag somewhere to be, so the ruler feels continuous while the stage still lands on whole stages.
- **Three heights.** Minor ticks low enough that the ruler is a quiet line at rest, a sixth to a quarter of full height: the low end on a dense ruler, where taller ticks would read as a solid bar. Stage ticks one and a half to two times the minor ones: enough to be picked out at a glance, not so much that they compete with the active position, which alone stands at full height and full strength. Opacity rises with height, so position is read twice.
- **A swell that follows the pointer.** Ticks within two or three places of the pointer rise by a third to a half of full height, falling off smoothly to each side: the larger rise on a sparse ruler, where there are few ticks to carry it. The swell stays below the active tick, so "where I am" always outranks "where I would land". Ease it with a time constant of 40–80 ms: fast enough to stay under the pointer, slow enough not to flicker. The swell is a preview only. With no pointer on the ruler it sits on the active position.
- **Commit on press or drag.** Hover may commit only on a stage that changes in about a quarter of a second and carries a single line of caption. Anywhere else, hover previews and a press chooses.
- **Hit area.** The visible ticks are thin, so extend the target well past them: 44px tall on touch, and a little beyond each end, so the first and last stages can be reached without precision.
- **End labels.** Name the first and last stage at the ends. Each brightens when its stage is active, which tells the visitor they have reached an end.
- **Jump controls.** On a playhead ruler each stage may have its own button. A press places the playhead just short of that stage's first movement, a few frames early, so the visitor watches the stage begin and never arrives with it half done. Which button is lit is read from the playhead, never from the last press.

### The switch

One choice starts three tracks.

- **Frame 0.** The marker starts, the current-item state moves, the clock's fill empties, and the choice takes the next sequence number.
- **Copy, heading and paragraph.** The hidden swap is `motion/transitions-between-states.md` §2. Here the exit takes 0.35–0.55 s: the short end for one line of heading and a short sentence, or under a dwell clock; the long end for a two-line heading at display size, which has further to travel behind its mask. Heading lines drop behind their masks on a long-tailed ease-out. The paragraph fades and sinks by a third to two-thirds of its own line height, a little faster than the heading, so the heading is the last thing to go and the first to come back. A light blur on the way out is optional; keep it under about a third of the body size, and under the phone limit in that file's "Phone and performance". The return takes the same path. Under a dwell clock, keep the whole exchange under a quarter of the dwell.
- **Copy, a one- or two-line caption.** Stack old and new in one fixed-height box and cross them in 0.15–0.25 s with a slight blur, removing the old line just after: the short end on a ruler that can be scrubbed, where the caption may change several times a second; the long end when stages are only ever stepped. A caption is short enough to cross in view, and has no time for an out-then-in.
- **Scene.** The new picture fades in over 0.8–1.1 s, in-out, the range and the brightness rule of `s17-two-states-one-promise.md`. One more reason moves a chapter stage to the short end: when every state opens on the shared frame, the start of the blend joins two nearly equal pictures. Rewind a chosen clip to its first frame before showing it, so the chapter starts at its beginning. Keep the reference still under the stack, or keep the old layer opaque until the new one is fully up, so the middle of the blend never shows the page ground. Readiness, held frames and pausing the outgoing clip are in `sections/03-hero-media-and-legibility.md`, "Swaps without a flash". At rest exactly one clip is playing.
- **Object.** Ease every property of the live state towards the target at a rate that lands within 0.25–0.5 s: the short end on a ruler, where the visitor is scrubbing and each landing must be crisp; the long end for single, considered choices. The object may answer input with one physical reaction (a turn, a nudge) sized by how far the choice travelled and decaying in under a second. It never changes size.
- **Panel.** The fade lengths are in `sections/08-how-it-works.md`, "Stages over one demo panel". This study adds the order: the old card clears quickly or cuts before the new one arrives. Two different cards never sit half-visible in the centre (`motion/transitions-between-states.md` §1). Where consecutive chapters share a chart or a meter, animate its values to the new state (under a second, with a short stagger so the eye is walked across it) and keep the chart itself in place: the same instrument reading something new is the idea of the move in miniature.

### Loading

- **Choose by weight.** A few short loops (three or so) may be fetched whole at load and switched instantly. More or heavier states: load the first only, and the rest on first choice. Warming on hover or focus is in `sections/03-hero-media-and-legibility.md`, "Chapter rail over one scene".
- **While waiting.** The marker and the copy have already changed, and the stage holds its last good state. No spinner and no blank. The readiness rules are in the same file, "Swaps without a flash".
- **If a state fails,** show that chapter's still. Every chapter has one: it is also the reduced-motion state, the slow-connection state and the no-script state.

### The clock

- **Dwell: 4–6 s** for a heading with a sentence, measured from the moment the marker lands. This is the upper part of the 3–6 s in `motion/carousels-and-sliders.md` §6 and the range in `sections/07-features-and-services.md`, "Stepped tabs with a progress line". It sits high because the words and the stage change together, so each step gives the eye two things to take in. Two floors hold whatever the copy: never under the 3 s of §6, and never under one and a half times the stage change (`s01-variant-stage-retint.md`, "Autoplay"), so the stage rests for longer than it moves. A stepper that shows only a label and a clause sits at the 3 s floor. Go to the long end for a longer heading or a slower stage change. The dwell is sized for a glance, not for reading: a visitor who wants to read will point at the stage, and that holds the clock.
- **Fill.** A thin line in or under the active item, filling at a constant rate (the reason is in `s08-range-ring-arc.md`, "Progress fill"). It starts when the marker has landed, so it never runs during the change. On a hold it stops where it is and continues from there. On any change it starts from empty.
- **A whole pass in about half a minute.** One full round of a self-running stage should take 20–30 s, so a visitor who watches sees everything once before their attention ends. With six or seven chapters, hold the dwell at 4 s and shorten the copy to fit, or drop the clock; the dwell floors outrank the pass. A long run of stages therefore sits at the 3 s floor with a caption and no paragraph. A run too long to fit at that floor gets no clock and is driven by hand.
- **Playhead.** When time runs along the ruler, derive the whole stage from the current time alone: each pose, reading and label is looked up for that instant, and no step relies on the frame before it (`sections/08-how-it-works.md`, "Every state is a function of progress"). Any instant can then be shown directly, so dragging the ruler backwards or jumping across it needs no special case. Leave a text node alone when its words are the same as in the last frame, or the layout is recomputed sixty times a second for nothing.
- **First advance and the loop.** The first advance comes no sooner than 3 s after the intro ends (`s01-variant-stage-retint.md`, "Autoplay") and no sooner than one full dwell, whichever is longer, because the first chapter has words that a product stage does not. On a ruler the visitor can drive by hand, the clock also waits for a dwell with no input. The clock then loops, wrapping forwards, until the visitor stops it: someone who scrolls to the stage at any moment should find it running, and the holds below keep it from running unwatched.
- **Holds.** The holds and the pause button are `motion/carousels-and-sliders.md` §6 as written. Its full interval after a manual step applies only to the showpiece case below. A chapter stage adds one hold: while a menu or sheet covers the stage.
- **After a choice.** Stop for good wherever a chapter carries copy to read or an action to take; this is the default, and the reason is in §6. A stage that is purely a showpiece with a caption may resume after a long idle of at least three dwells, long enough that the clock's return can't be mistaken for an answer to the choice.
- **Overrides.** Where the stage has options that the visitor can set by hand and the tour also sets for itself (a layer shown, a detail opened), a manual setting lasts to the end of the chapter it was made in. At the next chapter the tour's own settings apply again. The visitor gets what they asked for on the thing they were looking at, and the next chapter is still shown as designed.
- **Pause control.** Required by `MOTION.md` principle 11 and built as in §6. It sits with the rail, shows the action it will take, and is a 44px target on phones. A key for it works only while focus is inside the stage; a page-wide key steals scrolling.

### Input

- **Rail:** click or tap, and arrow keys within it.
- **Stage:** on a ruler, a sideways drag on the stage may scrub, in proportion to a fixed distance (cap the reference distance at about a laptop screen's width, so a full pass never needs an arm's length of travel on a large monitor). Set `touch-action: pan-y` on the stage and commit to the drag by `TOUCH.md` §2: after 6–10px, and only when sideways travel beats vertical by about 1.2×. Vertical movement and the wheel stay with the page. A stage that takes them can only ever be a page with nothing below it.
- **The guard.** A number per choice, checked by every delayed step, as in `s01-variant-stage-retint.md`, "A sequence number per switch", and `s04-detail-opens-from-item.md`, "Input and guards". Particular to this move: a new choice cancels the pending copy swap and starts its own; copy caught mid-exit keeps leaving and returns with the latest words; copy caught mid-return reverses from where it is.
- **Mid-fade, the newest choice wins.** `motion/transitions-between-states.md` §11 ignores clicks for the length of a crossfade, so layers never double-fade. A chapter rail does not: its marker has already answered, and a stage that then settles on a different chapter is a broken control. The risk that the cooldown guards against is removed another way. Each layer's opacity heads for its target from where it is (the newest to full, every other to nothing), so a third layer joining a blend can't pop. Where the fades can't retarget, keep the cooldown, hold the latest press and run it when the fade ends.
- **Choosing the active chapter does nothing,** and does not restart its clip.
- **Loops.** A looping rail takes the shortest way round and plays the wrap forwards.

### Intro

- **The rail arrives after the first chapter's words have begun to land and before secondary chrome,** as one group, in the middle third of the entrance. The visitor should see what the stage says now before being offered what else it can say.
- **The stage does not move during the entrance.** Words and controls arrive over a picture that is already there (`s02-media-hero-arrival.md`).

## 5. Phone

Decide where the rail lives, what the copy gives up and what loads.

1. **Rail and stage stay in one screen.** A tap that changes something out of view loses the whole move. Over a full-frame scene, the rail becomes a row or a short column in the one band of the picture that stays calm at every crop. Prove the inactive names at 4.5:1 again against the phone crop, which brings brighter picture closer to them and usually means raising their strength. Over a panel, the rail sits directly above the panel, in the grid or strip of `sections/07-features-and-services.md`, "Stepped tabs with a progress line". Every name is a 44px target, even where the text is small.
2. **Names only.** Index numbers go first. If the names still do not fit, shorten the names; never shrink the type.
3. **The copy is reset for a narrow column.** Line breaks chosen for the desktop measure are dropped, and the heading is left to wrap evenly. Its lines can't be known in advance, so it comes and goes as a single block, not line by line behind masks. The copy box is sized for the longest chapter at this width. When the screen is too short for everything, the supporting sentence is the part that yields; nothing clips or overlaps.
4. **The stage is drawn again for an upright screen.** A scene keeps the subject on its spot by the same recorded shift. An object is fitted to the width, with the view backed off until none of it is cut. Supporting cards and readouts beside the stage are dropped; the rail, the caption and the pause control stay. The frame itself follows `s05-phone-stage.md`.
5. **One state loads.** Others load on tap; the limit on warming is in `sections/03-hero-media-and-legibility.md`, "Chapter rail over one scene". On a slow or metered connection each chapter shows its still.
6. **Touch.** Tap the rail. A ruler is dragged along its own length, and its swell follows the finger only while dragging, since there is no hover. With no hover to hold the clock, touching the stage holds it, and it resumes several seconds after the finger lifts (`motion/carousels-and-sliders.md` §6). The first tap on the rail stops it.

## 6. Reduced motion

The stage becomes a set of stills with a working index.

- No clock, no fill line and no pause control. Content that changes by itself is motion.
- A choice changes marker, words and stage in the same frame. Nothing is ever shown half-changed.
- A scene shows each chapter's still; no loop plays. An object takes its new state at once and has no idle turn and no reaction to input. A panel shows its card with its values already at their end.
- A ruler still scrubs, because the visitor is driving it; ticks and caption snap.
- Every chapter stays reachable, by pointer and by keys.
- A choice the visitor made is still announced, as under "Semantics".

With scripts off, the page shows the first chapter's still, heading and sentence, and the rail's names are links to a plain list holding every chapter's name, words and still. The start states of the intro hang on a marker the script sets, as in `s01-variant-stage-retint.md`.

The test: stop on any chapter, and the screen is a complete, still page about that chapter, with the rail showing where the others are.

## 7. Use it when / not when

**Use it when**

- **A service** has three to seven offerings, values or steps that are each true of one real setting, artefact or interface. A panel with a concrete state per step suits a process.
- **A place** has rooms, seasons or times of day seen from one registered view, or one subject seen from several real angles that share a frame.
- **A person** has a working process of a few steps, or a few scenes of the work that show different skills.
- **A range** falls into a handful of families that deserve equal weight, each with its own ground.
- **One product** passes through a real sequence of states that can each be pictured: the object on a ruler.

**Not when**

- **Visitors need to compare.** One state at a time means no side by side.
- **A chapter needs more than a heading and two sentences.** The stage is a summary; depth needs a section or a page of its own.
- **The chapters are different things.** Different products belong on `s01-variant-stage-retint.md` or `s08-range-ring-arc.md`.
- **The choice is spatial** (where, not which aspect): `s20-place-as-the-menu.md`.
- **Each step depends on the last** and must be read in order: a scroll story (`s07-product-scroll-story.md`, `s03-scroll-camera-move.md`).
- **The states can't be told apart at a glance,** or do not show what their names claim.
- **There are no real pictures of each state.** Footage or readouts made up to fill the stage are invented proof. Figures beside the stage are the client's own or they are absent.
- **The weight can't be afforded:** several clips for a small business. Use stills, which keep the whole move except the loops.
- **A clock, when the stage holds a form or a buying action,** or when the copy must be read whole. Use the rail without it.
- **One chapter is the reason most visitors came.** A rail gives every chapter equal rank, and a clock makes each wait its turn. Make that chapter the first state, or give it a section of its own.

## 8. Don't take

- Don't carry over a subject, a setting or a kind of picture from another stage. The stage shows this client's real thing.
- Don't reuse chapter names, headings, captions or step wording. Names come from the client's own words for their values, rooms or steps.
- Don't borrow a ground, an accent or a per-chapter colour set; colour comes from `COLOR.md`.
- Don't reuse a typeface or a label style because it suited a rail seen elsewhere; type comes from `TYPE.md`.
- Don't borrow interface dressing: frame marks, instrument cards, status chips, counters or marker shapes belong to the subject's world or are left out.
- Don't add a control that does nothing, or a readout with invented values.
- Don't lift the timings as a set. Take each range with its reason and derive this site's numbers from its own copy length, count and weight.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/03-hero-media-and-legibility.md`, "Chapter rail over one scene" | Two tracks, the blend and the framing | Marker at frame 0; copy on its own timer, never waiting for the clip; fade 0.8–1.1 s once playable, short when every clip opens on the shared frame; frame on the subject by its recorded shift; inactive names proved at 4.5:1 on the worst frame. |
| Same file, "Swaps without a flash" | What the stage does while waiting | Words and marker change at once, the stage holds its last good state; a failed state shows its chapter's still. |
| `sections/07-features-and-services.md`, "Stepped tabs with a progress line" | Dwell floors and the fill | Dwell 4–6 s from the marker's landing, never under 3 s or one and a half times the stage change; fill starts when the marker lands, holds in place and empties on any change. |
| `sections/08-how-it-works.md`, "Stages over one demo panel" | The card and its values | Background never restarts; the old card clears before the new one arrives; a shared chart animates to new values in under a second. |
| Same file, "One object, changing surface" | The ruler and the object's change | Two to four minor ticks per stage; a swell within two or three ticks of the pointer, kept below the active tick; state lands in 0.25–0.5 s; caption crosses in 0.15–0.25 s in a fixed box; the object never changes size. |
| Same file, "Every state is a function of progress" | A timed tour as a playhead | The whole stage is looked up from the current time; a full pass in 20–30 s; a jump lands a few frames before a stage begins. |
| `sections/10-gallery-and-portfolio.md`, "The chapter list" | Count, numbering and the phone rail | Three to seven names; index numbers dropped first on phones; rail and image in one screen. |
| `motion/transitions-between-states.md` §2 Change the details while nobody is looking | Copy exchange by length | Heading and paragraph exit in 0.35–0.55 s, the paragraph sinking a third to two-thirds of a line; a short caption crosses in 0.15–0.25 s; under a clock the exchange stays under a quarter of the dwell. |
| Same file, §11 Crossfade, when a crossfade is right | Loading by weight and the middle of the blend | About three short loops may preload whole, otherwise first only; keep a reference still under the stack so the midpoint never shows the page ground. |
| Same file, §11 and §12 What happens to input during a transition | The rule for peers | A chapter rail retargets mid-fade: every layer heads for its target from where it is, and the latest choice wins. Keep the cooldown only where fades can't retarget. |
| `motion/pinned-scenes-and-scroll-stories.md` §11 Wayfinding inside a long scene | A rail that is also the control | A setting made by hand lasts to the end of its chapter; the lit item is read from the position, never from the last press. |
| `motion/carousels-and-sliders.md` §6 Autoplay that yields | What a chapter stage adds | Dwell in the upper part of the range when words and stage change together; first advance after 3 s and one full dwell; a hold while a menu covers the stage; the live region silent while the clock runs; resume only on a caption-only showpiece, after at least three dwells. |
| `MOTION.md` principle 11 | Scope of the pause key | The pause key works only with focus inside the stage. |
| `TOUCH.md` §2 Translate every hover | Where the rail goes, and what replaces hover | Over a scene, in the band that stays calm at every crop; over a panel, directly above it; 44px targets for names and pause; touching the stage holds the clock, and a stage drag commits after 6–10px of mostly sideways travel. |
