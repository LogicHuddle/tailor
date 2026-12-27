# Micro-interactions

The small answers a page gives when the visitor does something: a button going down, a label rolling, a product flying into the bag, a badge popping, a field saying what is wrong. They are where a page feels made or generated. `MOTION.md`, "The interaction layer", sets the baseline every site follows (press scale, hover gating, durations, curves, no `transition: all`). This file is the next layer: the specific moves, how to build them, and where each one belongs.

Every motion level uses micro-interactions:
- **None:** hover, press and focus still answer, with colour and shadow changes and no travel. Confirmations still happen, as instant state changes plus a status message.
- **Subtle:** the moves below at their short, plain settings. One small delight at most (usually the add-to-bag or the form's success state).
- **Animated:** the full versions, with the confirmations becoming small scenes. They still stay under the page's signature motion.

The rule that decides how much to animate is frequency: hovers on links happen many times a visit and get almost nothing; a menu opening happens a few times and gets a standard transition; adding to the bag or sending a form happens once and gets room for delight.

Related files: Study: `studies/s06-buying-moment.md` (the whole buying moment, from the bar to the bag). Study: `studies/s12-shop-the-picture.md` (pins and rows that point at each other, in depth). Study: `studies/s15-claim-beside-basis.md` (where the swap and the live signal apply to proof). Study: `studies/s18-show-the-work.md` (acts that end on a real fragment's hot spot). Study: `studies/s22-compose-it-yourself.md` (a builder: a step taken out of turn, a part revealed by one edge, rows and parts linked). Study: `studies/s24-working-surface-hero.md` (for a real working tool only: a player's true progress and small controls on a working surface).

## When to use / when not

**Use a micro-interaction when it does one of these jobs:**
- confirms that an action happened (pressed, added, copied, sent);
- shows where something went (into the bag, into the list, into the form);
- previews what an action will do before it is taken (the arrow turning, the label offering the next word);
- shows that data changed (a price updating, a count rising);
- makes a hidden affordance visible (a corner badge growing into "view case study").

**Don't use one when:**
- the action is started from the keyboard and repeated (arrow keys in a list, typing). Never animate those;
- it would resize the control or push its neighbours on hover;
- it is the same flourish on every control on the page. One family, chosen for the brand (crisp, soft or playful, `DECISIONS.md` #10), applied evenly; delight saved for the rare moments;
- the result is fake: a counter of invented numbers, a "live" pulse on static data, a confirmation for a form that didn't send.

## Techniques

### 1. A press with real travel

**Move:** the control moves physically when pressed. The default is a small scale-down; a chunky button drops onto its own edge; a hinged or heavy object winds up before it moves.

**Why it works:** the press is the one piece of feedback every input type gets, including touch. A press whose distance matches what the eye sees (a 4px edge, a 4px drop) reads as a real key.

**How to build it:**
- Default: `scale(.97)` on `:active`, 100–160ms on `cubic-bezier(.23,1,.32,1)`; the label and icon scale with it, which is what makes it physical.
- Key press: a hard edge 3–4px below the button in a darker tone; pressing removes the edge and translates the button the same distance, 80–120ms.
- Round controls in a playful family can spring slightly on hover (scale 1.07–1.1 on an overshoot curve such as `cubic-bezier(.34,1.56,.64,1)`) and press to 0.94. Crisp families never overshoot.
- Rare, heavy actions (opening a door-like panel) can wind up: a small move against the direction first (2° or 2–3px over 200–300ms), then the action. Never on frequent controls.
- Fire on pointer-down; set `touch-action: manipulation` on controls so there's no tap delay.

**Phone:** the press is the main feedback; keep it.
**Motion level:** all. Under reduced motion, keep the colour or shadow change and drop the travel.
**When not to use it:** never skip press feedback; just choose its size by the family.

### 2. The label rolls, the box stays

**Move:** on hover, the button's label slides up and an identical copy slides in from below, inside the button's own footprint. A small arrow beside it turns from diagonal to straight at the same time.

**Why it works:** the motion is confined to the control, so nothing shifts, yet the button clearly answers. The arrow turning to point forward says "go".

**How to build it:** the label stacked twice in a fixed-height, overflow-hidden box (one line tall); hover translates the stack −50%. Fine pointer only. 300–450ms on a strong ease-out (it is a once-or-twice move per visit, so it can be slower than a colour change). The arrow inside a small circle rotates from −45° to 0°. Keyboard focus triggers the same roll. The duplicate is hidden from assistive technology.

**Starting values (s06):** a confirmation in the button stays 1.5–1.8 s, long enough for someone who glanced away, short enough for the next add, then rolls back in the same mask. A saved state does not roll back: it stays while the item is saved, words plus a mark and never colour alone, in a box sized for the longer of its two labels, with the pressed state reported to assistive technology. An add is an event whose confirmation may pass; a save is a state, and a label that drifts back reads as undone.

**Phone:** no roll. The button must look complete at rest: the arrow already straight, the label plain. Press gives the feedback.
**Motion level:** subtle and animated.
**When not to use it:** on every link. It's for the few primary buttons.

### 3. The fill wipes under the label

**Move:** on hover, a fill colour wipes across the button from the left, under the label; an icon square at the right end inverts its colours.

**Why it works:** the wipe has a direction (forward), and the inversion of the icon makes the end of the button a destination.

**How to build it:** a pseudo-element behind the label scaled from `scaleX(0)` to 1 with the origin at the left, 250–350ms on the UI curve; the label colour changes at the same moment so contrast holds at every point (test the halfway frame). On leave, the fill exits to the right (origin flips) so it never reverses awkwardly.

**Phone:** no wipe. The button rests in its filled or outlined state; press darkens it.
**Motion level:** subtle and animated.
**When not to use it:** on a button already in a strong colour, where the change is invisible.

### 4. The badge that becomes a label

**Move:** a small round badge in the corner of a card grows into a labelled pill ("Read the case", "See the menu") when the card is hovered, its icon turning into place as it opens.

**Why it works:** the card stays clean at rest, and the affordance appears exactly when interest is shown.

**How to build it:** a circle of 32–40px grows to a fixed pill just wide enough for its longest label, 250–350ms on an in-out curve. The label fades in a beat after the pill starts growing (about a third of the way in), and the icon turns from a diagonal to straight. Width is animated on a small, absolutely positioned, childless pill (so its radius stays round, which `scaleX` would smear). Light and dark variants for the media beneath. The whole card is the link; the pill is a cue, not the hit area.

**Phone:** show the pill open by default. A hover-only label is never seen on touch.
**Motion level:** subtle and animated.
**When not to use it:** when the cards already say what they lead to.

### 5. The pill that tucks under a row of badges

**Move:** a few overlapping round badges followed by a pill whose left edge tucks under the last one; on hover each badge lifts by a different small amount, like a wave.

**Why it works:** it reads as one object rather than a row of loose icons, and the overlap creates depth without shadows. Uneven lifts feel alive.

**How to build it:** derive everything from one badge size: each badge overlaps the previous by roughly a third to a half of its width, and the pill's left padding is a little more than the part of the badge that covers it, so its text always clears. Stacking order rises left to right. Hover lifts are a few pixels and deliberately uneven (the middle badges rise most), 150–200ms.

**Phone:** no lift; the chip is static.
**Motion level:** subtle.
**When not to use it:** if the badges stand for clients, partners or people, they must be real and used with permission. Never as decoration for invented proof.

### 6. The light that crosses once

**Move:** a faint diagonal sheen sweeps across a card or button once, on hover entry, or once on click as confirmation.

**Why it works:** a single pass of light reads as a surface catching it. It says "this is the thing you are pointing at" without moving anything.

**How to build it:** a narrow, soft gradient band clipped to the element, translated across it in 0.8–1s (hover) or 0.5–0.7s (click) on an in-out curve; soft-light or overlay blend at low strength. Once per entry, never looping.

**Phone:** play it on press for the one action, or skip it.
**Motion level:** subtle and animated.
**When not to use it:** on more than one kind of element. A sheen everywhere is a costume.

### 7. Lift with a shadow that belongs

**Move:** cards and secondary buttons lift 1–2px on hover with a shadow that grows; the shadow is tinted to the ground or the accent, not grey.

**Why it works:** the lift says "this can be picked up"; a tinted shadow keeps it in the page's light.

**How to build it:** `translateY(-2px)` 150–200ms; the shadow is a second pre-drawn layer whose opacity rises (animating `box-shadow` repaints every frame). Shadows in the ground's hue (on a warm page, a warm brown: a close layer around 8–12% and a wide one under 5%), or in the accent for the one action. Hover never changes size or pushes neighbours.

**Phone:** no lift; the press is the feedback.
**Motion level:** subtle.
**When not to use it:** on identical cards in a row, where it adds to the template look. Use it on things that open.

### 8. Into the bag

**Move:** adding an item flies a small copy of it along an arc into the bag, which reacts (a bump or a dip), then the count badge pops and the button confirms in words.

**Why it works:** the path shows where the item went and teaches where the bag is, so the count change is understood without reading. The reaction of the bag is the payoff.

**How to build it:**
- Clone the item's image into a fixed layer over its exact on-screen rectangle.
- Path: a quadratic curve with its control point about 35–60% of the way across and above the higher of the two points. Sample it to keyframes (every 25ms or about 25 steps) so the browser can run it as one animation. Separate easings on x and y give a natural arc.
- Duration 750–1200ms on an in-out curve. Scale: grow to about 1.06 in the first 10%, then shrink early to bag size. Rotate up to about −15° mid-flight. Fade over the last 10–14%.
- The bag reacts as the item lands: scale 1 → 1.2–1.3 → 0.94 → 1 over 520–700ms, or, for a bag drawn in a scene, a small squash and stretch (a few pixels down and a few percent wider, a smaller rebound, settle, 0.4–0.5s). If the bag is an object in the scene, the item's layer drops behind the bag's front layer just after the midpoint, so it falls *into* it.
- The count badge pops (up by about a third and back, 300–400ms); when the bag is empty, the badge is hidden and springs in on the first add.
- The button reads a confirmation ("Added", "In your bag") for 1.5–1.8s, then returns.
- A polite live region announces the add by name; the bag link's accessible name includes the count.
- Several items: stagger flights by about 120ms; a second press on an item already added says so instead of adding twice.

**Starting values (s06):** duration grows with distance: the study starts at about 0.7 s for a hop of a fifth of the screen's diagonal, just under the 750ms above (which stays the default), and adds a tenth of a second per further fifth, because "the eye needs a moment to pick the copy up and a few hundred milliseconds to follow it; past a little over a second the next action is waiting on it". One in-out progress curve. Lift about a sixth of the straight-line distance, limited by the room above the higher end of the path so the copy never leaves the screen, with the peak between a third and just under half of the way, so the fall that shows the bag takes longer than the rise. No flight if the bag is not on screen. A save for later uses the same path to a counter named in words; the counter's edge moves about 3px in about 0.3 s, the low end for a target that wide, because the travel is small and the digit's roll carries the news, and the copy ends at the number, about the height of the counter's text. Reserve the counter's width for two digits so the bar never shifts on a landing. Taking an item out has no flight, since a copy leaving the counter would celebrate it.

**Phone:** if the bag is off screen, skip the flight and use a short toast at the bottom plus the badge pop. Keep the live region.
**Motion level:** animated (full flight); subtle (badge pop and button label only).
**When not to use it:** high-frequency adds (groceries, office supplies), where the flight becomes a delay. Under reduced motion the count updates instantly, the button confirms, the live region speaks. Buying must never stop working.

### 9. Honest add states for bundles and multi-step adds

**Move:** an add that may need more information shows its states plainly: a short working state, a tick that draws itself, and, if something is missing, a status line naming exactly what.

**Why it works:** the visitor sees what happened to each part, and nothing is assumed for them.

**How to build it:** working: a spinner over a faint shimmer on the thumbnail. Done: a tick that pops from under half size, past full size by 15–25%, and back, while its path draws (path length 1, dash offset 1 → 0). Never guess a choice the visitor didn't make (a size, a date): add what is confirmed, open the picker for the rest and say "Choose a size for the jacket". When everything is in, the main button inverts once and relabels.

**Starting values (s06):** with one option missing, the action stays pressable; a press shakes the group 6–8px for about 0.4 s (enough to pull the eye, over before it scolds), moves focus to it, and its helper line becomes an instruction that clears on the choice, not on a timer. With several missing, the action's label says how many are left; dim its fill, not its label, which keeps full text contrast.

**Starting values (s22):** a piece placed out of turn in a builder that starts empty is not a missing option, so it gets no shake and no error colour: nothing in the order is wrong. The piece goes straight back to its tile in 0.3–0.45 s on an ease-out, quicker than an arrival because it is a correction, and ends where it started so nothing looks lost. The needed place and its tile take a ring of at least 2px at 3:1 against the ground, on within a frame and fading in about 0.2 s. One instruction naming the next act, in plain text colour on a neutral ground with no warning icon, sits beside the step display, never over the result, replaces any earlier message, and is also sent to a polite live region.

**Phone:** pickers open as bottom sheets.
**Motion level:** subtle and animated.
**When not to use it:** never skip honesty; the animation is optional.

### 10. Swatches that change the object, not a thumbnail

**Move:** choosing a colour or variant changes the product image in place with a short crossfade and a tiny bounce of the object.

**Why it works:** the change happens on the thing the visitor is looking at, and the bounce confirms the choice.

**How to build it:** two stacked image layers; fade the top in over 0.3–0.4s, copy it down, reset. The object bounces by a few percent of its height over 350–500ms on a sine. Swatches are radio buttons in a labelled group; the selected ring grows into place from slightly smaller. Variants come from one aligned sprite or one shared box so the new image lands exactly where the old one was.

**Starting values (s22):** the crossfade above stays the default for a whole object changing colour inside one outline. A study value for one part of a larger picture changing shape, where a fade would show two shapes at once: uncover the new state with one moving edge across that part only, along its long axis, hiding the old at the same line, in 0.5–0.75 s for a quarter to half of the picture and up to about 1 s for the whole (shorter and the edge isn't seen; longer and trying four options takes four seconds), on an in-out curve. Hold the reveal until the incoming image has decoded. A new pick ends the running reveal at once and starts its own (`motion/transitions-between-states.md` §12: a new click can finish a running reveal), since a visitor pressing through options wants the last one.

**Phone:** the same; swatches 44px hit areas even if drawn at 28px.
**Motion level:** all levels (instant swap at "none").
**When not to use it:** when variants differ in more than colour and a single image would mislead.

### 11. Pins and rows that point at each other

**Move:** numbered pins on a product photograph link both ways with numbered rows in a list: pointing at a row lights its pin; pointing at a pin lights its row and brings it into view.

**Why it works:** shared numbers and simultaneous highlight bind the picture and the list, so "which item is that?" is answered instantly. The picture stays the hero; the list holds prices and actions.

**How to build it:** pins placed as fractions of the image box so they follow it at any size. A slow pulsing ring (a 2–3s loop, two rings half a cycle apart) as the "tap me" cue. The hot state enlarges the pin by 20–30% and inverts its colours. Pins hide during any movement of the image and spring in one after another (80–150ms apart) when it settles.

**Starting values (s12):** setting a hot item clears the last one and marks the pin and its row in the same frame, because any delay turns "the same object" into "one caused the other". Hover only lights; bringing the row into view happens on a click, tap or Enter, since a page that scrolls under a hovering pointer takes the target away. The label opens away from the subject's centre line, so it covers background, in 0.25–0.3 s on a strong ease-out (UI motion stays under 300 ms, `MOTION.md`), and keeps 8–16px from the frame's edge (8 is the least gap that still reads as inside the picture). The study's cue is one thin ring, not two: it grows from the dot's edge to about one and a half to two times its size and fades on a 2–3 s loop, each pin started at a different phase so they never flash together. Stop every pulse once the visitor has used any pin: the cue has done its job. Where photos take turns on a timer, the first use of a pin, a row or an option ends the timer until reload, because someone reading a row has started deciding.

**Starting values (s12):** on a still photo, the first pin arrives about a tenth of a second after rest, then 90–150 ms apart, each taking 0.3–0.5 s. That gap is a study value, wider than the 30–80 ms stagger in `MOTION.md`, because a counted sequence needs gaps the eye can count: arriving in turn lets the visitor count the pins and learn their order. Keep it under 150 ms and the whole arrival under about a second, so it never holds up a click. When the photo changes, all pins leave together in 0.15–0.25 s on an ease-in, gone before the picture has moved a pin's width. Row thumbnails are crops of the same photo centred on the pin's point, the thing filling 60–80% of the box, from a source area holding at least twice the thumbnail's pixels, so the crop proves row and pin are one object without showing mush.

**Starting values (s22):** in a builder, hovering or focusing a record row lights its part in the result and the reverse; on touch, tapping a row lights its part and tapping a part opens its step.

**Phone:** tap a pin to show its label and scroll its row into view; tap a row to light its pin.
**Motion level:** subtle and animated. Under reduced motion, pins are simply there, no pulse.
**When not to use it:** products with no visible parts.

### 12. Data that changes without flicker

**Move:** when a panel's content changes (a new product, a new plan), the old content blurs out to a skeleton, then the new content arrives card by card, and a price or total swaps from the old figure to the new one in its mask.

**Why it works:** the skeleton says "updating" honestly, and the stagger makes the refill read as data arriving, not a flash. The swap's direction (up for more, down for less) says which way the figure moved, and no figure appears that was never the price (`MOTION.md` principle 15).

**How to build it:** the old content fades out with a few pixels of blur and a small drop; a skeleton shimmer fades in (a gradient about twice the element's width, looping linearly about once a second). Write the new data only once the old content is gone (0.3–0.5s in); cards then return one after another, 100–200ms apart, with opacity and blur settling slightly faster than the movement (0.3–0.5s, soft ease-out). A price or total never counts: it swaps old to new in one masked move (technique 13), up when it rises and down when it falls, with tabular figures and width reserved for its widest value. In a refill, it swaps as the last card settles, so the eye ends on the price.

**Starting values (s12):** beside a pinned photo, the list's new rows land while the picture is still settling, and the pins arrive last, onto a list that is already true.

**Starting values (s15):** a live estimate swaps its figure as in the s06 line below, and lists its working under it so the estimate is a sum shown.

**Starting values (s06):** the swap runs straight after the visitor's own change, never on load or on scroll, in about 0.3 s beside the action, under the time it takes to move a pointer from the option to the button, so the button never shows a stale price. A second change mid-swap replaces the incoming figure; nothing in between is shown. A set's plain sum and set price swap in the same instant, so no false saving is ever on screen. Toward a real goal, the figure for what is left swaps in its mask and the label rolls as the fill starts, so the words never trail the bar; move a full-length fill inside a clipping track rather than stretching a short one, and prove the fill at 3:1 against track and ground.

**Phone:** the same, with fewer cards.
**Motion level:** subtle and animated.
**When not to use it:** data that is truly instant and changes often; the shimmer becomes noise. Under reduced motion, swap instantly.

### 13. Labels that swap without changing width

**Move:** a name, price or index that changes rolls or re-types in place, and the space it takes never jumps.

**Why it works:** a jump in width shoves everything next to it, which reads as a glitch. A roll or per-letter swap reads as a counter or a display changing.

**How to build it:**
- Roll: text in a mask a little taller than the line (1.1–1.2em); the old value slides fully out upward, the new one comes up from fully below, 500–700ms on a strong ease-out, the two overlapping by about half.
- Per-letter retype: stacked layers aligned to one edge; old letters fade quickly (around a tenth of a second), new ones type in just after at a readable rate (25–40 characters a second).
- Short swaps (a caption): fade out over 0.1–0.2s, change the text while it is invisible, fade in.
- Use timers, not animation-end events, for swaps that must happen; an end event can be skipped.
- Numbers use tabular figures and a minimum width in `ch`.

**Starting values (s06):** travel equals the mask's own height, so a line is wholly hidden whatever the font size; check the bottom room for the tails of g, y and a comma in the real font. Next rolls up and previous rolls down, so the words agree with the way the product travelled.

**Phone:** same.
**Motion level:** subtle and animated; instant at "none".
**When not to use it:** text the visitor is in the middle of reading.

### 14. A card that acts out its claim

**Move:** in a row of feature cards, each card's hover behaviour performs the feature it names. A bakery's "baked this morning" card warms in colour as if from an oven; a law firm's "answer within a day" card sweeps a clock hand once; a booking tool's "fills your quiet hours" card has its empty slots fill in.

**Why it works:** the interaction is the explanation, and different behaviours reward hovering each card and stop them reading as a template.

**How to build it:** three reusable mechanisms cover most claims. Swell: a background layer anchored at its bottom grows 5–10% upward with a small lift in saturation, 0.6–0.8s on an expo-like ease-out. Ticking: values cycle through a short table every 80–120ms while hovered or focused, then restore the true value on leave, blur or tab hidden; tabular figures and fixed widths so chips don't jitter. Spread: a clip inset collapsed to a band opens to the full card (300–450ms) while the crisp band fades out and a soft glow fades in, overlapping. Each behaviour is invented from the client's own claim; all are triggered by focus too.

**Phone:** play each card's behaviour once as it scrolls into the middle of the screen, or on tap. Never hide meaning behind hover.
**Motion level:** animated; subtle uses only the swell.
**When not to use it:** if the ticking numbers could be mistaken for real performance figures. Label them as illustrative or use real ones. Under reduced motion the ticking doesn't start.

**Starting values (s18):** start the act 60–100 ms after the pointer enters, so a pointer crossing the row doesn't fire every card; the border or lift answers in the first frame and only the act waits. Leaving restores the rest state in 150–250 ms, so a visitor who has moved on doesn't watch a card finish. Each act takes a run number that every timer checks before it writes, and leaving, blur and a hidden tab cancel the run. On a card beside a real fragment, ticking steps only through recorded readings from `facts.json` and the last value written is always the one the caption cites; with no recorded series, use a mechanism without numbers. On a phone the tap trigger above applies (unless the card links).

### 15. Two faces of a card

**Move:** a card has a quiet resting face (number, title, link) and a fuller face (adding a description); hover or tap crossfades between them.

**Why it works:** the grid stays calm, and the detail appears only on interest.

**How to build it:** two stacked faces in the same box, crossfaded over about 0.5–0.6s on an S-curve. Container units for the internals so both faces scale with the card. Enter or Space toggles from the keyboard.

**Phone:** tap toggles and closes any other open card; a second tap on the link inside follows it.
**Motion level:** subtle and animated.
**When not to use it:** if the description is essential. Then show it.

### 16. Copy with a visible "copied"

**Move:** anything copyable (an email address, an install command, a booking code) has a copy control that confirms in place.

**Why it works:** copying silently leaves the visitor unsure; a confirmation removes the step of pasting to check.

**How to build it:** the icon swaps to a tick for 1–2s and an inline status ("Copied") appears as a tooltip or toast, never pushing layout. A polite live region says the same. If the copy fails, say so and show the text selected.

**Phone:** the same; 44px target.
**Motion level:** all levels.
**When not to use it:** never omit the confirmation.

### 17. Signals that are actually live

**Move:** small status dots that breathe at slightly different rhythms, each next to a real live state.

**Why it works:** uneven pulses read as independent systems, not a loop.

**How to build it:** give each dot its own period between about 1.5s and 2.5s, a few tenths of a second apart, with offset delays; mid-cycle the dot fades to around a quarter opacity and shrinks by about a quarter, overshooting slightly before resting.

**Starting values (s15):** a readout at rest is still. A fixed figure never pulses or pings: on a figure that isn't live from a real source, it is a lie about freshness.

**Starting values (s24, for a real working tool only):** a real player's progress is drawn from the real file, as a plain bar or as peaks computed from the audio, with bars 2px or wider and an equal gap so they survive a low-density screen; an invented wave is decoration posing as data. Times come from the media's own clock, never a timer, so pausing, seeking and buffering can't drift. Nothing moves until play, and only the item's metadata is fetched until then.

**Phone:** same; pause off screen.
**Motion level:** subtle.
**When not to use it:** on anything that isn't live. A pulsing dot on static content is a lie. Under reduced motion the dots stay solid.

### 18. Things that hang, swing

**Move:** a small tag or label that hangs from a string swings when hovered or when its item changes, with a damped oscillation.

**Why it works:** a tiny piece of physics gives a playful brand a physical detail without moving anything important.

**How to build it:** a damped swing pivoting at the string's top: first swing 12–18°, each swing back roughly two-thirds of the last, five or six swings to rest, 0.8–1s in all.

**Phone:** plays when the item changes.
**Motion level:** animated, playful family only.
**When not to use it:** crisp or serious brands.

### 19. Underlines with a direction

**Move:** a link's underline grows in from one side on hover and leaves from the other side on leave.

**Why it works:** the line travels in reading direction instead of reversing, which feels finished.

**How to build it:** a 1px pseudo-element; on hover, `scaleX` 0 → 1 with origin left; on leave, origin right, scale to 0. 0.3–0.45s on the UI curve.

**Phone:** links are underlined at rest.
**Motion level:** subtle.
**When not to use it:** body-text links, which should be underlined permanently.

### 20. The centrepiece answers the button

**Move:** when the one action is hovered or focused, the page's living centrepiece reacts (glances at it, brightens, leans toward it).

**Why it works:** delight is tied to the conversion point; attention travels from the centrepiece to the button.

**How to build it:** the button's hover and focus set a target state for the centrepiece, eased in the main loop and released on leave. One reaction, short.

**Phone:** triggered by focus or by the button entering view.
**Motion level:** animated.
**When not to use it:** when the page has no living centrepiece.

### 21. Hit areas that match what you see

**Move:** the clickable area of each thing is the thing, not its bounding box, and small controls get bigger invisible hit areas.

**Why it works:** cut-out images have large transparent margins that steal clicks from neighbours; small icons are hard to tap.

**How to build it:** for cut-out items in a row, make only the body clickable (often the middle 40–50% of the image width). Enlarge small controls with padding and an equal negative margin, or an invisible pseudo-element, so layout doesn't move. A drag never counts as a click (6–8px movement threshold; swallow the click for about 60ms after a drag).

**Starting values (s12):** a pin is drawn at 20–28px (the low end is what a 12px number needs to sit in a circle; the high end stops it hiding its thing) and pressed at 44px through invisible padding. Its keyboard focus ring is 2px wide and 2px clear of the pin's edge, so the photo shows between and the ring reads as a second shape, not a thicker edge. A hidden pin leaves the tab order and the accessibility tree, not just the screen.

**Starting values (s24, for a real working tool only):** on a real working surface, secondary controls are drawn at label size plus 16–20px, with a quiet fill and no accent, 8px apart, and padded out to a 44px hit area with 8px between hit areas. The focus ring is 2px, 2–3px clear of the control, at 3:1 against the surface, so the surface shows between and the ring reads as a second shape, not a thicker edge.

**Phone:** 44×44px for primary controls, 24px absolute minimum, 8px apart.
**Motion level:** n/a; always.
**When not to use it:** never skip it. Only the shrunken body area is wrong for items that are flat rectangles; there the box is the thing.

## Reduced motion

Micro-interactions are where reduced motion is easiest to get wrong in both directions. The rule: **remove travel, keep the explanation.**

- Presses keep their colour and shadow change; the travel and scale go.
- Hovers keep colour and underline changes; rolls, wipes and lifts go.
- Flights to the bag go; the count updates, the button confirms in words, the live region speaks. The action itself always works.
- Crossfades become instant swaps, or stay as fades under about 150ms if the fade explains a state change.
- Pulses, sheens and ticking numbers stop. Values show their true number.
- Overshoot and swinging are removed; things arrive at their end state.
- Nothing that was hidden until a hover stays hidden: reduced motion is often used together with touch or keyboard.

## Phone and performance

- **Every hover move has a resting or tap version** (`TOUCH.md` §2). Write it next to each move in the motion map.
- **Press fires on pointer-down** and is the main feedback.
- **Animate transform and opacity.** Draw shadows and fills as layers and fade them; don't animate `box-shadow`, `width` (except small childless pills) or layout properties.
- **Transitions for anything that can be retriggered quickly** (they retarget mid-way); keyframes only for one-way moments like a flight.
- **Every new run stops the one in flight.** Rapid clicks, hover in and out, double taps: the last state wins and nothing fights. A closing layer stops catching clicks the moment it starts closing.
- **Live icons cost one decoder, not twelve.** If several small icons need to move, pack them into one shared video or sprite sheet, crop each from it, and key out its ground so the same icon sits on light and dark faces. Pause the sheet off screen; show still frames under reduced motion.
- **Live regions** for adds, copies and form results, so screen-reader users get the same confirmation.
- **Check at 360, 390 and 430 wide and in landscape:** confirmations must not be covered by the browser bar or the keyboard, and toasts sit above the safe area.

## How it turns into slop

The stock version: every button scales up on hover with a glow, every card lifts with the same shadow, arrows on every button nudge right, a magnetic effect on every control, a confetti burst on sign-up, a ripple on every click, a pulsing "live" dot on a static page, and counters ticking up to invented numbers.

Checks that catch it:
- **Does each move do a job from the list at the top?** If not, cut it.
- **Is the family consistent?** Crisp, soft or playful, the same on every control.
- **Is delight rare?** At most one or two once-a-visit moments.
- **Does hover ever resize or push?** It must not.
- **Do keyboard and touch get the same information?** Focus shows what hover shows; touch has its resting or tap version.
- **Are all confirmations real?** Nothing says "sent" or "added" unless it happened.
- **Do rapid repeats behave?** Click five times fast, hover in and out quickly, press Escape halfway: the last state wins.
- **No bounce by reflex.** Overshoot only in a playful family, and only on arrivals and confirmations, never on interface responses.
