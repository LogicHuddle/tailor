# Anti-design and acid

Anti-design breaks a rule on purpose so the visitor feels the brand's attitude before they read a word. A clashing accent, a glitch, a scribble across the screen, a headline that refuses to sit still: each is a chosen break, and each is there because the client's world breaks the same rule. The discipline is that everything the visitor needs (reading order, the one action, keyboard access, contrast, a way to stop motion) is kept stricter than usual. The noise is in the surface; the page underneath is tidy. Without that discipline the style is just a broken website.

## Suits, and why

- **Music, nightlife and festivals.** Their posters, sleeves and flyers already clash on purpose. A polite page would feel like someone else's.
- **Streetwear, skate and sneaker drops.** Limited releases sell on energy and urgency; a loud page makes the drop feel like an event.
- **Studios that make short social video or campaigns.** The page shows they can grab attention in a scroll, which is what they sell.
- **Game studios and youth campaigns.** Their audience reads glitch, scribble and acid colour as native, not as error.
- **A single loud product launch.** One product, a few beats, a short page: the style can carry it for the few seconds it needs.

## Avoid when

- Trust is the purchase: legal, medical, financial, care, anything with forms that handle money or health.
- Errors are part of the product. A glitch reads as "broken" on a bank, a booking tool or a security product.
- The audience includes people who are older, anxious or using assistive technology, and the page is their only way to the service.
- The brand is calm. Anti-design on a calm brand is a costume, and the client will feel it.
- The brief leaves the look open: near-black with one acid accent and glowing edges is one of the generated looks (`DIRECTIONS.md` §1).

## Ranges

| Dial | Range in this style |
|---|---|
| **Colour** | Either one clashing accent on a neutral ground (acid yellow-green, hot orange, electric violet) used in small hits and once as a full surface, or a flat saturated field with two or three clashing inks. Colour comes from the client's world: their sleeve, their merch, their venue lights. |
| **Type** | A loud display face (heavy, condensed, stretched or hand-drawn) against a plain, readable body face. Variable fonts let weight or width react. Type can be repeated, stacked, offset or distorted, but the body copy is set normally. |
| **Layout** | Collisions on purpose: a figure covering the middle of a word, columns that slide in from off screen, a ticker cutting across. Under it, a normal reading order. |
| **Imagery** | Cut-outs, flash photography, phone footage, scribbles drawn as SVG strokes, glitched stills. |
| **Depth** | Layers that overlap hard: word behind figure, ticker over both. Offset stacks instead of shadows. |
| **Motion level** | Usually animated; a still version must exist. What moves: page transitions, the display word, the ticker, hover marks. Text the visitor must read does not glitch. |

## Keeping the client's brand in this style

- **Their accent is the clash.** Don't add a new acid colour; push theirs to full strength and pair it with a neutral it fights with. If their palette is already loud, the style is half done.
- **If their colours are calm,** keep the colours and break a different rule: scale, collision, a hand-drawn mark. Anti-design is about the broken rule, not about neon.
- **Their typeface stays for body and UI.** A loud display treatment (stacking, distortion, offsets) can be applied to their face. Add a second display face only if they have none, and only for one or two words.
- **Check the accent as a surface.** A bright accent fails as text on white but is excellent under dark ink (`COLOR.md` step 6). Use it under text, not as text.

## Signature moves

### The scribble that clears the screen

- **Move:** Between pages, or on first load, one thick brand-coloured stroke scribbles across and covers the screen, then unwinds off it to show the page.
- **Why it works:** It turns a page change into a gesture with a hand behind it, and the brand colour owns the moment of arrival.
- **How to build it:** One SVG path with a very wide stroke (about 30% of the viewport at the start, thinning to about 5%). Animate the drawn segment from "start 0, end 0" to "start 0, end 100%" (cover), then to "start 100%, end 100%" (unwind), about 1.25s in total. Start when fonts are ready, or after 1.5s at most, so a slow font never holds the page hostage. If scripts fail, the page shows without the scribble.
- **Phone:** Same, with a slightly thinner stroke. Keep it under 1.3s; phones feel waits more.
- **Motion level:** Animated. Reduced motion: a 150ms fade.
- **When not to use it:** Sites people move around a lot (the scribble every time becomes a toll). Use it once per session.

### Hand-drawn underline

- **Move:** Hovering a link draws a rough marker underline under it, a different stroke each time; leaving erases it forward, as if wiped off in the direction it was drawn.
- **Why it works:** A small, human mark on a loud page. Varied strokes stop it feeling like a mechanical effect.
- **How to build it:** Five or six SVG stroke variants; start from a random one and cycle. Draw over 0.5s; erase on leave, but only after the draw has finished, so quick passes don't stutter. The primary link keeps its underline drawn at rest.
- **Phone:** No hover. Draw the underline under the current page's link in the menu and under the primary link; pressing any link can draw it briefly before navigating.
- **Motion level:** Subtle.
- **When not to use it:** Dense navigation where many marks at once would be noise.

### The offset stack

- **Move:** One short word repeated three or four times behind itself, each copy pushed a little further down and in a different colour, so coloured stripes show under the front letters like an offset print drop.
- **Why it works:** Repetition reads as depth and print heritage at no rendering cost. The eye sees one heavy word, not four.
- **How to build it:** Copies stacked absolutely; the front copy stays in normal flow so it sizes the box. Offsets of about 12px per layer on desktop, halved on phones. Make one stripe colour the same as the background so it acts as a gap between the others. Leading around 0.85. Hide the extra copies from screen readers.
- **Phone:** Halve the offsets; keep the word on one line by sizing it to the width.
- **Motion level:** None needed. On an animated website the stripes can slide out to their offsets as the section scrolls in.
- **When not to use it:** More than one or two words; sober subjects.

### The glitch, used as punctuation

- **Move:** A headline arrives, or leaves, in a short glitch: hard steps, a clip wiping it in, tiny sideways jumps and two colour ghosts that shrink away.
- **Why it works:** It reads like a broadcast cutting in or out, which gives an entrance or exit an edge. Used on exit, reversed from the entrance, it closes a scene.
- **How to build it:** About 900ms with roughly 14 hard steps (a stepped timing function, not a smooth curve). Five or so clip-path keyframes for the wipe. Sideways shifts no more than 0.05em. Two ghost copies in clashing colours, offset a few pixels and shrinking to nothing. For a scroll-linked exit, derive the jitter from a seeded random value stepped across the progress range, so scrolling back plays the same glitch backwards, and let the clip wipe accelerate (progress squared). Non-numeric figures that can't count up can glitch in instead.
- **Phone:** Same, at the same duration. Avoid colour ghosts on very small type.
- **Motion level:** Animated. Reduced motion: the text is simply there.
- **When not to use it:** Body text, error messages, anything sensitive. Never on more than one or two elements per screen.

### Type that answers the pointer

- **Move:** Letters near the pointer swap their weight toward the opposite end of the axis: a bold word thins where the pointer passes, a thin one thickens.
- **Why it works:** The headline itself becomes the toy. The visitor learns the brand cares about type, and no image has to load for it.
- **How to build it:** A variable font. Split into characters (keeping words unbreakable and an `aria-label` with the full text, `TYPE.md`). For each character, weight follows `1 − distance / radius` with a radius around 400px; tween each change over about 0.4s; update only when the target changes by a whole step. Re-measure character centres on scroll if the heading is pinned.
- **Phone:** Drive the weight from scroll progress through the section instead (the word thickens as it reaches the centre), or leave it still.
- **Motion level:** Subtle to animated. Reduced motion: off.
- **When not to use it:** Without a variable font; on long text.

### One accent, then one flood

- **Move:** The clashing accent appears only in small hits (a full stop, a badge, a button) until the end of the page, where it becomes the whole surface of the final ask.
- **Why it works:** The eye is trained on small hits, so the flood lands as a full stop. It is the one time the accent is allowed to be a ground.
- **How to build it:** Fewer than about five accent hits above the closing section. The closing card or section in the accent, with dark ink on it, checked for contrast as a surface.
- **Phone:** Same; the flood fills the screen width.
- **Motion level:** Any. On an animated website the flood can rise from the bottom as the section scrolls in.
- **When not to use it:** When the accent fails with dark text on it.

### The ticker that follows the scroll

- **Move:** A band of the brand's own words runs as a marquee, reverses when the visitor scrolls up, and speeds up during big transitions.
- **Why it works:** The band obeys the visitor's hand, so it reads as part of the page reacting instead of a loop playing on its own.
- **How to build it:** The track is several copies of one string moving from 0 to −50% (or the width of one copy) linearly. Loop duration scales with the text width. Flip the playback direction on scroll direction and multiply speed briefly during scene changes. The words must say something real about the client.
- **Phone:** Same, slower. Provide a visible pause control if it runs over five seconds (`MOTION.md` principle 11).
- **Motion level:** Animated. Reduced motion: the band stands still and shows the full string, wrapped if needed.
- **When not to use it:** As a "trusted by" logo strip without real logos.

### Small signs of life

- **Move:** Tiny, cheap reactions that say the page is listening: a symbol beside a label swaps to a random glyph as you scroll; photos can be flicked and spin back on a spring.
- **Why it works:** They give a loud page texture without adding another big effect.
- **How to build it:** Throttle glyph swaps to a dozen or so a second, fast enough to flicker and slow enough to see each glyph. Flicked photos take the pointer's velocity and offset from centre as a throw and a spin, both clamped so the hardest flick keeps the photo on the page and under a quarter turn, then spring back.
- **Phone:** Glyph swap works on scroll. Flicks work with touch drag, with `touch-action: pan-y` on the photo so the page still scrolls.
- **Motion level:** Subtle to animated. Reduced motion: off.
- **When not to use it:** If the page already has a signature effect on the same screen.

### Ambient motion stops, the visitor's own motion stays

- **Move:** Sort every effect on the page into two piles before building. Ambient motion runs on its own (the scribble, tickers, drifting stickers, glitch entrances, parallax). Visitor-driven motion only happens because they did something (a stack of cases they scroll through, a rail they drag, a scene that steps with their scroll). Under reduced motion the first pile stops; the second stays, because it is how they move through the page.
- **Why it works:** A loud style has more ambient motion than any other, so a blanket "turn it all off" would leave a dead page, and leaving it all on fails the visitors who asked for calm. The split keeps the attitude and removes the unasked-for movement.
- **How to build it:** One `calm` flag read by the loop (`MOTION.md` recipe G), re-checked live when the preference changes. Tall scroll chapters built on parallax (photos rising past a pinned title over 3 screens) become a plain auto-height grid of the same images. Every entrance has a fail-safe: if scripts fail or have not finished after about 4s, show everything.
- **Phone:** The same split applies; most ambient effects are already lighter on phones, so check that the still versions read alone at 360px.
- **Motion level:** Animated (it is how an animated loud page stays usable).
- **When not to use it:** Never skip it on this style.

## How it turns into slop

The stock version: near-black page, one acid green, glowing edges, grain over everything, a glitch on every heading, a marker font used as a costume, a marquee of buzzwords, and a custom cursor. Underneath, the page is unreadable and nothing can be paused. It looks the same for a nightclub and a crypto app, which is how you know it is a default.

Checks:

- **Name the broken rule and where it comes from.** "Their sleeves use clashing ink" is a reason; "it should feel edgy" is not.
- **Count the loud effects per screen.** One signature break per screen. If two compete, cut one.
- **Read the body copy.** It must be set normally, with no glitch, grain or distortion over it.
- **Contrast still passes,** including the accent as a surface and text over grain.
- **Every moving band can be paused,** and everything stops under reduced motion with a designed still.
- **The one action is plain.** A loud page with a hidden or playful button fails `STRUCTURE.md` §5.
- **No glitch near errors or forms.**
- **The subject test.** If the page would work for any loud brand, the breaks came from a kit, not from the client's world.

## Phone

- Collisions get recomposed, not shrunk: a figure over a word needs the word sized to the screen width and the figure cropped so the readable letters stay at the edges.
- Pointer-driven effects (weight, underline on hover, cursor labels) each get a scroll-driven or tap version, or a still frame that holds up alone.
- Keep transitions short (under about 1.3s) and once per session.
- Halve offsets and stripe distances rather than redesigning them.
- Check at 360, 390 and 430 wide and in landscape: stacked, offset and stretched words are the first thing to overflow.
