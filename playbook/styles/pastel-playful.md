# Pastel playful

A shop counter you can play with. Soft colour fields, each one belonging to a product, and objects cut out cleanly with real shadows under them, sitting on the colour like things on a table. The page behaves like a toy or a game menu: the range turns on a tray, a colour choice re-tints the whole room, the thing you add to your bag flies into it. Play here is not decoration. Every playful motion explains a shopping fact: there are more, this one is different, it went into your bag, this is what you built. The colour is soft so the objects can be loud.

This style is close to a rut of its own: the "playful" version of a category in pastel blobs (`DIRECTIONS.md` §1, the predictable opposite). It avoids that rut by being about objects and handling, never about blobs, confetti or mascots.

## Suits, and why

- **Food and drink sold as products** (an ice-cream shop, a bakery's boxed range, a juice bar, a snack brand). Each flavour can own a colour, and the product is something you want to pick up.
- **Children's goods** (clothing, toys, books), sold to parents. Soft fields are calm enough for adults; handling the product is fun enough for children.
- **Small consumer ranges with variants** (trainers in many colourways, stationery, cosmetics, ceramics in glazes). Variants become rooms you walk into.
- **Build-your-own products** (a salad bowl, a gift box, a custom cake, a bouquet). The page becomes the counter where you assemble it.
- **Launch teasers and social posts** for a product drop, where a feed item must demonstrate itself.

## Avoid when

- Serious, high-stakes services (legal, medical, financial advice). Play undercuts trust.
- Large catalogues. Turning trays and one-at-a-time stages hide most of the range; shoppers who need to compare need a grid.
- The product needs detail to judge (electronics, furniture specs).
- Repeat buyers who want speed (groceries). The flourishes become delays.
- The product's colours aren't real: per-product colours must come from the product (its flavour, its packaging, its dye).

## Ranges

| Element | Range |
|---|---|
| **Colour** | Grounds as soft fields: OKLCH L 0.82–0.94, C 0.04–0.10, one field per product or variant, taken from the product itself. Each field has its own matched dark ink (same hue, L 0.20–0.30) so contrast is right on every colour. One action colour, or the ink itself inverted on hover. A slightly darker tint of the field as a page bezel around inset panels. |
| **Type** | One family, often chunky, rounded or softly geometric; a large brand or product name used as a backdrop, fitted to an exact width. Small labels in the same family. Faces in the range: Bricolage Grotesque, Unbounded, Rubik, a heavy rounded sans. |
| **Layout** | Single-screen stages composed on one unit; the product centred, controls around it; rounded inset panels (radius 24–36px) on a tinted bezel. |
| **Imagery** | Cut-out product photography with alpha, on flat colour; a few still props at the edges; sprite sheets cropped in place. No stock lifestyle photography, no generated mascots. |
| **Depth** | Two-layer shadows under cut-outs (a wide soft one plus a tight contact one); floor shadows that scale with the object but never rotate with it; a faint pattern or vignette on the field to give it a surface. |
| **Motion level** | Animated is the natural fit; subtle works with instant swaps and a gentle idle float. *What moves:* the products (turning, flying, swapping), the ground colour (re-tinting per product), confirmations (a bounce, a count). Overshoot is allowed for confirmations and arrivals, never for interface responses. |

## Keeping the client's brand in this style

- **The brand colour anchors the set.** It becomes one field (usually the first, or the brand's hero product) and the action colour. Other fields come from the products, at matched lightness so they sit together.
- **A dark or saturated brand colour becomes ink, not ground.** Keep it for text, the button and outlines; raise the lightness of its hue for a pastel field if a field is needed (keep hue, raise L, lower C).
- **A brand with a fixed identity colour that must not move:** don't re-tint the page per product. Keep the brand ground and let each product carry its colour in a smaller field behind it, or in its shadow and label.
- **The brand face carries the giant name.** If the brand face is thin, use it at a heavier weight or let the product name be set in the brand face at a smaller size; don't swap in a novelty face.
- **Packaging is the brand.** If the client has packaging, its colours, patterns and lettering are the style's raw material; match the fields to the packaging photos.

## Signature moves

### The turning tray

- **Move:** the range sits on a ring seen from above or the front, most of it off-screen. One item is large at the front; neighbours peek in smaller at the sides; every couple of seconds the ring turns one step and the next swings forward.
- **Why it works:** a physical metaphor (a display wheel, a carousel, a cake stand) says "there are more" without arrows or dots, and the visible neighbours promise what's next.
- **How to build it:** one continuous position value drives everything. Each item's offset from the front is wrapped into −n/2…n/2; angle, position, scale and stacking all come from it. Scale drops quickly from the front item to its neighbours and a little more for each step further back; side items sit lower and lean outward by a few degrees. Place the ring's centre just outside the frame so only an arc shows and the wrap-around is never seen. Hold each item for one to two seconds and turn in about half a second on an in-out curve, so the rest is longer than the move. If the page comes back after a long frame gap (the tab was hidden), restart from a rest position instead of jumping mid-turn.
- **Phone:** a larger ring so side items run off the edges; swipe turns it; `touch-action: pan-y`.
- **Motion level:** animated (auto-turn plus drag) or subtle (turns only when the visitor swipes or clicks).
- **When not to use it:** if visitors must compare items side by side, or choose fast.

### Grab and fling

- **Move:** the visitor can drag the tray and throw it; when they let go, the throw blends back into the idle turn.
- **Why it works:** handling the product turns browsing into play; blending back avoids a fight between the visitor and the autoplay.
- **How to build it:** convert horizontal movement into turn by dividing by the ring's radius, so the front item stays under the finger. Smooth the velocity over a few frames. Movement of more than a few pixels (4–8px) makes it a drag, and a drag never opens an item. After release, let the throw decay over about a second while the idle turn fades back in over a similar time, so the two never fight.
- **Phone:** the same with pointer events; the page still scrolls vertically.
- **Motion level:** animated.
- **When not to use it:** when items are links people must hit reliably; dragging competes with tapping.

### The room re-tints

- **Move:** each product or variant owns a ground colour and an ink; when it changes, the whole page (background, headline, labels, button outlines, shadows) blends to the new pair.
- **Why it works:** a whole-screen colour change is noticed in peripheral vision before anything is read, and a whole room in that colour lets the shopper imagine owning it.
- **How to build it:** register the colour roles as typed custom properties so the browser can interpolate them, and transition them together (around a second, in-out), or interpolate per frame driven by the same eased progress as the product motion. Mix every shadow from a shadow role so shadows re-tint too. Update the browser's `theme-color` meta. Set the first theme with transitions off.
- **Phone:** the same; the address-bar colour change is part of the effect.
- **Motion level:** animated or subtle; under reduced motion, the colours still change, instantly or with a short fade (colour change explains state, `MOTION.md` interaction layer).
- **When not to use it:** brands with one fixed colour; long reading pages.

### Out, then in

- **Move:** when the product changes, the old one leaves fully, sideways with a small tilt, before the new one enters from the other side. No crossfade.
- **Why it works:** two half-faded products overlapping look muddy; a strict out-then-in reads as one object replaced, and the direction matches the control used.
- **How to build it:** the exit is quick (a third to half a second) on an accelerating curve, moving a good part of the stage sideways with a small tilt; the entrance starts only when the exit ends and takes about twice as long on a strong ease-out. The floor shadow shrinks to about a third and grows back with the new product. While busy, keep only the latest request. Labels swap in the gap: the old name fades and drifts up in the first half, the new one rises from below in the second.
- **Phone:** swipe direction sets the direction.
- **Motion level:** animated; subtle uses instant swaps.
- **When not to use it:** shoppers comparing two variants; let them see both at once.

### Into the bag

- **Move:** pressing "add" sends a small stand-in for the product on a curved flight to wherever the bag lives on the page, getting smaller as it goes. The bag reacts when it lands and its count goes up with a little spring.
- **Why it works:** the path shows where the item went and teaches where the bag is; the bounce is the reward.
- **How to build it:** a curved path from the product to the bag, its control point above both ends so the copy lifts before it drops. The copy swells very slightly as it leaves, shrinks early to bag size, tilts a little mid-flight and fades just before arrival; the whole flight lasts about a second. The bag answers with a short wiggle and scale-up (around half a second) and the count badge pops with an overshoot; the button's text confirms for a couple of seconds; the bag's accessible label updates with the count.
- **Phone:** the same arc to the bag in the header or a bottom bar.
- **Motion level:** animated; reduced motion updates the badge and the label without the flight.
- **When not to use it:** frequent adds, where it becomes slow.

### Every colourway from one photograph

- **Move:** shoot each product once in white, and tint it in code for every colourway, keeping its real folds and shading.
- **Why it works:** a multiply blend keeps the photo's shadows on any colour; one photograph becomes every variant, always matching.
- **How to build it:** a colour layer masked by the product's cut-out, with the white photo above it in multiply blend. Darken the photo's light tones with a gamma curve (an exponent well above 1, tuned by eye) first, or the near-white folds disappear under multiply. A contrast filter does the opposite and washes them out.
- **Phone:** unchanged.
- **Motion level:** any.
- **When not to use it:** products with printed graphics, several materials, or where exact colour matters (paint, cosmetics). Only for colourways the client really sells.

### Mix and match

- **Move:** a two-part product (top and bottom, base and topping, box and ribbon) stacked in rows; on "next" the two rows part company: one row's piece exits left while the other's exits right, and each replacement enters from the side opposite its row's exit, rocking once as it comes to rest.
- **Why it works:** opposite directions say "two independent choices"; the rock at the end gives the pieces weight.
- **How to build it:** the old piece leaves fast with a tilt; the new one waits off-card until the old one has cleared, then swings in, overshoots slightly in position and angle, counters once and rests (around a second in all). Start the lower row a beat (about 0.1s) after the upper so the two read as separate. A dragged piece follows the finger and tilts in proportion; let go past a modest threshold (an eighth to a sixth of the width) to swap, otherwise it springs back.
- **Phone:** swipe each row on its own.
- **Motion level:** animated; subtle swaps instantly.
- **When not to use it:** products whose parts aren't sold or chosen separately.

### Build it yourself

- **Move:** the order form becomes a counter seen from above: ingredients or parts in trays, a container to fill. Pieces land where you drop them, and the finished order prints as a receipt, line by line.
- **Why it works:** the metaphor matches the real act, so no instructions are needed; the visitor's own gesture shows in the product; the receipt restates every choice in a familiar form, so the price feels checkable.
- **How to build it:** every pick-up works as press-drag-release *and* as click-to-pick, click-to-drop; Escape returns a held item. Order is enforced physically: something added too early flies back to its tray with a short message. Each tray's label shows its price and changes colour once used, so the trays double as a record. Full undo. Receipt lines print about a tenth of a second apart, and the total counts up in under half a second in tabular figures. Always offer a plain form alongside, with the same result.
- **Phone:** tap to pick, tap to place; trays as a scrolling strip under the container.
- **Motion level:** animated.
- **When not to use it:** products with no visual assembly; repeat customers who want speed.

### The name behind the product

- **Move:** the product's name, huge, sits behind the product with a gap between words where the product stands; every name is scaled to the same width so the composition never shifts as names change.
- **Why it works:** the name frames the object instead of competing with it; the product in front of the letters gives depth.
- **How to build it:** measure a reference name once fonts load; scale each name by min(1, reference width ÷ its width); recompute on resize. On change, the old letters sink under a mask quickly, one after another, and the new ones rise more slowly, so the exit takes about a third of the time of the entrance.
- **Motion level:** any; with none, names simply swap.
- **Phone:** a smaller name above the product rather than behind it if it would be cropped.
- **When not to use it:** long names; serious subjects.

### Still props, moving product

- **Move:** a few still props at the edges of the field (an ingredient, a utensil, a ribbon), a faint pattern on the colour and a soft vignette, with the moving product in the middle.
- **Why it works:** still props anchor the frame, so the moving product reads as moving relative to a table; shadows that don't rotate keep the light fixed.
- **How to build it:** keep the pattern faint (well under full strength) and the vignette clear over the middle half of the stage, darkening only toward the edges. Make each item's shadow a little wider than the item, scale it and its offset with the item's size, and never rotate it.
- **Phone:** fewer props, kept to the top and bottom edges so they don't crowd the product.
- **Motion level:** any; the props never move.
- **When not to use it:** products with no physical form; props become clutter.

### Idle demonstration

- **Move:** the stage demonstrates itself only when nobody is touching it: after about 3.5s of no input, it advances; any input resets the clock and pauses it.
- **Why it works:** it never moves the product out from under someone about to choose, yet still shows itself to a passive visitor.
- **How to build it:** check for idleness a few times a second; after several seconds without input, advance, and make each following wait a little shorter. Stop for good after a manual choice if the page is a shop. A visible pause control (`MOTION.md` principle 11). No autoplay under reduced motion.
- **Phone:** the same; any touch resets the clock.
- **Motion level:** subtle or animated.
- **When not to use it:** when the stage is the only way to find products; always offer a manual route too.

### Strips in when settled

- **Move:** a key picture arrives in horizontal strips, each band growing down from its own top edge like a print coming off a press, and only once the section has settled in view; then the subject slides a short way into its final framing.
- **Why it works:** the reveal happens when the visitor is actually looking, and the strips feel made rather than faded.
- **How to build it:** a repeating stripe mask whose solid part grows from nothing to the full band (bands of 40–80px), driven by an ease curve over about two thirds of a second; remove the mask when done. Trigger when the section's top has passed the upper fifth of the screen with its bottom still below, or when it is fully in view. Once only. Keep a flat colour field showing before the reveal so the space never looks broken.
- **Phone:** narrower bands; the same trigger.
- **Motion level:** subtle or animated; under reduced motion the picture is simply there.
- **When not to use it:** busy photographs without clean edges, where strips look like a glitch.

### One product, many poses

- **Move:** on a longer page about one product, the product stays in a fixed layer and takes a new pose in each section (lid off, turned, tipped), gliding between poses as the visitor scrolls. See "One product, posed per step" in `sections/08-how-it-works.md`.
- **Why it works in this style:** the cut-out object is the hero of every section, and each colour field becomes a new table it sits on.
- **Phone, motion level, when not:** as in that file.

## How it turns into slop

The stock version: candy gradients and floating blobs, a cartoon mascot, emoji in buttons, confetti on every click, every hover springy, a rainbow of colours that belong to nothing, bubble lettering, and "Yummy!" copy.

Checks:
- **Where does each colour come from?** Every field should be traceable to a product, flavour or the brand. A colour with no source is decoration.
- **Blobs and mascots.** Abstract blobs and generated characters are the rut, not the style.
- **Bounce budget.** Overshoot only on arrivals and confirmations. Interface responses (hover, menus) use the normal curves (`MOTION.md` principle 8).
- **Confetti.** Celebrate the real event (the order placed) once, with the product's own pieces if at all.
- **Can a parent buy quickly?** Behind the play, every product reachable by a plain list or button, with keyboard access and labels.
- **Invented game data.** Member points, ranks, "only 3 left", reviews with no source: invented proof.
- **Hijacked scrolling.** Wheel stepping through products is acceptable only on a one-screen stage; never on a long page, never on touch.
- **Cut-out edges.** Grey fringes and missing shadows make cut-outs look pasted; key and clean them (or ask for real alpha) and give every one a contact shadow.

## Phone

- **A portrait stage of its own:** product in the upper half, controls in the two bottom corners or a bottom sheet, the name above. Not the desktop stage shrunk.
- **Swipe is the main input,** with `touch-action: pan-y` so the page still scrolls; a 6px threshold separates swipe from tap.
- **Hover becomes tap:** hovering to preview becomes "tap to preview, tap again to open" (`TOUCH.md` §2). Custom cursors and pointer parallax are off on coarse pointers.
- **Buttons at 44px,** even when drawn as small game keys; invisible hit areas around thin chevrons.
- **The bag sits in reach:** a bottom bar with the current product and the add button, clear of the home indicator with safe-area padding.
- **Short landscape phones** keep the desktop composition at a shorter frame, cropping top and bottom rather than shrinking text.
- **Performance:** one sprite sheet, decoded before the entrance (with a failsafe); pause the turning tray when off screen or the tab is hidden.
- **Reduced motion:** no autoplay, no flights or wobbles; swaps are instant or a short fade, colour changes still happen, and every control still works.
- **Check 360, 390, 430 wide and landscape.**
