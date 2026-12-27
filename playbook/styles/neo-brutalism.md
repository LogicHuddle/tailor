# Neo-brutalism

Neo-brutalism shows how the page is made and does not soften it. Structure stays visible: the grid, the rules between things, the labels that name what each part is. Contrast comes from turning black into white, not from shadows, glows or gradients. The style says "nothing here is hiding", which is why it suits clients whose work is direct and whose buyers distrust polish. Done well it is calm and severe, closer to an engineering drawing or a pressing plant's spec sheet than to a party. Done badly it is the stock kit of yellow boxes, thick black borders and hard offset shadows, which is one of the looks generated pages fall into whatever the subject (`DIRECTIONS.md` §1). This file is about the first kind.

## Suits, and why

- **Engineering, fabrication and hardware firms.** Their buyers read drawings and spec sheets. Exposed structure reads as competence, not decoration.
- **Record labels, editions and collector products.** A catalogue format (numbered parts, ruled tables, exact counts) signals that the thing is serious and finite.
- **Streetwear and fashion drops.** Black and white inversion over footage gives an identity without a colour, so the clothes keep the attention.
- **Architecture and building studios.** Raw material honesty is already their language.
- **Professional services for a creative or street-culture audience.** A lawyer or accountant for musicians, artists or skaters can speak their visual language and still be clear about the service.
- **Independent publishers and printers.** The page can look like a proof sheet because that is what they make.

## Avoid when

- The buyer needs reassurance before anything else: care, health, family law, grief, children.
- The client's brand is soft (rounded faces, pastel or warm colour) and no rebrand was asked for. Hard edges fight the brand instead of using it.
- The page is long reading. Severe contrast and heavy rules tire the eye over many screens.
- Nobody can say what structure is being exposed. Without that, borders and labels are costume.
- The brief left the look open and nothing in the client's world asks for it: then it is the generated default, not a decision.

## Ranges

| Dial | Range in this style |
|---|---|
| **Colour** | Mostly two values: ink and ground, often near-black and an off-white. At most one signal colour, used on the one action or one status. Inversion (whole sections flipping black/white) is the main colour event. |
| **Type** | One family carried by weight, or a grotesque plus a monospace used only for real data (part numbers, dimensions, dates). Heavy and very light weights side by side for contrast of roles (a statement at 200–300 weight beside links at 600–700). A single weight across the whole page also works when the brand is strict. |
| **Layout** | Visible grid, square corners, hairline or 1–2px rules between cells. Asymmetric fractional columns: one wide cell beside several narrow ones, the wide one about as wide as the narrow ones together. Edge-to-edge elements: a nav that fills the width, a wordmark that touches both margins. |
| **Imagery** | Documentary photography, cut-outs on flat ground, or footage with strong contrast. Grain is fine where the world is printed. No soft-focus lifestyle shots. |
| **Depth** | Flat by default. Depth comes from overlap and from sheets sliding over sheets, not from shadows. A hard offset shadow appears only on a pressed control, and only if the client's world genuinely uses that look. |
| **Motion level** | Any. Subtle: inversions and rules that draw. Animated: sheets that cover scenes, grids that breathe with scroll, objects that dock onto the layout. What moves is structure (panels, rules, cells), rarely decoration. |

## Keeping the client's brand in this style

- **Their colour becomes the signal.** Keep ink and ground neutral and give the brand colour one job: the action, or the active state. A brand blue on a black-and-white page is louder than it ever was on a blue page.
- **If their brand is already dark or monochrome,** inversion is free: their two colours are the two values.
- **Their typeface stays.** Neo-brutalism is about setting, not a particular face. Push their face to its extremes (lightest and heaviest weights, tight tracking at display sizes) rather than swapping it for a condensed grotesque.
- **A rounded brand face can still work** if the layout carries the hardness: square cells, rules, edge-to-edge setting. Don't force square corners onto a logo.
- **Inversion blend modes eat brand colour.** If the client's logo must stay in its colour, don't put it under a difference or exclusion blend; keep it on a solid plate instead.

## Signature moves

### One inversion rule for all fixed interface

- **Move:** Every fixed element (logo, nav, captions, a price, the cursor) is drawn in white with a difference or exclusion blend, so it turns black over white areas and white over dark ones. The page can pass from footage to a black section to a white one without restyling anything.
- **Why it works:** One rule gives contrast on every background, and the inversion itself becomes part of the identity: the visitor sees the interface react to what passes under it.
- **How to build it:** Fixed overlay layers with `mix-blend-mode: difference` (or `exclusion`), `pointer-events: none` on the layer and `auto` on each real control. Test over the mid-tones of the footage: a 50% grey background inverts to 50% grey and the text vanishes. Grade or choose footage that sits well away from middle grey behind the UI, and measure contrast at the worst frame (`COLOR.md` step 6). Overlays can enter in a short stagger (0, 150, 300, 450ms, a 12px rise over 0.6s).
- **Phone:** Works unchanged; it costs nothing. Drop any custom cursor. Keep tap targets at 44px even though the visual is small.
- **Motion level:** All three. With motion off the rule still works because it is static.
- **When not to use it:** Coloured brands whose logo must keep its colour; footage dominated by mid-greys; text longer than a label (blended body text is tiring).

### The sheet that covers the scene

- **Move:** Instead of scrolling past the hero, a solid panel slides up over it during the first screen of scroll. The next content scrolls inside that panel. The page feels like sheets stacked on a table.
- **Why it works:** The hero is covered, not left behind, so there is no seam and no "where did it go". It also tells the visitor the mood has changed from show to information.
- **How to build it:** The hero is fixed or sticky. The panel starts at `translateY(100vh)` and maps linearly to 0 across the first 100vh of scroll (scroll is the easing). Once the panel covers the hero, hide the hero's video and pause it, which saves the phone's battery. Give the panel a hard top edge (no radius, no shadow) for this style; a soft upward shadow belongs to calmer styles.
- **Phone:** Shorten the cover distance to 60–80svh. Use native scroll; never a smooth-scroll library on touch (`TOUCH.md` §3).
- **Motion level:** Subtle and animated. Reduced motion: the panel simply follows the hero in normal flow.
- **When not to use it:** When the hero holds the action and visitors need to return to it often.

### The gallery wall that breathes

- **Move:** A sparse grid that places one item per row in a stepping column pattern, with a second item every third row. Each item grows from small as it enters the screen and shrinks as it leaves the top.
- **Why it works:** Empty cells give each product the space of a gallery wall. Growing and shrinking ties a breathing rhythm directly to the visitor's scroll.
- **How to build it:** Two, three or four columns by width; cells at 2:3. Column for row r is `(2r + r mod 2) mod columns`, and the extra item goes two columns over. Scale each frame is the smaller of an entering value (grows to 1 over the bottom 60% of the viewport) and an exiting value (shrinks over the top 40%). Set the transform origin toward the page centre (left-half items from their bottom-right corner, right-half from bottom-left) so items grow inward. Compute in the single loop, not in scroll handlers.
- **Phone:** One column, items alternating left and right inside it so the stepping still reads. Reduce the scale range (0.85 to 1) so text in captions never drops below 12px.
- **Motion level:** Animated. Reduced motion: all items at full scale, the stepped layout kept.
- **When not to use it:** Catalogues where people compare many items quickly. This is for a curated few.

### The catalogue of facts

- **Move:** State the client's facts the way a manufacturer or archive would: huge numerals with short labels, ruled spec tables, a part or reference number with a copy button, a segmented control to switch between sets of details.
- **Why it works:** The format itself signals seriousness. A ruled table says "measured", and the visitor trusts it more than a paragraph.
- **How to build it:** Numerals at display size with `tabular-nums`; a count-up from zero over about 1.5s on a quartic ease-out, only for a real figure and only once. Table rows separated by 1px rules; labels in the body face, values right-aligned. The copy button changes its label to "Copied" for about 1.6s and announces it in a polite live region. The segmented control's active slab slides in about 0.3s on an in-out curve.
- **Phone:** Tables become stacked label/value pairs with the rule kept between pairs. The copy button stays a 44px target.
- **Motion level:** Subtle (count-up, slab slide) or none.
- **When not to use it:** When the client's facts are few or soft. Never fill a spec table with invented numbers; leave the format for another style instead.

### Objects that dock onto the layout

- **Move:** The client's real physical parts (the pieces in a kit, the components of a machine, the items in an edition) travel with scroll and come to rest on parts of the page itself, each landing somewhere that says what the part is for: beside the control that buys it, in the table cell that describes it, in a gap the layout has left open for it. The 3D layer and the grid become one system.
- **Why it works:** Assembling the product in front of the visitor explains what is in it and how many better than a list, and objects that land on real cells prove the grid is load-bearing, which is the whole claim of this style.
- **How to build it:** The layout owns the destinations. Leave an empty, sized box wherever something will land, and read its rectangle from the live page, again after fonts load and on resize. Then choose how the object is drawn.
  - *Flat cut-outs* in a fixed layer above the page, moved and scaled to each box, are enough when the object only travels. If it must seem to go into something pictured, land it exactly on the same object in the picture and let the picture take over.
  - *A drawn 3D object* needs the scene and the page on one ruler: set the camera so one scene unit covers one CSS pixel at the object's depth (`studies/s07-product-scroll-story.md`), and a box's rectangle is then a position in the scene.
  - Either way, each section has a 0–1 progress and each object its own window inside it, so they land in turn and never all at once. Paths curve. Draw only while scroll, resize or smoothing is changing something. Pin only the sections that need the time (`MOTION.md` principle 16), never the hero.
- **Phone:** On a phone, or where the drawn layer can't run, show the assembled state as a still image or plain layout; no pinning. The table and action bar stay as real HTML.
- **Motion level:** Animated only. Reduced motion: the finished, docked arrangement as a still.
- **When not to use it:** Services or products with no physical parts; budgets or audiences on low-end phones; when the layout has nowhere meaningful for the objects to land.

### A metaphor from another trade, made into one object

- **Move:** Express a dry service through one physical object from a trade the audience knows, and put the service's promise on the object itself. A surveyor's spirit level for a bookkeeper who "keeps the books level"; a stamped shipping crate for a removals planner who "packs your year".
- **Why it works:** The pun carries the positioning in one image, and using the audience's own visual language says "we get you" without saying it.
- **How to build it:** A background surface, then the object as a transparent cut-out, then the promise set along the object's surface (SVG text on a path for curved faces, a grain filter if it should look painted or printed). Put the title between layers (wall, back of the object, title, front of the object) so the type sits inside the scene. If the object hangs, give it the physics of hanging: the pointer draws it a short way off its rest position (tens of pixels at most, and less up and down than side to side, since a hung thing swings more easily than it lifts), and it leans a few degrees about the point it hangs from. Smooth the motion with an exponential ease that does not depend on frame rate, time constant 0.1–0.25 s as in `motion/product-in-motion.md`; with the pointer gone it settles back to hanging straight.
- **Phone:** No pointer physics. The object sits still, shown whole, with the title stacked above it and the promise readable at 16px or more.
- **Motion level:** Subtle (the pull and tilt) or none. Reduced motion: no pull, no entrance.
- **When not to use it:** Buyers who expect sober reassurance; metaphors that need explaining; any object whose movement would look silly (a face, a logo).

### The nav that fills the width

- **Move:** Spread the nav from edge to edge with thin rules between items that stretch to fill the gaps, like a poster's header line.
- **Why it works:** It treats the nav as part of the composition, not a toolbar parked in a corner.
- **How to build it:** A flex row with each rule as a flexible element at about 1.4px; links at their natural width. Hover dims other items to 70% or underlines the active one; keep the change under 150ms. A variant for a compact nav: one solid black slab sits behind the active link and slides to the hovered one (about 0.25s on the in-out curve), so the nav shows where you are without colour.
- **Phone:** The row wraps into two compact rows or becomes a menu sheet. Never shrink the text below 14px to keep it on one line.
- **Motion level:** None needed.
- **When not to use it:** More than five or six links.

### One thing said loudly at the end

- **Move:** the footer gives most of its room to a single block and lets everything else be small. What that block holds depends on what someone at the bottom of this page still needs:
  - **the way to act,** when the page sells one thing: the phone number or the button's words at headline size;
  - **where and when,** for a place people visit: the address and today's hours, set like a door sign;
  - **what this is,** in one plain sentence, when visitors arrive from a search and skip to the end;
  - **the name,** when the page is about recognition (a band, a label, a festival).
- **Why it works:** this style is honest about what matters by making it big. A footer of equal columns gives the least useful link the same weight as the phone number.
- **How to build it:** one block, one heavy border or one slab of colour, and the links in a plain list beside or under it. The big text is live text sized to its box, checked with the longest real value (a long address, "Closed until Tuesday"). Hours come from the client's real times and say so when they are closed. Don't repeat the hero's words; by here the visitor has read them.
- **Phone:** the loud block comes first and is a link where it can be (`tel:`, a map). Links follow in one or two columns at 44px each.
- **Motion level:** any; it needs none. A press on the block can use the style's hard-shadow press.
- **When not to use it:** when two of these matter equally. Then use "The directory" in `sections/18-footer.md`.

### Texture made of the client's own words

- **Move:** The background texture is set from the page's own text, not from an abstract pattern: a faint field of the client's words, broken and spaced like a worn printout, a proof sheet or a rubbed transfer. Where the motion level allows, the field parts for the pointer and closes again behind it.
- **Why it works:** Texture made of the brand's language says something even at a glance, and it costs no image. A field that parts and heals gives the pointer a visible wake without adding an object to the page.
- **How to build it:** Build the lines from the page's real copy with a fixed seed, so the field is the same on every load: uneven lengths, indents and gaps, some characters missing, broken enough that nobody tries to read it. Keep it at low contrast so it never competes with real copy, and hide it from assistive tech. As a still, that is the whole build. To let it answer a fine pointer, draw each character on a canvas as a point with a home position and use `motion/pointer-reactive.md`, "A shy crowd": characters near the pointer move aside, most strongly up close, and come home on a soft, well-damped spring. A change of colour on the displaced characters shows the wake. Stop the loop whenever every character is home or the field is out of view, and start it again on the next pointer move.
- **Phone:** A static render of the field, no simulation.
- **Motion level:** Animated. Reduced motion: static.
- **When not to use it:** Text-heavy pages; any section where the faint text could be mistaken for content.

## How it turns into slop

The stock version: a saturated yellow or pink ground, black boxes with 3–4px borders, the same 6px hard offset shadow under every card, a heavy condensed display face shouting single words, stickers rotated at 4°, mono caps labels on everything, and an arrow on every button. It can be guessed from the word "brutalist" alone, which is the test for a default.

Checks:

- **Name the structure.** For every border and rule, say what boundary it shows. If the answer is "it looks brutalist", remove it.
- **Count the hard shadows.** More than one kind of element carrying an offset shadow is the kit, not a design.
- **Mono labels carry data.** Every monospace label must hold a real number, code, date or measurement (`TYPE.md`). "SERVICES" in tracked mono caps is a tell.
- **Small text floor.** Severe styles drift toward 9–10px legal lines and captions. Nothing under 12px.
- **Inversion contrast.** Check blended text over the worst frame of footage and over every section colour.
- **Reduced motion covers ambient strips.** Drifting textures and tickers stop.
- **Real proof only.** Big numerals invite invented counts. If the client has no figures, use the catalogue format for real specs or drop it.
- **The subject test.** Swap in a bakery's copy. If the page still works unchanged, the structure came from a kit, not from the client.

## Phone

- Keep the hardness in layout, not in size: square cells, full-width rules and edge-to-edge type survive on a phone; a four-column grid does not. Go to one column, keep the rules between items.
- Inversions and sheet covers work well on touch because they are scroll-linked. Pointer effects (physics, scattering text, custom cursors) are dropped, and each gets a still frame that stands on its own.
- Wordmarks that fill the width must be short enough to stay readable at 360px.
- Check at 360, 390 and 430 wide and in landscape: an edge-to-edge nav and a giant footer wordmark are the first things to overflow sideways.
