# s20: The place as the menu: a map, globe or scene chooses, shows what is inside before commit, and opens in place

## 1. The idea

The visitor chooses by pointing at where, sees what is there before deciding, and goes in without the place leaving the screen, so the offer is understood as a set of real places and going back is never in doubt.

## 2. How the parts fit

There are eight parts, and each does one job for that idea.

- **The place** is an honest drawing of where the choices are: a line map, a globe, or a scene with the choices standing in it. It is the largest thing in the frame and it is true, not decorative.
- **The spots** are the marks on the place, one per choice: a region's outline, a dot, a pin.
- **The list** is the same choices as words, in a fixed order.
- **One active choice** is a single value that the place, the spots and the list all read. Nothing else holds a copy.
- **The preview** shows what is inside the active choice, at the spot or level with its row, before anything opens.
- **The invitation** is the active spot's own mark, enlarged, saying what a press will do.
- **The opening** brings the chosen place's content into the same screen while part of the place stays in view.
- **The way back** is that remaining part, a Back control and Escape, returning to the same place with the same choice still active.

What breaks when a part is missing: without a true place the map is wallpaper behind an ordinary menu. Without the list, small regions, touch and the keyboard have no way in. Without one shared value the three controls disagree for a frame and the link is never learned. Without the preview the visitor has to open each place to find out what it holds, and stops after two. Without the invitation the place reads as a picture and nobody presses it. Without a remainder of the place in the opened view, the opening is a page change with a long animation. Without a way back that restores the choice, the visitor starts again from the default every time.

The move comes in three families, set by what the place is:

- **Flat map:** regions or sites on real outlines, all visible at once. Best when the areas themselves matter (service areas, districts, branches).
- **Globe:** spots on a sphere, some of them out of sight. Best when distance and reach are part of the claim.
- **Scene:** the choices are things standing in one picture or one composed view. Best for two to four choices that are each worth showing large.

And three ways to open, set by what the content is:

- **Aside:** the place slides part-way off and the content takes the freed space. For short reading content.
- **Into:** the view closes in on the spot until the spot's own picture fills the screen. For a place that ends in an action.
- **Trade places:** the chosen spot takes the stage and the one that was on stage takes its spot. For a scene of two to four.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The place is drawn from real data or a real picture, and carries three to seven spots | Accuracy is noticed before it is understood: coastlines that are right, and a handful of named places, read as a firm that knows where it works. A generic globe, or a map with a dot on every town, gives the eye nothing it can check, so nobody expects it to answer a press. |
| The spot, its region and its list row are one control drawn three times | Visitors arrive with different habits: a pointer goes to the picture, a reader goes to the words, a keyboard goes to the next stop. Three ends of one value let each use their own, and seeing the other two light at the same instant teaches the link without a word of instruction. |
| Pointing or focusing previews; pressing commits | Looking has to be free or people don't look. Two levels of commitment let the visitor sweep every place in a few seconds and spend the slower opening only on the one they want. |
| The preview appears at the choice: inside the region's own outline, on the spot, or level with the active row | A picture that sits where the eye already is doubles as the highlight. A preview in a fixed panel elsewhere makes the eye travel away from the pointer and back for every item. |
| The highlight takes the place's own shape, never a drawn circle | A border that follows the land reads as territory. A neat disc on a map reads as interface laid over a picture, and the place stops being the thing chosen. |
| One choice is always active, from first paint | A place with nothing lit gives no clue that it responds. A default spot shows the preview, the invitation and the linked list in their working state, so the first screen is the instruction. |
| The active spot grows into a mark that names the action | A dot says "here"; it does not say "press". A larger mark with a few words turns the spot into an obvious button exactly where the visitor is looking. |
| A globe turns the active spot to face the visitor, the short way round | A spot at the edge or behind cannot be read or pressed. Turning to it makes the list able to reach every place, and the turn itself shows how far apart two places are. |
| Opening keeps a piece of the place on screen | What is left of the place does two jobs at once: it labels the content with where it belongs, and it is visibly the thing Back returns to. Continuity is the difference between "went inside" and "went elsewhere". |
| A change of medium is covered or made in one frame | Going from a drawing to a photograph, or from one large clip to another, has an ugly middle. Either hide it under something from the scene, or have everything already mounted and switch in a single frame, so only finished pictures are ever seen. |
| Back is the opening in reverse, and Escape always works | People explore more when leaving is cheap. A reverse of the same move, landing on the same active spot, proves the place was there all along. |
| Motion of its own stops the moment the visitor acts | A place that keeps turning under the pointer moves the target. Idle motion is an invitation only while nobody has accepted it. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason. Frame fitting, the chrome's own unit and the sequence number for stale steps are in [s01](s01-variant-stage-retint.md) and are not repeated here.

### Choosing the place and the opening

- **Flat map** when every area is visible at one scale and the smallest region is at least about 60px across at desktop size (room for a dot and its 44px target). Smaller regions get a dot beside them and a leader, or the list alone.
- **Globe** when the places are more than about a quarter of the world apart, so a flat map would be mostly empty sea. A globe for places within one country overclaims.
- **Scene** when each choice has one strong picture or object and there are two to four. Past four, the things in the scene shrink below the size where they are worth looking at.
- **Aside** for content that is read in under a minute. **Into** when the content is a picture of the place plus one action. **Trade places** when the choices are peers and each fills the stage in turn.

### Drawing the place

- **Outlines from public geographic data,** projected for the area shown and simplified to a tolerance of a quarter to half a pixel at design size. Under a quarter, no screen shows the difference and the file only grows; over half, curves turn into visible facets and a coastline people know looks wrong. Use the fine end for a map that fills the frame. Drop islands under 1–2px, which render as dirt.
- **Line weight 1–1.5px, held constant as the map scales.** The line should look drawn with one pen at every size; a stroke that scales with the frame goes heavy on a large monitor and vanishes on a small one.
- **Draw only borders that mean something to the choice.** Merge everything inside a region and remove internal lines. Each line left on the map then answers "which choice is this part of".
- **A globe's land as dots on an even grid,** worked out once at build time and shipped as data. Set the step from the screen, not the sphere: neighbouring dots 8–12px apart at the centre of the disc at design size (on a globe about 350px in radius that is a step of 1.5–2°). Closer and the dots merge into a tone; wider and coasts break into scattered marks. Lay the rows like brickwork, so no column of dots lines up into a stripe as the globe turns. Shrink and fade dots toward the edge of the disc, or fade the surface toward the page colour by a half to two-thirds at the rim: under a half the rim still competes with the spots, past two-thirds the outline of the sphere dissolves.
- **The place bleeds past the design frame** to the screen edges. The frame fixes where things sit; the map or globe is allowed to run off, so no screen shape shows a band.
- **Ground it.** A globe gets a soft shade on its lower side or beneath it, from the page's shadow role, never black. A flat map needs none; it is the ground.
- **A scene's things** share one floor line and one size box, and those cropped by the screen edge keep at least half of themselves in view, so each is still recognised as a whole thing that continues off screen, not a fragment.

### Spots

- **Dot 12–16px across, target 44px.** Large enough to hold the accent colour against fine lines, small enough not to cover a small region. Pin drawing, two-tone legibility and label sides are in [s12](s12-shop-the-picture.md), "The pin" and "The label".
- **At rest, each spot carries the idle cue from [s12](s12-shop-the-picture.md), "The pin"** (one thin ring on a 2–3 s loop, each spot on its own phase), and every cue stops once the visitor has used any spot.
- **On a globe, a spot and its label fade with how far they face the visitor:** full while within 60–70° of the centre of the disc, gone by 80–90°. At 60° a label's width is already halved by the curve and at 70° it is a third, so the low end suits small type and the high end large; the last strip of a sphere is too foreshortened to read, and a label must be gone before its spot passes behind. A spot that is not visible is also not pressable and not announced.
- **A pin on a scene** is a ring, a short leader and a label, arriving in the order and at the timings of [s12](s12-shop-the-picture.md), "Arrival". Clip the leader to begin where the ring ends, so the ring stays a clean, closed shape with the thing visible through it.
- **Routes between spots rise with distance.** A route lifts off the surface in proportion to the angle between its two ends, so a long route arcs visibly higher than a short one (`sections/06-proof-and-trust.md`, "The real map"). The height is what lets the eye rank distances on a sphere, where length alone is distorted by the curve. Hide any part that passes behind the disc.

### The list

- **Rows at 44px or more, in an order that follows the place** (west to east, north to south, or along the route), so stepping down the list moves across the map in a way that can be predicted.
- **Active row:** the accent colour, and type larger by a quarter to a third or a marker that slides to it in 0.25–0.35 s. The slide shows direction, which a colour change alone can't. Two signals, so the active row is not carried by colour only.
- **Three to seven rows.** Under three is a toggle; over seven the list stops being read at a glance and the spots begin to collide.

### One value, three ends

- **Setting the active choice marks the region, the spot and the row in the same frame.** No stagger between ends; the stagger belongs to the preview that follows.
- **Pointer over any end, or keyboard focus on a row, sets it.** Leaving sets nothing: the last choice stays active, so the screen is never empty and the invitation never disappears as the pointer crosses a gap.
- **The keyboard path is the list.** Each row is a real button: focus previews, Enter or Space opens. Shapes and dots are pointer targets only and are hidden from assistive tech, so nothing is announced three times. The active row carries the current state in its markup, not only in colour.
- **Hit-test the outline, not its bounding box,** and where a dot sits inside a region, the dot wins. Neighbouring regions' boxes overlap; their outlines don't.
- **Late steps check they are still wanted** (the sequence number in [s01](s01-variant-stage-retint.md), "The switch"). A picture that finishes loading for a choice the pointer has left must not appear.

### The preview

- **Inside the outline (flat map).** Clip a picture layer to the region's own path and cover-fit the picture to the region's bounding box, centred on the picture's subject. Arrive in 0.5–0.7 s; leave in about two-thirds of that. The leaving picture clears first, so two full previews are never on the map at equal strength.
- **On the surface (globe).** Tint a patch round the spot with its edge broken up by the surface's own light and dark, so it reads as ground. Size it on screen, not in degrees: at overview, wide enough to hold the spot's label with a margin and narrow enough that two neighbouring choices never share a patch, which is usually a quarter to a third of the globe's diameter (an angular radius of roughly 15–20°). As the view closes in, shrink the angle in step with the zoom so the patch stays about that size on screen and keeps naming the place, not the whole face of the globe.
- **Beside the row (any family).** A picture card whose centre sits level with the active row's centre and moves with it in 0.25–0.35 s. Keep the card inside the frame: where the row is near the top or bottom, the card stops at the frame's margin and the row's marker does the pointing. Its shadow is a deep shade of the ground's own hue, for the reason given in [s01](s01-variant-stage-retint.md), "Contact shadow": a grey shadow on a coloured ground looks pasted on, and the card must read as lying on this place.
- **Moving previews share one clip.** Where several previews move, play one clip that holds every picture as a grid and draw each preview from its cell: the browser fetches and plays a single file, and every preview is on the same frame. Until that clip can paint, draw the same cells from a still, so a preview is never empty.
- **Fetch on intent.** Only the default choice's heavy media loads with the page; the rest warm on pointer-enter or focus, as in `motion/ambient-and-loops.md` §15. What this move adds: any of the three ends counts as intent, and the pointer reaches an end a fraction of a second before the press, which is usually enough for the first frames. Fetch what is left when the browser is idle, 2–5 s after first paint: after the intro has finished (so it never competes with the first screen) and before a visitor who reads the headline first begins to point.
- **Nothing essential lives only in the preview.** The name is in the list; the facts and the action are in the opened view and in the page below.

### The invitation

- **The active dot grows to about four times its width** (56–64px): room for a simple glyph and a full touch target, still smaller than the smallest region. It arrives in 0.4–0.6 s on a strong ease-out, after the preview has started, so the order is "this place, this is what's there, press here".
- **Words, two or three, that name the real action.** Beside the mark, on a small tab attached to the preview card, or round the mark. Text set round a mark may turn, at one turn per 12–16 s: at that size the letters move at about 20px a second, slow enough to read while moving.
- **A hint line under the place** says the gesture in under five words and leaves after first use (`sections/04-hero-interactive-and-try-it.md`, "A hint that leaves after the first use").
- **Only the active spot carries it.** One invitation on screen at a time; several are a pattern, not a prompt.

### Turning to face (globe)

- **Selecting a spot steers the globe to it** along the shortest arc, in longitude and tilt together, closing a fixed share of the remaining angle each moment with a time constant of 0.25–0.35 s. It covers most of the way in half a second and is settled in about one. Short end for a small globe; long end for a large one, where the same angle is more screen travel.
- **Tilt goes up to 55° when steering; 30–35° is the usual steered tilt for mid-latitude spots.** Set it from the spots: enough to bring the highest-latitude spot inside the readable 60–70° (see "Spots"). Stop at 55° whatever the spots need: beyond it the equator sits near the lower rim, the familiar outlines are foreshortened, and the visitor is looking down on a pole with no sense of which way is up. Return to a slight resting tilt (10–12°) when nothing is selected, more slowly than the steer.
- **By hand:** the drag, the coast and the guards are [s09](s09-turn-in-hand.md), "The angle and the hand". A press that moves less than the 6px drag threshold in [s01](s01-variant-stage-retint.md), "Input", is a click on the spot beneath it; more is a drag.
- **Idle turn, three settings, chosen by what the globe is for.** None, where the globe is one object in a quiet page and should only answer the visitor. A slow steady turn of two minutes or more per revolution, where reach is the message (`sections/06-proof-and-trust.md`, "The real map"). Where the globe is the menu, the same slow turn, stopped by any selection or drag and held for the 2–4 s in [s09](s09-turn-in-hand.md), "Idle", before it ramps back. Use the long end here: the visitor has just been shown a preview and needs time to read it, and a spot that drifts off while being read undoes the selection.

### The opening

- **Aside.** One move of 1.0–1.3 s on a strong in-out curve. The place travels about a third of the frame's width; the content enters from the opposite edge on the same clock and stops against a strip of the place about 5% of the frame wide and never under 56px. That is the narrowest strip that still shows recognisable lines and holds a 44px Back control. In the content, the picture lands first and the text rises after it in a short stagger. If there are several places' content in a row, it opens on the chosen one; the row itself is `motion/carousels-and-sliders.md`.
- **Into.** Two steps on one value: overview to region in 1.2–1.4 s, region to ground in 2–2.5 s, each in-out. A jump across two steps takes the sum, so the distance always costs the same. Grow the place exponentially (roughly ten-fold or more over the last step, enough that the spot's surroundings fill the screen), which keeps the apparent approach speed even; a linear scale crawls and then lunges. A cover from the scene's own world fills the screen across the middle fifth of the last step, the swap happens under it, and it clears over the next third (`sections/04-hero-interactive-and-try-it.md`, "Hide the swap behind something that belongs to the scene"). The new picture's layers rise from below, far layer first and near layer last, each starting 6–8% of the step later; set the place's name in the gap between two of those layers, so part of the picture passes in front of the letters and the name belongs to the scene instead of lying on top of it. The action arrives in the last 10–15%, alone. The list, the preview and the invitation fade out over the first 10–15% of the last step, before the place has grown enough to slide under them, and are inert from that step's first frame (the rule two points below).
- **Trade places.** Every state's pictures are already mounted in every position, and the switch shows or hides them; an element whose file is changed at the moment of the press has nothing new to paint until the download ends, so the previous picture lingers under the new name. Name, text, spot labels and the things in the spots change in one frame. Only the backdrop takes time: a 0.2–0.3 s crossfade, short because the frame-0 change has already answered the press. The order of the set is fixed, so stepping round returns to the first state exactly.
- **A layer accepts presses only while it is mostly present:** from about 60% visible on the way in, and not at all from the first frame of its way out. A control that is fading can otherwise be pressed by someone aiming at what is under it.
- **Chrome over a changed ground.** If the opened picture is brighter or busier than the place, a top shade fades in with it so the navigation keeps its contrast; prove the pair in each state.
- **The primary action is never only at the far end.** If the opening ends on the action, the same action is in the navigation or beside the place from the start.

### The way back

- **Three exits:** the Back control on the remaining strip (or a home mark), Escape, and for a stepped opening a small rail of steps that shows where the visitor is and jumps to any step. Escape goes back one step, not all the way.
- **The same move in reverse,** at the 0.75–1× of the opening set in `motion/transitions-between-states.md` §13. Use the full length for a dive, since unwinding a scene-wide change faster looks like a collapse; the short end suits the slide aside. A cut would break the claim that the place stayed there.
- **Land on the same active choice,** with its preview and invitation as they were. Focus returns to that choice's row.
- **While open, the place is inert** to pointer, keyboard and assistive tech except the Back control, and focus moves into the opened content's heading.

### Input and guards

- **The wheel belongs to the page.** Stepping an opening by wheel is only for a stage that does not scroll, with the gesture detection and one-step-per-move rule in [s01](s01-variant-stage-retint.md), "Input". On a scrolling page, a press opens and the scroll carries on.
- **Requests during a move:** keep the latest and run it when the move ends (`motion/transitions-between-states.md` §12). The active choice may change at any time; the opening may not restart mid-flight.
- **Clamp the frame time** to a few frames' worth so a stalled tab cannot swing the globe or skip the cover.
- **Draw only what is seen.** Stop the place's loop once it is covered or off screen (restart it a tenth to a fifth of a screen height before it re-enters: the low end covers ordinary scrolling, the high end a flick, and in each case the first visible frame is already current), and cap canvas resolution at twice the CSS size; past that the cost grows and the lines don't get sharper.

### Intro

- **The place first, then its spots, then the list, then the invitation.** Lines draw themselves in 1.5–1.8 s with a short stagger between outlines, or a globe fades in over about a second. Spots start as the place is two-thirds in, at the 90–150 ms spacing of [s12](s12-shop-the-picture.md), "Arrival", in list order, so the eye is walked through the list once. Routes between spots draw after their two ends have landed. The invitation is last, so the entrance ends on what to do. Whole sequence 2–2.5 s: longer than the 1.0–1.5 s of a stage intro in [s01](s01-variant-stage-retint.md) because here the drawing is the content, and no longer because the first choice waits on it; the arrival of the hero around it is [s02](s02-media-hero-arrival.md).
- **A full-bleed place fades or draws in where it stands.** It has no spare picture beyond the screen, so any travel would show the page behind it along one side for the length of the move (`motion/page-load-and-intro.md` §8).
- **Gate and failsafe** as in `motion/page-load-and-intro.md` §1 and [s02](s02-media-hero-arrival.md), "The gate".

### Without script, and for assistive tech

- The list is real links, each to that place's content further down the page or on its own page. The map is a still image or inline drawing with the default choice shown. Every place's content and the action are in the document.
- A canvas has an image role and a label that says what it shows and how to use it; if it cannot start, a still of the same globe takes its place (`motion/3d-and-webgl.md` §1 and §13).
- A change of choice the visitor made is announced by name once, without moving focus.

## 5. Phone

A phone has no hover and no room for three controls side by side. Decide four things.

1. **Which control leads.** The list, as a row of chips along the bottom inside the safe area, each 44px high, scrolling sideways and bringing the active chip into view by itself. A flat map sits above it, scaled to the width, as the display: regions on a phone are too small to press reliably, so only dots that keep 44px of clear space stay pressable. The intro copy sits on top over a fade of the page colour.
2. **What a tap means.** The first tap on a chip or dot makes it active and shows the preview and the invitation; a tap on the invitation, or a second tap on the same chip, opens. That keeps looking free. The invitation is drawn as a labelled button here, since there is no pointer to discover it. With three or fewer choices and a quick opening (trade places), one tap may open directly.
3. **How the place is cropped.** A globe is either set whole above the words at 65–75% of the width (a clear margin each side keeps its outline, so it reads as a sphere, and it is still large enough for spots to keep 44px apart), or drawn larger than the screen at 1.15–1.4 times its width, running off one side. Use the low end when spots are spread across the face and the high end when they cluster and need separating. Where the words overlap it, fade it into the page colour over the height of the text block, ending at full page colour behind the first line, so the copy's contrast never depends on which dots are passing. Never shrink it to a badge. The preview card and list move to the bottom band. A scene keeps its row of things and re-proportions it; when the labels no longer fit beside the things, the labels move to a line of their own under the things, each kept under the thing it names.
4. **What opening becomes.** Full width: the picture in the top 40–45% of the screen, text below, the Back control fixed at the top with its strip reduced to a bar. The dive keeps its cover but runs at 0.6–0.75 of its desktop time: the same zoom covers far less distance on a small screen, so at full length it looks slowed down. An action with several fields becomes a two-column grid with a full-width button.

Input: vertical movement always belongs to the page (`TOUCH.md` §3). A globe takes sideways drags only, and only when the finger lands on it. Pin leaders shorten, and labels on a small picture may be dropped in favour of the list. A phone on its side follows [s05](s05-phone-stage.md).

## 6. Reduced motion

It becomes a labelled plan: the same place, changed in cuts.

- No drawing-in, no idle cue, no idle turn, no turning text. The place is there, complete, with every spot and route shown.
- A new active choice changes region, spot, row and preview in one frame. Previews are stills; clips are not loaded.
- A globe jumps to face the chosen spot. Dragging it still works, since the visitor causes that motion, and it stops on release.
- Opening and going back are single cuts to the finished state, with no cover. The remaining strip, the Back control and Escape work as before.
- The backdrop of a scene swaps to the chosen still in the same frame as the text.
- Announcements and focus moves are unchanged.

The test: every state is a finished, readable composition, and every place can be reached and left with the list alone.

## 7. Use it when / not when

**Use it when**

- **A place** with distinct parts worth choosing between: districts, rooms, sights, trails. The native case.
- **A service** with real branches, regions or sites, each with something of its own to show (a team, a project, opening hours).
- **A range** whose items come from, or belong to, different places, when where is part of why someone buys.
- **A person** only when the body of work is organised by place and each place has real pictures.

**Not when**

- **Location doesn't change the answer.** If every region opens the same content, the map is a detour.
- **A choice has nothing to preview.** One good picture per spot is the minimum; an empty preview teaches visitors not to point.
- **Fewer than three or more than seven spots.** Two is a toggle. Past seven, use a searchable list with a map beside it.
- **Visitors need to compare places.** One at a time means no side by side; put a table below.
- **The content is long.** An opening in place suits a minute of reading. Longer content gets its own page, and the map links to it plainly.
- **Borders are sensitive or must be exact.** A simplified outline is a claim; where it could be wrong in a way that matters, use dots without regions.
- **The reach isn't real.** A globe for one town, or pins on a picture that isn't the real place, is an invented claim.
- **One-product-variants.** A variant is not a place; use [s01](s01-variant-stage-retint.md).
- **The visitor needs the action in the first second.** If the form or button would sit behind the opening, keep it on the first screen and let the place be the second section.

## 8. Don't take

- Don't carry a geography, a subject or a setting over from another build. The place is where this client works.
- Don't borrow a map's look as a theme: textures, marks, figures and lettering borrowed from cartography are dressing unless the client's own material uses them.
- Don't reuse region names, list wording, hint lines or the invitation's words; they come from the client's facts and the real action.
- Don't reuse a palette, an accent or a type pairing; colour is from `COLOR.md`, type from `TYPE.md`.
- Don't pin places the client can't source, or label things in a picture that isn't theirs.
- Don't add a cover, a dive or a turning mark by default. Each is chosen by the content's medium and the action's wording.
- Don't lift positions, sizes and timings as a set. Take the proportions and reasons above and derive this site's numbers.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/04-hero-interactive-and-try-it.md`, "The map as the menu" | The three families, the single value, preview timing and the invitation | Three to seven spots; one choice active from first paint; preview in 0.5–0.7 s and out in two-thirds of that; active dot grows to about four times its width with two or three words naming the action. |
| Same file, "The map as the menu" (opening) | Aside, into, trade places | Aside in 1.0–1.3 s with a remaining strip about 5% of the frame and never under 56px; back at 0.75–1× of that (transitions §13), landing on the same choice. |
| Same file, "Hide the swap behind something that belongs to the scene" | The cover inside a dive | Cover across the middle fifth of a 2–2.5 s step, clear over the next third, layers rising far-first, action in the last 10–15%. |
| Same file, "Scene chooser" | Trade places for two to four | Everything mounted, text and things swap in one frame, backdrop crossfades in 0.2–0.3 s. |
| `sections/06-proof-and-trust.md`, "The real map" | When the proof map is also the menu | Labels full within 60–70° of the disc's centre (a label is half its width at 60°, a third at 70°) and gone by 80–90°; highlight patch sized to a quarter to a third of the globe's diameter; selecting steers the short way with a 0.25–0.35 s time constant; as a menu, the idle turn holds 2–4 s after any selection (long end). |
| `sections/01-navigation-and-menus.md`, "The site map as objects" | Geography as the menu: keyboard path and markup | The list rows are the buttons (focus previews, Enter opens); shapes and dots are pointer-only and hidden from assistive tech. |
| Same file, "Navigation that zooms in" | A stepped zoom on one value | Durations add across steps; scale grows exponentially so approach speed stays even; Escape goes back one step. |
| `motion/transitions-between-states.md` §13 The way back is the way out | Return to a place | Reverse of the opening, same active choice restored, focus to its row; the place is inert while open. |
| `motion/3d-and-webgl.md` §11 Hit-test the shape, not the box | Regions and spots | Outline hit-testing with the dot winning inside a region. |
| `motion/page-load-and-intro.md` §8 Scene first, interface second | Intro order for a place | Place, then spots 90–150 ms apart in list order, then routes, then the invitation; 2–2.5 s in all. |
| `motion/ambient-and-loops.md` §15 Only run what is seen | Intent and idle fetching for previews | Any of the three ends counts as intent; remaining media fetched 2–5 s after first paint; loop restarts a tenth to a fifth of a screen before re-entry. |
| `TOUCH.md` §2 Translate every hover | Preview without hover | First tap activates and previews, the labelled invitation or a second tap opens; chips row brings the active chip into view. |
