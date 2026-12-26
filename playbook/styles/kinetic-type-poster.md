# Kinetic type poster

In this style the words are the picture. A name or a very short phrase is set so large and so exactly that it fills the screen like a poster, and the motion happens to the letters themselves: they open into windows, fill with footage, bend, stack, or turn from dim to bright as the visitor reads. A subject (a person, a product, a figure) often stands in front of the word, so type and image become one composition. It works when the client has a short, ownable name or a phrase worth shouting. It fails when the big type is just a big headline anyone could have written.

> **Exception to `TYPE.md` (approved 2026-12-12).** `TYPE.md` caps display type at about 6rem and tracking at about −0.04em. In this style one **single word or name used as an image**, once per page, may go larger and tighter, as long as the real heading text is in the markup, the action is visible in the first screen, and everything else on the page follows `TYPE.md`.

Related files: Study: `studies/s14-type-in-the-picture.md` (where the subject crosses its name, and how it is locked).

## Suits, and why

- **Brands with short, distinctive names.** A café, a gym, a studio, a band, a product: if the name is three to eight letters, the name can be the hero.
- **Personal portfolios.** The person standing in front of their own name makes name and face one image.
- **Agencies and studios selling confidence.** A three-word stack says what they are before any image loads.
- **Sport, events and launches.** Type is their poster tradition.
- **Food and drink with a strong name or variants.** The name can carry the product's colour and change with it.
- **Travel and rental brands with footage.** A name that opens into a window onto the place.

## Avoid when

- The name is long, or the headline comes from a content system and changes.
- The page will be translated; fitted and hand-tuned type breaks in other languages.
- The service is sober and the buyer is anxious (a hospice, a debt adviser). A shout is the wrong voice; use a quieter style or keep the scale for the footer only.
- The client has many messages to get across in the first screen. A poster trades explanation for memory.

## Ranges

| Dial | Range in this style |
|---|---|
| **Colour** | Usually two: the word's colour and the ground, plus whatever the image brings. The word can carry the brand colour as a full fill. Gradients only on one word and only if they mean something (`COLOR.md`). |
| **Type** | One display face with character (condensed, extended, heavy, or a variable face with a width axis) and a plain body face. Optical tweaks per letter are part of the craft. |
| **Layout** | Poster: the word, one subject, and small corner text. Stacked lines fitted to one width. Everything sized from one type unit. |
| **Imagery** | Cut-out subjects in front of the word; footage seen through the letters or through a window that opens in the word. |
| **Depth** | Sandwiches: ground, word, subject, small copy, nav. Outline letters behind an object and solid letters in front. |
| **Motion level** | Subtle to animated. What moves: letters rising out of masks, lids lifting off letters, a word opening, words filling with tone as they are read, a word bending through a transition. Static versions are strong too, because the composition carries itself. |

## Keeping the client's brand in this style

- **Their typeface is the poster face** if it has a heavy or display weight. Setting it huge and tight is a design job, not a rebrand.
- **If their face is a quiet text face,** keep it for everything and make the poster from their logo artwork instead (outlined as vector), or from their name set in their face at its heaviest weight.
- **Their colour fills the word,** or the ground the word sits on. Footage through letters still needs a brand-coloured frame around it.
- **Never stretch their logo.** Per-letter fitting is for set type, not for a registered mark.

## Signature moves

### The subject in front of its own name

- **Move:** One giant word across the screen, one subject (a person, a product, a figure) standing in front of part of it, and two short statements in the corners.
- **Why it works:** Overlap creates depth and one focal image; the reader fills in the hidden letters, which pulls them into the picture. Corner copy reads like poster small print.
- **How to build it:** Layer order: ground, word, subject, corner copy, nav. Size the word from the smaller of a width unit and a height unit, so it fits wide and short screens: find the width unit by measuring the word (the size at which it spans the frame less its margins), and cap it by height so the word never takes much more than half of a short screen. The subject is bottom-anchored and slightly taller than the screen (about 105–115%), so it bleeds off the bottom; set `pointer-events: none` on it. It should cover the middle of the word, never the first or last letter. Entrance back to front: frame elements fade first, the word rises from below a mask with no fade, the subject rises a few percent in front of it without scaling, then both corner statements arrive together.
- **Starting values (s14):** within the middle of the word, cross repeated or round letters and avoid any whose identity is in its lower half; nudge the word sideways by up to half a letter to land the subject on the right ones. Pull a cut-out's alpha in by about one delivered pixel and soften by the same, scaled with pixel density: less leaves a rim of the old ground against the letters, more eats fingers, stems or straps.
- **Phone:** Choose by aspect ratio (portrait at about 4:5 and taller): the word centres and is sized to the width, the subject shrinks to leave room for the statements (about half the visible height, or a little over the full width if that is smaller). The corner statements move under the subject.
- **Motion level:** Any. Reduced motion: a single short fade of the whole stage.
- **When not to use it:** When the word must be read by people who don't know it yet; without a clean cut-out.

### The name as a window

- **Move:** The name is cut out of a solid band, so footage of the client's work shows only through the letters (and fully below the band). On entrance, a lid over each letter lifts one by one, so the footage pours into the name.
- **Why it works:** The name becomes a window onto the work, and the reveal is the product filling the brand.
- **How to build it:** A vector rectangle with the letters as holes (even-odd fill) stretched to the frame width, its height kept to its ratio. A warm or light wash in screen blend over just the band can brighten the footage inside the letters. Lids scale vertically to 0 from the top edge, about 1s each, 60ms apart, on a sharp in-out curve; the rest of the page follows on an expo-out. A visually hidden text copy of the name gives the heading its accessible name. Place the footage by a focal point (see `cinematic-photo-video-led.md`) so the detail that sells sits inside the letters.
- **Phone:** The band fits the content width exactly; give it its own row above the headline, and a stronger wash so the footage reads through smaller letters.
- **Motion level:** Subtle. Reduced motion: video paused on the poster frame, no lids.
- **When not to use it:** Long names, or faces with thin letters that show too little footage.

### The name that opens

- **Move:** The wordmark parts at a natural break between two letters, and the gap grows into a window onto footage or a photograph of the client's work. The two halves of the name are pushed aside by what is inside it.
- **Why it works:** The logo animation and the hero image become one act, and the visitor sees the brand literally open onto what it does. A gap that grows through simple shapes (a line, then a rounded opening) is easy to follow.
- **How to build it:** One timeline of roughly 1.5–2.5s, started after fonts are ready. Express every size in one type unit (the word's font size, taken as the smaller of a height-based and a width-based value), so the whole composition scales from one number. Grow the window's width through a few key points, holding a thin line briefly at the start, and pick the final shape from the brand (a pill, a circle, a square for a hard-edged brand). Grow the clip from the middle outward so it reads as opening; widen the letter gap a little in step. If a tint marks the opening line, fade the tint, never the footage. The rest of the page arrives in overlapping ranges after the window has opened.
- **Phone:** Stack the word (first part, window, second part) and open the window along the screen's long axis.
- **Motion level:** Subtle to animated. Reduced motion: the final state, video paused on its poster.
- **When not to use it:** Names with no natural split point. The action button must do the real action; a "replay" button is not an action, and any sound control must control real sound.

### The fitted block

- **Move:** Two or three lines of different lengths set so they all fill the same width, as one solid block.
- **Why it works:** A block of equal-width lines reads as a logo or a sign, far stronger than ragged centred lines.
- **How to build it:** Two ways. By measurement: find how wide the line renders as a multiple of its font size, then set the size to the available width divided by that ratio (plus a little headroom). By hand: position each letter at its own x position in em, with tiny per-letter horizontal scaling (about 0.94–1.08), and keep one plain accessible label on the heading while the visual letters are hidden from screen readers. Size lines by **cap height**, not font size, when mixing lines or faces: measure the face's cap ratio at runtime and set size = cap height ÷ ratio. Load the face with blocking display so the fitted block never appears in a fallback face, and override ascent and descent in the font declaration so the vertical position doesn't shift.
- **Phone:** Refit at the phone width. A portrait screen can take a narrower block of more lines; never shrink the desktop block.
- **Motion level:** Any. Never animate transforms on an element that carries an optical scale; put the entrance on an inner element.
- **When not to use it:** Text that changes or is translated.

### The stamped stack

- **Move:** A stacked headline where each line rises a quarter of an em while a clip sweeps up from below it, as if stamped onto the scene, one line after another.
- **Why it works:** It has weight. Each line lands rather than fades.
- **How to build it:** Lines about 0.9s on an expo-out (`.16,1,.3,1`), about 90ms apart. Over-extend the clip mask horizontally and give it padding (top about 0.2em, bottom about 0.06em, with equal negative margins) so letters are never cut at the sides and descenders and accents never clip. Opacity can reach 1 early (by about a third of the way). After the lines, small marks and supporting blocks arrive, then everything is still.
- **Phone:** Same, slightly faster (multiply durations by about 0.85).
- **Motion level:** Subtle.
- **When not to use it:** On every heading. It is for the one stack that matters.

### The statement that fills as it is read

- **Move:** A short manifesto or promise where each word turns from dim to full as the section passes through the screen, in reading order, with a soft edge a few words wide.
- **Why it works:** The fill acts like a reading cursor paced by the visitor's own scroll; it rewards slow reading and makes the statement feel spoken.
- **How to build it:** Each word in its own element (`TYPE.md`, "Type in motion"). Map section progress to a word index; words within about three of the edge take an in-between tone. Start dim words at about 15% opacity, not 0, so the full shape of the text is visible early. Use `MOTION.md` recipe D for the maths.
- **Phone:** Works with native scroll. Use a wider soft edge so a quick thumb flick doesn't leave a half-lit sentence.
- **Motion level:** Animated (it is scroll-linked). Reduced motion: the statement fully filled.
- **When not to use it:** Long copy, anything people need to scan, anything essential.

### The word that bends through a change

- **Move:** When the page switches between two variants (two flavours, two products, day and night), a wavy wipe crosses the screen, bending the giant name into curves as it passes, and the whole hero inverts its colours. Each control changes colour as the wipe's edge passes it.
- **Why it works:** The transition belongs to the product (liquid sloshing, a page turning) and makes each variant feel like a different product.
- **How to build it:** Roughly 1.2–1.5s in overlapping thirds: the old item leaves first (ease-in, since it is going away), the wipe crosses through the middle of the timeline (in-out), and the new item enters over the last third (ease-out). Swap colours and materials at a fixed point while the wipe covers the screen, and also swap if a dropped frame skips past it. Draw the edge from two layered sine waves whose height fades in and out at the ends; bend letters near the edge with a sine scaled to the word's cap height so the bend reads at any size. Clicking the name switches too. If it switches on its own, only near the top of the page, only with the tab visible, and with a pause control.
- **Phone:** Same, triggered by a tap on the name or a visible toggle; no autoplay.
- **Motion level:** Animated. Reduced motion: instant swap.
- **When not to use it:** More than two variants.

### Content that passes behind the pinned product

- **Move:** A product with a transparent or glossy body (a bottle, a glass, a lens, a phone screen) stays pinned in the middle while the page's headings and images scroll up behind it. The product bends and tints what passes through it. Buttons and the one emphasis word always stay in front.
- **Why it works:** The refraction proves the product is a real, physical thing, and the poster type gains depth for free: words pass behind the object and come out the other side.
- **How to build it:** The product is a sticky layer (a cut-out with real transparency, or a rendered object) above the scrolling content and below the controls. For true refraction, render the content behind it into a texture and distort it inside the product's shape; a cheaper version is a blurred, tinted copy of the content clipped to the product's silhouette. A soft shadow plane under the product shrinks as it turns toward the viewer. Keep anything clickable in a layer above the product so it never sits behind glass.
- **Phone:** A smaller product pinned for a shorter distance, or a still product above the content with no refraction. Text passing behind it must still be readable either side.
- **Motion level:** Animated. Reduced motion: the product sits still at the top of the section; content scrolls normally beside it, not behind it.
- **When not to use it:** Opaque products; reading sections, where words disappearing behind an object hurts comprehension.

### Outline behind, solid in front

- **Move:** Around an object or figure, the part of the headline behind it is set as an outline and the part in front is set solid; or every display letter gets a thin stroke in the page colour painted under its fill.
- **Why it works:** Stroke versus fill tells the eye which plane each word is on, so the headline itself shows depth. A page-colour stroke under the fill keeps letters legible where they cross a busy image.
- **How to build it:** Two layers of type with the object between; buttons and solid words always in the front layer, never behind. For the under-stroke, `paint-order: stroke fill` with a stroke in the ground colour.
- **Starting values (s14):** a front word at 0.9–0.95 opacity, so a trace of the object shows through and it reads as standing just in front; it covers the base and no more than the lower quarter of the object.
- **Phone:** Keep solid text for anything that must be read; outlines only on the poster word.
- **Motion level:** Any.
- **When not to use it:** As decoration on headings with no object to sit around.

### Words that do the stacking

- **Move:** Three short imperative words stacked as the headline; or the content nouns in capitals with the small joining words ("and", "for") in lowercase italic.
- **Why it works:** A three-beat rhythm is memorable. Capitals carry the meaning; small italic joiners slow the eye and add rhythm without more words.
- **How to build it:** Fluid size within the limits for sentence headlines, leading about 0.92. Only one emphasis device on the page (`TYPE.md`).
- **Phone:** Same stack, sized to the width.
- **Motion level:** Any.
- **When not to use it:** Calm or caring services, where imperative verbs feel aggressive; services with long names.

### A second image under the pointer

- **Move:** Moving the pointer over the poster leaves a soft, wobbling trail that erases the front image and shows a second version of the same subject beneath (sketch and finished, before and after, day and night). The trail fades shortly after.
- **Why it works:** An organic shape feels painterly, unlike a hard circular spotlight, and revealing another version of the subject suggests transformation.
- **How to build it:** Two stacked images masked by an offscreen canvas: the trail is drawn as holes in the front mask and as fills in the back mask. Sample the pointer every few pixels, keep about 60 points, let each fade (alpha ×0.92 a frame) and shrink slightly. Each blob edge is a circle of about 24 points pushed by summed sine noise. Contain repaints to the stage.
- **Phone:** Drag on the stage paints the trail (with `touch-action: pan-y` so the page still scrolls), or a button flips between the two images. The default image must stand alone.
- **Motion level:** Animated. Reduced motion: a toggle between the two images.
- **When not to use it:** On weak devices without a fallback; when the second image says nothing new.

## How it turns into slop

The stock version: a giant white sans headline over dark video, one word in a gradient, a slogan any company could use ("Build. Scale. Grow."), the name running as a marquee in every section, outline words as decoration, and every heading split into letters that fade up. The first screen is all type and no action.

Checks:

- **Is the word ownable?** The giant word should be the client's name or a phrase only they would say. A generic verb stack is the kit.
- **One poster word per page.** Other headings follow `TYPE.md` limits.
- **Real text is in the markup,** with a proper heading and labels on split, cut-out or canvas-drawn words. Screen readers must not spell it out.
- **The action is visible in the first screen,** on desktop and phone. A loud poster earns a quiet line of reassurance right beside the button (what happens next, how long it takes, no commitment), drawn only from real facts.
- **Nothing important is hidden behind the subject,** and dimmed words aren't essential.
- **Starting values (s14):** a scenery word needs no text contrast, only to be visible, if the name also appears as readable text in the same screen; a word that is the page's only statement of the name is text, and its visible parts hold 3:1 against the lightest and darkest thing behind them (`COLOR.md`).
- **Letter splitting is used once,** for the moment that matters.
- **The subject test.** Swap the name for a law firm's. If the composition still works unchanged, it came from the style, not the client.

## Phone

- Recompose by aspect ratio: the poster word centres and fits the width; stacked lines are refitted, not shrunk; windows and splits turn to the vertical axis.
- Keep one type unit driving every dimension, with pixel floors for small text (12px or more) and tap targets (44px).
- Pointer effects become drag, tap or scroll versions, and the still frame must stand alone.
- Check at 360, 390 and 430 wide and in landscape: a poster word sized by width overflows in landscape unless it is also capped by height.
