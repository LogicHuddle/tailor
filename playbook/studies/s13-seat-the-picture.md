# s13: Seat the picture on the page: no box, one ground, one baseline, for photos that are not clean cut-outs

## 1. The idea

A photo or clip that arrives with its own backdrop is made to stand in the page's space, on the page's ground, so the visitor sees a thing that is there and not a file that was placed.

## 2. How the parts fit

There are six parts. Each removes one piece of evidence that the picture is a rectangle from somewhere else.

- **The audit** sorts each source by its backdrop (flat pale, flat dark, a flat key colour, a soft gradient, a scene) and by the page it must sit on. That pair picks the route.
- **The route** removes the backdrop in one of four ways: the page takes the picture's colour, a blend makes the backdrop vanish, a key turns the backdrop transparent, or a fade dissolves one edge into the surface.
- **The feather** hides what the route leaves behind. No backdrop is perfectly flat, so every route still has a faint rectangle until its edges fade.
- **The seat** gives every picture one place to stand: the object's own rectangle mapped to one target, bases on one line.
- **The ground** is the proof of contact: a shadow where the object meets the surface, something of the page in front of its base, one direction of light.
- **The fallback** is the same picture in an honest frame, for when the processing cannot run.

What breaks when a part is missing: without the audit, the route is picked by habit and fails on half the images. Without the feather, a rectangle one or two levels off the page colour shows on every screen brighter than the designer's. Without the seat, items rise, sink and change size as the visitor moves between them. Without the ground, a perfect cut-out floats like a sticker. Without the fallback, a blocked pixel read leaves an empty stage where the product should be.

The routes are not equal. Take the first that the audit allows, in this order: **match** (page takes the picture's colour), **blend**, **key**, **fade**. Each step down costs more work and leaves more to go wrong.

One exception comes first: a still product photo on white that will be layered, moved in parts or set over type is cut out to alpha at prep (`engine/tools/cutout.mjs`, `motion/from-the-images.md` §1b), because match and blend leave a picture nothing can pass behind. The order above is for photos that won't move or layer, for footage, and for photos that don't cut cleanly.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The picture and the page share one ground colour where they meet, exactly | The eye finds an edge from a difference of one or two levels when it runs in a straight line. A rectangle is four straight lines. Either the two colours are the same value or the box is seen, so "close" is the failing case. |
| Choose the route from the source's backdrop and the page's lightness, not from taste | Each route has a condition under which it is exact and outside which it damages the subject. A blend that makes a pale backdrop vanish also darkens the subject on a dark page. Sorting first means the damage is never discovered at the end. |
| Prefer letting the page take the picture's colour over changing the picture | The subject's pixels are untouched, so hair, glass, soft shadows and reflections all survive. Every other route decides, pixel by pixel, what is subject and what is not, and can be wrong. |
| Read the backdrop colour from the decoded picture at load, with a typed fallback | The same file is drawn slightly differently by different decoders and colour pipelines, most of all for video. A colour typed in by hand matches on one machine. A colour read from the frame the visitor's own browser decoded matches on theirs. |
| Push the backdrop to the blend's vanishing value before blending | A blend only removes pure white or pure black. A backdrop a few levels short leaves a veil over the whole rectangle. A small levels move makes the backdrop exact, and the blend then returns the page colour with no error at all. |
| Feather every edge that is not cropped by the frame, even after a good match | Backdrops carry a lighting gradient and compression noise, so the match is true at the sampled corner and slightly off elsewhere. A fade spreads that error over a distance where the eye cannot find a line. |
| When keying, take the backdrop's colour out of the edge pixels as well as its opacity | An edge pixel is a mixture of subject and backdrop. Made half-transparent but left as it is, it carries the old backdrop onto the new ground as a pale or coloured rim. Removing the backdrop's share leaves only the subject's colour, so the edge is right on any ground. |
| Measure the object's rectangle, not the image's, and stand every item on one base line | Each source frames its subject with different margins. Aligning image edges moves the object; aligning the object keeps it still. One base line is also what lets a single shadow and a single floor serve every item. |
| Ground with contact: a shadow that belongs to the surface, and something in front of the base | Being covered and casting a shadow are the two cues the eye uses for "resting on". A shadow says where the surface is; a word, a prop or the frame edge crossing the base says the object is inside the scene and not laid over it. |
| The shadow obeys the surface and the light, not the object | A shadow stays on the floor when the object lifts, keeps its side when the object turns, and takes the ground's hue. Each of those is a place where a pasted shadow gives itself away, because it copies the object. |
| Process once, show nothing half-done, and guard against late results | Keying and level changes take time and can fail. A stage that shows the raw box and then loses it has shown the trick. Holding the reveal until the seated picture is ready, and dropping any result that arrives for a picture no longer wanted, keeps every visible frame finished. |
| The fallback is a deliberate frame on the same ground | If the picture cannot be read, it is still the client's real photo. Shown whole, in a tidy frame whose colour is the typed fallback, it looks like a chosen layout. The content and the action never depend on the processing. |

## 4. Craft

All values are starting points, each with what it does.

### The audit: pick the route

Extend the image audit in `motion/from-the-images.md` §1 with three notes per source: the backdrop's colour at four corners, how far those corners differ, and the lightness of the ground it will sit on.

- **Corners within about 3% of each other, and the page may take that colour: match.** The page, panel or card becomes the picture's colour. Three per cent is about eight steps of the 256 a channel has; spread across a feather a tenth of the picture wide, that is a slope too shallow for the eye to read as an edge. A wider feather allows a little more, a narrow margin round the subject allows less. This is the route in `sections/09-product-showcase-and-commerce.md` "When there are no cut-outs" and `s09-turn-in-hand.md` (Backdrop match). Use it whenever the palette allows.
- **Corners 3–8% apart: blend or key only.** The feather can no longer hide the spread, so the backdrop has to be reset to one value, which those two routes do.
- **Pale backdrop, ground lighter than the subject's mid-tones: blend down.** The backdrop is taken to white and the blend returns the ground.
- **Near-black backdrop, ground in the darkest part of the range: blend up.** The backdrop is taken to black and the blend returns the ground.
- **Flat backdrop of any colour that must sit on a different or changing ground, or over type and other pictures: key.** The only route that gives true transparency, so the only one that allows something to pass behind the subject.
- **A scene, or footage that cannot be changed, joining a flat section: fade one edge.** The picture keeps its box on three sides and loses the side that touches the surface.
- **Corners differing by more than about 8%, a busy or moving backdrop, or a subject the same colour as its backdrop: none of these.** Flattening a backdrop takes a levels move as large as its spread, and the same move is taken from the subject's own tones. Past about 8% the subject visibly loses its shadows or highlights (see "Levels first"). Frame the picture honestly, or ask for a better source.

### Route 1: match

- **Read one pixel, then check it.** Take the colour as `s09` (Backdrop match) and `COLOR.md` "One ground, no seams" say: one pixel, a few pixels in from a corner. New here: compare it with the pixels round it. If they differ from it by more than a step or two, grain or a compression block has caught the read; move a few pixels further in and read again.
- **Give the colour to the nearest whole surface:** the card, the panel or the page. A matched strip inside a differently coloured card only moves the rectangle outward.
- **The match is a typed colour first.** The stylesheet carries the designer's best reading of the backdrop, and the pixel read only refines it, when script runs and the host permits the read. A blocked read then leaves a near match that the feather can mostly hide.
- **Oversize the picture by 15–20% of its container and let the container crop it** when the subject has spare margin. The fade then falls on backdrop and never on the subject, and the container's own rounded corners do the clipping.

### Route 2: blend

- **Levels first.** For a pale backdrop, follow `s11-pointer-turns-footage.md` (Fitting the footage into the page). New here is the mirror for a near-black backdrop: map the backdrop's brightest corner to zero and stretch the rest. The clip equals that corner's value plus a step or two of margin for noise, so it is measured per picture; 2–6% of the range covers most studio blacks. Towards 8% the subject's own shadows close up and it loses its form, which is the same limit the audit uses.
- **Measure, never guess, the amount.** Read the four corners after the move. If any is still off zero or full, the move is too small. If the subject's deepest shadow has gone flat, it is too large and the source is wrong for this route.
- **Which blend, by what the subject is made of.**
  - *Multiply* for drawn or inked pictures and for subjects that should take the ground's tint. Every colour is darkened by the ground, so the picture looks printed on the sheet. A mid-tone or saturated ground will tint the subject visibly: correct for an illustration, wrong for a product whose colour is the sale.
  - *Darken* for a subject clearly darker than the ground whose colours must stay as shot. Only pixels lighter than the ground are replaced. Bright highlights on the subject fall through to the ground colour, so check its lightest part.
  - *Screen* for a lit subject on a dark stage. Black disappears and the stage colour is added to everything, shadows included. The cost is exact: a stage at a given share of full brightness lifts the subject's blacks to that level and takes the same share from its contrast. Start with the stage's brightest channel under a tenth of full, which costs the subject a tenth of its range and is hard to see. Go lower, to a twentieth, for a subject with large black parts, which would otherwise show the stage colour through them. Go up to a sixth only for a pale subject with few deep shadows.
- **Contain the blend.** Put the picture and its ground in one isolated group, so it blends with that ground only and not with whatever lies behind the section.
- **A per-variant stage tone is free on this route.** Because the backdrop resolves to whatever sits beneath, changing that one colour re-seats the picture. Keep each tone inside the lightness limit above, and re-tint as in `s01-variant-stage-retint.md`.

### Route 3: key

Decide first where the key runs. If the files are the client's and may be saved alongside, key once at build time and ship transparent images (`node engine/tools/cutout.mjs` for a white backdrop); `sections/09` "When there are no cut-outs" covers that route and its checks. Key in the browser when the source is footage, when the files cannot be altered, or when many sources share a backdrop and one routine serves them.

- **Backdrop colour:** for white, use white. For any other flat colour, read the corner pixel as in route 1.
- **Distance to opacity is a ramp, not a switch.** Start the ramp just above the backdrop's own noise, 2–6% of the range: the low end for a clean, evenly lit colour, the high end for white that carries soft paper shadow or for a heavily compressed file. Reach full opacity a fifth to a third of the range further on. Nearer a fifth, the edge is crisp, which suits hard objects. Nearer a third, the edge is soft and pale parts of the subject begin to go see-through; go there only for glass, smoke or hair, where partial transparency is the truth.
- **Un-mix the edge.** For every partly transparent pixel, remove the backdrop's share of its colour in proportion to its transparency. This is what removes the pale rim, and it has a useful side effect on a white backdrop: the photo's own soft cast shadow becomes translucent dark, so the real shadow comes along and takes the tint of any new ground.
- **Transparent materials come out right.** The body of a clear object is close to the backdrop's colour, so it clears; its specular edges are far from it, so they stay solid. Skip the un-mixing and the same object becomes a grey film.
- **A saturated key colour** is measured as how far that channel exceeds the larger of the other two. Start the ramp at 5–12% of the range and finish by 25–40%: the low ends when the subject has none of that colour, the high ends when the lighting spilled it onto the subject. Then clamp the key channel to about the larger of the other two at the edges, which removes the coloured fringe that lighting bounces onto the subject.
- **A cut-out that arrives with a pale rim** is repaired from the other side. Measure the rim at 200%, pull the opaque area in by that much (one to three source pixels: one for a picture shown near its source size, more when it is shown well below it), then feather as `sections/09` "When there are no cut-outs" says. Stop pulling in when thin parts of the subject start to break.
- **Cost.** Cap the pixel ratio as `s09` (Rendering a model) does. New here: draw each source once, keep the result, and only move or scale it afterwards. Never re-key on resize or scroll.
- **Pixel reads need permission.** The image host must allow cross-origin reads and the request must ask for them. Test for the failure and fall back; a blocked read is silent.

### Route 4: fade one edge

- **Lay a gradient over the picture's edge, from the surface's own colour to clear.** Use the same colour role as the surface, never a typed copy, so a theme change cannot open a seam.
- **Length: a quarter to a third of the picture's height when the picture is atmosphere,** and about a tenth when it carries content. The fade destroys what it covers, so nothing that must be read sits under it.
- **Ease the fade.** A straight ramp shows a faint band where it starts. A quick early drop with a long tail has no visible beginning. Build it from six to ten stops: fewer for a short fade, more for a long one, because each segment between stops is straight and a long straight segment shows its corners.
- **A picture narrower than a dark stage** gets side fades that reach the solid page colour exactly at the picture's edge and run 4–8% of the stage width inward: the short end when the picture's own margins are already near the page colour, the long end when they are visibly lighter. With no edge to find, the stage beyond the picture seems to be more of the same unlit room. The bottom fade starts 70–85% of the way down, earlier when the lower part of the picture is busy, and its long tail can hold small content such as a row of marks.

### The feather

- **How much, by how good the match is.** After a blend, 4–10% on each open side: the low end when all four corners read exact after the levels move, the high end when one is a step or two off. After any match, typed or read, use the tenth to a sixth of `s09` (Backdrop match): the narrow end when the four corners agree, the wide end when the backdrop shows a gradient. A crop laid over a still of the same scene follows `s11`.
- **Top and bottom are judged separately.** Where the picture has a floor, a horizon or a reflection, find the row where that band begins and start the fade above it, so the fade spans the band's own falloff. That usually takes 15–30% of the height: more for a long reflection, less for a faint floor line. Where the subject runs off the bottom of the frame, leave that side solid and let the frame crop it.
- **Round fade for a centred subject:** solid to 60–75% of the short radius, clear at the rim. Set the solid part just outside the subject's furthest reach: nearer 60% for a compact subject on an uneven backdrop, nearer 75% for one that fills the frame. Use it when the subject has margin all round; use straight fades per side when it touches or nears one edge.
- **Combine side and top-bottom fades by intersection,** so corners fade once and not twice.
- **The limit is the subject.** No fade may reach the subject's outline at its widest, or the outline ghosts. If the margin is too thin for the fade the match needs, the source is wrong for the route.

### The seat

Registration is covered elsewhere; take it from there and add only the cases below.

- **Object rectangle and one base line:** `s01` (Shared floor box), `s08-range-ring-arc.md` (lowest opaque row) and `s09` (Fit by the object, Room to turn). New here: separate object from backdrop with the same distance measure the chosen route uses, so the rectangle and the visible edge agree.
- **Sources that never get an alpha channel** (match and blend routes) are still measured this way, or two blended photos with different margins will stand at different heights.
- **Standing on a spot inside a photograph.** Map the spot through the photo's fit to the frame, then align the object's contact point to it, never its centre. Measure the contact point per picture: it is the lowest row where the object touches, commonly 85–95% of the way down its rectangle, with only cast shadow or reflection below. Take the object's size from something beside the spot whose real size is known. Positions typed as plain percentages drift as soon as the crop changes shape. The landing itself is `s07-product-scroll-story.md`.
- **Never enlarge a seated picture past its pixels.** Give it its box at the biggest size the page ever shows, and reach every smaller size by a transform anchored at the contact point. Enlargement then cannot happen, and the contact row is the one point that no size change moves.

### The ground

- **Contact shadow dimensions and tint:** `s01` (Contact shadow) and `s09`. Two additions for pictures that move. A lifted object leaves its shadow behind on the ground, and the shadow spreads: start with half the lift added to its half-width, so a lift equal to the object's half-width makes it half as wide again (less growth under a small hard light, more under a broad soft one). Its strength falls faster than the lift rises, because the same darkness is spread over an area that grows in two directions. Let it reach nothing at a lift equal to the object's own height: by then the object is as far from the floor as it is tall, and under room light it no longer blocks enough of the light reaching the floor to leave a visible patch. At half that lift the shadow is down to about a quarter. Use a lower zero point, down to half the height, under very soft light. When an object turns or travels round a surface, the shadow changes size with it but keeps its own orientation and its side. The lamp is fixed; a shadow that turns with the object describes a lamp that turns too.
- **Seen from above,** the shadow is 1.05–1.2 times the object's width, wider for a taller object or a softer light, and pushed 3–8% of the object's size away from the light, further for a lower light. Seen at eye level it is the thin ellipse of `s01`.
- **Something in front of the base.** A word, a foreground prop or the surface itself should cover the lowest tenth to fifth of the object. Less and the overlap looks like a mistake; more and the product is hidden. Never cover what identifies the object: its marking, its controls, or the detail the copy points at.
- **Or no floor at all.** A figure or a tall object may run off the bottom of the frame. The frame edge is then the occluder and no shadow is needed. This is the simplest honest seat for a person.
- **One texture over everything.** A photograph has grain and a flat colour has none, and the difference outlines the subject. Lay one fine monochrome noise tile over picture and ground together, in normal blend, at 2–6% opacity. Under 2% the noise changes most pixels by less than one step and does nothing; over 6% it is seen as a filter from reading distance. Use the low end for clean studio pictures and the high end for grainy ones, matching the picture's own grain. This is not the banding grain of `COLOR.md` Step 7 (10–20%, soft-light or multiply, over a dark gradient only): that one breaks up bands and needs strength; this one only has to give two surfaces the same finish.
- **One light.** Every shadow in the frame falls the same way, and the shaded side of a lit object leans toward the ground's hue, not toward grey. A neutral shadow on a warm ground says "pasted" as clearly as an edge does.
- **Things that hold still.** When the seated object moves, a few still elements near the edges give it a surface to move against. They carry small shadows of their own in the same direction.

### Loading, guards and feedback

- **Order of first paint:** the ground colour, then the finished picture. Use the gate and failsafe of `s01` (Intro, Gate). New here: the processed pictures count as part of the gate, so the raw box is never shown and then removed.
- **A number per request.** Each load or variant change takes the next number. A key that finishes, a colour that is sampled or a frame that decodes checks its number before it touches the stage. Otherwise a slow picture from an abandoned choice lands on a newer one, with the wrong ground.
- **Cache by source.** A processed picture is kept and reused. Going back to a variant never re-runs the work.
- **Failure ladder.** If the read is blocked or processing throws: show the raw picture, whole, on the typed fallback ground, in a frame with the site's own corner treatment. If a clip fails: show its still. The stage is never empty and never broken.
- **Without script** the page shows that same framed picture with its name, price and action as ordinary markup. Match and blend are stylesheet-only routes with a typed colour, so they survive without script; that is one more reason they come first.
- **Moving sources** play muted and inline, only while a share of the picture is on screen. Start at 10–25%: the low end for a tall picture that is seldom fully in view, the high end for a small one, so that it is already moving when the visitor's eye reaches it and never starts while nothing can be seen, and stop when the tab is hidden. A still taken from the clip's own first frame sits beneath, treated by the same route, as in `sections/03-hero-media-and-legibility.md` "The still comes first". A still from a different shoot will not match.
- **Proof.** Screenshot the seated picture and stretch the levels hard. Any rectangle that appears is one some visitor's screen will show. Rims are checked as in `sections/09` "When there are no cut-outs". Measure text that crosses the feather on pixels (`LESSONS.md` #14), against the lightest and darkest part beneath it.

## 5. Phone

Decide four things.

1. **Which route the phone can afford.** Match, blend and fade cost almost nothing. A runtime key of several large pictures does not: memory is tight and the work delays first paint. On a phone, key at the phone's display size, key only the first picture before reveal and the rest as they are needed, and if the set is large fall back to match for the others.
2. **Where the extra height goes.** A portrait screen shows far more ground above and below the picture than the source ever had. The matched colour must flood the whole stage, the browser bar included, and the feather shifts from the sides (now cropped by the screen) to the top and bottom (now exposed). Re-set fades given in pixels as shares of the picture.
3. **What the crop keeps.** When a wide picture is cover-fitted to a tall screen, move the focal point so the subject and its contact point stay in view; a base line cropped off removes the seat. Spots mapped through the fit are re-derived for the portrait crop, not reused.
4. **How large it sits.** The seated picture takes most of the width, as in `s05-phone-stage.md`. Its shadow and the overlap in front of its base scale with it. The grain layer does not: keep it at the same physical fineness, or it turns coarse.

Blended footage is composited on a slower path than plain video on many phones. Keep the blended area to the picture itself, test on a modest device (`LESSONS.md` #15), and if frames drop, ship the still. Pointer-driven depth is dropped; nothing in the seat depends on it.

## 6. Reduced motion

The seat is not motion, so it stays in full: same ground, same feather, same base line, same shadow. What changes is everything that moved on it.

- A clip becomes its own first frame, treated by the same route. It is the same picture, so the match is unchanged.
- Shadows are drawn in their resting state. Nothing lifts, breathes or spreads.
- A landing is shown landed: object on its spot, shadow at full strength.
- A variant change swaps the picture and its ground in the same frame, so a new picture is never seen on the old ground.
- The reveal after processing is a cut, not a fade.

The test: a screenshot taken at any moment shows an object standing on the page, with no rectangle and no motion needed to explain it.

## 7. Use it when / not when

**Use it when**

- **One product in variants** photographed on a plain backdrop, each variant shot alike. Blend up or down gives each variant its own stage tone from one set of photos.
- **A range** whose photos share a backdrop but not a framing. The seat turns a mixed set into a shelf.
- **A person or a figure** filmed or photographed against a plain wall. Match or blend, with the frame's bottom edge as the floor.
- **A service** with one real artefact or a drawn illustration on white. Multiply prints it onto the page.
- **A place** only for the one-edge fade, joining a scene to a flat section.

**Not when**

- **The backdrop is a scene, a strong gradient or changes over time.** No route is exact; frame the picture.
- **The subject shares its backdrop's colour:** a white product on white, a dark one on black, anything in the key colour. The route removes part of the subject.
- **Fine detail at the edge on a key route:** loose hair, fur, netting. Use match, which leaves the edge alone.
- **The ground must cross from light to dark** across variants or themes. A blend is right on one side only. Key, or hold the ground on one side.
- **Exact colour is the decision** and the route would tint it. Multiply and screen change the subject's colour; use match or a key.
- **Images are small.** Seating makes a picture the centre of the page; it cannot make it sharper (`motion/from-the-images.md` §1).
- **The source may not be read** and the palette cannot take its colour. Then the honest frame is the design, not the fallback.
- **Clean cut-outs already exist.** Use them; only the seat and the ground apply.

## 8. Don't take

- Don't carry over a subject, a prop set or a setting from any seated picture seen elsewhere. The move is for this client's own photographs.
- Don't reuse a ground colour, a stage tone or a pairing of ground and ink. Grounds come from the client's pictures and `COLOR.md`.
- Don't borrow the dark stage with a lit object as a default. It is one route for one kind of source, and it is the category's rut for products.
- Don't reuse a typeface, a giant word behind the object, or any wording. Type follows `TYPE.md`; the word, if there is one, is the client's.
- Don't lift thresholds, fades and offsets as a set. Each is measured from the source in hand; the ranges above say where to begin.
- Don't generate, repaint or extend a subject to make it seat better. The work is mechanical and on the client's own picture.
- Don't invent the props that hold still. They are real things from the subject's world, or they are left out.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/09-product-showcase-and-commerce.md`, "When there are no cut-outs" | The order of routes and the condition for each | Match first, then blend, then key, then fade; corners within about 3% for a match, 3–8% blend or key only, no route past about 8%. |
| Same file, same section (photos on one plain background) | Keying values and edge repair | Ramp starts 2–6% above the backdrop and completes a fifth to a third of the range further on; un-mix the backdrop from edge pixels; a rimmed cut-out pulled in by the measured rim, one to three source pixels. |
| Same file, "One shared floor" | Sources with no alpha channel, and spots inside a photo | Measure the object's rectangle with the route's own distance measure; align the measured contact point, commonly 85–95% down, to a spot mapped through the fit. |
| Same file, "The stage" | Grounding beyond the shadow | Something of the page covers the lowest tenth to fifth of the object; one noise tile in normal blend at 2–6% opacity over picture and ground. |
| Same file, "The whole room takes the variant's colour" | A stage tone under a blended photo | Screen-blended subjects need a stage whose brightest channel is under a tenth of full (a twentieth for large black parts, up to a sixth for a pale subject); pale-backdrop subjects need a ground lighter than their mid-tones. |
| `sections/03-hero-media-and-legibility.md`, "The still comes first" | The still under a seated clip | The still is the clip's own first frame, treated by the same route; play only while 10–25% or more is on screen. |
| Same file, "Subject in front of the title" | Seating when no clean cut-out exists | Blend the subject over the ground and let the frame's bottom edge be the floor; no fade may reach the subject's outline. |
| Same file, "Scroll moment: the hero lets go" and "The inset window" | Joining media to a flat section on one edge | Gradient in the surface's own colour role, a quarter to a third of the height for atmosphere and a tenth for content, eased with a quick drop and a long tail. |
| Same file, "Full-bleed film with a quiet zone" | Footage narrower than a dark stage | Side fades solid at the picture's edge and 4–8% of stage width long; bottom fade from 70–85% down. |
| `motion/from-the-images.md` §1 Sort what you have | The audit's "Ground" note | Record the backdrop colour at four corners, their spread, and the lightness of the intended ground; these pick the route. |
| Same file, §2, "A photo on one plain ground" | What such a photo can do without an editing pass | Seat it by match or blend and move it whole; key it only when something must pass behind it. |
| `studies/s01-variant-stage-retint.md`, "Not when" (images aren't clean cut-outs) | The exception | Plain-backdrop photos shot alike can take the stage by blend, each with its own tone. |
| `COLOR.md`, "One ground, no seams" | Where the ground colour comes from | Read the corner pixel from the decoded picture, confirm its neighbours agree, and keep a typed fallback in the stylesheet. |
| `TOUCH.md` §6 Compositions on a phone, §7 Phones are slower | The seat on a portrait screen | Ground floods the stage and browser bar; feather moves to top and bottom; key only the first picture before reveal. |
