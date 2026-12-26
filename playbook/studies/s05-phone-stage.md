# s05: A one-screen stage on phones

## 1. The idea

The phone gets its own drawing of the stage, so the visitor meets the same object, the same name and the same action at thumb size and never suspects that a wider version exists.

## 2. How the parts fit

A composed one-screen stage (a product on its name, a poster with corner anchors, a picture under a headline) is a set of exact relationships. On a phone it survives only if eight parts are each decided on purpose.

- **The shape test** picks which drawing to show. It reads the window's shape and height, not just its width.
- **The portrait frame** is a second authored composition with its own unit and its own placements.
- **Two units** separate the scene, which may scale freely, from the words and controls, which may not.
- **The vertical budget** says what must fit in the visible height, what flexes and what gives way first.
- **The order** puts the object, the price and the action first, whatever side they sat on at desktop.
- **The short-landscape tier** handles a phone on its side, which is neither the desktop nor the portrait case.
- **The height rules** decide when the stage re-measures and whether the page is allowed to scroll.
- **The picture rule,** for a stage that is a picture with words on it, fixes for each drawing where the subject sits, where the words rest and where the shade falls.

What breaks when a part is missing: without the shape test, an upright tablet and a split desktop window get a miniature desktop. Without a portrait frame, the phone gets either that miniature or a pile of blocks with no composition. Without two units, labels shrink with the picture until they can't be read or tapped. Without a budget, the stage is drawn for the device's height and the action sits under the browser bar. Without the order rule, the phone shows mood first and the action a screen later. Without the landscape tier, a rotated phone shows the whole stage in about 350px of height, with everything at well under half size. Without height rules, the stage twitches every time the address bar moves, or scrolls by a few pixels when it claims not to. Without the picture rule, the crop that fills a tall window loses the subject and leaves the headline on the busiest part of the image.

This study is about the stage's layout across phone shapes. The variant switch, the re-tint and the buying feedback that run inside the stage are in `s01-variant-stage-retint.md`; where the two meet, this study gives the layout and s01 gives the motion. A stage with no product (a place, a person, a service shown by one true picture) uses the same eight parts, with the picture's subject in the object's role. How the picture arrives is in `s02-media-hero-arrival.md`. It also covers the wide drawing's edge cases (short, squarish and very wide windows), which the same measurements find.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Choose the frame by shape and height, with width as only one of three triggers | What fails is a relationship, not a device. A landscape frame fitted into a tall window spends most of the screen on empty ground, whatever the window's width. Testing shape catches the tablet held upright, the split window and the foldable that a width test lets through. |
| Draw a second frame for portrait; don't transform the first | A landscape composition reads left to right and a portrait one reads top to bottom. The same objects need a different arrangement to keep the same hierarchy: the object grows, side blocks move above or below, a long row wraps into a grid. Scaling keeps positions and loses the hierarchy. |
| The scene scales by one unit; words and controls have a second unit with pixel floors | Overlaps need one shared ratio or they drift. Reading and tapping need absolute size, because a thumb and an eye don't scale with the window. Two units let each have what it needs. A picture behind the words scales to cover, and words resting on a patch of it follow its scale. |
| Plan for the visible height with bars showing, anchor the portrait frame to the top and let slack collect in named gaps | The first thing a visitor sees is the short viewport. If the action only fits in the tall one, it is hidden at exactly the moment the page makes its first impression. The bottom edge is also the one that moves as browser bars show and hide. A top-anchored frame keeps the name and object still while the bottom absorbs the change; centring makes everything shift by half of every change. |
| Size the object first and let the copy take what remains; what must leave goes one layer at a time, each at its own measured width | The object is the idea, and it is the part that looks wrong when squeezed. Copy can wrap, shorten or drop a line; a product at half size is a different composition. One rule then holds from the shortest phone to the tallest, with no per-phone cases to maintain. On a picture stage the subject is kept in view first, and the words take the quiet ground left. One cut for everything removes layers at the width where the first one fails, so each layer has its own measured exit, and the relationship that identifies the composition has none. |
| Put the object, the price and the action in the first screen, in that order, whatever the desktop side | Desktop can show mood and offer side by side. A phone shows one after the other, so order is the hierarchy. The visitor who came to act shouldn't have to scroll past atmosphere to find the button. |
| Floors are part of the composition, and each tier is drawn at its floors | When a floor takes over, that text stops shrinking while everything round it continues. A layout drawn only at the design size then collides. Drawing each tier at its smallest case shows which rows must wrap or move. |
| A phone on its side gets its own tier: crop or re-arrange, never shrink | Height is the scarce dimension there. Losing a strip of ground at top and bottom costs nothing; losing a third of the type size costs the words. |
| Decide once whether the stage is fixed or flows, and build that fully | A fixed stage that scrolls a little reads as broken, and so does a flowing page with scroll captured. Each has its own unit, its own input rules and its own height rules; mixing them gives the faults of each. |
| Re-measure only when the shape has really changed | The address bar sliding away is not a resize the visitor made. Re-laying out a composed scene under their finger looks like a bug and restarts any entrance in progress. |
| Hidden things are placed from the real screen edges, not from the frame | A fitted frame leaves bands outside it on tall or wide screens. An object parked just outside the frame is still on screen there. Measuring from the true edge keeps every entrance and exit honest on every shape. |
| On a picture stage, the crop, the words' place and the shade are one decision, taken again for each drawing | A cover crop moves the subject and the bright areas whenever the shape changes. Words that were on quiet ground land on detail, and a shade aimed for one crop dims the wrong part of the next. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved for a reason. Where a value is already in `TOUCH.md`, this study points to it and adds how to use it. Rules marked "(study rule)" are this study's own reasoning from the mechanism, not a measured habit.

### Choosing the frame

- **Three triggers, any one is enough:** the window is narrower than the landscape drawing can bear; it is clearly taller than wide; or it is a short landscape. The shape and short-height thresholds are in `TOUCH.md` §6. The first catches phones, the second upright tablets and split windows at any width, the third rotated phones.
- **The width trigger is found, not chosen.** Take the smallest label in the landscape frame and work out where it meets its floor: design width × floor ÷ label size. A 16-unit label on a 1440-wide frame reaches a 12px floor near 1080px. Below that the label holds its size while its neighbours keep shrinking. Narrow the window further until the first pair touches, and put the trigger a little above that width. A stage with few labels switches late; one with a headline, paragraph and button beside the object switches early.
- **The shape trigger carries no width limit.** An upright tablet is wide enough to pass any width test, and it would get the landscape frame fitted by width with a third of the screen empty above and below.
- **Make neighbouring tiers agree at their boundary.** Work out each size at the exact aspect where two tiers meet and adjust the coefficients until the two rules return the same number (a width-based size on one side, a height-based one on the other). Crossing the line then re-arranges the drawing without any visible step in scale.
- **Fit the wide drawing by its occupied band.** When the outer columns of the landscape frame hold only ground, divide the width by the band the composition occupies, not by the frame: unit = the smaller of height ÷ frame height and width ÷ band width. In a window squarer than the frame, the content keeps its size and the empty margins leave past the sides, so the smallest label meets its floor later and the wide drawing serves more shapes. The width trigger at the top of this group then uses the band's width, not the frame's. Keep the phone's side margin between the band and the screen edge. This is the sideways twin of the rotated-phone crop in "A phone on its side".
- **Input switches are separate from layout switches.** Whether the nav collapses and whether hover exists follow the pointer type (`TOUCH.md` §1); whether the frame changes follows shape. A zoomed browser on a laptop has few pixels and a mouse. A large tablet has many pixels and no hover.
- **In script, choose the drawing by the unit it would get.** Take the widest drawing whose unit in this window stays at or above floor ÷ the smallest label's drawn size (a 16-unit label on a 12px floor gives 0.75). This is the width trigger above as a ratio, and it covers height too, since each unit carries its height cap. Record the tier's name on the root, for each drawing's rules to select on.

### The portrait frame and its unit

- **Reference width about 390,** as in `sections/05-hero-composition-and-scaling.md`. One unit is then close to one real pixel on most phones, so the drawing can be judged at true size.
- **Reference height = the visible-height budget in `TOUCH.md` §4,** not the device height. The must-fit set is drawn to fill that frame exactly, and the unit is the smaller of width ÷ reference width and visible height ÷ reference height. On a taller phone the extra height is slack for the named gaps; on a shorter one the unit drops and the floors take over.
- **Width-only unit when the page flows.** Height no longer limits the frame, so nothing shrinks on a short phone.
- **Top-anchored, centred sideways.** Chrome that must line up with the frame is placed by arithmetic (half the viewport minus half the frame), not by a centring transform, because the entrance will want that transform (s01, "Intro").
- **Chrome stops growing at the ceiling s01 gives** (about a quarter above design size). A phone frame fitted to a tablet would otherwise double every control, and the page reads as a zoomed phone app. The scene may go on growing.
- **Cap the unit at design size when the frame holds only words and controls.** A covering picture fills the window by itself, and larger words only take more of it.
- **Band the mid frame's unit (study rule).** Its lower bound is the floor ratio above. Its upper bound starts at about 1.1–1.2: lower when the stage carries a paragraph, whose lines grow too long to read as a caption, higher for a few large words.
- **Upright tablet as a third drawing (study rule).** It starts where the chrome ceiling is reached, since from there the phone drawing only gains empty margin. Its reference width is the narrowest width at which the desktop arrangement fits at its floors: add up the widest row at floor sizes, plus margins. This mid frame puts corner anchors back in their corners and unwraps grids into rows. A single centred object doesn't need it; it keeps the phone frame with capped chrome.
- **Spread before the mid frame takes over.** On a wide portrait window the phone frame leaves side bands. Move objects outward from the centre line in proportion to the spare width, keeping the phone's side margin. Stop when the gap between neighbours reaches about one object's width (study rule): past that, proximity no longer groups them and the scene reads as scattered.

### What pins to the screen and what stays in the frame

- **Pinned to the real edges, plus safe-area insets:** anything the thumb must find in the same place every time (nav, bag, the action bar). A control that travels with a fitted frame ends up mid-screen on a tall phone and under a notch on a wide one.
- **In the frame, on the scene unit:** anything whose meaning is its position against the object (the name, the shadow, a label beside the product, arrows under it). These must keep their overlap or alignment, so they share the object's ratio.
- **Pinned things may still align to the frame's width** by arithmetic, so the nav's edges and the scene's edges agree on a wide window.
- **Guard the name against the nav.** The name's top is the larger of its drawn position and the nav's bottom plus a clearance equal to the nav's own vertical padding (study rule: the gap then looks like part of the nav's rhythm). When the nav wraps to a second row, the name moves down and takes the object with it, so the overlap is unchanged and the slack absorbs the shift.

### What leaves and what stays

- **Each layer leaves at its own width.** Rank the layers by what the visitor loses without them. The claim and the action never leave. Whatever has a complete substitute goes soonest (a nav, since a menu keeps every link). Whatever only this drawing can show stays longest. Between them, each layer goes at the width where its own labels meet a neighbour or their floors. Each width is found by its failing measurement (`sections/05-hero-composition-and-scaling.md`, "Breakpoints where something measurably fails"), and the shrink order before any exit is in the same file ("Shrink in steps before changing layout").
- **A layer that takes no room stays.** Anything drawn behind the content costs no width, so no tier has a reason to remove it.
- **The identifying relationship stays.** Name the one relationship that makes this composition itself (two figures kept on one line, blocks that face a centre line, one shared left edge) and keep it in every tier, changing what surrounds it. Blocks that faced a line in the picture still face it when stacked; centring them cuts the layout loose from the picture. If only shrinking keeps it, the display part shrinks on the scene unit while its labels are re-set on the floored unit.
- **One side margin per tier (study rule on the values).** Everything that touches a side edge starts from the same margin, top row to bottom row. A drawing with few elements has little else to show it was composed. Start at 24px on a phone, the least `sections/05-hero-composition-and-scaling.md` allows before a margin counts as failing, and let it grow at about 5% of the width capped at 48px, so it stays a similar share of the screen.

### Object, name and overlap

- **Object width.** Alone, it takes the share s01 gives for a phone. With a neighbour or secondary object in its row, about two-thirds of the width, so a cropped edge of the neighbour shows on each side and says there is more. Two-thirds is also the minimum in every case, because below it the object is no longer wider than everything else on the screen put together and stops reading as the subject.
- **Object height on the screen.** In the upper two-fifths when labels, the action and the name stack beneath it, because the stack needs the lower part. Centred in what the bar leaves when only a pinned bar follows.
- **The name is re-fitted, not scaled:** to the phone's width less its side margins, measured again with the real font after it loads (`sections/05-hero-composition-and-scaling.md`, "Fit a wordmark to an exact width"). The object overlaps it by the proportion s01 gives.
- **A name split in two** keeps one word behind the object and one in front. Anchor each word to the edge it hugs, so words of different lengths can't leave the frame, and keep each no wider than about half the frame, so the object's middle stays clear between them.
- **Re-derive the floor line and shadow in the portrait frame.** The contact shadow keeps its s01 proportions and is placed from the portrait floor line, on the scene unit. A shadow left on the chrome unit separates from the object as the window changes.
- **Fit media to the object's box, never to the screen.** Size the image element for its largest use and scale down from the base, so it is never upscaled. Serve a file sized for the phone frame at twice density, beyond which the eye gains nothing on a phone and the download only grows; a desktop file carries several times the pixels a phone can show.

### When the stage is a picture, not a product

The library gives the parts: `sections/05-hero-composition-and-scaling.md` ("Cover plate, contained foreground", "Subject-anchored media", "The ramped split"), `sections/03-hero-media-and-legibility.md` ("Shade where the words are") and `sections/19-login-and-onboarding.md` (the poster still and the cuts of one picture). This group adds what changes between drawings.

- **The must-fit set** is the name, the claim, one action and the picture's subject in view. A proof row holds the client's real figures or is left out, and gives way first.
- **Words that rest on a patch of the picture take the picture's scale.** Their unit is the picture's cover scale × the share of its width still visible. As the sides crop, the words shrink with the visible part and stay on their patch.
- **Cap that unit by height:** visible height ÷ the least height the interface needs at design size (header + words block + minimum gaps). A picture covering a wide, short window is large, and the words would outgrow the height.
- **Shift the crop toward the subject as the crop grows.** Shift = the subject's offset from the picture's centre × the share of width cropped away, clamped so the picture always covers. Nothing moves when the whole picture shows, and one rule covers every width, where a focal point per breakpoint would step.
- **Lock by a line** (`sections/05-hero-composition-and-scaling.md`, "Lock the copy to a line in the picture", which gives the scale, the zoom cap and the phone gap). Between drawings: run it again whenever the copy's height changes (a released break, a font load, a tier), under the layout-pass number below. When the zoom cap is reached, let the gap grow; a wider gap reads as air, a blurred picture reads as a fault. On the mid and phone drawings the rule works inside the picture's band, which still obeys its cap in "The vertical budget".
- **Re-anchor on a very wide window.** A picture sized by width and hung from the edge where its empty band is grows taller than the window, and its subject slides off the far edge. Find the shape where the subject's first telling part crosses that edge (visible height < the picture's drawn height × the subject's fraction down it). From there, hang the picture from the opposite edge so the subject shows, and add the shade the words now need, proved as for any drawing, since they now sit on the picture.
- **On a tall drawing, size the picture from the height** and place it by the subject's own fraction across, so the subject keeps its size and spot on every tall window. It may start a tenth to a fifth of the height down, under a top fade: lower the more lines the words need above it. Where the window is wider than the picture, fade its sides over the spare width, capped at under a tenth of the picture's width.
- **Place the words by a share of the free height** (visible height − the block's height). Start at the two-fifths in "The vertical budget"; move toward just under half only when the picture's quiet patch sits mid-height and no bar waits below. On the mid frame, keep the block one gap clear of the nav and of the bottom edge. If it can't fit there at its floors, the next drawing takes over; never scale the block down, which breaks the floors in `TOUCH.md` §5.
- **Flexible gaps keep one set of ratios.** Give the gaps descending weights down the screen, the lowest about half the top one, and keep the ratios in every drawing. The top gap separates the nav from the claim, two different things, so it is the largest; the lowest only holds the last row off the edge.
- **Choose the shade's direction by drawing.** Copy beside the subject gets a side wash, solid under the copy's edge and clear by the subject. Copy under the picture gets a vertical one that reaches solid ground at the top of the first text line, so every line sits on solid colour.
- **Let the shade under the nav follow the crop.** Its strength rises from nothing, with the picture's full height showing, to its proved ceiling once a fifth to a third of the height is cropped away; sooner when the picture's bright part sits close under the nav. Cropping brings that part up behind the links.
- **A form panel on the upright-tablet drawing goes fluid, not scaled.** Under the picture the panel is much wider for its height than beside it, and one scale leaves it empty or overflowing. Write each inner size as a share of the panel's own width or height.
- **A picture that loops for more than 5 seconds carries a visible pause control** (`MOTION.md` principle 11). It pins to a real screen corner plus the safe-area inset: a bottom corner on the picture's side in fitted drawings, the corner of the picture's band on the flowing phone tier, clear of the action bar.

### Words and controls

- **Every size is the larger of a pixel floor and a multiple of the unit.** The floors are in `TOUCH.md` §5. They come from eyes and thumbs, so they are the same on every tier.
- **On the flowing phone layout, set the chrome unit to one real pixel.** Chrome is then written in plain pixels and stops depending on the frame, while the scene keeps its own unit.
- **Draw small labels above their floors on the phone frame.** A phone drawing in which most labels are resting on floors is a desktop drawing shrunk; redraw it.
- **Nav.** A handful of short links can wrap onto a second row under the brand, each padded to target size: no menu to open, one tap fewer. Once the second row would wrap again, collapse into a menu. The compact nav keeps the desktop nav's own shape and grows its panel from that shape, so the site is recognisably the same one. One set of links serves the two modes.
- **Authored line breaks** are released when they stop helping: test the longer hand-set line at its floor size, and release the break at the width where that line no longer fits. A supporting sentence reaches that point well before a short headline, so the two release at different widths. After release, use balanced wrapping. For lines that reveal one at a time, find the narrowest block width that still gives the same number of lines and wrap there, so the lines come out even and the per-line reveal survives. A held break ties the size to width ÷ the longer line; once released, the size is set from the tier's scale and can sit above its floor. Keep a break on the mid frame only if the sentence reads wrongly without it.
- **A headline that may break in one place only.** Measure it on one line with the real font, then set its measure to the longer part's share of that width plus a small margin (a little over half when the break sits near the middle).
- **Anything tuned to the type is written in ems.** Tracking, per-letter fitting and a button's inner padding are set relative to the font size, so a tier that re-fits the size carries them. A value left in pixels stops being proportional as soon as the size changes. Small light text on a dark picture renders thinner than its weight; a stroke in the text colour of 0.01–0.025em, more at the smallest sizes, restores it.
- **Optical corrections belong to the drawing they were tuned in.** Sub-pixel nudges, per-line tracking in pixels and width corrections were measured for one face at one size on one line. In a re-flowed tier, set them to zero; left in, they push re-wrapped lines off the shared margin. Match the fallback's metrics as `TYPE.md` describes: a fitted line that moves when the face loads breaks the overlap it was fitted for.
- **Text over a picture gets its shade re-drawn.** When the title moves it may land on a brighter part of the image. Strengthen the shade for that tier and prove the contrast there.

### The vertical budget

- **Write the stack as a sum:** object height + gap + label block + gap + action + name. Available = visible height − top chrome − bottom reserve. Slack = available − stack.
- **Put a little under half the slack above the stack; start at two-fifths (study rule).** The eye's centre sits above the geometric one, and the larger share below is where the thumb and the action are.
- **Give-way list, in order:** decorative props; the supporting paragraph; gaps down to their minimum; then the object down to its two-thirds minimum. Past that, the stage flows. Written before building, the list does the work that a set of device breakpoints would do.
- **Give-way list for a picture stage (study rule):** the proof row; the supporting paragraph; gaps to their minimum; then the picture's band, while its subject still shows whole. The claim and the action never give way.
- **Flexible gaps in a flow that still fills one screen:** one above the headline, one between the action and the picture. Give the upper one the larger share, three parts to two as a start (study rule), so copy sits nearer the picture than the nav and reads as its caption. Each gap's minimum is one line of body text, the least that still separates two groups.
- **Cap the picture row at half the visible height** in a copy-over-picture stage (study rule), so the words always keep at least as much room as the image. A picture meant to run off the bottom may be cut by the screen edge; check that the cut never removes the part that explains the product.
- **Bottom reserve = the bar's height + its offset + the safe-area inset.** The scene treats that band as off limits.

### Order and the action bar

- **Inside the first visible screen, in order:** the object, its name and price, the action. Mood media, long description and secondary links come after.
- **A split becomes offer first, mood second,** whichever side the mood was on. Keep the markup's reading order the same as what is seen.
- **The mood strip takes the ratio `sections/09-product-showcase-and-commerce.md` gives,** with its own phone-sized file. A hidden video still downloads if its source is set, so the desktop clip gets no source on a phone.
- **Bar layout.** Name and price share a row, one step above body size in the site's type scale, so they read as the label of the control beneath. The action takes its own row at full width and primary-target height. Rows sit the minimum target spacing apart (`TOUCH.md` §5). The action is the largest and lowest element, so the thumb finds it without reading.
- **Extra controls (study rule).** A quantity control joins the price row, since it changes the price. Account links leave the bar for the nav: they compete with the action for the same thumb.
- **Pin or place.** In a flowing layout, pin the bar above the bottom inset by the page's side margin, so its three gaps match. In a fitted, top-anchored frame that never scrolls, the bar may sit in the frame at a drawn height, keeping its distance from the object on every phone.
- **Hover-selected items need a current item at rest.** The phone starts with one item current, a tap makes another current, and the bar always acts on the current one.

### A phone on its side

Pick by how much text the stage carries. In every case, add the left and right safe-area insets to pinned chrome and side margins; the scene's ground runs under them to the glass.

- **Little text: keep the landscape frame and crop.** Measure the empty band above and below the composition; that is the most the stage may overflow. Shorten the reference height until the smallest label is back on its drawn size or that band is used up, whichever comes first (`sections/05-hero-composition-and-scaling.md`, "Short landscape crops instead of shrinking").
- **Some text: keep the frame and gather the side blocks.** Blocks on either side of the object stack on one side, and decoration is hidden. Chrome takes a height-based unit whose reference is the common rotated-phone height (375 in the `TOUCH.md` §6 check list), so one unit is again about a pixel.
- **A picture stage on its side keeps the landscape drawing,** since its shape is still landscape. Cap the words' column at 55–65% of the width, measured from the subject's width at that height, so the subject stays visible beside the text. A flowing stage shortens its picture band and aligns content to the top, since content centred in a scrolling column hides its first lines.
- **A full buying panel: let it scroll, in two columns.** The object's column is as wide as the object needs at the available height (height × its aspect, plus margin). The panel takes the rest and holds name, price and action above the fold; long copy runs underneath across the full width. A complete, reachable action matters more here than the no-scroll idea.
- **Cap every size twice.** On a short screen a width-based size overshoots, so each size is the smaller of its width rule and a height rule, tuned to agree at the tier's edge.

### Height, bars and scrolling

- **Fixed or flowing.** Fixed if the must-fit set, drawn at its floors, fits the `TOUCH.md` §4 budget with the bar. Otherwise flow. s01 gives the control-count test; this is the arithmetic behind it.
- **A short desktop window is a height tier.** A one-screen stage set in real type sizes runs out of height on a short laptop window while its width is still ample, and the lowest row is cut. Write the stack sum for the wide drawing too, and put a tier at each height where it meets the window. Shrink in this order before the give-way list removes anything: gaps first, to a third to a half of their drawn size, never under the one-line minimum in "The vertical budget"; then the headline, to 70–80%, while it stays at twice the body size or more; controls last, by 10–15%, never under the 44px primary target (`TOUCH.md` §5). Above the design width, step sizes up in tiers so a large monitor isn't sparse, within the chrome ceiling. Lock the page to one screen only from the width where this holds; below it the page scrolls.
- **A fixed stage is pinned as `sections/05-hero-composition-and-scaling.md` describes** ("A screen that really doesn't scroll"). Also clamp the measured height to at least 1px: a backgrounded page can measure as zero, and every ratio built on it then fails.
- **Latch the height** with the threshold in `TOUCH.md` §4. Anything stepped by height (a step length, a snap distance) is recomputed on width change only.
- **A flowing layout gives the wheel and vertical swipes back to the page.** Stepping is by arrows, keys and a mostly sideways swipe (s01, "Input").
- **A list beside the stage becomes a snap row of chips under it.** Each chip is as wide as its label plus padding and primary-target height. Size the row so the last visible chip is cut by a third to a half (study rule): a clear cut says "more this way", a sliver looks like a margin error. The active chip is brought to the centre by the row's own scroll.

### Off-stage positions, entrances and stale updates

- **Compute hidden positions from the viewport.** "Just below" is the distance from the frame's top to the screen's bottom edge, in units, plus the object's own height. "Just above" is the frame's top offset, negated, less its height. Sideways likewise. Add the shadow's blur and offset as margin, so no soft edge shows. These change with the tier; numbers carried over from desktop leave things peeking in.
- **Entrance travel on phones follows `MOTION.md`.** Distances in units shrink with the unit already; check the ones written in pixels.
- **Number each layout pass (study rule, the layout twin of s01's sequence number).** A resize, a rotation and a font load can arrive within one frame. Each pass takes the next number, and a late measurement (a fitted name, a decoded image) writes only if its number is still current.
- **Clear before re-measuring, keep the state.** On a tier change, remove what script wrote and reset any stage scale, then measure (`sections/05-hero-composition-and-scaling.md`, "Clean mode switches", which also lists the events). The current variant or step survives; a rotation never sends the visitor back to the first item.
- **In the flowing tier the script writes nothing.** Its branch only names the tier, and every size is in the stylesheet. Nothing measured can go stale, and the tier is the same with script off.
- **Wrappers vanish in the fitted drawing.** Group the markup the way the flowing tier needs it (bar, words, proof) and make those wrappers transparent to layout where each item is placed on the frame. One tree serves each architecture, the reading order never changes, and nothing is duplicated for script to keep in step. This extends the nav wrapper in "Clean mode switches" to the whole stage. Only plain grouping elements: a wrapper that carries a role or a name keeps its box.
- **The entrance list belongs to the tier.** It names the elements that exist in that drawing and runs once, on load. A tier change never replays it, and one that arrives while it runs ends it at once and paints the new drawing finished (study rule: items would otherwise park at positions measured for the old frame). The gate and clean-up are in `motion/page-load-and-intro.md` §1.

### No-script fallback

- **The phone flow is also the no-script layout.** Let the rule that selects the compact layout also match when scripting is off. A stage that needs script for its unit then falls back to real flow, with the object, the price and the action visible and working.
- **Give the units CSS defaults** from viewport units, so the first paint is right before script runs. Script refines them (latch, ceiling); it never sets them for the first time.
- **A collapsed menu opens on focus or hover without script.**

## 5. Phone

This whole study is the phone version. The decisions, in the order to take them:

1. **Which shapes exist for this stage.** At least four: phone upright, tablet upright, phone on its side, and the smallest phone (320×568), which is where floors bite hardest. Name each tier and the measurable thing that fails at its boundary, and list which layers have left by that tier and which relationship stays.
2. **Fixed or flowing,** by the budget arithmetic. Then build that one completely.
3. **What leads.** Object, price, action. Everything else is placed after them or dropped. On a picture stage: the claim, the action and the subject in view.
4. **What the thumb does.** The action sits in the lower third, full width or right-aligned. A sideways swipe on the object steps; vertical movement belongs to the page. Hover behaviour is replaced by a current item and a tap. Nothing is reachable only by a gesture: arrows or chips do the same job.
5. **What is redrawn at each tier:** the object's share, the name's fit, the grid's column count (halve the columns; don't shrink the cells), the nav, the shade behind text, and on a picture stage the crop and the shade's direction.

Check at a short window (390×640) as well as 390×844, at 320×568, on its side at 844×390 and 568×320, and by rotating with the page open. Check the wide drawing at the short-laptop and ultra-wide sizes in `TOUCH.md` §6.

## 6. Reduced motion

The layout is identical; only the way it arrives and changes is different.

- The stage paints finished at every tier. No entrance, so nothing is ever parked off-stage waiting.
- A rotation or resize cuts to the new frame. Nothing animates between tiers in any mode, but here the cut also covers any settle that follows.
- The chip row jumps to the active chip; no smooth scroll.
- The mood strip shows its still. No autoplay, and no auto-advance on the stage.
- A looping picture behind the words starts paused on its still, with autoplay removed. The pause control stays, now offering play.
- A swipe or tap changes the item in one frame (s01, "Reduced motion"). Every input still works, including the action; reducing motion never removes a function.
- The bar is simply present. It doesn't slide in after a delay.

The test is the same as for the phone itself: at any instant, at any tier, the screen is a finished composition with the action in reach.

## 7. Use it when / not when

**Use it when**

- **One product in variants:** the native case. The object leads, the bar holds price and action, and the portrait frame is the stage from s01.
- **A small range:** the centre item large, neighbours cropped by the screen edges, a chip row or arrows for choosing.
- **A place:** a poster of one view with a name and one action. The cover and overscan rules in `sections/05-hero-composition-and-scaling.md` do the image work; this study gives the tiers and the budget.
- **A person:** name, portrait and one line as top, centre and bottom anchors of one column, restored to corners on an upright tablet.
- **A service,** only when the stage holds one real artefact of the service (a mockup of the result). It then takes the flow with flexible gaps and a capped picture row. With one true picture of the work, it takes the picture rules in section 4.

**Not when**

- **The copy can change length:** a CMS, translations, user content. A fixed frame clips text that grows. Use fluid layout with floors.
- **The must-fit set doesn't fit the budget at its floors.** Don't lower the floors; let it flow.
- **Visitors are likely to enlarge text.** Sizes tied to a frame unit don't follow the browser's text-size setting. A stage whose words matter more than its picture should flow in real type sizes.
- **The stage has typed input.** The keyboard takes much of the height and a fixed frame has nowhere to go. A picture beside a form is fitted on wide and upright-tablet drawings and flows on phones, with inputs at the size `TOUCH.md` §5 gives.
- **The picture's subject moves about the frame, or matters at every edge.** No crop rule can hold it; use a still, or a picture made for the tall shape.
- **Visitors need to compare.** One screen shows one item well; a comparison needs a list.
- **The object fails at phone size:** detail that only reads large, or a wide, low object that is a sliver on a phone. Crop to the telling part, or turn it, or choose another hero.
- **The page continues below.** Then the stage is a first section in a scrolling page: use the flowing version and never pin the root.

## 8. Don't take

- Don't carry over a subject, object or prop. The frame is for what this client offers.
- Don't reuse a palette, a ground colour or a tint scheme. Colour comes from `COLOR.md` and the client.
- Don't carry over a picture, its subject, its colour treatment, where its subject sits, or any proof figure. The crop rule comes from this client's image and the proof from this client's facts.
- Don't choose a typeface, weight or name treatment for how well it fills a narrow screen. Type comes from `TYPE.md`.
- Don't borrow an interface theme: control shapes, badge styles, icon sets and background dressing belong to this subject's world or are left out.
- Don't reuse labels, names, headline words or button wording. Copy comes from the client's facts.
- Don't lift a frame's coordinates, a stack sum or a set of breakpoints as a block. Take the method (find what fails, draw at the floors, write the budget) and derive this site's numbers.
- Don't carry over a drawing's optical corrections, per-line tracking or metric overrides. They were measured for one face and one set of words.
- Don't show placeholder controls. A bar with an action that does nothing costs more on a phone, where the bar is a large share of the screen.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `TOUCH.md` §6 Compositions on a phone | How to find the width trigger | No stock width: the trigger sits a little above the first collision after the smallest label reaches its floor; the shape trigger has no width limit. |
| `TOUCH.md` §4 Viewport units and safe areas | The budget in use | The portrait frame's reference height is the visible-height budget; bottom reserve = bar + offset + inset; side insets apply on a phone on its side; measured height clamped to 1px. |
| `TOUCH.md` §5 Sizes | Floors as a drawing rule | Draw each tier at its floors; on a flowing phone layout the chrome unit is one real pixel. |
| `sections/05-hero-composition-and-scaling.md`, "The scaled stage" (Phone) | The portrait frame's unit and anchor | Unit = smaller of the width and visible-height ratios; top-anchored; start with two-fifths of the slack above the stack. |
| Same file, "Corner anchors" (Phone) | Upright tablet as a third drawing | The mid frame starts where chrome reaches its ceiling; its reference width is the widest desktop row at floor sizes plus margins. |
| Same file, "Two units: one for the frame, one for the words" | What pins and what stays in the frame | Thumb targets pin to real edges with insets; anything that overlaps or aligns with the object stays on the scene unit; the name's top is guarded against the nav's bottom. |
| Same file, "Short landscape crops instead of shrinking" | Three options by amount of text | Crop no further than the measured empty band; or gather side blocks on a height unit referenced to the rotated-phone height; or scroll in two columns. |
| Same file, "The flexible zone" (Phone) | Gap shares and the picture cap | Upper gap to lower gap three to two; minimum gap one body line; picture row at most half the visible height. With more gaps, descending weights, the lowest about half the top one, in every drawing. |
| Same file, "Clean mode switches" | Guards for fast changes | Number each layout pass; late measurements write only if current; state survives the rebuild. |
| Same file, "Fit a wordmark to an exact width" (Phone) | Split names and edges | A two-word name anchors each word to its own edge, each no wider than about half the frame. |
| Same file, "Cover plate, contained foreground" | The words' unit on a picture stage | Unit = cover scale × visible share of width, capped by visible height ÷ the least height the interface needs. |
| Same file, "Subject-anchored media" | A crop rule between drawings | Shift = the subject's offset from centre × the share of width cropped away. |
| Same file, "Breakpoints where something measurably fails" | Choosing the drawing in script | Take the widest drawing whose unit stays at or above floor ÷ the smallest label's drawn size. One side margin per tier, 24px on a phone growing at about 5% of the width, capped at 48px. |
| Same file, "The scaled stage" (Desktop) | Fitting by the occupied band | Where the frame's outer columns hold only ground: unit = smaller of height ÷ frame height and width ÷ the occupied band's width, with the phone's side margin kept at the screen edge. |
| Same file, "Shrink in steps before changing layout" | Exits by importance | Each layer leaves at its own measured width (nav, then explanatory layers, then side notes); a layer that takes no room stays; the identifying relationship never leaves. |
| Same file, "Lock the copy to a line in the picture" | The rule between drawings | Re-run on every change of copy height; at the zoom cap the gap grows; on a very wide window, hang the picture from the opposite edge once the subject would leave the far edge, and add the shade. |
| Same file, "A screen that really doesn't scroll" | Height tiers on the wide drawing | A tier where the stack sum meets the window height; gaps shrink to a third to a half of their drawn size, never under the one-line minimum; the headline to 70–80%, at twice the body size or more; controls by 10–15%, never under the 44px primary target. |
| Same file, "Fluid with floors" (Phone) | Corrections and breaks in a re-flowed tier | Pixel nudges and per-line tracking go to zero; a released break frees the headline's size from the line's length. |
| `sections/03-hero-media-and-legibility.md`, "Shade where the words are" (Phone) | Shade by drawing | Side wash where copy sits beside the subject, vertical where it sits under; the nav's shade rises with the crop, reaching its proved ceiling at a fifth to a third of the height cropped. |
| `motion/page-load-and-intro.md` §1 "The gated start: hidden only when it's safe to be hidden" | Entrances across tiers | The entrance list is per tier, runs once, and a tier change during it ends it at once. |
| `sections/09-product-showcase-and-commerce.md`, "Mood beside shelf" (Phone) | Order and loading | Object, price and action inside the first visible screen; the desktop clip gets no source on a phone. |
| Same file, "The stage" (Phone) | Object share and height | About two-thirds of the width with a neighbour in its row; upper two-fifths when the stack sits beneath, centred above a pinned bar. |
| Same file, "Controls never cover the product" (Phone) | The bar | Name and price on one row, full-width action beneath; pinned above the inset by the side margin in flow, drawn into the frame when fitted. |
| `studies/s01-variant-stage-retint.md` §5 Phone | The arithmetic behind fixed versus flowing | Fixed only if the must-fit set fits the visible-height budget at its floors; give-way order: props, paragraph, gaps, then the object to its two-thirds minimum. |
