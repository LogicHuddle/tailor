# Retro-futurism and Y2K

The future as an earlier era imagined it: chrome, neon tubes, curved CRT glass, space-age posters and the theatre of a launch. The idea isn't nostalgia for its own sake. It is **arrival**: the page treats the product as an event that has just landed, with a countdown feel, a stage and a frame around it. It works when the client's world already has a sense of occasion (a drop, an opening night, a first flight) and it wants that excitement more than calm.

## Suits, and why

- **Limited launches and drops** (a sneaker release, a small-batch record, a new bike frame): the style is built for "this is happening now", with a stage, scenes and one hero object.
- **Events and nightlife** (a club night, a film festival, a planetarium show): neon and screen light are the real materials of the venue.
- **Game, music and toy makers:** chrome, CRT and arcade cues come from the audience's own childhood screens.
- **Creative technology studios** (motion, 3D, sound): the style shows off rendering and compositing skill.
- **Sports tech and performance gear:** optimism about the body and the machine is exactly that era's promise.
- **An arcade bar, a retro electronics repair shop, a sci-fi bookshop:** the style is their stock in trade.

## Avoid when

- **The visitor needs trust before excitement:** clinics, law, insurance, care, banking for older customers. Neon reads as hype.
- **The page is long and informational.** Scenes and glow tire the eye by the third screen.
- **The visitor returns often to do a task:** a staged, theatrical page becomes friction on the tenth visit.
- **The brief leaves the look open.** Near-black with one neon accent and glowing edges is one of the four looks generated pages fall into (`DIRECTIONS.md` §1). Choose this style only when the client's world gives a reason: a neon sign over their door, a CRT in their product, a launch they are really staging.
- **The client's palette is soft or earthy.** Forcing it to glow breaks the brand.

## Ranges

- **Colour:**
  - *Dark stage:* black or deep blue-black, with one or two emissive accents taken from the client (the brand colour at high chroma), plus chrome as a grey-to-white gradient.
  - *Daylight version:* pale sky, white chrome, soft pastel light. Dreamy rather than electric.
  - Glows are always the accent at low alpha (`COLOR.md` step 7); never add a new colour for a glow. Treat the violet-to-blue neon gradient as already spent.
- **Type:** condensed caps or extended wide display for headlines. A thin geometric display for a quieter, more "space agency" voice. Monospace only for real numbers (a countdown, a spec, a time). One script or handwritten accent at most, placed on purpose. Faces in this range include Big Shoulders, Unbounded and Archivo at its wide or narrow widths.
- **Layout:**
  - a fixed stage with a few authored scenes;
  - a poster with copy in the corners;
  - a hero inset as a framed screen;
  - a footer treated as the last scene.
- **Imagery:**
  - rendered objects on black, composited by blending;
  - chrome and glass objects;
  - space, light trails, screens inside screens;
  - footage framed as if on a monitor.
- **Depth:** glow, rim light on glass edges, grain and scanlines over everything, light catching cut corners.
- **Motion level:** usually animated. What moves: the product (turntables, lean toward the pointer), scenes changing as whole frames, marquees that speed up with the action, and the frame staying still while content changes inside it. A subtle version keeps only the framed screen, the cut-corner controls and a texture that holds still.

## Keeping the client's brand in this style

- **The brand colour becomes the light source.** Use it as the tube, the rim and the glow. If it's a mid or dark colour, raise its lightness for the glow only (same hue, `COLOR.md`) and keep the true brand value for fills and the logo.
- **If the brand colour can't glow** (a deep navy, a brown), make chrome and white light the effect and keep the brand colour as the solid ground or the button fill. The era survives in shapes and light, not in a borrowed neon.
- **Keep the brand face.** Add the era through setting: width (if it is variable), caps, tight tracking, and the cut-corner shape of controls. Don't swap a brand sans for a "futuristic" display face.
- **The logo stays flat and true.** Chrome and glow go around it, never on it, unless the brand already uses them.

## Signature moves

### Cut-corner controls

**Move:** Every button, chip and icon control shares one chamfered shape: an octagon with small cut corners. Or a cut on two opposite corners only, with the accent edge drawn on two sides.

**Why it works:** Chamfers read as engineered, tactical and slightly sci-fi with no extra art. One shape repeated across nav, action and icons becomes a brand signature for almost no cost.

**How to build it:**
- An eight-point `clip-path` polygon with 12 px cuts on standard buttons and 8 px on small icon buttons.
- **Outline variant:** the outer shape in the line colour, with a pseudo-element inset 1 px with 11 px cuts in the fill colour, and children raised above it, so the border follows the cut.
- `clip-path` also clips focus rings, so draw the focus state inside the shape (an inner second outline, or a fill change plus an inner ring).

**Phone:** Keep the shape. Make sure the hit area is at least 44 px even if the visible shape is smaller (an invisible pseudo-element extending past it). Cuts at 8 px still read at 360.

**Motion level:** None, subtle or animated. The shape is static; press feedback is the usual `scale(.97)`.

**When not to use it:** Soft, human or care-led subjects, where hard cuts feel cold.

### The framed screen

**Move:** The hero media is inset 12–16 px from the viewport with rounded corners, so the page colour shows as a thin frame around it. Optionally, the nav hangs from the frame's top edge as a tab with only its bottom corners rounded, as if cut out of the frame.

**Why it works:** The frame turns full-bleed footage into an object on display (a monitor, a viewport on a ship) and gives the edges a finished look. The hanging tab needs no glass, bar or shadow to read as the nav.

**How to build it:**
- Outer padding 12 px on phones, 16–24 px on desktop; inner radius 16–32 px; overflow hidden.
- Media is absolutely positioned and cover-fit.
- The tab: 8 px by 16–32 px padding, bottom radius 16–24 px. Link gaps step from 12 to 56 px and type from 14 to 16 px across breakpoints. Don't drop below 14 px for links.

**Phone:** The frame stays at 12 px. If the nav has more than four links, the tab becomes a menu button in the tab, never a cramped row.

**Motion level:** All three. On an animated website the frame can widen to full bleed as the first scroll moment (the screen "opening").

**When not to use it:** A nav with many items or a heavy action set; the tab gets cramped.

### The launch stage

**Move:** The page is a stage with a few authored scenes (the reveal, the detail, the options, the order). Each scroll step plays one complete scene change, while a fixed frame (header, footer, corner captions, a row of scene markers) never moves.

**Why it works:** It reads like a trailer with chapters. The fixed frame makes each change feel like content changing inside one device. The scene markers double as progress and as navigation.

**How to build it:**
- One progress value from 0 to 1 drives every element. Scene anchors sit at uneven stops (for example 0, 0.45, 0.79, 1), so longer scenes get more of the scroll.
- Use a pinned section with native scroll (`MOTION.md` recipe B), with gentle snapping to each scene's rest point. Don't lock input; the visitor's scroll is never swallowed.
- Each change runs on an in-out curve. With scroll as the clock, the curve shapes the motion between rest points.
- The corner captions (a short label over a small caption) swap per scene inside masks with about 0.22em of bottom padding. Cancel running animations before each swap.
- **Order of a scene's entrance:** frame first, the backdrop opens from its centre line, a stand or plinth rises, the product arrives last (falling in small, rotated and blurred, then settling), then the corner text.
- A marquee in the background speeds up during scene changes, so the background energy tracks the foreground.
- **A payoff that runs on time** (a video in which a shape forms and labels appear as it does): restart the clip from its first frame on entering the scene, hold its last frame, and key the overlaid labels to the video's own playback time, not a separate timer, so they never drift. Don't lock input to force it to be watched; if the visitor scrolls on, show the scene's last frame settled.

**Phone:**
- Hide the corner captions under about 760 px and keep the scene markers.
- Oversize the product (150–170vw) so it still dominates, and stack the detail image under the copy.
- Pinned scenes shorten to 180–220vh each, or step on tap of the markers.
- Never hijack touch scrolling.

**Motion level:** Animated.

**When not to use it:** Content-heavy pages, or anything people need to scan or return to.

### Composite on black

**Move:** Render or film every piece of media on black and stack the pieces with a screen blend. Black drops out, so separate clips merge into one scene with no hard rectangles.

**Why it works:** Generated or rendered pieces (a glow, a product turntable, light trails) become one world cheaply, without masks.

**How to build it:**
- Set the blend on the positioned wrapper, not the inner image, and isolate the hero layer so the blend doesn't leak.
- To cut a product out of footage, key it against a colour that doesn't appear in the product, with a soft threshold, de-spill and a small edge feather. Show a keyed still until the video plays.

**Phone:** Blending video costs GPU. On phones, ship one pre-composited clip or a still.

**Motion level:** Subtle (a still composite) or animated.

**When not to use it:** Light themes (screen blending needs a dark stage), or products that contain the key colour.

### Rim light on glass

**Move:** Glass chips, cards and buttons get a hairline ring that is bright at the top and bottom and clear through the middle, like light catching a lens rim, plus a 1 px inner highlight on the top edge.

**Why it works:** It gives glass a physical edge without heavy blur. The control belongs to the lit scene yet reads clearly as a control.

**How to build it:**
- A 1.4 px gradient border drawn with a mask-composite exclude.
- About 45% white at the ends, fading to 0 between 40% and 60%.
- An inset 1 px top shadow for the inner highlight.
- Fill at 1–4% white, with a 4 px backdrop blur at most.

**Phone:** The same. Check contrast of the label over the brightest frame of the footage behind it (`COLOR.md` step 6).

**Motion level:** All three.

**When not to use it:** Bright or busy footage, where the near-transparent control disappears.

### Screen texture

**Move:** A fixed texture layer over the whole page (grain, slow scanlines, an irregular flicker) makes separate clips and flat panels feel like one film on one screen.

**Why it works:** The same texture over everything unifies mixed sources, and the CRT cues carry the era.

**How to build it:**
- Grain at about 7% opacity, jittering in six steps over 1 s.
- Scanlines rolling slowly (a 7 s cycle).
- A flicker on an irregular set of keyframes, never a steady pulse.
- Or one fixed texture image blended with lighten at about 60%.
- The layer is click-through, on top, and fixed, so it costs one composited layer.

**Phone:** Keep the grain still (no jitter) to save battery. Drop the scanlines below 430 wide; they moiré on dense screens.

**Motion level:** Subtle (static grain) or animated (jitter, roll, flicker).

**When not to use it:** Over body text or forms; grain lowers contrast. Never flicker under reduced motion or for any visitor who may be photosensitive.

### Grow from where it was pressed

**Move:** The order panel or the phone menu opens as a circle expanding from the point that was pressed.

**Why it works:** The panel visibly grows out of the button, so cause and effect are tied in space.

**How to build it:**
- A `clip-path` circle centred on the pointer position. It starts at about the size of the button that was pressed and ends at the distance to the farthest corner of the panel (work it out from the press point; a fixed percentage falls short from a corner). It runs on `cubic-bezier(.16,1,.3,1)` at the long end of the drawer range in `MOTION.md` principle 9.
- The overlay behind is blurred.
- Items inside then rise a short way in a stagger, starting once the circle has passed them, 50–80 ms apart (`MOTION.md`, "Menus are asymmetric").
- When the keyboard opens it, grow from the button's centre.
- The panel is a proper dialog (`STRUCTURE.md` §4).

**Phone:** Grow from the menu button's position. It works especially well here because the thumb is the origin.

**Motion level:** Subtle or animated. Under reduced motion it opens with a 150 ms fade.

**When not to use it:** Use it for one panel per page. Every dialog circling open is a gimmick.

### The closing image at its own shape

**Move:** The last big image (a poster, a render, a film still) is shown at its native aspect ratio, full width and natural height, instead of being cropped to cover. The closing line and controls are pinned to regions of the image with percentage offsets.

**Why it works:** Cover-cropping destroys a composed image differently on every screen. At its own shape, the framing the artist chose survives, and percentage placement keeps the text on the same empty region of the picture at every width.

**How to build it:**
- Image or video at 100% width, height auto, inside a relatively positioned wrapper.
- Text block and controls absolutely placed in percentages of the wrapper (for example a right-aligned block with 15–20% side insets, a small control stack about 8% from the left and 12–20% from the bottom).
- Choose the empty region in the image first, then write a line short enough to fit it.

**Phone:** A wide image becomes a short band at 360, and percentage-placed text would shrink below reading size. Below about 600 px, stack: the image band at its own shape, then the line and the action under it on the page colour. Text never drops under 16 px to stay on the image.

**Motion level:** None or subtle (the image may play; the text sits still). On an animated website the scroll-linked moment can be the image scaling from 0.92 to 1 as it enters, with the text arriving last.

**When not to use it:** Images with no empty region for text, or tall portrait art on a page read mostly on phones.

### The footer as the last scene

**Move:** The page ends on one full screen: a large closing line, one striking object, and the practical footer (links, address, legal) tucked to one side. Real trust marks arrive last, beside the legal links.

**Why it works:** The last impression is the promise, not the fine print, while the practical links stay where people look for them.

**How to build it:**
- One fixed frame scaled by a single unit (`u = min(vw/frame width, vh/frame height)`).
- Under about 1024 px, stack it with the object behind.
- A few small benefit cards can float over the object, slightly rotated. They straighten and brighten on hover ("coming to attention"); they must not cover the headline.
- Entrance about 1.8 s: headline clip and rise, links settle, cards tilt in, the real certification badge last.

**Phone:** Stacked: headline, links, badge, with the object as a background band. On touch the cards are straight, with no rotation.

**Motion level:** Subtle or animated. As the scroll-linked moment, the object rises and the cards tilt into place as the footer enters.

**When not to use it:** Long sites that need a compact, utilitarian footer. Never show a certification the client doesn't hold.

## How it turns into slop

**The stock version:** a near-black page, one acid or electric accent, glow on every edge, grain, a marquee, a custom cursor that hides the real one, tiny 9–12 px mono captions, a script word slapped over condensed caps, a purple-to-blue gradient, and a "drop" countdown with invented scarcity ("412 of 800 left"). Any launch could wear it.

**Checks:**
- **Could you guess this page from the category alone?** If so, the era is a costume. Find the client's own neon, screen or stage.
- **Count the glows.** One emissive accent family; glows only at the accent's own hue.
- **Smallest text:** nothing under 12 px, and mono captions pass 4.5:1 over the brightest frame.
- **Never hide the system cursor.** A label may travel beside it, but nothing replaces it.
- **Every number** (a countdown, stock left, specs) is in `facts.json`.
- **Scroll on a phone:** nothing hijacked, every scene reachable, the order action visible.
- **Reduced motion:** no flicker, no grain jitter, no scanline roll. Each scene is a settled frame.

## Phone

- The product carries the phone version: oversize it so it dominates, and drop the secondary chrome (corner captions, side notes, decorative indexes).
- Scene changes come from native scroll or taps on the scene markers, with `touch-action: pan-y` on anything draggable.
- Pointer effects (lean, tilt, hover speed-up) turn into scroll-driven or tap versions. For example, the turntable speeds up while the product is pressed, and the caption says so.
- Hotspots on a detail image open on tap, and the open state is visible without hover. Use no more than three or four.
- Check at 360, 390, 430 and landscape that the framed screen's padding, the cut-corner controls and the order button all stay on screen and at least 44 px tall.
- Blending, grain jitter and video composites cost battery. Ship a pre-composited clip or a still for coarse pointers, and pause everything off screen.
