# Footer

The footer answers the question under all the others: **"Where is everything?"** (`STRUCTURE.md` §1). A visitor scrolls to the bottom to find the address, the phone number, the opening hours, a page they saw in the nav, the legal small print. Its jobs:

1. **Give the real details.** Contact, address, hours, company number, the links that exist. Nothing invented: no social accounts the client doesn't run, no example emails.
2. **Repeat the map.** The sections or pages again, in the nav's order, so the footer works as a directory.
3. **Separate the main links from the legal print** without a wall of rules.
4. **End the page.** The best footers are a destination, not leftovers: a horizon, a scene, a wordmark standing in the picture, a sign-off. The page should stop, not trail off.

The footer can merge with the closing ask (`sections/17-closing-cta.md`) when the footer is short. When it must hold many links, keep them apart.

Related files: Study: `studies/s11-pointer-turns-footage.md` (a look held as a set of whole pictures, with blink and waking).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| Many pages, legal requirements, a regulated business | **The directory** |
| A short footer and one strong image or illustration | **The closing scene** |
| A brand with a signature object (a vehicle, a boat, a building, a product) | **The object's arrival** |
| A brand name that can carry the page, and an image with a clear horizon | **The name on the horizon** |
| A printed, drawn or heritage world | **The printed sheet** |
| A creative or person-led business with few links | **The poster** |
| A newsletter or list that is a real second action, plus a full link set | **Sky and floor** |
| A closing FAQ that runs into the footer | **The living ground** |

## Layouts

### The directory

**What it is.** A clear grid of link groups, a brand column with one line about what the client does, the contact details in full, and a bottom row with legal links and copyright. The floor every footer stands on.

**Suits.** Accountants, clinics, councils, schools, any client with many pages.

**Desktop.** The widest cell (roughly a third to almost half the width) holds the logo and one plain statement of what the client does, set large and light beside heavier link text, so the footer repeats the positioning in different words from the hero; the rest splits into two to four link columns. Each column can start with a thin vertical rule on its left instead of a box. Separate main links from legal print by nesting: a light inner card holds the links, the outer card's margin holds the legal row; keep the radii concentric (inner radius = outer radius minus the gap) so the nesting reads as one object and no divider rules are needed. The wordmark can also do structural work: set vertically between two hairlines as the separator between the pitch and the links (horizontal with a rule under it on phones). Contact rows each start with a small icon in the accent colour.

**Phone.** Two link columns, then contact at full width. With four or more groups, turn them into a tab set (see "Link groups become tabs") or an accordion with real buttons. Links get vertical padding to at least 44px rows.

**Motion options.** *None:* still. *Subtle:* columns arrive a beat apart as the footer enters. *Animated:* the bottom divider draws left to right with scroll progress and the copyright line arrives last.

**When not.** Never wrong. It is the floor.

### The closing scene

**What it is.** A full-screen picture from the client's world, with the footer as a pane across its lower part. The picture carries the feeling ("look ahead", "come home", "set sail"), the pane carries the facts.

**Suits.** Hospitality, travel, outdoor brands, a vineyard, a lake-side hotel; brands whose footer is short.

**Desktop.** Anchor the image so its focal point stays in frame. Tint a frosted pane with a vertical gradient that grows warmer and more opaque toward the bottom, plus faint glows at its left and right edges and hairline insets that are brightest at the bottom: the pane then reads as the ground of the image. Scrims for any text over the image follow aspect ratio (`sections/17-closing-cta.md`, "Scrims by shape").

**Phone.** The scene leaves the background and becomes a full-bleed band in normal flow, above or below the text; the page scrolls. Match the page background to the image's edge colour so the join is invisible.

**Motion options.** *None:* still. *Subtle:* entrance only. *Animated:* the image drifts as the footer arrives; the pane rises from the bottom edge with scroll.

**When not.** Long link sets; cool or monochrome brands where a warm tint clashes.

### The object's arrival

**What it is.** The brand's signature object, cut out, stands in a landscape that fills the footer. As the footer scrolls in, the object moves at a different speed from its background, and a light link card floats at the top of the scene.

**Suits.** A boatbuilder, a bicycle maker, a tractor dealer, a coach company, a bakery with a famous loaf.

**Desktop.** Map scroll progress across the footer to the object's vertical offset, over a modest range (around a hundred to two hundred pixels in total, mostly downward). Bottom-anchor the cut-out and scale it per breakpoint so it fills the frame. The link card is nearly opaque white with a light blur and a large radius, split into a links area and a bottom bar with copyright and socials.

**Phone.** The object grows in scale relative to the width so it still reads; the card goes full width above it.

**Motion options.** *Subtle:* the card drops in once. *Animated:* scroll-linked parallax between object and landscape.

**When not.** Brands without a recognisable object. A full-screen footer pushes legal links down; check they stay reachable.

### The name on the horizon

**What it is.** A horizon at the bottom of the screen (a sea line, a field edge, a glowing floor) with the brand name set huge, standing exactly on the horizon line like a monument. Links and contact sit above it.

**Suits.** A harbour authority, a winery, a surf school, an engineering firm with a strong name.

**Desktop.** Measure where the horizon falls in the image (as a percentage of its height) and position the wordmark's baseline there; size the wordmark to the scene's width and let the last letter run off the edge on purpose if it suits. An outlined wordmark whose stroke fades upward from the horizon reads as standing in light. The scene box is bottom-anchored with a minimum width so the horizon never moves relative to the name.

**Phone.** Links stack above; the wordmark shrinks but keeps its baseline on the horizon. On short landscape phones, hide the wordmark rather than let it sit under text.

**Motion options.** *Subtle:* the wordmark rises out of its own baseline once (a clip from the bottom). *Animated:* the rise is tied to scroll progress, finishing as the footer reaches the bottom of the viewport; an ambient loop in the image (a slow glide toward the horizon) plays only forward.

**When not.** Brands where a giant name feels boastful; images with no clear horizon.

### The printed sheet

**What it is.** An illustration rendered on pure white and blended with multiply onto the page colour, so it looks printed on the paper, not placed in a box. A short tagline names the same metaphor the picture shows (a bridge crossed, a seed growing, a letter delivered).

**Suits.** Heritage brands, publishers, a stationer, a tea merchant, software that wants a calm sign-off with a journey metaphor.

**Desktop.** Fit exactly one screen with a column flex layout: the text block takes its natural height; the illustration fills what remains and is pulled up under the text so its empty sky tucks behind the words. The moving subject always passes below the last line. Isolate the footer so the blend stays inside it. Use `100svh` and never a min-height that causes scroll. Check at several sizes that the footer's scroll height equals the viewport.

**Phone.** Same structure; the illustration shrinks with the space left. An inline nav separated by dots becomes a fixed grid of links on narrower screens, with the dots removed, so wrapped lines never start with an orphan dot.

**Motion options.** *Subtle:* a looping clip of the illustration, with a pause before the subject enters so the empty scene registers. *Animated:* the subject's journey is mapped to scroll progress instead of a loop, so it crosses as the visitor arrives.

**When not.** Footage with full-colour or dark backgrounds (multiply only removes white); footers with much content.

### The poster

**What it is.** The footer is laid out like a poster: three columns sized in viewport units (identity and nav on the left, the logo centred, an invitation on the right), all scaling together with a background scene.

**Suits.** A small studio, a theatre company, a musician, a ceramicist; footers with few links.

**Desktop.** Everything in vw so the composition holds against the image. Two-line bold headings with small badges above them. A footnote asterisk on the invitation, with a tiny note below, is a playful copy device. A character or subject in the scene can notice the pointer (see "The subject looks back").

**Phone.** Below about 700px the scene comes out of the background and sits after the content, full-bleed; text never sits over moving image. Nav labels in a two-column grid with 44px rows; social icons in 44px boxes, aligned by the icon, not its box.

**Motion options.** *Subtle:* a quiet loop. *Animated:* the subject responds to the pointer on desktop and to scroll on phones.

**When not.** Footers that must hold many links; formal brands.

### Sky and floor

**What it is.** A soft gradient or photographic sky fills the screen; a newsletter or second action sits at the top on the sky; a crisp link card stands at the bottom on a striped or textured floor. The two blocks are pinned to opposite ends of the screen and only the sky between them stretches, so a tall window gets more sky instead of an empty strip above or below the footer.

**Suits.** A garden centre with a seasonal letter, a co-working space, an agency with a real newsletter.

**Desktop.** Artboard unit with a floor on its minimum size. The floor image is stretched full width, its top edge masked soft. Fine noise at a few percent over everything. Make the white card precise: square corners, a fine double inner border, a crisp one-unit outline and a tiny drop line under it. The newsletter field: square, translucent, with a visible label; focus raises its fill and adds an inner ring.

**Phone.** Link groups become a tab set; the card stays one screen tall.

**Motion options.** *Subtle:* headlines wipe up, card columns follow, bottom row last. Any key or pointer press skips the entrance. *Animated:* the floor's stripes slide in perspective with scroll.

**When not.** No real reason to sign up: the top block becomes filler.

### The living ground

**What it is.** A field of small dots (halftone, seeds, stars, bubbles, whatever belongs to the client's world) behind the last FAQ and the footer: sparse and ragged at the top, dense at the bottom, each dot breathing at its own pace. The end of the page rises like a sunrise.

**Suits.** Software that measures something, an observatory, a brewery, a seed bank; any page whose last screen would otherwise be a flat grey block.

**Desktop.** A canvas grid of dots. Per cell, three stable hash values set speed, phase and whether it survives; survival thins toward the top with a random offset, so the top edge is ragged with a few stragglers. Dot size follows a wave per dot, with speeds varying two- to threefold, plus a slow spatial modulation so neighbours drift in and out of sync. Colour ramps through two or three stops by height. Text sits on solid or frosted panels over the field. Near the pointer, dots swell slightly with an eased pointer.

**Phone.** Fewer, larger dots; no pointer response; the loop pauses when off screen.

**Motion options.** *Subtle:* a static halftone that fades in. *Animated:* breathing dots, plus the field's density rising with scroll progress.

**When not.** Low-power audiences; when the footer must be quiet. The loop must stop when the footer is off screen.

## Moves and moments

### The small print at the climax

- **Move:** frame the copyright line with the footer's strongest image, so the smallest text sits at the visual climax of the page.
- **Why it works:** the bottom of the page becomes a destination. The line that is usually ignored becomes the sign-off.
- **How to build it:** two cut-outs anchored to the left and right edges reaching toward the centre (two branches, two shorelines, two halves of a bridge, two halves of the product), lit in the accent colour so they belong to the palette, with the copyright between them. A giant low-contrast wordmark can sink off the bottom edge behind.
- **Phone:** the cut-outs move closer and scale down; the line stays centred between them at 12px or more.
- **Motion level:** any; on an animated page the two halves close in with scroll.
- **When not to use it:** borrowed art references can feel pretentious for humble trades. Choose an image from the client's own world.

### The sign-off ends on the object

- **Move:** the footer's last sentence ends with a small product image set inline at the height of the type, as if it were the last word.
- **Why it works:** word and object fuse; the product becomes part of the sentence.
- **How to build it:** an inline image after the last word, its height tied to the font size (`clamp()` matched to the heading), vertically centred. Alt text empty if the word already names it.
- **Phone:** keep it if it stays at least the cap height; hide it on the smallest phones.
- **Motion level:** subtle: it scales in a beat after the words.
- **When not to use it:** services; products with no compact shape.

### Link groups become tabs

- **Move:** on phones, four or more link groups become an accessible tab set: one group visible at a time, in two columns.
- **Why it works:** the footer stays one screen tall instead of a long stacked list. Tabs are familiar, and proper roles keep it usable with a screen reader.
- **How to build it:** `role="tablist"`, `tab`, `tabpanel`, `aria-selected`; arrow keys move between tabs; the panel's height animates on switch. On desktop the same markup shows all groups.
- **Phone:** this is the phone version.
- **Motion level:** subtle.
- **When not to use it:** large sitemaps that people scan whole; hidden links are found less. Use an accordion or a plain list there.

### One screen, no scroll, no clipping

- **Move:** a composed footer fits exactly one screen at every size, without ever making the page scroll or squeezing text below a readable size.
- **Why it works:** the footer behaves like a poster, and an end is an end.
- **How to build it:** a column flex layout where fixed rows (header bar, footer rows) keep their height and one flexible band takes the rest. The image or illustration lives in the flexible band. Use `100svh`, no min-height. Reserve a band so the large wordmark or subject never sits under text. Never scale the whole footer down with a script to make it fit; when it doesn't fit, let it scroll.
- **Phone:** reflow to columns that fit; if they don't, the footer scrolls.
- **Motion level:** none (layout).
- **When not to use it:** footers with many links. Locking those to one screen makes type tiny.

### A glass pane that still reads as an object

- **Move:** when a footer sits over moving footage, use a nearly transparent panel whose border is a gradient hairline: bright at top and bottom, fading to nothing at the sides.
- **Why it works:** the edge light suggests curved glass catching light, so a near-invisible panel still reads as a thing, and the footage shows through.
- **How to build it:** a fill of a few percent white with a small blur; a 1–1.5px border drawn on a pseudo-element masked to just the padding ring, with a vertical gradient from roughly half-strength white at the ends to nothing in the middle.
- **Phone:** raise the fill so text contrast holds over the brightest frame; or put the footer on solid ground below the footage.
- **Motion level:** subtle: the panel fades up a short distance once.
- **When not to use it:** busy, bright footage behind small text. Check contrast against the brightest frame; translucent white text on video usually fails.

### The subject looks back

- **Move:** a character or face in the footer's footage follows the pointer with its eyes. No drawn pupils, no moved video: the right real frame is chosen.
- **Why it works:** being looked at is an immediate emotional hook. For a "talk to us" ending, an attentive final screen suits the message.
- **How to build it:** film the subject's eyes circling once. Measure a table of gaze angle against clip time (the motion isn't constant speed, so never interpolate across the clip linearly). Encode the clip with every frame a keyframe so seeks are instant. Each frame, take the pointer's angle from the midpoint between the eyes, accounting for the cover crop and scale, pick the nearest table row by circular distance, and seek there. Coalesce pointer updates; never queue seeks; skip a seek if one is in progress or the change is under about a frame; ignore the pointer very close to the eyes, where angles are unstable.
- **Starting values (s11):** a look can also be held as a pose set, whole pictures from one framing and one light, each registered to the rest picture, every one made with the real person or by the character's maker, never generated or warped in code. Use 12–16 directions round the circle, starting at 16 for a hero portrait (22.5° between swaps, about a natural glance); 12 holds under about 400px, and 8 only under about 200px, since a 45° step snaps as the pointer crosses a diagonal. Change direction only 3–4° past a boundary, and start the straight-look zone at about an eighth of the subject's size. Cut between neighbouring frames of one turn; fade separate poses over two to four refreshes (about 35–65 ms at 60Hz), so two faces are never seen together. A small lean of the whole subject carries the eye across the steps: a shift of 1–2% of its width, 3–4° of tilt and about 1° of roll on a lightly under-damped spring that settles in about half a second.
- **Phone:** the clip leaves the background and loops normally below the text; or the gaze follows scroll progress round a half circle.
- **Motion level:** animated. Reduced motion: paused on a frame looking at the invitation.
- **When not to use it:** formal brands; without a purpose-shot clip.

### Loops that never jump

- **Move:** any footer footage loops without a visible seam or a reversal.
- **Why it works:** forward-only motion (gliding toward a horizon, water flowing) looks wrong played backwards, and a jump at the loop point breaks the calm of an ending.
- **How to build it:** in the edit, dissolve the clip's tail into its opening so the file has no seam, and stabilise it if the camera moves. Put a still of the same frame underneath and keep the video transparent until it can show a picture, then fade it up. Play only while at least part of the footer is visible (an IntersectionObserver), pause when hidden; mark the video decorative, out of the tab order, no picture-in-picture.
- **Phone:** a smaller file; the still alone on slow connections.
- **Motion level:** subtle. Reduced motion: the still only, and autoplay removed.
- **When not to use it:** if the footage can't be edited, use a still.

### Status that is real

- **Move:** a small row of status chips in the footer: the latest version and its date, a system status, a member count with a live dot.
- **Why it works:** signs of life without a testimonial block.
- **How to build it:** only from a real source with an update time; a stale state when the source fails. A coloured dot only if it shows a real live state.
- **Phone:** chips wrap into two rows.
- **Motion level:** subtle: a number eases when it changes.
- **When not to use it:** without a real source. Invented counts are invented proof.

### Small facts that keep it honest

- **Move:** the footer's details are correct for years without maintenance.
- **Why it works:** a stale year or a dead social link tells the visitor nobody is home.
- **How to build it:** set the copyright year by script with the real year in the HTML as fallback; link only accounts the client runs; phone numbers as `tel:` links, emails written out in full; links underline on hover and on focus (a left-to-right draw of about 0.3s), plus a visible focus outline offset a few pixels.
- **Phone:** tap targets 44px; address links open maps.
- **Motion level:** none or subtle.
- **When not to use it:** never.

### Scroll moment: the name rises from its line

- **Move:** the brand's wordmark rises out of its own baseline as the footer reaches the bottom of the viewport.
- **Why it works:** the page's last motion is the name arriving; it says "the end, signed".
- **How to build it:** clip the wordmark from the bottom (`clip-path: inset(100% 0 0 0)` to `inset(0)`) mapped to roughly the second half of the footer's progress. A fill that fades toward its base melts it into the ground.
- **Phone:** the same over a shorter stretch.
- **Motion level:** animated. Reduced motion: risen.
- **When not to use it:** a wordmark too long to read at the width.

### Scroll moment: the journey crosses as you arrive

- **Move:** the footer's illustration shows a journey (a boat across a bay, a van along a road, a letter to a door), and the traveller's position follows scroll progress instead of a timer.
- **Why it works:** left-to-right travel reads as progress; tying it to scroll makes the visitor's arrival and the traveller's arrival the same moment.
- **How to build it:** a frame sequence or a cut-out on a path, positioned by progress through the footer; the path ends where the copyright sits.
- **Phone:** the same, the path shortened.
- **Motion level:** animated. Reduced motion: the traveller parked at the end.
- **When not to use it:** if the metaphor isn't echoed in the tagline, it becomes decoration.

### Scroll moment: the ground rises

- **Move:** the dot field, the floor stripes or the horizon glow grow denser and brighter as the visitor scrolls the last screen.
- **Why it works:** a sunrise at the end of the page gives a sense of arrival.
- **How to build it:** multiply the field's density and brightness thresholds by progress through the footer; keep text on solid panels.
- **Phone:** fewer elements; the same mapping.
- **Motion level:** animated. Reduced motion: the field at full density, still.
- **When not to use it:** if the footer must be fast on low-power devices.

### A wordmark that fits its box exactly

- **Move:** a giant background wordmark sits flush edge to edge at every width, with no stray side gap.
- **Why it works:** type boxes include side bearings and line space, so a wordmark sized by font size never quite meets the edges; measuring the glyphs makes it look deliberate.
- **How to build it:** render the name in an SVG, measure the text's bounding box after fonts are ready and on resize, and set the viewBox to it. Keep it very low contrast, pulled up under the cards, hidden from screen readers and unselectable.
- **Phone:** the same measurement; it shrinks with the width and must not sit under text.
- **Motion level:** none, or subtle with the rise below.
- **When not to use it:** when it would just sit there; see the slop checks.

### The brand's promise as a control

- **Move:** one letter or mark of the wordmark is a real button that performs what the brand promises (a power symbol that switches the scene off for a digital-wellbeing service, a key that unlocks a door for a locksmith, a tap that fills a glass for a water company).
- **Why it works:** the last thing the visitor does on the page is feel the promise, not read it.
- **How to build it:** a real `button` with a label saying what it does. One locked-off clip or illustration sequence holds the whole story: an idle state the arrival rests on, then the action on press. Finish with a small light or object travelling into the logo along a curved in-out path, so the gesture ends on the brand. Overlays drawn over footage must reuse the video's exact cover maths or they drift.
- **Phone:** the button at least 44px; the clip below the text, with the area behind the text filled from the clip's top colours so day and night carry through.
- **Motion level:** animated. Reduced motion: the end state shown on press, no flight.
- **When not to use it:** brands without one gesture that sums them up; it easily becomes a gimmick.

### The footer as an object

- **Move:** the footer is a physical thing from the client's craft (a pair of cupboard doors for a joiner, a lid for a box-maker, a shop shutter for a grocer) with the usual footer content printed on its face. One handle opens it to a small reward inside.
- **Why it works:** the footer stays fully usable closed, so nothing is hidden, and curiosity about the handle earns one extra click.
- **How to build it:** two panels hinged at their outer edges and turned in 3D, with a thin edge strip so the material's thickness shows mid-swing, and a shade on each face that darkens with the angle. Give the click anticipation and overshoot: a slight press in for a fraction of a second before the swing, a fast-out swing, and on closing a slam just past shut that springs back. Size the opening by the gap you want to reveal (a share of the width, clamped), solving for the angle, instead of fixing an angle. A token cancels a running tween on a new click.
- **Phone:** the same; the solved angle is larger on narrow screens. The handle is a 44px target.
- **Motion level:** animated. Reduced motion: instant open and closed states.
- **When not to use it:** dense footers with large sitemaps or legal text; brands with no physical-craft angle; anything clicked often, where anticipation becomes friction.

## Content rules

- **Everything is real:** address, phone, email, hours, company and registration numbers, social accounts. If the client has no social presence, leave the icons out.
- **One sentence about the client** in the brand column, in their words, under 20 words.
- **Links match the nav** in name and order, plus legal pages that exist.
- **Newsletter only if the client sends one.** Say how often.
- **Real trust marks go last,** beside the legal links (a regulator's registration, a licence number, a protection scheme), where a careful visitor looks for them. Only ones the client holds.
- **Copyright year by script,** with the current year in the HTML.
- **Leave out:** a "trusted by" row, invented badges, a second contact form, keyword stuffing, links to pages that don't exist, "Made with love".

## How it turns into slop

- **The stock version:** a black block, a logo top-left, four grey columns of links, a row of social circles, "© 2024 Company. All rights reserved." and a giant faint wordmark bleeding off the bottom because every other site has one.
- **Checks that catch it:**
  - Is there a giant wordmark? Does it stand on something (a horizon, a floor, the image) or just sit there? If it just sits there, remove it.
  - Is the footer a scene? Does the scene come from the client's world, or is it a glowing grid floor?
  - Count the social icons. Is every account real and active?
  - Is any text under 12px, or under 4.5:1, especially over footage?
  - Does the footer cause horizontal scroll at 360, or cut off at landscape phone heights?
  - Is the year stale?
  - Does any loop keep running under reduced motion or off screen?
  - On a phone, are the link groups a long stacked list nobody will read? Use tabs or an accordion.
