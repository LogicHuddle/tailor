# Gallery and portfolio

A gallery answers the visitor's fourth question, **"Why should I believe it?"** (`STRUCTURE.md` §1), with the second rung of the proof ladder: **real work** (§3). For a maker, a studio or a trade with visible output (an architect, a furniture maker, a tattoo artist, a cake maker, a landscape gardener), the body of work *is* the proof. Its jobs:

1. **Show how much work there is and what it's like,** in one glance.
2. **Keep one piece in front.** A wall of equal thumbnails gives the eye nowhere to land.
3. **Open a piece without losing your place.** In and back should feel like one movement.
4. **Work for scanners as well as explorers.** A plain, accessible list of the same work is always one step away.

The container can itself show craft (a studio that builds interactive work can browse like an instrument), but only when the work is visual and the container doesn't hide it.

Related files: Study: `studies/s04-detail-opens-from-item.md` (opening a piece out of the set and putting it back). Study: `studies/s08-range-ring-arc.md` (work standing on a ring or arc). Study: `studies/s10-walk-past-things.md` (work hung or stood on a display and walked past). Study: `studies/s12-shop-the-picture.md` (pins on a real photo, and in an enlarged view of it). Study: `studies/s19-wander-a-large-body.md` (a large body as one object, with its list, levels and loading budget). Study: `studies/s23-chapter-rail-one-stage.md` (a rail of chapters driving one stage).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| Results for clients that can be compared (outcomes, figures, places) | **Case cards with one grammar** |
| Mixed work with one clearly strongest piece, plus a steady stream | **A lead piece over an even grid** |
| Work of different shapes and scales (wide, tall, small, large) | **The mixed-span mosaic** |
| 10–30 items with a strong face each, in a brand with a physical or nostalgic world | **The shelf** |
| A small body of similar objects (bowls, chairs, rings) shown calmly | **The drum** |
| 12 or more images where the *amount* is the point, and the name should sit at the centre | **The whole body as one object** |
| A long stream of work to show fast in the first screens | **Counter-moving rows** |
| A studio whose opener should feel like a show, then settle for browsing | **Spectacle that lands in a grid** |
| A handful of chapters or collections, one image each | **The chapter list** |
| A personal site where the sections themselves can be objects in the client's world | **The site map as objects** |

**Starting values (s19):** for a body with no front spot, choose the form by count: a sphere of separate pieces for 12–35, a projected lattice for 40 to a few hundred, a path of 20–40 small tiles, a tunnel of 12–40 pictures made to link. Under about a dozen a body is sparse and shows its loop, and a row with a centre has a front spot: use a ring, a rail or the drum. Above a few hundred, lead with search and the list.

Variance and motion dials (`DIRECTIONS.md` §3) decide a lot here: the shelf, drum, object and spectacle layouts sit at motion 7 and above; case cards, lead-over-grid and chapter list work at any motion level.

## Layouts

### Case cards with one grammar

**What it is.** Every case is one card with the same slots in the same order: who it was for, what changed in one line, one to three figures, and an image of their real place or product. Because the structure never varies, the eye compares across cards without reading.

**Suits.** Agencies, consultancies, accountants, architects with measured outcomes, any service whose proof is "what changed for whom".

**Desktop.** Three or four cards in a row, equal width, scaled as one family. Mark the client's field with a small line symbol of their trade (a key for a locksmith, a wheat ear for a mill) rather than a logo you'd have to borrow. Keep one hue family with a different tone per card. Any card noticeably brighter than the rest reads as "recommended", so only do it if one case truly leads.

**Phone.** One column; the figures stay side by side on one line, with the outcome above them.

**Motion options.** *None:* hover lifts the card a few pixels. *Subtle:* cards rise one by one after a rule draws under the heading. *Animated:* each card's figures count to their real value as the card crosses the middle of the screen, and its photo uncovers from the bottom.

**When not.** Without real, permitted figures. Then use the same grammar with a quote in place of the numbers, or show the work itself.

### A lead piece over an even grid

**What it is.** One full-width split card (picture half, text half) for the strongest piece, above an even grid of smaller cards. Size does the ranking.

**Suits.** Practices with a flagship project, publishers, a cake maker's commission of the year.

**Desktop.** Two equal columns for the lead; author, date and category pinned to the bottom of the text column, so the meta lines up whatever the summary length. Give each category one fixed, deep colour used on every card (six categories at most, or colour stops being memorable).

**Phone.** One column; the lead keeps its picture first.

**Motion options.** *None:* hover zooms the picture slightly. *Subtle:* the lead's picture opens from a clip as it enters. *Animated:* the grid's rows slide in column by column, tied to scroll.

**When not.** When no piece is genuinely stronger. A fake "featured" slot teaches readers to ignore it.

### The mixed-span mosaic

**What it is.** A 12-column grid where pieces take alternating spans (7 and 5, then 5 and 7, sometimes one full-width), so work of different shapes sits naturally and the rhythm never repeats exactly.

**Suits.** Interior designers, illustrators, product studios, anyone whose work comes in mixed formats.

**Desktop.** Keep each piece's format (see Content rules). Unify varied images with one shared treatment only if the subject's world justifies it (a fine halftone for a print studio, nothing for a photographer).

**Phone.** One column in the original order; spans vanish, aspects stay.

**Motion options.** *None:* hover shows the title. *Subtle:* pictures uncover with a clip wipe whose direction alternates with the span. *Animated:* each row's two pieces move at slightly different scroll rates, so wide and narrow separate as you pass.

**When not.** Fewer than six pieces (it reads as a broken grid), or pieces that must be compared at equal size.

### The shelf

**What it is.** The work stands edge-on, like book spines, records or folders in a drawer, in one endless row. The active item is pulled out and turned to face the visitor while its neighbours part to make room. A variant bends the row into a shallow bowl that recedes: items shrink, darken, pack tighter and sink toward both edges, so the centre dominates and the rest read as "more behind".

**Suits.** Bookbinders, record labels, film-makers, archives, a jeweller's ring trays, any brand whose world has collections on shelves.

**Desktop.**
- Each item is a CSS 3D box with a narrow face and a wide face. One size variable drives every dimension.
- "Openness" for each item comes from its distance to the current position through a smooth step, so items passing the centre half-open on the way.
- Horizontal placement uses a smooth step too, so the open item pushes its neighbours apart by exactly half its extra width, with no jumps.
- In the bowl variant, scale falls with distance, and each item's screen position is the running sum of the scales of the items before it, so far items pack tighter exactly as they shrink.
- Shade the turning faces with a black overlay rather than a filter.

**Phone.** One size variable switches to a phone value (around 60% of the width, capped by the height). Arrows drop to the screen edges near the bottom; the detail view becomes one scrolling column with the image first.

**Motion options.** *None:* items switch instantly. *Subtle:* the spring (below) with short settle. *Animated:* scroll or drag moves the shelf; a ruler of years underneath shows where in the career you are.

**When not.** Work without a strong "face" image, archives that need search, or subjects where nostalgia feels wrong.

### The drum

**What it is.** A single column of square photos wrapped around a horizontal drum that turns with wheel, drag and arrow keys and loops forever. The front photo is flat and full size; the rest foreshorten away.

**Suits.** A small body of calm, similar objects: a furniture maker's chairs, a potter's bowls, a perfumer's bottles, a florist's arrangements.

**Desktop.** Ten to sixteen photos spaced evenly round a cylinder, the drum pushed back by its radius so the front photo is exactly 1:1 and pixel-sharp. Set the drum off-centre toward one side, with the name and a few links small in a corner. Captions sit *in* each photo's plane and tilt with it; draw them only on front-facing photos. Show a flat tile in the photos' average colour until each image arrives.

**Phone.** The drum centres and moves below a clean header so photos never pass behind text. Landscape phones keep the desktop layout.

**Motion options.** *None:* every input moves the drum instantly. *Subtle:* spring without overshoot. *Animated:* the drum starts a few items away from rest and glides in through the same spring, so the intro teaches how it moves.

**Starting values (s08):** start a ring or drum one to two slots short of its target, so the entrance sweeps about an eighth to a sixth of the circle (one slot on a ring of six to eight, two on a larger one); a critically damped spring takes the same time over either distance. Where the leaver goes over the top, its back shows in the gaps: mirror a back-facing picture so it stays upright and give it no caption, or cull it. On a phone, fit the drum by one factor, the smaller of the height fit and the width fit (the front item at about two-thirds of the width), and leave text at its own size. A column drum on a page that scrolls becomes a row round an upright axis.

**When not.** Work that must be compared side by side or read in detail. It takes the wheel, so it only suits a page that doesn't otherwise scroll.

### The whole body as one object

**What it is.** All the work arranged on one object (a sphere, a globe of tiles, a ring of hanging prints, a spiral flowing inward) that the visitor turns. The best version puts the client's name or line *inside* the object, at its centre, always facing the camera, so nearer pieces pass in front of it and farther ones behind.

**Suits.** Wedding and event photographers, illustrators, motion studios, a restaurant's dishes, a team's portraits: 12 or more images whose number is the point.

**Desktop.**
- Distribute items evenly (a golden-angle sphere spreads them without clumping), each facing outward or toward the camera.
- The central line sits a little in front of the centre and is counter-rotated by the inverse of the object's rotation every frame, so it stays square to the camera.
- Size the radius from the shorter screen side.
- Darken each piece by how far back it sits, with a flat black overlay, not a filter; very near pieces fade out before they hit the camera.
- Never let the camera pass through the object.
- Always offer a **grid toggle** that turns the object into a plain responsive grid; both open the same detail view.
- If the object needs a loader, tie its counter to real media readiness and time the intro's last beat to land as the work is ready, never on a fixed timer.

**Starting values (s19):** a radius of 35–45% of the shorter side: at 45% the silhouette is whole with a margin all round, at 35% a third of the height is left for a line of copy and a control row. Pieces cover 15–25% of the sphere (for twenty 3:2 pieces, a width of 0.38–0.48 of the radius): less reads as scattered dots, more and near pieces hide each other and the central line. Perspective about two and a half radii, four or more on phones, where the body already fills the width. Camera-facing pieces suit few, mixed or moving pieces; outward-facing ones suit many stills, and seen from behind are shaded near the ground or hidden so mirrored lettering is never read. Near pieces fade past 2.5–3 times their rest size. The central line is pushed forward by 0.55–0.65 of the radius, so about a fifth of the pieces pass in front, and is positioned by layout, since the script owns its transform. One study value beside the black overlay above, which stays the default on a dark ground: on a light page the overlay takes the ground colour, from 0.1–0.2 brightness at the back to 1 at the front, because distance in air looks like fading toward the background.

**Phone.** Drag to turn, with the axis lock below. Captions always visible in the grid. Fewer, smaller textures.

**Motion options.** *None:* the grid is the default view; the object is a still. *Subtle:* the object turns only from input, never by itself. *Animated:* a short scroll (the page only slightly taller than the screen) dollies gently toward the object and fades the line; no long dead scroll.

**When not.** Fewer than about 12 items, items that need reading (documents, menus), or a client whose visitors are mostly on old phones.

### Counter-moving rows

**What it is.** Two or three rows of work thumbnails that slide sideways as you scroll, neighbouring rows in opposite directions; or columns of tiles that drift vertically, neighbours opposite.

**Suits.** Studios and makers with a lot of output: a signwriter's boards, a tattoo artist's flash, an architecture practice's sites.

**Desktop.** Build as in "Scroll moment: rows that counter-move" below. Lazy-load tiles; flat brand-colour tiles between photos let the stream breathe.

**Phone.** One or two rows; the same scroll-linked offset works on touch.

**Motion options.** *None:* a static strip, scrollable sideways. *Subtle:* a slow constant drift, paused on hover and by a visible control. *Animated:* scroll drives the rows (reversible), and a drag can fling a row, which coasts and then rejoins the drift.

**When not.** Work that needs a close look; use this as an opener and link to a calmer index.

### Spectacle that lands in a grid

**What it is.** A pinned scroll scene where the work arrives as a show (a ribbon of previews sweeping around the viewer, a stack exploding outward), and each piece flies to a calm grid the moment it leaves the show. The screen is never empty between the two phases.

**Suits.** Studios that sell interactive or motion work and need the opener to prove it.

**Desktop.** One smoothed scroll value drives everything, so scrolling back reverses perfectly. Items travel along a fixed path at even speed (resample the curve by arc length). When an item seen from behind would show mirrored, flip its image so it is never reversed. Each item flies to its grid cell from its own side, with a slight tilt that flattens on landing.

**Phone.** Shorten the pinned track heavily, or skip the show and present the grid with a short scroll-linked arrival.

**Starting values (s19):** for six to twelve moving pieces, as many as the grid shows on one screen: at rest before any scroll, the name and line are whole and readable, the first pieces are already in view on the far run, and a scroll cue and the list control are on screen; the list control jumps straight to the grid. Far runs three to five times the near distance, a near pass that changes depth by under a third, pieces 1–2% of their width apart, each landing in 10–15% of the progress; geometry in `motion/pinned-scenes-and-scroll-stories.md` §8. Nothing is shown only in passing. Under reduced motion the ribbon is its grid at first paint, on a track of ordinary height.

**Motion options.** Animated only. Subtle and none: the grid.

**When not.** Fewer than about six pieces, non-visual work, and a track longer than the work deserves (several screens of scroll before the first close look is a lot to ask).

### The chapter list

**What it is.** A split panel: a list of collection or chapter names on one side (active bright, others dim, a small arrow on the active one) and one large image on the other that changes with the list.

**Suits.** Galleries, museums, a garden designer's seasons, a law firm's practice areas with one photograph each.

**Desktop.** List on the right reads like a table of contents; the image panel is fixed size so nothing shifts. Hover or focus previews; click opens.

**Phone.** The list becomes a horizontal chip row above the image, or a stack of full-width rows each with its image.

**Starting values (s23):** three to seven names, since over seven the list stops being a glance and becomes a menu. A two-digit index before each name gives the total and the order for free; on a phone it is the first thing dropped, and if the names still don't fit, shorten them rather than shrink the type. Where choosing a name changes the image, keep the rail and the image in one screen on a phone, since a tap that changes something out of view loses the move.

**Motion options.** *None:* instant swap. *Subtle:* crossfade with a slight scale settle. *Animated:* scroll steps through the chapters in a short pinned section.

**When not.** More than about seven chapters.

### The site map as objects

**What it is.** Each part of a personal site (about, work, process, contact) is an object from the client's world, laid out in one composition: seed packets in a tray for a garden designer, jars on a shelf for a preserves maker, drawers in a plan chest for an architect. Choosing one opens it and shows that section's real HTML content inside.

**Suits.** Personal portfolios where play is part of the pitch.

**Desktop.** Project the inside face of the opened object to the screen and fit an HTML card into that rectangle, so text stays crisp and selectable. Tune lighting so the rendered faces match the brand's flat colours. One open at a time; a click during an animation is held and only the latest one runs. A short on-screen hint says what to do and gets out of the way once something opens.

**Phone.** A separate portrait composition; every object at least 44px to tap.

**Motion options.** Animated only; subtle and none: a plain list of sections.

**When not.** Clients whose visitors arrive with an urgent task (an emergency plumber, a pharmacy); each opening animation costs seconds they don't have.

## Moves and moments

### One position, one spring, every input

- **Move:** every way of browsing (wheel, drag, arrow keys, tabs, clicks, swipes) only sets a target position; one spring moves the current position toward it.
- **Why it works:** all inputs feel the same and can interrupt each other; a multi-step jump glides through every item between.
- **How to build it:**
  - Frame-rate-independent easing: `current += (target − current) × (1 − e^(−k·dt))`. Use a gentle k (around 5) normally, a stiff one (around 15–20) while dragging. Clamp dt to about 50ms; snap when very close.
  - Or a critically damped spring (no overshoot) stepped in small sub-steps.
  - Wheel: use whichever axis delta is larger. Normalise line and page modes. Make one item of travel equal the on-screen distance to the next item, so wheel travel matches what you see.
  - Snap to the nearest item 150–250ms after the last wheel event.
  - On release, carry the velocity briefly and land on the item it would reach.
  - Loop endlessly by computing each item's place from its index relative to the current position, wrapped into ± half the count. Wrapping then happens off-screen.
- **Phone:** drag follows the finger 1:1 while down; momentum on release.
- **Motion level:** subtle or animated. Under reduced motion, the position jumps to the target.
- **When not to use it:** never; it is the base for every browser below.

### Drag that doesn't steal the page

- **Move:** a mouse or pen starts turning or dragging the piece the moment it presses. A finger is not taken at its word so quickly: the gallery holds off until the stroke has shown itself to be sideways, and gives anything else back to the page.
- **Why it works:** a 3D gallery or carousel that blocks vertical scrolling traps phone visitors.
- **How to build it:**
  - Decide once the finger has travelled far enough to show a direction, about 8–12px (less is noise, more feels unresponsive). If it has moved more down or up than across, with a small margin so a true diagonal still counts as a drag, release it to the page; if not, capture the pointer.
  - Remember which item was under the pointer at pointer-down, before capture retargets.
  - Count a click only within a few pixels of slop (about 6px for mouse, 12–14px for touch).
  - A drag suppresses the click it ends on.
- **Phone:** this *is* the phone version; `touch-action: pan-y` on the element (`TOUCH.md` §2).
- **Motion level:** subtle or animated.
- **When not to use it:** a full-screen piece that is the whole page may take all touch input, but say so in the brief.

### Open the piece from where it is

- **Move:** the detail view grows out of the clicked item's exact on-screen rectangle, and closing flies it back.
- **Why it works:** the visitor always knows where the piece came from and where it goes back to.
- **How to build it:**
  - Measure the item's rectangle (for a 3D item, its projected bounds).
  - Either animate the overlay's clip-path from an inset matching that rectangle to zero, or set the large view to the inverted translate and scale with transitions off, force a reflow, then clear it so it animates home.
  - Opening takes about 0.6–1s on a strong in-out curve; closing is a little shorter.
  - Open with the thumbnail the browser already holds, scaled up, and replace it with the large file when that has loaded. Number each open and let a finished load apply only if its number is still the current one, so a slow image from an earlier open cannot land in a later one.
  - Text lines then rise out of masks, staggered.
  - Escape closes the topmost layer first, then the next.
- **Starting values (s04):** fly the image the slot was already showing and swap the larger file in underneath after landing, once decoded, or an empty box crosses the screen. Scale by one ratio, never stretching, from the item's natural attachment (top if it hangs, base if it stands) so it grows the way it is held. For a tilted item, take the smallest upright rectangle around its drawn corners; layout size jumps in frame 0.
- **Starting values (s10):** from a display, the item flies from its exact rectangle in whichever view it showed, by move and scale only. The study times it by distance, 0.4–0.8 s, starting below the 0.6 s above for a short hop to a nearby box, because much quicker the item teleports and slower the visitor waits for what they asked for. Close is the same path a fifth to a quarter quicker. One sequence number guards every delayed step.
- **Starting values (s12):** when the enlarged view carries pins, start them when the enlarging move is about two-thirds done, so they land as the picture does, and take them all out together when it closes, since a pin on a moving picture points at the wrong place.
- **Starting values (s19):** inside a body, the rest dim to 15–30% while a piece is open, the low end on a dark ground and the high end on a light one, where a pale piece at 15% is gone, and they clear from behind the piece. The body stops turning while a piece is open. Caption and action arrive in the second half of the move.
- **Phone:** the detail becomes a full-screen sheet that grows from the tapped tile; a visible close button at the top and Escape for keyboards.
- **Motion level:** subtle (a short grow) or animated (with staged text). Reduced motion: the detail appears in place.
- **When not to use it:** detail pages that need their own URL. Pair the grow with real routing so Back works.

### The clicked one stays still

- **Move:** when a detail opens, the chosen item doesn't move. The rest of the set compresses toward it into a soft, blurred, faded stack, and the detail panel slides in beside it.
- **Why it works:** nobody loses what they clicked, and the set becomes a background instead of disappearing, so returning feels natural and browsing can continue.
- **How to build it:** pull the other items in to between a quarter and a half of their distance from the front, dim them to roughly half to two-thirds opacity, add a little blur and desaturation. Run this change slower than ordinary browsing (0.6–0.9s on a strong in-out). The panel enters from the side after a short delay; if it has image tabs, it reopens on the first one.
- **Starting values (s04):** run the close-up at one and a quarter to one and a half times a browsing step, so it is felt as a change of mode and not another step. Clip structural lines (a track, a shelf edge) so they end behind the stack.
- **Phone:** the stage keeps a cropped view of the front items; the detail panel moves into a normal section below, and opening scrolls to it smoothly.
- **Motion level:** animated (subtle: no blur, just a dim).
- **When not to use it:** when the detail needs a lot of text; the panel is narrow.

### Peek, then commit

- **Move:** pointing at a partly hidden item pulls it out a little (shifts forward, swings a few degrees, grows slightly, neighbours shift to make room); a click then runs the set until it arrives at the front.
- **Why it works:** a peek is cheap and reversible; separating looking from committing makes dense collections browsable.
- **How to build it:** hit-test in the composition's own coordinates (items themselves ignore pointer events), using each item's projected span with inset margins so overlapping edges pick the right item. The pull-out is a small offset, a few degrees of rotation around the item's own pivot, and a few percent of scale.
- **Starting values (s04):** the hover state takes a third to half a second, quick enough to keep up with a moving pointer and slow enough to see the turn. The hover-out boundary is the whole stage, not each item, so states don't flicker where edges overlap. On touch, the first tap looks and the second opens, and a hint says so.
- **Starting values (s08):** on a line of items, a click on a neighbour centres it and a click on the front item acts. Click targets follow each image's opaque bounds, because the front item's empty padding would otherwise swallow clicks aimed at its neighbours.
- **Starting values (s10):** on a display walked past, the first act faces the item and the second opens it, on touch as with a mouse.
- **Starting values (s12):** on a pinned picture, clear a hover highlight 80–120 ms after the pointer leaves, so crossing the gap between two rows doesn't flicker through "nothing". A highlight set by click, tap or focus is a choice and stays until another item is chosen, the visitor clicks elsewhere, or Esc.
- **Phone:** the first tap shows the pull-out, then the set steps to it a moment later. Teach this in a few words on screen (`TOUCH.md` §2).
- **Motion level:** subtle or animated.
- **When not to use it:** overlaps so dense that hit areas drop under 24px.

### Navigation that indicates, not filters

- **Move:** category tabs and a timeline show *where you are* in a continuous collection; clicking one jumps there instead of hiding everything else.
- **Why it works:** orientation without losing the whole body of work.
- **How to build it:**
  - **Tabs:** joined boxed tabs with a filled block behind them that slides and stretches to the active tab's width and position (about 0.5–0.6s). Jumps take the shortest way round the loop.
  - **Timeline:** a ruler of years under the work, with major and minor ticks and one dot that glides to the active item's year. The dot's year is interpolated from the continuous position; it jumps directly over long distances, and on the loop wrap it jumps at the halfway point rather than sweeping back across the ruler.
- **Phone:** hide every other year label; tabs become a scrollable chip row.
- **Motion level:** any.
- **When not to use it:** when visitors genuinely need to narrow the list. Then filter, and say how many are hidden.

### Pay only for what can be seen

- **Move:** decode and play only the pieces that are visible.
- **Why it works:** half of any 3D object faces away; offscreen tiles waste memory and battery.
- **How to build it:**
  - Every few hundred milliseconds, pause items facing away. Use hysteresis (pause below one threshold, resume above a slightly higher one) so they don't flicker. While one item is open, pause all the others.
  - In grids, lazy-load tiles within a screen or two below and less above. Grab a still frame from each video as its poster, and play only on hover. On touch, play the tile nearest the centre.
  - Downscale images once per breakpoint and share them between views.
  - Crop many small images from one sheet, trimming a few pixels inside each seam so neighbours don't bleed.
- **Starting values (s19):** for a body, a sheet cell is twice the largest size the piece is drawn and a sheet at most 4096px a side, the largest texture every phone accepts. Keep the first paint to six sheets or fewer, about what a browser fetches from one host in parallel, so they land in one round. Up to about 35 pieces, plain elements with 3D transforms are enough and keep each piece a real button; past that, draw to a canvas and let the list carry the semantics.
- **Phone:** fewer simultaneous videos (two or three), smaller sheets.
- **Motion level:** subtle or animated.
- **When not to use it:** never.

### A placeholder in the work's own tone

- **Move:** before each image arrives, show a flat tile in the average colour of the whole body of work (or of that image), not grey.
- **Why it works:** no flash of the wrong tone; the composition reads complete from the first frame.
- **How to build it:** compute the average colour at build time; set it as the tile's background. Skeleton shimmer only if the wait is likely to be long.
- **Phone:** the same.
- **Motion level:** any.
- **When not to use it:** never.

### A change that starts where you acted

- **Move:** when the main image changes, the new one spreads from the point that caused it (the clicked thumbnail, the button) with a soft edge, instead of a slideshow cut or a crossfade.
- **Why it works:** the change has a cause and a direction, so it feels made by the visitor and crafted.
- **How to build it:** a radial clip or mask growing from the click point to the farthest corner over 0.8–1.5s, soft-edged, in-out ease. A richer version distorts the edge with a turbulence filter so it spreads like ink or water (print, paper, textile brands). Let a change finish before the next starts; hover counts only after a short delay, a click at once.
- **Starting values (s04):** inside a detail, change views only once the new image has decoded, and go back to the first view on every open, never to the previous item's state.
- **Phone:** the tap point is the origin.
- **Motion level:** subtle or animated; reduced motion shows the new image directly.
- **When not to use it:** brands that should feel clean and digital (use a straight clip wipe).

### A frame that names the subject

- **Move:** decorate thumbnails with a frame borrowed from the client's world, so the frame itself says what the work is: crop marks for a printer, a stitched edge for a tailor, a mount with a deeper bottom margin for an artist, a stack of paper sheets peeking out behind each case for a consultancy's dossiers.
- **Why it works:** the container tells the story before any caption is read, and it signals "framed, clickable work".
- **How to build it:** pseudo-elements or a few absolutely positioned layers. On hover, a slow zoom (about 5–8% over half a second), a light veil, and one small sign that grows in (a plus, an arrow, "view"); for stacked sheets, the sheets fan out slightly as the card lifts.
- **Phone:** show the "view" sign by default or on first tap; never rely on hover (`TOUCH.md` §2).
- **Motion level:** any.
- **When not to use it:** when the frame means nothing in this client's world.

### Scroll moment: rows that counter-move

- **Move:** on scroll, neighbouring rows or columns of work slide in opposite directions.
- **Why it works:** it shows volume quickly; the opposed motion reads as a stream.
- **How to build it:** offset = (distance into the section + one viewport) × a factor of 0.2–0.4, opposite signs per row; items repeated enough to never show a gap; translate only. For drifting columns, end the entrance at exactly the cruising speed of the loop so the hand-off from intro to drift has no hitch.
- **Phone:** unchanged.
- **Motion level:** animated (subtle: slow drift with a pause control).
- **When not to use it:** pieces that need a close look.

### Scroll moment: the grid assembles

- **Move:** as the section scrolls in, its pieces arrive at their cells from the direction of their side of the grid (top row from above, outer columns from the sides), each landing with a slight bow that flattens.
- **Why it works:** the grid reads as a set laid out for the visitor, not a pile that faded in.
- **How to build it:** each item gets its own window of section progress (staggered by distance from the centre); translate from 20–40% of a cell away and a few degrees of tilt to rest, on an ease-out. Finished by the time the section is about two-thirds up the screen, so the grid is complete while it's still in view.
- **Phone:** one column: items rise from below in turn with smaller distances.
- **Motion level:** animated; subtle: one rise for the whole grid.
- **When not to use it:** grids of more than about 12 items in view at once; assemble the first row and let the rest be still.

### Scroll moment: a block wave on hover and on pass

- **Move:** a grid of small blocks in the brand's colour washes diagonally across a picture to cover it (hover on desktop, scroll position on phones), then clears from the opposite corner, revealing the title.
- **Why it works:** a clear, rhythmic "this is selectable" that can also mark the current piece in a scroll.
- **How to build it:** a coarse grid of blocks (around a hundred), each scaling and fading in over a fraction of a second; delay grows with row plus column, a few tens of milliseconds per step, and the exit runs faster than the entry. The title sits above the blocks.
- **Phone:** drive the wave from the card's scroll progress as it crosses the middle of the screen.
- **Motion level:** subtle or animated.
- **When not to use it:** calm or luxury brands; it reads as technical.

## Content rules

- **Real work only,** with permission. No mock-ups standing in for commissions, no "concept" pieces presented as client jobs.
- **Never crop a piece's format** to suit a layout when the format matters (a landscape film stays landscape).
- **Captions:** title, client or place, year, one line of what was done. Up to about 15 words. Outcomes and figures only from `facts.json`.
- **Counts are real.** "Selected works" with a real count, or no count.
- **A plain list of everything,** reachable by keyboard and screen reader, for every playful browser: a visually hidden list of buttons that triggers the same logic, or the grid toggle. Text drawn into canvases is mirrored in HTML.
- **Every piece has a way in and out:** focusable, with a visible focus state, Escape to close, Back to return.
- **Leave out:** hover-only titles, a "load more" that hides most of the work, invented client logos, award counts the client can't document.

## How it turns into slop

The stock version: a three-column grid of identical rounded thumbnails fading up on entry, with a dark overlay and a hover title that never shows on a phone. Or the opposite: a self-spinning 3D gallery that steals the wheel and the phone's scroll, hides every caption, and has no list view.

Checks:
- **Can a phone visitor scroll past it** without the gallery grabbing the gesture?
- **Is there a list view** that a keyboard and a screen reader can use?
- **Does anything move by itself** for longer than 5 seconds without a pause control?
- **Open and close five pieces quickly.** Does the view always land where it came from, with no stale image?
- **Count hover-only information.** None of it may be essential.
- **Is the container saying something about this client,** or would it hold any studio's work equally well?
- **Load it throttled.** No grey boxes, no layout shift, no empty faces on the first turn.
