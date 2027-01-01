# Loader and preloader

A loader answers none of the visitor's questions (`STRUCTURE.md` §1). It delays the first one, "what is this?", so the default is **no loader**. A loader earns its place only when the first scene really can't start until something heavy has arrived: a scroll-scrubbed clip that must be fully buffered, a 3D model, a particle scene sampled from photos. Then it has three jobs:

1. **Cover a real wait honestly.** The progress shown is the progress made.
2. **Never trap anyone.** Any key or tap skips it. It shows once per session, never under reduced motion, and it can't hang.
3. **Become the opening shot.** It hands over to the first scene without a cut, so the wait reads as the start of the film, not a toll before it.

If the page is light, use the page-load entrance instead (`motion/page-load-and-intro.md`).

Related files: Study: `studies/s02-media-hero-arrival.md` (the opening tile and the hand-off inside a media hero's arrival). Study: `studies/s19-wander-a-large-body.md` (opening a large body whole). Study: `studies/s25-picture-from-marks.md` (a picture of marks that forms with no loader).

## Choosing a layout

| If… | Then |
|---|---|
| The page loads in about a second, with nothing heavy | **No loader.** A clean gated entrance |
| Less than a second of setup to hide, and no number worth showing | **The curtain** |
| A heavy asset must be whole before the first scene, and the brand is calm or technical | **The honest line** |
| The first scene is a photo or film, and the waiting media can already play small | **The opening tile** |
| The product is a material (a liquid, paper, light, fabric, dough) and the first scene is made of it | **The material dissolve** |
| A launch or campaign with a strong mark, mostly first-time visitors, and the wait is long | **The short story** (once per session, with skip) |
| The first scene is built from many small pieces (dots, tiles, particles) | **Count becomes image** |
| The client's proof is its output (portraits, renders, finished work) and every example is real | **The results reel** |
| The signature is a 3D scene that is still coming, and the page can be read meanwhile | **Over the still:** the honest line or status words, small, with nothing blocked (`motion/place-tour.md`, "Loading"; `engine/kit/place/load.js`). Never a curtain |
| Returning visitor | **Skip it,** or the same loader at about one-fifth length with no counter |

## Layouts

### The honest line

**What it is:** A thin progress line (1 px tall, about 150 px wide, scaled on x) and a real percentage, set small on the page colour, and nothing else.

**Suits:** Engineering, manufacturing, research, finance, architecture. Any brand where precision is the promise and a calm wait is part of it.

**Desktop:** Centred, or set where the hero headline will appear so the number is replaced by the headline. The percentage is in tabular figures, in a thin weight at display size (around 64 px) with a small "%" beside it, or at body size beside the line.

**Phone:** The same, centred. Check the percentage doesn't change width as digits change (tabular figures and a reserved width).

**Motion options:**
- **None:** no loader; under reduced motion the page appears when ready.
- **Subtle:** the line scales; the number tweens toward the real value; the loader fades out over about 0.7 s.
- **Animated:** at 100 the loader's letters drop away in a stagger (a back-in ease) as the hero entrance starts.

**When not:** Light pages. A loader for a fast load is theatre.

### The opening tile

**What it is:** The first scene starts as a small framed object and opens until it is the page. While it waits, the visitor already sees the hero's own picture or film inside a tile, a window or a card, with the brand name beside it. When it is ready the frame grows to the edges and the name moves to its place in the hero, so there is no cut between waiting and arriving.

**Suits:** Photography, hospitality, interiors, food, film: any client whose first scene is an image, and whose media can start small.

**Desktop:**
- Choose what opens.
  - *A window onto the picture.* The media sits at its final size from first paint, and an inset clip opens from the tile's rectangle to the full frame while the corner radius goes to nothing. The picture never scales, so the first sliver already shows true pixels. Letting the picture settle from slightly large as the window opens adds a sense of camera.
  - *The page as a card.* The whole first screen is drawn a little small, with rounded corners, over a blurred copy of itself, and grows to fit while the nav and headline arrive. Clear the transform when it lands, or sticky and pinned sections further down will break.
  - *A line that opens.* See the starting values below.
- The opening is one scene-length move on the in-out curve, so it leaves the hold gently and lands softly on the frame's edge: the upper half of the scene range in `MOTION.md` principle 9. A frame that jumps open reads as a pop-up.
- Lay the title out twice as hidden placeholders, once where the loader shows it and once where the hero does, and let the layout size both. The title the visitor sees is a third copy, transformed from one placeholder's box to the other's, so both ends are true at every width. If the ground under it changes as the picture arrives, change its colour on the same progress but ahead of the growth, because the ground under the title darkens before the growth is complete and dark type would sit on dark picture.
- Start when the media says it can play, or at the failsafe in "Never trapped" below, whichever is first.

**Starting values (s02):** the tile takes a twentieth to a fifth of the screen's area, the large end on a phone, where a small tile is only a thumbnail. Hold it 0.4–0.8 s before it grows: long enough to see the media playing inside an object, short enough not to be a loader. A window can instead open from a line the composition already has: it holds as a line for 0.2–0.3 s, long enough to be found, spends the first half of the opening reaching full height and the second half widening (the longer travel), each stage on an in-out curve, over 1.6–2 s. The picture inside is fixed at the window's final size from first paint and fully opaque, so the first sliver already shows true pixels. The nav and the action do not wait for it but arrive by about 0.6 s on their own ground, usable by 1.2 s. The title's colour change is complete by two-thirds to three-quarters of the move.

**Phone:** The opening can stop short of full cover, as a wide band with soft top and bottom edges, when the phone hero keeps its words above or below the picture. Where the title's two places are nearly the same, leave it where it is and change only its colour.

**Motion options:**
- **Subtle:** the frame opens; the title moves.
- **Animated:** supporting elements arrive from the screen's edges as the frame lands.

**When not:** Slow connections. The tile is the loader, so it must load first. Also when the first screen carries urgent information.

### The material dissolve

**What it is:** The loader is the colour of the product's key material, and it dissolves into the first scene the way that material behaves: holes opening like bubbles, a sheet tearing, ink spreading, flour clearing.

**Suits:** Food and drink, cosmetics, paint, print, textiles: anything whose product has a material that moves.

**Desktop:**
- A ring of circular text (the brand line) turns slowly, a full turn taking several seconds so the words can be read as they pass, around a percentage that eases toward the real download progress and stops short of 100 until everything is truly ready ("The progress is real" below).
- A short beat after ready, a cell-noise mask opens holes in the loader colour over a few seconds, inside the ceiling in the content rules. Each cell opens at its own random moment, so the holes grow and merge.

**Phone:** The same. Cell-noise masks are cheap. Drop the rotating ring text if it crowds 360.

**Motion options:**
- **Subtle:** a plain fade with one noise pass.
- **Animated:** the full dissolve into the scene.

**When not:** Calm, serious or premium brands where a playful material reads wrong. Pages that load instantly.

### The short story

**What it is:** A few seconds of story told in the brand's own medium (drawn lines, text characters, light, cut paper) that ends on the brand mark. Then the whole screen breaks apart to reveal the page: blocks spreading outward from the mark, a shatter, a burst.

**Suits:** Launches, campaigns, studios and events whose audience arrives once and expects a show, and whose mark has a story in it.

**Desktop:**
- Story about 3.5–4.5 s, dissolve about 1–1.3 s, all on an in-out cubic, so the whole thing stays inside the 6 s ceiling in the content rules.
- A tiny progress bar appears only in the last act, to reassure.
- The dissolve: small square blocks, a few times the size of the story's own stroke, each delayed by its distance from the nearest seed point plus a little randomness so the front is ragged. Bright blocks can fall away as particles: an upward kick, then a fall under constant acceleration, gone within about a second.
- The canvas stops taking pointer events the moment the dissolve starts, so the page is usable as it appears.
- The hero's own entrance starts about 25% into the dissolve, so the two overlap.

**Phone:** Lower the cell count (larger cells) and cap the canvas at device pixel ratio 2. Keep the story at the same length; that is why it must be once per session.

**Motion options:** Animated only. Under reduced motion there is no story: the page shows finished.

**When not:** Any repeat-use site, any client whose brand is speed, and any visitor's second visit. Eight seconds before content is a toll even when it's beautiful.

### The curtain

**What it is:** Tiles or panels in the page colour cover the screen and leave in an order, revealing the first scene. It has no number.

**Suits:** Portfolios and galleries hiding a short setup (fonts, the first two images), where a counter would claim more than is happening.

**Desktop:**
- **Shuffled tiles:** a grid of 10 × 6 tiles disappears in a shuffled order with no fade.
- **Split curtain:** two rows of five panels; the top row lifts and the bottom row drops, 50 ms apart from left to right, over 1 s on a sharp-start curve.
- Start once the first two images decode. Use a 1.8 s failsafe, and remove the layer 1 s after it finishes in any case. The layer never takes pointer events.

**Phone:** Rotate the grid to 5 × 9 tiles, or use one row of panels.

**Motion options:**
- **Subtle:** the split curtain.
- **Animated:** shuffled tiles timed into the hero entrance.

**When not:** Repeat visits to content sites. Show it once per session.

### Count becomes image

**What it is:** The loader is a ring or grid of marks that light up in order as real progress arrives. At 100 the same marks fly into place to become the first scene's image.

**Suits:** A first scene built from many small parts: a portrait in dots, a map of points, a mosaic of tiles, a particle object.

**Desktop:**
- The ring's marks light clockwise from 12 o'clock as bytes arrive. Use enough marks that each one is a percent or two of the load, so the ring never sits still for long.
- Hold at 100 for a beat, long enough for the figure to be read as finished (a third to half a second), then assemble over two to three seconds, the long end when there are more marks to follow. Give each mark a random wait and a shorter journey, so the marks leave over the first part of the time and land over the last, and the picture gathers instead of snapping; each travels on an in-out curve with a slight arc toward the viewer.
- Marks leave the ring in the order it filled.
- The ring is an accessible progress bar with a live value. A failure shows "Couldn't load. Refresh the page." and a refresh button.

**Starting values (s02):** the waiting marks and the scene's marks are the same size in the same place, to the pixel: convert the waiting marks' measured screen size to the scene's units at the object's depth and redo it on every resize, so the change of renderer is a swap between matching frames. Hold 0.3–0.4 s at full before anything leaves (not under reduced motion, where there is no hold, forming or carry). The headline and support begin once the forming is 0.5–0.6 done, when the shape is recognisable; the nav and the action are not part of this beat.

**Starting values (s25):** when a picture of marks has nothing heavy to wait for, it forms without a loader: the still is on screen, the canvas starts by drawing that same frame and takes over in 0.3–0.5 s, then the idle's amplitudes rise from zero over 1.5–3 s (free points may tighten from a slightly loose state onto the shape). The first event comes no sooner than 2 s after that, and the headline and action do not wait. If the source fails, the still stays.

**Phone:** Fewer marks (the image uses fewer points on phones anyway). Same timing.

**Motion options:** Animated only.

**When not:** Small assets. If the load is quick, the count is theatre.

### The results reel

**What it is:** The centre of the loader cuts hard through a few finished results (every half second) while a counter shows progress.

**Suits:** Clients whose output is the proof: a retoucher, a rendering studio, a print shop. Only with real work from that client.

**Desktop:** Hard cuts, no crossfades. Results blur in from about 20 px, hold, then blur out. Returning visitors get one result and no counter.

**Phone:** One result only, centred.

**Motion options:** Subtle (cuts) or animated (cuts and blur).

**When not:** Most sites. If the results are stock or invented, it is invented proof.

## Moves and moments

### The progress is real

**Move:** The number comes from the work being done, never from a timer.

**Why it works:** A true number earns patience. A fake one is found out the first time it sits at 99.

**How to build it:**
- **Sources, best first:**
  1. bytes received ÷ content length of the heavy file;
  2. real milestones (fonts ready, each image decoded or sampled, the model parsed), each worth an equal share, with each step tweened over about 1 s so it counts smoothly;
  3. if the size is unknown, an estimate capped at 92–95% until the real "ready".
- The displayed value eases toward the real one, never ahead of it.
- For a clip whose length is the intro, the counter can be the clip's own playback position. Set the playback rate to duration ÷ target length (minimum 0.25) so the sequence lasts about 3 s whatever the clip.

**Starting values (s02):** local before full-screen. When only one object is heavy, the page runs its gate and landing without it, and progress sits in the object's own place with the still or empty stage holding the composition; cover the whole screen only when the asset is the whole first view. At ready, the mark fades out in 0.3–0.5 s and the object in over 0.6–1 s, started together, so the mark is gone while the object is still faint; if the asset fails, the still stays and one plain line says so. A clip that is the wait starts only when enough has buffered to play through, since a figure that stalls mid-clip has become a false one.

**Phone:** Phones load slower, and the honest number shows it. That is the point.

**Motion level:** Subtle and animated.

**When not to use it:** Never fake it. If there's no real number, use the curtain, which claims nothing.

### Never trapped

**Move:** A strict lifecycle: the loader can always be skipped, it can't hang, and it leaves nothing behind.

**Why it works:** The moment a visitor can't get past a loader, the brand moment becomes a broken page.

**How to build it:**
- **Before first paint,** inject a full-screen cover in the page colour, so there is never a white flash. Remove it on the loader's first drawn frame.
- **Skip:** any key, tap or click skips to the hand-off. Show a visible "Skip intro" control for anyone who doesn't guess that.
- **Scrolling:** scrolling during the loader fast-forwards it rather than being swallowed. Never lock scrolling for longer than the loader itself.
- **Failsafes:**
  - if no new bytes arrive for about 5 s, start the page anyway and stream the media;
  - an absolute backstop at about 10–12 s even if bytes are still trickling in;
  - any error starts the page.
- **Clock:** the loader keeps its own clock, moved on only when a frame is drawn and by no more than about a tenth of a second per frame. A hidden tab draws no frames, so the clock stands still there, and a visitor who comes to the tab later sees the whole sequence and not its last moment.
- **Done:** remove the canvas, its styles and its listeners, then fire a "done" event the page listens for.
- **Once per session:** store a flag. Returning in the same session skips the loader, or plays it at about one-fifth length with no counter.
- **Show and hold:** don't show any loader for waits under about 150–300 ms. Once shown, keep it at least 300–500 ms so it doesn't flicker. That is the only reason for a minimum time, never to put on a show.

**Starting values (s19):** nothing of a large body shows until its sheets have decoded; then it appears complete in one fade of 0.4–0.6 s (a scene, not text, so `MOTION.md` principle 9's 400 ms cap on motion that blocks reading does not apply), since pieces arriving one by one contradict "all of it, at once". The failsafes above apply unchanged.

**Starting values (s02):** the opening's gate deadline drops what is merely wanted; a full-screen wait is only for what the scene cannot exist without, and runs on the stall and backstop timers above, over the asset's own layer only, falling back to the still scene. It sits over the still scene, not in place of it: the nav and the action land above it on their own shade within the 1–1.2 s action budget (`MOTION.md`) and stay usable, and the interface's start-state marker is gone by the 4 s ceiling whatever the asset is doing. Input falls through to the still scene and the first scroll moves the page; that input ends the wait for this visit (the skip rules above apply). Under reduced motion there is no wait screen at all (Reduced motion below). A wait is never stretched to finish a show.

**Phone:** A tap anywhere skips it. Check the skip control clears the home indicator (`env(safe-area-inset-bottom)`).

**Motion level:** All loaders.

**When not to use it:** Always use it.

### The hand-off

**Move:** The loader's last frame is the first scene's first frame. Something carries across the cut:
- the brand mark glides from the centre to its header slot;
- the media tile grows into the hero;
- the loader colour becomes the scene;
- the marks become the image.

**Why it works:** One continuous move connects waiting and arriving, and the shared object makes it read as the same thing moving, not two screens. On an animated website this hand-off is the loader's moment; the hero's scroll-linked moment starts right after.

**How to build it:**
- **Logo flight:** left, top and size, over about 2 s on `cubic-bezier(.16,1,.3,1)`.
- **Then the chrome arrives in order:** header at about 0.1 s, side navigation at about 0.65 s, title and facts after about 0.85 s.
- **Overlap the exit and the entrance.** The hero entrance starts 15–25% into the loader's exit, and the loader layer's wipe can overlap its own line leaving by about 0.15 s.
- The page underneath is built and running before the reveal, measured twice behind the cover, so nothing jumps when it shows.
- Under the loader, the header and nav are already present (hidden); they never mount late.

**Starting values (s02):** a lead-in clip fitted to a fixed window plays at clip length ÷ window, steered each frame with every correction within about a fifth of the base rate; a change that small is hard to see in a camera move, a larger one is a lurch, and seeking stutters. When the clip's end can't match the scene, fade to an opaque veil and cut under it a few tenths of a second before the clip's last frame, with the scene already laid out and ticking beneath. A carry riding a reveal (a tile growing, a cover leaving) starts when the reveal is a third to a half done and lands on the reveal's last frame, on an in-out curve: late enough that the reveal has claimed the eye, early enough to be one move with it. If the ground changes under it, its colour change is complete by two-thirds to three-quarters of the move. One object is carried, never two.

**Phone:** The logo's header slot is smaller and often in a different corner. Measure both slots on the phone layout; never reuse desktop coordinates.

**Motion level:** Subtle (a fade plus the logo move) and animated (the full carry).

**When not to use it:** Use it whenever there is a loader at all. A loader that fades to a separate page has wasted its time.

### Status words name the real operation

**Move:** If the loader has a line of text, it names what is actually happening ("Loading the 3D model", "Preparing the film") in the client's voice.

**Why it works:** It explains the wait, and it is honest.

**How to build it:** One line at body size. It changes only when the real step changes.

**Phone:** One short line; truncate nothing.

**Motion level:** Subtle.

**When not to use it:** Don't scramble or cycle invented status phrases ("Calibrating vibes"). That is filler.

## Content rules

- **Real progress only.** No timer-driven counters, and no stepped counters that "feel like loading".
- **Real marks only.** The brand mark is the client's own. Results shown are the client's real work.
- **No invented facts on the loader:** no founding years, member counts or "since" badges unless they are in `facts.json`.
- **Words:** at most the brand name, a status line of under 8 words, and "Skip intro".
- **Length:**
  - from first paint to a usable page, about 3 s or less on a first visit;
  - a story loader up to about 6 s, only with a skip, once per session;
  - returning visitors in the same session skip it.
- **Reduced motion:** no loader. The page appears when ready, with the cover in the page colour until then. If the page itself has an entrance, it is already off.
- **Accessibility:** the loader is a progress bar with a label and a live value. The skip control is focusable and first in the tab order. Focus moves to the page's first heading or the skip link when the loader ends.

## How it turns into slop

- **A spinner,** or a pulsing logo, in front of a page that didn't need it.
- **The fake counter:** jumps of 0, 17, 35, 58, 76, 89, 100 on a timer, or a number that hits 100 and then sits.
- **The white flash** before the loader, or between the loader and the page.
- **The trap:** scrolling locked until a several-second intro finishes; no skip; an intro that auto-advances.
- **A minimum wait added for drama** (a loader that waits "ready *and* 1.4 s").
- **Every visit plays it again.**
- **Scrambled status words, glitch bars and terminal noise** for a client with no code story.
- **A loader that ends in a fade to a separately built page:** the time was spent and the hand-off wasn't designed.

**Checks:**
- Reload cold on slow 4G and time first paint to usable.
- Press a key at 0.2 s: does it skip?
- Kill the network mid-load: does the page start, or say what failed?
- Reload in the same session: is it skipped?
- Switch on reduced motion: is there no loader?
