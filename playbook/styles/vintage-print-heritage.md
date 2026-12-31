# Vintage print and heritage

The page borrows the authority of old printed things: the natural-history plate, the museum label, the mail-order catalogue, the engraved letterhead, the field notebook, the film print with its edge markings. Its tools are paper with grain, one or two inks, engraved or hatched line, halftone dots, hairline rules, catalogue numbers, scale bars and dotted leaders. The interface is printed onto the sheet, not floated above it.

Its idea is that conventions carry trust. A scale bar under an object says "measured". A catalogue number says "kept and recorded". A double rule says "set by someone careful". Used straight, these conventions make a small business look established and a playful subject charming. Used as costume, they make a page look dusty or fake-old.

Related files: Study: `studies/s21-specimen-label.md` (the specimen label in depth: sizes, the scale bar, the period strip and the record's motion).

## Suits, and why

- **Heritage and long-established businesses** (a family seed merchant, an old bookshop, a cooperage, a tailor with a century behind it). The print traditions are their own history.
- **Collections and archives** (a small museum, a rare-plant nursery, a record shop, a vintage furniture dealer). Specimen plates and catalogue entries are how collections have always been shown.
- **Craft and repair trades** (a clock repairer, a letterpress studio, a bicycle restorer). Engraving and technical plates show understanding of the mechanism.
- **Outdoor, map and place brands** (a walking guide, a regional tourism board, a harbour). Field notes and maps are their native documents.
- **Software that wants calm and authority** (a planning tool, an archive service). A printed sign-off can make a digital product feel considered.

## Avoid when

- **The brand is young, fast or technology-led and doesn't want to look old.** Borrowed age reads as costume.
- **The client has no real history or collection,** and the style would imply one. Don't print "Est. 1890" on a two-year-old company.
- **Consumer products that need warmth in the chrome itself.** Scholarly framing can feel cold; keep it to one section.
- **Mass catalogues needing filters and search above all.** Print conventions slow scanning; use them in detail views.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Paper grounds (warm white, oatmeal, grey board; or dark board for a night archive), one deep ink for text, and one spot colour used sparingly (a red, a green, a blue the client owns). Colours as printed inks: flat, slightly muted. Shadows store their colour as a triplet so they can be used at any alpha in light and dark themes. |
| **Type** | Three voices for three kinds of information: a monospace for metadata (catalogue numbers, counts, scale, dates), a high-contrast optical-size serif for names and headings (Fraunces, Newsreader, Libre Caslon, Playfair at display sizes), a plain sans or book serif for body. Secondary names (a Latin name, a model number) set inside the heading, smaller, italic and muted. |
| **Layout** | The plate: a framed stage with the object, an information card beside it, a sidebar index. The catalogue: one item at a time, a caption under it in museum-label form. Hairline rules, double rules, dotted leaders; tiny radii (0–3px). |
| **Imagery** | Engravings and hatched line drawings, real photographs printed as film prints (thick bottom border, caption like an edge marking), halftone screens, real maps built from real data. Illustration rendered on white and multiplied onto paper so it prints into the page. |
| **Depth** | Almost none: paper on paper. Grain over everything, contact shadows on objects, a deep soft shadow only under the active item. No glass, no glow, no gradients beyond the paper's own. |
| **Motion level** | None, subtle or animated. *What moves:* lines drawing themselves, ink spreading, items turned like cards on a shelf, a dot gliding along a ruler, halftone breathing. Reveals by mask, clip and scale, like printing or uncovering, rather than opacity fades. |

## Keeping the client's brand in this style

- **The brand colour is the spot colour.** One ink, used for the active state, the scale bar marker, the selected tab and the main action.
- **The brand's serif or sans takes the role that matches it** (names and headings if it is a display face, body if it is a text face); add a monospace only for real metadata.
- **The logo prints in ink,** flat, on the paper. If the brand has an old seal or engraving, use it; don't invent one.
- **The brand's real history goes in the details:** real founding date, real catalogue numbering, real place names. Never invented "since" dates or archive numbers.
- **If the brand is modern,** take the structure (plates, labels, rules) and leave the age (sepia, grain, worn edges) out.

## Signature moves

### The specimen plate

- **Move:** dress the item view as a printed plate: thin corner brackets framing the stage, a scale bar with a real size under the object, catalogue numbers on the index tabs, a double hairline rule inside the information card, tiny radii, and plain scholarly copy.
- **Why it works:** the conventions of natural-history and museum publishing signal rigour. A playful subject treated with a straight face becomes more charming; a serious one becomes trustworthy.
- **How to build it:** four small L-shaped brackets inset in the stage corners; a short open-top bracket bar over the scale text, set in mono; the card's double rule from two inset box-shadows (a few pixels of the card colour, then one pixel of the line colour); a thin accent bar under the selected tab scaling in from zero over a third of a second; the current nav item marked by a thin inset left bar.
- **Starting values (s21):** bracket arms of 12–16px, about 2–3% of the stage's shorter side, inset 8–12px; longer arms read as a camera viewfinder. The double rule's gap is three to five times the line's thickness: under three, edge and line fuse into one grey band; over five, the inner line reads as a second box. Compute the scale bar from the picture (screen pixels per real unit = drawn extent ÷ real extent), choosing 1, 2 or 5 times a power of ten in the client's unit so the bar lands at 48–120px: shorter crowds the number, longer competes with the object. Re-measure when the stage resizes or the image loads.
- **Phone:** the plate stacks: stage first, the card as a bottom sheet; brackets scale down; the scale bar stays.
- **Motion level:** none or subtle.
- **When not to use it:** brands that need warmth in the chrome itself; it can read as dusty for everyday consumer products.

### The object on an uncropped stage

- **Move:** when the item is a 3D model or a large cut-out, it is drawn on one canvas over the whole first screen, framed so its centre renders at the stage's centre, so turning or zooming it never gets clipped by the panels.
- **Why it works:** the familiar catalogue structure frames the object as a thing to study, and the uncropped canvas lets it break the grid when the visitor looks closer.
- **How to build it:** the canvas sits over the page with pointer events off; the stage element underneath takes input. Use the camera's view offset to put the model's origin at the stage centre without perspective skew. Target radius from the stage's size; camera distance from radius and zoom; ease all three. Normalise every model to the same bounding sphere so any item fits the same frame. Offer every way to handle it: drag with inertia, wheel and pinch zoom (clamped), a small rail of buttons (zoom, focus, turn a quarter, turn a full circle), reset on double-click, arrow keys on the focused stage. A hint that disappears for good after the first interaction. When switching items, the outgoing one shrinks away on an ease-in for a little over half the swap, the incoming grows in on an ease-out with a slight overshoot, the ground shadow narrowing and returning, and the direction follows the order of the index tabs.
- **Phone:** no page-level scroll capture: the stage is a clear block with `touch-action` set only on it; the card becomes a bottom sheet with safe-area padding; side index tabs become a row of cards.
- **Motion level:** subtle or animated. Reduced motion: idle sway off, switches instant.
- **When not to use it:** objects with no meaningful 3D form; when a photograph shows more. Keep model files small (a few megabytes); a heavy model fails the phone.

### Three voices for three kinds of fact

- **Move:** monospace for metadata, a display serif for names, a plain face for prose; secondary names inside the heading, small, italic and muted; fact lists as rows with a dotted leader to a right-aligned value, like a table of contents.
- **Why it works:** the type itself says what kind of information each line is; the eye learns it in one look.
- **How to build it:** the dotted leader is a flex-grow pseudo-element with a dotted bottom border, nudged up a few pixels to sit on the baseline. Mono only where the content is genuinely data.
- **Starting values (s21):** three sizes only. Labels and metadata at a 12px minimum (desktop and phone); values at 13–15px, a step heavier than body text; the name at 3–4.5× the value size, so it is plainly the entry's title. The secondary name at a third to two-fifths of the name's size: smaller and it is lost, larger and the entry has two titles. Leader rows sit half to three-quarters of the text size apart, the tight end for six rows, the loose end for three. A gap shorter than about four characters has nothing for a leader to carry the eye across, so that row goes without one.
- **Phone:** the same; values may drop below labels under 360.
- **Motion level:** none.
- **When not to use it:** when there is no real metadata; mono labels on everything is a generated-look tell.

### An era bar

- **Move:** a small proportional timeline in the information card (centuries, decades, the years of a career, the seasons of a harvest), with an accent marker for the item's period and its date as a label.
- **Why it works:** a visual range is faster to grasp than a number and adds context without paragraphs.
- **How to build it:** grid columns in fr units proportional to each segment's length; the marker's left and width as percentages of the whole span, with a minimum width so a single date stays visible; the label anchors left when the marker is in the first half and right otherwise, so it never runs off.
- **Starting values (s21):** the bar about half as tall as the label text, thick enough to hold a fill and thin enough to stay a rule; the marker in the accent at about twice the bar's height, so it breaks the bar's edge and is found at once. A segment must be at least as wide as its own name set beneath it; where one is narrower, show a plainly marked broken axis or state the date in words. Never even out the segments quietly.
- **Phone:** full width under the name.
- **Motion level:** subtle: the marker slides to the new item's period on change.
- **When not to use it:** items without meaningful dates.

### A ruler along the bottom

- **Move:** a ruler spanning the whole collection (years, sizes, distances), with ticks and one dot that glides to the active item's value; clicking the ruler jumps to the nearest item.
- **Why it works:** it places each item in the whole at a glance and doubles as navigation.
- **How to build it:** ticks at even intervals with longer labelled ticks every few; the dot eases to its target; click position converts to a value and finds the nearest item.
- **Starting values (s21):** tall ticks at every fifth or tenth unit, about twice the height of the small ones, with numerals under the tall ticks only. The dot closes most of the gap in about a fifth of a second, quick enough to feel tied to the browsing and slow enough to be seen moving; past about a sixth of the span it cuts, since a long sweep draws the eye from the thing. The pressable strip meets the 44px touch floor though the line is a hairline, and it is a second route after the set's own list or arrows.
- **Phone:** the ruler shortens to the visible range around the current item and scrolls with it.
- **Motion level:** subtle.
- **When not to use it:** collections with no ordered value.

### Printed onto the paper

- **Move:** illustration or footage is rendered on pure white and blended with multiply onto the paper-coloured page, so white vanishes and the ink stays crisp.
- **Why it works:** the drawing and the page read as one printed sheet, with no rectangle edges.
- **How to build it:** `mix-blend-mode: multiply` on the image or video; `isolation: isolate` on its section to contain the blend. Prepare assets on true white.
- **Phone:** the same; check that the paper colour is identical behind it.
- **Motion level:** any; a multiplied video loop or a scroll-mapped frame sequence for animated pages.
- **When not to use it:** dark pages or full-colour footage; multiply only removes white.

### Grain over everything

- **Move:** a fine paper grain lies over the whole page, above the content and below overlays, so objects and text pick it up too.
- **Why it works:** shared grain makes separate images and type sit on one sheet.
- **How to build it:** a small SVG noise tile (a couple of hundred pixels), mapped to a warm grey at low alpha, multiplied at about half opacity; `pointer-events: none`. Keep it off body text if it lowers contrast.
- **Phone:** the same tile; it costs almost nothing.
- **Motion level:** none. Never animate grain on a calm page.
- **When not to use it:** brands that want a clean modern print look.

### Boxed labels as the whole vocabulary

- **Move:** small-caps labels in thin boxes are the interface: tabs, tags, buttons, captions, all the same kind of box.
- **Why it works:** one repeated printed element reads like a catalogue; there is no generic UI to give the page away.
- **How to build it:** a one-pixel border, a fixed height around 20–24px, small caps or caps with modest tracking. Tabs can be joined so neighbours share a border, with one filled block behind them that slides to the active tab's position and width. Tap targets padded to 44px around the box on touch without growing the box.
- **Phone:** the same, with padding.
- **Motion level:** none or subtle.
- **When not to use it:** long labels.

### Film prints and edge markings

- **Move:** photographs shown as prints: a thin border with a thicker bottom edge, a slight tilt on hover, and a caption styled like a film edge marking or a museum label (title in the spot colour, a short rule, then "year, place").
- **Why it works:** the photograph becomes an object with a provenance.
- **How to build it:** padding with a deeper bottom; a few degrees of tilt on hover (fine pointer only); the caption in mono at a small size, at least 12px.
- **Phone:** no tilt; prints in a single column or a horizontal snap row.
- **Motion level:** subtle.
- **When not to use it:** when the photographs are product shots that need to be large and clean.

### Reveals by ink, not by fade

- **Move:** opacity is not used to bring anything on. Things arrive the way print does, by being uncovered, laid down or grown: a moving mask, a clipped edge, a change of size. The main image inks itself in from a handful of rough-edged patches that widen until they join. A caption enters through a masked line from the side the visitor is heading towards, pushing the previous caption out of the opposite side.
- **Why it works:** opacity fades look like screens; masks and spreading ink look like printing.
- **How to build it:** the patches are a few radial masks with roughened edges, each growing until they overlap, about a second in all; caption swaps through an overflow-hidden line, around two thirds of a second, fast flips letting the in-between titles roll through.
- **Phone:** the same.
- **Motion level:** subtle or animated. Reduced motion: the ink reveal is started in the past so it shows complete; swaps instant.
- **When not to use it:** content that must appear without any delay.

### A map built from real data

- **Move:** a line map of the client's place (a valley, a coastline, a city's streets), built from real geographic data, that works as the menu: regions, dots and a text list are three linked controls for the same choice.
- **Why it works:** precision reads as credibility; a map drawn from data is honest in a way a traced illustration isn't.
- **How to build it:** project real public geodata with a fitted projection, simplify lightly, drop tiny islands; lines about 1.5px with non-scaling stroke; lines draw themselves on load (path length normalised, dash offset from 1 to 0, staggered). Hover or focus on any of the three controls highlights the same region.
- **Phone:** the region list becomes a horizontal chip row that keeps the active chip in view; the map sits above.
- **Motion level:** subtle or animated.
- **When not to use it:** clients without a meaningful geography.

### Halftone that breathes

- **Move:** a field of halftone dots behind a closing section or a large heading, dense in one region and sparse elsewhere, each dot breathing at its own pace.
- **Why it works:** halftone is the texture of print; slow individual breathing makes it feel alive without demanding attention.
- **How to build it:** a canvas grid; stable per-dot random values for speed and phase; dot size from a slow wave scaled by a density gradient; colour from the paper and ink palette (`sections/18-footer.md`, "The living ground").
- **Phone:** fewer, larger dots; pause off screen.
- **Motion level:** subtle or animated. Reduced motion: a still halftone.
- **When not to use it:** pages that must stay quiet and fast on low-power devices.

### Spines on a shelf

- **Move:** a collection shown edge-on, like books, records or tapes on a shelf; the active item is pulled out and turned to face the visitor, and its neighbours part to make room. Or the row bends into a shallow bowl that recedes, items shrinking and packing tighter toward both edges.
- **Why it works:** a shelf fits many items in one row and the turn-out is the browse. A receding bowl shows the whole collection with one in focus.
- **How to build it:** one continuous position drives every item's pose from its distance to the current item (`motion/carousels-and-sliders.md`). For the bowl, space items by the integral of their scale so they pack tighter exactly as they shrink. One wide flat elliptical shadow on the floor under the whole row; a deep soft shadow only under the active face. Index tabs show which category the current item is in rather than filtering.
- **Phone:** fewer items visible; swipe steps one; the detail opens as a full-screen sheet.
- **Motion level:** subtle or animated.
- **When not to use it:** collections that must be searched rather than browsed; give a list view as well.

## How it turns into slop

- **The stock version:** a sepia page with a coffee-stain texture, a fake wax seal, "Est. 18—" in a blackletter face, torn-paper edges between every section, typewriter body text and invented catalogue numbers on things that were never catalogued. Age as costume.
- **Other tells:** mono labels on everything (`DIRECTIONS.md` §1, the broadsheet-hairline look); engraving-style illustrations generated with inconsistent line work; grain so heavy body text fails contrast; a scale bar with no real size.
- **Checks that catch it:**
  - Is every number (dates, catalogue numbers, sizes) real and from the client?
  - Does each convention (bracket, rule, leader, scale bar) carry information? Remove the ones that don't.
  - Is mono used only for real metadata?
  - Does the body text pass contrast on the paper, with grain on?
  - Would the client recognise the print tradition as theirs, or is it borrowed from another trade?
  - Is there a modern, usable path (search, list, plain contact) alongside the printed charm?

## Phone

- **Plates stack:** object stage first, the information card as a bottom sheet, the index as a horizontal row.
- **3D or large objects** get a clear stage with its own touch handling; the page still scrolls around it.
- **Maps become map plus chip row;** shelves step by swipe.
- **Grain and multiply blends cost nothing;** canvases (halftone, maps drawing) pause off screen.
- **Starting values (s21):** a specimen label orders as the thing, the entry head, the period strip, then the rows, since the strip is the fastest fact on a phone screen. The scale is recomputed for the phone picture, not scaled, and checked against the 48–120px window again. No fact is ever dropped: if a row doesn't fit, the layout changes, not the content.
- **Check at 360, 390, 430 and landscape:** mono metadata at 12px or more, boxed labels padded to 44px targets, no sideways scroll from rulers or shelves.
