# App screens and social posts

This file covers three related jobs that don't fit a normal page:

- **showing a client's phone app on a desktop website,**
- **designing single app screens** (an onboarding opener, a list, a profile, a paywall),
- **making interactive posts and stories** for social feeds, as standalone pieces sized to a square or a 9:16 frame.

On a website, an app showcase answers **"What is this?"** or **"How does it work?"** (`STRUCTURE.md` §1) for a product that lives on phones. A post answers a smaller question first: *why should I stop scrolling?* The jobs:

1. **Look like the real thing.** An app shown on a website must read as a screenshot of a real product, not a shrunken web page.
2. **One idea per screen or slide.** Mood up top, decision below; one action.
3. **Reward a touch.** A post that can be dragged, pulled or swiped earns attention a still post doesn't.
4. **Stay alive and stay polite.** A feed item must move when nobody touches it, stop the moment someone does, and respect reduced motion.

Never show screens the client's app doesn't have, or data it doesn't hold.

Related files: Study: `studies/s15-claim-beside-basis.md` (a trend line that draws once beside the claim it carries). Study: `studies/s18-show-the-work.md` (a readable piece of output instead of a framed screen).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A real phone app to show on a desktop page | **True-size screens in frames** |
| The first screen of an app (welcome, sign in) | **The film opening** |
| A list of personal items (trips, workouts, recipes, bookings) | **Photo cards with a giant cropped name** |
| A loyalty, membership or progress screen | **Identity first, numbers second** |
| A data screen about a physical condition (weather, tides, air, soil) | **Data over the thing it measures** |
| A paywall or plan choice inside an app | **Mood above, decision below** |
| An explainer post: a list of ideas, tips or steps | **The swipeable explainer** |
| A product with many variants, shown in a story | **A known game, played for real** |
| A campaign where the visitor makes something to keep or share | **The visitor's own artefact** |

## Layouts

### True-size screens in frames

**What it is.** Two or three device frames side by side at staggered heights, each holding a real-size app screen (built at a real phone width, 360–430px) that is scaled down as a whole. The app keeps its own type and spacing exactly, so the frames read as screenshots.

**Suits.** Any client with a phone app: a gym, a library, a ferry operator, a clinic's booking app.

**Desktop.** Build each screen at its real width, measure its height, then scale it by frame width ÷ real width from the top-left. Clamp the frame width by viewport width *and* height, and never above the device's real width, keeping a real phone aspect (roughly 9:19.5). Frame details (camera island, side buttons positioned in percentages) sell realism at any size. Prefer real screenshots or screen recordings when they exist; live mock-ups are for screens that animate.

**Phone.** One frame at a time in a horizontal snap row with dots, or stacked vertically with 32px gaps. Don't show three tiny phones on a phone.

**Motion options.**
- *None:* static frames.
- *Subtle:* frames rise in turn, 150–250ms apart.
- *Animated:* the frames enter as the section scrolls, then each screen plays its own real interaction scrubbed by scroll: a list scrolling, a tab changing, a button pressing.

**When not.** When there's no app. A website is not improved by phone frames around web pages.

**Starting values (s18):** when the claim is one result rather than the app itself, show a piece instead of a framed screen: five to nine text elements at reading size and at most one piece of surrounding context (a title strip, a tab row, a page edge), no label under 12px (`TOUCH.md`). A whole screen scaled into a card puts its words under reading size, so it is seen as texture and trusted as nothing; past nine elements a piece turns back into a screenshot.

### The film opening

**What it is.** The app's first screen as an opening shot: full-bleed looping footage, the logo at the top, a headline low in the frame, one sign-in button and the legal line at the very bottom. Image first, promise second, one action third.

**Suits.** Travel, food, fitness, events, any app whose value is a feeling.

**Desktop (as a showcase).** Shown inside a frame or on its own artboard (design at native size, scale the frame to fit about 95% of the viewport).

**Phone.** The native screen. The lower part of the frame, where the text sits, darkens with a gradient deep enough to pass contrast at the footage's lightest moment. A change of style within the headline (a second line in the italic, say) can add warmth if the brand's type has one.

**Motion options.**
- *None:* a still.
- *Subtle:* the background settles from a slight zoom while the logo and text arrive (see "Wait for the picture").
- *Animated:* the same, gated on media and fonts (see "Wait for the picture").

**When not.** Utilitarian apps. A glowing headline at small sizes looks cheap.

### Photo cards with a giant cropped name

**What it is.** Each list item is a full-bleed photo card with the item's name set huge along one edge, semi-transparent and cropped by the card's edge. The cropped word is label and texture at once.

**Suits.** Personal collections: trips, venues, workouts, recipes, saved places.

**Desktop (as a showcase).** As the app screen, inside a frame.

**Phone.**
- Cards short enough that two or three show at once.
- The name sits in a clipped box shorter than its font size, with tight tracking, translucent enough that the photo shows through and opaque enough to read.
- Any controls on the photo stay small and quiet.
- If a floating tab bar sits above the bottom edge, pad the content so the last card clears it.

**Motion options.**
- *None:* still.
- *Subtle:* cards rise and fade in on first load, about 100–150ms apart.
- *Animated:* as the list scrolls, each card's name slides a few percent against the photo (parallax inside the card).

**When not.** Long names, or names that become ambiguous when cropped. Check contrast: translucent white on a pale photo fails.

### Identity first, numbers second

**What it is.** A membership or progress screen that leads with the person, not the ledger. Their name is framed by a small honour mark, their usual order or favourite class sits underneath, then one status pill, and only after that the counts.

**Suits.** Loyalty schemes (a bakery's regulars, a climbing wall's members), learning apps, volunteer programmes.

**Phone.**
- The header media fills the top and fades into the page colour from about halfway down. The identity block overlaps the fade.
- Flanking marks are positioned from the centre line, so they hug any name length symmetrically.
- The counts sit in three equal cards, each with a cut-out picture of the thing counted above a number and a plain label.
- The first view ends with a sliver (30–40px) of the next card, with square bottom corners, cut by the screen edge to say "more below".

**Motion options.**
- *None:* still.
- *Subtle:* top-down entrance: the header settles slowly, then the controls, name, subtitle, pill, and cards left to right.
- *Animated:* counts scrub to their real values as the cards cross the middle of the screen.

**When not.** When the client can't show the person's real data; a sample screen must say it's a sample.

### Data over the thing it measures

**What it is.** A dashboard laid directly over a full-bleed photograph of the condition it reports (a sea for a tide app, a field for a soil sensor, a sky for an air-quality service). Every panel is translucent, so the photo stays visible through the interface.

**Suits.** Weather, tides, energy, farming, air and water quality.

**Desktop.** The photo cover-fit, positioned toward its dramatic part. A directional vignette darker on the text side, plus a faint top band, guarantees contrast. The panels:
- low-opacity white with a vertical gradient;
- blur of 16–24px;
- no drop shadows.

**Phone.** A single scrolling column; the side navigation moves to a bottom dock; slide-ins become simple rises.

**Motion options.**
- *None:* the chart fully drawn.
- *Subtle:* the trend line draws like a pen (dash offset over about 1.5s on a slow-start, firm-finish curve), with its filled area wiping in just behind.
- **Starting values (s15):** the fill finishes in the same frame as the line, so the chart is never left with a line ahead of its area. One chart per page draws this way: the one that carries the claim.
- *Animated:* the whole entrance runs in beats: frame, greeting, headline, cards, numbers, chart, labels. At most one light sweep across the glass closes it.

**When not.** Data that has nothing to do with a picture (finance, logistics).

### Mood above, decision below

**What it is.** A paywall or plan choice where the image holds only the upper part of the screen and fades to solid, so the comparison sits on calm ground: a heading, a few one-line benefits, the plans, and one subscribe button.

**Suits.** Any subscription app.

**Phone.** Keep the image clear through its top third or so, then fade quickly to solid before the plans begin. Benefits use one icon set at a single stroke weight. The recommended plan gets the stronger fill; the other stays plain but at full contrast. A small "save" badge can arrive last with a slight spring overshoot.

**Motion options.**
- *None:* still.
- *Subtle:* rows stagger in, then the badge.
- *Animated:* the same, gated on media.

**When not to dim.** Never dim the alternative plan's price to make it unreadable. Steering by weight is fine; hiding the cheaper option is a dark pattern.

### The swipeable explainer

**What it is.** A square post of several slides that teaches a list of ideas. Every idea slide uses one fixed grammar (for example a number, a short heading, one image or image group, two lines of explanation), always in the same places, so the reader learns the layout once. A cover slide stops the scroll; a closing slide turns the topic back to the reader with a question.

**Suits.** Any expert client publishing advice: an architect's planning tips, a nutritionist's swaps, an accountant's year-end checklist.

**Build.** The post is a square sized to the smaller of the viewport's width and height. Set the root font size to 1% of the side and size everything in em, so the whole post scales as one object. Images wipe in with a clip and heading lines rise out of masks, in a short stagger. Each slide's entrance replays whenever it becomes current.

**Phone.** This *is* a phone format. Swipe as below; arrows only on devices with hover; dots that switch light-on-dark to dark-on-light with the slide's background.

**Motion options.** As above; reduced motion shows each slide finished.

**When not.** Content that isn't a list of parallel items.

### A known game, played for real

**What it is.** A story or post that borrows a mechanic everybody knows (a fruit machine, a claw grabber, a scratch card, a game's choice menu) to show a product's range as play. Each play ends on a real product. Examples: a paint brand's three reels landing on a matching colour trio, or a bakery's claw picking today's bake.

**Suits.** Consumer products with many variants: colours, flavours, sizes, scents.

**Build.**
- Every play lands on a winning result, so every tap is a reward.
- Motion blur on anything spinning fast, cleared just before it stops.
- Stagger the stops so the last result arrives last, with a small overshoot and settle.
- The result then becomes the product: it grows from where it landed into a clean product view (measure, invert, play), and the rest of the scene gets out of the way.

**Phone.** The native format: a 9:16 frame sized to fit the screen, everything in em from the frame's width.

**Motion options.** Animated by nature. Under reduced motion, show the end state (the product with its variant swatches) and let taps change the variant directly.

**When not.** Finance, health or anything where gambling connotations hurt.

### The visitor's own artefact

**What it is.** A post or campaign page where the visitor makes something: types a word that the brand's motif decorates, arranges a moodboard, picks an outfit. Then they keep it with a one-click export.

**Suits.** Launches, seasonal campaigns, gift tools, type and craft brands. A florist (words grown into bouquets), a bakery (names piped in icing), a stationer (initials as wax seals).

**Build.**
- Each input has a verb in the brand's metaphor: a letter grows, space finishes the word with a flourish, backspace withers, enter clears.
- Show these as a quiet hint row, worded "tap" on touch and "type" on keyboards.
- Seed the randomness so a result can be reproduced and exported identically, as an image, a vector or a short loop.

**Phone.** See "Typing on a phone" below.

**Motion options.**
- *None:* each result appears finished.
- *Subtle:* growth plays once.
- *Animated:* a low-frame-rate tremble (a new tiny offset about every 120ms) makes generated linework look hand-drawn. Turn it off under reduced motion.

**When not.** When the visitor came for information; this delays the message.

## Moves and moments

On a website, the app showcase gets a scroll-linked moment like any other section. In a post there is no page scroll; the moment is the slide or state change, driven by the visitor's swipe.

### Wait for the picture

- **Move:** gate every entrance on the media and fonts being ready, with a safety timeout.
- **Why it works:** no animation plays over a blank or flashing frame.
- **How to build it:** start when the first video frame and the fonts are ready, with a safety timeout of a few seconds. Order the beats from the back forward: background, brand, headline, supporting text and lines, then list rows in a stagger. One strong ease-out throughout; keep the whole sequence under about two seconds.
- **Phone:** shorter distances; same order.
- **Motion level:** subtle or animated; under reduced motion, no keyframes.
- **When not to use it:** screens without media.

### Merge a cut-out into the interface

- **Move:** dissolve the lower part of a person or product cut-out into the UI with a progressive blur, so it sits *inside* the screen rather than pasted on top.
- **Why it works:** the subject is grounded, and the name or figure below gets a calm surface.
- **How to build it:** an overlay on the lower part of the subject with a light backdrop blur, masked by a vertical gradient so the blur grows gradually toward the bottom. Give the photo some extra size so an entrance move never shows its edge.
- **Phone:** the same; a lighter blur on low-end devices.
- **Motion level:** any.
- **When not to use it:** when the full figure matters (a garment, a product shot).

### Huge figures, only when they're real

- **Move:** set key figures very large with very tight tracking and leading, the key one in the accent, the rest fading out downward, so stacked figures overlap without clutter.
- **Why it works:** scale is importance; one accent picks the headline figure.
- **How to build it:** size the figures from the screen width so two or three digits fill it; gradient text from full to transparent downward; tracking well below zero and leading under 0.85, checked so digits touch but never collide. Count up from zero over 1.5–2.5s on an ease-out, staggered slightly per figure. Only from the client's real data, and readable at rest and under reduced motion.
- **Phone:** the same; it is a phone layout.
- **Motion level:** subtle or animated.
- **When not to use it:** when numbers must be compared precisely (fading digits hurt), and any invented figure.

### Swipe that feels physical

- **Move:** a swipe that locks to an axis, resists at the ends, and decides by distance *or* speed.
- **Why it works:** it feels like the phone's own gestures, so nobody has to learn it.
- **How to build it:**
  - Lock to horizontal or vertical after a few pixels (5–8px).
  - Beyond the first or last slide, move at about a quarter of the finger's distance.
  - Advance if the distance passes 15–20% of the width or the release speed passes about 0.4px/ms; otherwise spring back.
  - The track transition is about 0.6s on a soft out curve.
  - Offer every input: swipe, dots, arrow keys, and arrows on hover devices.
- **Phone:** this is the phone version; `touch-action: pan-y` on the track so the feed still scrolls.
- **Motion level:** any; under reduced motion, slides change without the slide.
- **When not to use it:** never; it is the floor for any swipeable post.

### Pieces you can pick up

- **Move:** images in a collage can be dragged like a moodboard. While moving they lift (a deeper shadow, a few percent of scale) and tilt toward the direction of travel; on drop they settle level.
- **Why it works:** direct manipulation invites play and rewards curiosity.
- **How to build it:** pointer capture on the piece; position in percentages of the slide; rotation taken from the horizontal speed and clamped to a few degrees; raise its stacking order. Exclude draggable pieces from starting a swipe.
- **Phone:** works with touch through pointer events; long-press is not needed.
- **Motion level:** subtle or animated.
- **When not to use it:** serious or data-heavy content.

### The person on screen operates the interface

- **Move:** tie interface changes to exact moments in live footage: a panel dips on the frame a hand grabs it, a reel starts on the frame the hand pulls down.
- **Why it works:** cause and effect across media; the human appears to operate the UI.
- **How to build it:** pre-decode the clip into a frame cache and draw the current frame to a canvas, so you control the playhead exactly. Never play footage backwards; to restart, cut back to the first frame while something covers the cut (a title card, a wipe). Keep the UI's response short and springy.
- **Phone:** the native format; cap the cache size on low-memory devices.
- **Motion level:** animated.
- **When not to use it:** without purpose-shot footage.

### One photo, every colour

- **Move:** shoot each product once on white and colour it in code, keeping its real folds and highlights.
- **Why it works:** any number of colourways from one photograph, with true shading.
- **How to build it:** a colour layer masked by the product's own cut-out, with the white photo on top in multiply. Deepen the photo first with a gamma curve, because near-white folds vanish under multiply and a contrast filter washes them out further. Colour changes over about half a second, with a small pendulum swing on each change if the product hangs.
- **Phone:** unchanged; it is cheap.
- **Motion level:** any.
- **When not to use it:** products whose colours have texture or print (gingham, wood grain).

### Alive when nobody touches it

- **Move:** a feed item that autoplays only after a few seconds of inactivity, then repeats every couple of seconds, and stops the moment anyone moves.
- **Why it works:** a feed item must move to be noticed, but must never fight the person handling it.
- **How to build it:** a slow check loop (about four times a second). After 3–4s idle, auto-advance; after each automatic step, shorten the next wait. Any pointer movement or key resets the idle clock. Ignore new commands for a fraction of a second after one starts, so animations don't pile up. A visible pause control if the loop can run past 5 seconds (`MOTION.md` principle 11).
- **Phone:** any touch resets it.
- **Motion level:** subtle or animated; under reduced motion, no autoplay.
- **When not to use it:** posts that are read, not watched.

### Typing on a phone

- **Move:** for any custom typing toy, mirror a real hidden text field and diff its value on each input, instead of listening for key events.
- **Why it works:** phone keyboards (autocorrect, predictive text, swipe typing, input methods for other scripts) often don't send key events. Diffing the field catches everything.
- **How to build it:**
  - The field is tiny and visually hidden but has a 16px font (no zoom) and autocorrect, capitalisation and spellcheck off.
  - A zero-width sentinel character keeps backspace working on an "empty" field.
  - Keep composing text while an input method is active.
  - Size the scene from the visual viewport so it sits above the keyboard, and resize the content when the keyboard opens.
  - A visitor can dismiss the keyboard and leave the field focused, and then tapping it does nothing. Detect the dismissal (the visual viewport grows back) and drop focus yourself, so the following tap focuses the field afresh and the keyboard returns.
  - Echo the typed text to a polite live region for screen readers.
- **Phone:** this is the phone version.
- **Motion level:** any.
- **When not to use it:** ordinary forms. Use real inputs.

### A closing mark that draws itself

- **Move:** the last slide asks the reader a question, and a hand-drawn mark (a circle, an underline, an arrow) draws itself around the call to act.
- **Why it works:** a question turns a content post into a conversation; a drawn mark reads as a human annotation.
- **How to build it:** an SVG path normalised to length 1, its dash offset animated to 0 on an ease-out, starting just after the slide settles; under a second and a half in all.
- **Phone:** the same.
- **Motion level:** subtle or animated; under reduced motion, already drawn.
- **When not to use it:** formal clients; use a plain underline.

## Content rules

- **Real screens, real data.** App screens show what the app really does. Sample data is labelled as sample, and never presented as customer figures.
- **Licensed people and marks.** No real athletes, celebrities, teams or third-party brands without permission.
- **Words per slide or screen:** a heading of up to about eight words, a body of up to about 30. A post of five to eight slides.
- **One action per screen.** A sign-in screen has one primary button; a post ends with one ask.
- **Contrast** of translucent labels over photos is measured, not assumed.
- **Leave out:** fake notifications, fake review stars, invented usage counts, arrows that only appear on hover.

## How it turns into slop

The stock version: three phones floating at angles on a gradient, each showing a blurry screenshot of a web page; a post of white text on stock photos with "Swipe →"; a story that autoplays with no way to stop it.

Checks:
- **Would the client recognise every screen** as their app?
- **Can the post be used one-handed** at 360 wide, and does the feed still scroll past it?
- **Touch once:** does all automatic motion stop?
- **Reduced motion:** does each slide or screen show its finished state?
- **Every number** traces to `facts.json` or is labelled as a sample.
