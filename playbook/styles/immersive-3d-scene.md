# Immersive 3D scene

The page is a place, not a document. A real-time 3D world fills the screen (a globe, a glass object, a field of particles, a gallery hanging in space, a stage in a void), and the visitor moves through it or handles it. The interface sits lightly on top: a few words, one action, small labels. The idea is that being *inside* the subject explains it better than describing it: a mapping service shows its globe turning under your hand, a materials company builds its website out of its own material, a studio shows its whole body of work as one object you can spin.

The style earns its cost only when the 3D *is* the subject: the product is a shape, a place, a material, or a body of visual work. Used as decoration (a glossy blob behind a SaaS headline), it is the most expensive way to say nothing. `motion/3d-and-webgl.md` holds the engineering; this file is about when the style fits and how to keep it the client's own.

## Suits, and why

- **Products that are shapes or materials** (a glassworks, a furniture maker with real models, a rendering or materials tool, an architecture visualisation studio). The visitor sees the material behave under light and pointer, which is proof a photograph can't give.
- **Places and territories** (a travel operator, a regional tourism board, a logistics firm with real routes, a conservation charity mapping its reserves). A zoom from overview to region to ground is the natural funnel for anything organised by place.
- **Studios whose work is visual and plentiful** (3D artists, motion studios, game studios, photographers with large archives). The container is a demonstration of skill before any project is opened.
- **Products with insides** (an engine, a device, a building system), where taking the object apart in space explains it.
- **Launches meant to be an event** (a new physical product, an exhibition, a festival), visited once, shared, remembered.

## Avoid when

- **The visitor arrives with a task** (book an appointment, find opening hours, compare plans). A clinic, a bank, a council, a solicitor: every second of world-building delays the answer.
- **The audience is on old phones or slow connections.** If most visits are mobile in places with weak data, a still render with a little pointer life beats a heavy scene.
- **There is no real 3D asset** and no budget to make one. A generic torus or sphere standing in for the product is the cliché of this style.
- **The content is long reading.** Text in 3D hurts legibility; reading pages want a flat, calm layout.
- **Accessibility is the brand's promise** (public services, health information). The scene can be accessible, but the effort is better spent elsewhere.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Three families. *The void:* near-black ground (never pure black; OKLCH L 0.12–0.18 with a hint of the brand hue), light from the object only. *Warm monochrome:* one hue in many values (a dust, sand or clay world), with the copy in the lightest or darkest value. *Technical light:* a pale ground, one deep ink, one hot accent kept strictly for "active" and "act here". In all three, colour lives in the light and the material, not in UI chrome. |
| **Type** | One sans in two or three sizes: a large display (light or bold, tight tracking) and small labels. Wide geometric or neo-grotesk faces (Space Grotesk, Manrope, Archivo, Satoshi, General Sans) suit technical scenes; a high-contrast serif works for luxury or cultural places. Monospace only for real data (coordinates, measurements). Display words may be drawn into the scene; body text stays in the DOM. |
| **Layout** | The scene fills the viewport. Copy sits at the edges: bottom-left like film credits, or a narrow column on one side, leaving the centre to the object. Small corner labels frame the composition like an exhibition. One action. Navigation minimal, often a floating dock. |
| **Imagery** | Rendered geometry from the client's world: their product, their territory, their body of work on planes in space. Photographed elements processed into textures (a leaf, a stone, a fabric shot on black and made transparent). Particles only as air (dust, specks), never as the idea. No stock 3D icons. |
| **Depth** | Real perspective with a long lens (narrow field of view, 15–35°) for products, wider for places. Fog or a ground gradient fades the distance. Glass with edges that brighten at grazing angles and contents that stay rich, never milky. Light that falls to exactly zero a short distance from its source, so the void stays clean. Film grain at a few percent to stop gradients banding. |
| **Motion level** | Animated is the natural home: the visitor turns, zooms or travels; the scene breathes when idle. Subtle is possible: a single pre-rendered still or loop with pointer tilt. *What moves:* the camera (pushes, orbits, dives), the object (turns, opens, assembles), light (follows the pointer), the world around a still product. Interface motion stays small and quick. |

## Keeping the client's brand in this style

- **The brand colours become light and material.** The accent is the colour of the active light, the glow under the product, the region highlight on the globe. The ground is the brand's darkest colour or a near-black tinted with its hue. Render without heavy tone mapping when exact brand colours must show, and check the lit faces against the swatches.
- **The brand face stays real text.** Keep headings and body in the DOM in the brand's fonts, layered over the canvas. If a display word must sit inside the scene (behind glass, refracted), draw it from the brand font into a texture and keep an accessible copy.
- **The object is theirs.** Their product, their territory, their work. Never a generic shape standing in for a brand that has a real thing.
- **One accent, used only for the action and "active".** A scene full of coloured lights loses the brand in the first second.
- **A palette control (a few brand-derived tints the visitor can switch, eased over a second) is allowed** for studios whose brand is range; never for a brand with one fixed colour.

## Signature moves

### The page is made of the product

- **Move:** for a client whose product is a material or a rendering capability, build the website out of it: the navigation and content panels are pieces of the material, with the copy printed on them.
- **Why it works:** the medium is the demo. Anyone who has seen light move across the pieces has seen the product working, before reading a word.
- **How to build it:** put the camera at the distance where one scene unit on the panels' plane measures one CSS pixel, which lets the panels be laid out with ordinary pixel arithmetic. Pieces are extruded shapes whose radius, depth and bevel all scale with one layout factor. Draw all text once to a page-sized canvas and give each piece its own slice of it, so a lifted piece takes its words with it. Keep a transparent DOM copy of the text over each panel, warped onto it every frame from the panel's four projected corners, so text stays selectable and clickable. Serve a static styled HTML page for reduced motion or no WebGL.
- **Phone:** transpose the composition so the main piece sits on top; tap lifts a piece; the DOM layer carries all reading.
- **Motion level:** animated. Subtle: a pre-rendered still of the pieces with the DOM page over it.
- **When not to use it:** any client whose product isn't visual. Very heavy for a marketing page.

### Words the object bends

- **Move:** the headline is drawn as an image *inside* the scene, and a transparent object (glass, liquid, ice) passes over it and visibly refracts the letters.
- **Why it works:** refraction is something only a real physical object does. Seeing the words bend through it proves the material and ties the name to the object.
- **How to build it:** render the headline into a texture at the font's true metrics, on a plane behind the object; the object's material samples it with refraction. Place everything by layout, not by eye (`motion/3d-and-webgl.md` §5). Keep any word that must be read (and every button) in a front layer that is never refracted. Mirror the drawn headline in an accessible heading.
- **Phone:** the object smaller and higher; the headline beside or above it, not under it, so it stays readable.
- **Motion level:** animated (the object turns or follows the pointer); subtle (a still frame with the bend).
- **When not to use it:** opaque products; text that must be read at the moment it is bent.

### Words that let the scene through

- **Move:** the copy sits over a live scene, but the whole copy layer is click-through. Only the buttons take the pointer, so the visitor can drag or hover the scene anywhere, including behind the words.
- **Why it works:** the scene stays one continuous thing to play with; the text block doesn't punch a dead hole in it.
- **How to build it:** the content wrapper ignores pointer events; links and buttons opt back in. Any overlay for contrast is click-through too. Load the 3D runtime lazily, with a plain background of the same colour underneath so nothing flashes. Anything people need to copy (an address, a code) stays outside the click-through layer.
- **Phone:** the scene answers drag only where no text is; text stays readable on a solid band if the scene is busy.
- **Motion level:** subtle or animated.
- **When not to use it:** heroes where people need to select or copy the text; heavy scenes on phones.

### The zoom is the funnel

- **Move:** one continuous camera move from overview to region to ground: the whole globe, then the turned region with a list of options, then a dive into one option ending on its booking or contact bar.
- **Why it works:** for anything organised by place or hierarchy, the camera move *is* the navigation. The visitor narrows their choice by travelling.
- **How to build it:**
  - Every value comes from one state number (0, 1, 2), with longer durations for the dive than for the turn (`motion/transitions-between-states.md` §10).
  - Mark a region on the surface with a disc whose edge is roughened by the texture's own brightness and a faint bright rim, so it reads as territory, not a UI circle. Shrink it as you zoom in.
  - Bridge the 3D globe and a flat photograph of the ground with a whiteout (dust, haze, cloud) that fills the screen mid-dive; the ground, foreground and title rise behind it on separate curves, with the title between background and foreground layers.
  - A list of options beside the globe: hovering or focusing one moves a photo card to align with it.
  - Clicking the object advances; Escape steps back; small dots on one edge show the state.
- **Phone:** the object above the title rather than beside it; the list and card at the bottom; tap to advance; the booking or contact bar wraps to two rows.
- **Motion level:** animated. Reduced motion: instant states.
- **When not to use it:** when the action must be available at once (put it in the nav as well); cool, clinical brands for a warm whiteout; real borders where inaccuracy matters.

### The body of work as one object

- **Move:** a studio's work hangs on a sphere of planes in space: drag to spin, click one to bring it forward, click again to open its details.
- **Why it works:** the container proves the craft before a project is opened; the two-step zoom keeps browsing light and reading optional.
- **How to build it:** distribute planes evenly on a sphere (a Fibonacci spiral), each facing the camera and keeping its native aspect (never crop a landscape film to portrait). Drag adds velocity with friction; an idle spin on a tilted axis stops for good after the first interaction. Zoom brings one plane to most of the screen height and pushes the rest outward and dim. Decode video only on planes facing the camera, with a little hysteresis so they don't flicker, and pause everything else while one is open. A plain index view of the same work is always one click away. Full browsing moves: `sections/10-gallery-and-portfolio.md`.
- **Phone:** fewer planes, stills with one playing preview (the one nearest the centre); tap to open.
- **Motion level:** animated.
- **When not to use it:** work that needs reading (case studies, writing).

### The scene assembles as it loads

- **Move:** the loading wait becomes the scene putting itself together: a counter tied to real readiness, the first pieces appearing and gathering, then expanding into the full world exactly when the content is ready.
- **Why it works:** the wait is honest, and the finale coincides with the moment the scene can actually be used.
- **How to build it:** count real readiness (textures uploaded, first frames of video decoded, shaders compiled), not time. Proceed when enough is ready to look complete, with a hard cap so nobody waits forever. First visit only; returning visitors and reduced motion skip it. Rules for loaders: `sections/21-loader-and-preloader.md`.
- **Phone:** a shorter assembly with fewer pieces.
- **Motion level:** animated.
- **When not to use it:** light scenes that load at once; utility sites.

### Attention answered at three scales

- **Move:** the scene responds to the pointer at three sizes at once: the whole object tilts slightly toward it, the part under it springs forward, and a soft light glows on the surface where it points.
- **Why it works:** layered response (whole, part, surface) feels physical; a single parallax shift feels like a trick.
- **How to build it:** a global tilt of a few degrees with smoothed following and a return on leave; a spring on the hovered piece (lift, tip toward the nearest edge) while neighbours stay still; a soft Gaussian glow injected into the material at the pointer. Details in `motion/pointer-reactive.md`.
- **Phone:** tilt driven by scroll progress or parked; tap springs the touched piece; no glow.
- **Motion level:** subtle (tilt only) or animated (all three).
- **When not to use it:** scenes with many small targets, where springing pieces make clicks miss.

### The maker's object in front of the name

- **Move:** a giant name or greeting spans the screen edge to edge, and the maker's own rendered object (a character, a product, a sculpture) stands in front of it, overlapping the letters.
- **Why it works:** type behind and subject in front gives instant depth, and says "this is who, and this is what they make" in one image.
- **How to build it:** size the word in viewport width with no wrap, in a clipped wrapper; place the object above it, sitting on its baseline on large screens. The object may follow the pointer gently within a short radius. On a real-time scene, the word can open from the centre with a clip rather than a fade.
- **Phone:** the object centred and higher; the name stays one line, sized to the width.
- **Motion level:** none (still render), subtle (pointer follow), animated (the object turns in the scene).
- **When not to use it:** when the work doesn't cut out as one object; a busy rectangle in front of type just covers it.

### Light with discipline

- **Move:** every light in the scene has a job and a hard edge to its influence: glows fall to exactly zero a short distance from their object, reflective panels are kept dim, and nothing blooms across the copy.
- **Why it works:** a void reads as expensive when it is truly dark around a lit object. Glows that never quite end wash the whole screen grey and kill contrast for the text.
- **How to build it:** shape glows with a falloff that reaches zero at a set radius (not an exponential tail). Cap emissive panels low so reflections show shape without blowing out. Push colour noise slightly beyond the normal range for deeper shadows and brighter highlights, then grade back. Keep the area behind the copy darkest; check the copy against its real background with `engine/tools/palette.mjs`. Text over a busy scene gets a soft dark glow rather than a scrim.
- **Phone:** fewer lights, baked where possible.
- **Motion level:** any.
- **When not to use it:** never; it is how the style stays legible.

## How it turns into slop

The stock version: a purple-to-blue void with a glossy chrome torus or a noise blob rotating in the middle, a particle field drifting behind it, a headline about "the future of" something over the top, orbit controls nobody uses, and a twenty-megabyte download that shows a spinner on phones and a still frame under reduced motion that says nothing.

Checks that catch it:
- **Is the 3D the client's real thing** (their product, place, material or work)? If a stock shape could replace it, use a still or a different style.
- **Would the page explain the client with the scene removed?** It must. Copy and the action live in the DOM.
- **Is there a designed still** for phones, reduced motion and no WebGL, showing the most explanatory frame?
- **One accent, one light that matters.** Count the coloured lights.
- **Do glows end?** Look at the edges of every light; the void should be clean.
- **Does anything spin forever on its own** without a pause control, or capture the page's scroll on touch?
- **Load it throttled on a mid-range phone.** Is the first screen usable within a few seconds, before the scene arrives?
- **No invented readouts.** Dashboards and telemetry around an object show real values or none.

## Phone

- **A designed phone scene, not the desktop one shrunk:** the object higher and smaller, copy below it on a calm band, the camera pulled back for portrait (multiply the distance so the object fits).
- **Gestures:** drag turns the object only after a clear horizontal intent; vertical swipes scroll the page. Only a scene that *is* the whole page may take all touch input, and then it says so and keeps a visible way out (`TOUCH.md` §2).
- **Hover becomes tap or scroll:** hover glow off; tilt driven by scroll or parked; hover previews become first-tap previews.
- **Budget:** device pixel ratio capped near 2 and never below 1.5; when frames run long, drop the lens blur, then the object count, and resolution last (`motion/3d-and-webgl.md`, "Phone and performance"); fewer particles, planes and lights; compressed models and textures; the scene paused off screen and in background tabs (`TOUCH.md` §7).
- **A poster first:** a still render of the opening frame shows at once and the scene fades in over it when ready.
- **Check at 360, 390 and 430 wide and in landscape,** where the object moves to one side and the copy to the other.
- **Reduced motion:** the most explanatory still frame, all controls working, states changing instantly; no idle spin, drift or camera moves.
