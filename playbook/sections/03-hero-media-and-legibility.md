# Hero: media and legibility

This is the hero built on a photograph or on footage. It answers the visitor's first question, **"What is this?"** (`STRUCTURE.md` §1), by showing the client's world before saying anything about it: the room, the workshop, the landscape, the product in a hand. It has four jobs:

1. **Show something only this client has:** their place, work, product or people. A stock clip of a city at night says nothing about anyone.
2. **Keep the words readable without killing the picture.** Headline, action and logo pass contrast at every crop; the image stays vivid everywhere the words aren't.
3. **Never show the machinery:** no black first frame, no blink on a swap, no jump at a loop restart, no subject cut in half on a phone.
4. **Stand on its own when nothing moves.** The still is the hero. Under reduced motion, on a slow phone or with video blocked, the page looks finished.

Be honest about the default. A dark video with glass buttons and a large white headline is a common default on animated websites (`README.md`, "Common defaults"). Use media only when the client owns footage or photography of their real world, and then make the media *say* something: a transformation, a time of day, a place you could be standing in.

Related files: Study: `studies/s02-media-hero-arrival.md` (how the media hero arrives). Study: `studies/s03-scroll-camera-move.md` (copy over scrubbed footage). Study: `studies/s05-phone-stage.md` (the shade's direction and strength in each drawing of a picture stage). Study: `studies/s13-seat-the-picture.md` (seating a clip or photo with its own backdrop on the page's ground). Study: `studies/s14-type-in-the-picture.md` (type in the picture: depth position, crossing, lock and occluders). Study: `studies/s16-one-continuous-place.md` (the first screen handing over to the next with no hard edge). Study: `studies/s17-two-states-one-promise.md` (a clip seen only through a lens over its own still). Study: `studies/s25-picture-from-marks.md` (a quiet zone computed inside a picture drawn from marks). Study: `studies/s23-chapter-rail-one-stage.md` (a chapter rail: its two tracks, its blend and its framing on the subject).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| Strong footage of their real place or process, and a calm, confident brand | **Full-bleed film with a quiet zone** |
| One great photograph, little budget, a light page | **The living still** |
| A busy interface on top, or a brand that wants the media to feel made rather than wallpaper | **The inset window** |
| A tool the visitor uses first (search, booking, a calculator), plus a place to sell | **Tool first, window below** |
| People, fashion, food, design: an editorial brand with a strong photo | **The ruled spread** |
| A photo with one clear, separable subject (a person, a building, a bottle) | **Subject in front of the title** |
| Several things to say about one subject (values, rooms, services, seasons) | **Chapter rail over one scene** |
| A promise that is a change you can film (renewal, cleaning, repair, growth) | **The transformation clip** |
| A product you can't see (audio, insurance, a background service) | **The moment of use** |
| One featured item out of a set (a property, a case study, an episode, a menu special) | **Featured item with next and previous** |
| A product with several parts to show at once (modules, plans, services) and one framed image | **Pitch panel beside module cards** |

When two fit, choose the one whose shape says something true. A restorer whose work is literally "before and after" gets the transformation clip; a quiet guesthouse gets the moment of use.

## Layouts

### Full-bleed film with a quiet zone

**What it is.** Footage fills the screen and the words live in the one part of the frame where nothing important happens: a sky, a floor, a wall, a dark corner. Bottom-left suits most footage; the top band suits a subject that sits low.

**Suits.** Places and physical work: hotels, wineries, architects, outdoor brands, logistics yards, workshops.

**Desktop.** Choose the quiet zone from the footage, not from habit, and pin the content to that edge at any height. If the subject sits low, move the video down 10–20% and lift the content by about the same. Shade only where the type sits (see "Shade where the words are"). One solid primary button; everything else quieter.

**Starting values (s13):** footage narrower than a dark stage gets side fades that reach the solid page colour exactly at its edge and run 4–8% of the stage width inward (short when its margins already near the page colour, long when visibly lighter), a study value that can fall under `COLOR.md`'s 150–200px, because a narrow picture's fade must stop short of its subject. The bottom fade starts 70–85% of the way down, earlier when the lower part is busy.

**Phone.** The crop moves the bright parts of the frame. Re-aim the shade, move the focal point toward the subject, and recheck the text colour: a pale wall may need dark text where desktop used white. Content stacks at the bottom with safe-area padding.

**Motion options.** *None:* the still frame. *Subtle:* the still shows first and the loop fades up over it when it has a decoded frame; the content block rises once. *Animated:* "The hero lets go" below.

**When not.** When the client has no footage of their own world, or when the most important thing on the first screen is a fact the visitor needs (opening hours, a price, a phone number).

### The living still

**What it is.** A photograph that is the hero, with a short muted clip of the *exact same frame* laid over it, where only one thing moves: water, clouds, steam, leaves, a flag, window lights. It reads as a photograph that breathes.

**Suits.** One great photograph with a little life in it: a café (steam), a lakeside lodge (ripples), a florist (petals in a breeze).

**Desktop.** Two layers with identical geometry, fit and focal point: the still below, the video above, fading in over 0.4–0.8s on its first decoded frame. A few seconds at 720p is enough. Optionally mask the video to the band that moves, keeping the rest of the photo pin-sharp.

**Starting values (s02):** a mask to the moving band has a feathered edge of 3–5% of the plate's height: wider and the motion bleeds into still detail, narrower and the seam shows as a line.

**Phone.** The same, with a smaller encode. If the moving part is cropped out on a phone, don't ship the video there; the still is the hero.

**Motion options.** *None:* the still. *Subtle:* the loop. *Animated:* a slow zoom-out (about 1.1 to 1) across the first screen of scroll.

**When not.** When the clip can't be registered to the still pixel for pixel; it will jump on its first frame.

### The inset window

**What it is.** The media sits inside a large rounded card with a margin of page colour around it (12–16px on phones, up to 24px on desktop; radius 16–48px). The visible frame turns wallpaper into an object: a window, a screen, a framed print.

**Suits.** Studios, software, product brands, any page with a lot of interface sitting on the picture. Also a light brand that wants footage without going dark.

**Desktop.** Hero height is 100svh minus twice the margin. Two strong variants:
- **Real product bleeding off the bottom.** A tray of two or three of the product's *real* working components rises from the bottom and is clipped by the window's rounded edge, saying "there's more of this below".
- **A carved corner.** A notch in one corner, in the page colour, with concave radii where it meets the window, holding one secondary link.

**Starting values (s13):** a scene that cannot be changed may keep its window on three sides and fade the side that joins a flat section, by the one-edge fade in "Scroll moment: the hero lets go".

**Starting values (s16):** with page surface between panels, a thing that crosses from one to the next is drawn once per panel from one page position and clipped by each panel's mask, so it is hidden in the gap and the page reads as in front of one world.

**Phone.** Keep the margin (it is the idea), shrink the radius, and move any floating card so it doesn't collide with the notch or the button.

**Motion options.** *None:* the frame carries it. *Subtle:* the window opens from a slightly smaller inset on load. *Animated:* as the visitor scrolls, the inset grows to zero and the corners square off, so the window "opens" into the next section; reversible.

**When not.** Immersive brands whose whole point is edge-to-edge drama, and any product whose interface you'd have to invent to fill the tray.

### Tool first, window below

**What it is.** Headline and tool (search, booking, a quote form) on calm pale ground at the top; a wide photograph fills the remaining height below, framed like a window. The picture sells; the tool works.

**Suits.** Travel, booking, rentals, clinics with appointment search, any client whose visitor arrives with a task.

**Desktop.** One viewport tall; the photo panel flexes to fill (minimum around 240px). Square corners on the photo read as editorial; rounded read as app. A small chip in a corner with the real place name (and its coordinates, if the subject is a real location) grounds the image.

**Phone.** The tool comes first and stays full-width; the photo shrinks to a band with its focal point moved toward the subject.

**Motion options.** *None:* still. *Subtle:* the living still in the panel. *Animated:* the panel's clip opens from a thin band to full height as the first scroll begins.

**When not.** Brands that must make an immersive first impression before asking for anything.

### The ruled spread

**What it is.** A full-bleed photo crossed by a handful of thin, translucent hairlines that turn the frame into a printed page: a column for the headline, a band for a short paragraph, a cell for a caption. Optionally one small physical object breaks the grid by overlapping a line: a recipe card, a fabric swatch, a postcard, a business card at a slight angle.

**Suits.** Fashion, interiors, food, publishers, galleries, photographers, architects.

**Desktop.** Lines at roughly 15–30% white (or ink), placed as fractions of the frame so the grid scales with it; three or four lines are plenty. Text sits inside the cells, never on top of a face. A large, faint wordmark partly hidden behind the subject gives brand presence without a big logo.

**Phone.** Keep one vertical and one horizontal line; more is noise at 390px. The overlapping object shrinks or moves below the headline.

**Motion options.** *None:* still. *Subtle:* the lines draw from their anchors, the headline rises, then the object settles into place. *Animated:* scroll slides the lines apart like a page opening into the next section.

**When not.** When any line would have to cross a face, or when the photo is busy everywhere.

### Subject in front of the title

**What it is.** Depth from one flat photo: a huge word sits *behind* the subject and a cut-out of the same subject, aligned pixel for pixel, sits in front of it. Optionally a second, smaller line sits in front of everything so it is never covered.

**Suits.** A person (a chef, an athlete, a founder), a building, a bottle, a vehicle. Anything with a clear silhouette.

**Desktop.** Three layers: photo, word, cut-out. Size the word from its measured ink box, fitted to a target width, and let the subject cover only letters that stay guessable. Anchor any second line to the word's box, not the viewport, so the two can't drift apart at extreme screen shapes.

**Starting values (s14):** pick the depth position by what the word must claim: behind for a named thing, between far and near planes for a place. Split (an object with a base standing inside a two-word name) is covered in the study; a name on the subject's own surface follows "Interface placed on the footage" below.

**Starting values (s14):** in a picture, the occluder crosses the lower 20–40% of the cap height, because letters are identified mostly by their upper halves: under 20% looks like an accident of the crop, past 40% reaches the upper halves. Set the baseline from a recorded feature of the picture (the occluder's top edge, a ground line) converted with the picture's own scale and offset, so the crop can change and the crossing cannot. Word size is the smaller of two ceilings, the viewport less the page's gutters and the clear height under the nav, and the result must be at least three times the occluder's width where it crosses; if it fails, the phone composition applies rather than a larger word. On a phone the crossing becomes a contact of 5–15% of the cap height. A second voice in front (a short word in a contrasting hand, only for a word the client would write by hand) bridges the back word and the subject, at about 5° off the baseline (past about 10° it reads as a sticker), and holds text contrast against everything it crosses: 3:1 only at 24 px or larger, 4.5:1 below. A scenery word on a continuous ground may seat itself by fading toward its baseline: full strength through the upper half, about a third (a quarter to a half) at the baseline, one colour only; a word that states the name must still hold 3:1 at its faded baseline.

**Starting values (s14):** a clean occluder need not be hand-cut. Choose by the asset: for a subject with simple edges, a second copy of the photo clipped to a traced polygon over the word, with a blurred patch about 1% of the stage width on any soft part; for a subject on one flat colour, a ramped key drawn after the word, thresholds read from the asset. Either way, pull the alpha in by about one delivered pixel and soften it by the same, so no rim of the old ground shows against the letters.

**Starting values (s02):** in an opening, the far layer scales from just above its middle and the near layer from its base, so each grows from where it stands. A subject that arrives separately brings its floor, or lands on a contact shadow tinted from the plate's own shadow colour; without it the subject is a sticker.

**Starting values (s13):** a subject that runs off the bottom of the frame needs no shadow: the frame edge is the floor. No fade may reach the subject's outline at its widest, or the outline ghosts.

**Phone.** The word shrinks or splits onto two lines; if the covered part makes it unreadable, move it above the subject.

**Motion options.** *None:* still. *Subtle:* the word rises from below after the photo lands. *Animated:* scroll moves the word and the subject at different rates (word slower), which deepens the gap between them.

**When not.** When the headline must be read in full for meaning, or when you can't get a clean cut-out.

### Chapter rail over one scene

**What it is.** One fixed scene and a visible list of short chapter names (values, rooms, services, seasons). Choosing a chapter swaps both the clip (a different camera move or angle on the same subject) and the headline and paragraph.

**Suits.** Developers and architects (one building, several qualities), hotels (one property, several rooms), a vineyard (one estate, four seasons).

**Desktop.** All clips start and end on the same reference frame, so any clip can follow any other. Only the first clip loads; the rest load when first chosen (warm the next one on hover or focus of its chip, never more than one on phones). The new clip crossfades in over most of a second *once it can play* (see "Swaps without a flash"). The copy leaves into its masks, swaps at the midpoint and rises back, about half a second each way. A newer click always wins.

**Starting values (s23):** the marker moves in the frame of the choice, and the copy runs on its own timer, never waiting for the clip, since words are local and pictures come over the network. The new clip fades in over 0.8–1.1 s once it can play, at the short end when every clip opens on the shared frame, because the start of the blend then joins two nearly equal pictures. A cover crop keeps the middle of the picture and the subject is rarely there: record how far off the middle the subject sits in the reference frame and shift the media box to cancel it, so the subject lands on the same spot in a wide window and on an upright phone. Inactive names are text: prove their dimmed colour at 4.5:1 against the worst frame they can sit on, with a proven colour rather than opacity, and prove it again on the phone crop.

**Phone.** The rail becomes a horizontal strip of chips under the logo, placed over the one band of the frame that stays dark (or light) at every crop.

**Motion options.** *None:* the rail swaps stills instantly. *Subtle:* crossfades and copy swaps as above. *Animated:* scroll also steps through the chapters inside a short pinned section (one chapter per 60–80vh), with the rail showing progress.

**When not.** Small businesses who can't afford several clips, and content that must be compared side by side.

### The transformation clip

**What it is.** A background clip that acts out the client's promise as one change: the dull, broken or raw version gives way to the finished one, then loops. The reveal in the middle of the clip is the moment the visitor remembers.

**Suits.** Restoration, cleaning, repair, renovation, skincare, coaching, any "before → after" business with a real change to film.

**Desktop.** Under about 15 seconds: a calm start, the change near the middle, the finished state held at the end. Loop with a two-player crossfade so the finished end dissolves into the raw start. If the clip goes dark to light, use the difference-blend move below on headline and logo; buttons stay normal.

**Phone.** Crop so the changing object sits beside the headline, not under it, and add a soft shade behind the text band.

**Motion options.** *None:* a still from the finished state, or a two-up still. *Subtle:* the clip loops. *Animated:* scroll scrubs the change instead of time, so the visitor performs it (`motion/scroll-scrubbed.md`).

**When not.** When "breaking" reads badly for the subject (healthcare, childcare, security), or the change would have to be faked rather than filmed.

### The moment of use

**What it is.** For a product nobody can see, show the place and hour when it's used: a kitchen at 6am, a car park at dusk, a reading chair by a window. One photographic plate, brought to life by light alone: a glow that slowly swells and fades, perhaps one soft pass of brightness now and then. The product's own object (a player, a card, a calendar) sits on top as the hero's main control.

**Suits.** Podcasts and audio, meditation apps, insurance, banking apps, background software, subscriptions.

**Desktop.** The plate and a registered loop as in the living still. Light layers are screen-blended radial gradients that rise and fall over 4–8 seconds, never dropping to nothing. Add no drawn shapes: once an object appears the plate stops reading as a real place. The main object is real and working (a player that plays, a form that submits).

**Phone.** The object reflows (cover beside the title, controls below); the light layers can go to save battery.

**Motion options.** *None:* the plate. *Subtle:* breathing light. *Animated:* scroll moves the hour on: the light warms or cools as the visitor moves down the page.

**When not.** Brands that must feel urgent or busy, and any product whose object you can't wire up for real: a play button with nothing behind it costs trust.

### Featured item with next and previous

**What it is.** One item from a set fills the hero (a property, a case study, a dish), with its key facts *above* its title, a one-line summary, the action, and next/previous controls on the opposite side: a carousel without visible slides.

**Suits.** Estate agents, studios, restaurants with a weekly special, publishers, anyone with a set of equal headline items.

**Desktop.** Content pinned to the bottom, controls bottom-right; swaps follow "Swaps without a flash".

**Phone.** Stack: facts, title, summary, action, then the arrows left-aligned under them.

**Motion options.** *None:* arrows swap instantly. *Subtle:* crossfade without a flash (below). *Animated:* the facts row and title change with a mask slide in the direction of travel.

**When not.** With only one item: next and previous would lie. Facts must be real.

### Pitch panel beside module cards

**What it is.** The screen splits roughly in half. One side is a framed panel holding the name, headline, action and a short list of what the product covers; the other side is a column of three or four cards, each showing one real part of the offer with its own image or footage. One screen gives the overview a visitor would otherwise scroll for.

**Suits.** Software with distinct modules, a clinic with a few services, a school with several programmes, an agency with clear service lines.

**Desktop.** Split near 50/50, the pitch side slightly wider. The panel sits over the hero image (glass or solid, by the style); the cards stack with equal gaps and the same radius. Every card links to its section below.

**Phone.** The panel comes first; the cards become a horizontal swipe row of two-thirds-width cards under it, or a short stack of compact rows.

**Motion options.** *None:* still. *Subtle:* the cards rise in order after the panel lands. *Animated:* scroll moves the card column slightly faster than the panel, so the cards hand off into the sections they introduce.

**When not.** A product with one idea; four cards then pad it out. Any quote or figure on the panel must be real and attributed.

## Moves and moments

Every move below must leave the words readable at every frame.

**Starting values (s25):** when the picture is drawn live from marks, keep the words readable inside the drawing instead of over it. Fit an ellipse round the rendered headline and support line plus about one headline line on every side (an ellipse, because a rectangle's corners show in the texture as a box), and re-measure on resize and when fonts arrive. Give it a soft edge about 40% of its radius wide, centred a little outside the ellipse: narrower shows a ring, wider fades half the stage. Fade the marks' size before picking the size step, so they step down and vanish crisp; fading opacity would put grey dots next to the words. The action gets its own clear zone of its box plus 24px or more on every side. Anything read closely still sits on a solid or near-solid panel.

### Shade where the words are

- **Move:** darken (or lighten) only the parts of the frame where text sits, with thin directional washes, and leave the rest of the picture untouched.
- **Why it works:** a full-frame overlay dulls everything to rescue a few lines; shading that follows the text keeps the centre vivid and still gets contrast.
- **How to build it:** stack two or three gradients tuned to where the copy lives: a side wash (around 0.6 at the text edge, near 0 by mid-frame), a bottom rise (near 0 at the top, 0.5–0.65 at the bottom), and, for a corner block, a radial anchored at that corner. Tint the shade toward the photo's own shadow colour, not pure black. Measure contrast against the *lightest* frame under the text, not an average (`COLOR.md`).
- **Starting values (s02):** in an opening, the shade fades in across the first interface beat (0.6–1 s); a shade that appears at once reads as the photograph losing exposure.
- **Starting values (s03):** over scrubbed footage, tie the shade to the paragraph it protects, arriving and leaving with it, so empty picture is never dimmed. Set its strength from the proof against the darkest and lightest frame in that paragraph's window, and prove it again on the phone crop.
- **Starting values (s05):** choose the shade's direction by drawing. Copy beside the subject gets a side wash, at its proved ceiling under the copy's edge and clear by the subject, on wider drawings only (on a phone the copy usually sits under the picture, and the side wash goes softer as in Phone below); copy under the picture gets a vertical one that reaches solid ground at the top of the first text line. That solid end is a study value, beyond the bottom range above, for a drawing where the text sits wholly below the subject on flat colour, so no line depends on what the picture does behind it. The shade under the nav follows the crop: from nothing with the picture's full height showing to its proved ceiling once a fifth to a third of the height is cropped away, sooner when the bright part sits close under the nav, since cropping brings it up behind the links.
- **Phone:** re-aim every shade. The phone crop moves bright areas into the copy, so the phone shade is usually stronger (often two to three times), the side wash softer, the corner radial dropped; a phone-only bottom scrim can follow the paragraph's opacity.
- **Motion level:** any.
- **When not to use it:** footage with bright and dark areas changing under the text every second; use a masked blur or a solid panel instead.

### Masked blur instead of a dark veil

- **Move:** blur the bottom of the frame, fading the blur out toward the middle, and set the text in the blurred zone. No darkening at all.
- **Why it works:** detail behind letters is what hurts reading, more than brightness; blur removes detail while keeping the footage's colour and light.
- **How to build it:** a full-frame layer with a heavy backdrop blur, masked by a gradient that is opaque at the bottom and transparent by about 45% height; pointer events off. Very bright footage may still need a faint tint inside the blurred zone.
- **Phone:** backdrop blur over full-screen video is expensive. On phones use a lighter blur or a pre-blurred still for the bottom band.
- **Motion level:** any.
- **When not to use it:** weak devices as a target audience; bright white footage.

### Text that knows the footage

- **Move:** instead of an overlay, change the text and nav colour at the moment, or the screen size, where the picture under them changes.
- **Why it works:** the picture stays clean; contrast comes from knowing the media, not dimming it.
- **How to build it:** in a scrubbed scene, flip nav and text from dark to light where the footage turns dark (a transition of about half a second). For crops, give each text colour a small-screen and a large-screen value.
- **Phone:** set the phone colours from a phone screenshot, never by assumption.
- **Motion level:** subtle or animated.
- **When not to use it:** footage with mixed light and dark regions under the text at the same moment.

### Difference-blend logo and headline

- **Move:** put the logo (and, for a short display headline, the headline) in difference blend so it inverts against whatever passes beneath.
- **Why it works:** it is always in contrast, and the inversion becomes a live effect tied to the media.
- **How to build it:** `mix-blend-mode: difference` on a white logo in a fixed wrapper; it reads black on light areas and white on dark. Switch it to normal when a menu opens over it.
- **Phone:** unchanged.
- **Motion level:** any.
- **When not to use it:** coloured logos and brand-coloured headlines (difference changes the hue); mid-grey backgrounds (they give grey text).

### A halo in the page colour

- **Move:** give a headline over a busy, light, moving background a double text shadow in the *exact* background colour, one tight (a few pixels) and one wide (four or five times that).
- **Why it works:** the letters carve a quiet patch out of the busy layer without a box or a scrim.
- **How to build it:** two shadows in the ground colour; or, behind a whole text block, one large, heavily blurred shape in a dark tone placed only under the block.
- **Phone:** shrink the wide shadow by about a third.
- **Motion level:** any.
- **When not to use it:** a photo background, where a coloured halo looks like a printing fault.

### The still comes first

- **Move:** the first paint is a still image identical to the clip's first frame; the video fades in over it only when it has a decoded frame.
- **Why it works:** no empty box or flash, and the still is already the reduced-motion and slow-network version.
- **How to build it:** a poster that is exactly frame 0, also set as the background under the video. Video muted, inline, looping, remote playback off. Fade in over 0.25–0.8s on the first decoded frame. Encode H.264, 24fps, no audio track, fast-start.
- **Starting values (s13):** under a seated clip, the still is the clip's own first frame treated by the same route, since a still from another shoot will not match. Play only while a share of the picture is on screen, starting at 10–25% (low for a tall picture seldom fully in view, high for a small one), and stop when the tab is hidden.
- **Starting values (s25):** for a picture drawn live from marks, the still is a frame of the drawing, exported from its render function at the designed time, one per layout (the wide and the phone drawing at least), and set under the canvas. It is the first paint, the reduced-motion page and the page with scripts off; the canvas starts on that same frame and takes over in a 0.3–0.5 s fade, with nothing emptied first.
- **Starting values (s02):** export the still from the encoded clip, not the master, so colour and compression match. Put still and clip in one moving container, so they can't round differently, and trigger the swap on a presented frame, not a buffered one.
- **Starting values (s17):** for a clip seen only through a lens over its still, lock the camera off and keep whatever moves inside the subject's outline and well inside the frame, so the still's edges stay true. On touch and under reduced motion nothing starts the clip but the visitor: a labelled control plays it whole in place of the still and returns to it. With no script, the clip follows the still with its own controls.
- **Phone:** a smaller encode; on save-data or a slow connection, skip the video and keep the still.
- **Motion level:** subtle or animated; under none, the still alone.
- **When not to use it:** never skip it.

### A loop with no seam

- **Move:** make background loops restart invisibly.
- **Why it works:** the eye catches a jump cut instantly.
- **How to build it:** choose by the footage.
  - **Edit it in:** overlap the end of the clip onto its start in the edit, so the file loops with no seam. Best when you control the footage.
  - **Two players:** two stacked copies; about a second before the end, restart the hidden copy on top and fade it in while the old one holds its last frame underneath. Guard against double triggers; swap roles after.
  - **Starting values (s02):** use only the stretch of the clip whose colour and exposure match frame 0. With two copies, restart the hidden one 0.6–1.2 s before the cut and fade it in across nearly all of that lead: the short end for fine, fast texture, the long end for slow cloud or water, where a quick dissolve shows as a pulse.
  - **Fade through the ground:** fade out over the last half second and back in after the restart. Cheap, but shows a breath of background.
  - **Ping-pong:** only for footage with no direction (mist, rippling water, breathing light), play forward then reversed (skip the repeated turn frame), from captured frames or a re-encoded file, never by seeking the video. Never for a camera move or anything with a direction: it reads as rewinding (`MOTION.md` principle 13).
- **Phone:** two players double the decoding cost; on phones prefer an edited loop.
- **Motion level:** subtle or animated.
- **When not to use it:** ping-pong on footage with any direction (people walking, water falling, smoke rising, a camera push). If start and end differ greatly in brightness, a two-player crossfade may flash.

### Swaps without a flash

- **Move:** when the hero changes scene (a chapter, a variant, a featured item), the old frame stays until the new one is truly ready, then the change happens in one frame.
- **Why it works:** a black blink or a half-loaded frame is the commonest sign of a cheap build.
- **How to build it:** keep every variant in the page as its own layer and toggle visibility; never reassign the source of a visible element. Show a clip only after a decoded first frame of *this* request; pause outgoing clips just before their end so they hold a clean frame; give each transition a token so stale events are ignored. A timeout never counts as success.
- **Starting values (s23):** on a chapter rail, the marker and the words change at once and the stage holds its last good state while the next one loads: no spinner and no blank. If a state fails, show that chapter's still, which is also its reduced-motion, slow-connection and no-script state.
- **Phone:** the same; preload only the next likely variant.
- **Motion level:** any.
- **When not to use it:** never; this is a floor.

### Interface placed on the footage

- **Move:** live text or UI sits exactly on a surface inside the footage: messages typing on a phone held in the shot, a price tag on a shelf, a sign on a door.
- **Why it works:** the product appears inside the world, and it's real text (readable, translatable) rather than baked-in video.
- **How to build it:** position the text block in percentages of the frame, re-tuned per breakpoint; match the surface's perspective if it's at an angle. Type at roughly 80–120ms per character, delete at about twice that speed, and pause a couple of seconds between lines. The footage must hold the surface still (a tripod shot or a stabilised clip).
- **Phone:** re-place by eye at 360, 390 and 430; if the surface is cropped out, drop the overlay.
- **Motion level:** subtle or animated.
- **When not to use it:** hand-held footage, or surfaces too small to hold legible text.
- **Starting values (s14):** a name on the subject's own surface is a small plate under a third of the surface's visible width, so the surface still reads as a surface. Never on skin or a face, on the detail that identifies the subject, or drawn as signage or a mark the real place or product doesn't carry.

### Scroll moment: the scrubbed statement film

- **Move:** pin one full-screen scene; scroll scrubs the footage and a short run of statements appears one at a time, each fully gone before the next arrives.
- **Why it works:** the visitor's scroll drives the camera, and only one idea is on screen at a time.
- **How to build it:** a tall track with a sticky stage (`MOTION.md` recipe B). Split the track into one window per statement; inside each, a short arrive, a longer hold and a short leave, with a small empty gap before the next arrives. The last one holds to the end. Scrub with pre-decoded frames, never by seeking (`MOTION.md` recipe E, `motion/scroll-scrubbed.md`). Combine with "text that knows the footage" for the colour flip.
- **Phone:** shorten the track to 60–70% of the desktop length (`TOUCH.md` §3).
- **Motion level:** animated.
- **When not to use it:** visitors who came for information; roughly 100vh per statement is the most to ask, and less is better.

### Scroll moment: the hero lets go

- **Move:** as the visitor scrolls away, the hero hands over instead of just sliding off: the frame pushes in a few percent, the shade deepens, the copy leaves first.
- **Why it works:** it says "this was the opening shot" and gives the next section a clean start.
- **How to build it:** over the hero's own exit (progress 0 → 1 as its bottom reaches the top of the viewport): copy fades and drops 20–30px on an ease-in in the first third or so; media scales 1 → 1.06 and the bottom shade rises to the next section's ground colour by 100%, so the seam disappears.
- **Phone:** the same; skip the scale if the video is heavy.
- **Starting values (s13):** where media joins a flat section on one edge, the gradient uses the surface's own colour role, never a typed copy, so a theme change cannot open a seam. Length a quarter to a third of the picture's height when it is atmosphere and about a tenth when it carries content: a study value beyond `COLOR.md`'s 150–200px for a tall atmospheric picture, because the fade destroys what it covers and a long one has no visible start. Ease it with a quick early drop and a long tail, built from six to ten stops, since a straight ramp shows a band where it starts.
- **Starting values (s16):** finish the join at rest: the first screen's last rows are already the next ground, a fade of 15–45% of the screen: a study value beyond `COLOR.md`'s 150–200px, because a join fade is set by how much of the picture's foot can be lost before the subject is touched, not by a fixed edge width. The wash is that same fade grown. Use the push above or a hold-back (the picture moved down by 0.3–0.45 of the distance scrolled), never the two together, or the picture swims; clip the section so a held-back picture can't paint over the next. Study values beside the defaults above, which stay: when the next section is pulled up, the wash completes as its first heading crosses mid-screen, so the heading arrives on clean ground; and foreground items fade by their own position, each gone as it meets the nav's lower edge and starting a quarter to a third of a screen lower, so nothing is seen under the nav and a wheel notch never takes an item from full to nothing.
- **Motion level:** animated (subtle: nothing on scroll).
- **When not to use it:** when the next section shares the picture (a pinned story continues the scene).

### Pointer drift on an over-scaled frame

- **Move:** the media drifts slightly against the pointer, very slowly, as if looking through a window.
- **Why it works:** small, slow motion adds depth without competing with the words.
- **How to build it:** offset of 1–2% of width and height, a slow lerp (0.03–0.06 per frame); scale the media by 1 + 2 × the maximum offset ratio so no edge shows. Stop the loop at the target; recentre when the pointer leaves. Fine pointers only.
- **Phone:** off. Use the scroll push-in instead.
- **Motion level:** subtle or animated.
- **When not to use it:** busy images where any motion distracts from text.

## Content rules

- **Media from the client's world.** Their footage or photographs first. A stand-in must be honest (a generic texture of their material, not a fake of their premises) and listed in the brief.
- **Words on the picture: the hero only,** plus at most one later band. Headline, one line of support, the action. Everything else goes below the picture or on a solid surface.
- **Headline under about eight words;** support under about 20, written as two short sentences that may only break between the sentences (join each sentence's words with no-break spaces, then balance).
- **Facts on the media are real.** Place names, coordinates, durations, ratings, prices, "new" tags: from `facts.json`, or leave them out.
- **An announcement pill** above the headline can say two things in one line: a small coloured chip ("New") followed by the news itself, both one link. Only with something actually new.
- **A proof row in the hero** (a photo card, two numbers, a caption) only with real, sourced figures; otherwise a quote or nothing.
- **Pause control** on any video that runs longer than 5 seconds beside content (`MOTION.md` principle 11). A small button in a corner, same style as the nav, with a real label.
- **Alt text** describes what the picture shows that matters; decorative loops get empty alt and are hidden from assistive tech.
- **Leave out:** "scroll to discover" prompts, invented logos on a strip under the hero, a sound toggle with no sound behind it.

## How it turns into slop

The stock version: a dark stock clip of a city, abstract particles or a glowing planet, a flat black overlay over all of it, a large white headline with a drop shadow, glass pills, a "trusted by" marquee, everything fading up from 20px. The clip blinks black when it loops; on a phone the subject is cut in half and the headline sits on its face.

Checks:
- **Whose footage is it?** If it isn't the client's world, the hero fails the competitor test (`SCORECARD.md` #3).
- **Overlay coverage.** A uniform scrim across the whole frame is the tell. Shade only where text sits.
- **Contrast at the lightest frame,** on desktop and on the phone crop, measured, not eyeballed.
- **Watch the loop restart three times.** Any jump, black frame or flash fails.
- **Load with the network throttled.** The first paint must be the still, not an empty box.
- **Reduced motion and no video:** is it still a finished page?
- **Phone at 360, 390, 430 and landscape:** is the subject in frame and are the words off the subject's face?
- **More than one solid control** on the media: priority is lost.
