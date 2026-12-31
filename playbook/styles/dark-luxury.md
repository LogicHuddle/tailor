# Dark luxury

Darkness as a frame for one precious thing. The style works by **withholding**: a dark ground, very little on the first screen, one action, and motion that takes its time to land. The product or place is lit as if it were the only thing in the room. Value is signalled by restraint and by exactness: one word placed precisely, one curve reused everywhere, one colour spent only on the action. When it works, the visitor slows down to match the page.

## Suits, and why

- **Jewellery, watches, fragrance, fine wine:** these products are made of light on surfaces, and a dark ground lets them glow.
- **Property and interiors, especially at night:** a lit city or a lamp-lit room is the product's best hour.
- **Galleries, private collectors, auction and membership waitlists:** exclusivity reads as having to ask to see more.
- **Fashion houses and boutiques:** the garment owns the screen, and the page behaves like a dark showroom.
- **Fine dining, cocktail bars, hotels with an evening identity:** the visit itself happens in low light.
- **The warm dark version:** a community, a choir, a theatre or a small independent cinema can use warm brown-black with cream. It is intimate rather than expensive, and it works where a gathering happens in the evening.

## Avoid when

- **Visitors arrive with a task and want it fast:** clinics, support, shops with big catalogues, booking-led services.
- **The page has long reading.** Light text on dark tires the eye over many paragraphs.
- **The client's world is bright and daytime:** family, outdoor, children, health.
- **It's the "predictable opposite".** The luxury dentist in black and gold is a rut of its own (`DIRECTIONS.md` §1). Dark luxury needs a reason in the client's world: night, light, rarity, ceremony.
- **The proof is thin and the style is asked to imply prestige.** Withholding only works when there is something real behind the door.

## Ranges

- **Colour:**
  - *Grounds:* true black; warm brown-black; night blue; or the product's own deepest shade.
  - *Accent:* one, as cream, a metal tone or the brand colour, spent only on primary actions and the current state.
  - *Colour as room:* a version where the whole environment re-tints to the current product's colour, deep at the top, saturated behind the headline, pale at the floor.
  - Black with gold or brass as the default "premium" palette is spent.
- **Type:**
  - A classical serif in caps, a very thin giant display, a light condensed serif at an unusual weight, or a refined grotesque in a light weight with tight tracking.
  - Small interface text widely spaced (0.2–0.3em) in caps only where the subject's own signage does it.
  - Faces in this range include Spectral and Literata, Archivo at a narrow width, or the brand's own face set lighter.
- **Layout:**
  - one line, one sentence, one action;
  - content anchored at the bottom so the image owns the upper screen;
  - navigation hidden behind one deliberate control;
  - giant type layered into the scene;
  - the trade's own physical display (a rail, a shelf, a vitrine).
- **Imagery:**
  - night footage that is naturally dark where the text sits;
  - layered photo plates;
  - products on a dark stage lit from one side;
  - portraits in low light.
- **Depth:** depth of field (blurred neighbours), layering of type between photo layers, soft long shadows, very little glass.
- **Motion level:** usually subtle; animated for showrooms and property stories. What moves: slow camera settles, a single long product change, colour flooding the room, items swaying on a rail, an overlay menu. The UI itself stays fast: menus and presses still answer within 150–250 ms.

## Keeping the client's brand in this style

- **The brand colour is the one accent.** Use it on the primary action, the current state and nothing else. If it is bright, the small area makes it precious. If it is dark, use it as the ground and let cream or white carry the type.
- **A brand with several product colours** can use "colour as room": each product re-tints the environment from its own colour. The logo and the action stay in the brand's fixed colours so the identity doesn't drift.
- **The brand face stays.** Set it lighter, larger and with more space. Restraint is a setting, not a new font. Don't import a didone because "luxury".
- **If the brand is light and daytime,** don't force it dark. Use the warm dark version only for one evening section, or choose another style.

## Signature moves

### Withheld navigation

**Move:** The first screen carries one line, one sentence and one action. The rest of the site sits behind a single quiet control ("Menu", "Navigate", "Enter") that opens a full-screen dark overlay of large links.

**Why it works:** Withholding is the signal. The visitor has to ask to see more, like knocking on a door, and the single action matches a story of scarcity (a waitlist, a viewing, a reservation).

**How to build it:**
- The overlay sits below the nav layer, so the control turns into "Close" in place. If it is a burger, its bars turn into an X on the in-out curve (`MOTION.md` principle 8).
- Links step in one after another once the overlay is up, at the gaps in `MOTION.md`, "Menus are asymmetric", each on the arrival curve. On close, everything leaves at once with no delay.
- Lock page scroll while it is open. Picking a link closes the overlay.
- It is a dialog: focus moves to the first link, Escape closes it, focus returns to the control, and the page behind is inert.

**Phone:** The same overlay at `100dvh`, with links at least 48 px tall and the one action repeated at the bottom of the menu so it survives the menu.

**Motion level:** All three (at "none", the overlay appears with a 150 ms fade).

**When not to use it:** Sites where people come for specific information fast.

### The camera comes to rest

**Move:** The opening is a settle, not a load. The background fades up while easing from about 105% to 100% scale, then lines rise from the bottom up with wide, even gaps between them.

**Why it works:** The slow settle reads as a camera coming to rest. Spaced delays give each line its own beat, so the visitor's pace slows.

**How to build it:**
- Background: 1.4 s from 300 ms.
- Nav items: 700 ms at 0 / 200 / 400 ms.
- Heading, sub-line and action: at 400 / 600 / 800 ms, 900 ms each, rising 2 rem.
- Two curves for the whole site: entrances on `cubic-bezier(.16,1,.3,1)` and the overlay on the in-out curve. Reuse them everywhere.

**Phone:** The same order, with the action by about 1.0 s. If the footage isn't dark at the bottom of a phone crop, add a scrim aimed at the text (see below).

**Motion level:** Subtle.

**When not to use it:** Utility pages, where 1.7 s before the action appears is a cost.

### Colour as the room

**Move:** Each product variant owns the whole screen. The page background, its shading, the text accents and even the shadows re-tint from the current variant's colour, and changing variant moves the whole room.

**Why it works:** The colour becomes the environment, not a swatch. The product looks lit by its own paint, and a change of variant feels like a change of mood.

**How to build it:**
- Register about a dozen colour roles as typed custom properties so the browser can interpolate them: ground top, band, deep edge, glow, text, muted text, accent, shadow and so on. Every shadow is a mix of the shadow role, so shadows re-tint too.
- Glide all of them over about 1.1 s in-out. The browser's theme colour follows.
- For a vertical gradient, anchor the stops to layout landmarks (the headline's top, the product's ground line, the page bottom), so the saturation stays behind the word and the paleness under the product on every screen.

**Phone:** The same. The theme-colour change is especially visible on phones because the browser chrome takes it. Check contrast for every variant, including the dark ones.

**Motion level:** Subtle (instant re-tint with a short fade) or animated.

**When not to use it:** Variants that differ in something other than colour, or a brand whose identity colour must never move.

### The weighted change

**Move:** Big changes (a product swap, a carousel step, a new chapter) share one slow, shaped move, and nothing else on the page moves like it. The shape is what reads as weight: the change takes its time to get going, or to come to rest, or both, and is never one even speed from end to end.

**Why it works:** A thing that is slow to start or slow to stop reads as heavy, and a long settle reads as precision. It is the opposite of a snappy UI response, which is why it belongs on big changes only; on a menu it would just be slow.

**How to build it:**
- Pick the shape by who starts the change.
  - *A pressed control or a timer* (next, a chapter link, autoplay): an in-out curve with long flat ends, so the change gathers itself, crosses most of the distance in the middle and spends a long time stopping. Start at 1.1–1.5 s, the top of the scene range in `MOTION.md` and a little past it: a heavier object or a calmer brand takes the long end. The in-out token works; a curve weighted late, for example `cubic-bezier(.55,0,.1,1)`, settles for longer.
  - *The visitor's own hand on a row* (a drag, the wheel, a strip that follows): no gathering, because a wait after the hand has moved reads as lag. Most of the distance goes at once and the weight is all in a long tail: a strong ease-out inside the scene range, or a critically damped spring following a target (`MOTION.md` principle 14), which also merges several quick inputs into one glide.
  - *A swap in place* (a finish, a colour, a version): a wipe with a clear leading edge on the in-out curve, started only once the new state is decoded. A crossfade has no weight at all.
- Use one family for every big change on the page, so they read as the same hand.
- Drive everything that changes together (position, size, rise, blur, shadow, room colour) from one continuous progress value. Whole numbers are rest states, so nothing can drift out of sync.
- Neighbours read as further away by the usual cues: smaller, softer, less lit. Sizes and spacing are in `studies/s08-range-ring-arc.md`.
- If there is autoplay: let each item rest for at least as long as the move takes, and wait a little longer than that after the entrance before the first change, so the visitor sees one item at rest first. Pause it while pressing, dragging, while a control has keyboard focus, and while the tab is hidden. Any interaction restarts the full rest.
- A press during a change is neither lost nor allowed to cut the move short. On a curve, hold the request, one deep, and run it once the change has come to rest; on a spring, move the target and let the follower carry on.
- Announce the new item in a polite live region, only on changes the visitor made.

**Phone:**
- A drag follows the finger 1:1. On release the row must not start again from rest: a curve is entered part-way, at the point that matches where the finger let go (invert the curve to find the time), and a spring is handed the finger's speed.
- Drag and flick thresholds follow `TOUCH.md` §2 and `motion/carousels-and-sliders.md`; keep `touch-action: pan-y` so the page still scrolls.

**Motion level:** Subtle or animated. Under reduced motion: no autoplay, instant changes, drag still works.

**When not to use it:** Rapid browsing of many items. A second or more per change is slow on purpose.

### Type set into the scene

**Move:** The headline lives inside the photograph:
- a giant word sits behind the main subject, partly covered by it (the subject is a second copy of the photo clipped to its outline);
- a second, smaller phrase sits in front, so the line stays readable.

**Why it works:** Behind-and-in-front layering gives depth from one flat image and makes the word part of the place: a tower, a model, a bottle, a chair.

**How to build it:**
- **The cut-out:** a polygon of photo coordinates, with a blurred soft edge where the subject glows or fades.
- **Sizing:** size both words from their measured ink box, not their font box. Stretch the giant word to an exact width.
- **Locking the pair:** position the front phrase relative to the giant word, not the screen, so the pair stays locked on wide and short screens.
- **Rules:** the subject never cuts the front phrase, and the headline is never moved in front of the product.
- **The pull-back (on an animated website):** for an "inside looking out" subject (a flat over a city, a cabin over a lake, an office over a harbour), the scroll can pull back through the window into the room. The far view scales to the visible glass each frame, so it shrinks more slowly than the room and gives free parallax. The listings or products arrive as the visitor is "inside".

**Phone:** A phone crop moves the subject, so re-cut the composition for portrait. If the giant word can't stay behind the subject at 390, set it above the subject at full width and keep the layering for desktop.

**Motion level:** Subtle (static layering) or animated (layers moving at different rates, the pull-back).

**When not to use it:** Long headlines, or scenes without a strong vertical subject.

### Light behind glass

**Move:** The primary action is nearly transparent, with a gradient border bright at the top and bottom and clear at the sides, like the rim of a lens.

**Why it works:** The control belongs to the dark scene yet reads clearly as a control, with no heavy fill breaking the mood.

**How to build it:**
- Fill at 1% white, raised to 4% on hover; a 4 px backdrop blur; a 1 px inner top highlight.
- The ring is 1.4 px, drawn with a mask-composite exclude.
- Press scales to 0.98.

**Phone:** Same. Check the label against the brightest frame behind it; over bright footage, switch to a solid cream fill.

**Motion level:** All three.

**When not to use it:** Bright or low-contrast footage, where it disappears.

### The trade's own display

**Move:** Browse the products the way the trade displays them: a curved rail of hanging garments, a lit shelf of bottles, a vitrine of rings. Scrolling moves along the display, and the objects respond physically.

**Why it works:** Borrowing the physical display makes a catalogue feel like walking a shop. Physics driven by scroll speed makes the scroll feel real.

**How to build it:**
- The rail is a shallow curve recomputed on resize. Items hang by their attachment point on the curve.
- Each hanging item swings against the direction of travel and settles when scrolling stops. It is a damped spring toward an angle in proportion to minus the scroll speed, clamped to a few degrees. Set the proportion from the clamp: choose the angle a hard flick should reach, and divide it by the speed of such a flick on this rail, so ordinary scrolling shows about half of it. Damp it so two or three swings are seen and the item is at rest within a second (`studies/s10-walk-past-things.md`, "Swing").
- **Hover:** the item turns to face front, grows from its hook by a quarter or more, and neighbours ease aside by falling-off amounts.
- **Detail:** quick view flies the exact item from the rail into a large centred view while the rail blurs away; the way back is shorter than the way out (shared element, `studies/s04-detail-opens-from-item.md`).
- **Add to bag:** the item arcs into the bag, the count pops and the bag wobbles. The cart does not open by itself.
- **Cart drawer:** it pushes the page aside rather than covering it.

**Phone:**
- The rail scrolls sideways with native touch.
- The first tap turns an item to face front and shows its name and price; a second tap opens it, and the hint line says so.
- The drawer is full width with no push.
- Keyboard focus on an item triggers the same state as hover.

**Motion level:** Animated. Under reduced motion: no sway, no intro, instant add.

**When not to use it:** Products with no natural "hanging" or "shelf" display, and services.

### Slow letters for a contemplative brand

**Move:** The headline appears letter by letter, opacity only, at a slow, even pace. The sub-line and action follow only once it has landed (`motion/text-reveals.md`, technique 7).

**Why it works:** For a gallery, a retreat or a nature studio, the pace itself is the message.

**How to build it:** 70 ms per character, opacity only. Sub-line at about 1.6 s, the action at about 2.0 s. The full text is in the page for screen readers from the start.

**Phone:** The action is visible by 1.2 s at the latest.

**Motion level:** Subtle.

**When not to use it:** Anything conversion-led.

### Legibility the footage provides

**Move:** Choose or crop footage that is naturally dark where the text sits, and anchor content there (usually bottom centre), so no overlay is needed. Where the footage can't provide it, aim a scrim only at the text.

**Why it works:** A full dark overlay flattens the very image the style relies on. Darkness placed only under the type keeps the rest luminous.

**How to build it:**
- Art-direct first. Then layer shades only where text lives: a fade from the side the copy sits on, a ramp heavier at the bottom, and a radial pooled in the text's corner.
- Re-aim each layer per breakpoint, because a phone crop moves the bright areas through the copy.
- Export the poster from frame one of the video, so starting playback changes nothing on screen.

**Phone:** Usually a stronger bottom shade and no side shade. Check contrast against the lightest frame.

**Motion level:** All three.

**When not to use it:** Use it on every footage-led dark page.

### One real voice

**Move:** For a community or a members' place, one screen leads with a single real person: their portrait, their name and role set small along the edge, a short quote, and directly beneath it the next concrete thing to attend.

**Why it works:** A face and a first-person line earn trust faster than a mission statement, and the next event turns warmth into an action.

**How to build it:**
- The name and role are rotated −90° in small spaced type at about half opacity, in the gap beside an offset portrait.
- An event card fixed to the bottom of the screen holds the title, date and a link.
- Every element is real and used with permission.

**Phone:** This is a phone-first layout. On desktop, set the portrait and quote side by side with the event card beside them.

**Motion level:** None or subtle. Never type the quote out character by character.

**When not to use it:** Without a real person and their permission, it is invented proof.

## How it turns into slop

**The stock version:** black and gold; serif caps over a stock video of a city at night with no poster and no pause; tracked small caps on every label; a 2–3 s entrance before the action appears; "exclusive" scarcity copy with no real limit; an invented founding year; a menu that hides the navigation but forgets focus; and every interaction slowed down to feel expensive, menus and buttons included.

**Checks:**
- **Name what is rare or precious here,** from `facts.json`. If nothing is, the style is borrowing prestige.
- **Count the accent's uses:** only the action and the current state.
- **Time the action:** visible and clickable by about 1.2 s (2 s only for a contemplative brand that asked for it).
- **UI speed:** big changes may take 1.4 s; menus, presses and form feedback still answer in 100–250 ms.
- **Contrast over every frame** of the footage, at 360 and 1440.
- **Video:** a poster, a pause control if it plays longer than 5 s, and a paused poster under reduced motion.
- **Every heritage claim,** waitlist number and testimonial is real.

## Phone

- The first screen stays minimal: the line, the sentence and the action, anchored bottom centre, with `100svh` and safe-area padding.
- Hidden navigation is fine on phones (it's the norm), but the action is visible without opening the menu.
- Carousels and rails use native touch scrolling with `touch-action: pan-y`. Hover states become a two-tap pattern with on-screen wording.
- Layered type and cut-outs get a phone composition, not a shrunken one. Recrop the plates for portrait, and allow the giant word to move above the subject.
- Smaller video files, a still for slow networks, and nothing heavy hidden behind darkness. Dark pages show compression banding, so check gradients on a real phone.
- Check 360, 390, 430 and landscape: on a landscape phone the bottom-anchored content must not cover the subject's face, so pull the content to one side.
