# Cyberpunk and terminal

The interface as an instrument. The page reads like a terminal, a spec sheet, a heads-up display or a lab notebook: monospace used for real data, images rendered from text characters, cut corners and crosshairs that mark measured things, and one signal colour. Its idea is **information as ornament**. The decoration is made of facts (specs, coordinates, counts, logs), so the page feels precise and a little secretive, as if the visitor has access to the readout.

## Suits, and why

- **Security, identity and access products:** a gated, terminal-like entry says "controlled" before any claim does.
- **Developer tools, data and infrastructure:** the audience reads logs and specs daily, so the vernacular is theirs.
- **Hardware, wearables and instruments:** a spec sheet is how these products are judged, and the style makes the spec the hero.
- **Studios and labs whose craft is code or real-time graphics:** a live, touchable rendering on the first screen proves the skill.
- **Outside tech:** a locksmith (the security story), a watch or camera repairer (the spec sheet), a print or sign shop (character-built images), a synth or audio-gear shop (the instrument panel).

## Avoid when

- **Warmth comes first:** therapy, childcare, hospitality, care homes, most food. Mono and HUD corners read cold.
- **The audience is wide and non-technical,** or reads a lot of prose. Monospace running text is tiring.
- **It's the category's rut.** A dark, monospace page with a terminal and a grid of project cards is the developer portfolio every model produces (`DIRECTIONS.md` §1). For a developer, choose this style only when it carries something specific: their real logs, real specs, real measurements. Otherwise pick another world.
- **The client has no real data to show.** The style is made of facts. With nothing true to display, it fills with invented specs and version labels.

## Ranges

- **Colour:**
  - *Warm monochrome:* near-black with a warm off-white and one ember or amber accent.
  - *Cold dark:* black, grey and one signal colour (the brand's) used only for markers and live states.
  - *Light tech-industrial:* pale grey or white, black type and one cyan or brand signal colour.
  - Cyan glows on dark and violet gradients are spent defaults; avoid them unless they are the client's.
- **Type:**
  - Monospace for data, labels that are really fields, and code: JetBrains Mono, Martian Mono, or the brand's own mono.
  - For display, a thin geometric sans, narrow stencil-like caps, or a techno display face, so the display and the mono read as two distinct voices.
  - The strictest version uses one size for the whole interface and makes hierarchy from colour alone.
- **Layout:**
  - a four-corner HUD around an image;
  - the form as the hero;
  - a notebook column beside a live scene;
  - a spec table ruled with hairlines.
- **Imagery:**
  - images rendered from text characters (ASCII and glyph density);
  - film with directional shading;
  - particles and simulations;
  - two aligned states of one image.
- **Depth:** mostly flat. Depth comes from text halos, blending over dark scenes, scanlines on a rendered screen, and particle fog.
- **Motion level:** none to animated. What moves: text decoding, a background simulation, a pointer torch, a readout updating. Still versions rely on the grid, the corners and the type.

## Keeping the client's brand in this style

- **The brand colour becomes the one signal colour.** Use it on markers, the active state, the primary action and live values, and nowhere else. If it fails contrast as text on the ground, use it as fills and bars and add a darker or lighter step of the same hue for text (`COLOR.md` step 6).
- **The brand face stays the display face.** If the brand has no mono, pick one whose proportions match its x-height, and use it only for data.
- **If the brand is warm or colourful,** use the light tech-industrial range. The precision comes from structure (rules, corners, tabular figures), not from darkness.
- **Never render the logo in ASCII** unless the brand already does. Render the scene in characters and keep the mark true.

## Signature moves

### Images made of characters

**Move:** The hero image is drawn as a grid of text characters. Each cell's brightness picks a glyph from a density ramp, and its colour comes from the brand palette. Shapes can be drawn from maths, or sampled from a real photo of the client's subject.

**Why it works:** The grid gives every image the same texture and voice. Choosing glyphs by coverage acts as anti-aliasing, so shapes read clearly at low resolution. For a technical brand it is the medium made visible.

**How to build it:**
- **Cells:** about 8 × 12 px, or viewport width ÷ ~124, clamped to 5–24 px, with height about 1.45 × width.
- **Glyphs:** pre-render every glyph in every ramp colour once into an atlas at the device pixel ratio, then draw each cell from the atlas with alpha. Tens of thousands of cells stay at 60 fps this way.
- **Edges:** sample five points per cell for coverage. Cells under about 0.6 coverage get light punctuation strokes; full cells get dense glyphs.
- **Stability:** pick the glyph by a stable hash of the shape and its local position, so patterns stick to the body instead of flickering.
- **Life:** a ±3–8% brightness flicker re-rolled a few times a second, dimmer odd rows for scanlines, and a faint dust of dim characters.
- **Depth:** give each item a depth from 0 to 1 that scales its size, its speed (× 0.55 + 0.45·depth) and its fade toward the ground. Draw far items first. Three cues that agree read as 3D without perspective maths.
- **Speed:** cache the static grid offscreen and repaint it only on resize.

**Phone:** Larger cells (fewer of them), device pixel ratio capped at 2, population from screen area (clamped to about 1–200 items). Pause when off screen.

**Motion level:** Subtle (a still render) or animated (a living simulation).

**When not to use it:** Subjects where photographic truth matters: food, property, faces of real staff.

### The settled still

**Move:** Under reduced motion, a simulated or living background doesn't vanish. It is pre-run silently for a few seconds off screen and drawn as one composed frame.

**Why it works:** The reduced version looks designed, not empty, and the idea still reads.

**How to build it:**
- Simulate about 4 s without drawing, then draw once.
- Redraw on resize or on a setting change.
- Clicks that would disturb the scene do nothing in this mode.

**Phone:** The same; also a good battery-saving default when the page is hidden.

**Motion level:** The reduced-motion version of every animated move here.

**When not to use it:** Always use it with a simulation.

### Halo in the ground colour

**Move:** Text over a busy moving background gets a text shadow in the exact ground colour, a small one plus a wide one, so it carves its own quiet zone. It needs no scrim.

**Why it works:** Over empty areas the halo is invisible. It shows only when something passes behind the text, which is exactly when it's needed.

**How to build it:** Two shadows in the ground colour: 6 px and 24 px blur, no offset. Panels over the same scene use a solid or frosted ground.

**Phone:** The same. On phones the text usually sits over the busiest part, so check legibility at 360.

**Motion level:** All three.

**When not to use it:** Light, textured grounds, where the halo shows as a smudge.

### The four-corner readout

**Move:** Around a central image, four corners each carry one job:
- the headline, top left;
- a compact product card with its action, bottom left;
- a position or chapter counter, top right;
- a ruled spec table, bottom right.

**Why it works:** The corners frame the image like a heads-up display or a magazine cover. The visitor gets story, product, proof and action without scrolling.

**How to build it:**
- A two-column, three-row grid over the image. The overlay ignores the pointer, and interactive children turn it back on, so pointer effects still reach the image.
- Spec rows: a small label at about 50% opacity on the left, the value right-aligned and unbroken on the right, hairline dividers at about 12%.
- Every value is a real spec from `facts.json`.
- Body text over the image gets a broad soft shadow (about 0 2px 28px at 22% black) instead of a scrim.

**Phone:**
- Collapse to one column: headline, image as an atmosphere layer behind (its focal point shifted to about 40% across), product card, then the spec table pushed to the bottom with an auto margin.
- Switch the hero from a fixed height to a minimum height.
- Pad with `max(padding, env(safe-area-inset-*))`.
- Below about 720 px, let spec values wrap.

**Motion level:** All three.

**When not to use it:** Images whose subject sits in a corner, or products that need more than four or five spec rows.

### The torch

**Move:** Two aligned images of the same scene (normal and augmented, before and after, surface and inside). The pointer is a torch that reveals the second image through a soft-edged circle.

**Why it works:** The visitor discovers the hidden layer themselves, which is a stronger "aha" than a side-by-side. It fits any "see what others can't" promise: an x-ray, a renovation, a retouch, a security scan, a cutaway of a machine.

**How to build it:**
- The reveal layer sits above the base, masked by a radial gradient whose centre follows the smoothed pointer (lerp about 0.1 per frame for a weighted lag).
- Use a multi-stop falloff for a glowing edge: solid to 40%, then 0.75, 0.4, 0.12, transparent.
- Radius by width: about 120 px under 480, 160 under 720, 260 above.
- Hide it at start by placing the circle off screen.
- Use a CSS mask driven by custom properties; regenerating a canvas image every frame is expensive.

**Phone (designed, not dropped):**
- Dragging a finger moves the torch, with `touch-action: none` only on the image area if it is clearly a separate panel.
- Otherwise, on scroll the torch travels a path across the key detail.
- Show a hint ("Drag to look inside").
- **Keyboard:** arrow keys move the torch when the image has focus.

**Motion level:** Animated, or subtle as a static split. Under reduced motion, show a split view with both states side by side.

**When not to use it:**
- When the second state is the main message, since many visitors never move the pointer.
- When the images don't align pixel for pixel.

### The form is the hero

**Move:** When the job is sign-up or access, the first screen is the form:
- a bracketed label;
- the brand name as the largest thing on screen;
- one line of tagline;
- an underline-only field;
- a quiet secondary action and a stronger primary;
- the consent line in a ruled strip at the bottom.

**Why it works:** A gated entry signals control and exclusivity. With the brand name as the headline, no marketing claim competes with the action, and the consent line answers "what am I agreeing to?" without a modal.

**How to build it:**
- Three rows: nav, body, legal. Size the panel from its content, not from the screen: wide enough for the brand name on one line and a comfortable field (a text column of about 30–45 characters), never wider than about a third of a desktop window, and never so narrow that the consent line wraps past three lines. All spacing is in `clamp()` with vw middles.
- The two actions differ only in fill strength and text brightness, not in shape: the primary's fill about twice as strong as the secondary's, and both proved for contrast over the darkest and lightest film frames behind them.
- Focus brightens the underline to near full strength and dims the placeholder, so the field in use is the brightest line in the panel.
- No entrance on the panel: the form is usable instantly.
- Film behind gets a directional scrim: none over the part of the frame that carries the picture, rising under the panel to whatever darkness the smallest text there needs to pass contrast (`sections/03-hero-media-and-legibility.md`).

**Phone:** The panel is full width at the bottom, with the film above under a vertical scrim that is darkest behind the nav and behind the panel and lightest between them, where the picture shows. Inputs are 16 px or more. On a short screen (a phone held sideways, or with the keyboard up) compress the gaps and the brand name before anything is cut.

**Motion level:** None or subtle. The film may play; the form never animates in.

**When not to use it:** Products that must explain themselves before asking for an email, or mass-market sign-ups where a bare form feels cold.

### The decode as voice

**Move:** One text reveal for the whole site: letters flicker through random characters, then resolve (`motion/text-reveals.md`, technique 4). Headlines, nav, buttons and small copy each have their own stagger, and links re-decode on hover.

**Why it works:** When the brand idea is compiling, encrypting or translating, the reveal is the idea, and using it everywhere makes it a voice rather than an effect.

**How to build it:** See text reveals. Reserve the final width, keep the accessible name as the real text, and give short labels a constant total time.

**Phone:** Decode on entrance only (there is no hover). Keep it to labels and headlines.

**Motion level:** Subtle or animated.

**When not to use it:** Long copy. Any client without a code story.

### The notebook

**Move:** The page borrows the form of a working record that the client's practice really keeps: a lab book, a field log, a build log, a catalogue of studies. Entries are listed plainly, the count is the true count, and limits are stated openly.

**Why it works:** A record promises less than a brochure and is believed more. Its conventions (numbered or dated entries, a running count, plain labels, a frank caveat) say the work is ongoing and checked, and a list that keeps growing is evidence of a body of work.

**How to build it:**
- Take the record's real parts and no others: labels as the trade writes them, a count that is the true number of entries, filters only when there are enough entries to need them, and one honest line about what the work needs (which browsers or hardware the heavier pieces want, for example). Dates, versions and statuses appear only where they are facts.
- Keep the type plain: one small size for the record, with hierarchy from colour (one signal colour for heads, a muted one for secondary text), inside the size floors in `TOUCH.md` §5.
- Entries are rows or cards with a short caption. Media loads lazily; videos fetch metadata only until played.
- If the list scrolls inside a page that doesn't, show that it scrolls: no hidden scrollbar without another cue.

**Phone:** The list becomes the page's own scroll. Keep the entries; don't hide the work on phones. Raise the small size a step.

**Motion level:** Subtle.

**When not to use it:** Audiences who need warmth or plain language.

### The backdrop you can disturb

**Move:** The background is a live sample of the client's craft, drawn from small marks: points holding a shape, a field of dots, glyphs, a simulated fluid. The pointer disturbs it, and left alone it returns to its shape.

**Why it works:** A backdrop that answers the hand shows the skill before a word is read, and watching it recover is what invites a second try.

**How to build it:** the craft is in `studies/s25-picture-from-marks.md`. In this style:
- Every mark has a home (a place in the shape, sampled from a real picture or set by a rule) and is drawn back toward it.
- Choose the answer to the pointer by how heavy the scene should feel. Marks near it swell in place (the calmest); or they move aside and spring back; or they are carried by a flow the pointer stirs (the liveliest, and the costliest to run). A faster pointer may push harder.
- Tune the return, not the push. The shape should be whole again a second or two after the pointer moves on: return faster and the field feels stiff, slower and it never comes to rest.
- A second, slower answer adds depth: the whole scene leans a little toward the pointer on a long time constant (the drifting value in `MOTION.md` principle 3).
- Text over it can use additive blending (plus-lighter) so it brightens into a dark scene. Media thumbnails stay opaque so they read as content.
- The field needs no staged entrance if the marks start scattered and gather into the shape in the opening seconds; that gathering is the intro.

**Phone:** A touch drag feeds the same disturbance. Use a small fraction of the desktop count (the limits are in `motion/3d-and-webgl.md`), and pause when off screen. Reduced motion shows the settled still.

**Motion level:** Animated.

**When not to use it:** Non-technical clients. It costs real GPU and battery, so it is right only when the craft is the product.

## How it turns into slop

**The stock version:** green or cyan on black, a fake terminal built from divs typing a made-up command, Matrix-style rain, monospace for every paragraph, tracked uppercase labels over every section, glitch bars on hover, crosshairs and corner brackets drawn on everything, invented specs and version labels ("v2.4.1 · BUILD 0048"), and tiny 10–11 px grey hints that fail contrast.

**Checks:**
- **Is every number, spec and log line true?** If any figure came from nowhere, remove it.
- **Mono test:** is each monospace string data, a field or code? Running text goes in the display or body face (`TYPE.md`).
- **Do corners and crosshairs mark something** (an image's focal point, a measured area)? Remove the ones that don't.
- **Contrast** of the smallest text over the brightest moment of the moving background.
- **Category test:** if this page would fit any developer or security company unchanged, the style is a costume.
- **Reduced motion:** a settled still, no flicker, real words in place of decodes.

## Phone

- The four corners collapse into one column in reading order: headline, product, action, specs.
- Pointer effects get designed touch versions: the torch follows a drag or travels on scroll, a disturbed backdrop answers touch, and hover decodes become entrance decodes.
- On a phone the menu grows outwards from the button that opens it, as a circular reveal, and behaves as a proper dialog: modal, Escape closes it, focus returns, the page behind is inert, and 44 px targets (`STRUCTURE.md` §4).
- Text-rendered images use larger cells and fewer items, with the pixel ratio capped at 2.
- Raise the single small size to 14 px or more. Nothing under 12 px.
- Check 360, 390, 430 and landscape: spec values wrap rather than clip, the form fits above the keyboard (follow the visual viewport), and no input autofocuses on touch.
