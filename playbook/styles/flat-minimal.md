# Flat minimal

A light page where the thing being sold does the talking. The ground is white or a pale tint, colour arrives in flat fields rather than effects, and there is almost no depth: a hairline, a soft shadow under the one object that matters. Hierarchy comes from size, weight and shades of one ink, not from decoration. What makes it work is the object at its centre: the product's own input field, a studio photograph of the item, a framed image of the thing with points you can open. Take the object away and the style is an empty white page, which is why it so often turns into the stock software page. Done well, it reads as confidence: nothing here needs dressing up.

Related files: Study: `studies/s19-wander-a-large-body.md` (rings around a real count: ring step, speed and sizes).

## Suits, and why

- **Software and tools with a clear interaction** (a booking tool, a writing assistant, an analytics product). The interface itself is the hero, and a quiet page lets it be read.
- **Clinics, health and care services** (a dental practice, a physiotherapist, an audiologist). Pale grounds and small, calm type read as clean, careful and accountable (`COLOR.md` step 4).
- **Consumer security, banking and insurance.** Light grounds plus one saturated accent say "safe and simple" without the dark "hacker" look.
- **Shops with a few products shot well** (outerwear, eyewear, furniture pieces). A studio stage with consistent framing makes the product the only variable.
- **Booking and travel** where the photograph is the place and the page is the counter.
- **Firms whose work is precise** (an engineering consultancy, an architect's practice). Lines, measured space and a single accent read as method.

## Avoid when

- The client has nothing strong to put at the centre: no product to show, no photography, weak copy. Flat minimal exposes thin content.
- The brand lives in texture and warmth (a bakery, a heritage tailor, a craft brewer). Flat white strips out the material that sells them.
- The brief asks for spectacle; flat minimal can carry an animated website, but the motion must come from the object, not from added effects.
- The category always ships the white page already (most software, most clinics). Then the direction must differ in its object and its motion, or pick another style (`DIRECTIONS.md` §1).

## Ranges

| Element | Range |
|---|---|
| **Colour** | Ground white or a pale tint of the brand hue (OKLCH L 0.95–0.99, C ≤ 0.02). Ink a very dark tinted shade, often a navy or a warm near-black, never pure black (L 0.18–0.25, C 0.02–0.05). One accent from the brand, on the action and almost nothing else. A full-bleed band of the brand colour once on the page is allowed and strong. Secondary text as a grey of the same hue at 4.5:1 or better. |
| **Type** | One family is enough; two weights at most. Hierarchy by size and grey value. Headlines can run large and tight (tracking −0.03 to −0.04em) or, for sensitive subjects, deliberately small. Two-tone headlines: first line grey, second in ink. Any well-made grotesque or humanist sans fits (Hanken Grotesk, Public Sans, Red Hat Display); a light serif at low weight works for softer brands. |
| **Layout** | Generous space; one composition per screen. Either a centred headline over one object, or small copy parked in a corner beside a large image. The header and the content below use one container width and one set of side paddings, which puts the logo's left edge on the headline's. |
| **Imagery** | The product's real interface at true size; studio photographs with identical framing; cut-outs on a pale stage with a floor shadow; one framed image explored through points. No stock lifestyle shots. |
| **Depth** | Nearly flat. A 1px hairline; one two-layer shadow (wide soft plus tight contact) under the main object; a shadow tinted with the accent under the primary button only. No glass except as a single, justified effect. |
| **Motion level** | Fits all three. *None:* the object carries it. *Subtle:* the object settles in (scale 0.985 → 1), text rises from masks. *Animated:* the object performs the product (input fills, product swaps on the subject, points open), and every section gets a scroll-linked moment that stays as clean as the page. |

## Keeping the client's brand in this style

- **The brand accent becomes the action colour.** Use it on the primary button, the focus ring and the one detail that ties action to brand (part of the mark, the send button inside the product). If the brand colour fails as text on white, keep it for fills and add a darker shade of the same hue for text (`COLOR.md` step 6).
- **A loud brand colour gets one band.** A saturated brand that would overwhelm a white page goes into one full-bleed section, with the product card sitting on it and white or dark text at 4.5:1. Everything else stays pale.
- **Brand neutrals become the ground and ink.** If the brand has an off-white, that is the ground; if it has a deep navy or brown, that is the ink.
- **The brand face carries everything.** Flat minimal needs only one family; the brand's face at two weights is enough. If it has a variable axis, fractional weights (420, 460) give hierarchy without adding a second face.
- **A brand with several colours** spreads them across real objects (product variants, category bands), never as decoration.

## Signature moves

### The product's input is the hero

- **Move:** the main object of the first screen is the product's real point of entry (a search box, a booking field, a quote form, a request box) at full size, with a specific example already in it.
- **Why it works:** the visitor sees the whole interaction model at once: write this, press that. The example does the explaining, and small details around it (what's included, any limit) pre-answer the next question.
- **How to build it:** a large white field, roughly half the content width and tall enough for two or three lines of the example, with a 12–18px radius and the style's one soft shadow, centred under the headline; the action button sits inside it in the accent. Let it settle in from a scale just under 1 (0.98–0.99), never a pop. The example must be one the product genuinely handles.
- **Phone:** full width under a shorter headline; the example shortened to one line; the field at 16px text so iOS doesn't zoom.
- **Motion level:** none (still), subtle (settles in), animated (the example types itself once at 12–20 characters a second, then the cursor rests).
- **When not to use it:** if the field won't work. A field that looks real must either work or send the click straight to sign-up or booking; one that swallows typing is a faked interaction.

### Two tones, one ink

- **Move:** headlines in two values of the same ink: the first line grey, the second full ink (or the reverse), so emphasis lands without a colour or an italic.
- **Why it works:** the eye reads the brighter half as the point and the dimmer half as its set-up. Flat minimal has no decoration to spend, so value does the work.
- **How to build it:** grey at the ink's hue, around 55–65% of its contrast, still 3:1 or better at display size. Each half a sentence on its own.
- **Phone:** same; let the lines wrap naturally.
- **Motion level:** any; on animated, the grey half can darken to ink as the section's argument completes.
- **When not to use it:** if the heading has no real set-up and payoff.

### Small copy, big picture

- **Move:** for a human or sensitive subject, all copy sits small in one corner (often bottom-left, about 320px wide), and the image has the screen.
- **Why it works:** restraint reads as dignity and confidence. The visitor sees the subject first, then finds a short human line.
- **How to build it:** a copy block a third of the screen wide or less, with a headline small enough to read as a caption (1.25–2rem, medium weight) and a margin from the corner that grows with the screen, so the copy stays tucked in on wide displays. One proof link above the headline in the accent, only if it is a real, checkable mention. An outline button that fills on hover (fill, text and border changing together, about 200ms).
- **Phone:** the image crops tighter, copy below it or on a calm part of it, never over the subject.
- **Motion level:** none or subtle. On animated, the image moves slowly with scroll (a small push-in) rather than the copy.
- **When not to use it:** unknown brands whose image can't explain the product alone.

### Hold everything still but the product

- **Move:** one subject in identical framing (a model, a room, a desk), and only the thing being sold changes. On a swap, the next item travels from its place in a side rail onto the subject and becomes the worn or placed version.
- **Why it works:** a fixed subject makes the product the only variable, so the difference reads instantly; the flight says "this goes here".
- **How to build it:** stacked full-frame images with identical framing: the bare subject, plus one image per item placed on it. The travelling item gets its own layer so nothing else can interrupt its path; it glides for around a second on a curve that starts fast and lands softly, ending a little smaller than the placed version so it never covers a face. Fade the new image in over the old one while the old stays fully visible underneath, so the bare subject never flashes through. Name and price roll out and in inside masks, landing with the item. If it plays by itself, hold a couple of seconds between items, hold much longer after any input, and stop entirely while the pointer is over anything buyable.
- **Phone:** the stage sits between the action and a bottom cart bar; swipes step items; a gradient mask fades the photo's edges out to the page colour, so no rectangle shows.
- **Motion level:** animated; subtle uses instant swaps with a crossfade of the plates only.
- **When not to use it:** products that need real fit information on different bodies, or photography whose framing isn't identical from shot to shot.

### Points on one framed image

- **Move:** one framed image of the product or place, with a few points; hovering or focusing a point previews what's under it, clicking opens a detail view with numbered parts and a list.
- **Why it works:** progressive disclosure: glance, then commit. The image stays the anchor, so the page never becomes a maze.
- **How to build it:** a thin white frame around a fixed-ratio image; points positioned in percentages of the image, never of the screen; targets at least 44–48px. The view is a small state machine (overview, entering, detail, returning); input is ignored while transitioning; Escape and a back control return; status changes announced to screen readers. Track "where the visitor is pointing" separately from "what is on screen", and only move through authored states, so fast pointer movement never glitches. Variant options dock outside the frame, never over the product.
- **Phone:** points become tap targets with a visible list below the image; first tap previews, second opens (`TOUCH.md` §2).
- **Motion level:** subtle or animated. None: the list of parts beside the image.
- **When not to use it:** nothing physical or visual to open up; content that needs search or comparison.

### One coloured light

- **Move:** on an otherwise monochrome page, the only colour is a small soft light directly under the primary button.
- **Why it works:** the eye goes to the one warm spot; the button reads as lit.
- **How to build it:** a short blurred strip of the colour, a little narrower than the button and about half its height, sitting just under a dark pill so only its soft edge shows. On hover the light brightens and spreads slightly while the pill rises 1px (about 300ms). Take its colour from the brand.
- **Phone:** keep it static; the pressed state darkens the pill.
- **Motion level:** any.
- **When not to use it:** if the brand has a strong accent; use that instead. Coloured glows are a generated tell when they are everywhere; this is one, under one thing.

### A full-bleed band with the product on it

- **Move:** white top, then one full-bleed band of the brand colour, with a product card sitting on it, half above the band's edge.
- **Why it works:** the band is the page's single colour event; the card straddling the edge ties the brand to the product.
- **How to build it:** band height around 60–70% of the viewport; card overlapping the band's top by about a third of its height; shadow on the card only.
- **Phone:** the card under the copy, overlapping the band less (about a fifth).
- **Motion level:** none or subtle as a still band; animated: the band floods up from the bottom of the section as it scrolls in, and the card rises into place with it (`COLOR.md` step 7).
- **When not to use it:** brands whose colour fails contrast with both white and dark text across a large area; use a tint of it, or skip the band.

### Pictures inside the headline

- **Move:** for an abstract promise, small line icons sit inline between the headline's key words (a lock beside "private", a clock beside "same day"), drawn in the ink colour.
- **Why it works:** a skimmer gets the promise from the pictures alone, and the icons give a plain headline rhythm without colour or effects.
- **How to build it:** icons at about the x-height of the headline, same ink, nudged to sit on the optical middle of the line, with small side margins; hidden from screen readers. Keep the line with the first icon from wrapping, and make sure the smallest headline size still fits.
- **Phone:** check the no-wrap line at 360px; drop to one icon if it overflows.
- **Motion level:** any; on subtle or animated, the icons draw their strokes once after the words land.
- **When not to use it:** more than three icons (it turns into emoji-speak); concrete offers that a photograph explains better.

### Variations orbiting a calm centre

- **Move:** when the product makes many versions of one thing (designs, portraits, menus, floor plans), the results circle slowly around the headline on a ring, each picture turning back against the ring so it stays upright.
- **Why it works:** a ring says "many variations of one thing" and frames the headline; upright pictures stay readable while the whole keeps moving.
- **How to build it:** one radius value, based on the smaller of width and height, sets the ring, the card size and the headline size together, so they scale as one. Each card sits on a holder rotated to its angle; the ring and each picture turn in opposite directions at the same slow, linear rate (a full turn takes half a minute or more).
- **Starting values (s19):** for several rings around a real figure, three or four rings, one or two pieces on the innermost and up to five further out; a hairline shows each path and thins out over part of its circle so the figure is not fenced in. Ring step is the largest piece plus at least a fifth. Pieces stay upright in two or three sizes, the largest about a third larger than the smallest (less reads as a slip, more as rank), at uneven start angles. Every ring keeps one on-screen speed, neighbours opposed. A piece arrives by fading and growing a little, from the inside ring out after the figure, never spinning or blurring in.
- **Phone:** a smaller ring partly off-screen behind the headline, or a simple row of results under it.
- **Motion level:** subtle or animated; under reduced motion the cards stay placed and still.
- **When not to use it:** items people need to read or compare; moving things can't be studied.

### One person at a time

- **Move:** when the people are the offer (a small practice, a studio, a band of consultants), the first screen is one full-size portrait, and a row of small round thumbnails swaps who fills it, with name, role and a line of bio. The headline about the firm never changes.
- **Why it works:** meeting people one at a time at full size is more personal than a team grid, and the fixed headline ties every face to the same promise.
- **How to build it:** portraits stacked, the active one visible, crossfading over about 0.7s; the name and bio refresh with a short fade and a few pixels of settle. Portraits must share backdrop, light and framing, or the crossfade looks messy.
- **Phone:** thumbnails become a horizontal strip at 40px or more; only name and contact under the portrait.
- **Motion level:** subtle; on animated, the next portrait can slide in with scroll.
- **When not to use it:** firms where staff change often, or where clients buy the firm rather than the person.

### Stages as a staircase

- **Move:** a process drawn as rising steps with thin hanging lines (see `sections/08-how-it-works.md`).
- **Why it works in this style:** it is a diagram made of hairlines and space, the native material of flat minimal.
- **Phone, motion level, when not:** as in that file (a zigzag list on phones; any motion level; not for stages that don't build on each other).

## How it turns into slop

The stock version: a white page, a "New" pill badge, a centred bold headline in a default sans with one gradient word, a grey subline, a black pill button with an arrow, a row of overlapping avatars with a round "join thousands" count, a logo strip of companies, then three cards with icons, all fading up in sequence. It is the most common page on the web and belongs to no one.

Checks:
- **What is the object?** If the hero has no real product, place or work at its centre, the page is empty. Fix that before anything else.
- **Badge, avatars, logo strip.** Each is a proof device; each needs a real fact behind it (`STRUCTURE.md` §3). A row of initials on gradients beside an invented count is fake proof.
- **The default face on the default ground.** Inter on white, or the system stack with nothing else decided, is a non-choice unless it is the brand.
- **Gradient text in the headline** to add "life". Use value (grey and ink) instead.
- **Every section the same:** heading, subline, three cards. Flat minimal needs varied layout families to stay alive.
- **A dead input field** in the hero.
- **The cascade:** every block fading up 30px, 0.1s apart, nav to logos. Choreograph by importance instead (`MOTION.md` choreography).
- **Shadows on everything.** One elevated object per screen.

## Phone

- **One object, full width.** The input, the product or the framed image takes the width; copy goes above or below it, never squeezed beside.
- **Nav:** logo, the one action, and a menu button. Never let links simply vanish with no menu.
- **A real sheet menu** from the side (most of the width, capped near 360px, full dynamic height), entering on a fast-out-slow-in curve and leaving a little faster than it came, over a lightly tinted backdrop that closes it on tap.
- **Images recrop, not shrink.** Oversize background footage (115–130% height, anchored to the top) so the crop takes the bottom and sides, never the subject; on phones, set a separate focal point.
- **Text colour can flip by layout:** if copy reflows from a dark part of the image to a light part on phones, switch it from white to ink for that layout.
- **Hover becomes tap:** points open on tap with a visible "tap to preview" hint; hover lifts become a pressed state.
- **Reduced motion:** the object arrives in its final state; typing examples show complete; swaps become crossfades or cuts.
- **Check 360, 390 and 430 wide and landscape.** Short landscape phones get their own tighter type sizes rather than a shrunken desktop.
