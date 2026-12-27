# s04: The detail opens out of the chosen item

## 1. The idea

The detail view is the thing the visitor picked, brought closer, so opening it feels like picking the item up and never like going to another page, and they trust they can put it back.

## 2. How the parts fit

There are seven parts, and each does one job for that idea.

- **The slot** is where the item sits while browsing. It is the address the item leaves from and returns to.
- **The traveller** is the item's own image, the same picture the visitor pressed. It is the only thing that crosses from browse to detail.
- **The emptied slot.** While the traveller is out, its place in the set is empty. There is one item, and it is in one place.
- **The receding scene.** The rest of the set steps back (dims, softens, closes up or drifts off) but stays a place the visitor can still sense.
- **The landing.** A fixed spot with a ground under it and room beside it, where the item is large enough to show what the slot could not.
- **The detail content.** Name, facts, options and the action arrive after the item, in a short ordered cascade.
- **The way back.** A close control, Escape and the same path in reverse, ending on the same slot with the scene exactly as it was left.

What breaks when a part is missing: without the traveller, the detail is a new picture that replaced the old one, and the visitor has to work out that it is the same thing. Without the emptied slot there are two of the item, and the large one reads as a pop-up preview. Without the receding scene (a flat cover or a dark scrim instead) the visitor has left the shop and the close button is a page change. Without a ground at the landing, the item is an enlarged image floating over a page. Without the reverse path, the trip one way was decoration. Without content that waits for the landing, words and item compete and neither is read.

The move comes in four families. Most choices below depend on which one a site is in.

- **Still anchor:** the chosen item is already the largest thing on screen. It does not move at all. Everything else moves away from it and the content arrives beside it.
- **Flight in the scene:** the item is small in its slot. It travels to a landing inside the same scene and grows, while the scene recedes around it.
- **Flight to a page:** the detail needs a scrolling page. The page fades over the scene while a copy of the item's image flies from its slot into the page's image box.
- **Fold to a page:** the item already fills the screen on its own ground, and the detail needs a scrolling page. The ground shrinks into the page's image box, the item's objects go with it to their places in the box, and the page is drawn round them.

Still anchor keeps the most context and costs the least motion. Flight in the scene has the strongest "this one, lifted out" reading. Flight to a page is the only one that carries long content, and it keeps continuity for exactly one element, so that element has to be right. Fold to a page is flight to a page turned inside out: nothing covers the scene, because the screen the visitor was on becomes the top of the page they are going to.

Two optional parts sit at either end of every family.

- **A look-closer step** (a hover that turns or lifts the item, a first press that brings the view up to it) is cheaper than opening and comes before it.
- **An opening** comes after the landing. An item with a real inside (a lid, a flap, a door, a hinged front) opens once it has landed and shows its first content on the inside face. Without it, such an item lands shut and the detail is a panel next to a closed thing. With it, the detail is seen to come out of the item.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The item travels as itself, fully opaque, from first frame to last | The eye tracks one object through continuous movement and treats it as the same thing. Any fade or crossfade on the subject is read as "that one went, another came", which is the page change this move exists to avoid. |
| The slot empties in the frame the traveller appears and stays empty until it returns | Two copies make the large one a preview of the small one. One copy makes it the item. The gap also marks where it will go back, so the return needs no explaining. |
| The first frame of the flight is identical to what was on screen | A jump of a few pixels, a different crop or a different face at the start is seen as a swap, however smooth the next half second is. The traveller starts from the measured rectangle, in the pose the item had when pressed, including any hover state. In a scene that never rests, that means the pose and speed of this frame, not a stored home. |
| The scene recedes; it is not covered by a scrim | A scrim says "the page is suspended". A scene that dims and softens says "you are still here, looking at one thing". The brand's atmosphere survives, and the way back is visible the whole time. |
| Either the item moves or the scene moves, by how large the item already is; when the item is the whole screen, its ground is what travels | Attention can follow one large change. An item that is already dominant gains nothing from travelling, so the scene closes up round it. A small item must travel, so the scene only fades. Moving item and scene far at once splits the eye. An item that owns the screen has nothing to travel across, so the screen's own ground draws in to become the page's image box. The visitor watches the place they were become the top of the place they are going, and no cover is needed. |
| Neighbours are gone before the item arrives | Things that fade faster than they move never arrive anywhere, so nobody watches them. The last thing still moving should be the item, landing. |
| The item lands on something | Growth alone reads as zoom. A shadow that tightens under it, a surface, or a box with room beside it reads as placed. Placed things can be picked up again, which is what close does. |
| Words come after the item, in order, with the action last | Text that arrives during the flight is not read and steals from the flight. Text that rises once the item has nearly settled reads as a result of the landing, and the cascade ends on what to do next. |
| The landed item opens into its own content | A panel next to the item says "about this". A first inside face that swings into view, or a ground that becomes the page's first box, says "this came out of it": the content has an origin, so the eye does not have to join two things. It waits for the landing because an item that changes shape in flight is no longer one object on one path. |
| A look, a drag and an open are three inputs, and only a still press opens | In a dense set a press is often a question, not a decision. A cheap, reversible look (hover, first tap, an approach) answers it and makes the open feel chosen. It also gives touch a state that hover gives a mouse. When the scene is draggable, letting go over an item must not open it, or exploring is punished, so only a press that barely moved counts. |
| Close retraces the path, a little quicker, to the same slot in the same scene, with the item shut again, and only while the landing is in view | A reversible trip feels like handling an object; the visitor learns they cannot get lost. Quicker because the destination is already known and the return is not the show. The item goes home in the state its slot holds, or the last frame is a swap. A reverse that starts from a landing scrolled out of sight begins with something the visitor cannot see, so from there a plain change is the honest one. |
| One clock drives the open (in a sprung scene, one set of targets), and it can run backwards from any point | When every part reads from one progress value, nothing can run ahead, and Escape pressed mid-flight reverses from where things are. Separate timers leave a title on screen over a scene that has already come back. Where the scene already runs on followers, the open is a new target for the same followers, which gives the same guarantee: there is one state, and close is the old target again. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved with a reason. Sizes are given against the design frame; frame, units and the shared floor for the browse state are as in `s01-variant-stage-retint.md` and are not repeated here.

### Measuring and the traveller

- **Measure at the press, not at load.** Read the item's on-screen rectangle in the same frame as the press. The scene may be drifting, mid-throw or scaled since layout.
- **Tilted items need their drawn outline.** For an item on a turned plane or in a 3D scene, work out where each corner is drawn on screen and take the smallest upright rectangle that holds them. Layout size is wrong there, and the error shows as a jump in frame 0.
- **The traveller lives outside the scene's containers.** Put it in a layer above any tilted, clipped or blurred parent. A parent that clips or blurs would clip or blur the item mid-flight, and a tilted plane can pass in front of it.
- **Or keep it in the scene and bring it nearest.** Where every item shares one 3D space and no parent clips or blurs, the item can stay where it is: give it the nearest depth in frame 0 and sort draw order by depth every frame. It needs no copy, and the slot empties by itself. As soon as any parent clips, use the outside layer.
- **Leave from the live pose.** In a scene run by followers or springs the item may be drifting, bobbing, leaning with the pointer or still coming home from a throw. The open changes its target and nothing else: position, turn and speed carry over from this frame. Never reset to a home pose first; that reset is the jump the first-frame rule forbids.
- **Start in the pose shown.** If hover has turned the item to face front or lifted it, the flight starts from that face and that size. If it is still in its resting pose, finish that turn inside the first fifth of the flight, so the item is recognisable for the rest.
- **Hide the source in the same frame.** Not a fade: one frame with two copies is visible as a flicker of doubling.
- **Scale by one ratio.** Take the ratio from one dimension (usually height) and scale uniformly. Never stretch the item to fill the landing box. If slot and landing have different shapes, animate the crop and the corner radius; the picture inside keeps its proportions.
- **Fit by the object, not the file.** Place the landed item by its visible bounds, with its base on the landing's ground line. Alternate views (back, close-up, a turning sequence) are fitted to the same box, widened a little if parts swing outside the outline, so changing view never shifts or resizes it.
- **Fly what is already decoded.** The traveller uses the image the slot was showing. A larger file loads meanwhile and is swapped in underneath after the landing, once decoded. Starting a flight on an image that is still loading shows an empty box crossing the screen.
- **A separate still copy is allowed.** If the browsing layer is built for motion and the detail needs a crisp, interactive item, swap to an identical copy only when the two are at rest on the same rectangle.
- **When the ground is the traveller** (fold to a page). The full-screen field is one flat rectangle, so it may scale in width and height separately: a flat colour has no proportions to distort. A field with a texture, a picture or a gradient cannot; crop it. The objects standing in it are separate travellers, each scaled by one ratio as above, each with a place in the box given as shares of the box. One layout function works out the box and those places for the fold and for the page alike, and runs again on resize, so the last frame of the fold and the first frame of the page cannot disagree.

### The flight

- **Duration follows distance and growth.** Budget about 0.4 s, the least in which the eye can pick up a moving thing and follow it, then add about 0.1 s for each quarter of the screen's diagonal crossed and for each doubling in size. A short hop comes out near half a second; a full crossing with large growth near a second. Take a tenth or two off where people open many items in a row. Under the 0.4 s floor the path is not seen, only a cut with a smear. That is acceptable only in the flight-to-a-page family over a short distance, where the page fade carries the change.
- **Curve.** Ease-out when the item is small and the press should feel answered at once: two thirds to three quarters of the distance in the first third of the time, and only the last few percent in the final third, which is the landing. In-out when the item is large or the whole scene reads from the same progress: about a sixth of the distance in the first third, two thirds in the middle third. The slow start reads as weight, and the scene's parts stay in step.
- **Scale origin at the item's natural attachment.** Its top if it hangs, its base if it stands, its bottom corner if it is anchored to a floor line. The item then grows the way it is held, and the anchor point travels on a clean path.
- **Growth.** 1.1–1.2× for an item that was already the front of the set: enough to register as "closer", not enough to need a new image. Up to about 2× from a small slot. Past that, the slot image goes soft before the larger file arrives, so either cap the growth or make sure the swap lands within the flight.
- **Landed size: half to most of the frame's height.** The test is whether the visitor can now see something the slot hid (texture, finish, the back). If not, the open delivered nothing.
- **Straight or carried.** A straight path for short hops and for moves within one plane. When the item is set down on a surface, carry it: lift it above the straight line by 5–8% of frame height, peaking before the midpoint, so it climbs first and is lowered onto the surface at the end. Let sideways travel finish slightly before the drop, and growth start slightly after the move. Three properties ending together read as a scale tween; offset, they read as a hand.
- **In a sprung scene, tune the follower to the same budget.** Set stiffness so the item is within a pixel or two of the landing in the time the duration rule gives, and damp it critically (`MOTION.md` principle 14). A flight is not a throw, and an item that passes its landing and comes back reads as loose. Channels may have their own rates, kept within about half of one another so they stay one gesture: size a little quicker than position, so the item is at reading size as it arrives, and opacity slowest, since nothing should blink.
- **A fold takes 0.9–1.2 s.** Every pixel on screen changes, so it sits at the long end of a scene change and uses the in-out curve at its strongest: almost nothing moves in the first sixth, and the press is answered by the controls fading. A full-screen change that starts fast reads as a flash. It stops at 1.2 s (`MOTION.md` principle 9) because the page's text is still to come; with that text it counts as a staged open in the budget below.
- **A showing beat, only for slow opens.** Before travelling, the item may present itself once (a turn, a tilt, a lift) in under a second on a symmetric curve: long enough to register the side that was hidden, short enough to stay one gesture with the flight. It answers "what does the rest of it look like" at the moment of most interest. It belongs to a few considered objects, and it is skipped whenever its media is not ready and always on the way back.

### What the scene does

Pick one. Every option runs from the same clock as the flight.

- **Wash out** (flights). Opacity down to between nothing and about a fifth, with a blur from a few pixels to about ten, done by two thirds of the flight so the scene is settled before the item lands. The more the set should stay readable as a place behind the detail, the more opacity it keeps and the less blur it needs. A detail that sets text over the scene needs the scene close to gone. Blur is the costly part: on a slow device drop it and keep the opacity.
- **Close up into a stack** (still anchor). Pull every other item toward the anchor to between a quarter and a half of its distance (less for a longer set, so the stack stays beside the anchor) and rescale it for its new place. Dim it to between half and two thirds: still recognisable as the set, too weak to compete. Blur until edges cannot be read (6–10px at design size) and take a little saturation out. Give the change one and a quarter to one and a half times the length of a browsing step, on an in-out curve, so it is felt as a change of mode and not as another step. Structural lines of the scene (a track, a shelf edge) are clipped short so they end behind the stack.
- **Disperse** (flight from a ring or cluster). Each other item drifts away from the chosen one by 15–20% of frame width, shrinks toward half size, and fades about one and a half to two times faster than it moves, so it is invisible by 45–70% of progress. Good up to about eight items; more is a crowd leaving. When the set surrounds the landing (a ring round the middle of the frame), send each item along its own spoke from the scene's centre and on past the frame edge. Paths then never cross each other or the landing, so the limit rises from about eight to ten–fourteen, by how far apart the ring can hold them.
- **Clear by rank** (long, slow opens). Items leave nearest first, one every three to five frames: a gap the eye reads as a ripple and not as separate events. Every item past the first half-dozen or so leaves with the last of those, so far items do not trail in after the item has landed.
- **Cover** (flight to a page). The page fades in over the first half to two thirds of the flight, so it is solid before the traveller lands. The traveller sits above the page, so it is the one thing that belongs to scene and page alike.
- **Draw in** (fold to a page). Nothing recedes, because the scene is the traveller. The scene's title fades in step with the fold and drifts 6–12% of the frame along whichever axis has free room: enough to say it is leaving, too little to chase. Browsing controls fall on a steeper curve, under a fifth of their strength by the midpoint, since they went dead at the press. If the scene was between two items when the press came, it settles on the chosen one on the same clock.

Around it: hints, pagers, counters and anything that moves by itself hide, since they describe a state that has ended. The site name and the bag stay. An info block that was already on screen slides aside by about its own width to make room; it does not vanish and return.

### Landing and ground

- **Leave the content a side.** The item lands off-centre, at about a third of the width, with the content column on the other side. Centred is right only when the content sits below it (phone) or in a sheet over the edge.
- **Size is the smaller of two limits:** the height share and the growth cap above. A short window then shrinks the item, and a tall one cannot push it past what its image holds. Work the landing out from the window and again on resize; a landed item moves to the new landing and nothing replays.
- **Land where the open item fits.** If the item opens after landing, place it for its opened footprint. A hinged part swung most of the way round reaches about four fifths of the item's width past the hinge edge, so the item's centre needs about one and a third landed widths, plus a margin, clear on that side, with the content column clear on the other. Where a narrowing window makes the two meet, the hinge side keeps its room and the content goes below (see Phone).
- **A small turn at rest.** An item that will open lands turned about ten degrees on its upright axis. Its thickness shows, and the swing has depth to read against. Face-on, an opening part is only a flat shape getting wider.
- **Live offsets reach zero at a hand-over.** Pointer drift, bob and lean are scaled by the progress still to run, and the follower tightens as it goes, so nothing is left over when a static page is about to draw the same things at fixed places. An item that stays in the live scene may keep a trace of pointer drift (a few pixels, a degree or two). It shows the item is still an object, and it must not move the content.
- **Shadow.** If the scene had a floor shadow, move it to the landing and narrow it to the item's footprint over the same progress. If it had none, bring one in late and accelerating: almost nothing until the last third of the landing, full at touchdown, so it appears as the item meets the ground and not under an item still in the air. Size and tint follow the contact shadow rule in s01. The gap between an item and its shadow shows its height off the ground: wide and faint while it is raised, tight and full again at the landing. In a fold, each object carries its own shadow into the box.
- **A setting behind the item** (a photograph of somewhere for it to stand) fades in during the second half of the open, overlapping the scene's exit a little. Mark the standing spot in the photograph and pass it through the same scale and crop the photograph gets, so the item stands on that spot at every window shape.
- **The pressed container may become the detail.** When a panel already names the item, grow that panel into the sheet and fly the item into it. Let the panel's leading edge pass its final place by under a tenth of its open width and settle. The overshoot is what tells the eye a surface arrived, and no more is needed.

### Order and timing

Think of one budget, **T: press to action button usable**. Start at 0.9–1.3 s. A staged open for a few considered objects may run to about two seconds. Past that, a returning visitor is waiting for a button they already know.

- **Frame 0.** Source hidden, traveller moving, scene starting to recede. Nothing waits.
- **Close control about a third of the way into the flight.** Late enough not to flash over a scene that has not yet changed, early enough that the exit is offered before the content. Place it from the landing pose, not from a measurement after the flight, so it can show before the item arrives. Focus moves to it when it is visible.
- **Content starts at 35–45% of the flight** in a quick open, and only after landing in a staged open. Each line rises 1–3% of frame height and fades in on an ease-out, over two thirds to the whole of the flight's length, so words settle at the item's pace.
- **Stagger three to four frames per item (about 50–65 ms), the whole cascade inside about a third of a second.** Under three frames the lines read as one block; much over four, as a list being typed. Order: kind or counter, name, price, description, options, action. The longer end for few lines; shorten the step as the list grows, so the action never trails the name by more than a third of a second.
- **Reset on every open.** Image tabs go back to the first view; options go back to defaults or to what this visitor last chose for this item. Never to the previous item's state.

### The opening

This is not the showing beat. That turns the item before it travels; this opens it after it lands. Use one of the two.

- **Only what really opens.** The hinged part, its inner side and the inside face are real parts of the object, and the inside face holds the item's own first content: the few facts the content column leads with.
- **Start at touchdown.** Begin the swing as the item settles, within the last tenth of the flight or a few frames after it. Earlier, a part sweeping across the scene competes with the flight. More than about a quarter of a second after, it reads as a second event nobody asked for.
- **Swing for 0.4–0.6 s, with no bounce.** Long enough to see the hinge work, shorter than the flight so it stays the flight's last beat. The short press the wrong way and the settle in `motion/3d-and-webgl.md` technique 15 are for a few weighty objects, and they add their own time.
- **Stop short of flat, at about 140–150° of swing.** Folded right back, the part lies face-on next to the item and doubles its width. Short of flat it is foreshortened, shows its edge and its inner side, and reads as held open. The gap rule of technique 15 sizes an opening whose content sits in the gap; here the content is on the face, so foreshortening sets the angle.
- **The inside face carries real text,** laid over the face as in `motion/3d-and-webgl.md` technique 4 and sized from the item's width, at technique 4's text floor. It repeats the content column, so hide it from assistive tech; the column is the copy that is read out. Under the floor, leave the face plain and let the column do the work.
- **The opening is off the critical path.** The cascade and the action do not wait for the swing. They keep the timings above while the part is still moving, and T is unchanged.
- **A control owns it.** One labelled control in the content swings the part shut and open again. Its label names what the next press does, and it reports its pressed state. Shut means nearly shut, a few degrees ajar, so the item still reads as something that opens.
- **Shut before home.** On close, and on a step to another item, the part swings shut within the first third of the flight back, so the item reaches its slot in the pose the slot holds. The arriving item lands shut and then opens. A queued step skips the opening of any item it passes through.

### Folding the screen into a page

- **The box.** On a wide screen the page's image box takes 30–40% of the width and 55–65% of the height. That is large enough for the objects to stay near the size they had, and small enough for the item's name and first lines to sit under it in the first screen.
- **Hold one edge.** The box shares an edge with the screen, usually the top, and the field shrinks toward it: three edges move and one holds. A field shrinking toward its own centre reads as the picture going away. Anchored, it reads as a blind drawn back to uncover the page.
- **Colour runs on the same progress.** The field mixes from the scene's ground to the box's tone while the page's ground is uncovered round it. Take box tone and page ground from the scene's ground by `COLOR.md`, so the three read as one family, and prove the ink on the mixed colour at the midpoint (`motion/transitions-between-states.md` technique 10).
- **Hand over at rest.** When the fold ends, swap scene for page by the still-copy rule above. Any scroll-linked drift the page gives those objects is zero at the top of the page, so the swap cannot be seen.
- **Content after the edge has passed.** Text under the box starts once the shrinking field has cleared its place, in the last quarter of the fold or at its end, and then cascades as above. Earlier, it would be set on a moving ground.
- **The way back depends on where the visitor is.** While most of the box is in view (a starting value: scrolled less than half the box's height), the home control clears the page in 0.2–0.35 s and the fold runs backwards at full length. Deeper in the page the box is out of sight, and the scene fades in as any page change on the site does.
- **Keep it for this one door.** Every other page change stays a plain out-then-in (`motion/transitions-between-states.md` technique 1). If every link folded, the fold would stop marking this door.
- **It is a real page.** The address changes when the fold starts, the page loads directly at that address with the box already in place, and the browser's Back follows the way-back rule. Scroll, a key or a press during the fold is never swallowed: Escape and Back reverse it from where it is, and anything else jumps it to its end and then acts on the page. Focus lands on the page's heading, and on the item's control after the way back.

### Inside the detail

- **Next and previous.** The old image leaves against the direction of travel by 5–10% of frame width: enough to state direction, short of crossing the content. It shrinks a few percent, softens and fades, and the new image arrives from the opposite side as the reverse. Give the pair about the flight's length. Text changes in the hidden moment (s01). A press during a step is remembered, latest only, and runs when the step ends; presses never stack and a step is never cut short.
- **Keep the scene true.** Behind the detail, the emptied slot moves to the new item: the old source reappears and the new one hides. Close then flies to the right place. In the still-anchor family browsing simply continues, and the stack stays closed up behind whichever item is now in front. Pressing a different receded item while the detail is open switches to it by the same step, with direction taken from where it sits in the set; it does not close and reopen.
- **Alternate views** crossfade in about a third of a second (a cut looks like a fault, and longer gets in the way of comparing), and only once the new image has decoded. A view that grows from the thumbnail that was pressed gives the change an origin (see Library links).
- **Options act on the item.** A choice changes the landed item itself and confirms with a small pulse of a few percent. A control that changes nothing visible is left out.
- **Into the bag.** A copy flies to the bag as in s01. The item in the detail does not move. If adding also closes the detail, the source reappears in its slot with a short drop and settle. It does not fly home at the same moment as its copy flies to the bag, or there are three of it.

### Close

- **Content first and fast:** every line together, no stagger, in about 0.2–0.35 s, quick enough to read as clearing and not as a second animation. Then the item.
- **The scene returns with the item, not after it.** It starts as the content clears (0.1–0.2 s after close is pressed) and takes the length of the flight back, so set and item finish together. Neighbours come back in the reverse of the order they left.
- **Flight back at 0.75–1× of the open.** The shorter end for quick opens. The full length when the open carried a panel morph or a scene-wide change, since unwinding those faster looks like a collapse. No overshoot and no showing beat on the way back.
- **Re-measure the slot at close.** The window may have changed and the scene may have stepped. In an endless row each item is drawn more than once; fly to whichever drawing of it is now closest to the landing.
- **The source reappears in the frame the traveller lands,** then relaxes into its resting pose, and focus returns to the item's button. The scene resumes from the position it held; any drift restarts gently, not at full speed.
- **Exits:** the close control, Escape, a press on empty scene, and the item itself in the still-anchor family. Where the wheel browses the scene, the first wheel movement closes, and wheel input is then ignored for most of a second, so the tail of the same gesture does not also browse.

### Input and guards

- **A press is any release before the drag threshold** of `motion/carousels-and-sliders.md` (6–10px). That is above the jitter of a held finger or mouse and below anything meant as a drag. More is a drag and cannot open.
- **A number per open.** Each open takes the next number. Every delayed step (hiding or restoring the source, the image swap, the cascade, the end of a close) checks its number is still current. Without it, a slow step from an earlier open or close acts on the current one: the slot refills while its item is out, or an old image arrives in the new detail.
- **Cancel before starting.** Stop any running animation on the traveller and read the on-screen values before a new one begins.
- **During the flight,** browsing input is ignored and the close paths are not. An open of a second or more must be reversible from its current point.
- **An open from elsewhere still leaves from the slot.** A search result, a saved list or a link opens the item from its slot in the set, because the slot is its address and where close will take it. If the item is not in the set as shown (filtered out, or off screen in a long set), bring it back into the set first or cut to the landed state. Never fly it from the list row, which is a second copy.
- **Nothing from the closed state is reachable.** The detail is a dialog region labelled by the item's name, and the close control is a button that says so. Detail controls are inert and hidden from assistive tech while closed; scene items are inert while open.
- **Without script** the set is a plain list of links, each with its name, price and action, and every item has a real address. The flight is an enhancement laid over that address, so the browser's Back closes the detail and a shared link opens it directly, already landed.

### The look-closer step

- **Hover:** the item turns to face or lifts in a third to half a second (quick enough to keep up with a moving pointer, slow enough to see the turn), growing from a few percent to about a fifth (the low end where items overlap and a large change would hide neighbours). Neighbours make room by amounts that fall off with distance and reach nothing within a few neighbours, so the far end of the set never shifts.
- **An item that opens hints at it.** In the look-closer state its hinged part comes a few degrees ajar, 5–8% of the full swing: enough to show there is an inside, too little to show what is in it. That is the promise the opening keeps.
- **Hover ends at the stage edge, not the item edge.** Give the hover-out boundary to the whole stage. The item last pointed at keeps its state across gaps and overlaps, and only leaving the stage clears it. With a boundary per item, states flicker wherever edges overlap.
- **An approach** (the view moves up to the item) takes about a second: the whole view is moving, so it needs longer than a single item's flight to stay comfortable, and much longer makes the second press wait. Ease position harder than rotation, so most of the distance is covered before the view has finished turning to face the item. The item is near first and squared up last, and a sliver of each neighbour stays in frame as context.
- **Say what the next press does.** A short hint line changes with the state, and a small label by the pointer or on the item names the action. On touch the label sits on the item.
- **Keyboard.** Each item is a button labelled with its name and price. Focus gives the same state as hover. Enter opens. Arrow keys move through the set.

## 5. Phone

Decide three things, and a fourth for a fold; do not scale the desktop detail down.

1. **Where the item goes.** Up, not sideways. It lands in the upper part of the screen, centred, at the biggest scale at which every one of its views still clears the content below, so changing view never resizes it. That is often smaller relative to the stage than on desktop, but most of the screen's width. The formula gives a short flight here; don't pad it. An item that opens needs its opened footprint inside the screen: cap its width so the swung part stays on screen, or open it less far.
2. **What holds the content.** Three or four lines and an action fit a bottom sheet inside the safe area, with the action in thumb reach. When the sheet is short of room, the long description goes first and the facts and actions stay. It must then be readable behind a control in the sheet; the inside face does not count, since it is hidden from assistive tech and too narrow here. Anything longer goes in a normal section under the stage, and opening scrolls to it smoothly. The stage then keeps a cropped view of the item and its nearest neighbours.
3. **What the scene gives up.** Blur goes first. Dispersing items leave by the screen edges. Pointer-driven effects are off. If the item stands on a setting, shift the setting's crop so its landing spot stays in view.
4. **What a fold lands on.** The box is about three quarters of the screen's width and a little taller than wide, at the top with a margin each side, so the page's ground shows round it and it reads as a box and not a banner. The content is a normal page under it. The scene's title leaves upward, since there is no room at the sides.

Input: the first tap gives the look-closer state and the second opens, and the hint says so. A sideways swipe on the opened stage steps to the next item; vertical movement always belongs to the page. The close control is at least 44px, on the item's corner or at the top of the screen, and the system Back closes the detail. A picker opened from inside the detail is attached to the page root. Inside a transformed stage it would be positioned against the stage and not the screen.

## 6. Reduced motion

It becomes two finished pictures and a cut between them.

- A press shows the detail state at once: slot empty, item at its landing on its shadow, scene in its receded look, all content present, focus on the close control.
- The empty slot and the receded scene stay. They are information about where the item came from, not motion.
- No showing beat, no arc, no cascade, no pointer effects, no drift in the scene behind.
- Next and previous swap image and text in the same frame. Views swap without a crossfade.
- An item that opens is shown landed and already open. Its control still shuts and opens it, as a cut.
- A fold is a cut to the finished page, and its way back is a cut to the scene.
- Close is a cut back, with focus on the item. On a phone, the scroll to the content section is instant.
- A fade of up to 0.15 s on the content block alone is allowed. Never on the item.
- Dragging the scene still follows the finger, since the visitor causes that motion.

The test: at any instant the screen is either the complete browse or the complete detail.

## 7. Use it when / not when

**Use it when**

- **A range** of four to twenty things seen together: the native case. Still anchor for a queue with one item in front; flight for a row, ring, wall or grid.
- **A person** whose work is the set: pieces open into a project view of a few facts and a handful of images.
- **A place,** or a list of places, rooms or dishes: the listing's photo flies into the detail's image box, and whatever the visitor already chose (dates, party size) comes with them.
- **One product in variants** only as the door into configuring it; the variants themselves are s01.
- **A service** only when each offer has a real image or object to travel. Without one, an accordion is honest.
- **A few items that each fill a screen** (three to six, each on its own ground): fold to a page.
- **An item with a real inside** and a first thing worth reading there: add the opening.

**Not when**

- **The detail is long.** Specifications, reviews and stories need a real page. Use the flight-to-a-page family or a plain link.
- **Slot and detail use different photographs.** Continuity needs the same picture, or the same object at the same angle. A thumbnail of one shot growing into another is a swap with extra steps.
- **There is no larger image.** Growth shows the slot image's limits.
- **Items are near-identical.** The flight proves nothing; only the empty slot says which one. Use still anchor, or focus by dimming the rest.
- **Visitors open many in quick succession** or need to compare. A flight per item becomes a toll. Use a side panel that updates in place, or a table.
- **The set is large or filtered.** Past a couple of dozen visible items the scene is a catalogue, and an open should be a page.
- **The scene is heavy.** If blur and the flight cannot hold frame rate on a mid-range phone, the continuity is lost to stutter. Cut the blur before cutting the flight.
- **The page is not built from what was on screen.** A fold needs the page's first box to hold the same objects on the same ground. If the page starts on a different picture, use a plain change.

## 8. Don't take

- Don't carry over a subject, a setting or a display fixture from another build. The scene the item leaves is this client's.
- Don't reuse a palette, a ground tone or a panel treatment because it sat well behind someone else's product; colour comes from `COLOR.md`.
- Don't reuse a typeface, a distortion or spacing treatment, or a pairing; choose type by `TYPE.md`.
- Don't borrow interface dressing: control shapes, panel surfaces, counters, labels, pointer treatments or icon style come from the subject's world or are left out.
- Don't reuse item names, descriptions, option labels, hint wording or button text. Copy comes from the client's facts.
- Don't show invented prices, counts, sizes or stock. Only what the client supplies.
- Don't lift landing positions, scales and timings as a set. Take the ranges and reasons above and derive this site's numbers.
- Don't borrow an opening. Whether this client's item opens, and how, comes from the object itself.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `motion/carousels-and-sliders.md` §14 Open in place | The four families and when each applies | Still anchor when the item is already the largest thing; otherwise fly for about 0.4 s plus 0.1 s per quarter-diagonal crossed and per doubling in size, from the measured rectangle with the source hidden in the same frame. |
| Same file, §2 Glued while held, thrown when let go | A drag never opens | A press is any release before the drag threshold; the scene resumes from the position it held when the detail closes. |
| `sections/09-product-showcase-and-commerce.md`, "The rail" and "The queue" | What the rest of the set does on open | Close up to a quarter to a half of distance at half to two-thirds opacity for a still anchor; wash out to a fifth or less for a flight; neighbours gone by 45–70% of progress. |
| Same file, "The configurator that opens from the product" | Landing inside the grown panel | Leading edge overshoots by under a tenth of the open width; content from 35–45% of the flight, three to four frames apart, action last. |
| Same file, "Into the bag, and keep shopping" | The item during and after an add | The item in the detail does not move during an add; if the detail closes on add, the source re-settles in its slot with no second flight. |
| `sections/10-gallery-and-portfolio.md`, "Open the piece from where it is" | Traveller rules | Fly the decoded slot image, swap the larger file in after landing; scale by one ratio from the item's attachment point; projected bounds for tilted items. |
| Same file, "The clicked one stays still" | Mode change versus browse step | Run the close-up at one and a quarter to one and a half times a browsing step; clip structural lines to end behind the stack. |
| Same file, "Peek, then commit" | The look-closer step | Hover state in a third to half a second; the hover-out boundary is the stage; on touch, first tap looks and second opens. |
| Same file, "A change that starts where you acted" | Alternate views inside the detail | Change views only once the new image has decoded; reset to the first view on every open. |
| `motion/transitions-between-states.md` §6 Grow it from where it was | Order and budget | Press to usable action in 0.9–1.3 s; close control a third of the way into the flight, placed from the landing pose. |
| Same file, §12 What happens to input during a transition | Guards for an open | A number per open checked by every delayed step; browsing ignored during the flight, close never ignored; next and previous queue the latest press only. |
| Same file, §13 The way back is the way out | Close shape | Content out in 0.2–0.35 s, then item and scene back together at 0.75–1× of the open, no overshoot, slot re-measured, focus back on the item. |
| `TOUCH.md` | Sheet versus section | Three or four lines and an action in a bottom sheet; longer content in a section under the stage with a scroll to it; system Back closes. |
| `motion/3d-and-webgl.md` §15 Open from the thing that was clicked, sized by the gap you need | An opening that follows a flight | Start the swing at touchdown, 0.4–0.6 s with no bounce, stopping at about 140–150°; the action never waits for it; shut within the first third of the flight home. |
| Same file, §4 Real HTML inside 3D objects | The inside face of an opened item | The face repeats the content column's first facts and is hidden from assistive tech; under a 12px floor, leave it plain. |
| `motion/transitions-between-states.md` §7 The container becomes the next thing | Fold to a page | A full-screen flat field shrinks in 0.9–1.2 s, one edge held, into a box 30–40% wide and 55–65% tall; the reverse runs only while most of the box is in view. |
| Same file, §10 One number drives the whole state | An open in a sprung scene | The open is a new target for the scene's followers, critically damped and tuned to the flight budget; speed carries over with position; drift, bob and lean scale to zero at a hand-over. |
