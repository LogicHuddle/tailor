# Navigation and menus

Navigation answers the question underneath every other one: **"Where is everything, and how do I act?"** (`STRUCTURE.md` §4). Visitors touch it more than anything else, so it is where a page most quickly feels made or generated. Its jobs:

1. **Show the page's shape.** A few links, in the same order as the sections, named for what is there.
2. **Keep the one action in reach.** One primary button, labelled exactly as everywhere else on the page.
3. **Stay out of the way of the scene** without disappearing: readable over any background, never blocking clicks on what is under its empty areas.
4. **Give the phone a real menu,** designed as carefully as the desktop bar: a sheet or overlay that opens from where it was tapped, closes every way a person expects, and keeps focus and scroll correct.
5. **Work for everyone:** keyboard, screen reader, touch, reduced motion.

A menu is opened a few times a visit, so it gets a standard, well-made transition rather than a show (`MOTION.md`, "The interaction layer"), except on the rare site where browsing is the point and the menu is a statement about the client.

Related files: Study: `studies/s06-buying-moment.md` (the nav beside an open bag drawer, and the saved list under its counter). Study: `studies/s16-one-continuous-place.md` (the nav's ink at a join between sections). Study: `studies/s20-place-as-the-menu.md` (geography as the menu, and a stepped zoom on one value).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A single page with five or six sections and one action (a common default) | **The plain bar** |
| A page whose first screen is a full-bleed scene that the bar shouldn't cut | **The floating pill** |
| An institution with phones, opening times, tickets, search and many pages | **The two-tier header card** |
| A product or firm with a few groups of pages (three to five each) | **Small dropdowns** |
| Groups where seeing helps choosing (rooms, collections, courses) | **The dropdown that shows** |
| A brand whose restraint is the message (a gallery, a private members' club) | **One quiet pill** |
| A place or a picture where words can sit on the architecture | **Navigation set into the scene** |
| A tool-like or app-like page where the thumb does the work | **The bottom bar** |
| A portfolio or studio where exploring the site map is part of the pleasure | **The site map as objects** |

Phone menus are chosen separately: see "Phone menus" below.

Mark the main menu `data-nav` when the first `<nav>` on the page is not it (a footer or in-section nav comes first); `check.mjs` `nav` reads `[data-nav]`, else the first `<nav>`.

## Layouts

### The plain bar

**What it is.** Logo left, four to six one-word links, one solid primary button right. Fixed or sticky, 56–72px tall, never wrapping onto two lines at desktop widths.

**Suits.** Almost everyone: a solicitor, a dental practice, a software tool, a builder.

**Desktop.** Links in section order, `aria-current` on the section in view for a one-page site. Anchored sections get `scroll-margin-top` equal to the bar's height so jumps don't land under it. Over a scene, give it a solid ground from the first paint or one that fades in after a short scroll, never a ground that appears late and shifts things.

**Phone.** Logo and menu button; the primary action stays visible next to the button if it fits, or appears in the menu and again in the page.

**Motion.** *None:* colour changes on hover and focus only. *Subtle* and *animated:* the bar drops in first in the page-load sequence, then stays the fixed reference while the scene moves.

**When not.** When the scene of the first screen is the message and a full-width bar would cut it.

**Starting values (s06):** beside an open bag drawer the bar gives way by priority, decided by the room left and not by an open flag, so a narrow window gets the same nav: the least needed item collapses to its icon first (same accessible name, a 44px target) and the rest re-space, over the drawer's own span and curve. Nothing overlaps or wraps.

### The floating pill

**What it is.** The links in a rounded pill floating a little below the top edge, with logo and primary button inside it or as separate pills beside it. On scroll it can shrink to logo and menu button, restoring at the top.

**Suits.** Pages with a full-bleed first screen: a hotel, a film studio, a product launch.

**Desktop.** To keep a centred pill centred against a logo on the left, add an invisible spacer of the logo's width on the right. The header layer ignores the pointer (`pointer-events: none`) and only the pills accept it, so the empty band never blocks clicks on the scene. If the pill is glass, give it an edge-lit rim (a thin border bright at top and bottom and clear through the middle, drawn by a masked pseudo-element) over a nearly clear fill and a little blur: the rim, not the blur, makes it read as a curved object. Use the same rim on every pill in the family. Shrinking on scroll animates width over about half a second on an in-out curve; hidden links fade and stop taking clicks.

**Phone.** One pill holding logo and menu button, with the button pushed to the far end.

**Motion.** *Subtle:* the pill drops in; links light up as inner pills on hover. *Animated:* the pill shrinks on scroll and returns the moment the visitor scrolls up (`STRUCTURE.md` §4: never hide it for good).

**When not.** Simple text-led pages, where a pill is a costume. A glass pill on everything is a common default (`README.md`).

### The two-tier header card

**What it is.** For institutions with a lot of chrome (phone numbers, utility links, search, main navigation, a ticket or booking button): a floating card with only its bottom corners rounded, split into a thin utility strip above and the main row below.

**Suits.** Museums, theatres, schools, hospitals, councils, a large practice with several sites.

**Desktop.** A generous bottom radius, a hairline ring and a long, soft, negative-spread shadow, so it reads as an object in front of whatever moves beneath. The utility strip carries contact and admin; the main row carries exploring.

**Phone.** Logo and menu button only; utility links go to the menu's foot, under a divider.

**Motion.** *Subtle:* the card drops in from above its own height; links follow in a short stagger.

**When not.** Brands with three links. A two-tier header is noise there.

### Small dropdowns

**What it is.** Top-level groups, each opening a small panel of three or so plain sub-items, with a chevron that turns 180° when open.

**Suits.** A product with a few areas, a firm with a few practice groups, a school with a few departments.

**Desktop.** Panels pop from their trigger (transform origin at the trigger) from just under full scale and a few pixels up, in about 150–250ms. Three items per group is glanceable. Hover opens for real mouse pointers only; click toggles for touch and keyboard ("Hover intent that forgives"). If a glass class sets its own positioning, check the panel stays absolutely positioned under its trigger.

**Phone.** Groups listed with sub-items indented beneath, all visible: nothing behind a second tap. Account or contact actions sit apart in a divided footer.

**Motion.** *Subtle:* standard pop. *Animated:* the shared morphing panel (Moves, "One panel that changes shape").

**When not.** Hover-only dropdowns with no click or keyboard path: they fail touch and keyboard users completely.

**Starting values (s06):** a saved list opens from its counter as a small dropdown with this timing and toggle, and closes on Esc or a press outside, with focus back to the counter. Newest row first, because the eye arrives where the copy landed; each row a small crop of the item's image with its name, a link that reopens the item and a remove control, since pictures alone make a list only a regular visitor can read. A long list scrolls inside the panel, and past about two panel heights of rows it ends with a link to a full page. An empty list says so in words and offers a way back to browsing. Choosing a row closes the list first, then opens the item, so two layers never move at once. On a phone the saved list is not a nav group (the exception to the Phone rule above): it opens as a bottom sheet, which is a drawer and takes a drawer's 200–500ms (`MOTION.md` principle 9), with rows at least 44px tall.

### The dropdown that shows

**What it is.** A dropdown that sells as well as lists: a column of rows paired with a large preview image that changes as the pointer moves down the rows. Each menu takes the form its content needs: a list with a preview for collections, two photo cards for two locations, a short plain list for "about".

**Suits.** Hotels (rooms), shops (collections), schools (courses), architects (projects).

**Desktop.** Previews are stacked and crossfaded: inactive ones hidden, slightly scaled up and blurred; the active one sharpens over well under a second. A soft gradient on the image's inner edge blends it into the panel; images run flush to the panel edges.

**Phone.** The phone menu shows the list; previews become small thumbnails beside each row, or are left out.

**Motion.** *Subtle:* the crossfade. *Animated:* as the morphing panel below.

**When not.** When the client has no photographs worth previewing.

### One quiet pill

**What it is.** The whole navigation hidden behind a single, quiet "Menu" pill. The first screen carries one line, one sentence and one action. The menu opens as a full-screen overlay of large links.

**Suits.** Brands whose scarcity or restraint is the point: a private gallery, a members' club, a couture house, a single-product launch. The visitor asks to see more, like knocking.

**Desktop.** The overlay sits below the nav layer so the pill can change to "Close" in place. Links in a large display face, staggered in after the overlay settles; on close, everything leaves at once.

**Phone.** Identical; it was always a phone pattern.

**Motion.** *Subtle* or *animated*; the opening is the one moment of theatre.

**When not.** Anywhere visitors arrive with a task. Hiding the links costs every visitor a tap.

### Navigation set into the scene

**What it is.** Nav words placed on the picture itself, on a ledge, a carved band or a sign, so they read as an inscription, not an overlay. A related form: the links written as a sentence at a large size, separated by dimmed commas, with the main action as underlined text.

**Suits.** Places and editorial brands: a hotel, a winery, a theatre, a magazine.

**Desktop.** Place baselines from real font metrics measured after fonts load, with a safe margin from the screen edge. Clamp the font scale so links never get too small or too large. Pad links with an equal negative margin so the target grows to 24px or more without moving the text. The navigation never moves with parallax or pointer effects.

**Phone.** One centred row at the top, font size from the width (never under about 12px), gaps measured from the real link widths.

**Motion.** *None* or *subtle*: inscriptions don't move.

**Once the scene scrolls away**, the page still needs a sticky bar (or the scene's nav is itself fixed): an inscription that leaves with the picture leaves the visitor with no menu (`check.mjs` `nav`).

**When not.** When the picture changes with the screen shape so much that the ledge can't be found. See `sections/05-hero-composition-and-scaling.md`, "The photo-locked scene".

### The bottom bar

**What it is.** A small pill of three to five items floating a little above the bottom edge, with content padded so the last item clears it.

**Suits.** App-like pages, guides, a journal or itinerary, a booking flow where the thumb does the work.

**Desktop.** Usually centred at the bottom of the first screen, arriving after the headline. Inactive items at about half strength, the active one full.

**Phone.** Its natural home: `padding-bottom: env(safe-area-inset-bottom)`, items at least 44px tall, labels at least 11–12px.

**Motion.** *Subtle:* the active marker slides between items.

**When not.** Marketing pages with many sections; it competes with the phone's own browser bar.

### The site map as objects

**What it is.** Each section of the site is a physical thing in a casual pile (a box, a folder, a book on a shelf); choosing one lifts it out and opens it to show that section's content inside. A related form: real geography as the menu (regions, dots and a text list linked, so pointing at one lights the others; `sections/04-hero-interactive-and-try-it.md`, "The map as the menu").

**Suits.** Portfolios and studios where exploring is the experience: a product designer, an illustrator, a museum's children's site.

**Desktop.** Real HTML content fitted into the opened object: project its inner face to screen and fit a card into that rectangle, text floored at 11px. One open at a time; clicks during an animation keep only the latest. Small knock-on details (things resting on the lifted object react) make the world believable. Keyboard and screen-reader users get the same choices as plain buttons, one for each thing that can be opened, present in the page but not shown. A short hint says what to do.

**Starting values (s20):** when geography is the menu, the keyboard path is the list: each row is a real button, focus previews, Enter or Space opens. Shapes and dots are pointer targets only and hidden from assistive tech, so nothing is announced three times, and the active row carries the current state in its markup, not only in colour.

**Phone.** A separate composition: the pile rests low, the opened object hangs in the space above it; or below a width, a plain list.

**Motion.** *Animated*; under reduced motion every choice resolves instantly to the open state.

**When not.** Clients whose visitors need information fast (a clinic, a law firm): each look costs animation time, and content behind an interaction can't be skimmed.

## Phone menus

Choose one shape; the moves below apply to all of them.

| Shape | Suits | Build notes |
|---|---|---|
| **Side sheet** over a dimmed, lightly blurred backdrop | A common default; the page stays visible behind, so context stays | Most of the width, capped around 320–400px, full `dvh` height, from the right. Backdrop a mid-strength tint with a few pixels of blur. The primary action at the sheet's foot, in the thumb zone. |
| **Full-screen overlay** | Few links, a brand with a strong display face, a menu that is a moment | Opaque or near-opaque ground (a soft blur behind is optional). Links large, often in the display face, each with a hairline under it; hovering shifts a link a few pixels right. |
| **Card dropped under the header** | Sites whose desktop nav is a pill or card; the menu should feel like the same object | A rounded panel just below the header, same material as the desktop pill, the two actions side by side at its foot behind a hairline. |
| **One drawer, two homes** | Sites wanting one component | Slides up full-screen on phones and in from the right as a narrow panel on larger screens. |

On a tablet in landscape, the desktop nav usually fits; decide by measuring when the links would wrap, not by a fixed breakpoint.

## Moves and moments

### Open from where it was tapped

- **Move:** The menu grows out of its trigger: a circle expanding from the menu button's centre to the farthest corner, a panel clipped to the brand pill's footprint that expands to the full card, a square button that stretches sideways into a pill revealing the links, or an overlay whose height runs from zero to full from the top.
- **Why it works:** The origin ties cause to effect: one thing grows instead of a second thing appearing. When the trigger stays on top throughout, it becomes the handle of the navigation.
- **How to build it:** Circle: `clip-path: circle()` from a few percent to past the farthest corner, centred on the button, 0.6–1s on a strong curve, closing faster. Grow from a pill: clip-path inset with the right and bottom insets equal to (100% − the pill's measured width and height), rounded to the pill radius; measure the pill again after fonts load and on resize. Stretch: width springs from the button's size to the pill's (a stiff, well-damped spring), the button shrinking slightly to sit inside. Keep the trigger above the panel in the stacking order, or the close button gets trapped under its own overlay.
- **Phone:** This is where it matters most; the thumb sees the menu come from under it.
- **Motion level:** Subtle and animated. Under reduced motion, a short opacity change.
- **When not to use it:** A dropdown under a desktop link needs only a short pop from its trigger, not a full wipe.

### Container first, content second, action last

- **Move:** Choreograph the opening in order of importance: backdrop, then panel, then links in a short stagger, then the primary action last at the foot.
- **Why it works:** The eye follows the order; the action landing last gives it emphasis. One entrance per container: the panel slides, its links rise inside it; never animate the parent and also fade every child the same way (`MOTION.md`, "Choreography").
- **How to build it:** Panel 0.4–0.6s on a strong ease-out (about 0.2s for a small floating panel). Links rise 12–32px out of masks (a translate just over their own height inside an overflow-hidden row) or fade with a short offset, starting once the panel is mostly open, 50–80ms apart. The action rises a little after the links. Colour transitions keep zero delay so hover feels instant even during the entrance.
- **Phone:** As above.
- **Motion level:** Subtle and animated.
- **When not to use it:** Menus with more than about eight links: cap the stagger after five or six items so the last link isn't waiting.

### Open slowly, close all at once

- **Move:** The opening is a reveal; the close is a dismissal. Open with a stagger on an ease-out; close with everything leaving together, faster, with no delays.
- **Why it works:** People open a menu to look and close it to get on with things; a staggered exit makes them wait for something they've finished with.
- **How to build it:** Open 0.5–0.7s; close 0.3–0.45s (an ease-in is fine for an exit, since nobody is watching it arrive). On close, set every stagger delay to 0.
- **Starting values (s06):** a bag drawer opened on purpose takes 0.4–0.5 s, the top of the drawer range in `MOTION.md` principle 9, with most of its travel in the first third; a page it pushes rides the same value and adds no time. It closes in about two-thirds of the opening time, about 0.3 s, since the visitor has finished there. These are drawer values; the full-screen menu keeps the timings above.
- **Phone:** Same.
- **Motion level:** Subtle and animated.
- **When not to use it:** Never skip the asymmetry.

### Mounted is not visible

- **Move:** Keep the menu in the page and toggle its visibility, rather than adding and removing it. Visibility switches off only after the closing transition has finished.
- **Why it works:** A menu removed the instant it closes pops out of existence. Keeping it mounted lets it animate both ways, and switching visibility at the end makes it untabbable and unclickable once gone.
- **How to build it:** On close, transition `visibility` with a delay equal to the close duration; on open, with no delay. Set `inert` on the closed menu. If a framework mounts and unmounts it, split "mounted" from "visible" and unmount after the exit.
- **Phone:** Same.
- **Motion level:** All levels, including reduced motion (the fade still explains open and closed).
- **When not to use it:** Always do it.

### One function, every exit

- **Move:** One open/close function owns the menu's state. Whether the menu is open is recorded in one place, the trigger's `aria-expanded`, and styles and scripts read it from there instead of keeping their own flag. It closes on the close button, the backdrop, any link inside, Escape, and resizing past the desktop width.
- **Why it works:** Every way out a person tries works, and keyboard users stay oriented.
- **How to build it:**
  - On open: move focus to the first link (or the close button) without scrolling; lock page scroll, compensating for the scrollbar so the page behind doesn't jump (`scrollbar-gutter: stable` on `html` helps); set `overscroll-behavior: contain` on the panel.
  - While open: Tab cycles within the trigger and the menu's links; the page behind is `inert`.
  - On close: return focus to the trigger; unlock scroll.
  - A full-screen menu is a dialog: `role="dialog"`, `aria-modal="true"`, a label.
  - If the window widens to the desktop layout while open, close it so the scroll lock isn't left stranded.
  - Links inside are real `<a>` elements, so middle-click and long-press work.
- **Phone:** Essential; most menu bugs live on phones.
- **Motion level:** All levels.
- **When not to use it:** Always do it. Test: open while closing, close while opening, five toggles in a second (it ends in the last state), Escape halfway.

### The icon tells the state

- **Move:** The menu button changes form with the state: the bars morph into a cross, two stacked icons swap (the outgoing one turning and shrinking as it fades), or a "Menu" label slides up as "Close" slides in.
- **Why it works:** The visitor sees at a glance that the same button closes the menu.
- **How to build it:** About 250–350ms; a two-bar or short-middle-bar burger reads editorial and gives the hover a job (the short bar extends). Bars as thin as 1px still need a 44px target around them. Under reduced motion, keep the change of icon (state stays visible) and drop the rotation.
- **Starting values (s06):** the bag control does the same job for a drawer: it ends at the drawer's edge, opens and closes it, says which state it is in, and stays the landing place for flights.
- **Phone:** Same.
- **Motion level:** All levels.
- **When not to use it:** Never leave the icon unchanged while the menu is open.

### The menu icon as a miniature of the menu

- **Move:** Shape the menu button like the menu it opens: a ring of dots that, on open, fly out to a large orbit where each dot becomes a destination; a stack of cards that fans into the menu; a small map that unfolds. Give each destination a one-line reason ("why we exist", "start a project").
- **Why it works:** The icon promises the menu's shape, so the transition explains itself; the one-line reasons give the menu a voice.
- **How to build it:** The ground grows as a circle from the icon (around a second, closing faster). The orbit radius comes from the screen (a share of the width, limited by the height), recomputed on resize. Hovering or focusing a destination enlarges its dot, colours its spoke and dims the rest; a central preview crossfades to it. Labels unblur and travel outward with a short stagger.
- **Phone:** The plain list.
- **Motion level:** Animated.
- **When not to use it:** Sites with more than about six destinations, or deep navigation; task-driven visitors. It is slow, and it should be a deliberate statement.

### A menu that is also a shop window

- **Move:** The full-screen menu holds the page links, a list of products or collections with thumbnails, and a preview card that crossfades to whichever item is pointed at.
- **Why it works:** The menu becomes a second browsing surface instead of a dead list.
- **How to build it:** Page links numbered only if they are a real sequence. Thumbnails from the same images used on the page. Preview crossfade as in "The dropdown that shows".
- **Phone:** Links first, then a horizontal row of thumbnails; no hover preview.
- **Motion level:** Subtle or animated.
- **When not to use it:** Sites with nothing to browse.

### One panel that changes shape

- **Move:** On a desktop bar with several dropdowns, one shared panel stays open while the pointer moves between triggers, morphing its position, width and height to fit each menu, while the content slides in the direction the pointer travelled, with a short blur crossfade.
- **Why it works:** One persistent surface says "same place, new contents", and the slide direction keeps the mental map spatial.
- **How to build it:** Animate x, width and height over about 0.3–0.5s on an out curve. On the first open, snap size and position and only fade and scale up slightly. On a switch, the old content exits a short way toward the far side; the new content enters from the other side while unblurring a few pixels. Align the panel's text with the trigger's, clamped inside the header.
- **Phone:** Not used; the phone menu lists the groups.
- **Motion level:** Subtle or animated.
- **When not to use it:** One dropdown only; a plain pop is enough.

### Hover intent that forgives

- **Move:** Hover opens dropdowns only for real mouse pointers; click toggles them for touch and keyboard. Leaving the nav closes it after a short grace period, so a diagonal path into the panel doesn't close it.
- **Why it works:** No phantom opens on touch, the same menus for keyboard users, and no punishment for natural mouse paths.
- **How to build it:** Put the panel inside the nav element so one pointer-leave covers both. Close after about 100–200ms (sooner when the pointer enters a link with no menu). Focus leaving the nav closes it at once. Escape closes and returns focus to the trigger. A pointer-down outside closes it. Chevrons rotate from the `aria-expanded` state, not from hover.
- **Phone:** Tap toggles; no hover path at all (`TOUCH.md` §2).
- **Motion level:** All levels.
- **When not to use it:** Always do it for hover menus.

### Readable over anything

- **Move:** Keep the nav readable over a scene whose brightness changes: switch its colour at the scroll position where the scene behind darkens or lightens, or, where a boundary passes behind the nav (a door opening, a section edge), render the nav twice, dark and light, each masked to its side of the boundary so letters change colour exactly at the edge.
- **Why it works:** Contrast is decided against what is actually behind the nav, instead of a band of shade over the whole top of the page.
- **How to build it:** For a colour flip, sample the scene behind the nav per chapter and switch with a short colour transition. For the double nav, two stacked copies with complementary gradient masks driven by custom properties updated each frame; the second copy is `aria-hidden` and untabbable so only one set is interactive. A faint text shadow tinted toward the page's own colour (not black) helps over mixed grounds.
- **Starting values (s16):** at a join, probe at the nav's centre line: the section under that line sets the ink, changed over 0.15–0.25 s with the browser bar colour set at the same moment. Over a fade there is no line, so switch where the old ink stops passing, and give a nav with no backing one (the page colour at the opacity the proof asks for) before the wash reaches that crossover, since for a stretch neither ink passes on the half-faded picture.
- **Phone:** The colour flip; the double nav only if the boundary really crosses the bar on phones.
- **Motion level:** All levels.
- **When not to use it:** When a solid bar is simpler and honest; most text-led sites.

### The button arrives when it is earned

- **Move:** On a page where the hero already has the action, the nav's primary button can stay hidden until the visitor has read enough to want it, then grow in: a dot appears, grows to a circle, stretches into a pill, and its label fades in.
- **Why it works:** The action appears at the moment of interest, and the growth draws the eye without a flash.
- **How to build it:** Trigger it from scroll progress (for example, partway through the statement after the hero), not a timer. Scale up from the right edge, then grow the width to full after a short delay, then fade in the label, the whole sequence under a second. Reverse when scrolling back above the trigger.
- **Phone:** The phone bar's action follows the same rule: it appears once the hero's button has scrolled away.
- **Motion level:** Animated.
- **When not to use it:** When the action is the main goal of the first screen. Then it is visible from the start.

### Navigation that zooms in

- **Move:** Moving from a browsing view to a detail page, the thing chosen grows into the next page's layout: a full-screen colour field shrinks into the product card, the objects fly to their card positions, and the new page is built with those elements at exactly the same pixels. Back reverses it.
- **Why it works:** Continuity says "you went inside this", not "you went somewhere else".
- **How to build it:** One value from 0 to 1 drives the card's size and position (from the viewport to its place), the colour mix and each object's offset. A little over a second in, a little less back, on a strong in-out curve. Other page changes are plain fades. The browser's view transitions can do much of this when elements are shared.
- **Starting values (s20):** for a zoom in steps on one value, a jump across two steps takes the sum of their durations, so the distance always costs the same. Grow the scale exponentially, which keeps the apparent approach speed even; a linear scale crawls and then lunges. Escape goes back one step, not all the way.
- **Phone:** A shorter version, or a simple crossfade.
- **Motion level:** Animated.
- **When not to use it:** When the two pages aren't built from the same elements.

### Signals that belong in the bar

- **Move:** Put a real, useful state in the nav: availability ("Booking for May"), or a live local time with the city for a firm whose clients are in other time zones.
- **Why it works:** It answers a real question ("can they take me?", "are they awake?") at a glance.
- **How to build it:** One short line; hidden below desktop widths if it crowds the bar. The time updates each minute.
- **Phone:** Usually in the menu's footer.
- **Motion level:** None.
- **When not to use it:** When it isn't true or isn't useful. A city-and-clock strip on a business with one local address is decoration and a generated-page tell.

### Link rows that wrap tidily

- **Move:** Inline links with separators (dots, slashes) on desktop switch to a fixed grid with no separators on smaller screens.
- **Why it works:** Wrapped separator lists leave orphan dots at line starts; a grid avoids them and gives bigger targets.
- **How to build it:** Separators drawn by a pseudo-element on every item after the first; at the width where the row would wrap, a four-column grid, then two columns.
- **Phone:** Two columns, links at least 44px tall through padding.
- **Motion level:** None.
- **When not to use it:** Rows that never wrap.

## Content rules

- **Four to six links,** one word each where possible, in section order, named for what is there ("Prices", not "Solutions").
- **One primary button,** labelled exactly like the hero and closing action. Never two solid buttons in the bar.
- **The nav never wraps** to two lines at desktop, and is never taller than about 80px.
- **No numbers on links** unless the pages are a real sequence.
- **Live signals only if live and true:** no decorative status dots, no stock clocks.
- **The phone menu repeats the primary action** at its foot, and the full contact details if the client has them.
- **Leave out:** unrequested announcement bars, stats in the nav, social icons in the main bar (footer), "Menu" beside an icon that already says menu, and a search box for six pages.

## How it turns into slop

The stock version: a glass pill nav over a dark video, five light-grey links, a "Get started" button with an arrow, a hover-only dropdown a phone can't open, and a phone menu that snaps in as a black box, has no close animation, lets the page scroll behind, traps focus nowhere and closes only with the X.

Checks that catch it:

- **The keyboard walk:** Tab to the menu button, open with Enter, Tab through, Escape. Does focus go in, stay in, and come back to the button?
- **The thumb walk:** on a phone, open the menu, scroll the page behind (it shouldn't move), tap the backdrop, tap a link (it closes and jumps to the right place, not under the bar).
- **The interruption test:** close while opening, open while closing, tap five times fast.
- **The resize test:** open the phone menu, widen the window to desktop. Is the page still scrollable?
- **The click-through test:** is anything under the nav's empty areas unclickable?
- **The label test:** is the primary button word-for-word the same as the hero's?
- **The wrap test:** at 1024 and 1280, does any link or the button wrap?
- **The background test:** scroll the whole page. Is the nav readable over every section?
- **The reduced-motion test:** does the menu still open, close and show its state, with fades instead of movement?
