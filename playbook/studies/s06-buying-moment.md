# s06: The buying moment

## 1. The idea

Every step of buying answers in the place the visitor is already looking, so they always know what they are about to buy, what it costs now, and where it went, and they never have to stop shopping to find out, even with the bag open.

## 2. How the parts fit

There are nine parts. Each one answers a question the visitor has at that instant.

- **The buy bar** is one fixed place that holds the current item's name, chosen option, price and the add action. It answers "what would I be buying?"
- **The roll** changes the name and price inside that bar in step with the picture, so the words and the product change as one event.
- **The total swap** replaces a total with its new figure, in a mask, the moment the visitor changes something that costs money. It answers "what does it cost now?"
- **The gate** catches a press made before a required option is chosen, and points at the option. It answers "why didn't that work?" before the question forms.
- **The flight** carries a copy of the item from where it is shown to the bag. It answers "where did it go?"
- **The landing** is the bag reacting, its item count changing and the button saying so in words. It answers "did it work?"
- **The goal bar** draws the bag's real distance from a delivery threshold the client offers, and moves only when the bag does. It answers "how far am I from what was promised?"
- **The return** puts the stage back as it was, with the bag closed. When the visitor opens the bag themselves, the shop steps aside and stays in use beside it. It answers "can I carry on?"
- **The save** keeps an item for later without buying it. It answers "where will I find this again?": a copy flies to a counter that carries the list's name, the counter opens the list, and the button holds its saved state for as long as the item is kept.

What breaks when a part is missing: without one buy bar, each item carries its own price and button and the page becomes a grid of small shops. Without the roll, the picture changes and the words blink, and for a moment the visitor can press a button whose label describes the previous item. Without the total swap, a figure changes with no signal and the visitor doesn't notice that their choice moved the price. Without the gate, the page either refuses silently or picks an option nobody chose. Without the flight, a number in a corner changes and nobody sees it. Without the landing, the flight ends in nothing and reads as decoration. Without the goal bar, a real offer sits in small print and the visitor learns at checkout that one more item would have earned it; with a bar that is not tied to the real bag, the page is caught making a figure up beside the price. Without the return, a drawer or modal takes the screen and browsing ends at the first add; and a bag that covers the shop when opened makes looking at the total the end of the visit. Without the save's flight, an item kept for later goes somewhere the visitor was never shown; with a button that drifts back to its first label, they can't tell whether it is still kept; and with a list that is empty on the next visit, the flight taught the way to nothing.

This study starts where `studies/s01-variant-stage-retint.md` stops. s01 fixes the stage, the switch budget **T** and the basic flight. Here the subject is everything in the bar and the bag, on a stage, a row, a list or a panel.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Price and action live once on the page, in a bar that describes whichever item is in focus, and the bar opens already describing an item | The visitor never hunts for the right button, because there is only one and it always matches the picture. The items themselves can then be shown bare, as objects, with no labels stuck to them. An action with no object teaches nothing: a bar that names something and prices it from the first frame shows what stepping, hovering or tapping is going to change. |
| Details start changing just after the picture starts, and finish before it settles | The eye goes to the largest moving thing first. If the words are already still when the product lands, the visitor reads the new name at the moment the new product becomes sharp, and the two are understood as one fact. |
| Text changes inside a box whose size never changes | A name that reflows pushes the price, and the price pushes the button. A moved button at the moment of decision causes missed presses. A fixed box turns the change into a display updating, not a layout shifting. |
| A price or total changes as one masked swap, straight after the visitor's own change, and never passes through figures in between | Every figure the visitor sees is one that is true. Figures in between are prices nobody offered, shown on the one number that must be trusted. The swap's direction carries the news instead: up for more, down for less. |
| What flies is a copy of exactly what the visitor was looking at, on an arc that shrinks early and fades late | Object constancy. The same angle, colour and crop leaves the product's own rectangle, so there is no moment of "what is that thing?" A generic icon flying says an event happened; the item flying says this item went there. A lifted path reads as a throw with weight, and a straight one as a glitch. Shrinking early keeps the copy from covering controls as it crosses them. Staying visible to the end is what makes the arrival, and so the bag's position, seen. |
| The bag changes when the copy lands, not when the button is pressed | Cause, then effect. A number that changes at the press makes the flight an afterthought. A number that changes on contact, with the bag giving a little, reads as the item's weight arriving. |
| The add is confirmed three ways: movement, words on the button, a spoken status | Each reaches someone the others miss. Movement is for the eye that is on the product, the label for the eye that stayed on the button, the status for people who see neither. Words also survive when the movement is removed. |
| The page never chooses an option for the visitor | A wrong option becomes a wrong order and a return, which costs far more trust than one extra tap. A highlight may suggest; only the visitor's own tap decides. |
| A set is sold with its plain sum, its set price and one action that says what is still missing | Two figures side by side let the visitor do the subtraction themselves, which persuades more than being told. An action whose label names what is left never leaves them guessing why it won't fire. |
| A real threshold is drawn as a length beside the action, labelled with what is left, and it moves only after a landing | A length is compared at a glance with no sum to do, and the amount left sits next to the price that would close it. Because the fill only ever moves as the consequence of the visitor's own add, it reads as their progress, not as the shop pushing. The words change with the fill, so the bar is never the only carrier of the news. |
| The bag stays shut after an add, and the stage resets; opened on purpose, the bag moves the shop aside, laid out again for the room left at the same scale and still in use | The visitor was browsing, and the add was one step in that. Opening a drawer answers a question nobody asked and hides the next product. Opened on purpose, the bag moves the shop aside without covering it. Things that keep their size and only change place read as stepping aside; things that shrink read as being put away. A shop that still answers hover, step and add lets the visitor check the total and go on choosing in one view, so opening the bag costs them nothing. |
| A save for later takes the bag's own flight to a counter named in words; the button then holds its saved state, and the list opens from the spot where the copy landed | A save is made in order to come back, so the thing to teach is where. The flight shows the place, the name on the counter gives the visitor a word to look for next time, and a list that opens from that spot means the place learned is the place used. An add is an event and can be repeated, so its confirmation may pass. A save is a state: a label that drifts back reads as undone and invites a second press, while a held one also shows the way to take the item out again. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved with a reason.

### The buy bar

- **Contents, in reading order:** a small thumbnail of the current item, its name with the chosen option under it, the price, then the action. The thumbnail is a crop of the same image the stage shows, so the bar can never disagree with the picture.
- **Two shapes.** A floating bar at the bottom centre, about a third of the frame wide, when the stage fills the screen and the bar must not look like a footer. A full-width row along the bottom edge when the scene runs edge to edge and the name can sit at the far end from the price. Choose the floating bar when the product is central and tall; choose the row when products spread across the width.
- **Height comes from the action.** The action is 44px tall at least, with 8px of bar above and below it, so the bar starts at 60px. It scales on the chrome unit (s01) and never goes under that floor. The action is the only filled control in the bar.
- **Position never changes.** No intro, switch or swap moves the action. Entrances happen inside the bar (contents rise in their masks); the bar's outline is simply there.
- **Current by hover or by step.** On a stepped stage the current item is the one on stage. In a line-up, hovering or focusing an item makes it current and the bar follows; leaving does not clear it, so the last item looked at stays buyable.
- **Quantity,** when offered, is a stepper limited by the client's real stock or per-order limit. Reserve width for the widest number it can reach, so the control never resizes, and let it speak its new value.

### The roll

Timings are shares of the switch budget **T** from s01, so words and picture stay in step when T moves.

- **Mask.** Each changing line sits in a clipped box a little taller than the line. Give it enough bottom room that the tails of g, y and a comma in the price are not cut; check with the real font.
- **Travel is the mask's own height.** A line moved by exactly the height of its box is wholly hidden, with no edge left showing, whatever the font size.
- **Out:** the old line leaves upward, accelerating, in about a fifth of T: short enough to be gone before the old product has finished leaving, so the words never outlast the thing they describe. It starts a beat after the picture begins to move (about a tenth of T), so the eye is already on the product.
- **In:** the new line rises from below, decelerating strongly, and takes about twice as long as the exit, because arriving text is the part that gets read. It should be still by about two-thirds of T. The product settles after that, and the name is readable when it does.
- **Direction follows the step.** Next rolls up; previous rolls down. The words then agree with the direction the product travelled.
- **Hold the box.** Take the outgoing line out of flow for the swap and size the box for the longest name and the widest price in the set. Figures are tabular. Nothing beside the text moves by a pixel.
- **The thumbnail** in the bar comes up from below its box at about nine-tenths of full size and grows as it rises, over the same span as the incoming text. Growing while arriving reads as being set down in the bar.
- **A second summary** (a strip elsewhere that repeats the item) is quieter: it dips out, changes while invisible and dips back, each half under a fifth of a second, timed to the middle of T when the stage is busiest. Two rolls in view would compete for the eye.
- **Hover-driven bars are faster.** When hovering changes the current item many times a minute, the whole change must finish before the pointer can reach the next item, so keep it under about 0.4 s: a quick fade for the price, a per-letter retype for the name (`motion/micro-interactions.md` §13).
- **A price that doesn't differ doesn't move.** If every variant costs the same, only the name rolls.
- **Stale guards.** Each change takes the next sequence number, and every delayed step checks it is still the latest before writing. Swap text on a timer, not on an animation-end event, because an end event is skipped when the element is hidden mid-way. If changes arrive faster than they finish, write only the latest; never queue rolls.

### The total swap

- **Prices and totals never count** (`MOTION.md` principle 15). A total changes only straight after the visitor's own act: an option toggled, a piece added to or removed from a set, a delivery method chosen, a currency switched, a new set brought on stage. It never animates on load or because it scrolled into view.
- **One masked swap, old to new,** using the roll's mask. Up when the figure rises, down when it falls, so the direction says which way the price went before the digits are read.
- **Fast near the action.** A total beside a button that may be pressed again at once swaps in about 0.3 s: under the time it takes to move a pointer from the option to the button, so the button never shows a stale price when pressed.
- **Width reserved** for the widest figure the total can reach, with tabular figures. A total that gains a digit must not shove the button.
- **Latest wins.** A second change during a swap replaces the incoming figure; the display goes from what is showing to the newest total. No figure is shown that was never the total.
- **Set totals move together.** The plain sum (struck through) and the set price swap in the same instant, so the pair is never seen half-updated with a false saving between them.
- **When every price on screen changes together** (a currency switch), all swap in one beat, not in a cascade. A cascade leaves the screen in two currencies for a moment.
- **With a list refill,** the cards follow `motion/micro-interactions.md` §12 and the total swaps as the last card settles. The eye ends on the price.
- **An itemised summary** before checkout adds its lines one after another, each a beat apart: quick enough to read as one gesture, slow enough that every choice is seen again. The total appears last, whole. Shorten the gap as lines grow so the full reveal stays near a second. Every line can be removed from the summary, and "back" restores the stage exactly.
- **The number of items in the bag is not a price.** It may roll in its mask (see the landing).

### The gate

- **One missing option:** the action stays pressable. A press with nothing chosen makes the option group shake (start at 6–8px side to side, three swings, about 0.4 s: enough to pull the eye to the group, over before it feels like a scolding), turns the group's helper line into an instruction in words, and moves focus to the first option. The message is text plus the error colour, never colour alone. Nothing flies.
- **The instruction clears on the choice,** not on a timer. It stays until an option is picked, then returns to the plain helper line at once.
- **Several missing pieces (a set with slots):** the action carries the reason as its label, naming how many are left, and becomes the add when none are. Dim its fill, not its label: the label is the instruction and keeps full text contrast.
- **A suggestion is not a choice.** A highlighted option can speed up the common case, but where a wrong pick means a wrong order (a size, a date) the page treats it as unset until the visitor taps it. Options with no wrong answer (quantity one, the default finish) may be set for real.
- **Adding a whole set:** add every piece whose options are confirmed, open the picker for each piece that still needs one, and name those pieces in a status line (`motion/micro-interactions.md` §9). Never fill the gaps with a default.
- **A first-view pre-fill** for an empty set happens a single time, and never after the visitor has started choosing for themselves. Wait until a good part of the builder is in view (start at a third), so the fill is seen happening and not found already done. Slots fill one at a time, about a fifth of a second apart: slower than a decorative stagger, because each is a decision made on the visitor's behalf and should be seen. Each filled slot has a visible remove control.
- **Sold out or unavailable** still answers: a status line and a way to be told later. Every press gets a reply.

### The add

- **No invented wait.** If the add is local and instant, the flight starts within a frame or two of the press. A working state appears only while a real request is running; then the flight starts on success, and on failure the button says what went wrong and nothing flies.
- **State first, show second.** The bag's contents change at the press. Only the visible number waits for the landing. If the visitor opens the bag or leaves the view mid-flight, the display catches up at once.
- **Focus stays on the add button.** It now reads the confirmation, and a keyboard visitor can add again or move on. Focus never jumps to the bag.
- **From inside a panel.** When the add is pressed in a panel that covers the stage, the button confirms in words just long enough to be read (a word or two: about a third of a second), the panel closes on its normal exit, and the flight starts when the panel has gone, not on a fixed delay. The visitor then watches the item leave from where they found it.

### The flight

s01 sets the base: just under a second, a lift of 13–18% of frame height, shrinking to 6–10% of size, fading only at the very end. This section tunes it.

- **What flies.** From a stage: the product as shown, at its current angle and colour. From a list row: that row's thumbnail. From a rendered 3D scene: the product alone, drawn for one frame without its neighbours, floor or shadow. The copy starts on the item's exact rectangle, in a fixed layer that is a direct child of the page body, because a fixed layer inside anything scaled or shifted is positioned against that parent and starts in the wrong place.
- **Duration grows with distance.** Start at about 0.7 s for a hop of a fifth of the screen's diagonal and add about a tenth of a second for each further fifth. The eye needs a moment to pick the copy up and a few hundred milliseconds to follow it; past a little over a second the next action is waiting on it.
- **One progress curve, in-out.** Slow off the mark, so the copy is seen lifting from the product; fastest through the middle, where there is nothing to read; slowing into the bag, so the landing is seen.
- **Lift from the path.** Start at about a sixth of the straight-line distance. Limit it to the room above the higher end of the path, less a small margin, so the copy never leaves the screen. A short hop then gets a small arc and a long one a generous one.
- **Peak before the middle,** between a third and just under half of the way: earlier for a light, tossed feel, later for a heavier one. The copy then spends longer falling in than rising, and the fall is the part that shows where the bag is.
- **Let the axes disagree.** Give horizontal and vertical travel their own easing, with the vertical leading. The path then bends even when the bag is almost straight above the item and a lift alone would draw a line.
- **Shrink early.** Most of the size is gone by the midpoint, so the copy is small while it crosses the navigation. A playful shop may swell it a few percent at the start as a wind-up; a calm one doesn't.
- **Tilt.** Start at about 10°, reached by mid-flight, leaning back from the direction of travel. Under 5° it looks like a rendering fault; past 20° a flat image shows itself as a spinning card. More for small, light goods; none for heavy or formal ones.
- **End at the bag's own size:** about half the bag icon's width, or a dot if the bag is a dot. That is small enough to read as going inside the bag and large enough to be seen arriving.
- **The item while its copy is away.** Stock that can be bought again stays put and dims by a third to a half for the length of the flight: enough to read clearly as away, not so much that it stops being recognisable. A stage product may leave with the copy and come back shortly after the landing, using the stage's own arrival. A one-off piece leaves the row for good, and its neighbours close the gap at the pace of any other layout move, which shows it is being held. Removing it from the bag puts it back in its place.
- **Several at once.** Space the copies so each landing's reaction can be told from the last: at least half the length of the badge's reaction, so start at 0.15 s. Widen the gap when each copy leaves from a different part of the screen and has to be found by the eye. Keep the last departure within about half a second of the first; past four or so copies, fly the first few and let the bag's number roll once to the final figure. A queue of flights is a delay, not a reward.
- **Repeat presses.** Each flight is its own object and removes itself when it ends or is cancelled. A second press on a single product adds another. A second press on a set that is already in the bag says so in words and adds nothing.
- **A bag drawn in the scene** follows `motion/micro-interactions.md` §8: the copy passes behind the bag's front edge just after halfway and ends a little below the opening.
- **If the bag is not on screen, nothing flies.** Either keep the bag in a fixed bar or use the words-only confirmation.

### The landing

- **The reaction is sized in pixels, not percent.** The bag's edge should move 3–5px: less is missed, more looks like a different control. That is a sixth to a fifth on a 24px icon and well under a tenth on a large bag object. A badge reacts in about 0.3 s; a target several times its size takes up to twice that, because large things move slower. A rebound below rest size only in a playful family.
- **Empty to numbered.** An empty bag shows no number, or a small dot. On the first landing the marker widens to hold a digit over the same span as the bag's reaction, so the two read as one response; the digit fades in once there is room for it. Later landings roll the digit in its mask, quick out and slower in, like the bar.
- **The button speaks** for 1.5–1.8 s, then rolls back: long enough to be read by someone who glanced away, short enough to be ready for the next add. The roll uses the bar's own mask.
- **A toast only when it adds information:** the option chosen, a saving earned, a set that was in the bag already, or a confirmation where there is no flight. It stays for the time its words take to read (two to three seconds). One at a time, away from the buy bar and the bag.
- **The spoken status** names the item once per add, politely. A set add is one message for the whole set, not one per piece. The bag link's accessible name carries the number of items. Where there is a goal bar, the same message carries the amount left or the outcome; the bar is not a second announcement.

### The save

For an item kept for later: a shortlist, a wish list, a set of favourites. The flight and the landing above apply as written, and the copy, the arc, the early shrink and the late fade are the bag's: two kinds of arc would read as two kinds of event, when the lesson is the same ("it went there"). This section holds only what differs from an add.

- **The counter is a word and a number.** It carries the list's name in the client's words and the count, and sits in fixed chrome, where a bag would sit. An icon alone says something was marked; a name says where it is kept. Reserve width for two digits so the bar never shifts on a landing. With nothing saved it shows the name and no number. A named counter is several times wider than a bag icon, so its reaction stays at the low end of the pixel rule (about 3px at the edge) and takes about 0.3 s, a badge's time and not a large target's, because the travel is small. The digit's roll carries the news. The copy ends at about the height of the counter's text, aimed at the number, not the middle of the word.
- **Where the save lives.** Beside the main action, wherever that is: in the buy bar, or among a detail's actions. It sits 8px from the action, the bar's own spacing, so the two read as a pair and a thumb can't catch the wrong one. In a bar driven by hover or by steps, the save's label rolls with the name in the same mask and reads the state of the item now in focus, so a saved item shows as saved the moment it becomes current.
- **The save is the second action.** An outline or plain-text weight, at the same 44px height as the one filled action. An outline's border reaches 3:1 against the bar (`COLOR.md`), or the control is lost beside the fill. The emphasis says which step is the main one; the equal target says the other is just as easy to reach for someone not ready to commit.
- **The button holds.** On landing the label rolls, in the bar's mask, to the saved state: words plus a mark, never a colour alone. It stays for as long as the item is saved, on this visit and the next. The box is sized for the longer of its two labels, and the control reports its pressed state to assistive technology. If the fill changes, check the label's contrast on the new fill.
- **A second press takes it out, with no flight.** The label rolls back, the number rolls down in the same beat and the item's row leaves the list. Leaving is not a reward, and a copy flying out of the counter would celebrate it. No confirmation dialog: one more press puts it back.
- **From an open detail, start with the detail staying open.** This is the reverse of an add from a covering panel, and a starting choice, not a rule. Adding ends a decision, so the panel may close; saving puts the decision off, so the visitor is still looking. Close on save only where the detail exists for that one act. The counter must stay drawn above the detail layer to receive the copy. If the detail covers the counter, nothing flies: the held label and the spoken status carry it.
- **It is kept, or nothing flies.** A flight promises the item will be there later. Store the list on the device at least, and draw the counter and every button's held state from the store before first paint, so no saved item shows as unsaved for a frame. Where the list is kept only on this device, the list says so in a line. Where it can't be kept past the visit, use the words-only confirmation and call it what it is.
- **The list opens from the counter,** as a small dropdown built by `sections/01-navigation-and-menus.md`, "Small dropdowns": that section owns its timing and toggle, and it closes as the drawer does in "The return" (Esc, a press outside, focus back to the counter). What this study adds: newest row first, because the eye arrives where the copy landed; each row a small crop of the same image with the item's name, a link that reopens the item the way any item opens (`studies/s04-detail-opens-from-item.md`) and a remove control, since pictures alone make a list only a regular visitor can read. A long list scrolls inside the panel. With more rows than about two panel heights, end it with a link to a full page: past that the visitor is hunting in a small window. An empty list says so in words and offers a way back to browsing. Choosing a row closes the list first, then opens the item, so two layers never move at once.

### The goal bar

A track, a fill, one figure and a label, for a threshold in the client's own terms (free or cheaper delivery over an order value).

- **It draws the bag, nothing else.** The fill is the bag's subtotal over the threshold, worked out by the rule the checkout uses (a set counts at its set price). An empty bag shows an empty track and the rule in words. It never opens part-filled to look nearly done: a head start the visitor didn't earn is an invented figure.
- **It sits within the action's eye span,** in the same row where the bar has room, so the gap and the price that would close it are read together. It repeats above the bag's total, where quantities change. The two bars read one value and move in the same frame.
- **Quieter than the action.** Start the track at 6–8px tall: a secondary fact that must not rival the one filled control. A playful family may thicken it to about half the action's height; at the action's full height it reads as a second button.
- **Wide enough for one item to show.** Track width times the cheapest item's share of the threshold should be 8px or more, or the first add moves nothing the eye can catch. If the sum can't be met, the offer is too far from a normal order for a bar: state it as a sentence.
- **The label says what is left,** as one figure ("so much to go"), because that is the number to hold against the price beside it. Tabular figures, width reserved for the longest state. Past the threshold the label states the outcome in words and the figure goes; the subtotal shown anywhere is the real one, never capped at the threshold.
- **Order after an add:** landing, then fill and words together. The fill starts as the bag's reaction ends, so two reactions don't compete, and takes 0.3–0.4 s, about the length of that reaction, however far it travels. (Earlier this study matched the fill to the bag's reaction, up to 0.6 s for a large bag; `MOTION.md` principle 9 lets nothing that holds up reading run past 400ms, so the fill is now 0.3–0.4 s and the words move at its start.) The figure swaps in its mask and the label rolls as the fill starts, so the words are still by the time the fill rests and the bar is never the only carrier of the news. All of it ends inside the button's 1.5–1.8 s confirmation, so every reply finishes together.
- **The fill decelerates and never overshoots.** Use the UI-response curve from `MOTION.md` principle 8: quick off the mark, because the visitor is waiting for the answer, and a long settle, because the resting length is the information. A spring past full would show, for a moment, a state that isn't true.
- **Keep the leading end's shape.** Move a full-length fill sideways inside a clipping track; don't stretch a short one, which squashes its rounded end.
- **Contrast is proven, not assumed.** The fill reaches 3:1 against the track and against the ground (`COLOR.md`). The track may be a rule-level tint, because the label carries the state. On a re-tinting stage (s01) track and fill are colour roles, checked in every variant's theme, dark ones included.
- **Never on its own.** It doesn't fill as an intro flourish, on scroll or on load; a stored bag is drawn at its length from the first frame. Several copies in one add move it once, to the final value, after the last landing. A change mid-fill retargets from the length on screen (`motion/transitions-between-states.md` §12).
- **It runs backwards without comment.** A line removed or a quantity lowered takes the fill back on the same timing, in the same beat as the line total, the bag total and the number on the bag control, and the label returns to what is left. No warning colour: nothing is wrong.

### The return

- **The bag does not open.** The stage is interactive again when the copy lands. Autoplay, if any, stays stopped (s01).
- **An automatic drawer is the exception:** only where the add ends a single guided flow and the drawer's first line shows the exact variant chosen. The drawer is then the confirmation, and there is no flight as well.
- **The drawer, opened on purpose,** takes 0.4–0.5 s, the top of the drawer range, on the drawer curve (`MOTION.md` principle 8), with most of its travel in the first third of that time, so it answers at once and settles gently. On desktop it pushes the page and the stage re-centres in the space left. Pushing adds no time: the page inset rides the same value, so there is never a gap or an overlap at the seam. (This study earlier allowed up to a fifth of a second more for a push; that passed the 500ms limit for drawers in `MOTION.md` principle 9, and the library wins.)
- **The new line arrives late.** The newest line rises in just after the drawer rests, so the eye is there to see it.
- **A total the bag keeps.** Any set price shown before the add is the price the bag charges. Shipping lines use the client's real rule or are left out.
- **Honest ends.** If there is no real checkout, the bag is labelled as what it is (a shortlist, an enquiry) and its action does that real thing.
- **Focus** moves into the drawer, Esc and a click outside close it, and focus returns to the control that opened it.

### The bag beside the shop

- **Push or cover, by the room left.** Push when what remains beside the drawer can still hold the stage's narrowest landscape drawing with the product and buy bar uncropped. Under that, cover: a squeezed shop is worse than a hidden one. Recheck on resize and change form without animating.
- **Drawer width** starts from what one bag line needs on a single row (thumbnail, name with option, stepper, line total: about 360px) and stops at about one and a half times that, past which the name drifts too far from its price to be read as one line.
- **Same scale, new places.** The stage unit stays tied to the window, so nothing shrinks. Centred things take the centre of the room left and edge things follow the new edge. A scrolling range keeps the item that was at its centre at its centre, or the shop appears to scroll by itself.
- **Measured parts follow every frame.** Anything placed by measurement is redrawn from the current width inside the page's one loop for the length of the push. Redrawn only at the end, it holds and then jumps.
- **The nav gives way by priority.** As the room narrows, the least needed item collapses to its icon first (same accessible name, a 44px target); the rest re-space. Nothing overlaps or wraps. It happens over the push's own span and curve, and is decided by the room left, not by an "open" flag, so a narrow window gets the same nav.
- **The bag control ends at the drawer's edge.** It opens and closes the drawer, says which state it is in, and stays the landing place for flights.
- **The shop stays live.** No scrim, and the page is not made inert: the drawer is a labelled region, not a modal. Tab can leave it; Esc closes from anywhere. A press on a shop control does that control's job and the drawer stays; a press on bare stage closes it. The cover form keeps the full rule in "The return", with the page inert behind it.
- **An add with the drawer open** flies to the bag control as always. On landing the new line enters at the top of the list, where the eye enters the drawer, moving about a third of a row's height while the lines below shift at layout pace; then the total swaps and the goal bar moves. An item already in the bag raises its line's quantity; that line marks itself briefly and no second line appears.
- **The bag starts as the visitor left it:** empty on a first visit, with no number on the control, an empty state in words and a way back to the shop. No sample lines.
- **A total that leaves something out says so.** If delivery or tax is worked out later, a line under the total names what is not in it, in text that passes contrast.
- **Closing** takes about two-thirds of the opening time (`sections/01-navigation-and-menus.md`, "Open slowly, close all at once"): the visitor has finished here.

### Without script

The bar's markup holds the first item's name, price and a working link or form for the real action. Options are native inputs with a default. Rolls, swaps and flights are added by script, and any hidden starting state hangs on a marker the script sets. A real threshold is a sentence in the markup, and the bag control is a link to a bag page. A save is a small form or link that works without script, or is left out of the markup and added by script, and the counter links to a page of the list. With script off or broken, the visitor sees the product, its price, the offer and a way to buy.

## 5. Phone

Decide where the bag lives first; the rest follows.

1. **The bar becomes the bottom edge.** Edge to edge, above the safe area. Either one row (a 44px action with 8px above and below: 60px) or two rows: name and price above, a full-width action below. A full-width action is the page's main touch target, so make it taller than the 44px minimum, about 48–52px. Two rows when names are long; one when the stage needs the height.
2. **The bag must be on screen to receive anything.** Keep it in a fixed top bar, and the flight survives as a short, nearly vertical trip at the low end of the duration rule, with its bend coming from the two axes easing differently. If the bag scrolls away or sits behind a menu, drop the flight: the badge pops where it is, the button confirms, and a toast sits just above the buy bar.
3. **Hover becomes two taps.** First tap makes an item current and the bar rolls; the bar's action, or a second tap, commits. The idle caption says so in touch words.
4. **Pickers are bottom sheets,** placed as direct children of the page body for the same reason as the flight layer, and styled from the site's own tokens. A press with an option missing opens the sheet directly; a shake aimed at a group that is off screen helps nobody.
5. **The drawer covers the full width.** There is no room to push, and a sliver of shop beside a drawer is noise. The page behind is inert and the drawer has a 44px close control in thumb reach; there is no bare stage to press.
6. **A set's list** scrolls sideways and stops card by card, each card a little narrower than the screen so the edge of the next one shows there is more. The set's totals and action stay pinned under it.
7. **The goal bar gives up its row.** A one-screen stage has no height to spare (`studies/s05-phone-stage.md`). Run the track along the buy bar's top edge at 4px, where it costs no height, and put the amount left in the confirmation the button already shows. The full bar, with its label, lives above the bag's total.
8. **The saved counter keeps its place in the fixed top bar.** It keeps its word while the bar has room and falls back to an icon with the number, the same accessible name and a 44px target when it doesn't. In a detail view the item sits near the top of the screen, so the hop is short: use the low end of the duration rule. If the detail covers the top bar, drop the flight and let the held label confirm. The saved list opens as a bottom sheet, which is a drawer and takes a drawer's 200–500ms (`MOTION.md` principle 9), with rows at least 44px tall and each remove control its own target. The save is a 44px square beside the main action, 8px from it, carrying its mark and an accessible name. Saved and unsaved differ in the mark's shape, not in colour alone, and the accessible name and pressed state say which. It never takes a full-width row of its own: a second wide button under the first reads as an equal choice.

Press feedback fires on pointer-down and is the main response on touch. Rolls and swaps are unchanged; they are small and cheap.

## 6. Reduced motion

It becomes a shop that answers in words and numbers, at once.

- Name and price change in the same frame as the picture. No roll, no fade longer than a blink.
- Totals show their new figure in place, with no travel. Summary lines appear together.
- There is no flight. The bag's number changes at the press, without a bounce or a roll.
- The button still reads its confirmation for the same 1.5–1.8 s, and the status is still spoken. With the movement gone, the words carry everything, so they are never cut.
- The gate doesn't shake. The instruction appears, and focus moves to the option.
- The goal bar is at its new length in the same frame as the bag's number, and its label has already changed. The words carry it.
- The drawer appears in place; the page takes its pushed position in one step. The nav is already compact, and anything placed by measurement is drawn once at the new width. A new line in an open drawer is simply there, at the top.
- The item doesn't dim, leave or drop back. A one-off piece is simply absent from its row.
- A save has no flight. The counter's number changes at the press, the button shows its saved state at once and keeps it, and the saved list appears in place.
- The add works exactly as it does with motion on. Removing the flight must never remove the purchase.

The test: with every animation removed, a visitor can still say what they added, in which option, what the total is, how far they are from any threshold, where the bag is, and what they have saved and where it is kept.

## 7. Use it when / not when

**Use it when**

- **One product in variants:** the roll and the bar are the commerce half of an s01 stage.
- **A range** browsed in place (a row, a line-up, a carousel): the bar follows the current item and the flight keeps the visitor in the range.
- **Sets** (pieces bought together): the set totals, the gate and the spaced flights are made for this.
- **A build-your-own order:** the total swap and the itemised summary keep a running price checkable.
- **A real delivery threshold within reach of a normal order** (one or two more items): the goal bar.
- **A one-screen stage on a wide screen:** the bag opens beside the shop, since the stage can be laid out again for the room left.
- **A service with real, priced options:** the roll and the total swap apply to a plan or package picker. There is no flight, because there is no bag; the confirmation is words and a summary.
- **A catalogue to shortlist, with or without a checkout** (things to view, visit or ask about): the save. The counter and its list are the honest end where there is no bag.

**Not when**

- **A person or a place** with nothing to add to anything. A contact action needs press feedback and a sent state, not a bag.
- **Adds are frequent and fast** (groceries, supplies, reorders). A flight per item is a tax; use the badge and the words.
- **There is no bag on this site.** If buying happens on another site, the action is a link and says so. Don't stage an add that adds nothing.
- **The prices aren't real or aren't final.** A total that updates crisply reads as a quote; don't give an estimate that authority.
- **Names run past one line.** Rolls suit one-line names and prices; long titles need a fade and a taller box.
- **The bag can't be kept on screen** and the layout can't change: use the words-only version everywhere, for consistency.
- **Images are inconsistent.** A flying copy with a hard rectangle or a ragged cut-out draws attention to the image's worst edge.
- **The threshold is far above a typical order, or differs by destination and the destination isn't known.** A bar that barely moves is a reproach, and a bar for the wrong rule is false. Say the rule in a sentence, or leave it to the bag.
- **The client's voice wouldn't nudge.** Where the brief is restraint, the offer is a line of text in the bag, not a bar on the stage.
- **The page is a long document with heavy layout.** Changing its inset every frame costs a reflow each time; cover instead of pushing.
- **Visitors need to compare options side by side.** A single bar on a single current item hides the comparison; show a table.
- **The whole range already fits on one screen.** A saved list then repeats the page. A mark on the item itself is enough, with no counter and no flight.

## 8. Don't take

- Don't carry over what was being sold, its option names or how many options it had. Options come from the client's real product.
- Don't reuse confirmation wording, toast lines, empty-bag lines or button labels. Copy follows `COPY.md` and the client's voice.
- Don't copy a bag's shape, a badge's colour, a bar's corner style or a drawer's surface. They come from this site's tokens.
- Don't pick a typeface or figure style from memory of a price that looked good; choose by `TYPE.md`, with tabular figures.
- Don't show a discount, a threshold, a rating, a stock level or a member perk the client doesn't offer.
- Don't count a subtotal up or pre-fill a goal bar. The figure swaps (`MOTION.md` principle 15) and the fill starts from the real bag.
- Don't put lines in the bag, or a number on it, before the visitor has added anything.
- Don't copy a bar's shape, icon, thickness or wording, or add a reward scheme the client doesn't run. One real rule, in this site's tokens.
- Don't add a flash, burst or shower to mark an add. The flight and the landing are the reward; anything across the whole screen is a jolt.
- Don't lift the timings as a set. Take the shares of T, the rules and their reasons, and derive this site's numbers.
- Don't hide the cursor or replace it to label the add. The button's own label does that job on every device.
- Don't carry over a saved list's name, its counter's shape or its saved-state styling. The list is named in the client's own words and drawn from this site's tokens.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/09-product-showcase-and-commerce.md`, "Into the bag, and keep shopping" | Item behaviour, multi-item adds, adds from a panel, focus, drawer, the goal bar, the bag beside the shop and the save for later | Bag state changes at the press, the display on landing; focus stays on the add button; copies at least 0.15 s apart and all away within half a second; from a panel, confirm, close, then fly. A real threshold only: track 6–8px within the action's eye span, labelled with what is left, filling after the landing in 0.3–0.4 s, never on load. An opened bag pushes while the room left holds the stage's narrowest landscape drawing with product and buy bar uncropped, at the same scale, with the shop live; under that it covers. A save takes the same flight to a counter named in words, in fixed chrome where a bag would sit; the button sits 8px from the action and holds its saved state while the item is saved; nothing flies unless the list is kept between visits. With `studies/s04-detail-opens-from-item.md`, which owns how the item opens and goes back: a save made in an open detail starts with the detail staying open, and the counter stays above the detail layer. |
| Same file, "A list that never blinks" | Timing of the roll against the switch | Old line out from a tenth of T; new line in over twice the exit's time, still by two-thirds of T; hover-driven bars finish inside 0.4 s. |
| Same file, "The stage" and "The line-up" | The buy bar as one fixed place | One bar for the item in focus, filled from the first frame; a 44px action with 8px above and below; its outline never animates. |
| `motion/micro-interactions.md` §8 Into the bag | Path shape, time curve and when not to fly | Duration from distance (0.7 s plus a tenth per fifth of the diagonal); in-out progress; lift a sixth of the distance, limited by the room above the path; peak between a third and just under half of the way; no flight if the bag is off screen. A save uses the same path to a named counter, with a reaction of about 3px at the edge in about 0.3 s; taking an item out has no flight. |
| Same file, §9 Honest add states for bundles and multi-step adds | The gate | One missing option: the action stays pressable, the group shakes 6–8px for 0.4 s, focus moves to it, the instruction clears on the choice. Several missing: the label says how many; dim the fill, not the label. |
| Same file, §12 Data that changes without flicker | How a price or total changes, and progress toward a real goal | A masked old-to-new swap straight after the visitor's change, up for more and down for less, about 0.3 s beside the action; no figures in between; sum and set price in the same instant. A goal's figure swaps and its label rolls as the fill starts; a full-length fill moved inside a clipping track; the fill at 3:1 against track and ground. |
| Same file, §13 Labels that swap without changing width | Mask and direction | Travel equals the mask's height; bottom room for descenders checked in the real font; direction follows next or previous. |
| Same file, §2 The label rolls, the box stays | The confirmation hold, and a state that holds | Confirmation stays 1.5–1.8 s, then rolls back in the same mask. A saved state does not roll back: it stays while the item is saved, in a box sized for the longer label. |
| `TOUCH.md` §5 Sizes and §4 Viewport units and safe areas | The phone bar | Bottom bar edge to edge above the safe area; a full-width action of 48–52px; a goal track of 4px on the bar's top edge. |
| `sections/01-navigation-and-menus.md`, "The plain bar", "The icon tells the state" and "Open slowly, close all at once" | The nav beside an open bag | Compact by the room left, the least needed item to its icon at 44px first, over the push's own span; the bag control toggles the drawer and says its state; closing takes about two-thirds of opening; a pushed drawer is a region, a covering one is modal. |
| Same file, "Small dropdowns" | The saved list under its counter | Newest first; rows of picture and name with a remove control; a long list scrolls inside, and past about two panel heights of rows it ends with a link to a full page; a bottom sheet on a phone, at a drawer's 200–500ms. |
| `sections/05-hero-composition-and-scaling.md`, "The scaled stage" and "Clean mode switches" | A stage laid out for less than the window | Unit stays on the window; positions come from the room left; anything placed by measurement redraws each frame of the push; switch between push and cover on resize without animating. |
| `motion/transitions-between-states.md` §12 What happens to input during a transition | Drawer and fill as continuous values | One progress value for drawer and inset; a change mid-move, of drawer or fill, retargets from what is on screen. |
| `TOUCH.md` §2 Translate every hover | Hover-driven current item | First tap makes the item current and the bar rolls; the bar's action commits. |
| `studies/s01-variant-stage-retint.md`, "Buying feedback" | Everything after the base flight | s01 keeps flight length, lift and landing basics; this study adds the bar, roll shares of T, the total swap, the gate, multi-item adds, the save, the goal bar, the return and the bag beside the shop. |
