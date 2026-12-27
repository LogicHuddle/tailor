# Bauhaus and geometric construction

This style builds the page from a few elementary forms (bar, circle, square, diagonal) and one strong axis, and lets the visitor watch it being built. Things are assembled, not decorated: a mark comes together from its parts, a title is fitted to its box like a beam to a gap, and two blocks sit mirrored on the line that runs through the picture. Colour is a signal, usually one colour on one thing. The style fits any client whose work is making, assembling or ordering things, because the page acts out that work. It fails when the shapes are wallpaper: primary-colour circles and triangles that don't construct anything.

## Suits, and why

- **Engineering, robotics and manufacturing.** Assembly in mechanical order is what they do; a mark that builds itself is a small demonstration.
- **Architects, builders and furniture makers.** Construction, axis and proportion are their own vocabulary.
- **Museums, schools and cultural institutions.** Label formats, fitted wordmarks and a strict grid carry authority without decoration.
- **Logistics and infrastructure.** A route, a rail, a runway or a conveyor gives a natural axis to compose on.
- **Print, sign and type studios.** The poster is their product.
- **History and explainer features.** Pieces assembling on scroll turn a "how it came to be" story into something the visitor does.

## Avoid when

- The client's appeal is warmth, softness or care. Geometry reads cold on a nursery or a hospice.
- The content is long or changes often. Fitted titles and fixed compositions are hand-tuned per string.
- The client's name is long. Constructed and fitted wordmarks need three to eight letters.
- The brand has no parts to assemble and no line to compose on. Then the construction is pretend.

## Ranges

| Dial | Range in this style |
|---|---|
| **Colour** | One saturated field with ink, or a neutral ground (off-white, never pure white) with ink and one signal colour on one element. Colour flips between sections (light to dark, field to ink) mark a change of subject. |
| **Type** | Geometric or engineered sans, often heavy and condensed for titles, with a light or italic partner for one line of contrast. Titles fitted to exact boxes. Small labels only for real metadata (dates, counts, dimensions). A quiet alternative to a colour accent in a headline: set the lead half of the phrase in full ink and the context half lighter, without changing weight (keep the lighter part above contrast minimums, `COLOR.md`). |
| **Layout** | One axis or a three-point layout (top-left, centre, bottom-right). Symmetric and mirrored compositions. Fractional columns for label bars. Side rails only where there is a real sequence to count. |
| **Imagery** | Flat vector parts, cut-out objects, top-down footage with a strong line, paper grain over flat colour. |
| **Depth** | Layers rather than shadows: title between background and figure. A faint blurred halo behind the composition at most. A thin light-and-dark text shadow can give poster type a printed edge on saturated fields. |
| **Motion level** | Subtle to animated. What moves is construction: parts seating, strokes rising, lines drawing, pieces assembling with scroll. The background never animates. |

## Keeping the client's brand in this style

- **Their mark is the thing to construct.** If the logo is made of separable parts, assemble it. If it isn't, assemble something else from their world (a product, a building section, a route) and leave the logo alone.
- **Their colour is the signal or the field.** A brand with one strong colour can be the whole field with ink on it; a brand with several gives one to the signal job and keeps the rest out of the hero.
- **Their typeface is fitted, not replaced.** Fitting works with any face whose caps are sturdy. Measure the cap height of their face rather than assuming one.
- **Don't impose primary red, yellow and blue.** Construction is the style; the primaries are just one historical palette.

## Signature moves

### Assembly in mechanical order

- **Move:** Split the emblem or object into its real parts. Each part arrives from the direction it would naturally come from and seats into place in the order a builder would fit it: whatever sits behind first, then the supports, then the main face, with fine details last.
- **Why it works:** It reads as assembly, so a brand about building acts out its subject instead of stating it. Mirrored parts arriving in mirrored directions give symmetry and weight.
- **How to build it:** Each vector part gets its own transform origin at its centre. Offsets stay small, a few percent of the mark's width with a degree or so of turn and a start scale just under 1, so each part seats and none of them flies. Each part takes a scene-length move on the arrival curve (`MOTION.md` principle 8), and the start times are spread over about the first half of the whole sequence in assembly order, details fading in last, all inside the page-load budget (`MOTION.md` principle 6). The background never moves. Give the vector a title and description; hide purely decorative lines from assistive tech. To replay correctly after back/forward navigation, clone the node and re-add the entering class rather than cache-busting.
- **Phone:** Same sequence; offsets scaled to the smaller mark.
- **Motion level:** Subtle (it plays once). Reduced motion: the final state immediately.
- **When not to use it:** Marks that aren't made of parts; brands where a playful entrance is wrong.

### The subject built by scroll

- **Move:** The subject assembles piece by piece as the visitor scrolls, each piece growing from its own anchor point, while the view slowly pushes in. Scrolling back takes it apart.
- **Why it works:** The visitor performs the transformation, and because it reverses, it feels like a toy the visitor can play with. It fits any before and after: a bare plot becoming a garden, a bike built up from its frame, an empty shopfront being fitted out.
- **How to build it:** All pieces cut from one drawing, aligned to the base layer, stacked in a fixed order and placed in percentages of the stage. Progress runs over roughly the first half to two-thirds of a screen, after a small dead zone so the first flick doesn't start it, and is lerped toward its target each frame. Give each piece its own window about a third of the range wide, overlapping its neighbours, with later pieces starting later; it snaps to full opacity at the start of its window, then scales from a small start scale (non-uniform is fine, narrow and short) to 1 with ease-out-cubic, or with a back-out overshoot for pieces that should shoot up. The view pushes in a little (about a quarter to a third larger) and rises slightly on an in-out curve.
- **Phone:** Same mapping over a shorter scroll distance (about 40% of a screen). The figure anchors to the bottom of a taller stage.
- **Motion level:** Animated. Reduced motion: the finished, assembled state.
- **When not to use it:** Without art drawn for it; when the starting state is unflattering.

### The constructed wordmark

- **Move:** Draw a short name as full-width geometric polygons (verticals, diagonals, crossbars) and build it on load stroke by stroke, each piece rising from below while the whole mark settles from slightly large to its final size.
- **Why it works:** The name becomes architecture, and assembling it says "constructed" for any builder, engineer or institution.
- **How to build it:** One inline vector spanning the content width. Each polygon rises about 120 units over 1.2s on an expo-out curve, 60ms apart; the parent scales from 1.03 to 1. Delay heavy media until the name has landed (around 2–3s), and fade it in rather than letting it pop.
- **Phone:** Same mark at full width; keep it short enough that it doesn't push the action below the first screen.
- **Motion level:** Subtle.
- **When not to use it:** Names longer than about four letters; when the first screen must carry a lot.

### One axis through the picture

- **Move:** Find the strongest line in the image (a road, a rail, a column, a horizon seen from above) and compose everything on it: the title centred above, a small mark on the line, two blocks mirrored either side, each aligned toward the axis.
- **Why it works:** The image's own geometry becomes the page's spine, and blocks facing the axis read like signs flanking a road. Aligning text toward the axis keeps the gap between them clean.
- **How to build it:** On a fixed stage that scales as one picture, the left block's right edge and the right block's left edge sit the same distance from the centre. Icons sit on the inner edges. On portrait tablets a three-column grid (`1fr / rail / 1fr`) keeps the mirror, with the rail clamped between about 120px and a quarter of the width.
- **Phone:** The blocks stack but keep their mirrored alignment (first right-aligned, second left-aligned) and inner-edge icons. Don't centre them; that loses the axis.
- **Motion level:** Subtle: blocks drift inward toward the axis on entrance (±12px), a mark scales in on the line. None also works.
- **When not to use it:** Images with no central line; more than two points to make.

### The three-point poster

- **Move:** Three anchors and nothing else: name top-left, emblem or object centre, one line bottom-right. The screen doesn't scroll.
- **Why it works:** Three points make a diagonal the eye travels, which is the oldest poster layout there is, and the emptiness between them is the composition.
- **How to build it:** Size from the viewport and choose layouts by aspect ratio, not width: portrait (emblem centred, larger type), near-square (type sized by the larger of width and height units, emblem bounded by height), tablets restoring the corners, short landscape phones capped by height. Tune values so nothing jumps at the boundaries. Pin `html`, `body` and the stage to the dynamic viewport height on phones and turn off overscroll, so a "no scroll" screen doesn't scroll anyway. Bold upright name against a light italic line gives contrast between the two text anchors.
- **Phone:** Portrait composition: emblem centred, name above, line below, all inside the safe area.
- **Motion level:** Subtle: the top line wipes up out of its clip, the bottom one wipes down out of its clip, so both move toward the centre; an edge line grows from the top.
- **When not to use it:** As a whole page. It is a splash or a single section, and it still needs the one action somewhere visible.

### Titles fitted to their box

- **Move:** Each title line fills an exact box: the capitals fill its height and the line fills its width. A figure stands in front.
- **Why it works:** Edge-to-edge type reads as a block of architecture, and the figure in front gives depth.
- **How to build it:** Measure the face's cap height on a canvas and set the size so caps fill the box; force the width with SVG text length or by fitting the size to the measured width. Lines rise out of masks from just below them (timings in `motion/text-reveals.md`). Keep a real heading in the markup with the plain text. Hand-tuned display lines only hold if the font renders the same everywhere: override the font's ascent, descent and line-gap metrics in its font declaration, and turn off kerning and ligatures on those lines, so the fallback and the real face sit in the same place.
- **Phone:** Refit per line at the phone width; two lines rather than one cramped line.
- **Motion level:** Subtle.
- **When not to use it:** Text that changes or is translated; wide faces that distort when stretched.

### The label as decoration

- **Move:** Borrow the museum label: name, date, dimensions, a short description, set in a bar of fractional columns under the title, or on a specimen card beside the object.
- **Why it works:** Facts become the decoration, and the format signals rigour. It transfers to product specs, property listings and menu items.
- **How to build it:** Columns such as 15% / 5% / 30% / 5% / 15%, with the narrow columns holding arrows or rules. Small text at 12px or more; rebreak the description for desktop and phone rather than letting it wrap. Only real facts.
- **Phone:** The bar becomes a stacked list; arrows go.
- **Motion level:** None or subtle.
- **When not to use it:** Brands that need warmth first; too many small labels.

### The colour flip for facts

- **Move:** After the hero, the page flips to the inverse colours and shows a mark beside a short grid of label and value pairs, then one statement set large.
- **Why it works:** The flip says "now the facts". Short values read like a museum label.
- **How to build it:** A small label over a heavy condensed value, two or three columns. The statement card can carry a 1px border with small circles centred on its corners, a crafted detail that belongs to the geometric vocabulary.
- **Phone:** Two columns of facts, statement below.
- **Motion level:** Subtle to animated: the ground flips as the section crosses the middle of the screen; on an animated website, values can rise column by column to show grouping.
- **When not to use it:** Without real, checkable facts.

### A light room into a dark one

- **Move:** A large cut-out object from a dark section rises up and overlaps the light section above it, so the boundary disappears.
- **Why it works:** The two sections read as one space, and the colour change feels like walking into a darker gallery.
- **How to build it:** The object is positioned at the top of the dark section and moves up as it enters view (from about −65% to −78% of its own height, with a fade); the section above reserves a spacer for it.
- **Phone:** Scale the object down (it should not exceed about 120% of the width) and shorten the spacer.
- **Motion level:** Subtle to animated. Reduced motion: placed at its final position.
- **When not to use it:** Without a clean transparent cut-out.

## How it turns into slop

The stock version: red, yellow and blue circles, squares and triangles scattered as wallpaper; a "Bauhaus" display face as costume; thick black bars that divide nothing; a side rail of rotated text and "01 / 05" counters on a page with no sequence. It looks like a poster print sold in a museum shop, and it would fit any client.

Checks:

- **What is being constructed?** Name the parts and the order they go together. If nothing assembles, the shapes are decoration.
- **Where is the axis?** Name the line the composition hangs on. If there isn't one, the layout is just centred.
- **One signal colour,** on one element. A second saturated colour must have its own job.
- **Rails and counters only for real sequences** (real chapters, real steps). Rotated vertical text without a reason is a generated-page tell.
- **Small text floor.** Label bars drift to 10px; nothing under 12px.
- **The background never animates.** Construction happens in the foreground.
- **The subject test.** Swap the client: if the same shapes would serve a bakery and a bank, they came from the style, not the client.

## Phone

- Compositions recompose by aspect ratio: three-point posters become portrait stacks; mirrored blocks stack but keep their mirrored alignment.
- Fitted titles are refitted at the phone width, not shrunk; two lines beat one cramped line.
- Scroll-built assemblies run over a shorter distance (about half the desktop scroll) and anchor the figure to the bottom of the screen.
- Pin no-scroll screens to the dynamic viewport height and check landscape at 568×320 and 812×375: three-point layouts collide first there.
- Check at 360, 390 and 430 wide and in landscape.
