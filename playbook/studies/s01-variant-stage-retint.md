# s01: Variant stage with whole-page re-tint

## 1. The idea

Choosing a variant changes the room, not a swatch, so the visitor feels each variant as its own finished thing they could own, and can buy it without leaving the picture.

## 2. How the parts fit

There are six parts, and each does one job for that idea.

- **A fixed frame** holds one composition at every screen size, so overlaps (product over name, product on its shadow) are exact and stay exact.
- **The product** is the largest thing in the frame and the only thing that is replaced.
- **The name** sits behind it at poster size and gives the product something to stand in front of.
- **The room** (ground, light, shadows, ink, accents) takes its colour from the current variant.
- **The switch** is one authored change with a fixed order, the same every time.
- **The buying controls** (selector, price, buy) sit in the same frame and keep their places while everything else changes.

What breaks when a part is missing: without the fixed frame the overlaps drift and the page looks assembled. Without the room, the selector is a swatch picker again and the variants feel like one product in several paints. Without a strict order in the switch, product, colour and text all move at once and the change reads as a glitch. Without still controls, the visitor loses the buy button at the exact moment they have decided. Without the name behind the product, the product floats on a flat colour with no scale and no depth.

The move comes in two families, and most choices below depend on which one a site is in:

- **Replace:** only the current product is on stage. The old one leaves, the new one arrives.
- **Travel:** the neighbours are visible, smaller, at the edges. The row moves one place and the next product grows into the centre.

Replace puts all the attention on one object and copes with many variants. Travel shows the range and the direction of travel, and suits a handful.

The product's picture also comes one of two ways. This is a separate choice from the family:

- **Photographed per variant:** each variant has its own cut-out, and everything here applies as written.
- **One shot, tinted:** a single photograph carries the light and shade, and code supplies each variant's colour. It is for a client who has full photographs of only one variant. The stage is then showing colour previews, so it needs two more parts: a tint that keeps the photograph's folds and shine, and a line of words that says which colour was photographed. Without the first, the product is a flat sticker. Without the second, the page passes off a guess as a photograph.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The product takes half or more of one frame dimension, and nothing else comes close | Size is the hierarchy. With one dominant object the eye has a resting place, so the change of everything around it can be large without being confusing. |
| The name stands behind the product and the product covers part of it | Overlap is the cheapest depth cue there is. Covered type says "this object is in front of a wall", which makes a flat cut-out feel present. It also ties name and product into one shape that survives every variant. |
| The variant owns the room's colour; the page does not own one colour. Where the row can be held (travel), that colour is read from the row's position at every instant | Colour is read before words and from the edge of vision. A room in the variant's colour says "new item" instantly and lets the visitor preview living with it. A chip a few millimetres wide can't do that. Read from position, the room says at any moment which product is nearer the centre. |
| A few things never re-tint: the name's colour, controls with their own fill, the chrome's positions; shadows and small accents re-tint with the room | A change is only readable against something that didn't change. The elements that keep one colour are the reference that makes each new room look chosen rather than random, and they keep contrast work bounded. A neutral grey shadow on a coloured ground looks pasted on, because real shadows carry the colour of the surface. Tinted shadows are the detail that turns "background colour" into "light in a room". |
| The control answers in the first frame and the stage takes its time; one gesture is one variant, and a request made mid-switch waits its turn; autoplay runs only from rest, and a browsing step restarts its rest while a choice ends it | Input needs acknowledgement within a blink or it feels dropped. The selection marker starts moving at once, which buys the stage a full second of drama without the page feeling slow. The switch is authored, so it can't be skipped through without showing rooms nobody chose. Queueing one request keeps the page responsive; chaining more turns browsing into a slot machine. A timer that fires mid-move changes the page while the visitor is mid-gesture. One who steps is still looking; one who picks or buys has decided, and a page that moves on overrules them. |
| One strict order per switch, with a hidden moment where text and details change, and never two half-visible products in the centre | The eye follows one moving thing. Changing words while they are covered, clipped or faded means the visitor only ever sees a finished state leaving and a finished state arriving. Two different objects blended make a third object that isn't for sale. Either one leaves before the next arrives, or both are whole and in different places (travel). |
| The whole switch has one speed shape: reluctant to leave, quick through the middle, unhurried at the end | The reluctance reads as weight being overcome, the quick middle spends the least time on the least interesting part, and the unhurried end gives the eye time to land on the new product while it is nearly still. |
| Buying lives in the frame and stays put through every switch | The decision happens while looking at the product. A buy action that is always in the same place, with the current price, removes the step between wanting and acting. |
| The intro uses the same verb as the switch | The first arrival teaches how the page moves. If the product drops in on load and slides in on switch, that is two languages; one verb makes the first switch feel familiar. |
| One shot stands for every colour only where colour is the sole difference, and the page says in words which colour was photographed | A tint can change a colour. It cannot change a weave, a print, a trim or a second material, so where those differ the picture shows an item that doesn't exist. Where only colour differs, the picture is true in everything but exact shade. Saying so protects trust at the one moment it can be lost: when the parcel is opened. |
| With one shot tinted, the switch follows what the colourways are: a colour of one item changes in place, a separately named item is replaced | Motion makes a claim about identity. One picture taking a new colour says "the same thing, dyed differently", which is what a tint is. Out-then-in says a different object arrived, which is right only when the client sells it as one. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Frame and units

- **One landscape design frame, about 16:9 to 16:10, fitted (not covered) into the viewport by one unit.** Fitting keeps every overlap; flooding the area outside the frame with the room's colour hides the letterbox. Pick the squarer end when the selector sits under the product and needs height, the wider end when the product is long and low. If the ground line would run into a bottom panel, raise the frame by the shortfall plus a gap of 6–12px: less on a short screen, more where a broad contact shadow needs room to fade.
- **Chrome on its own unit.** Nav, arrows and the buy action are pinned to the real screen edges with a unit that has a floor and a ceiling. The floor is whatever keeps text at 11px and targets at 44px; the ceiling is about a quarter above design size, so chrome doesn't balloon on a large monitor. The scene may scale freely; a control that shrinks with it becomes a missed tap.
- **Product size.** A compact or upright product: 25–32% of frame width. A long, low product: 50–55%. In both cases it ends up at 50–65% of the frame's limiting dimension. Below that it stops being the subject; above it there is no room for the name to show round it.
- **Ground line** at 60–80% of frame height. Towards 60% when a selector or panel sits under the product; towards 80% when the product stands on the bottom band and only a thin control row follows.
- **Name.** 90–97% of frame width when it is the backdrop, with cap height at a fifth to a third of frame height. The product should cover a quarter to a third of it: less and they read as separate, more and the name can't be read. If the name is two words, the product can stand in a gap of about one em between them.
- **Which name changes.** If each variant is sold under its own name, the big name changes with it and is fitted as below. If the variants are colours of one item, the big name is the item's and never changes. It joins the un-tinted anchors, and the colour's name changes in a small label by the selector or in a line of copy. Product shape, name and layout are then constant and colour is the only thing that varies, which is the plainest form of the comparison the stage exists to make.
- **Name fitting.** Draw the composition for one reference name. Any name that would set wider than it is scaled down to that width; shorter names keep full size. Measure with the real font in place, and again whenever the frame changes size, because a fallback font has different widths. For a long name, tighten tracking a little (up to about 0.04em) before shrinking, since tracking costs less size. Place the name from its cap height, not its font box, so the tops of the capitals share one line. A long or short name then never moves the product or the horizon. If a name would shrink to under about 0.6 of full size, wrap or shorten it. Choose the reference from the wider names in the set, so most names sit at full size and only a few shrink: a name at full size next to one at two-thirds reads as two ranks of product. Scale the whole name by one factor, never word by word; a gap set in ems then shrinks with the letters and the product keeps its place in it.
- **Shared floor box.** The goal is one floor line and one apparent size for every variant. Measure each image's visible bounds once, ignoring transparent margin, and fit every variant into a single box big enough for the largest, with each product's base on the box's bottom edge. The product then never jumps between variants, and the name and shadow never have to move. When the client supplies several variants on one shared image, show each by cropping in place; never slice it into new files. One request then loads every variant, so no switch waits on the network, and the client's file stays as supplied.
- **Contact shadow.** A soft ellipse on the ground line, 85–100% of the product's footprint width and 7–10% of that in height, lightly blurred. Fill it from the room's shadow role (a deep shade of the variant's hue, never black) at 0.2–0.35 opacity in the centre, fading to nothing at the rim. It is the only evidence that the object touches a floor: the width states the footprint, the thinness states an eye-level view, and the tint puts it in this room's light. An object that stands on separate points gets a darker pool under each, inside the broad one: a fifth to two-fifths of the footprint wide (wider for a broad contact) and two to three times the broad pool's strength, which shows where the weight rests.
- **Neighbours (travel family only).** 60–75% of the centre's size, raised slightly, and either softly blurred (capped as in `s08-range-ring-arc.md`) or cropped by the screen edge. They must be clearly "not current"; the larger the size difference, the less blur is needed. Scale them from a point above the floor, not from their base. Size and height are then one change: the smaller a product is drawn, the higher its base sits, and height needs no animation of its own to drift out of step. Set the blur as a share of the drawn product, 0.4–0.8% of the centre product's width (more when neighbours are near the centre's size), so it looks alike on every screen. Stacking follows closeness to the centre, recomputed with the position (`s08-range-ring-arc.md`).
- **Drawing the row.** A row that scales and blurs every frame goes on one surface at no more than twice the screen's pixel density, with the first variant as a plain image and the buy action in the markup for when script or the surface is missing; while nothing can be drawn, autoplay stays off.
- **Switch to the phone design by shape, not width alone:** below roughly 800px wide (a tablet held upright) or whenever the window is close to square or taller, since a landscape frame fitted into it leaves the product tiny. A narrow tablet and a split desktop window need the portrait design; a short landscape phone can keep the landscape frame.

### Colour roles and re-tint

- **How many roles.** From one base colour per variant up to a dozen or so roles. What decides it is how much chrome sits directly on the ground. A room with only a name and two arrows can derive everything from one colour. A room with panels, labels and buttons needs the working set written out (ground, ink, muted ink, accent, shadow, outline) plus whatever its light needs.
- **One base, derived room.** From one colour, shade toward black by up to about a third at the top and lift toward white by about four-fifths at the floor, with the pure colour behind the name. Dark above gives the name contrast; pale below gives the product a floor that shows its contact shadow. Anchor the stops to layout landmarks (top of the name, the ground line) rather than to percentages of the screen, so the saturated part stays behind the name on every screen. Pin the ramp where the eye checks it (saturated where the name begins, pale where the product stands) and at the page's edges, and let each stretch between pins scale by itself. Use ten or so stops, or the fall from saturated to pale shows as bands. During a change, mix the two base colours first and derive the ramp from the result: one mix a frame is cheaper than one per stop, and every stop stays a shade of one colour.
- **Light and dark variants.** A pale product needs a mid-tone ground or it disappears; a dark product needs a pale ground. Expect a minority of variants to flip the ink from dark to light. Plan for that flip from the start: controls with their own fill let it happen without redrawing every control. Light text on a pale ground is the weak spot; choose the ink per variant and prove each pair, and never prop up a failing pair with a text shadow.
- **How far the re-tint reaches.** Whole page when one product is on stage. When neighbours are fully visible in their own colours, a whole-page flood fights them; either blur and shrink them so the room clearly belongs to the centre, or confine the colour to a panel behind the centre product on a neutral stage. A brand with one fixed colour is always the panel case.
- **Duration: 0.7–1.2 s, in-out.** Short end when the colour changes on a surface that is hidden or small at the time; long end when the whole ground glides in view. It should finish no later than the product settles, so the last thing to stop moving is the thing for sale. Mix in a perceptual space, or the midpoint between two opposite hues passes through grey mud for a third of a second. If two neighbouring variants are near-complementary, check the midpoint frame by eye. In the travel family the room has no duration of its own: it is mixed from the row's position each frame, so it lasts as long as the glide.

### One shot, tinted

The recipe (mask, multiply, a gamma curve for pale folds) is in `sections/09-product-showcase-and-commerce.md`, "One photo, every colourway". Only what a variant stage adds is given here.

- **When it is allowed.** Only where the variants differ in colour and nothing else: same material, same pattern, same trim. And only for colours whose values come from the client (a swatch code, a measured sample). A colour picked by eye is an invented fact.
- **The plate.** One clean, evenly lit cut-out that is pale or one flat colour, never dark: a dark plate has no shade left to give. A pale plate is the simple case, since the photograph supplies only shade and the tint all the colour. A flat-colour plate is rebuilt as colour times shading; take it when the shot holds things that must keep their own colour, because a colour found nowhere else in the frame separates the object without a hand-cut mask. The plate may be a colour on sale or a sample that is not.
- **Shine.** Multiply can't make anything lighter than the tint, so gloss goes dull. On a glossy surface add a highlight from the top tenth or so of the shading, starting at about a third of full strength. A matt surface gets none; a highlight there reads as plastic.
- **Dark colourways.** Shade times a dark colour collapses towards one black shape. Let the deepest fold keep about half of the colour's value, so form survives. Check the darkest colourway first, on a phone at arm's length. If its folds can't be seen, don't lighten the colour to rescue it, since that changes what is being sold: that colourway needs its own photograph.
- **Parts that aren't dyed.** Fastenings, labels, stitching in a second colour and anything else in the frame keep their photographed colour, by a second mask or by keying only the dyed surface. A tint over everything turns metal into painted metal.
- **Edges of a keyed plate.** Key by the method in `s14-type-in-the-picture.md`, then cap any plate colour that survives the key, wherever the edge is soft or thin.
- **One value per variant.** Tint, swatch, bag thumbnail and reflections read it directly (`s09-turn-in-hand.md`, "Colour on a turning object"). The room is derived from the same value through the role function above, never typed in separately.
- **Product against its own room.** Product and room start from one hue, so only lightness separates them. Shift the band of ground behind the product about a quarter of the lightness scale from the product's body tone: lighter under a dark product, mid-tone under a pale one. Closer than that, the silhouette is held by its shadow alone. For a tinted shot this wins over "the pure colour behind the name" in the derived room; the pure colour stays only in the part of the name's band the product doesn't cover, so the top still darkens and the floor still lifts as "One base, derived room" says, and the swatch and the tinted product carry the colour itself.
- **Loading and failure.** Show the colour layer only once the plate has decoded, and serve the plate so it may be used as a mask (same origin, or with cross-origin permission; test on the real host). Either failure puts a coloured rectangle where the product should be. With scripts off or a failed tint, the page shows the plate's plain photograph, untinted, with the label and the colours listed as text.
- **Say it is a preview.** When the plate is a colour on sale, the label names that colour as photographed and says the others are previews made from that photograph. When the plate is a sample that is not on sale, it says every colour is a preview. It sits beside the selector, where the choice is made, at body size and full ink contrast, in a slot that keeps its place in every variant. Never behind a hover or an info icon: a phone has no hover, and a disclosure nobody opens discloses nothing. The image's text alternative says the same. Wording follows `COPY.md`.
- **A real photograph always wins.** Any variant that has its own photograph shows it, fitted to the shared floor box, and its label says photographed.
- **Check against samples.** Before launch, compare each tinted variant with the client's sample in daylight and correct that variant's colour value, never the shared curve. A colour that can't be brought close comes off the stage or gets photographed.

### The switch

Think of one budget, **T = 0.9–1.6 s**, and spend it in shares.

- **What moves T.** Shorter for many variants, light or playful products, and wheel stepping (sustained scrolling can only advance one variant per T, so ten variants at a second each is ten seconds end to end, about as long as anyone will keep scrolling). Longer for few variants, heavy or expensive products, and the travel family, where a long glide reads as mass.
- **Frame 0: acknowledge.** The selection marker (underline, pill, counter) starts in the same frame as the input and takes about half of T on an in-out curve. Faster looks detached from the stage; slower and it is still moving when the product lands. It arrives while the stage is still mid-change, which tells the visitor the choice is made.
- **First 20–30% of T: the old state leaves.** Accelerating, never bouncy. In replace, the product travels about a third of its own width with a tilt of 5–8°, fading as it goes: enough to show direction, not so far that it crosses a panel. In travel, this share is the slow start of the glide, or a 0.2–0.3 s fade of the info panel so its text can change unseen.
- **The middle: the hidden moment.** Name, price and labels swap here. Old letters go under their mask in 0.25–0.35 s with a tight stagger (15–20 ms); the shadow dips to about a third of its strength while the floor is empty, so the floor itself says "nothing here yet".
- **Last 55–70% of T: arrival.** Strong ease-out from the opposite side. New letters rise in 0.5–0.85 s with about twice the outgoing stagger (30–45 ms), because arrival is what should be watched. Keep the whole letter cascade under a quarter of a second of stagger, however long the name.
- **Overlap.** The arrival may begin as the exit ends, or up to halfway through a wipe, but two whole products never share the centre. Colour overlaps everything: it starts at frame 0 and runs under both halves, which is what stitches exit and arrival into one event.
- **The single-curve version (travel, or a wipe).** One progress value, one curve: the first half of the time covers less than a fifth of the distance, the middle fifth of the time does most of it, and the last third only settles. Position, size, lift, blur and room colour all read from that value, so nothing can run ahead of anything else: stop the glide anywhere and the sizes, the blur and the room's colour all agree about how far along it is. The value counts places: it names one product exactly when the row is still, and its fraction is how far the row is between two. Set it to the whole number at the end of a glide (`s08-range-ring-arc.md`, "Stop the loop"); a queued step and the autoplay timer wait for that moment.
- **Layer speeds in a wipe.** The product moves least and the foreground most, with the name and mid props between. Small travel keeps the product legible as it arrives; large travel on the foreground is how near things behave when a view shifts, so it sells depth for almost no attention.
- **A sequence number per switch.** Each switch takes the next number, and every delayed step (an image finishing its decode, the new letters rising, a queued timer) checks that its number is still the latest before it acts. Without it, a slow image from an abandoned switch lands on top of a newer variant.
- **Direction.** Next exits one way and enters from the other; previous mirrors it. A click on a specific variant takes its direction from where that variant sits in the selector. Wrap-around keeps the forward direction, or the last-to-first step looks like a rewind.
- **In place, for a tinted shot whose colourways are colours of one item.** Nothing leaves. The tint takes the 0.25–0.5 s of `s09-turn-in-hand.md`, starting at 0.4, mixed in a perceptual space like the room. There is no exit to hide behind, so the colour word and price change under their own small masks from frame 0. T drops to 0.6–0.9 s because no time is spent leaving. The room runs for the same time as the tint, below its usual range, because here the product stops early and the room must not outlast it.
- **A settle to mark the change.** A fade alone can be missed while the room is also changing. An object that hangs or stands lightly may swing once and come to rest within 0.5–0.7 s, pivoting where it hangs or stands: about 2–5°, more for a lighter object, less for a heavier one, and none for one that would not move if nudged. With a settle the room may take 0.7 s, since the product is then still the last thing moving.
- **Replaced, for a tinted shot whose colourways are separately named items.** The out-then-in order above stands as written, with the new colour set while the product is off stage.

### Input

- **Arrows and keys** step one. Left and right keys mirror the arrow buttons everywhere. A click on any thumbnail or name jumps straight there in one switch, not a run through the variants between.
- **Wheel, only on a non-scrolling desktop stage.** A trackpad's inertia sends events every frame or two with slowly falling size, so a new gesture is one of three things: a silence of about a fifth of a second (many frames, but shorter than the pause between two deliberate pushes), a direction flip, or a delta about half as much again as the recent average (a fresh push on top of the tail). Lower that ratio if gentle second pushes are missed; raise it if a mouse with uneven notches double-steps. Ignore deltas of a pixel or two. Sustained scrolling steps once per T, never faster.
- **Mid-switch requests.** Neither dropped nor stacked: remember only the most recent one and run it as the current switch finishes. Ignoring input is only tolerable when T is under a second, and even then a dropped click feels like a broken button. A press on the stage itself stops the glide where it is and clears the queued step and the autoplay timer; released without a drag, it sends the row on to where it was going.
- **Ends.** Loop when there are few variants (up to about six) stepped by arrows, where coming back to the first is natural. Clamp when the wheel steps through a longer list: a hard stop is how the visitor learns they have seen everything, and a wheel that loops never ends.
- **Touch, replace family:** a swipe of about 50px (a thumb's width: less fires on a sloppy tap, more feels deaf) that is more horizontal than vertical steps once. No follow-the-finger; the switch is authored and can't be scrubbed.
- **Touch and drag, travel family:** the row follows the finger 1:1 once it has moved a few pixels, mostly sideways (start at 6px: above the jitter of a pressed finger, below anything felt as lag). On release, a speed above roughly half a pixel per millisecond commits to the next variant; otherwise go to the nearest. Cap a flick at one variant. Don't restart the settle from rest: enter the curve part-way, at the progress that matches where the row already is, so the row keeps its speed through the hand-over. A cancelled or lost pointer counts as a release, or the row stays stuck to a finger that has gone. While held, the row may pass several products; only the flick is capped.

### Selector

- Up to five variants: their names as text, one shared marker gliding between them. The names double as the range at a glance.
- Five to seven with strong silhouettes: the neighbours themselves are the selector (travel), plus arrows and a counter.
- A long list: a windowed row of thumbnails, an odd number visible so one sits in the centre, edges faded so the row implies more. The selected one lifts out of the row into a moving container; position alone is too quiet a signal among near-identical thumbnails.
- Tints of one shot: colour dots are fair here, because the product itself is the large preview. Each dot is filled from its variant's value, on a 44px target with 8px between targets (`TOUCH.md`), marked as in `sections/04-hero-interactive-and-try-it.md`, "Variant picker that re-tints the subject". The colour's name stands as text beside the row: a dot is not a name, and some visitors can't tell two of the hues apart. Up to about seven dots in one row; past that, the windowed row.

### Intro

- **Total 1.0–1.5 s.** Under a second it reads as a fade; past 1.5 s it delays the first decision.
- **Order:** the room's colour is there at first paint, set with transitions off, so the wait for images looks like a curtain and not a blank page; the name and product arrive within the first 0.4 s; panels and facts follow at 0.6–1.0 s; the selector and buy action land last, 50–90 ms apart, so the entrance ends on what to do next. Elements of the same rank enter in reading order by screen position, so the stagger sweeps like a glance instead of flickering.
- **Same verb as the switch.** If switches slide in from the side with layer speeds, the intro is that same arrival, once. If the product has weight, let it drop a short distance (10–15% of its height) and settle with one small overshoot of about 1%; the shadow grows from half size underneath it over the same span.
- **Gate:** start when the fonts and the first variant's image are decoded, with a failsafe after a few seconds (start at 3): longer than a normal load, short enough that a stalled font host never holds an empty stage. Allow up to 5 s when one large image holds every variant.
- **Hide for the intro only when script is running.** The hidden start state hangs on a marker that the script itself sets. With no script, or a script that fails, the page shows the finished composition. Put entrance offsets on a separate property from the one that centres or scales the element, or the entrance un-centres it.
- **Idle and autoplay begin only after the intro has fully ended,** or the first bob fights the settle.

### Idle

- **Choose who breathes: the product, its surroundings, or nothing; never both.** For a serious or premium subject, stillness is the stronger choice. A product with nothing round it may float (a 4–5 s sine, travel about 1.5% of its width, shadow widening about 5% in step so the floor stays believable). A product surrounded by props stays still as the anchor while the props bob a few units and a few degrees each on its own period of a few seconds and its own starting phase. Props that move together read as one sheet sliding; out of step, they read as separate objects in air.
- **Pointer response, fine pointers only:** the product tilts toward the pointer (a few degrees, 8 at most; past that a flat cut-out shows it has no sides) while chrome drifts away by under 1% of the frame, eased with a time constant near a quarter of a second. Opposite directions are what make it read as depth instead of wobble.
- **Autoplay.** Rest between changes at least 1.5× T, and 2.5–4.5 s once there is any text to read; a rest of about a second shows the range but never lets anyone look. First change no sooner than 3 s after the intro. Stop for good once the visitor chooses (picks a variant in the selector, or uses the buy action); a browsing step by arrow, key or drag restarts the rest instead. Pause while anything inside the stage has focus, and while the tab is hidden, or the visitor returns to a variant they never saw arrive. Never ship autoplay without a visible pause control. Order the variants so neighbours differ clearly in hue or lightness: every step is then seen from the edge of vision, and no step looks as if nothing happened.
- **The autoplay timer on a stage.** Pause as in `motion/carousels-and-sliders.md` §6 and `MOTION.md` principle 11, hover pause and the hold after a touch included. A stage adds: set the timer only when the row is at rest; count the rest after a browsing step from the moment the row lands; when focus leaves the stage, check again a moment later before resuming, since focus passing between two controls rests briefly on nothing; and watch the reduced-motion setting during the visit.

### Buying feedback

- **Price changes in the hidden moment** with the name, and the buy action never moves. If the price is the same for every variant, it doesn't animate at all.
- **Flight:** a copy of the product as shown leaves from its exact rectangle and arcs to the bag in just under a second (start at 0.9 s): long enough for the eye to follow, short enough not to hold up the next action. Lift of 13–18% of frame height at the top of the arc (a straight line reads as a bug), shrinking to 6–10% of its size, fading only in the last tenth so it is seen arriving.
- **Landing:** the count changes when the copy lands, not at the click. The badge swells by about a third and returns; the target squashes and stretches by 15–25% over 0.4–0.5 s. Stronger squash for a playful shop, the low end for anything else. Progress toward any real goal the client offers may update after the landing; never toward an invented one.
- **Every control in the frame does something.** A buy, menu or details button that opens nothing costs more trust than leaving it out.

## 5. Phone

Decide three things; don't scale the frame down.

1. **What the phone drops.** Foreground props, the pointer tilt, the wheel, and some of the visible thumbnails (keep the count odd). The product, the name and the room's colour all stay: they are the idea.
2. **What grows.** The product takes 80–90% of the screen width, far more than its desktop share, because on a phone the product photo is the page. The name is refitted to the phone width and still sits behind the product; the product's top edge crosses the letters 30–35% below their tops, which leaves enough of each letter showing to read and enough hidden to hold the two together.
3. **Fixed stage or flowing page.** A stage with only a name, a product and three controls can stay one fixed portrait screen: product in the upper half, arrows and buy pinned to the bottom at 44px or more, inside the safe area. A stage with facts, a long selector and delivery terms should become a flowing column that scrolls: product box first, selector directly under it, then facts, with the buy action in a bottom row. Trying to keep a busy stage fixed on a phone is the squeeze.

Input: swipe on the product steps variants (or drags the row, in the travel family); vertical movement always belongs to the page. The browser bar takes the room's colour, which on a phone is a large share of the effect. A panel that opens into options keeps the product on screen while choosing. On any screen, focus moves into the opened panel, returns to the control that opened it on close, and Esc closes it; otherwise keyboard visitors are left behind the panel.

In the travel family on a phone the neighbours are slivers at the screen edges, their blur as in `s08-range-ring-arc.md`: skipped on slow phones, capped at 6–8px, written only when it changes. The arrows pair up under the product as 44px targets with 8px between them (`TOUCH.md`). When the band is short, the name and product shrink by one factor; the arrows don't (`s05-phone-stage.md`).

A tinted shot costs the phone nothing extra: one picture serves every colour. The preview label stays on the same screen as the selector, in full, never folded into a details panel.

## 6. Reduced motion

It becomes a still showroom: the same composition, changed in one cut.

- No intro; the first variant is simply there, product settled on its shadow.
- No float, no bobbing props, no pointer tilt, no autoplay. Content that changes by itself is motion, so autoplay is never left running here.
- A switch swaps product, name, price and every colour role in the same frame. The selection marker jumps. Nothing is ever shown half-changed.
- A tinted shot takes its new colour in that same cut, with no swing. The preview label is unchanged.
- Drag in the travel family may still follow the finger (the visitor is causing that motion) and lands at once on release.
- Adding to the bag updates the count and confirms in words; no flight.
- Screen readers hear the new variant's name when the visitor made the change, without focus moving. Changes the visitor didn't ask for are never spoken.

The test: at any instant the page looks like a finished poster for the current variant.

## 7. Use it when / not when

**Use it when**

- **One product in variants** that differ in something visible (colour, finish, flavour shown by colour): the native case.
- **One product photographed in one colour only,** offered in several plain colours: use one shot, tinted, with the preview label.
- **A small range** (three to seven) of the same kind of object with the same silhouette family: use the travel family so the range stays in view.
- **A place** with states that share one view (a room in different schemes, a garden by season) can use it if the view is registered across states; the transition is then a crossfade of the scene, not a product swap.
- **A service** only when each package has a real object or image to stand on the stage. Otherwise it is a pricing table dressed up.

**Not when**

- **A person.** A person is not a variant; re-tinting a page round portraits reads as a costume change.
- **Images aren't clean cut-outs at the same angle and light.** The stage magnifies every rough edge, and a product that changes angle between variants breaks the "same object, new room" reading. Exception: plain-backdrop photos shot alike can take the stage by blend, each with its own tone (`s13-seat-the-picture.md`).
- **Travel, when the items aren't one kind of thing on one floor line.** Use a carousel (`motion/carousels-and-sliders.md`) or `s08-range-ring-arc.md`.
- **Too few or too many.** Two variants is a toggle; a list too long to step through one at a time is a catalogue and needs a grid with filters.
- **Visitors need to compare.** One at a time means no side by side. If the choice turns on specs or prices that differ, show them together.
- **The difference isn't colour.** Size, capacity or spec can't be carried by a room's tint.
- **Tinting, when the variants differ in more than colour:** a print, a texture, a second material, different trim. Show the photographs that exist and offer the rest as named options without a picture; a missing picture is honest and a wrong one is not.
- **Tinting, when exact colour is the sale,** or the only photographed variant is dark: photograph each colour (`sections/09-product-showcase-and-commerce.md`, "One photo, every colourway").
- **The variants' colours are dull or close together.** Five greys make five identical rooms; the effect needs real hue or lightness distance.
- **The stage is one stop on a long page** and would need the wheel. Use arrows, keys and swipe only.
- **A fixed brand colour** must stay: confine the tint to a panel or a pool of light.

## 8. Don't take

- Don't carry a subject over from another stage. The move is for what this client sells, in its own world.
- Don't reach for soft pastel grounds with white type. That pairing is the rut for this move; colour comes from `COLOR.md` and the variants themselves.
- Don't reuse a typeface, weight or pairing because it suited a stage seen elsewhere; choose type by `TYPE.md`.
- Don't borrow an interface theme: badge shapes, icon style, button dressing, decorative grids and marks belong to the subject's world or are left out.
- Don't reuse variant names, headline words, labels or button wording; copy comes from the client's facts.
- Don't show invented figures. Only the client's real numbers.
- Don't take a tint colour from anywhere but the client's own references, and don't tint a colourway the client doesn't sell.
- Don't lift positions, sizes and timings as a set from any finished stage. Take the proportions and reasons above and derive this site's numbers.
- Don't carry a rest, a target size or a way of mixing colour that the library rules out.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/09-product-showcase-and-commerce.md`, "The stage" | Proportions of the composition | Product at 50–65% of the frame's limiting dimension; ground line at 60–80% of height; product covers a quarter to a third of the name. |
| Same file, "Build it to spec" step 4 | The switch as one budget | T = 0.9–1.6 s: marker at frame 0, exit in the first 20–30%, text swap in the hidden middle, arrival over the last 55–70%, colour under all of it. |
| Same file, "The whole room takes the variant's colour" | Reach and anchors of the re-tint | Keep two or three elements un-tinted as the reference; whole page with one product on stage, panel only when neighbours show their own colours. |
| Same file, "The stage" (neighbours and shadow) | Softness and grounding that scale | Neighbour blur at 0.4–0.8% of the centre product's width; a darker pool under each point of contact, a fifth to two-fifths of the footprint wide. |
| Same file, "One step per gesture" | Detector tuning and ends | New gesture after about a fifth of a second of silence, or a delta half as much again as the recent average; loop up to about six on arrows, clamp on wheel. |
| Same file, "Autoplay that never fights the shopper" | Rest length | Rest at least 1.5× T and 2.5–4.5 s with text; first change 3 s after the intro. |
| Same file, "Into the bag, and keep shopping" | Flight shape | Just under a second, lift 13–18% of frame height, fade in the last tenth, count changes on landing. |
| `motion/transitions-between-states.md` §1 Out, then in | Exit distance and letter staggers | Exit a third of the product's width with 5–8° tilt; incoming letter stagger about twice the outgoing. |
| Same file, §9 A wipe with depth | Layer ratios | Product travels least and foreground most; write each layer's share of the frame into the spec. |
| Same file, §10 One number drives the whole state | The speed shape | First half of the time under a fifth of the distance; last third only settles. |
| Same file, §12 What happens to input during a transition | Queue or ignore | Queue one for any T; ignoring is tolerable only under a second. |
| `motion/carousels-and-sliders.md` §2 Glued while held, thrown when let go | Release on an authored curve | Commit above roughly 0.5px/ms, cap at one item, enter the settle curve part-way so speed carries through release; a cancelled pointer is a release. |
| Same file, §1 One position, every input | The room as one more reader of the position | Mix the two base colours from the position, then derive the ramp. |
| Same file, §6 Autoplay that yields | When the timer may exist | Set the timer only at rest; count the rest from landing; re-check a moment after focus leaves; watch the reduced-motion setting. |
| `motion/page-load-and-intro.md` §2 Cast the elements, then order them by reading and importance, and §9 A living element that starts after the entrance lands | Intro for a stage | Room colour at first paint, product within 0.4 s, buy action last, same-rank elements in reading order; idle starts only after the last entrance ends. |
| `motion/product-in-motion.md` §1 The world changes, the product doesn't | Who breathes at idle | Product floats (about 1.5% of its width, shadow +5%) or props bob, never both. |
| `TOUCH.md` | Fixed stage versus flowing page | Product at 80–90% of phone width; a stage with more than three controls becomes a scrolling column. Travel arrows pair up under the product, 44px targets 8px apart. |
| `COLOR.md` | Per-variant ink | Expect a minority of variants to flip ink; mix transitions in a perceptual space and check midpoints. |
| `sections/09-product-showcase-and-commerce.md`, "One photo, every colourway" | When a tint is allowed, how it is labelled, and what a stage adds | Only where colour is the sole difference and the values are the client's; a label by the selector names the photographed colour, or says every colour is a preview; highlight at about a third strength on gloss only; ground a quarter of the lightness scale from the product; in place with a settle of about 2–5°. |
| Same file, "The name fits the same width" | Which name changes, and choosing the reference | Colours of one item keep one big name and change a small colour label; take the reference from the wider names so only a few shrink. |
| `sections/04-hero-interactive-and-try-it.md`, "Variant picker that re-tints the subject" | Swatches for tints | One value feeds dot, tint and room; 8px between 44px targets; the colour's name as text beside the row. |
