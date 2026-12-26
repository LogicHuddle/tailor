# s22: Compose it yourself: a builder that enforces order without error messages, shows the result as it grows, and buys as one

## 1. The idea

The visitor makes the thing themselves and watches it become theirs, one piece at a time, with no way to get it wrong, so that when the price appears it is the price of something they already own in their head.

## 2. How the parts fit

There are six parts.

- **The result** is one picture of the build as it stands. It is the largest thing on screen and it never leaves. Every choice changes it, and nothing else on the page is a second version of it.
- **The supply** is the set of options, grouped by the part of the build they fill. It is where pieces come from and where they go back to.
- **The order rule** is the true dependency between parts (this before that, this many, one of these). It is kept by how the page behaves, never by an error state.
- **The record** is the list of what is in the build now: each piece with its name and price, in build order, with the running total. It doubles as the progress display and as the place to change or remove a piece.
- **The safety net** is undo, remove and reset. It is what makes a first careless choice free.
- **The one action** takes the whole build to the bag or the enquiry in a single press. Its mechanics are in `studies/s06-buying-moment.md`; this study only places it.

What breaks when a part is missing: without the result, the builder is a form and the visitor is filling in fields about a thing they can't see. Without a supply that pieces visibly return to, a removed piece just vanishes and removal feels like loss. Without the order rule kept by behaviour, the page needs red text, and red text in a shop reads as the shop's fault. Without the record, the picture is the only memory of what was chosen, and a picture can't show a price. Without the safety net, visitors stop at the default because any change might be hard to take back. Without the one action, the visitor composes one thing and is then asked to buy several.

A builder sits somewhere between two starting points, and most choices below depend on which:

- **Starts complete:** the result opens as a valid, good default. Every choice is a swap of one part for another. The order can't be broken because nothing is ever missing.
- **Starts empty:** the result opens as an empty container. The visitor adds pieces, and some must come before others.

Start complete when an unfinished result looks broken or unappealing, or when every part is required. Start empty when the making is itself the pleasure, the empty container is attractive, and most parts are optional.

## 3. Decisions

| Decision | Why it works |
|---|---|
| One result picture holds every choice, and every control acts on it | Attention has one place to return to. A choice made in a panel is confirmed in the picture a moment later, so cause and effect are a short glance apart, and the visitor learns the tool from its first response. |
| Keep only the order that is true, and the weakest form of it | A rule the visitor can sense is real (a base before what sits on it) feels like the product. A rule that exists only for the page's convenience feels like a queue. Each rule removed is one fewer way to be stopped. |
| The order is kept by what the page lets happen, never by an error state | There are three tools: a default already in every required place, an action whose label says what is still missing, and a piece that goes back to its source when it is too early. With each of them the build is valid at every moment, so there is nothing to report as wrong and no state to recover from. |
| Every way of choosing runs one change routine | A piece can be picked from the supply, from a suggestion, from the record, by keys or by undo. If each path updates the page itself, sooner or later the total and the picture disagree. One routine that changes the state and redraws everything from it can't disagree with itself. |
| A change arrives in the part that changed, behind one moving edge | The eye goes to movement, so an edge that runs only across the changed part points at it, and nothing else in the picture needs checking. For a moment the old and the new stand on either side of the edge, each whole, and can be compared. A blend of the two would be a piece that isn't for sale (`studies/s01-variant-stage-retint.md` makes that point for a whole product). |
| The chosen piece is seen travelling from its source to its place | Object constancy: the thing picked and the thing now in the build are understood as one object. It also teaches the layout, because the eye is led from the supply to the result or the record. |
| The record restates the build in words and prices, and each row is a handle on its part | The picture persuades; the list lets the visitor check. Linking a row to its part (lit together, changed from either end) means the visitor never has to work out which line is which piece. |
| Every committed change can be undone, and undo is shown the same way as the change | A choice that can be reversed costs nothing to try, so more of the options get tried and the default stops being the safe answer. An undo that replays the reveal is seen to have worked; a silent one leaves the visitor comparing the picture against memory. |
| The action asks only for what the order truly needs | Optional steps must not block. An action that becomes available at the smallest real order, and says in its label what is still missing until then, never leaves the visitor guessing which step they skipped. |
| The summary before buying looks different from the workspace | A different surface tells the visitor the task has changed from choosing to confirming. Each choice shown again beside its own picture makes the whole order checkable on one screen, so no step has to be reopened to be sure of it. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved with a reason.

### Frame and zones

- **Three zones, the result largest.** Give the result 40–60% of the frame's width: under that it stops being the subject, over it the supply has no room for names and prices. The supply gets the next share because it is browsed. The record gets the least, a quarter or less, because it is read.
- **One fitted frame for a one-screen builder.** Use the frame and the two units from s01 ("Frame and units"). If the supply is long, let the supply scroll inside its zone and keep the result still.
- **Opened from browsing.** When the builder starts from a product the visitor was looking at, it opens out of that product without leaving the page: `studies/s04-detail-opens-from-item.md`.
- **Three to five steps.** Fewer than three is a variant picker (s01). More than five and the step display stops being readable at a glance, and the visitor can't hold the build in mind.
- **Step display with three states:** done, current, to come. Mark them with more than colour (a tick, a heavier weight, a filled ground), so the state survives a monochrome theme and low vision.
- **Fit the result's media to its box whole.** Contain, never cover: a cropped result hides a part the visitor paid for. Anchor it to a ground line so it sits at the same height in every state.

### How the result is put together

Two methods. Choose by what the pieces do to each other.

- **Registered layers,** when pieces occupy fixed regions of one subject. Photograph one base with a default in every region, then one more image for each alternative, differing from the base in that region only and matched to it exactly in framing, scale and light. The number of images then grows by adding options, not by multiplying them: three regions with four options each need ten images, where a photograph of every combination would need sixty-four. Every combination is still made of real photographs.
  - **Each alternative carries a soft-edged mask of its region.** Work the edge width out; don't pick it. Start at about twice the largest misalignment you can measure between an alternative and the base, so the join falls inside the blend. Keep it under half the narrowest gap between two regions, so one region's colour never reaches the next.
  - **A fixed stacking order,** back to front: a region that overlaps others is drawn last.
  - **Masks can be much smaller than the picture,** as long as the soft edge still spans three or four of the mask's own pixels. Below that the edge shows steps; above it the extra size is only weight.
- **Placed pieces,** when each piece is its own object in a container. Each is a cut-out set in a slot inside the container.
  - **Bounds.** Every landing is kept inside the container with a margin, so nothing overhangs its edge.
  - **A contact shadow under every piece.** It is what puts the piece in the container and not on top of the page. If pieces are cut from one shared image, leave room in each piece's box for its shadow. A crop at the object's outline cuts the shadow off, and the piece floats.
- **Small pictures come from the same images as the result** (supply tiles, record rows, the summary). They are crops, not separate files, so a thumbnail can never show a different piece from the one in the build.
- **Slots show when empty.** A required place that is unfilled is drawn as a place, at the footprint of the piece it takes: a hairline or dashed outline that holds 3:1 against its ground, with no fill. The visitor reads what is still needed from the picture before reading any label.

### A change

- **Frame 0.** The option's selected mark and the record row change in the same frame as the press (s01: the control answers first). The picture then takes its time.
- **Decode first.** Hold the reveal until the incoming image has decoded. A reveal that uncovers an empty layer reads as a fault.
- **The reveal.** The new state sits on a layer above the old and is uncovered by one moving edge that crosses only the changed region, along that region's long axis. Hide the outgoing layer at the same line the incoming one is uncovered. There is then no moment with two pieces in one region, and no moment with none.
- **Duration from size.** Start at 0.5–0.75 s for a region that is a quarter to a half of the picture, and up to about 1 s when the whole subject changes. Shorter and the edge isn't seen; longer and a visitor trying four options waits four seconds. In-out curve: the crossing is the event, so it should be slow enough at each end to be noticed starting and finishing.
- **A thin bright line on the edge is optional.** It makes a short reveal easier to see, and it says the picture is being made now. Use it only where that is true to the subject, and fade it at the very end so the reveal finishes clean.
- **A placed piece arrives off-size and settles:** a fifth to a third away from its resting size, over when it is set down from the visitor's side and under when it rises into a slot, in 0.4–0.6 s on a strong ease-out. The size change is what shows it coming to rest. Under a fifth it reads as a fade; over a third it covers its neighbours on the way in. A playful family may add one small squash of a few percent; a calm one doesn't.
- **The travel.** A copy of the picked option leaves its supply tile and lands on its record row or its place in the result. Duration and path follow s06 ("The flight"), which sets the time from the distance. The copy travels in the fixed layer s06 describes there ("What flies").
- **Name, price and total change with the picture, not before it.** The roll and its timing are s06's ("The roll", "The total swap"): the words start just after the edge starts moving and are still before it finishes.
- **Said as well as shown.** Each successful change is sent once to a polite live region, naming the piece and what happened to it. The picture confirms nothing to someone who can't see it.
- **Latest wins, and option picks are never queued.** The sequence-number guard is s01's ("The switch"). s01 also holds one request in a queue, because its switch is one authored sequence that can't be cut short. A part's reveal can be cut short: a visitor pressing through options wants the last one pressed, and a queue would show them one they have already passed. So a new pick ends the running reveal at once and starts its own. Step changes, which are authored, still queue one deep as in s01.

### The order

- **Write the rule down first,** in the brief, as one line per dependency. If the client can't say why a step comes first, it isn't a rule.
- **Three kinds, weakest first.** A *sequence* is only the suggested path: steps can be visited in any order and none refuses. A *count* needs N of something: the action's label carries how many are left (s06, "The gate"). A *prerequisite* needs one part before others can exist: only this kind ever refuses a piece.
- **Starts complete needs no refusals.** A default in every required place means each press is a valid swap. Choose defaults the client would recommend, and say they are defaults.
- **Step changes are explicit.** The step control and "next" change step. A pick doesn't, because a visitor comparing two options must not be carried away from them. Wheel, swipe and arrow keys browse options inside the current step and stop at its ends (gesture detection is in s01, "Input").
- **Every step in the step display works.** A tab that does nothing is worse than no tab.
- **The result stays through a step change.** A step may bring its part of the result closer. Give it one and a half to two times a part's reveal, in-out: longer than the reveal because the whole picture moves, and no longer, so the options are not kept waiting. Let the subject grow from where it stands, so its base stays put and it never leaves its floor.

### The refusal

This is for a prerequisite in a builder that starts empty. It follows s06's gate in one respect: the control stays pressable and answers, so an option that can't be used yet is never greyed out. It differs in manner, with no shake and no error colour, because an early piece is not a mistake in an order, only a step taken out of turn.

- **The piece goes home.** It travels straight back to its supply tile in 0.3–0.45 s on an ease-out: quicker than an arrival, because it is a correction and not an event. It ends where it started, so the visitor sees nothing was lost and can pick it again once the first thing is done.
- **The place that is needed lights.** The prerequisite's slot and its supply tile take a ring of at least 2px in a colour that holds 3:1 against the ground. It comes on within a frame, stays as long as the sentence, and fades in about 0.2 s. The eye is sent to the fix.
- **One sentence, as an instruction.** It names the next act in the client's voice, in the plain text colour on a neutral ground, with no warning icon. On desktop it sits beside the step display, between the result and the action, and never over the result. It stays for the time its words take to read (s06, "The landing") and is replaced, not stacked, by the next message. It is also sent to the polite live region.
- **The current step says the same thing at rest.** Its helper line carries the instruction permanently, so the rule can be read before it is ever met.
- **A single-choice place replaces without comment.** The new piece takes the place and the old one goes home the same way.

### Picking

- **Two ways for every piece:** press, carry and release; or press once to pick up and press again to put down. Some pointing devices, and some hands, make holding a button down while travelling tiring or impossible; two presses need no hold. A press with no target adds the piece to its next free place.
- **Commit to a carry after a few pixels of travel** (`TOUCH.md` §2, "Drag versus tap"). A lost or cancelled pointer counts as a release (s01, "Input").
- **The system cursor stays.** A carried piece is drawn beside it, not in its place.
- **Keyboard.** Each option is a real button or native input, in supply order. Enter or Space adds or swaps. Each record row has a remove control. Focus stays on the control just used.

### The record and the safety net

- **Row contents:** crop, name, price, and a control to change or remove. Rows keep build order, not the order of choosing, so the list reads like the thing.
- **The supply remembers.** A tile whose piece is in the build carries a mark in words or a tick, plus a count where more than one is allowed. The supply then works as a second record.
- **Row and part point at each other** on hover and focus (`studies/s12-shop-the-picture.md`).
- **Undo** steps back one committed change, from a visible button and the platform's usual shortcut (ignored while typing in a field). Keep the whole session; a build's state is a handful of values. A new change clears redo. With nothing to undo, the button is marked disabled and dimmed, with its label still readable.
- **Undo replays the reveal** on the region that changes back, at the same duration.
- **Reset** returns to the opening state in one press and is itself one undo.
- **A starter for the undecided.** Offer a few complete builds chosen by the client, never random ones. Applying one changes its pieces in turn, each starting as the one before finishes its crossing or just before, so two edges are never read at once. Keep the whole under about three seconds by shortening the reveals, not by overlapping them further. s06 ("The gate") covers a first-view pre-fill.
- **No invented verdicts.** A score or rating appears only if the client measures it. A number the client hasn't measured presents a guess as evidence.

### Finish and buying

- **The action sits with the record and the total,** so what is bought, what it costs and the press are one glance.
- **The summary** restates each choice with its crop and price on a ground that differs clearly from the workspace. It arrives as one surface, fast at first and long in the settle. Start at about 1 s for a surface that takes the whole screen, twice what s06 gives a drawer a third as wide, and less for a panel. Its lines, its total and "back" are s06's ("The total swap").
- **Buying as one** is s06 throughout: the set add, the spaced flights, the single spoken message, the bag that stays shut.
- **After the add,** offer a fresh start in one press. Never clear the build before the add is confirmed.

### Without script

The builder is drawn over a plain form. Each step is a labelled group of native inputs with names and prices, in build order, with the recommended default checked in every required group, and a submit that carries the choices to the real action. A still of the default build stands in for the result. Script adds the workspace and keeps writing each choice into those inputs, so the form is always the state that gets sent. Any hidden starting state hangs on a marker the script sets.

## 5. Phone

Decide what shares the screen with the result; everything else follows.

1. **The result is pinned while options are browsed.** It takes the upper 40–50% of the screen and stays there. A builder where the supply scrolls the result away is a form again. Budget the screen as `studies/s05-phone-stage.md` describes.
2. **The supply becomes one sideways strip per step,** under the result, sized as s06's set list is (s06, "Phone", point 6). Steps are tabs above the strip.
3. **Tap is the main way.** A tap adds the piece to its next free place or swaps it. Carrying is optional here, because a carry competes with scrolling: if kept, it starts only on the piece, and vertical movement always belongs to the page.
4. **The record folds into the bottom bar:** piece count, total and the one action, edge to edge above the safe area (s06, "Phone"). Tapping the count opens the full record as a bottom sheet with a remove control on every row.
5. **The instruction sits just above the bottom bar,** where the thumb and eye already are. The slot that is needed still lights in the result.
6. **Undo is a visible button** beside the step tabs. There is no shortcut to fall back on.
7. **Hover links become taps:** tapping a record row lights its part; tapping a part in the result opens its step.
8. **The summary is a scrolling page,** total and action pinned at the bottom.

## 6. Reduced motion

It becomes a builder that answers in place.

- A chosen piece is in the result in the next frame. No reveal edge, no settle, no travel. A fade under about 150ms may stay where it explains that a part changed.
- A refused piece never leaves its tile. The needed place is ringed and the sentence appears, for the same length of time.
- A carried piece may still follow the pointer; the visitor is causing that movement. It lands or returns at once on release.
- Step changes cut. A re-framed result is simply shown at its new framing.
- Undo and reset change the picture in one frame; the record row and total change with it.
- A starter build is applied whole, not piece by piece.
- The summary appears in place with every line present.
- The live-region messages are unchanged. With the movement gone they carry more, not less.
- Buying follows s06's reduced-motion version.

The test: at any instant, the picture, the record and the total describe the same build, and a visitor can say what to do next without having seen anything move.

## 7. Use it when / not when

**Use it when**

- **A range sold as sets, kits or bundles:** several real pieces chosen into one container or onto one subject. The native case.
- **One product in variants with more than one part to choose:** registered layers, starting complete.
- **A service sold as a configurable package,** when the result can be a true picture of what is delivered (a plan, a kit laid out, a sample) and prices follow the client's real formula. Without a picture, use `sections/11-pricing.md`, "The estimate builder".

**Not when**

- **A person or a place.** There is nothing to compose and nothing to buy as one.
- **There is one part to choose.** That is a variant stage (s01).
- **The imagery can't be registered or cut out cleanly.** Reveals and masks expose every misalignment; a shifted layer reads as a broken product.
- **Pieces change the whole outline or overlap unpredictably.** Region masks stop holding, and a composite would mislead.
- **The composite would mislead about size or suitability.** Where the purchase turns on how the thing suits one particular buyer or setting, an assembled picture promises what it can't know.
- **Too many options.** Past about five per part or five parts, the supply becomes a catalogue; filter first, then compose.
- **Customers repeat the same order and want speed.** Give them the plain form and a reorder; offer the builder beside it.
- **There is no real order.** Don't invent a sequence to have something to enforce.
- **Visitors need to compare builds side by side.** One result at a time can't do that.
- **Prices aren't final.** A running total reads as a quote (s06).

## 8. Don't take

- Don't carry over what was being composed, its container, its parts or how many options each had. The parts come from what this client sells.
- Don't borrow a setting or a prop for the workspace. The surface and the supply's shape come from the subject's own trade, or are left plain.
- Don't replace or hide the system cursor to dress the act of picking up.
- Don't reuse step names, instruction sentences, confirmation lines or the action's label. Copy follows `COPY.md` and the client's voice.
- Don't take a panel style, a highlight treatment or a bright-edge look as the move. They come from this site's tokens, and the bright edge only where it is true.
- Don't choose type from memory of a total or a summary that looked good; choose by `TYPE.md`, with tabular figures.
- Don't show a score, a saving, a stock level, a threshold or a recommendation engine the client doesn't have.
- Don't mark the end of a build with a full-screen effect (s06, "Don't take").
- Don't lift durations as a set. Take the ranges and reasons above and derive this site's numbers.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/09-product-showcase-and-commerce.md`, "The configurator that opens from the product" | How combinations are pictured, and when steps are allowed | One base image plus one per alternative, so images add up and don't multiply; mask edge about twice the measured misalignment and under half the narrowest gap between regions. That section sends many steps to a real form; three to five steps are allowed here only because the builder is drawn over that form, which stays the state that is sent. |
| Same file, "Into the bag, and keep shopping" | Where the one action lives in a builder | The action sits with the record and total and opens at the smallest real order; after the add, a one-press fresh start, never before the add is confirmed. |
| Same file, "A list that never blinks" | The record as a handle on the build | Rows in build order with crop, name, price and a remove control; row and option mark change in the frame of the press. |
| `sections/11-pricing.md`, "The estimate builder" | Order, defaults and safety for a priced package | Start complete with the client's recommended default in every required place; whole-session undo from a visible button; choices written into native inputs that the submit sends. |
| `motion/micro-interactions.md` §9 Honest add states for bundles and multi-step adds | A step taken out of turn, which is not an error | The piece returns to its tile in 0.3–0.45 s; the needed place takes a ring of 2px or more at 3:1; one instruction in plain text colour beside the step display, also in a polite live region. No shake and no error colour, because nothing in the order is wrong. |
| Same file, §10 Swatches that change the object, not a thumbnail | A change to one part of a composite | §10's short crossfade suits a whole object changing colour inside one outline. When a part changes shape inside a larger picture, a fade shows two shapes at once, so use one moving edge across that part only: 0.5–0.75 s for a quarter to half of the picture, up to about 1 s for the whole; decode first; a new pick ends the running reveal. |
| Same file, §11 Pins and rows that point at each other | Record rows and parts of a build | Hovering or focusing a row lights its part and the reverse; on touch, tapping a part opens its step. |
| `TOUCH.md` §6 Compositions on a phone | The phone builder | Result pinned in the upper 40–50%; one sideways strip per step; tap adds to the next free place; record folded into the bottom bar. |
| `studies/s06-buying-moment.md` | Everything from the gate to the bag | s06 keeps the count label, the roll, the total swap, the summary lines, the set add and the flights; this study adds the order rule, the out-of-turn piece, the growing result, the record and undo. |
