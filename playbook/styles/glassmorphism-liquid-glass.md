# Glassmorphism and liquid glass

Glass is a material that says **"something stands in front of something you should still see."** The interface becomes a window onto the client's world: the weather it reports, the room it controls, the place it sells, the person it serves. When the world behind is the subject, glass is the most honest way to put controls on top of it. When the world behind is stock footage or a gradient, glass is the commonest default of animated websites (`README.md`, "Common defaults") and says nothing.

So this style starts with a question: **what is behind the glass, and why must the visitor keep seeing it?** Frosted glass softens it; liquid glass bends it at the edges like a lens; spatial glass floats panels in front of it with depth and no blur at all. All three are about the relationship between a surface and a world.

## Suits, and why

- **Weather, environment, outdoor conditions:** panels over a photograph of the condition let the visitor feel the answer before reading it.
- **Smart devices and home control:** the environment being controlled is behind the interface, and controls can change it live.
- **Travel, hotels, ski and mountain brands:** the destination stays in view while you plan, book or browse.
- **Wellness apps, spas, calm audio:** soft frosting over a blurred photo reads as quiet and gentle.
- **App and product showcases:** glass controls over the product in use look like the device's own interface.
- **Fashion and product theatres:** floating panels around one subject give a spatial, showroom feel.

## Avoid when

- **There is no meaningful world behind.** Glass over a purple gradient or a generic video is the slop version (`COLOR.md` step 5 names it).
- **Content is dense or long:** tables, legal text, long articles. Translucency lowers contrast and tires the eye.
- **The audience uses old or low-power devices.** Live backdrop blur is expensive on large surfaces.
- **The brand is sober and paper-like:** law, accounting, archives. Glass reads as consumer tech.
- **Density is high** (dial 7 and above). Many glass panels stacked on each other become fog.

## Ranges

- **Colour:**
  - *Fill:* white from almost nothing (about 1%) to about 26%, usually as a subtle vertical gradient (stronger at the top). On light pages, 30–40% white. On dark, white at 4–10% or the brand's deep shade at 40–60%.
  - *Tint:* glass may carry the scene's colour, for example a secondary button tinted in the hue of the light behind it, so it belongs to the scene.
  - *Text:* white or near-white over dark scenes, the brand's ink over light ones, one step heavier than on an opaque ground.
  - *Muted labels:* a tint of the text colour at partial alpha (a warm ink stays warm), never a neutral grey.
- **Type:** clear sans or humanist faces at medium weights; light weights vanish on busy backgrounds. A display serif works for a calm, editorial version. Large numbers with very tight tracking (about −0.05em) read like instrument readouts. Faces in this range: Manrope, Instrument Sans, Figtree, Source Serif 4 for headlines, or the brand's own face set a weight heavier.
- **Layout:**
  - panels anchored to the edges so the middle stays open for the world;
  - one floating window in front of a live environment;
  - an inset, rounded hero card with page colour around it;
  - a cluster of frosted tiles beside a person or product;
  - panels at slight angles in 3D, at different depths.
- **Imagery:** the client's own photographs or footage of the place, the condition, the room, the product in use. It must have a calm zone where the panels sit.
- **Depth:**
  - *Frosted:* backdrop blur 4–26px, a small saturation lift (about 1.2–1.3) and a slight brightness lift.
  - *Liquid:* tiny blur (0.3–2px) plus a displacement at the edges so the world bends like a lens; saturation about 1.3.
  - *Spatial:* no blur at all; panels in 3D with shadows and opposing parallax.
  - *Edge:* a lit rim (see moves), an inner top highlight, or on bright grounds a thick white border (about 3px).
  - *Shadow:* barely there, or none. Stacked drop shadows under glass look muddy on a photograph.
- **Motion level:** subtle by default: panels settle, values ease, one sheen marks "ready". Animated when a control changes the world or panels drift in space. What moves: values, the world behind (in answer to controls), panels as one group, a single highlight. The glass itself never wobbles.

## Keeping the client's brand in this style

- **The brand colour goes into the world or the action, not the glass.** Use it for the primary button (solid, not glass), the active state, the progress arc. The glass stays neutral so the world shows through truly.
- **If the brand has a strong hue,** tint secondary glass with it at low alpha; the frosting carries it softly.
- **Brand fonts stay,** one weight heavier over glass than they would be on a plain ground.
- **A light brand** gets light glass: white fill 30–40%, a faint dark outline (about 10% black) and an inner top highlight, so the glass exists on a white page.
- **A dark brand** gets smoked glass: the brand's deepest shade at partial alpha, a lit rim, white text.

## Signature moves

### A window onto the subject

**Move:** Put the interface directly over a full-bleed photograph or footage of the thing it is about (the storm it forecasts, the trail it maps, the room it lights), and make every panel translucent so the world stays visible through the UI.

**Why it works:** The visitor gets the answer emotionally before reading a number. Panels feel like windows onto the subject rather than boxes on top of it.

**How to build it:** Set the background's focal point so its dramatic part stays in view at every crop. Add a directional shade on the side where text sits (a third or so of darkening fading to clear before the middle) and a faint band at the top for the nav, tinted to the scene's temperature, not black. Panels: white somewhere between a tenth and a quarter in a vertical gradient, blur in the upper end of the frosted range, slight saturation boost, no drop shadows. Anchor panels to the edges; leave the middle for the world.

**Phone:** One scrolling column; the photograph fills a bit over half the screen with the title over it; panels stack below, much more opaque (well past half, up to nearly solid) because they are no longer over the scene's calm zone. Side navigation becomes a bottom dock within thumb reach.

**Motion level:** Subtle or animated.

**When not to use it:** When the photograph doesn't match the content, or the data needs dense, high-contrast reading.

### The lit rim

**Move:** The glass edge is a hairline gradient, bright at the top and bottom and clear in the middle, like light catching the edge of a sheet of glass.

**Why it works:** Glass is defined by its edges. A uniform border looks like a plastic outline; a rim that fades reads as thickness and light.

**How to build it:** A padded pseudo-element with a vertical gradient (bright at the top, clear through the middle, a little less bright at the bottom), masked to its border box minus its padding box (the mask-composite trick), so only a hairline ring shows. Pair with an almost-empty fill (a few percent white). For a primary glass button, hover may lift the rim brightness; press scales down a few percent.

**Phone:** Same; keep the rim at least 1px at device scale.

**Motion level:** All.

**When not to use it:** On light grounds, where the rim disappears; use an outline and an inner highlight there instead.

### Glass weight follows hierarchy

**Move:** Structure (the main window, a sidebar) is heavier glass; controls on it are lighter; the selected thing is heavier again.

**Why it works:** Translucency becomes a hierarchy the eye reads without labels.

**How to build it:**
- Bigger surfaces get stronger blur and a deeper (still soft) shadow; small controls get less.
- Never light glass on light glass; a control on a glass panel is either more opaque or a solid.
- Selected state: the same glass with noticeably more fill, roughly double the blur and a brighter edge.
- A dimming scrim only for modal tasks; parallel panels get none.

**Phone:** Fewer layers. Two levels of glass at most on a small screen.

**Motion level:** All.

**When not to use it:** n/a; it is how to use glass at all.

### Frosting without the cost

**Move:** Fake frosted glass by placing a small, pre-blurred copy of the background inside each panel, registered to what's behind it.

**Why it works:** On a still background it looks the same as live backdrop blur, at a fraction of the cost, and it works in every browser.

**How to build it:** A small, low-resolution copy of the background (a few hundred pixels wide is plenty), offset to line up with the panel's position, heavily blurred, brightened well above the original, slightly desaturated. Add a faint diagonal sheen, a 1px inner edge and a brighter top edge. Re-register on resize.

**Phone:** The best choice on phones, where live blur is expensive.

**Motion level:** None and subtle. With a moving background, use live blur or accept a mismatch.

**When not to use it:** Over video or anything that moves behind the panel.

### Refraction, not frost

**Move:** Liquid glass: controls bend the world at their edges like a lens, with almost no blur.

**Why it works:** It looks like a real object, wet and thick, and keeps the world sharp behind it.

**How to build it:** Compute a displacement map per element from its size and corner radius (the distance field of a rounded rectangle: strong bending near the edge, none in the middle) and apply it as an SVG displacement filter in the backdrop. Blur 0.3–2px, saturation about 1.3. Edges from soft inset shadows rather than a border. Fall back to plain blur where the filter isn't supported.

**Phone:** Test it; fall back to plain frosting if frames drop.

**Motion level:** Subtle.

**When not to use it:** On large surfaces (it gets expensive and dizzying). Keep it to buttons, pills and small controls.

### A floating window over a live environment

**Move:** The whole interface is one window floating in front of the real environment, with spatial depth: the environment drifts one way while the window tilts slightly the other.

**Why it works:** Opposing planes make a flat screen spatial, and the environment staying visible makes the product's setting part of the story.

**How to build it:** Opposing parallax as in `motion/pointer-reactive.md` ("Opposing planes"). On entry, the environment un-blurs and the window arrives from depth (pushed back a few hundred pixels and slightly smaller, settling over a second or a little more). Inside, contents rise and un-blur in reading order. No device frame around it.

**Phone:** The window becomes the page: it scrolls normally, parallax off, tabs become a horizontal scroller, a two-column grid with no sideways overflow.

**Motion level:** Animated.

**When not to use it:** When the environment is generic.

### Controls that change the world

**Move:** A control on the glass changes the scene behind it: a brightness slider dims the room, a weather toggle brings clouds, a scene button moves several controls at once.

**Why it works:** Cause and effect in one frame; the interface stops being a picture of a product and becomes a demo.

**How to build it:** Map the value to a layer between the scene and the glass (a dim layer that never darkens past roughly a third, a warm glow following the same value), transitioning over most of a second. Values ease to new targets slightly faster than the world does, so the control leads and the room follows. A toast summarises what a multi-control action changed.

**Phone:** Same, with 44px slider thumbs.

**Motion level:** Subtle and animated.

**When not to use it:** When there is no visible outcome to map to.

### One sheen to say "ready"

**Move:** After the entrance, one band of light sweeps across the glass, once.

**Why it works:** It sells the material exactly one time and marks the end of the entrance.

**How to build it:** Make the entrance frame-first (navigation and panels, then headline, then contents, then numbers), and close it with the sheen: a band a third or so of the panel width, skewed, white at low alpha, sweeping across in about a second after everything has settled. Never repeated.

**Phone:** Same, on the main panel only.

**Motion level:** Subtle and animated. Off with reduced motion.

**When not to use it:** On repeat visits of a tool used daily; save it for first load.

### The framed hero

**Move:** The hero media sits in a large rounded card inset from the page, with a notch cut from one corner where a secondary link lives.

**Why it works:** The frame gives footage edges like a device screen; the notch looks cut from the same material.

**How to build it:** A narrow margin of page colour around the card, a large radius that grows from phone to desktop. The notch is a block in the page colour with a large inner radius, plus two small quarter-curve pieces to make the concave corners where it meets the card. Step all notch sizes together across breakpoints. Each corner has one job (stat card, link, action); the centre stays clean.

**Phone:** Smaller radius, notch kept; corner items move so they don't collide.

**Motion level:** All.

**When not to use it:** When the page ground isn't a solid colour (the notch vanishes).

### A living object set into dark glass

**Move:** A moving object (a glowing form, a product turning, a slow liquid shape) sits inside a dark glass interface with no visible box around its video, as if it were part of the surface.

**Why it works:** A rectangle of footage on a dark page always shows its edges; masked into the ground, the object reads as present and alive, which suits assistants, devices and anything that should feel "on".

**How to build it:** Use a clip whose background is close to the page colour, and mask it with a radial gradient (solid in the centre, fading to clear well before the edge) so the plate dissolves into the page. Match the page colour to the clip's darkest tone, not the other way round. Keep the object small enough that the glass panels around it still lead.

**Phone:** Same mask, smaller clip; a still frame if data saver is on.

**Motion level:** Subtle (a slow loop) to animated (the object reacts to state, such as brightening while the product "thinks").

**When not to use it:** On light pages, where the mask shows as a grey halo; when the object has no meaning for the client.

### Interface timed to the footage

**Move:** The glass interface changes state at exact moments in a video behind it, so the person on screen seems to operate the UI: they reach, and the panel opens; they turn, and the selection changes.

**Why it works:** It joins world and interface into one story; the glass becomes the thing the person is using.

**How to build it:** Note the clip's key moments as times, and on each frame check the video's current time against them to set the UI state (never separate timers, which drift). Loop the clip and reset the UI on the loop point.

**Phone:** Same timing; panels below the footage, so the link is looser. Shorten to the one or two strongest moments.

**Motion level:** Animated.

**When not to use it:** Without footage shot for it; stock clips won't line up with anything. Reduced motion shows one still with the UI in its most explanatory state.

## Legibility over glass

- **Shade with the scene's temperature,** not black: a cool tint over a snowy photo, a warm one over a sunset. Darker on the side where text sits.
- **Or fade to the page colour** behind the nav and headline (a tall gradient from solid to transparent) to keep a light, open mood without a dark scrim.
- **Measure text against the lightest frame** it can sit over (`COLOR.md`).
- **Raise opacity where density rises:** a data-heavy card can be 90%+ opaque with recessed inner panels in a slightly darker tone; it still reads as glass from its edges.
- **Text one weight heavier** and never below 12px on glass.

## How it turns into slop

The stock version: a dark stock video, `rgba(255,255,255,.1)` panels with 20px blur, Inter in white, a glass pill nav, a glowing orb, invented "trusted by" logos. Nothing behind the glass relates to the client, so it could be anyone.

Checks:
- **What's behind the glass?** If you can't name it as part of the client's world, choose another style.
- **Is any text below 4.5:1** against the lightest frame behind it?
- **How many glass layers stack** at the deepest point? More than two is fog.
- **Is glass on everything?** Buttons for the main action should be solid. Glass is for surfaces in front of the world.
- **Does it hold up in high contrast or reduced transparency?** Under `prefers-reduced-transparency` or when backdrop-filter isn't supported (`@supports`), panels become solid with the same edges.
- **Does it break blur?** Entrance animations that leave a transform on a parent break backdrop blur on glass children; use fill-mode `backwards`, or cancel the animation when done, so nothing lingers.

## Phone

- Live backdrop blur on large surfaces costs frames on phones. Prefer pre-blurred backings, smaller blur radii (8–12px), or near-opaque panels.
- The world goes to the top of the screen, panels go below it, more opaque.
- Side rails become a bottom dock, with `env(safe-area-inset-bottom)` padding.
- Floating nav pills shrink to logo, one action and a menu button; the menu opens as a sheet that is heavier glass or solid.
- Check at 360, 390 and 430 wide and in landscape: text contrast over the brightest part of the photo at each crop, nothing cut off, no sideways scroll.
- Reduced motion: no entrance, no sheen, no parallax; the world behind is a still.
