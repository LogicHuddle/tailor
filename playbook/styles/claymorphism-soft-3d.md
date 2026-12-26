# Claymorphism and soft 3D

Soft, rounded, matte objects lit like a small studio set: a product on a plinth, a character with weight, a still-life of things you could pick up. Nothing is sharp, glossy or neon. Shadows are soft and warm, and every object touches the ground with a dark contact line, so it sits rather than floats. The idea is friendliness with weight: the page feels like a toy shop window or a model maker's bench, and the objects respond when you point at them as if they were alive or real.

The style is about objects, not interface chrome. The cards, buttons and type around the objects stay simple, so the rendered things are the only soft, dimensional elements on the screen. The objects can be real-time 3D, but most often they are pre-rendered images and short clips driven by the visitor, which look better and cost far less.

Related files: Study: `studies/s11-pointer-turns-footage.md` (the clock and shape of long-idle acts for a subject held as whole pictures).

## Suits, and why

- **Makers of physical products with a friendly character** (a toy maker, a candle studio, a ceramic tableware brand, a snack company). The rendered still-life shows the range as objects and lets the visitor handle them.
- **Software that needs a warm face** (an automation tool, a budgeting app, a security product that wants to feel reassuring rather than alarming). A soft object or character stands in for an invisible product and lowers anxiety.
- **Studios that make 3D, animation or characters,** where the hero is literally the portfolio.
- **Children's and family brands** sold to parents (a kids' clothing label, a learning app), where soft and rounded reads as safe.
- **Brands built around a mascot** they already own. The character can greet, guide and react.

## Avoid when

- **Trust needs to look serious** (legal, medical, finance for professionals). Soft toys undermine weight; use the reassurance idea with real photographs instead.
- **There is no object or character** in the client's world. A generated blob with a face is the cliché of this style.
- **The visitor needs facts fast** (a clinic, a supplier catalogue). Each look at a soft 3D scene costs seconds.
- **The client has no way to produce consistent renders.** Mixed render styles look worse than a photograph.
- **Large catalogues.** Still-life scenes hold four to eight items well, not forty.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Soft, warm grounds: either the brand's own colour lifted to OKLCH L 0.85–0.95 with low chroma, or a gentle two-stop vertical gradient of it used as a studio backdrop (the floor slightly darker than the wall). Objects keep their real or brand colours, lit warm. One saturated accent for the action. Shadows warm (brown-tinted), never grey. Dark versions use a deep coloured ground (L 0.18–0.28), never pure black. |
| **Type** | Rounded or soft geometric sans with a friendly heavy weight: Nunito, Quicksand at display weights, Fredoka, Baloo 2, Rubik, or a condensed heavy face used huge as a backdrop. Body in a plain, readable companion. Headline fills may carry a very slight vertical gradient so huge words aren't flat. |
| **Layout** | Stage compositions: one object or a small range centred or offset on a floor line, copy in the empty side. Designed on a fixed frame and scaled (the composition is a set, not a flow), with a separate portrait frame for phones. |
| **Imagery** | Pre-rendered stills and short clips of the client's objects or character, shot with one camera and one lighting setup; real-time models only when handling them is the point. Matte surfaces, fine grain on props. No stock 3D icons, no floating emoji, no random shapes. |
| **Depth** | Warm key light from upper left, warm fill so shaded sides stay beige rather than grey, long lens (13–20° field of view) for low distortion, a contact shadow under every object, a soft vignette on the ground. Grain at 5–8% to stop flat colour looking digital. |
| **Motion level** | Animated is the natural home; subtle works with one living object. *What moves:* the object turning, bobbing, lifting, noticing the pointer; products swapping on and off the stage; things dropping into place with weight; a character reacting to the visitor and to the page. Settles are soft, with no overshoot on interface, a little on landings if the brand is playful. |

## Keeping the client's brand in this style

- **Light the objects so their faces read as the brand colours.** In a renderer, use strong ambient light and a weak key, no tone mapping, and catch shadows only on an invisible floor: a red object then renders as the brand red, not a darker, moodier version. With a photographer or render studio, give them the brand swatches and ask for the lit faces to match.
- **The backdrop is the brand colour, softened.** Keep the hue, raise lightness, lower chroma. Per-product backdrops are allowed if each comes from the product.
- **The brand face carries the big type.** A heavy brand face can be the backdrop word behind the object; a light one sits beside the object at a normal display size.
- **A mascot must already belong to the brand** or be made with them. Never invent a character and present it as theirs.
- **Packaging and product colours win** over any idea of what "clay" should look like.

## Signature moves

### The pointer turns the object

- **Move:** a short pre-rendered clip of one movement (an object turning, a head looking left to right) that never plays on its own. The pointer's horizontal position picks the frame, so the object seems to turn to follow the visitor.
- **Why it works:** it feels like real-time 3D at the cost of a video file. Something turning to look at you is one of the strongest attention hooks there is.
- **How to build it:** the pointer's horizontal position chooses a moment in the clip, left for its start and right for its end. Let the mapping reach both ends a little before the pointer reaches the edges of the frame (a margin of roughly a tenth to a sixth of the width each side), because few visitors push the pointer right to the edge and the full turn should not depend on it. Don't jump to the chosen moment: on every frame close part of the gap between the time on screen and the time asked for, frame-rate independently, with a time constant of about 0.08–0.15 s, so the object turns with a little weight. Encode the clip with a keyframe every few frames and fetch it whole as a blob so seeks are instant; only issue a new seek when the previous one has finished. Keep the clip hidden until its first seek, then fade it in over about half a second. If the clip is a tight crop over a still plate of the same scene, melt its edges with a radial mask that stays solid for most of the radius and clears just before the edge.
- **Phone:** there is no pointer. After a short delay the target drifts on a slow sine around the centre (a modest share of the range either way); dragging on the object scrubs it directly, with `touch-action: pan-y`. Or drive the turn from the section's scroll progress.
- **Motion level:** animated; subtle uses only the idle drift.
- **When not to use it:** objects that look wrong frozen mid-turn, or a subject with nothing worth "looking back". Under reduced motion, show the still plate.

### Idle life that never acts over the visitor

- **Move:** the object or character breathes when left alone: a small bob, a slight roll, a blink. After a long idle (half a minute or more) it can perform a short scripted act. The instant the visitor moves, it stops and gives control back.
- **Why it works:** a still character looks like a broken interaction; gentle idle motion says "this responds". Long-idle acts reward lingering, and stopping at once means the page never seems to act on its own while someone is using it.
- **How to build it:** a bob of a few percent of the object's height on a period of a few seconds, a roll of a degree or two, plus a pointer-follow target eased slowly so the object lags behind like something with mass. Acts are lists of steps (pose or picture, hold time, small impulse) that start after half a minute or more with no input, rotate through a shuffled list, and cancel on any pointer, key or scroll. If idle motion runs for more than 5 seconds, give it a pause control.
- **Starting values (s11):** start an act no sooner than 30 s after the last input of any kind, plus a random 10–20 s drawn each time, so nobody is mid-task and the subject never performs on a beat; hidden time doesn't count. Count touch, key, scroll and focus with the pointer, and end the act in the same frame; the only exception is one exit step under about 0.7 s that is itself the response. An act is 4–8 steps, each a whole picture held 0.2–1 s, 2–6 s in all, with the peak held longest (about 0.7–1 s): shorter than two seconds is missed, longer looks like a film. Drift stops while an act runs. At least three acts in rotation; an act that ends or is cut short restarts the clock, and anything it added is removed the moment it is cancelled. Never while a press is held, a field is in focus, a menu is open or media plays. One pause control stops breath, blink, drift and acts together.
- **Phone:** the idle bob runs; acts are skipped (phones are rarely left idle on a page, and it saves battery).
- **Motion level:** animated; subtle keeps only the bob.
- **When not to use it:** when idle motion competes with copy the visitor must read. Under reduced motion: no time-based motion at all; pointer response can stay.

### The object notices the page

- **Move:** the centrepiece reacts to the rest of the page, not only to the pointer: it glances at the action button when it is hovered, looks down as the visitor scrolls, brightens when a form is filled.
- **Why it works:** it ties delight to the conversion point. The visitor's attention is pulled to the button by the thing they were already watching.
- **How to build it:** each reaction is a target pose or picture triggered by an event (button hover or focus, scroll past a point), held while the cause lasts and eased back. Swap whole pre-rendered pictures rather than compositing parts (a face built from patches looks wrong); crossfade swaps very fast (under a tenth of a second) or not at all.
- **Phone:** reactions to focus and scroll still work; hover reactions move to tap or focus.
- **Motion level:** animated.
- **Variation:** a character that travels with the visitor can change state to suit each section's content, so it becomes part of that section (holding the price on the pricing section, turning into the opening mark of a testimonial). Only with a mascot the client owns.
- **When not to use it:** if the reactions feel needy. One or two reactions, not ten.

### Contact shadows that sell weight

- **Move:** every object has a soft dark shadow right where it meets the floor, and the shadow responds to height: it spreads and fades as the object lifts, and tightens and darkens as it lands.
- **Why it works:** contact shadow is what the eye uses to decide "sitting on" versus "floating". Without it, the best render looks pasted on.
- **How to build it:** a blurred ellipse under the object (or a shadow-only floor plane in 3D). As height rises, widen the ellipse in proportion to height over the object's size and fade it faster than linearly; on a landing, tie its width to its opacity so it narrows and darkens together as the object arrives. Keep the floor shadow still when the object turns; it never rotates with it. Warm-tinted, not black. Add slight darkening where bases meet the floor.
- **Phone:** the same; it is cheap.
- **Motion level:** all levels; at "none" it is still there.
- **When not to use it:** never skip it.

### The object stands in the type

- **Move:** the product sits between two layers of the headline: one word behind it, another in front of its base, like a plinth that holds it.
- **Why it works:** overlap in both directions gives depth a flat image can't, and the type becomes the stage.
- **How to build it:** strict stacking order (back word, shadow, object, front word, interface). A heavy, condensed display face with line-height set tight enough (well under 1) that the text box top meets the cap top, which makes placement exact. Words enter from fully off-screen (offset from their own width) so they never pop in; the front word arrives as the object lands.
- **Phone:** a portrait frame with its own positions; the words stack and the object overlaps the lower one only.
- **Motion level:** all levels.
- **When not to use it:** if the covered part matters (a label, a face, a screen), or the object has no clear base.

### A small range as one still-life

- **Move:** the whole range stands on one floor as a still-life. Pointing at an item makes it the current one: it lifts a little, turns a few degrees, and a single fixed bar below re-types its name and price. The buy button always acts on the current item.
- **Why it works:** one persistent purchase bar keeps the scene clean, and choosing becomes the same gesture as browsing.
- **How to build it:** lift a few percent of the frame height while the shadow stays on the floor; turn 10–20° toward the side the pointer entered. One spring per item, faster up than down (the drop back takes about twice as long as the lift). Name swaps per character in stacked, right-aligned layers so width never jumps; price swaps on a timer, not an end event. A sensible item is current on load.
- **Phone:** tap selects, a second tap opens; or the range becomes a swipeable row with the current item centred.
- **Motion level:** animated or subtle.
- **When not to use it:** more than about eight items.

### Objects as the site map

- **Move:** each part of the site (work, about, services, contact) is an object in a small pile or on a shelf. Picking one lifts it, opens it, and shows that section's real content inside it. Things resting on it react: they drop when it is lifted and rise when it comes back.
- **Why it works:** the whole site is visible at once, and every click is a small reward. Cause and effect in the pile makes the world believable, so people explore.
- **How to build it:** pick, lift, open, in that order: travel time grows with distance (a fifth of a second or so plus a little per hundred pixels), then a lift of around half a second on an ease-out with a small damped swing, then the open. Closing is faster. Clicks during an animation queue, keeping only the latest. Clicking another object first closes the open one. The content inside is real HTML fitted to the opened object's projected inner face, with a pixel floor on text (never below about 12px). A visually hidden list of buttons, one per object, does the same thing for keyboard and screen-reader users, and the content must also exist as normal pages for search.
- **Phone:** a portrait frame where the pile rests low and the opened object hangs in the space above; targets at least 44px.
- **Motion level:** animated.
- **When not to use it:** for anyone whose visitors need information fast. Each look costs a second or two of animation.

### A toy with a payoff

- **Move:** one real button inside the scene that changes the object in a visible, reversible way: puts a hat on the character, opens the lid, switches the light on.
- **Why it works:** it turns the picture into a toy. The reward is visible and undoable, so people press it twice.
- **How to build it:** if the button is drawn in the artwork, lay a real button exactly over it. Press scales down a little further than a normal button (around 0.93–0.95, the playful end of the press range) and back over a few hundred milliseconds; the change drops or fades in over about two-thirds of a second with a slight overshoot. A prop shot on black can be screen-blended so only its light shows. Expose the state with `aria-pressed`.
- **Phone:** the same; tap target 44px.
- **Motion level:** animated or subtle.
- **When not to use it:** if the change has nothing to do with the product. Under reduced motion the change happens instantly.

### The camera walks round a still subject

- **Move:** one continuous shot where the subject stays put and the camera orbits it, scrubbed by scroll behind the hero and the next section. Copy appears in whichever half of the frame is empty at that moment.
- **Why it works:** one shot ties two sections into one experience, and because the subject never moves, text can be placed with confidence.
- **How to build it:** a sticky scene layer; scroll progress maps to a frame, reaching the last frame a little before the section ends so the final view holds. Decode frames to images once rather than seeking a video backwards. Blend the next frame at the fractional amount so low frame rates scrub smoothly. Framing can ease from a close crop to a full view across the middle of the run. See `motion/3d-and-webgl.md` for the frame pipeline.
- **Phone:** a separate stacked design with stills; no scrubbing.
- **Motion level:** animated.
- **When not to use it:** without a strong, steady orbit clip.

### One object carried through the story

- **Move:** on a long scroll, the same object passes from scene to scene instead of each section starting with a fresh picture: it slides out of one stage and lands on the next. Claims about it are proved on the object itself: the part being described lights up or lifts out while its line of copy is on screen.
- **Why it works:** a continuous object means the page never cuts, so the visitor reads one story rather than a stack of slides. Lighting the part that a claim refers to turns a sentence into something they can see.
- **How to build it:** one fixed object layer above the section backgrounds; each section declares where the object should be and which part is highlighted. Scroll progress between two sections eases the object from one pose to the next. Highlights are a separate pre-rendered layer (or a material change in 3D) faded in on cue, with the matching copy line marked at the same moment.
- **Phone:** the object takes the top half of a portrait stage and copy scrolls below it; highlights fire as each line reaches the middle of the screen.
- **Motion level:** animated; subtle shows each section's pose as a still with the highlight already on.
- **When not to use it:** when the client has several unrelated products, or when the claims can't be pointed at on the object.

## How it turns into slop

The stock version: a pastel gradient with a glossy purple 3D blob, a cartoon character nobody at the company has seen before, floating 3D emoji and coins around a headline, every element bouncing on a loop, and a heavy model that loads for ten seconds to show a still picture.

Checks that catch it:
- **Is the object from the client's world?** A product, a tool, their real mascot. If it could sit on any competitor's page, cut it.
- **One render style.** Same camera, same light, same materials for every object. Mixed styles read as stock.
- **Matte, not glossy plastic.** Specular shine and chrome belong to a different style.
- **Every object touches the ground.** Check for contact shadows.
- **One living thing at a time.** Several bobbing objects is a screensaver.
- **The cost matches the payoff.** If the visitor never handles the object, a still image or short loop beats a real-time model.
- **No mascot without a reason.** And never a generated face presented as a person.
- **No purple-to-pink gradient ground** unless those are the brand's colours.

## Phone

- **A portrait composition, not the desktop frame shrunk.** Object above, copy below, or the object at mid-height with copy in the top third; positions defined for the portrait frame.
- **Pointer moves get touch versions:** idle drift plus direct drag for turning objects; tap to select then tap to open for still-lifes; scroll-driven turns as an alternative.
- **Weight budget:** stills and short clips sized for phones, a smaller frame set, models only if handling is the point and under a strict size cap. Pause everything off screen.
- **Text floors** on any type scaled with the frame: 12px minimum, more for anything read at length; tap targets 44px.
- **Check at 360, 390 and 430 wide and in landscape,** where a short-landscape rule moves copy to one side and the object to the other.
- **Reduced motion:** objects in their best still pose, swaps instant, flights replaced by the state change itself, no idle motion; every control still works.
