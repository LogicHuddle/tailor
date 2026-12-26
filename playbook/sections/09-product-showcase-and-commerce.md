# Product showcase and commerce

This section answers "which one is for me?" and "what does it cost, and how do I get it?" (`STRUCTURE.md` §1, questions 2 and 5). It is the second rung of the proof ladder (§3): the real product, shown honestly, is the proof. Its jobs:

1. **Make one item the current one.** A grid of equal thumbnails gives the eye nowhere to land.
2. **Show the range without a wall:** how many options there are, and how they differ, in one glance.
3. **Let the visitor handle it.** The closer turning, recolouring and opening feel to picking it up in a shop, the more the visitor trusts it.
4. **Keep the buying controls next to the thing they buy,** never covering it, never more than one step away.
5. **Confirm every choice and every add,** in a way that shows where things went.

It works for any visible product (a knife maker, a tea merchant, a florist); a service can borrow the moves for packages with something to show.

Related files: Study: `studies/s01-variant-stage-retint.md` (the stage and its switch in depth). Study: `studies/s04-detail-opens-from-item.md` (opening an item from the rail, the queue or a panel). Study: `studies/s05-phone-stage.md` (the stage on every phone shape). Study: `studies/s06-buying-moment.md` (the buy bar, the roll, the total and the bag in depth). Study: `studies/s07-product-scroll-story.md` (the stage handing over to a scroll story). Study: `studies/s08-range-ring-arc.md` (the line-up as a thrown ring or arc). Study: `studies/s09-turn-in-hand.md` (the turntable and its notes in depth). Study: `studies/s10-walk-past-things.md` (the rail and the floor walked past). Study: `studies/s12-shop-the-picture.md` (the annotated plate as pins linked both ways to a parts list). Study: `studies/s13-seat-the-picture.md` (seating photos that are not clean cut-outs: routes, feather, seat and ground). Study: `studies/s21-specimen-label.md` (a catalogue entry beside the object, with a scale bar and one fact that opens). Study: `studies/s22-compose-it-yourself.md` (a builder that keeps order without errors, with its record, undo and one action).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A few products whose real quality (taste, scent, feel) can't be shown on screen | **Mood beside shelf** |
| One hero product, a handful of variants, a strong silhouette | **The stage** |
| A small range (3–8) where one should be in focus and the rest visible | **The line-up** |
| 6–15 items that hang, stand or lean in real life (garments, tools, boards, prints) | **The rail** |
| Complete sets (table settings, bouquets, kits) where the visitor shops what one set contains | **The queue** |
| One product whose sides differ and matter (a toolbox, a kettle, a chair) | **The turntable** |
| A product with parts or hidden features worth naming | **The annotated plate** |
| A handful of departments to pick from before any product | **The wall of departments** |
| A large range of near-identical small items (50+) | **The whole range as one object** |
| A product with real options to configure (size, finish, add-ons) | **The configurator that opens from the product** |

Dials (`DIRECTIONS.md` §3): mood-beside-shelf and the annotated plate work at any motion level; the stage, line-up, rail and queue want motion 5 and above; the turntable and the whole-range object want 7 and above. Density follows the trade: luxury and craft at 2–4, everyday goods at 5–7.

## Layouts

### Mood beside shelf

**What it is.** One half of the screen is mood (a clip or photo of the product in use); the other is a calm flat field holding the product like a shelf: a small packshot, name and size, materials, one buy button, small labels pinned in the corners so it reads as a poster, not a form.

**Suits.** Products sold on feeling (a candle maker, a cheesemonger), or a short series where each deserves a whole screen.

**Desktop.** Two equal full-height columns; the packshot deliberately small (roughly 140–220px wide). For a series, repeat the panel, alternating the mood's side and taking each field colour from the product: the zigzag gives rhythm, the shared structure eases comparison. One text colour per field, checked with `engine/tools/palette.mjs`.

**Phone.** The shelf panel always comes first, whatever its desktop side; the mood becomes a strip below it (about 4:3) with a phone-sized file.

**Starting values (s05):** the object, its name and price, and the action sit inside the first visible screen, in that order. A hidden video still downloads if its source is set, so the desktop clip gets no source on a phone.

**Motion options.** *None:* still. *Subtle:* a slow top-to-bottom reveal, corner labels first and button last, with settles over a second so it feels like a boutique, not a sale. *Animated:* the mood clip scrubs with scroll; the next product's field colour rises from the bottom edge.

**When not.** Catalogues where people compare many items side by side; utility shops where a slow reveal irritates.

### The stage

**What it is.** One product on a stage whose background, light and name all belong to the current variant. Changing variant is a scene change, not a swatch click.

**Suits.** One hero product in a few colours or flavours: a kettle in five enamels, a deck in four prints.

**Desktop.** Design on a fixed artboard scaled by one unit (`u = min(100vw/1440, 100svh/900)`, `README.md` §4) so overlaps stay exact. Put the name around the product: a giant word split so one half sits behind it and the other in front of its base, or two words with the product standing in the gap (see "The name fits the same width"). A soft contact shadow widens as the product settles. Pin price, quantity and buy to the real screen edges with a separate unit, so wide or tall screens never crop them.

**Starting values (s01):** product at 50–65% of the frame's limiting dimension; ground line at 60–80% of frame height; the product covers a quarter to a third of the name. In the travel family (neighbours visible beside the centre product), blur the neighbours by 0.4–0.8% of the centre product's width (more when they are near the centre's size), capped at 6–8px as in `motion/carousels-and-sliders.md` §12, so the softness looks alike on every screen. An object that stands on separate points gets a darker pool under each, inside the broad contact shadow: a fifth to two-fifths of the footprint wide (wider for a broad contact) and two to three times the broad pool's strength, never past full opacity, which shows where the weight rests.

**Starting values (s13):** something of the page (a word, a prop, the surface) covers the lowest tenth to fifth of the object: less looks like a mistake, more hides the product, and never what identifies it. Lay one fine monochrome noise tile over picture and ground together, in normal blend at 2–6% opacity, matching the picture's own grain, so the two surfaces share a finish. This is not the banding grain in `COLOR.md`.

**Starting values (s06):** one buy bar for the item in focus, filled from the first frame so it shows what stepping will change. Its action is at least 44px with 8px of bar above and below, and the bar's outline never animates: entrances happen inside it, so the action never moves at the moment of decision.

**Starting values (s07):** when the stage hands over to a scroll story, the picked variant is the one that travels. The study's hero pose is 45–55% of viewport height, a little under the 50–65% above, to leave room for type and controls once copy shares the screen.

**Starting values (s21):** when a specimen label and scale bar sit with the object, it fills 60–75% of the stage's shorter side, fitted whole and never cropped: a study value above the 50–65% above, because below that it is no longer the subject, while above it the brackets and the scale bar have no clear ground. A cropped object can't carry a scale bar, since the bar would measure something the visitor can't see the ends of.

**Phone.** A separate portrait artboard: the product higher and larger, the name above, controls in a bottom band. Swipe changes variant; text never drops below 11px whatever the scale.

**Starting values (s05):** with a neighbour in its row, the object takes about two-thirds of the width, so a cropped edge of the neighbour shows on each side. It sits in the upper two-fifths when labels, the action and the name stack beneath it, and centred in what the bar leaves when only a pinned bar follows.

**Motion options.** *None:* arrows swap instantly. *Subtle:* out-then-in slide with a background colour fade. *Animated:* the full re-tint (below, "The whole room takes the variant's colour"; `motion/transitions-between-states.md`), plus a scroll moment where the product steps down into the next section.

**When not.** More than six or seven variants, or variants that differ in something colour can't carry. A product whose covered part matters (a label, a screen) can't stand inside a word.

**The stage is a convention, not the rut.** For one product in variants, visitors expect the product large, its name, the variants, the price and the buy button together. Keep that; break the category's look (the black stage, rim light and glow), and borrow the stage's ground, light and type from this subject's world (`DIRECTIONS.md` §1, `LESSONS.md` #29).

**Build it to spec.** A good stage is exact; a loose one looks pasted. Before building, write the stage's spec in `plan.md`, as tables, so the build follows numbers rather than taste:

1. **Frame and units.** One design frame (1440×900) and one unit `u`. A table with every element (name, product, shadow, selector, price, buy, any notes) and its anchor, position, size and layer. Controls pinned to the screen edges use their own clamped unit, so they never crop on wide or tall screens.
2. **Variants.** A table, one row per real variant: its name from `facts.json`, the image and its measured visible bounds ("One shared floor"), and its colour roles (ground, glow, ink, muted ink, accent, button, shadow, outline), each pair proved with `engine/tools/palette.mjs` ("The whole room takes the variant's colour").
3. **Intro.** A timeline table: element, from state, delay, duration, curve. The name rises first, then the product drops and settles, its shadow grows under it, then the panels and controls. Start when the fonts and the first image are decoded, with a failsafe of a few seconds (`motion/page-load-and-intro.md`).
4. **Switch.** Out, then in (`motion/transitions-between-states.md` §1): the old product leaves completely before the new one enters, with no cross-fade of two products. The name's letters sink through their masks and the new name rises ("The name fits the same width"); the colour roles glide together; the shadow dips while the stage is empty; a token drops stale switches, and one request waits while a switch plays. For a showpiece, "A wipe with depth" (§9) instead: a measured coverage curve, the old content drifting with the edge, the new layers arriving at different speeds. Write the durations and curves into the table.

   **Starting values (s01):** one budget T = 0.9–1.6 s. The selection marker moves at frame 0; the old state leaves in the first 20–30% of T; text swaps in the hidden middle; arrival takes the last 55–70%; the colour runs under all of it.
5. **Input.** One step per gesture (below), arrows, ←/→ keys, swipe, a click on any variant; clamp at the ends or loop, and say which. Autoplay only with every condition in "Autoplay that never fights the shopper".
6. **Commerce in the frame.** The variant selector, the price and the buy action sit in the same frame as the product and never cover it ("Controls never cover the product"). Adding to the bag shows where the item went (the product flies to the bag, the count pops). Only the client's real prices, sizes and shipping terms (Content rules).
7. **Phone.** A designed portrait layout, not the desktop frame shrunk: its own unit, the product higher and larger, the name fitted to the width, the selector and buy in a bottom band, swipe to change. The page may scroll here; never capture the wheel.
8. **Reduced motion.** No intro, no float, no autoplay; a switch swaps product, colours and name at once. Still a complete, composed page.

**The composition is fixed from the preview on.** A stage choice's preview and build use this layout: the product centred and large, its name behind or around it, the selector under it, price and buy in the same frame. The look (ground, type, light, motion feel) comes from the subject's world; the layout doesn't change.

**Images decide the build.** Read the brief's list of images per variant before choosing the stage, and follow "When there are no cut-outs" (below). Don't shrink the idea to fit the weakest image.

### The line-up

**What it is.** The whole small range in one row or on a shallow arc. The centre item is larger, lit and upright; neighbours get smaller, dimmer and turn away as they recede. Outer items are cut by the screen edge, which says "there are more" without arrows.

**Suits.** Three to eight siblings: a pen maker's finishes, a bakery's seasonal loaves, a paint brand's sample pots.

**Desktop.** Place every item from one number, its fractional distance from centre, interpolating a small table of slot values (offset, drop, scale, tilt, brightness, depth) so every in-between frame is valid. The centre item sits slightly lower, reading as "closer", over a panel or light pool that names and prices it. One float position eases toward an integer target; a recycled pool makes the line endless.

**Starting values (s06):** the panel is the one buy bar for the item in focus, filled from the first frame; hovering or focusing an item makes it current and leaving doesn't clear it. A 44px action with 8px above and below; the bar's outline never animates.

**Starting values (s08):** a tall front item takes about two-thirds of stage height (60–75%: lower when a marker and caption share the bottom), capped at a third of stage width so it doesn't cover the first neighbours. The first neighbour sits 15–22% of stage width from centre. The floor sits about four-fifths down (78–88%). A light pool in the current accent is 1.5–2× the front item's width, so it reads as light on a floor and not a halo, and changes over 0.6–1.2 s so colour is never the fastest thing on screen.

**Starting values (s10):** on a floor, attention lifts the item 2–4% of frame height with a small turn toward the pointer's side: up to 8° for a flat cut-out, about twice that for a real 3D object. Up in about a third of a second, down in twice that, so the quick rise answers and the slow return keeps the row calm.

**Phone.** Only the centre and the edges of its neighbours show. Drag follows the finger, a flick carries one or two items, tapping a neighbour centres it.

**Motion options.** *None:* arrows and tapping. *Subtle:* the row glides one slot on an in-out curve. *Animated:* each step also turns every item a full revolution so each variant's back shows in passing, and the page background follows the centre item's colour.

**When not.** Large catalogues; choices with consequences (a plan, a subscription) where overshoot is a liability; ranges compared spec by spec.

### The rail

**What it is.** Borrow the trade's physical display: items hang side-on along a rail (or stand on a shelf, or lean on a wall) so the range fits one width. Pointing at one turns it to face you while neighbours part.

**Suits.** Spades on a rack, knives on a magnetic strip, posters in a print studio, bowls on a ceramicist's shelf.

**Desktop.** True 3D rotation with per-item perspective, never a 2D squash, pivoting at the hanging point. Edge-on items dim; the faced one brightens with a deeper shadow while neighbours slide apart, falling off with distance (about 0.6–0.8s). Keep the last faced item faced while the pointer crosses gaps, or browsing flickers. On a sideways-scrolling rail, items sway against travel in proportion to speed (`motion/product-in-motion.md` §9).

**Starting values (s04):** opening an item flies it out of its slot while the rest of the rail washes out to a fifth of its opacity or less, settled by two thirds of the flight so the scene is still before the item lands; on a dispersing rail, where neighbours drift away from the chosen item, they are gone by 45–70% of progress, since things that fade faster than they move never arrive anywhere.

**Starting values (s10):** rail at 28–38% of frame height, with about a tenth of the frame under the floor line for shadows and a caption. Pitch is 35–40% of an item's faced width when truly edge-on, 55–80% in a three-quarter or side view; rest angle 70–80° from facing, so a sliver stays to recognise. Hit areas are slot-wide button columns that move with the slots; attention is released only on leaving the whole display, focus faces an item as hover does, and the faced item is raised above its neighbours. The study parts neighbours in 0.3 s up to the facing time, quicker than the 0.6–0.8 s above for a fast image swap, because the room should finish opening as the item finishes arriving.

**Phone.** First tap turns the item to face, second opens it (`TOUCH.md` §2), with a one-line hint. A sideways drag moves the rail with `touch-action: pan-y` so the page still scrolls.

**Motion options.** *None:* items face-on in a row, tap to open. *Subtle:* hover or focus turns the item. *Animated:* vertical scroll moves the rail sideways and the sway shows the speed.

**When not.** Products whose side view is meaningless; services with no display to borrow.

### The queue

**What it is.** Complete sets wait their turn in depth: one at the front, seen whole, the next few still in sight behind it. Whatever the front set contains is listed beside or below it with prices, so the picture becomes a shopping list. The line can run straight back like a counter, curve like a shelf in a round shop (`studies/s08-range-ring-arc.md`), or be looked along like a rail (`studies/s10-walk-past-things.md`): take the one the trade really uses.

**Suits.** A florist's arrangements, a tableware shop's place settings, a camping shop's kits.

**Desktop.** As many as can be told apart, usually four to seven. Depth can be shown by size, overlap, softness or light; pick one or two and leave the rest alone, since all four at once looks like fog. One shared size divisor keeps real relative sizes (a posy stays smaller than a large arrangement). Blur only above a visible threshold, compensated for the layer's scale. Clicking any set brings it forward; the panel swaps per "A list that never blinks".

**Starting values (s04):** opening the front set keeps it still while the others close up to a quarter to a half of their distance at half to two-thirds opacity: still recognisable as the set, too weak to compete.

**Starting values (s08):** hide a quarter to a half of the outermost item (less looks like a misplacement, more leaves too little to recognise), placed from the stage edge rather than the table so the cut holds at any stage size; under perspective an item at depth z is drawn at P ÷ (P − z) of its size, so divide the wanted screen position by that factor. Where items overlap so much that opaque bounds leave slivers, give each visible item one unseen button, bounded halfway between it and its neighbours and as tall as the item, labelled with what pressing does. Where items overlap, name the hovered or focused neighbour with a small tag that follows it rather than lifting it, since a lift shifts the overlap and looks like a layout fault; hide the tag during a drag and above about a third of an item a second.

**Phone.** Stage over panel, roughly 60/40. Swipe advances; panel rows go two-up on wider screens.

**Motion options.** *None:* arrows swap sets. *Subtle:* sets glide forward one slot. *Animated:* the front set leaves by a route the visitor can follow: round behind the line, off to the side it was swiped, or down off the counter. Going back plays the same route the other way.

**When not.** Single items, or products without a set to line up.

### The turntable

**What it is.** The visitor turns the product with a drag, as if holding it. It spins slowly when left alone, keeps its momentum when flicked, and "front" and "back" buttons turn it the short way round. Build detail: `motion/product-in-motion.md` §4.

**Suits.** A toolbox, a guitar, an armchair, a watch.

**Desktop.** A real 3D model, or a filmed 360° clip mapped to an angle. The front/back highlight follows the real angle even mid-spin. Sample the clip's backdrop colour from its first frame for the page background and fade the clip's side edges, so there is no video rectangle. Render front and back thumbnails from the model itself, so they always match.

**Starting values (s09):** the object takes three-quarters of the stage height, giving up about a tenth for each strip that shares it, down to 60%, below which it stops being the subject. Fit the drawing area to the widest frame of the whole turn, not the front view. Fade the outer tenth to sixth of each side, wide enough to hide the backdrop's gradient, never reaching the object. A model's camera uses a narrow field of view, 20–30°, so the near side doesn't swell. Opened from a row, an item turns once in place in 0.9–1.3 s on a symmetric in-out curve, with input waiting; an item whose frames aren't ready opens without the turn.

**Phone.** Horizontal drag turns it once the gesture is clearly horizontal (a few pixels of intent), else the page scrolls. No wheel-to-spin. Thumbnails stay large tap targets.

**Motion options.** *None:* front and back stills with buttons. *Subtle:* drag to turn, no idle spin. *Animated:* idle spin, flick, and notes that appear only when the product faces front ("Notes only where they are true").

**When not.** Products whose sides look alike. A model file of tens of megabytes without a poster is not a commerce page.

### The annotated plate

**What it is.** One framed product image with a few hotspots. Hovering or focusing one previews what is there (a short clip, a label); clicking commits to a detail view with numbered points and a list. The product stays the single anchor.

**Suits.** Parts worth naming: a bicycle, a coffee grinder, a mattress's layers. Also an editorial photo made shoppable, with small tags pinned to each item by a dot and a short leader line.

**Desktop.** Hotspots as percentages of the image on a fixed-ratio plane, never against the screen; targets at least 44px with a visible focus state. Spec cards open near the click, clamped to the viewport. A point and its list row open the same note. One thin border encloses every state. On short screens let the description flow below the image: never resize the anchor to fit the text.

**Starting values (s12):** two to five pins, seven at most, because past seven pins collide, numbers stop being remembered and the picture becomes a diagram. Number them in the photo's reading order, top to bottom, matching the list, so each row sits roughly level with its thing. Keep each pin 6–8% of the photo's shorter side in from the frame, so a label can open without being cut.

**Starting values (s12):** a part with a clear outline can also be its own region, added to its pin and never replacing it. Draw a few coarse shapes per part in the picture's own coordinates, on the thing's body and off any transparent margin, and test them in a written order, small things and things in front first and the large body last, or the largest part swallows everything on it. A region under 44px across at the layout's smallest size is merged into its parent or left to its pin. One short written line beside the picture says that parts can be pointed at and pressed, worded for the input in use. A press opens a note 16–24px beside the pressed point, centred on its height and clamped 8–16px inside the window, fading in over 0.2–0.25 s with a 4–8px rise; it holds the name, a few short lines and a 44px close control, one note at a time, and closes by the control, Esc or a press on empty picture, returning focus to the part's pin. On a phone a tap on a region opens the sheet at once, headed by the part's name.

**Starting values (s21):** a record beside the plate sets its width in characters, then converts: 34–42 characters of value-size text for four to six leader rows (roughly 290–350px at 14px), 22–28 for a name, a date and two or three short facts. Below the floor, values wrap; past about 45 characters the leader grows longer than the words it joins, so change to a ruled table.

**Starting values (s21):** one fact may open into looking: a square thumbnail as tall as three fact rows shows the detail cropped tight, with one line saying what to look for. Pressing it enlarges the object until the named detail fills a quarter to a third of the stage's shorter side, usually 2–3.5× (the low end for a large feature, the high end for a small mark, never past the picture's real pixels). The control reports itself as pressed; pressing again returns.

**Phone.** Numbered pins open a bottom sheet; the list under the image does the same.

**Starting values (s12):** keep photo and list on one screen, since the link only works while both ends can be seen: the photo at full width capped at 60–70% of the viewport's height, the list docked under it. More than three rows become one horizontal snapping row of cards at 80–88% of the screen's width, so the next card's edge says "more" and browsing never pushes the photo off screen. The card resting in the snap position lights its pin, so swiping walks the pins in order.

**Motion options.** *None:* pins open cards. *Subtle:* hover previews with a short fade. *Animated:* reveal clips per hotspot, driven as a pose machine (`motion/transitions-between-states.md` §5).

**Starting values (s12):** for a product with parts, show the chosen part by quieting the rest by 45–60% with a wash of the ground colour: below 45% the change is missed on a pale photo, above 60% the other parts stop being recognisable. In and out in 0.2–0.3 s, fast enough to follow a pointer across parts, slow enough not to strobe. Anything the visitor must know is also in the visible list; a note behind a hover is a bonus, not the record.

**When not.** Products with nothing to open up; content that needs search or comparison.

### The wall of departments

**What it is.** The visitor picks a department from a wall rather than a menu: tall panels or tiles, each a looping close-up of its material. Choosing one takes it off the wall.

**Suits.** Three to eight departments: a deli (cheese, bread, wine), a stationer (paper, pens, ink).

**Desktop.** Tall edge-to-edge panels, or a wall of tiles turned slightly toward the viewer. When one is chosen its slot empties and a card of it flies out to a "taken" spot while the main view switches. The empty slot plus the flying card make selection a physical act.

**Phone.** Panels stack as rows with an image strip; the wall flattens, rotations removed.

**Motion options.** *None:* plain tiles. *Subtle:* hover lifts a tile. *Animated:* slot empties, card flies (`motion/transitions-between-states.md` §6).

**When not.** More than about eight departments; visitors who want plain filters.

### The whole range as one object

**What it is.** Every item in the range sits on one shape the visitor can turn or pan: pieces on a ball, a flat sheet bent over one, a wall larger than the screen, a ring. The shape is the overview, so before any single item is read the visitor has seen how much there is. Choosing an item brings it forward from where it stands and leaves the others in view behind it, dimmed. Overview, browsing and detail are three distances from one layout, and no item loses its neighbours on the way in or out.

**Suits.** A button shop, a bead supplier, a seed catalogue: many small things chosen by eye, where the amount is part of the offer.

**Desktop.**
- Pick the form by count (`studies/s19-wander-a-large-body.md`; "The whole body as one object" in `sections/10-gallery-and-portfolio.md`). Separate pieces on a sphere suit a few dozen items worth recognising one by one. A flat grid shown as if wrapped on a ball, which then opens out into a sheet to pan, suits hundreds of similar ones. A ring or a rail suits a range with a natural front.
- If the overview opens out into a browsing view, one eased progress value carries every item from its place in one to its place in the other, so it reads as one object opening and can be reversed at any point.
- Keep turning apart from choosing. A drag, the wheel or the object's rim turns it; a still press in the middle chooses. Otherwise the item under the pointer drifts away as the visitor aims at it.
- Hover gives the item under the pointer a clear lift: it grows, and its near neighbours grow less and make room. The object turns on its own only while no pointer is over it.
- The focused item carries its name, its price and the buy action beside it. Pressing another item moves the focus; Escape or the empty ground returns to the overview.
- A filter changes what the shape is made of and never leaves it empty: if a combination has no items, say so and keep the last set.

**Phone.** A drag turns the object or pans the sheet, and vertical page scroll is kept (`TOUCH.md` §2); a tap chooses; there is no hover lift. The focus opens as a sheet with a large close button.

**Motion options.** Exists only at *animated*; reduced motion gets the flat, finite grid with the same focus view.

**When not.** Fewer than about 20 items; when people must sort, compare or know they've seen everything. Always offer a plain finite grid, and keep the page's name and promise visible: a field of products with no headline fails the five-second test.

### The configurator that opens from the product

**What it is.** "Customise" doesn't go to a new page. The product's info panel grows into a side sheet, the product flies into it larger, the rest of the range fades, and options appear on the free side.

**Suits.** Light option pickers: a sofa's fabric and legs, a cake's tiers, a monogrammed notebook. For combinations of separate pieces, photograph one base plus one registered image per changed part, so every combination composes exactly.

**Desktop.** The panel morph from `motion/transitions-between-states.md` §7 (about half a second, slight overshoot, options staggered in; close shorter, no overshoot). Focus moves to the sheet's first control and back on close; Escape closes.

**Starting values (s04):** the panel's leading edge passes its final place by under a tenth of its open width and settles; that overshoot tells the eye a surface arrived. Content starts at 35–45% of the flight, three to four frames apart (under three reads as one block, over four as typing), with the action last.

**Starting values (s22):** for combinations, one base image plus one per alternative, each differing from the base in its region only, so images add up and don't multiply (three regions of four options need ten images, not sixty-four). Each alternative carries a soft-edged mask of its region: the edge about twice the largest misalignment you can measure, so the join falls inside the blend, and under half the narrowest gap between two regions, so one region's colour never reaches the next. The rule below still holds: three to five steps are allowed only when the builder is drawn over a real form of native inputs, which stays the state that is sent.

**Phone.** A top or bottom sheet with rounded inner corners; options scroll inside it.

**Motion options.** *None:* the sheet appears. *Subtle:* it slides in. *Animated:* the full morph with the product flying in.

**When not.** Many steps or pricing logic: those need a real form.

## Moves and moments

### The whole room takes the variant's colour

- **Move:** each variant has its own name and page theme. On change the whole environment re-tints: background, text, accents, buttons, shadows.
- **Why it works:** a whole room in that colour lets the visitor imagine owning it, and colour signals "new item" before any text is read.
- **How to build it:** a dozen or so colour roles per variant (ground, glow, text, muted text, accent, button, shadow, outline) registered as typed colour properties and transitioned together over roughly 0.7–1.2s in-out. Shadows mix the shadow role so they re-tint too; update the browser theme colour. Panel rule: build each panel from the product's own hue and set its lightness against the product, so the object always separates from its ground. A pale product gets a middle-lightness ground with text close to white; a dark product gets a light tint with text in a deep shade of that hue. Secondary text is the main text colour made partly transparent, as far as `COLOR.md` contrast allows. Better still, grow the colour from the chosen object as a feathered circle until it covers the farthest corner, then switch the shared token. Set the first theme with transitions off; check each with `engine/tools/palette.mjs`.
- **Starting values (s13):** under a blended photo the stage tone is free to change per variant, within each blend's limit. A screen-blended subject needs a stage whose brightest channel is under a tenth of full, which costs it about a tenth of its range (a twentieth for large black parts, up to a sixth for a pale subject with few deep shadows); a pale-backdrop subject needs a ground lighter than its mid-tones.
- **Starting values (s01):** keep two or three elements un-tinted as the reference the change is read against. Re-tint the whole page when one product is on stage; confine the colour to a panel only when neighbours show their own colours.
- **Phone:** the same on a smaller stage; the browser-bar colour makes it feel native.
- **Motion level:** subtle (colour fade) or animated (spread from the object). None: instant.
- **When not to use it:** a brand whose one identity colour must not move (`COLOR.md` step 0): keep it as the frame and change only a light pool behind the product. Variants that differ in size or spec.

### One photo, every colourway

- **Move:** photograph the product once in white or a keyable colour and tint it in code: a colour layer masked by the product's cut-out, the white photo multiplied on top so folds and shading survive.
- **Why it works:** multiply keeps real light and shade on any colour, so one shoot gives every variant, always in the same pose.
- **How to build it:** pass the white photo through a gamma curve (exponent roughly 2–3) to deepen near-white folds, which otherwise vanish under multiply; a contrast filter washes them out instead. For footage, film the item in a colour that separates cleanly from skin, hair and room, and recolour that hue range live. Transition the colour over about half a second; a tiny swing of the item gives it weight.
- **Starting values (s09):** on a turning source, run the change over 0.25–0.5 s: shorter reads as another item swapped in, longer is still going when a coast ends. Every derived picture (thumbnails, a card, a reflection) takes its colour from the same function on the same frame.
- **Starting values (s01):** tint only where the variants differ in colour alone and the colour values are the client's own (a swatch code, a measured sample); a colour picked by eye is an invented fact. Beside the selector, at body size and in a slot that keeps its place, a label names the photographed colour and says the others are previews made from it (or that every colour is a preview, when the plate is a sample not on sale), because the parcel is where trust is lost; never behind a hover or an info icon. On a glossy surface only, add a highlight from the top tenth or so of the shading at about a third strength, since multiply dulls gloss and a highlight on matt reads as plastic. Let the deepest fold of a dark colourway keep about half the colour's value; if its folds still can't be seen on a phone at arm's length, that colourway needs its own photograph. Set the ground behind the product about a quarter of the lightness scale from its body tone, or only the shadow holds the silhouette. For colours of one item, change the colour in place rather than out-then-in, with a settle of about 2–5° over 0.5–0.7 s for an object that hangs or stands lightly; a separately named item is replaced.
- **Phone:** identical, and lighter to load.
- **Motion level:** any. None: instant swap.
- **When not to use it:** printed or multi-material items; dark base products; trades where exact colour is the sale (paint, cosmetics, upholstery). There, photograph each colour.

### One shared floor

- **Move:** every product, whatever its shape, stands on the same baseline at a believable relative size.
- **Why it works:** a range at different heights looks pasted; a shared floor and contact shadow make it a shelf.
- **How to build it:** measure each cut-out's visible bounds once (as fractions of the image) and fit every image into one shared box sized for the widest aspect, aligned to the bottom. A floor size keeps small items (a bell, a spoon) visibly smaller than large ones. Several products can be cropped in place from one sprite sheet, so every variant is already loaded and swaps never pop; add an outline polygon per item if neighbours overlap on the sheet. Contact shadow: an ellipse whose width and opacity follow height above the floor, narrowing as the item turns edge-on.
- **Starting values (s08):** find each image's lowest opaque row once and offset it so bases sit on the floor exactly; scale from the base. Under neighbours, the grounding fades with their dimming.
- **Starting values (s09):** for a moving source, fit the still and the frames by the object's own rectangle, so a change from still to moving shows no shift. The contact shadow shifts slightly with the angle, and in a landing firms up only in the last third.
- **Starting values (s10):** on a rail, the same one scale from measured visible bounds applies upside down: hang points sit on the rail as bases sit on the floor line.
- **Starting values (s13):** photos with no alpha channel are measured the same way, separating object from backdrop with the same distance measure the chosen route uses, so the rectangle and the visible edge agree; otherwise two photos with different margins stand at different heights. To stand on a spot inside a photograph, map the spot through the photo's fit and align the object's measured contact point to it, never its centre: the lowest row where it touches, commonly 85–95% down its rectangle.
- **Phone:** the same box, scaled.
- **Motion level:** any.
- **When not to use it:** bounds unknown in advance (user uploads). Never slice the client's images into new files without asking.

### The name fits the same width

- **Move:** a giant product name behind the product is fitted to one reference width, so short and long names hold the same composition.
- **Why it works:** the name frames the object instead of competing, and the layout never jumps between variants.
- **How to build it:** after fonts load, scale by min(1, reference width ÷ current width); for long names tighten tracking a little first. Fix the cap line from the font's cap height. On change, letters sink under a mask quickly and the new ones rise more slowly (`motion/text-reveals.md`); a token cancels stale swaps.
- **Starting values (s01):** when the variants are colours of one item, the big name is the item's and never changes; the colour's name changes in a small label by the selector, so colour is the only thing that varies. Take the reference width from the wider names in the set, so most sit at full size and only a few shrink: a name at full size beside one at two-thirds reads as two ranks of product. Scale the whole name by one factor, never word by word, so a gap set in ems shrinks with the letters and the product keeps its place in it.
- **Phone:** if a long name would shrink below readable, wrap it to two lines.
- **Motion level:** any.
- **When not to use it:** long multi-word names; serious subjects where a word as wallpaper feels flippant.

### When there are no cut-outs

- **Move:** the stage is built from the images the client really has; where they fall short, the page says what is needed instead of faking it.
- **Why it works:** a stage stands or falls on clean product images. A rough mask, a generated product or a variant painted in a colour it isn't sold in breaks trust at once.
- **How to build it,** by what the brief lists per variant:
  - **Starting values (s13):** before choosing, read the backdrop at four corners. Within about 3% of each other, the page can take that colour; 3–8% apart, only a blend or a key resets the backdrop to one value, because a feather can no longer hide the spread; past about 8%, or on a busy backdrop or a subject the colour of its backdrop, no route works, since flattening takes a levels move as large as the spread and the subject loses its shadows or highlights: frame it honestly or ask for a better source.
  - **Cut-outs on transparency:** use them. If several sit on one sheet, crop each in CSS from its measured bounds ("One shared floor"); never slice the client's files without asking.
  - **Photos on one plain background:** remove the ground to make a cut-out; on white, `node engine/tools/cutout.mjs <photo> <name>.png` (`motion/from-the-images.md` §1b). That tool keys every near-white pixel to clear and takes the white out of the edges, so the photo's soft shadow comes along as translucent dark; it doesn't flood from the edges, so pale parts and white print inside the product can go clear too. For those, mask by the ground colour flooding in from the edges instead, feather the edge a pixel or two and keep the contact shadow as a separate soft layer. This is mechanical work on the client's own photo, not generating. Check the edge at 200% on a dark and a light ground. Save it beside the original (never overwrite) and note it in the report. Multiply is never the first route for a product photo: it blocks layering and moving parts. If the edge isn't clean (hair, glass, a product the same colour as its ground), don't use it: sample the background pixel and make it the variant's ground instead, so the photo has no edge (`COLOR.md`, "One ground, no seams"), or multiply a white-ground photo onto a light ground.
  - **Starting values (s13), keying:** opacity follows distance from the backdrop colour as a ramp, starting 2–6% of the range above it (low for a clean, even colour, high for white with paper shadow or a heavily compressed file) and reaching full a fifth to a third of the range further on (a fifth for hard objects, a third only for glass, smoke or hair). Remove the backdrop's share of colour from every partly transparent pixel, which removes the pale rim and brings the photo's own soft shadow along as translucent dark. A cut-out that arrives with a rim is pulled in by the rim measured at 200%, one to three source pixels, then feathered as above; stop when thin parts start to break.
  - **Usable images for some variants only:** build the stage at full size with the variants that have them. The others stay in the selector and re-tint the page, shown with the best image they have at or below its source size, and the report lists the cut-outs still needed. Never shrink every variant to the weakest image.
  - **Photos in a scene, or the same photo for every variant:** choose another layout (mood beside shelf, the annotated plate), or build the stage with the images that work and list "a cut-out of each variant, same angle and light" in the report as what the client must supply (`LESSONS.md` #9).
  - **Idea mode, no client images:** draw the product as a sample (SVG, CSS or canvas), labelled as a sample on the page (`LESSONS.md` #28), so the stage can be judged at full quality; the report lists real cut-outs to replace it.
  - **One white or keyable photo, colour-only variants:** "One photo, every colourway" above, only where that move's "When not" allows.
- **Never:** generate the product, retouch it into a variant it isn't sold in, scale an image above its source size, or use a marketplace or reseller's photos as the client's without their rights (`facts.json` `assets`, licence `client`).
- **Phone:** the same images, sized for the portrait frame.
- **Motion level:** any.
- **When not to use it:** never skip it; it is the check before any stage.

### Controls never cover the product

- **Move:** the option panel docks outside the image, below or beside the frame.
- **Why it works:** the visitor sees the change while making it.
- **How to build it:** dock below the frame, temporarily replacing secondary notes; one option group open at a time; show a new variant only once the product is back in its neutral pose. Hover-opened options need a pointer "corridor" and a short leave delay. No invisible full-page click blocker; Escape closes.
- **Starting values (s05):** on a phone, name and price share a row one step above body size, as the label of the control beneath; the action takes its own full-width row at primary-target height. In a flowing layout, pin the bar above the bottom inset by the page's side margin; in a fitted frame that never scrolls, draw it into the frame.
- **Phone:** a compact dock under the image, or a bottom sheet leaving the product in the top half.
- **Motion level:** any.
- **When not to use it:** never; it is the rule.

### Notes only where they are true

- **Move:** feature notes on a turning product appear only when it faces the side they describe, and at rest.
- **Why it works:** an arrow at a hinge is only true while the hinge faces you; pose-bound notes stay honest.
- **How to build it:** visible when the angle is within a few degrees of the right side and nothing is dragging, tweening or moving. Pins pop in with a small overshoot and stagger while leader lines draw in; they retract faster than they drew. Callouts open toward the outer side.
- **Starting values (s09):** the study's window is 10–15° of the notes' side, wider than the few degrees above, and only at rest: when a coast ends inside it, ease the last degrees to square, so every pin sits exactly where it points. Pins take 0.25–0.4 s each, 60–100 ms apart, so three or four read in order within half a second; leader lines 0.5–0.8 s; everything leaves together in 0.2–0.3 s.
- **Phone:** a "show details" button turns the product to its front and shows the pins.
- **Motion level:** subtle or animated.
- **When not to use it:** a product with nothing to point at.

### The pointer performs the product

- **Move:** the pointer does what the product does: reveals what a cover protects, wipes a surface clean, lights a dark room. The effect heals back by itself within a second or so.
- **Why it works:** the visitor performs the product's function, and the self-healing trail invites another try without leaving a mess.
- **How to build it:** two pixel-registered images of one scene in two states. The pointer paints soft stamps (radius growing with speed) into a low-resolution buffer that fades exponentially (time constant under a second); the loop stops when it is empty. A shader mixes the images through the trail with a little noise at the edge. Always show a hint ("move to see…") and a keyboard toggle.
- **Phone:** press and drag paints; a two-state toggle does the same for anyone who doesn't drag.
- **Motion level:** animated. Reduced motion: the toggle only.
- **When not to use it:** a sensitive hidden state (bodies, private spaces).

### One step per gesture

- **Move:** when wheel or swipe moves a stage between variants, each gesture moves exactly one item.
- **Why it works:** a trackpad flick fires dozens of events; counting them skips five items. One intent, one step.
- **How to build it:** normalise wheel deltas (lines and pages to pixels). A gesture is new after a short silence (roughly 150–300ms), a direction flip, or a spike well above the recent average (a fresh push through an inertia tail); re-arm only on those, not on a timer. Mid-switch, keep one request, the latest; never chain more. Clamp at the ends rather than loop.
- **Starting values (s01):** a new gesture after about a fifth of a second of silence, or a delta about half as much again as the recent average. Arrows may loop up to about six variants; the wheel clamps.
- **Phone:** never capture page scroll. A mostly horizontal swipe past a threshold (about 40–60px) steps once.
- **Motion level:** subtle or animated.
- **When not to use it:** anywhere the visitor expects normal scrolling. Capture the wheel only on a stage that fills the screen and says so; on a long page, use buttons, drag and keys.

### Autoplay that never fights the shopper

- **Move:** a stage may advance by itself to show the range, only while nobody is engaging with it.
- **Why it works:** it shows the range when idle and stops the moment someone reads or chooses.
- **How to build it:** advance only after several idle seconds, with the section mostly in view and the tab visible; any drag, scroll, touch, or hover or focus in the info panel resets the timer. A segmented progress bar shows the next change, beside a pause control (`MOTION.md` principle 11). Announce to screen readers only changes the visitor made.
- **Starting values (s01):** rest at least 1.5× the switch time, and 2.5–4.5 s once there is text to read; the first change no sooner than 3 s after the intro.
- **Phone:** pause for several seconds after any touch; the pause button sits with the arrows.
- **Motion level:** animated only; off under reduced motion.
- **When not to use it:** without every pause condition above.

### A list that never blinks

- **Move:** the panel listing the current item's contents and prices swaps without ever showing a blank state, however fast the visitor scrubs.
- **Why it works:** a blink reads as broken; stale content for a split second doesn't.
- **How to build it:** hide the list, replace it a frame or two later, fade it back quickly from partly visible rather than from zero. If a swap is pending, don't start another; it will render the latest. While scrubbing, swap at the halfway point between items. Title and price roll out upward and in from below inside masks, timed with the visual swap.
- **Starting values (s06):** against a switch budget T, the old line leaves from about a tenth of T, once the eye is on the product, in about a fifth of T; the new line takes about twice the exit's time, because arriving text is what gets read, and is still by two-thirds of T, before the product settles. A bar that hover drives finishes inside about 0.4 s, before the pointer can reach the next item.
- **Starting values (s22):** in a builder, the record lists what is in the build in build order, not the order of choosing, so the list reads like the thing; each row has its crop, name, price and a control to change or remove. The option's selected mark and its record row change in the frame of the press; the picture then takes its time.
- **Phone:** identical.
- **Motion level:** subtle or animated; none swaps instantly.
- **When not to use it:** never; it is how lists should swap.

### Into the bag, and keep shopping

- **Move:** adding flies a copy of what the visitor sees (current angle, current colour) into the bag, which reacts. The cart does **not** open. Full build: `motion/micro-interactions.md` §8.
- **Why it works:** the arc shows where it went; not forcing a drawer keeps the visitor browsing.
- **How to build it:** start the flight from the item's exact on-screen rectangle (snapshot the canvas for 3D). A drawer opened on purpose pushes the page, and the stage re-centres. For a bundle, pre-fill empty slots with sensible picks on first view (only if untouched) and let the button count down ("pick 2 more").
- **Starting values (s04):** from an open detail, the item in the detail does not move during an add; only its copy flies. If adding also closes the detail, the source reappears in its slot with a short drop and settle and does not fly home at the same moment, or there are three of it.
- **Starting values (s01):** a flight of just under a second, lifting 13–18% of frame height at the top of the arc, fading only in the last tenth; the count changes on landing, not at the click.
- **Starting values (s06):** the bag's state changes at the press and only its displayed number waits for the landing; focus stays on the add button, which now reads the confirmation. Several copies leave at least 0.15 s apart (the study's value, longer than the about 120ms in `motion/micro-interactions.md` §8, which stays the default for small, quick reactions): at least half the length of the badge's reaction, so each landing can be told from the last, and all are away within about half a second; past four or so, fly the first few and roll the number once. From a panel that covers the stage: confirm in words, close the panel, then fly, so the item leaves from where it was found. A goal bar only for a delivery threshold the client really offers, drawn from the real bag by the checkout's rule and never part-filled on an empty bag: a track 6–8px tall, quieter than the action, within the action's eye span, labelled with the amount left; after a landing it fills in 0.3–0.4 s (an outcome confirmation, the `MOTION.md` principle 9 exception) on the UI-response curve with no overshoot, and the words change as it starts, never on load or scroll. An opened bag pushes the shop aside while the room left still holds the stage's narrowest landscape drawing with product and buy bar uncropped, at the same scale and still live (no scrim, the drawer a labelled region); under that it covers, with the page inert. The drawer is about 360px, up to about one and a half times that, and opens in 0.4–0.5 s, the top of the drawer range in `MOTION.md` principle 9, with the push adding no time. A save for later takes the same flight, copy and arc, since two kinds of arc would read as two kinds of event, to a counter in fixed chrome where a bag would sit, carrying the list's name in the client's words and the count (a name says where the item is kept; an icon alone only says something was marked). The save sits 8px from the main action as the second action, at the same 44px height in an outline or plain-text weight, and holds its saved state for as long as the item is saved, on this visit and the next, because a save is a state and a label that drifts back reads as undone. A second press takes it out with no flight and no confirmation. Nothing flies unless the list is kept between visits, at least on the device, and drawn before first paint; otherwise confirm in words only. A save made in an open detail (how the item opens and goes back is `studies/s04-detail-opens-from-item.md`) starts with the detail staying open, since saving puts the decision off, and the counter stays drawn above the detail layer; if the detail covers it, nothing flies and the held label carries it.
- **Starting values (s22):** in a builder, the one action sits with the record and the total, so what is bought, what it costs and the press are one glance; it opens at the smallest real order and its label says what is still missing until then. After the add, offer a fresh start in one press; never clear the build before the add is confirmed.
- **Starting values (s09):** from a turning product, the copy is a snapshot at the angle the visitor was looking at, and the idle holds for the length of the flight so copy and original agree as they part.
- **Phone:** if the bag is off screen, skip the flight; a short toast and the badge pop.
- **Motion level:** subtle or animated. Reduced motion: the count updates, the button confirms in words, a live region speaks. The add always works.
- **When not to use it:** checkouts where speed matters; flows where people add many items quickly.

### Scroll moment: the chosen one comes with you

- **Move:** the item picked in the hero travels down the page into the next sections (the explainer, then its slot in the shop grid), so every section is about the visitor's choice.
- **Why it works:** "this is the one you chose" makes a generic feature section personal, and the object is never lost.
- **How to build it:** placeholder boxes in the page define the anchors; blend between them with scroll progress, interpolating position, size, rotation and shadow (`motion/product-in-motion.md` §2).
- **Phone:** a shorter journey, or the chosen variant simply shown in each section.
- **Motion level:** animated. Reduced motion: the chosen variant, still, in each section.
- **When not to use it:** brands without one photogenic object.

### Scroll moment: the facts light up on the product

- **Move:** as the visitor scrolls, the product turns to show its label or parts, and each fact lights up on the object while the matching sentence appears beside it.
- **Why it works:** claims pinned to the real packaging or part feel checkable; the eye travels straight across from lit row to sentence.
- **How to build it:** a pinned section, one step per fact. Lighten only the surface of the active row (a soft light sweep of about half a second), never the text; dim inactive rows toward the surface colour; keep the active row level with the copy. Real facts only, from `facts.json`.
- **Phone:** a shorter pin; copy under the product.
- **Motion level:** animated; subtle steps on tap.
- **When not to use it:** nothing readable on the product; any invented nutrition or spec claim.

### Scroll moment: the range arrives as a closing row

- **Move:** at the end of the showcase the whole range slides in alternately from each side into a receding row and settles into one final composition.
- **Why it works:** after one item in focus, the full family reads as abundance; a change of ground (light to dark) marks the ending.
- **How to build it:** scroll-linked, staggered by slot, each item turning slightly during the sweep. It ends on a still frame that doubles as the reduced-motion version.
- **Phone:** a horizontal snap strip that scrolls itself to the item chosen earlier.
- **Motion level:** animated.
- **When not to use it:** a single-product brand.

## Content rules

- **Real products, photos and prices.** Every variant shown exists and can be bought. No placeholder colours, no "coming soon" padding.
- **Never invent proof.** No ratings, review counts, loyalty points, "only 3 left", nutrition or spec figures unless they are in `facts.json`. A free-shipping bar only with the client's real threshold.
- **Per item:** name, price, one line of what it is (about 12 words), what it is made of; a fit or size note when it matters ("shown in size M on a 178cm model").
- **One buy action** per item, same label everywhere (`STRUCTURE.md` §4); a softer "see details" is fine.
- **Alt text** names the product and variant.
- **A plain list or grid** of every product, reachable by keyboard and screen reader, beside any stage, rail or globe. Text drawn into a canvas is mirrored in HTML.
- **Leave out:** fake urgency, invented scarcity, "as seen in" without permission, a cart drawer that opens by itself, a modal on add.

## How it turns into slop

The stock version: three columns of identical rounded cards, each with a heart and five stars, fading up on entry, and a swatch row that swaps the photo with a flash. Or the opposite: a 3D stage that captures the wheel, autoplays with no pause, hides the price, and offers no list view.

Checks:
- **Can you tell which item is current** in one glance, on desktop and phone?
- **Does a variant change ever show two products half-faded** on top of each other (`motion/transitions-between-states.md` §1)?
- **Do the controls ever cover the product?**
- **Flick a trackpad once.** Does it move exactly one item?
- **Does anything move by itself** for more than five seconds without a pause button?
- **Is the buy button within one screen on a 360px phone,** before the mood clip?
- **Count invented numbers:** ratings, points, stock, savings. All must be zero.
- **Is the stage the category's look** (black, rim light, glow) rather than this subject's world? The convention is the product large with its name and buy; the look is the cliché.
- **Was the stage built from a spec table** (frame, variants, intro, switch) in `plan.md`, or by eye?
- **Would this stage work for any shop?** If the display isn't borrowed from this client's trade (their rail, shelf, counter, workbench), it's a template.
