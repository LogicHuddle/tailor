# s10: Browse as a walk past real things

## 1. The idea

The range is shown the way the trade really displays it (hung on a rail, on the walls of a room, standing on a floor), and the display answers the visitor's hand with weight, so browsing feels like walking past real things and stopping at one.

## 2. How the parts fit

There are seven parts.

- **The display** is one physical structure the subject's trade already uses. It gives every item a place and a reason to be next to its neighbours.
- **The resting view** shows each item narrow: side-on, three-quarter, or small with distance. That is how a whole range fits one screen without a grid.
- **Travel with weight.** Input moves a target and the display follows it, glides on after release, and (where items hang) swings. The lag and the swing are the proof that something real moved.
- **Attention.** Pointing at an item makes it face the visitor, grow or lift, and its neighbours make room. Then it stays put until another is chosen.
- **One caption** in a fixed place names and prices whichever item has attention, and teaches the interaction when none has.
- **Look, then open.** Attention is the first step; opening the item is a second, separate act, and the item is carried from its place into the detail view and back.
- **The plain list.** The same range as flat cards, one control away, and what the page is when script is off.

What breaks when a part is missing: without a real display, the row is a generic slider with a costume. Without the narrow resting view, three items fill the screen and the visitor never sees the range. Without weight, the display is a strip of pictures sliding on rails. Without the hold on attention, the faced item flickers as the pointer crosses gaps and nobody can read the caption. With a label on every item, the display turns into a grid of cards hung at odd angles. With one click that looks and opens together, a curious pointer is punished with a page change. Without the list, anyone who came for one item, or who can't or won't walk, is locked out of the shop.

The move comes in three families. Most values below depend on which one a site is in.

- **Rail:** items hang from a line by one point and are seen narrow. Attention turns one to face. Seen from the side, the rail crosses the screen; seen along its length, one item is in front and the rest overlap behind it, smaller with distance.
- **Floor:** items stand on a shared floor line at their true relative sizes. Attention lifts and turns one a little.
- **Corridor:** items hang on the walls of a space and the camera walks. Attention is an approach: the camera steps up to one.

Rail packs the most items. Floor suits a few objects with strong silhouettes. Corridor is for things that only make sense in a setting, and costs the most to build and to run, so this study treats it most briefly.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The display is the trade's own, drawn as one continuous structure that every item is attached to | Recognition does the explaining: the visitor already knows how a rack, a wall or a shelf is browsed, so no instruction is needed. One structure also turns separate pictures into one object, so moving it moves everything and the range reads as a set. |
| Items rest in their narrowest honest view and are placed by their point of attachment (the hook, the nail, the base), never by the image box | A narrow view is density without shrinking: ten or more items in a row at full height. The attachment point is where gravity acts, so everything that happens later (swing, turn, growth, lift) pivots there and looks physical instead of scaled. |
| Input sets a target; the display follows it with a short lag and glides on after release | Instant tracking of a wheel is twitchy and has no mass. A follow smooths uneven input into one motion, and the glide after release is the cue that a heavy thing was pushed. Because every input only moves the target, wheel, drag, keys and buttons never fight. |
| Hanging things swing against the travel, by speed, and settle | The swing is a second, independent witness that the scroll was real: it arrives late, depends on how hard the visitor pushed, and dies away on its own clock. It also shows speed without any blur or streak. |
| Attention changes three things at once: the item turns to face, it grows or lifts, and its neighbours give way | Each change alone is weak. The turn says "this one", the size says "nearer", and the neighbours moving says "there is a real object here taking up room". Together they read as picking an item out of the row without removing it from its context. |
| The last item given attention keeps it until another takes it or the pointer leaves the whole display | A dense display is mostly overlaps and gaps. If attention drops in every gap, the row jitters and the caption blinks. Holding the last choice lets the visitor move the pointer to read, to reach a button, or to rest, with the item still facing them. |
| One caption and one action for the whole display, in a fixed place, bound to the current item | Labels on every item are noise and destroy the density the narrow view bought. A single line that re-reads as attention moves keeps the scene clean and gives the eye one known place for name and price. Idle, the same line says how to browse. |
| Looking closer and opening are two steps | Facing an item costs the visitor nothing and is undone by moving on, so people do it freely; opening changes the view and has to be backed out of. Kept apart, the visitor can graze the whole range without being thrown into a detail view by accident, and touch gets a natural pair of taps. |
| Opening carries the exact item from its place, the display softens behind it instead of vanishing, and closing returns it to the same place | The moving item is the thread between two views; without it the detail view is a different page about a similar thing. A softened display behind says "you are still in the shop", and the return to the same slot keeps the visitor's place in the walk. |
| Nothing moves until the visitor does | The display's motion is evidence of the visitor's own push. A rail that drifts or a room that sways by itself spends that evidence, and makes it impossible to tell response from decoration. Once the intro has landed, the resting scene is complete and still. |
| A plain list is always one control away, and returning from it lands in front of the item last looked at | A walk has a pace, and some visitors have none to spare: they know what they want, or they use a keyboard, a screen reader or an old phone. The list makes the scene a choice. Landing at the last item means using the list never costs the visitor their place. |
| Every item stands on, or hangs above, a shadow in the room's own tone | Without contact or cast shadow a cut-out floats and the whole physical claim collapses. A shadow that is a deep shade of the ground, not black, puts the item in this room's light. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved for a reason.

### Frame and placement

- **One design frame for the scene, fitted by one unit; chrome on a second unit with a floor and a ceiling.** The scene's overlaps (item over rail, item over floor) only hold if they scale together. Chrome that shrinks with the scene becomes unreadable, so it keeps text at 11px or more and targets at 44px or more. `s01-variant-stage-retint.md` has the frame rules in full; they apply unchanged. If the container has no size yet (a hidden tab, a collapsed panel), wait for a real measurement before placing anything.
- **Rail height: 28–38% of frame height.** High enough that items hang into the lower two-thirds and the headline has the space above; low enough that the rail is clearly in the picture and not a border.
- **Floor line: leave about a tenth of the frame's height beneath it.** That strip has to hold the shadows and a caption at chrome size; give it more when the caption runs to two lines. Items on a floor stand on the line; items on a rail stop short of it even when grown.
- **Rail shape.** A straight rail is honest and simple. A shallow curve (sag of 4–8% of the rail's width, lowest in the middle) adds depth for free; more than that and the hang points differ so much that item lengths can't be compared. Items stay plumb on a curved rail: gravity does not follow the tangent. Recompute the curve and every hang point on resize.
- **The rail is a round bar, not a line.** A light upper edge, a darker underside and a soft shadow just beneath it are enough to make it a tube. Draw it from the site's own tokens.
- **Pitch (hang point to hang point).** 35–40% of an item's faced width when items are truly edge-on; 55–80% when they rest three-quarter or in a photographed side view. Tighter than the low end and edges merge into one mass; looser than the high end and the row stops reading as a packed rail.
- **Rest angle for a true 3D turn: 70–80° from facing.** At a full right angle a flat image is invisible; a few degrees short leaves a sliver to recognise. Perspective belongs to each item, not to the rail, so an item at the screen's edge foreshortens exactly like one in the middle. Turn it in real depth: a width squash keeps its edges parallel and reads as a card shrinking.
- **Depth dimming.** Items at rest sit at 80–85% brightness; the faced one is at full brightness with a deeper, longer shadow, and is raised above its neighbours in the stacking order so it never passes behind one. The brightness step is small because its job is to rank, not to hide.
- **Which resting view.** With a photographed side view and a front view of each item, swap between them. With only a front image, use the true 3D turn of that image. If the side view says nothing about the item and no second view exists, use the floor family or a line-up.
- **True relative size.** Fix one scale for the whole range and size each item from its measured visible bounds, not its image box, so a small item is small. Bases sit on the floor line, or hang points on the rail. This is the shared floor of `s01-variant-stage-retint.md` turned upside down.
- **Small disorder.** Anything tied to an item (a tag, a label) sits at a slight tilt, cycling through a handful of different tilts of a few degrees. One shared angle looks machine-stamped; a short cycle looks hung by hand and costs nothing.
- **Rail seen along its length.** Perspective does the packing here: give each place in the queue its own size and spacing, shrinking together with depth, so the front item is whole and those behind are mostly covered by the one before. Shrink width and height by the same factor, or depth turns into distortion. Travel is stepped, not free: a step promotes every item by one place, and the item that was in front exits and is re-queued at the back while it is invisible. Allow 8–12 steps a second at most. Faster than that, items stop registering as separate things; with the limit, a strong wheel push becomes a rapid riffle in which every item still takes its turn at the front.
- **Corridor.** Size the space by result, not by a plan: at rest the nearest item on the favoured wall takes about a third of the screen and three or four more are legible beyond it. One large item gives the visitor something to look at now; the few behind it are what make the next step worth taking. The path has no dead end (a loop, or a walk that turns back), and facing walls are staggered so no piece hangs opposite its twin. Distant items fade into the ground colour before they become clutter.

### Travel

- **Follow.** Choose by how long the display takes to catch up with its target. A row the hand pushes directly should have caught up inside half a second, or it feels loosely attached (an easing constant of 0.15–0.2 s). A walking camera can take about a second (a constant near a third of a second), because a body starts and stops more slowly than a shelf. Past that, travel feels like ice.
- **Drag.** Commit to a drag after the 6–10px of `TOUCH.md` §2, on the dominant axis, with the pointer captured. A flat row tracks the finger exactly 1:1, since the item must stay under the finger; a long rail is crossed by throwing it, not by gearing the drag up. A camera walk has no item under the finger, so set its gain by result: one drag across the screen walks past about as many items as were visible when it began, which on a narrow phone means roughly twice the per-pixel gain. The click that ends a drag is swallowed: a drag never faces or opens an item.
- **Release.** Tune the decay by what a throw does: an ordinary flick should coast about a third of a screen. Less for a few heavy things on a floor, where each should be passed singly; up to half a screen for a long rail. A pointer that paused for about a tenth of a second before lifting has placed the row, not thrown it, so it carries no speed. End the glide when the remaining travel is less than a pixel, because movement below that is only shimmer.
- **Wheel.** Take the larger of the two axes and convert line-based deltas to pixels first, or a notched mouse crawls. On a stage that is the whole screen, vertical wheel may walk the display. On a page with anything below, vertical wheel belongs to the page and only sideways delta moves the display.
- **Keys and buttons** step by exactly one item and land on the item grid, wherever the display was resting. Free travel may rest anywhere; stepped travel never does.
- **Ends.** Loop when the range is short (up to about eight) so the display is always full, with a loop period at least one pitch wider than the screen so no item is on screen twice. Clamp when the range is longer than a screen or its order matters, and show a progress mark whose thumb length is the visible share of the range. Backward input at a clamped start does nothing; if the display was entered from an overview, it may return there, but a gesture that changes state never also moves the display.
- **One loop, capped steps.** All of it runs in the page's single loop with the frame-time cap of `motion/carousels-and-sliders.md` §1, and stops when everything is at rest.

### Swing (rail family, travelling rails only)

- **Target angle is proportional to speed, against the travel, clamped at 5–8°.** Set the gain so the clamp is reached at about one to one and a half screen widths a second. Ordinary scrolling then shows two to four degrees and only a real flick reaches the stop; a lower threshold makes every nudge theatrical.
- **Spring to that target, under-damped:** a period of 0.4–0.6 s and enough damping that two or three swings are visible and the item is at rest inside a second. Fewer and it looks like a stiff tilt; more and the rail is still moving when the visitor is trying to choose.
- **Longer items swing slower.** Scale each item's period with the square root of its length, as a pendulum does. Mixed lengths then drift out of step, which makes the row look like separate things on hooks instead of one sheet tilting.
- **Layer the transforms from the outside in:** where the item is, how it arrived, how it swings, how it answers attention. Each layer is then ignorant of the others, and the swing pivots at the hang point whatever the inner layers are doing.
- **A re-layout is not travel.** Resizing moves every item at once; zero the swing's velocity after any layout change so the jump isn't mistaken for a push.

### Attention

- **Facing by image swap** (two photographed views): the whole change in about a quarter of a second, a third at most. The two views trade places at the moment their widths match: the outgoing view narrows as the incoming one opens from that narrow width. It must be quick because the middle is not a real view of the item.
- **Facing by true turn** (one image in 3D): 0.6–0.8 s on a strong ease-out. It can afford the time because the visitor is watching one continuous object come round.
- **Growth: a quarter to a half larger, scaled from the hang point.** Under that it is lost among items of different lengths; over it the item covers its own caption. It grows downward, as something brought nearer on a hook would. Cap it per item so the lowest edge stops on the floor line: short items take the full growth and long ones take less.
- **Lift (floor family): 2–4% of frame height, with a small turn toward the side the pointer came from.** The turn shows a little flank. A flat cut-out can turn no more than the 8° at which, as `s01-variant-stage-retint.md` notes, it shows it has no sides; a real 3D object or turntable frames can go to about twice that. The shadow stays on the floor, spreading and fading as the item rises.
- **Up faster than down.** The rise settles in about a third of a second and the return takes about twice as long. The quick rise answers the pointer; the slow return keeps the row calm as attention moves on.
- **Parting.** Clear the faced item's grown width, less the empty margins of its silhouette (usually a tenth to a fifth of its box). Each side supplies half.
  - *On a fixed rail where the whole range is visible,* the whole of each side shifts outward, or the rail is re-divided so the faced slot gets its clearance. The others must keep at least two-thirds of their rest pitch, or they merge; if they can't, reduce the growth.
  - *On a travelling rail,* only near neighbours move: the first by its half of the clearance, each next one by about half the one before, so the push has died out by the third or fourth. Moving items the visitor can't see wastes motion and shifts the progress mark.
- **Parting time: from 0.3 s up to the facing time, never shorter than the facing.** The room should finish opening as the item finishes arriving. A swap on a dense rail takes the short end; a slow true turn parts in the same time it turns.
- **Hit areas are slots, not shapes.** Each item's target is a full-height column as wide as its slot: a real button labelled with the item's name and price. Thin overlapping silhouettes can't be hit reliably. The columns move with the slots, and the faced item's column is the wide one. After a part, a pointer that has not moved must still be over the faced item; otherwise the row oscillates.
- **The hold.** Attention is released by a leave event on one container covering the whole display, never by leaving an item. Where facing is slow, wait 40–80 ms before giving attention so a pointer merely crossing the rail turns nothing; where facing is quick, give it at once and let the sweep be the browse.
- **Keyboard is attention too.** Focus on an item's button faces it exactly as hover does. Arrow keys move attention one item and stop at the ends of a clamped rail; with nothing faced yet, an arrow enters the rail at the end it travels away from. Enter opens. In a canvas-drawn scene, the same buttons exist as a visually hidden list.
- **Approach (corridor family): just under a second.** Ease the camera's travel harder than its rotation, so it has nearly arrived before it finishes turning to face the wall; the piece then drifts to the centre of the view and the items either side stay partly in frame. Go round whichever way is nearer. The framed piece fills 55–65% of screen height: clearly the subject, with its label and the wall still in view. Any travel input while approached first steps back to the walk, then moves.
- **Locks.** No attention changes while dragging, while an open or close is running, or while an item is flying to the bag.

### Caption

- **One or two lines in a fixed place** near the display's lower edge. Idle: a line in the client's voice and a line that teaches, with its verbs matched to the live input (pointing and clicking with a mouse, a first and second tap on touch). With attention: name and price, then one deciding fact.
- **Swap inside a quarter of a second,** out a little faster than in, with the text changed while hidden. The eye takes about that long to travel from the item to the caption, so the new name is there when it lands. Fire the change from a timer, not from the end of the fade: an interrupted fade never reports its end.
- **The action follows the caption.** A buy or open control beside it always acts on the current item. In the floor family the client's lead item already holds attention at load, so the control always has a subject.

### Opening and coming back

- **The item leaves from its exact on-screen rectangle** in whichever view it was showing, and lands in the detail view's image box. 0.4–0.8 s by distance: a short hop to a nearby box at the low end, a crossing of the screen at the high end. Much quicker and the item teleports; slower and the visitor is waiting for something they asked for. Move and scale only: a fade would make it two things.
- **The display softens:** fade and a light blur or wash, not a dark sheet over it. Hide the item in its slot while its copy is away so there are never two. On a rail seen along its length, the opened item need not move at all: it stays where it is and the rest draw together behind it into a soft, dimmed stack (`sections/10-gallery-and-portfolio.md`, "The clicked one stays still").
- **Close is the same path back, a fifth to a quarter quicker,** because the visitor already knows where the item is going and only needs to see it arrive. It lands on the item's own slot, or its nearest copy on a looping display.
- **One guard for every delayed step.** Each open, close, caption swap and image load takes the next sequence number, and any step that finishes later acts only if its number is still the newest. An instant hide or show is applied with animation suspended for that change, so the item never replays its previous state on the way.
- **Focus** moves into the detail view when it has finished opening, returns to the item's button on close, and Esc closes.
- **Into the bag** follows `s01-variant-stage-retint.md` ("Buying feedback"). Two additions: the bag does not open by itself, so the walk is not interrupted; and the item then either reappears on its place with a small settle, or, for one-off pieces, its neighbours close the gap.

### Intro

- **The display is there at first paint; the items then arrive onto it,** inside the 1.0–1.5 s intro budget of `s01-variant-stage-retint.md`. On a rail they drop a short way (2–5% of frame height) and fade in from the leading edge. Give the stagger a budget of half a second to a second and divide it by the count, never going under about 30 ms, below which neighbours read as simultaneous. Each drop lasts about two-thirds of a second, so several items are falling at any moment and the arrival reads as a wave. As each lands it is nudged into a short swing, neighbours in opposite directions, and then the row goes still.
- **On a floor,** the items rise together by a few per cent of frame height. Things that stand don't arrive one by one.
- **In a corridor,** the intro is the camera's first step: it begins slightly short of its resting place and walks into it.
- **Gate and failsafe** as in `s01-variant-stage-retint.md` (fonts and the first screenful of images, starting at 3 s), with the hidden start state hung on a marker the script sets.

### Stillness and the room

- **No drift, no idle swing, no autoplay.** After the intro settles, the scene moves only in answer to input.
- **Pointer depth, fine pointers only, is the one exception,** because the pointer causes it. The room shifts against the pointer by under 1% of frame width at the screen edge, far surfaces most and the floor and items least, eased with the quarter-second constant `s01-variant-stage-retint.md` uses for pointer response. Keep an overscan margin larger than the greatest shift so no edge of the room is exposed.
- **Shadows.** A standing item takes the contact ellipse of `s01-variant-stage-retint.md`: 85–100% of the footprint wide, 7–10% of that tall. A hanging item's shadow lies on the floor some way below it, so it is wider than the edge-on view, far fainter (0.1–0.15 at the centre) and soft to nothing at the rim. Tint every shadow from the ground.

### The plain list

- **A two-state control** (scene / list), visible whenever the scene is, plus a text link in the copy that opens the list.
- **The list is real markup:** every item once, as a card with image, name, price and a link. It is what the page shows before script runs and if script fails; the scene is built on top of it.
- **Opening from the list** uses the same carried-image move from the card. **Returning to the scene** places the visitor in front of the item they last opened.

## 5. Phone

Decide three things.

1. **Fixed stage or strip in a flowing page.** A scene that is only a display, a caption and one action can stay a single fixed screen. A scene that shares its frame with copy or other objects becomes a normal scrolling page with the display as a strip about three-fifths of the visible height: enough of the page shows above and below that the strip reads as one section, and the caption stays on screen with it. Where the scene is a picture of a room, the strip shows that room once, scrolled sideways and starting on the display, and its upper and lower edges dissolve so no hard line separates it from the page.
2. **What shrinks and what doesn't.** Item scale drops to about two-thirds of desktop and pitch tightens with it, leaving four or five items in view: enough to read as a range. Pitch never goes under 44px, because the slot is the tap target; if an edge-on rail would, rest the items at a more open angle or show fewer. Sag flattens toward the low end. Chrome does not shrink, and step arrows move to the bottom edge within thumb reach.
3. **How attention works without hover.** First tap faces the item, parts the neighbours and fills the caption; a second tap on the same item opens it; a tap on another moves attention. The idle caption says so. In the floor family, the item nearest the centre can hold attention as the row moves, so the caption is always live.

Input: sideways drag moves the display and vertical movement always belongs to the page (`TOUCH.md` §2). Swing still follows speed. Pointer depth is off. A corridor held upright needs a wider view so more than one item is in sight, and an approach that stops further back so the piece fits the width with its label. Detail views become a full-screen sheet with the image in the upper half. If an action's target (the bag) is off screen in a strip, scroll it into view before the item flies to it.

## 6. Reduced motion

It becomes a still display that answers in cuts.

- No intro: the items are on the rail, floor or wall at first paint.
- No swing, no glide after release, no pointer depth. Travel applies at once: a drag still follows the finger, and wheel and keys step with no follow.
- Attention is a cut: the item is facing and grown, the neighbours are in their parted places and the caption has changed, all in the same frame. Nothing is shown half-turned.
- In a corridor, each step and each approach is a cut to a finished, square-on framing, and the list control takes the more prominent place, because a string of cuts through a 3D space is harder to follow than a page of cards.
- Opening and closing swap the views at once. Adding to the bag updates the count and confirms in words.

The test: every frame the visitor can reach is a composed still, and every item can be reached, named and opened without anything travelling.

## 7. Use it when / not when

**Use it when**

- **A range** of the same kind of thing that its trade hangs, shelves or stands: 6–15 on a rail, 3–8 on a floor or a rail seen along its length, about a dozen at most round a corridor.
- **A person's body of work** made of physical pieces: the display treats the work as things that exist, which is the point of showing it.
- **A place** whose rooms or walls are the subject, where walking is how it is really seen.
- **Browsing is part of the pleasure** and the range is small enough to see whole.

**Not when**

- **A service,** or any subject with no physical display to borrow. The structure would be invented, and it shows.
- **One product in variants:** that is a stage (`s01-variant-stage-retint.md`), not a walk.
- **Large catalogues, or visitors who arrive for one item.** Lead with search and the list; the scene may be a side door at most.
- **Visitors need to compare** on price or spec. One faced item at a time is the opposite of side by side.
- **Images are inconsistent:** different scales, lights or angles, rough cut-outs, or no way to find each item's hang point or base. The display magnifies every mismatch because the items share one room.
- **Order matters** (by price, by size) and the display loops: clamp it, or use the list.
- **Low-powered devices are the main audience** and the family is corridor. Use a rail or the list.
- **The display sits mid-page and would need the wheel.** Give it sideways input, drag and buttons only.

## 8. Don't take

- Don't carry over the subject or fittings of any existing site. The rail, wall or floor is the one this client's trade uses, drawn for this site.
- Don't reuse a room seen elsewhere: its surfaces, light or furnishings. The room comes from the client's own place or from the site's tokens.
- Don't reuse a palette or a material finish; colour comes from `COLOR.md`.
- Don't reuse a typeface, a pairing or a type treatment; type comes from `TYPE.md`.
- Don't borrow interface dressing. The shape and style of labels, prompts, badges, panels and decorative strips belong to the subject's world or are left out.
- Don't reuse names, headlines, captions, hints or button wording. Copy comes from the client's facts.
- Don't show invented prices, counts, stock or credits.
- Don't lift positions, pitches and timings as a set from any finished display. Take the proportions and reasons above and derive this site's numbers.
- Don't generate the items. The display is built from the client's real images, and where a view is missing the report says so (`sections/09-product-showcase-and-commerce.md`, "When there are no cut-outs").

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `motion/carousels-and-sliders.md` §11 A rail with weight | Swing tuning | Clamp at 5–8°, reached at one to one and a half screen widths a second; period 0.4–0.6 s scaled by the square root of item length; at rest inside a second; velocity zeroed after any re-layout. |
| Same file, §11 | Facing and parting | Image swap in about a quarter of a second (a third at most) or true turn in 0.6–0.8 s; grow a quarter to a half from the hang point, capped at the floor line; clear the grown width less its empty margins, half from each side; parting never shorter than facing. |
| Same file, §12 The depth queue | Rail seen along its length | Stepped travel limited to 8–12 steps a second, so items still register one by one; the opened item stays still while the rest draw into a soft stack behind it. |
| Same file, §19 Walk past them | Corridor camera | Camera catches up in about a second; approach just under a second with travel eased harder than turn; piece fills 55–65% of screen height; travel input first steps back. |
| Same file, §1 One position, every input | Follow by family | A hand-pushed row catches up inside half a second, a walking camera in about a second; keys land on the item grid. |
| Same file, §2 Glued while held, thrown when let go | Free glide on a display | An ordinary flick coasts about a third of a screen (less for a few heavy items, up to half for a long rail); a tenth of a second's pause cancels the throw; the click ending a drag is swallowed. |
| Same file, §15 Endless without seams | When to loop | Loop up to about eight items with a period one pitch wider than the screen; otherwise clamp with a progress mark sized to the visible share. |
| Same file, §22 Say what a drag does | The caption as teacher | One fixed caption: idle it teaches in the live input's verbs, with attention it names and prices; swap inside a quarter of a second, on a timer, latest only. |
| `sections/09-product-showcase-and-commerce.md`, "The rail" | Proportions | Rail at 28–38% of frame height, a tenth of the frame under the floor line, pitch 35–40% of faced width edge-on or 55–80% three-quarter, rest angle 70–80°. |
| Same file, "The rail" | Hover stability | Slot-wide button columns that move with the slots; attention released only on leaving the whole display; focus equals hover; faced item raised above its neighbours. |
| Same file, "The line-up" | Floor family attention | Lift 2–4% of frame height; turn up to 8° for a flat cut-out, about twice that for a real 3D object; up in about a third of a second, down in twice that. |
| Same file, "One shared floor" | Hang line as well as floor | One scale for the range from measured visible bounds; hang points on the rail or bases on the floor line. |
| `sections/10-gallery-and-portfolio.md`, "Peek, then commit" and "Open the piece from where it is" | Two steps and the carried item | First act faces, second opens; item flies from its exact rectangle in 0.4–0.8 s by distance and returns a fifth to a quarter quicker; one sequence number guards every delayed step. |
| `motion/product-in-motion.md` §9 Physics that match the thing | Arrival on the display | Drop 2–5% of frame height; stagger = half a second to a second divided by the count, never under 30 ms; each landing nudged into a short swing, neighbours opposite. |
| `motion/pointer-reactive.md`, "Depth that parts as you move" | Room depth | Under 1% of frame width at the edge, far surfaces most, quarter-second easing; overscan larger than the greatest shift. |
| `TOUCH.md` §2 | Strip in a flowing page | Display strip about three-fifths of visible height; item scale about two-thirds of desktop; pitch never under 44px; first tap faces, second opens. |
| `LESSONS.md` #13 | The list as the base | The plain list is the markup; the scene is the enhancement, and its toggle is always visible. |
