# Cinematic, photo and video led

Here the footage or photography carries the page, and everything else is placed around it like titles on a film. The craft is in three things: choosing and framing the image so the subject survives every screen shape; keeping text readable without burying the image under a dark sheet; and letting the background be a stage on which only the foreground performs. It is the most common look on animated websites, which is its risk: a dark stock clip behind a white headline with glass buttons is the default, and it could belong to anyone (`README.md`, "Common defaults"). The style earns its place only when the client owns footage that shows what they do or where they are.

## Suits, and why

- **Places:** hotels, lodges, venues, property, destinations. The visitor buys being there; footage is the nearest thing to it.
- **Physical work:** freight, construction, farming, manufacturing, events. Seeing the work done is the strongest proof (`STRUCTURE.md` §3, rung 2).
- **People and craft:** photographers, directors, makers, chefs, athletes. The images are the work.
- **Products seen in light or motion:** cars, bikes, cameras, outdoor gear.
- **Calm and wellbeing brands with real nature footage,** where slowness is the message.
- **Courses and media about a place or subject** that has strong imagery (space, oceans, history sites).

## Avoid when

- The client has no footage of their own and the only option is stock. Stock footage behind a headline is the generic default, and unrelated footage (a drone shot of mountains for an accountant) is worse.
- The product is abstract and the page needs to explain how it works. Footage can't show a workflow; a diagram can.
- The audience is on slow connections or older phones and the footage is the only way to get the message.
- Long reading is the main job. Footage behind text tires the eye.

## Ranges

| Dial | Range in this style |
|---|---|
| **Colour** | Taken from the footage: sample its dominant tones for ground and ink. Dark for night, film and light-emitting subjects; light for daylight, paper and nature. The accent is small, often only the action. An in-browser grade can give the footage an owned colour cast. |
| **Type** | Calm and confident: a light or regular display weight (around 250–330 can feel considered on film), a serif for heritage or story subjects, a grotesque for work and technology. Small text gets help to survive on video (see legibility). |
| **Layout** | Full-bleed media with text placed where the image is empty: bottom-left captions, top title with a bottom row, a free centre. Fixed compositions on a scaled artboard. |
| **Imagery** | The client's own footage, shot or chosen for the frame: steady, with a clear subject and empty areas for text. Cut-outs of the subject for layering. |
| **Depth** | Layers within the image (subject cut out in front of the headline), parallax of the background, sheets sliding over scenes. |
| **Motion level** | Any. None: a still photograph carries it. Subtle: loops and entrances. Animated: scroll-scrubbed journeys, windows that open onto the next scene, pinned stories. The background is never animated by the entrance; the footage already moves. |

## Keeping the client's brand in this style

- **Their colours frame the footage:** the ground around a framed video, the band below it, the sheet that slides over it, the action. Don't tint the footage in the brand colour; grade it so it sits well beside it.
- **Their typeface stays.** If it is heavy, use a lighter weight for headlines over film; if it has only one weight, give it room and a quiet backing (see below).
- **Their own footage first,** even if it is rougher than stock. Real beats pretty. If it is shaky, use it as stills.
- **Light brands can be cinematic too:** a white page with footage on a white background, or footage that melts into paper, avoids the dark-video default.

## Signature moves

### Readable text without a blanket scrim

- **Move:** Keep text readable by changing as little of the image as possible. Choose from a menu, by footage and screen:
  - a **partial shade** only where text sits (the bottom 45–50% from transparent to about 85–90% black, or a soft wash over the top 40% for a top title);
  - a **stepped faint tint** that darkens only slightly at top and bottom (about 1–12%) and nearly vanishes in the middle;
  - a **local soft shadow**: one large, heavily blurred dark shape behind the text block only (for a headline block, roughly its own size at about 90% opacity with a blur of about 80px), leaving the edges of the video vivid;
  - **layered text shadows**: a large soft one on the headline (about 0 12px 32px at 50%) and a tight one on small text (1–4px at 35–45%);
  - a **hair of stroke** (about 0.02em) in the text colour to thicken tiny light type on dark video;
  - a **scene-native cover**: fog, shadow, a dark wall in the shot that appears exactly where the text appears;
  - **per-device scrim direction**: sideways on portrait tablets (dark on the copy side), vertical on phones (image on top, solid below).
- **Why it works:** A full-screen dark overlay dulls the footage the client paid for. Targeted help keeps the image alive and the text legible.
- **How to build it:** Measure contrast against the **lightest frame** the text can sit over (`COLOR.md` step 6). Choose footage, or the moment of the clip, where the text area is calm. Keep the shade a gradient, not a box.
- **Phone:** Usually the vertical arrangement: image at the top, text on a near-solid ground below, the image fading into that ground.
- **Motion level:** All.
- **When not to use it:** Don't stack several methods at full strength; pick the one the footage needs.

### Frame by the subject, not the centre

- **Move:** Place the footage so the detail that sells (a face, a product, a building's entrance) always lands at a chosen spot, on every screen shape. Put the text where the image is empty.
- **Why it works:** Cover-fit alone crops unpredictably; a focal point guarantees the story survives every crop.
- **How to build it:** Scale = the largest of width-fit, height-fit and a minimum zoom; place the focal point (for example 55% across, 40% down) at a fixed spot in the frame; clamp offsets so the video always covers. Recompute on resize and after fonts load. Simpler versions: anchor the video horizontally on the subject's position (left = (viewport − width) × 0.53) and fade the edges into the page when the screen is wider than the video; or shift the video down and the content up when the subject sits low in the frame. On compact layouts, add a rule that the subject never sits under the headline.
- **Phone:** Set a separate focal point (often a different `object-position`), and a separate crop if needed. The subject must stay in view at 360px portrait.
- **Motion level:** All.
- **When not to use it:** Footage where the subject moves around the frame; choose a calmer clip.

### Leave the centre to the picture

- **Move:** Keep the centre of the frame free: content in the bottom-left like a caption, or a title at the top and a bottom row of three parts (a short claim, the action, a second short claim).
- **Why it works:** The image keeps the visual centre and the text frames it.
- **How to build it:** Bottom row fixed about 48px from the bottom; side texts about 220px wide; the action centred. Leave the action no further than one glance from the headline.
- **Phone:** Stack the bottom row (claim, action, claim) and keep it in the lower third; absolute centring collides on narrow screens.
- **Motion level:** All.
- **When not to use it:** When the headline must be the first thing seen.

### The background is the stage

- **Move:** On entrance, the backdrop only fades (or is already there); the foreground performs. Give each kind of element its own verb: hairlines **draw** from their centre, headlines **reveal** out of masks, copy **rises** a short way, buttons **settle** with a small rise and scale or **wipe** open left to right, and the backdrop **fades**.
- **Why it works:** Translating a full-bleed backdrop drags an edge into view and fights the footage's own motion. A small set of verbs reads as assembly rather than a generic fade.
- **How to build it:** One timeline with absolute start times, done by about 1.7–2.1s. Arm the entrance class in the head, before first paint, and only if motion is allowed. Wait for fonts (at most about 1s) and two frames. A hard failsafe at 2.6–4s shows everything. When done, cancel the animations and remove the classes so the page rests on its plain styles. Mask padding (about 0.2em top, 0.06em bottom, equal negative margins) keeps accents and descenders unclipped. On phones, multiply durations by about 0.86 and drop the blur.
- **Phone:** Same verbs, shorter.
- **Motion level:** Subtle. Reduced motion: no entrance, video paused on the frame the layout was composed against.
- **When not to use it:** Never wrong; the only question is how long. Keep anything the visitor must act on available within about 1s.

### Loops without a seam

- **Move:** Choose the loop method by the footage:
  - **shot as a loop:** a hard loop, never faded;
  - **ends don't match, steady camera:** two copies of the clip; shortly before the playing one ends, start the other from zero and cross-fade over about 0.9s, then pause and rewind the old one;
  - **ends don't match, strong camera move:** a dip to black (fade out 0.5s before the end, hold about 100ms, fade in), which reads as intentional;
  - **slow footage with no direction** (mist, rippling water, breathing light): capture the frames once and play them forward and backward on a canvas (`MOTION.md` principle 13).
- **Why it works:** A visible jump at the loop point is the most noticeable flaw a background video can have.
- **How to build it:** For the double copy, trigger on remaining time under the fade, guard against double swaps, swallow rejected play promises. For ping-pong, cap captured frames at about 960px wide, skip duplicates, never reverse by seeking the video (it stutters). Without script, the native loop still plays.
- **Phone:** A smaller file; ping-pong only for short clips (memory grows with frame count).
- **Motion level:** Subtle. Reduced motion: no autoplay, the composed first frame.
- **When not to use it:** Cross-fading a clip that already loops seamlessly; ping-pong on footage with any direction (people walking, smoke rising, a camera move).

### Scroll walks you in

- **Move:** The first scroll scrubs a steady forward camera move into the place; then the whole hero shrinks into a small window floating over the page and hands over to the next section.
- **Why it works:** Scrolling becomes walking in, and the shrink says "you are leaving the arrival view" while showing the world around it.
- **How to build it:** Never seek a video live on scroll. Play the clip once silently and cache its frames (90–120 stills is enough), paint a still of frame 0 at once, then draw the frame that matches smoothed progress to a canvas (`MOTION.md` recipe E). For a sharper opening, start on a high-resolution still of the first frame and dissolve into the video's frame 0 while something else draws the eye (the headline leaving), and only then let the scrub move. Give the scene a tall section (the pin budget is in `MOTION.md` principle 16). The title shrinks and fades in the first part, well before the film's main move; if the hero then shrinks into the page as a card, keep that for the last part of the section and stop at a size that still reads as the same picture.
- **Phone:** Skip the scrub; use the still and the shrink (to about 0.55) over a shorter scroll.
- **Motion level:** Animated. Reduced motion: the still, no shrink, normal flow.
- **When not to use it:** Without a smooth, steady clip; on clips that are long (memory).

### The next place as a window

- **Move:** The "next" link is a small window showing footage of the next item (the next room, destination, project). Pressing it plays a short travel and the window expands to fill the screen; the new item's page settles underneath and a fresh window opens for the following stop.
- **Why it works:** The link is a preview of where it goes, and expanding it makes the click feel like stepping through a door.
- **How to build it:** The window clips media drawn locked to the screen (so it moves over a still image, like a real window). Expansion about 1.1s on an in-out curve, interpolating position, size, corner radius (to 0) and tilt (to 0). Freeze the last frame, render the new state under it, then reopen the next window from small (about 1s). Keep the header and item list on screen during travel and blur the rest a little (about 8px, 0.45s), so the visitor knows they haven't left. Guard against double clicks and failed loads.
- **Phone:** Tap travels; no tilt. Keep the window large enough to be a 44px target and a readable preview.
- **Motion level:** Animated. Reduced motion: a cross-fade to the next item.
- **When not to use it:** Content people compare or jump around in; a strict chain ends at the last item.

### Featured item with side slots

- **Move:** One featured item fills the background and names the headline; two others sit as cropped cut-outs either side of the action. Pressing a side item makes it featured and the slots refill.
- **Why it works:** The side items are navigation and teaser at once, and cropping them at the screen edges says "there is more".
- **How to build it:** Slots, not items: keep every image in the page and toggle visibility, so the swap happens in the same frame. Never reassign an image source on switch (the old image stays until the new one downloads). Load only the featured clip at first; warm a clip when the pointer enters or focus lands on its button, and fetch the rest when the browser is idle. Set the still as the video container's background so reduced-motion visitors see the right item.
- **Phone:** Keep the item, action, item row; drop the labels into a band below.
- **Motion level:** Subtle. Reduced motion: stills, instant swap.
- **When not to use it:** More than about three items.

### One rendering rule for every image

- **Move:** Redraw every photograph and clip through the same visual rule (for example rows of lines whose thickness follows brightness, like an engraving), in the brand's colours. Even the wordmark can be drawn that way.
- **Why it works:** Mixed media becomes one visual language, and animating the rule's tonal levels gives every image a free "draws itself in" reveal.
- **How to build it:** A shader per canvas: average the source down so each cell reads one tone, then set each cell's mark from that tone between black and white points. Cap pixel ratio at about 1.5, render only near the viewport, share one video element per source.
- **Phone:** Same rule on fewer canvases, or pre-rendered stills.
- **Motion level:** Subtle to animated. Reduced motion: final levels, no draw-in.
- **When not to use it:** Where photographic truth matters (food, property listings).

### Footage the visitor drives

- **Move:** The background video doesn't play on its own; moving the pointer sideways scrubs it forward and back.
- **Why it works:** The visitor animates the scene with their hand, which is surprising and needs no instructions.
- **How to build it:** Convert pointer movement to time (change in x ÷ viewport width × 0.8 × duration); seek only when the previous seek has finished. Encode with frequent keyframes. A two-clip version picks a clip per side of the screen with a dead zone in the middle (the larger of 30px or 5% of width) so it doesn't flicker.
- **Phone:** Drag scrubs (with `touch-action: pan-y`), or the clip autoplays once and parks on a strong frame.
- **Motion level:** Animated. Reduced motion: a still.
- **When not to use it:** Long or heavy clips.

### A grade the client owns

- **Move:** Colour-grade the footage in the browser so every clip has the same owned cast; lift energy in one region with a second, darker-graded pass of the same clip.
- **Why it works:** A consistent grade makes mixed or stock-adjacent footage look art-directed.
- **How to build it:** An SVG component-transfer filter as a lookup curve. The second pass at about 35% opacity with an additive blend, masked to the lower part. Keep copies in sync (snap back when they drift more than about 0.12s).
- **Phone:** Skip the second pass.
- **Motion level:** All.
- **When not to use it:** On weak devices without the phone fallback.

### The action under the headline, the reasons under the action

- **Move:** On a film-led first screen, keep the words few: a short headline, then the action straight under it (an email field, a booking button), then one quiet line of reassurance under the action (what happens next, no card needed, how long it takes), and only then the explanation.
- **Why it works:** Footage leaves little room for text, so the order matters. People who already want it act at once; the reassurance answers the last doubt at the moment of the click; everyone else reads on.
- **How to build it:** One block in the calm area of the frame. A field with a transparent input on a lightly frosted or solid plate so it reads over any frame; the submit button inside its right end at 44px or more. The reassurance line at body size (never under 12px), drawn only from real facts. Contrast for all three against the lightest frame.
- **Phone:** The block moves to the solid ground under the image; the field is full width, inputs at 16px so iOS doesn't zoom.
- **Motion level:** Any. The block arrives with the foreground verbs above, never later than about 1s.
- **When not to use it:** Offers that need explaining before anyone would hand over an email or a booking.

### The brand's gesture, performed on the footage

- **Move:** Near the end of the page, one letter or symbol of the wordmark is a real button. Pressing it plays the one gesture that sums up the client on their own footage (lights going out at closing time, a door locking, a kettle switching off), and a small light or object travels from the scene back into the mark.
- **Why it works:** The visitor performs the brand's promise with their own click, and the travel into the mark ties the act to the name. It ends the page on something done, not read.
- **How to build it:** One locked-off clip holds the whole story; on arrival it plays to an idle point and pauses there. The press plays the rest; the travelling light is drawn on a canvas over the video, its start point measured in the clip's own pixel frame and mapped through the same cover maths as the video, so it stays aligned at any aspect. A curved in-out path of under 1s, then the mark's glow fades out. Ignore presses mid-play; a second press replays from the idle point. A real `button` with a pressed state and an accessible name saying what it does.
- **Phone:** Same tap; the clip is a smaller file and the mark is at least 44px.
- **Motion level:** Animated. Reduced motion: the press cuts to the end frame and the mark's lit state, no travel.
- **When not to use it:** Brands without one gesture that captures them; it turns into a gimmick fast.

### Type passing behind the subject

- **Move:** Huge pale letters over footage shot on a white background, with a darken blend, so the subject (darker than the letters) always wins and the title seems to pass behind it.
- **Why it works:** Depth with no masking work.
- **How to build it:** The letter colour just lighter than the subject's lightest area. Letters can slide at a different rate from the content for parallax.
- **Phone:** Smaller letters, same blend.
- **Motion level:** Subtle to animated.
- **When not to use it:** Footage without a flat, near-white background.

## How it turns into slop

The stock version: a dark stock clip unrelated to the client, a full black overlay at 50%, glass nav pill, a large white headline with a drop shadow, an italic serif accent word, fade-up on everything, a "Scroll to explore" chevron, and the video ignoring reduced motion and the phone's data. It is the most common page on animated websites.

Checks:

- **Whose footage is it?** It must show the client's work, place or people. If not, choose another style.
- **Contrast at the lightest frame,** for every piece of text and every control.
- **The subject survives the crop** at 360, 390 and 430 portrait and in landscape.
- **The loop has no visible seam.**
- **The entrance never moves the backdrop,** and leaves no animation styles behind.
- **Reduced motion parks the video** on the frame the layout was composed against, and anything that moves for over five seconds can be paused.
- **Sound is off by default,** with a visible control if the client's world has sound.
- **The subject test.** Swap the clip for a competitor's. If nothing else on the page has to change, the page belongs to the footage library, not the client.

## Phone

- **Every clip has a poster,** `playsinline muted`, and a smaller file. Use streaming for long or heavy clips. Pause when off screen and when the tab is hidden.
- **Scrubbed journeys become stills** with a short scale or fade; pinned stories shorten (`TOUCH.md` §3).
- **Breakpoints go where something measurable fails:** a label falls under its minimum size, the side margin drops under 24px, the button pair no longer fits. Fixed compositions switch by aspect ratio, not by device names.
- **Text moves off the image** more often on phones: image on top, text on a near-solid ground below.
- **Hit areas grow invisibly** (a pseudo-element at least 44px tall) on coarse pointers, without changing the look.
- Check at 360, 390 and 430 wide and in landscape, where the subject is most often cropped out.
