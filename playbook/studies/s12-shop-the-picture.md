# s12: Shop the picture: pins on a real photo linked both ways to a parts list

## 1. The idea

Every thing in the photo that can be bought or explained is the same object as one row in the list, so the visitor answers "which one is that, and what does it cost?" without leaving the picture.

## 2. How the parts fit

There are seven parts, and each does one job for that idea. Two more, side labels and regions, join them where the subject calls for it; they are described after the families below.

- **One real photo** shows the things together, in use. It is the reason to want them and it stays the largest thing in the section.
- **Numbered pins** sit on the things themselves, anchored to the photo and not to the screen.
- **A label** at the pin gives the thing's name when asked.
- **The list** holds one row per pin: the same number, a close crop, the name, the price or the note, and one action.
- **The link** is one shared "hot" state. Whichever end the visitor points at, the pin and its row change together.
- **The rest gate** lets pins exist only while the photo is still and showing what they describe.
- **The phone version** keeps photo and list on one screen and replaces hover with tap and with the list's own scrolling.

What breaks when a part is missing: without the real photo the pins point at a drawing of a promise, and nothing has been proved. Without numbers, the link exists only while something is hovered, so it is lost on touch, in a screenshot and under reduced motion. Without the label, the visitor must look away to the list to learn what a pin is. Without the list, prices and actions land on the photo and bury it. Without the link, the page is a photo with a product grid beside it, and the visitor matches them by eye. Without the rest gate, pins slide off their things whenever the photo moves, and a pin that is wrong once is not trusted again. Without a designed phone version, the pins are hover-only decoration. Without the still zone, words ride the part and can't be read; without the pins under them, regions are invisible to touch and keys.

The move comes in two families:

- **Shop:** the things are separate items for sale. Rows carry price and an action, and the photo may be one of several that take turns.
- **Plate:** the things are parts of one object. Rows or cards carry a short explanation, there is no price per part, and the buying action belongs to the whole object.

It also has three ways to label. **Numbered dots** keep the photo clean and show the name on demand; they are the default. **Open tags** (a small dot, a short leader line, a tag that always shows the name) suit two or three items with clear space beside them, where the tags can double as the list. **Side labels** (a small mark on the part, a thin line, and words held still in a zone beside the subject) are for a subject that moves while it is being explained: the mark travels with the part and the words stay where they can be read.

A thing larger than a pin can also be its own target. Its **region** of the picture answers the pointer and its name travels beside the cursor. Regions are added to the pins and never replace them, because a region has no mark to see, to tap or to tab to.

## 3. Decisions

| Decision | Why it works |
|---|---|
| One photo of the things together, and it is the client's own | Things seen in use carry scale, fit and how they go together, which a grid of separate shots can't. Because every row is cut from that photo, the visitor trusts that what they point at is what they get. |
| Pin positions are measured on the photo and stored as fractions of its drawn box | A pin is a claim about a place in the picture. Tied to the picture's own box it stays true at every size, crop and zoom; tied to the screen it drifts the first time the layout changes. |
| The pin and its row carry the same number, drawn the same way, and numbers run down the photo in the list's order | A shared number is a link that needs no motion and no pointer: it works at rest, on touch, in print and at a glance, and the highlight only confirms it. Numbered top to bottom, each row sits roughly level with its thing, so the trip between the two is short. |
| One hot item at a time, set from either end, changing in the same frame at each end | Two things that change together are read as one thing. Any delay between pin and row turns "the same object" into "one caused the other". One at a time keeps the answer to "which?" single. |
| Hover only lights and previews; click, tap and focus commit and stay. A click, tap or Enter on a pin brings its row into view; nothing done to a row ever moves the photo or the page | A page that scrolls under a hovering pointer takes the target away from it, so hover changes colour and nothing else. A deliberate press is a request, and the row may be off screen, so it is fetched. The photo is already in view, so lighting the pin is enough. Hover costs nothing and should cost nothing to leave. A click is a choice, so its highlight stays while the visitor moves to the row's action. Focus and tap get everything hover gets, so no one is left out. |
| The photo carries only a name on demand; price and action live in the row | The picture stays a picture. The action sits in a place that doesn't move with the photo and has room for a real target, a state and a price that can be read. |
| Row thumbnails are crops of the same photo, centred on the pin's point | The crop shows the same light, angle and colour as the thing pinned, which is the strongest proof that row and pin are one object. It also needs no second set of images. |
| Pins exist only at rest, and only on the view they describe; they arrive one after another once the picture has settled, in number order | A pin on a moving or turned picture points at the wrong place. Hiding them during movement and returning them after is more honest than chasing the picture, and a pin that can't be hit mid-move shouldn't be offered. Arriving in turn lets the visitor count them and learn the order, and the arrival is the cue that the picture can be asked questions. Arriving together they read as decoration. |
| On a plate, the chosen part is shown by quieting the rest | Lowering everything else is contrast by subtraction: the part itself is untouched and still looks like the photo. Outlining or tinting the part would redraw the client's product. |
| Few pins: two to five, seven at most | Each pin needs a clear place to land, a label that fits beside it and a thumb-sized target. Past seven, pins collide, numbers stop being remembered, and the picture becomes a diagram. |
| On a subject that moves while it is explained, the mark rides the part and the words stay still in a zone beside it, joined by a thin line | Reading needs a still target and pointing needs an exact one. Splitting them gives each what it needs: the eye reads in a column it can predict, and the line carries the claim to the right place wherever the part goes. Words that ride the part can't be read and cover what they name. The mark is not a control, so nothing pressable moves and the rest gate still holds for pins. |
| A thing with a clear outline is its own target: its region answers the pointer, its name travels beside the cursor, and a press opens a short note where it was pressed | The eye is already on the part, so naming it there costs no look away, and the picture carries no marks until asked. The name at the cursor is the only sign that an unmarked area can be pressed, so it also says what a press does. A note that opens at the press keeps the part and its explanation in one glance. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Picture and anchors

- **Fit the photo by its subject, not its file.** Measure the subject's bounds once (ignoring empty or transparent margin) and size the photo so the subject takes two-thirds to five-sixths of the frame's height on desktop. Less and the pinned things are too small to point at; more and labels have no room beside them.
- **Anchor to the drawn image.** Pins are children of a box that matches the image's drawn rectangle exactly. If the photo is cropped to fill, check at 360px and at the widest layout that every pinned thing survives the crop; if one doesn't, fit the photo instead.
- **Where a pin lands.** On the thing's largest plain area, not its edge, and never on a face. Keep it 6–8% of the photo's shorter side in from the frame, so a label can open without being cut. Keep pin centres at least 48px apart at the smallest layout: that is one thumb target plus a gap. If two things can't be kept apart, pin the group once and list its members in the row.
- **Several photos taking turns.** Fit every photo into one shared box with the subjects' bases on one floor line (the shared floor box in [s01](s01-variant-stage-retint.md)), so the list, the pins' general area and the floor never jump between photos. A cut-out subject stands on a contact shadow, by the values in s01.
- **Columns.** Photo beside list on desktop, the list column 320–480px wide. Under 320 a name and price wrap to three lines and rows lose their rhythm; over 480 the trip from pin to row is long enough that the link has to be re-found. The list is top-aligned with the photo so row order mirrors pin order.

### The pin

- **Visible dot 20–28px, hit area 44px.** Work the size out from the number: it needs 12px type to be read (`TOUCH.md` §5), and a digit needs about its own height again as clear space round it to sit in a circle, which gives the lower end. The upper end keeps the pin from hiding the thing it names; use it only on a large photo. Grow the hit area with invisible padding, not the drawing. A pin without a number may use a smaller dot, but only in the open-tag form, where the tag carries the name.
- **Two tones.** The pin carries its own light and its own dark: a fill, a number in the opposite tone, and an outer edge in that opposite tone again. A photo has light and dark areas, and a pin holding both tones reads on any of them. Take the two colours from the site's tokens and prove the number against the fill at 4.5:1.
- **Hot state: swap the two tones and grow by about a fifth to a third.** The swap is the signal; the growth confirms it at the edge of vision. Colour changes in 0.15–0.3 s so it feels immediate: the short end for a small pin, the long end when the row's whole ground changes with it. Scale may take up to 0.3 s with one small overshoot, because a pin that settles reads as pressed; the heavier the site's motion, the nearer 0.3 s, and never past it (`MOTION.md`: hovers stay under 300 ms). Past a third larger it starts to cover its neighbours.
- **Focus ring: 2px wide, 2px clear of the pin.** The pin's own outer edge is part of its drawing and is always there; the focus ring is a separate line that appears only on keyboard focus. The 2px gap lets the photo show between them, so the ring reads as a second shape round the pin and not as a thicker edge. 2px is the thinnest line that stays visible on a busy photo. Draw it in the pin's two tones (one line inside the other), so it shows on any part of the picture.
- **Idle cue.** One thin ring grows from the dot's edge to about one and a half to two times its size and fades, on a 2–3 s loop. That is slow enough to read as breathing, not an alarm. Start each pin's loop at a different phase so they never flash together. After the visitor has used any pin, stop every pulse: the cue has done its job, and a pulse beside a price is a distraction.

### The label

- **Side.** The label opens away from the subject's centre line, so it covers background and not the thing. Keep a clear margin of 8–16px between any label and the frame's edge: 8 is the least gap that still reads as "inside the picture", 16 suits a frame with its own border or rounded corners. A label that would break the margin opens on the opposite side; where neither side has room, it keeps its side and moves inward until it clears. Decide this when the layout is measured, not on hover, so a label never opens and then jumps.
- **Size.** One line, cut with an ellipsis, no wider than 12–16em of its own type and never more than about 40% of the photo's width. That holds a three- or four-word name; past it the label covers the neighbouring thing. It carries the name only when the list is beside the photo, and name plus price when the list may be out of view.
- **Own ground.** The label has a solid or near-solid fill from the site's tokens. Prove its text against the fill mixed with the darkest and the lightest part of the photo behind it; if either pair fails, make the fill opaque. Its contrast must not depend on where the pin happens to sit.
- **Opening.** 0.25–0.3 s on a strong ease-out: a label opens on every hover, and a hover's answer stays under 300 ms (`MOTION.md`). It travels a short way out from the pin (about half the dot's width), so it reads as coming out of the pin and is readable almost at once. Closing is quicker, 0.12–0.2 s on an ease-in, because leaving should never wait. Pointing at a row lights its pin but does not open the label: the row already shows the name, and labels opening across the photo as the pointer runs down the list would flicker. A row chosen by click or focus does open it, because that state stays.
- **Open tags.** The leader line is one to two dot-widths long: long enough to clear the dot's ring, short enough that tag and thing read as one unit; use the short end on phones. If a tag offers options (a size, a date) on hover, the option row grows in 0.25–0.3 s, the same pace as a label so the tag feels like one material. A click on the tag opens the full detail, and that detail is the path for keyboard and touch.

### Side labels (a subject that moves)

- **When.** Only for movement that is slow and guided: a tour, a slow turn, a part opening. The test is whether a visitor can read a label and still find its mark at the end of the line. If the mark travels more than the label's own width in the second or so a name and a detail line take to read, hide the labels and wait for rest, as pins do. A free or fast turn keeps the rest gate ([s09](s09-turn-in-hand.md)).
- **The zone.** A column on each side, between the subject's widest pose and whatever is fixed at the edge (a panel, the frame). Each label has a composed place in its column, set from the frame's centre in the page's scaling unit, so the set is laid out like type and not scattered by the subject. Clamp every place inside its column, so a label never slides under a side panel or out of the frame.
- **A small pull.** The label shifts sideways by about a fifth of its mark's sideways distance from the centre (a sixth to a quarter: less and the words look pinned to the page, more and the text travels far enough to blur), and its height stays fixed. That is enough to show the words belong to something moving, and little enough that the text moves a few pixels and stays readable. Fixed heights keep the lanes from running into each other.
- **Lanes.** Two to four labels at a time, each a name and at most one detail line. Past four, the lines fence the subject in and the eye has nowhere to rest. Keep at least one line's height of air between lanes, and order the lanes in each column by the height of their marks, so no two lines cross: crossed lines make two claims unreadable.
- **Side and edge.** A label takes the side its mark is on when its set appears and keeps it while the set lasts. A label that changes sides in mid-move throws its line across the subject. Words in the left column are right-aligned and words in the right column left-aligned, so every line ends at a fixed inner edge whatever the name's length.
- **Line and mark.** The line is one pixel wide and stops about half the text's size (a third to two-thirds) short of the words, so it never touches a letter. The mark is a filled dot 4–6px across: the smallest that survives on a detailed surface, and too small to look pressable, which is right because it is not a control. Line and mark are the only link, so they are not decoration: prove them at 3:1 against the ground and against the subject's lightest and darkest areas (`COLOR.md`: they take the `ui` role's 3:1, not the decorative `mark` role).
- **Words.** The name and the detail line each pass 4.5:1, the quieter line included. Nothing under 12px on screen, by the floor for scaled compositions in `TOUCH.md` §5. Where the subject can pass behind a column, the label takes its own ground, as above.
- **One clock.** Marks are read from the tour's playhead (`motion/product-in-motion.md` §7) in the frame the subject is drawn, never eased separately: a line that lags its part points at air.
- **Out of sight.** When a mark turns behind the subject or leaves the frame, its line and its words fade out together; a line ending on a part that can't be seen is a false claim. They return when the mark does.
- **Changing sets.** Each part explained brings its own set. Reuse the same few label slots: the old set fades out and the new one in over 0.15–0.25 s, the library's UI pace (`MOTION.md`). Touch a label's text only on a change of set; per frame only its position moves. A late set checks the sequence number in "Guards" below.
- **Not controls.** Marks, lines and side labels ignore the pointer, so they never block a drag on the subject. The same names stand in the list or on the part buttons, and pressing and keyboard use happen there. The tour itself (one playhead, part buttons, pause) is `motion/product-in-motion.md` §7.

### The row

- **Contents, in order:** the number badge, the crop, the name, the price or note, one action with a 44px target. The badge copies the pin's shape and type so the two are recognised as a pair before anything is hovered.
- **The crop.** A fixed portrait or square box. Scale the photo so the thing fills 60–80% of the box, centre it on the pin's point, and clamp so the crop never runs past the photo's edge. Set zoom per item: small things need more. Never zoom past the source: the crop's area in the original file should hold at least twice the thumbnail's pixels, or the row shows mush beside a sharp photo.
- **Hot state.** The badge inverts exactly as the pin does, and the row takes a border or ground change. The same change at each end is what makes them one object.
- **Row count.** Two to seven, matching the pins one for one. A row with no pin, or a pin with no row, breaks the promise of the numbers.

### The link

- **Same frame.** Setting a hot item clears the last one and marks the new pin and row together. No stagger between the two ends.
- **Hover is light, with a short grace.** Clear a hover highlight 80–120 ms after the pointer leaves, so crossing the gap between two rows doesn't flicker through "nothing". A highlight set by click, tap or focus stays until another item is chosen, the visitor clicks elsewhere, or Esc.
- **Bringing the row into view** happens on click, tap or Enter, never on hover. Move the least that makes the whole row visible, in the smallest scrolling area that holds it; if the row is already fully in view, move nothing. Leave a gap of about half a row's padding between the row and the edge it lands against, so it is clearly whole and not clipped. When the page itself must move, stop as soon as the row is clear of the window's edge and any fixed bar, so as much of the photo as possible stays in view: the link is only seen with both ends on screen. Use the browser's smooth scroll.
- **Guards.** When the photo changes, clear the hot item and hide every pin from the frame the movement starts: all together, 0.15–0.25 s on an ease-in, shrinking and fading. The hot row's highlight leaves on the same clock and curve, so the two ends of the link let go together as they lit together. That is short enough that the pins are gone before the picture has moved a pin's width, so none is ever seen pointing at the wrong place, and long enough not to read as a glitch. Give each change the next sequence number; every delayed step (a pin's arrival, a late image decode, a row's refill) checks its number is still the latest before it acts. Use transitions for the hot state so a fast second hover retargets mid-way and the last state always wins.
- **Hidden pins are gone for everyone.** A hidden pin leaves the tab order and the accessibility tree, not just the screen. If the pin that hides had focus, move focus to the photo's own container (a named, focusable region), never to the top of the page; when the pins return, focus stays where the visitor has since put it.
- **Using it stops auto-advance for good.** Where photos take turns on a timer, the first use of a pin, a row or an option ends the timer until the page is reloaded. Someone reading a row or choosing an option has started deciding; a photo that changes under them swaps the rows they were reading and empties the choice they were making. Pausing only while the pointer is over the list is not enough, because touch and keyboard have no "over".
- **A photo among moving neighbours.** Keep pins off the moving layer. Show them on a still copy at rest ([s08](s08-range-ring-arc.md)), or only in an enlarged view opened from the item ([s04](s04-detail-opens-from-item.md)); there, start the pins when the enlarging move is about two-thirds done, so they land as the picture does.

### Arrival

- **First pin about a tenth of a second after rest, then 90–150 ms apart, each taking 0.3–0.5 s** on an ease-out with one overshoot of about a fifth. This is the slow side of the note timings in [s09](s09-turn-in-hand.md), because on a still photo nothing else is happening and the count is the message. Use the short ends with five or more pins and keep the whole arrival under about a second, so it never holds up a click.
- **Open tags follow their dot:** the leader starts as the dot passes full size and takes a little longer than the dot did (0.4–0.6 s), because the eye is travelling along it; the tag opens from the dot's side after that, with its text a beat behind. The eye is led from thing to name.
- **Rows refill before pins return.** When the photo changes, the list's new rows land while the picture is still settling (the refill in `motion/micro-interactions.md` §12), and the pins arrive last, onto a list that is already true.

### Spotlight (plate family)

- **Regions in the photo's own coordinates.** Each part has a region as well as a pin, and hovering the region counts as hovering the pin: a large target for a pointer, with the pin as the target for touch and keys. Shapes, order and the travelling name are in "Regions and the travelling name" below.
- **Quiet the rest by 45–60%** with a wash of the ground colour. Below 45% the change is missed on a pale photo; above 60% the other parts stop being recognisable and the object falls apart. In and out in 0.2–0.3 s: fast enough to follow a pointer moving across parts, slow enough not to strobe.
- **The note.** A few words, short enough to read in a glance while the pointer keeps moving, set just clear of the part on the side with most room so it never covers what it names; or a small card: opened from a pin it comes out of the pin at the label's pace; opened from a region it follows "The note at the press". Three or four points at most when notes open on demand. Anything the visitor must know is also written in the visible list; a note behind a hover is a bonus, not the record.

### Regions and the travelling name

- **Shapes.** A few coarse shapes per part, drawn in the picture's own coordinates so they scale with it; a part no single shape covers takes more than one. Convert the pointer into those coordinates before testing (`motion/pointer-reactive.md`, "The shared plumbing"). Keep shapes on the thing's body and off any transparent margin. Coarse shapes are enough because the test is ordered; trace exact outlines only where neighbours share an edge and nothing ranks them ([s20](s20-place-as-the-menu.md)).
- **Order.** Test in a written order and take the first match: small things and things in front first, the large body last. Unordered, the largest part swallows everything that sits on it.
- **Size floor.** A region under 44px across at the layout's smallest size is merged into its parent or left to its pin (`TOUCH.md` §5). A region too small to hit is a part the visitor believes has no note.
- **The travelling name** sits 12–20px to the right of and below the pointer's point: the system cursor is drawn roughly that far from its point, so the low end clears a standard arrow and the high end a hand or an enlarged cursor; farther and it stops reading as attached. Nearer the right or bottom edge than its own size plus that offset, it flips to the other side of the pointer. It moves in the same frame as the pointer, with no lag, because a label that trails reads as a second thing giving chase. The system cursor stays visible, so any follow lag shows as a gap from it; the custom ring in `motion/pointer-reactive.md` replaces the cursor and may ease, and this does not. It ignores the pointer, so it never takes the hover from the region beneath. It is the only thing that moves: the region lights by the spotlight above, and nothing in the page shifts.
- **What it says.** The part's name, and under it a few words saying what a press does. It has its own ground like any label, text of 12px or more, and each line at 4.5:1 on that ground.
- **Timing.** The first appearance waits about 80 ms, so a pointer crossing the picture raises nothing (`MOTION.md`, hover intent), then fades in over 0.1–0.16 s (`MOTION.md`, micro). Between neighbouring regions the words change at once with no fade, since the label is already up. Leaving clears at once. The cursor becomes a hand over regions only, so empty areas promise nothing.
- **A written hint.** Regions carry no marks, so one short line beside the picture says in words that parts can be pointed at and pressed. Change its wording with the input in use (`motion/pointer-reactive.md`, "Phone and performance"). Without it, finding a region is luck.
- **The note at the press.** The card opens 16–24px beside the pressed point, centred on its height: clear of the cursor and of the spot pressed, so the part stays in view beside its explanation. Clamp it inside the window with the label's 8–16px margin, decided before it shows. It fades in over 0.2–0.25 s (`MOTION.md`, UI 150–250 ms) with a rise of 4–8px, enough to read as arriving and too little to count as travel. It holds the name, a few short lines (no more than read in one glance) and a close control with a 44px target. One note at a time: a press on another region moves it there, and the last press wins. The close control, Esc and a press on empty picture close it; focus goes into the note and returns to the part's pin. Its part stays hot while it is open.
- **Pointer only.** The travelling name exists for a fine pointer and never follows a touch. Focusing a part's pin shows the same name fixed at the pin, and Enter or a tap opens the same note.

### Buying

- Each row's action, its option picker, the working and done states and the flight to the bag follow [s06](s06-buying-moment.md).
- **A set action** ("add everything shown") sits under the last row, at the list's foot. One press puts in the bag every item that needs no choice or whose choice the visitor has made. A preselected default is not a choice. For the others it opens their pickers and says in words which items are waiting (the gate in s06). Show a set price beside a struck sum only when the client really sells the set at that price, and make the bag charge it.

### Without script, and for assistive tech

- **The list is ordinary markup:** names, prices and real links or forms. It is complete without script.
- **Pins are in the markup too,** placed by percentage, each a link to its row's anchor. With no script the numbers still match, a pin still jumps to its row, and the targeted row can still take the hot style.
- **Names.** A pin's accessible name is its number, the thing's name and its price. Pins come in number order in the document, before the list. Focusing a pin shows its label and lights its row; Enter brings the row into view and moves focus to its action.
- **Text stays selectable.** Names and prices are things people copy.

## 5. Phone

Decide five things; don't shrink the columns.

1. **Photo and list share one screen.** The photo comes first at full width, capped at 60–70% of the viewport's height, and the list docks directly under it with no section gap. The link only works while the two ends can be seen together. Take that height from the viewport once and hold it. A phone's address bar sliding away changes the viewport height by a little with no change of width, and a photo resized on each of those changes twitches under the thumb. So measure again only for a new width, or for a height change too large to be the bar.
2. **The list turns sideways when it is long.** Up to three rows stay stacked. More become one horizontal snapping row, each card about 80–88% of the screen's width, so the next card shows an edge wide enough to read as a card and says "more". Browsing rows then never pushes the photo off screen.
3. **Tap and scroll replace hover.** A tap on a pin lights it, shows its label and snaps the list to its card. A tap on a card's body lights its pin. The card resting in the snap position lights its pin with no tap at all, so swiping the list walks the photo's pins in order. A second tap, or a tap on the photo, clears. A tap on a region opens the sheet at once, headed by the part's name, since no label came first; the hint says "tap" in words.
4. **Options and notes open as a bottom sheet.** It rises in 0.4–0.5 s (`MOTION.md`: drawers and dialogs end by 500 ms) on a curve that starts fast and settles long, like a card pushed up; the taller the sheet, the longer. It takes at most three-quarters to five-sixths of the viewport, so a strip of the page stays visible above it: that strip says the sheet is a layer over the page and gives a place to tap to dismiss it. It carries the crop, name and price at its head, because it covers the row it came from. One sheet at a time. Scrim tap and Esc close it and focus returns to the control that opened it. Make the sheet a child of the page's root while it is open: a fixed layer left inside a section that is scaled or moved is positioned against that section and not the screen. For a plate, keep the sheet under 40% of the height and give it previous and next: the hot pin stays visible above while the visitor steps through the parts by number.
5. **What drops.** Pointer cursors, region hover, option rows that grow on hover. The set action keeps everything it shows on desktop. Pins keep a 44px target at the same drawn size; labels show the name only. Side labels and their lines drop too: a portrait frame has no side columns, and a line squeezed over the subject hides it. The part being explained is named in one caption line under the subject, name first and detail after, changing with the set; the marks may stay, since each still shows where.

Vertical movement always belongs to the page. Nothing on the photo captures a swipe.

## 6. Reduced motion

It becomes a numbered plate: the finished state, changed in cuts.

- Pins are simply there once the photo is at rest. No spring, no stagger.
- The pulse is replaced by a still outer ring at low opacity, so the pins still look pressable.
- Hot is the inversion and the row's border, applied at once, with no growth.
- Labels and notes appear in place; the spotlight is a cut.
- Bringing a row into view is a jump, and on a phone the list snaps without gliding.
- The sheet appears without sliding, or with a fade under 150 ms.
- A photo change swaps picture, rows and pins in one frame.
- A subject on a tour stands still in each part's explaining pose, chosen by its button; side labels and lines are drawn in place, and a new set is a cut.
- The travelling name still follows the pointer, since the visitor causes that movement, but appears and goes without a fade. The note at the press appears in place.
- Adding to the bag follows the reduced version in s06.

The test: a single still of the section lets a stranger match every pin to its row.

## 7. Use it when / not when

**Use it when**

- **A range** shown together in one honest photo: things worn, laid, plated or arranged as a set, two to seven of them, each visible enough to point at. The shop family's native case.
- **One product with parts worth naming** (layers, fittings, controls): the plate family. Variants change the photo, not the pins, and only if every variant keeps the parts in the same places.
- **A service** with a real kit or a finished job in a photo: what is in the box, what was fitted, what each part does. Rows carry notes, or prices where the client lists them.
- **A place:** a real room or table whose contents are for sale or need explaining.
- **A product explained while it moves** (a guided tour, a slow turn, parts that open): side labels, for two to four named parts at a time.
- **A single picture whose parts have clear outlines** and are large enough to point at: regions with the travelling name, over the plate's pins.

**Not when**

- **A person** is the subject. Pins belong on what is worn or held and for sale, never on the person.
- **No real photo exists,** or the photo is generated or stock. Pins on an invented picture are invented claims.
- **The things overlap, hide each other or are tiny.** If a thing is under about 8% of the photo's shorter side, its crop is mush and its pin covers it.
- **More than seven things,** or a list that needs search or filters. That is a catalogue; use a grid.
- **Visitors need to compare** specs or prices across items. The link shows one at a time.
- **The picture turns or plays.** Pins are true in one view only; show them there and at rest (s09), or choose another layout.
- **Every note is essential.** Write a plain list; the picture can sit beside it without pins.
- **Parts shade into each other.** A region needs an edge the visitor can see; where they can't tell which part they are on, use pins alone.
- **The subject fills the frame from side to side.** Side labels need a clear column; without one they sit on the subject, so wait for rest and use pins.
- **Source resolution is low.** The crops and any enlarged view magnify it.

## 8. Don't take

- Don't carry over a subject, a kind of product or a kind of photo. The photo is the client's.
- Don't start from a remembered mood for the room round the photo. Ground, ink and accent come from `COLOR.md` and from the photo itself.
- Don't reuse a typeface, a numbering style or a label shape; type comes from `TYPE.md` and the pin is built from this site's tokens.
- Don't borrow interface dressing: panel materials, cursor treatments, indicators, ornaments on rows or buttons. Build each control from this site's tokens, and only the ones the page needs.
- Don't reuse names, row wording, note wording or button labels; copy comes from the client's facts.
- Don't invent a set discount, a price or a part. Only what the client sells and says.
- Don't carry over a detail line, a specification or a reading. Every word on a label or in a note is a client fact; an invented figure beside a real part is invented proof.
- Don't lift pin positions, crops or timings as a set. Measure this photo and derive this site's numbers from the reasons above.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/09-product-showcase-and-commerce.md`, "The annotated plate" | Pin count, placement and the shared number | Two to five pins, seven at most, numbered in the photo's reading order; centres at least 48px apart; each 6–8% of the shorter side in from the frame. |
| Same file, "The annotated plate", phone | Keeping photo and list on one screen | Photo capped at 60–70% of the viewport's height; more than three rows become a snapping row of cards at 80–88% of the screen's width; the resting card lights its pin. |
| Same file, "The annotated plate", motion options | Spotlight for parts | Quiet the other parts by 45–60% in 0.2–0.3 s; essential notes are also in the visible list. |
| `sections/10-gallery-and-portfolio.md`, "Peek, then commit" | Hover versus click on a pinned picture | Hover highlight clears 80–120 ms after leaving; click, tap and focus stay until replaced or Esc. |
| Same file, "Open the piece from where it is" | Pins in an enlarged view | Pins start when the enlarging move is about two-thirds done, and leave together when it closes. |
| `motion/micro-interactions.md` §11 Pins and rows that point at each other | The link, the label and the cue | Hot in the same frame at each end; hover only lights, a press brings the row into view; label opens away from the subject in 0.25–0.3 s and keeps 8–16px from the frame; pulse stops after first use; using a pin, row or option ends auto-advance. |
| Same file, §11, arrival and crops | Order and pace on a still photo; thumbnails from the photo | First pin a tenth of a second after rest, 90–150 ms apart, 0.3–0.5 s each, all inside a second; all out together in 0.15–0.25 s. Crop centred on the pin, thing at 60–80% of the box, source holding at least twice the thumbnail's pixels. |
| Same file, §12 Data that changes without flicker | Order against the pins | Rows refill while the photo settles; pins arrive last. |
| Same file, §21 Hit areas that match what you see | The pin's target | Drawn at 20–28px, pressed at 44px through invisible padding; focus ring 2px wide and 2px clear of the pin's edge; a hidden pin is out of the tab order. |
| `TOUCH.md` §2 Translate every hover, and §6 Compositions on a phone | Tap and list scrolling in place of hover; sheets for options and notes | The resting card lights its pin; sheet up in 0.4–0.5 s, at most three-quarters to five-sixths of the height (under 40% for stepping through notes), child of the page's root. |
| `motion/product-in-motion.md` §7 The guided tour | Labels beside a moving subject | Two to four at a time in side columns; each shifts sideways by about a fifth of its mark's distance from the centre (a sixth to a quarter) at a fixed height; lanes ordered by mark height so lines never cross; mark 4–6px and line at 3:1, words at 4.5:1 and 12px or more; hidden while the mark is out of sight. |
| `sections/09-product-showcase-and-commerce.md`, "The annotated plate", desktop | Regions as targets and the note at the press | Plain shapes in the picture's coordinates, tested small and in front first; no region under 44px across; note 16–24px beside the pressed point, in over 0.2–0.25 s with a rise of 4–8px; a written hint beside the picture. |
| `motion/pointer-reactive.md`, "A cursor that says what a click will do" | A name that travels with the pointer | 12–20px right of and below the pointer, flipping near an edge; no lag; first appearance after about 80 ms, then 0.1–0.16 s; instant between neighbours; fine pointer only, with the pin as the route for touch and keys. |
