# Frutiger Aero

Optimism made of water and sky. Surfaces look glossy, clean and slightly wet, lit from above; there are bubbles, droplets, clear blue light, green hills under a bright sky, and an orb glowing from inside. It is the future as people pictured it in the mid-2000s: technology that is friendly, clean and close to nature. The idea is **freshness you could touch**: every surface catches light like a new object still in its wrapping, and the world behind it is clear air and clean water.

Today it reads as nostalgic and cheerful. Used well, it is warm and bright where most tech pages are dark and cold; used carelessly, it is a costume.

## Suits, and why

- **Water, swimming and hydration:** pools, swim schools, water utilities, filtration, drinks. The style is made of water.
- **Clean energy and eco services with a cheerful voice:** solar installers, cleaning services, recycling schemes; the clear sky is the promise.
- **Brands for young or nostalgic audiences:** games, music, fashion drops, social campaigns that play on the era.
- **Friendly consumer apps:** travel planners, weather, wellness and habit apps that want to feel light and optimistic.
- **Children's science and learning:** bubbles, globes and glossy buttons invite touching.

## Avoid when

- **The subject is serious, sober or premium-quiet:** law, finance, health care decisions, luxury. Gloss reads as toy-like.
- **The brand is warm, earthy or handmade:** wood, clay, paper. The style is synthetic.
- **The audience would read the nostalgia as dated** rather than fun.
- **It is used only as "light glass SaaS with a blue glow"**, which is the glass default in a lighter colour (see `glassmorphism-liquid-glass.md`).

## Ranges

- **Colour:**
  - *Ground:* white or the palest sky, often with a gradient from clear blue at the top to white below; or a full scene of sky and grass.
  - *Light:* aqua, sky and clear blue, with fresh green as a second family. Highlights pure white.
  - *Accent:* the brand colour rendered glossy (see "Keeping the client's brand").
- **Type:** friendly humanist sans in regular and semibold, generous spacing, sentence case. Faces in this range: Source Sans 3, Open Sans, Nunito Sans, or the brand's own face. Avoid condensed, monospaced and display serifs; they belong to other moods.
- **Layout:** centred and open, light density (2–4), rounded everything, items that float (bubbles, orbs, floating nav pill).
- **Imagery:** sky, clouds, water surfaces, droplets, bubbles, green hills, glossy product shots, globes and orbs. People in daylight, smiling only if the client has such photographs.
- **Depth:** gloss (a highlight on the upper half of every surface), soft reflections, light refraction, soft drop shadows, glowing cores. Glass is lighter and brighter than in the glass style, with a thick white edge.
- **Motion level:** subtle or animated. What moves: bubbles rising slowly, an orb's core turning, droplets sliding, buttons springing on press, a menu of bubbles popping open around a subject. Movement is springy and buoyant, never heavy.

## Keeping the client's brand in this style

- **Gloss works on any colour.** The style is in the light, not in the blue. A brand red becomes a glossy red pill with a white highlight on its top half and a deeper red at its bottom edge.
- **Keep the brand hue for the action and the orb's core,** and let sky and water fill the rest. If the brand is already blue or green, the whole page can carry it.
- **Re-grade stock assets to the brand.** A looping orb or bubble video shot on black can be screen-blended onto a light page (the black drops out) and re-coloured with a hue-rotate and saturation filter chain until it sits in the brand's hue.
- **Brand fonts stay.** If the brand face is cold or condensed, set it in sentence case at a friendly weight, and let gloss and colour carry the mood.

## Signature moves

### The glossy pill

**Move:** Buttons and tags look like glossy, slightly domed pills: lit on their top half, darker at the bottom edge, with a soft shadow beneath.

**Why it works:** Gloss says "new, clean and pressable" before any hover. It is the style's handshake.

**How to build it:** Layer: a light vertical gradient fill (brand colour lighter at top, deeper at bottom); a white inner highlight along the top edge (a few pixels deep, at roughly a quarter to a third white); a darker inner shadow on the bottom edge; a soft drop shadow; a faint outline ring for definition on white. Press: scale down a few percent and the top highlight dims, as if pushed in. Hover (fine pointer): the highlight brightens.

**Phone:** At least 44px tall; the gloss reads at any size.

**Motion level:** All.

**When not to use it:** As every element on the page; keep it for actions and tags.

### The orb lit from within

**Move:** A glowing orb or bubble with a slowly turning core is the hero object, the product's "presence".

**Why it works:** A living, glowing object feels friendly and alive without a mascot.

**How to build it:** A still plate under a short muted loop; screen blend to drop the black onto a light page, or a radial mask (solid through the middle, fading to clear well before the plate's edge) to melt its edge into a dark ground so no square shows. Make the orb's layer larger than its layout box so its glow spills without moving layout. Grade it to the brand with filters. Enter with a circular clip opening while it scales up slightly.

**Phone:** Smaller, centred above the headline; the still on slow connections.

**Motion level:** Subtle. Reduced motion: the still.

**When not to use it:** When the orb says nothing about the product. Orbs are a common AI-product trope; give it a reason (water, a globe, a drop, a lens).

### A bubble menu around the subject

**Move:** Choices pop open as glossy bubbles fanned around a subject (a person, a product, a character), and each choice triggers its own short, distinct result.

**Why it works:** A radial menu of bubbles is familiar from games; it needs no instructions and makes a page playful.

**How to build it:** Bubbles placed by percentage around the subject. Open with a springy scale (under half a second on an overshooting curve) and a short stagger; close faster, with a shorter stagger. Each result returns its duration; lock input until it finishes, then reopen the menu. Keep the borrowed interface generic, not a copy of any real game's look.

**Phone:** The fan tightens around the subject; bubbles at least 44px; tapping the subject toggles the menu.

**Motion level:** Animated.

**When not to use it:** Serious services. Make every bubble a real button reachable by keyboard.

### Bright glass with a thick white edge

**Move:** Glass on bright backgrounds uses an almost-clear fill, a strong blur and a thick white border with a very large radius.

**Why it works:** On light scenes, thin glass vanishes; the thick bright edge is what makes it read as glass, and the big radius makes it friendly.

**How to build it:** White fill in single digits of percent, blur in the high teens to mid twenties of pixels, a white border two to four pixels thick, a radius well over 30px, a barely-there shadow. Over moving footage, fade the footage to the page colour behind the nav and headline (a tall gradient from solid to clear) instead of darkening it.

**Phone:** Full width minus the page margin; radius reduced by about a third.

**Motion level:** All.

**When not to use it:** Over dark scenes; there the glass style's lit rim works better.

### The floating nav pill

**Move:** A fit-content navigation pill floats near the top of a white or sky page, with strong blur, a faint dark outline and a white inner top highlight.

**Why it works:** On light grounds glass needs an outline to exist, and the highlight gives it thickness.

**How to build it:** Sticky a short gap below the top edge, a heavy blur, white fill around a quarter to two-fifths, a hairline outline at low black alpha, an inner top highlight in white, a medium radius. The primary button inside it uses the brand colour, slightly translucent, with the same inner highlight.

**Phone:** Logo, one action and a menu button; the menu opens as a rounded floating panel, mostly opaque white with strong blur and hairline dividers.

**Motion level:** All.

**When not to use it:** Navigation with many links.

### Rising bubbles as idle life

**Move:** A few bubbles or droplets rise slowly through a section, with highlights and a slight wobble.

**Why it works:** It keeps a bright page alive and says "water" or "fresh" without words.

**How to build it:** Fewer than ten, at different sizes and speeds (larger slower), drifting with a small sine sway; each a radial gradient with a white crescent highlight at the top. Behind content, never over text. Pause when off screen.

**Phone:** Half as many.

**Motion level:** Subtle. Reduced motion: still bubbles. Pause control if it runs as a main visual for more than five seconds.

**When not to use it:** When there is no water, air or freshness in the subject; then it is decoration.

## How it turns into slop

The stock version: a stock "abstract blue waves" background, a generic glossy globe, lens flares, a light glass SaaS page with a blue glow and invented ratings. The nostalgia is the whole idea, and nothing is about the client.

Checks:
- **Where is the water, sky or freshness in the client's world?** If you can't say, choose another style.
- **Is the gloss on the brand's colour,** or did the brand turn blue?
- **Count glossy elements.** Gloss on actions and tags only; flat surfaces elsewhere.
- **Contrast:** white text on light aqua often fails; check every pill and label.
- **Is every bubble and orb either a control or a reason?** Decoration that rises forever needs a pause control.

## Phone

- Gloss and highlights survive small sizes; blur does not come cheap, so use smaller radii (8–12px) or more opaque glass.
- Bubble menus tighten around the subject; every bubble is a 44px target with 8px between neighbours.
- Fewer rising elements; orbs as stills on slow connections.
- Check at 360, 390 and 430 wide and in landscape: the sky gradient doesn't band, the floating nav doesn't cover the headline, nothing glossy sits under the home indicator (`env(safe-area-inset-bottom)`).
- Reduced motion: no rising, no springing; pressed states remain as colour and highlight changes.
