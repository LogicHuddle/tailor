# Motion from the images

Read this at the brief (`skills/studio/steps/02-why.md`) and again at the concept step. Before any motion is designed, find out **what the client's own images can do when they move**. The images decide which motion is possible, how good it can look, and what the owner would need to supply for more. Footage is the client's to supply; nothing here is generated (`LESSONS.md` #9).

Related files: Study: `studies/s13-seat-the-picture.md` (seating photos that arrive with their own backdrop). Study: `studies/s26-one-object-step-by-step.md` (cut-outs, a parts rig and a note per step from one set of product photos).

## 1. Sort what you have

For each image (or set), note:

- **What it shows:** the subject, a part, a person, a place, a scene.
- **Ground:** transparent (a cut-out), one plain colour, or a scene behind.
  - **Starting values (s13):** for a plain or flat ground, also record the backdrop's colour at four corners, how far they differ, and the lightness of the ground it will sit on; that pair picks how it is seated.
- **Size:** the subject's height in pixels. Motion never shows an image larger than its source; a product that must fill half a 900px screen needs about 900px of subject for sharp 2× screens, and never less than 450px.
- **Set:** is it one of a set of the same subject, same light, same framing? Several poses (front, three-quarter, side, folded) or several variants (one per colour) shot alike?
- **Moving media:** any video, a turntable clip, a frame sequence, a 3D model.
- **Moving parts:** does the photo show a part that really moves on the product (a slider that extends, a cup that swivels, a lid, a hinge, a drawer), with the path it moves along visible in the photo? Note each one, and the buyer review or spec line that says it moves. Sort the parts inside each image, not only the whole image.

## 1b. Prep: cut every plain-ground photo out to alpha

Before any motion is designed, every photo of the subject on a white ground is cut out to real transparency. This is the standard prep step, not an option:

```bash
node engine/tools/cutout.mjs assets/front.jpg assets/front.png            # white keyed to alpha, white taken out of the edges
node engine/tools/cutout.mjs assets/close-up.jpg assets/close-up.png --fade-bottom 0.2   # subject runs off the bottom edge
```

- **Why:** a cut-out can overlap the page, type, drawn lines and other cut-outs, and it can be cut into parts that move (§2, the parts rig). A photo placed with multiply can do none of that: it stays one flat rectangle that only darkens what is under it, so nothing can pass behind it and no part of it can move.
- **Save beside the original,** never over it (the tool refuses), and note it in the report. It is mechanical work on the client's own photo, not generating.
- **Check the edge** at 200% on a dark and a light ground. `--clear` and `--solid` (default 251 and 213, on the brightest channel) move the ramp: alpha is `(clear − brightest) / (clear − solid)`. To drop a soft paper shadow or the noise of a heavily compressed file, lower `--clear` (more near-white goes clear); to keep pale parts of the product solid, lower `--solid` as well. The defaults (clear from 1.6% below white, solid 15% below) come from a hard, dark product on clean studio white; they are tighter than `s13`'s ranges, which cover paper shadow and glass.
- **The key is global, not a flood from the edges:** every near-white pixel goes clear, wherever it is. A light or silver product (a body near 220 comes out about three quarters opaque), white print or a bright highlight turns see-through too. Check those at 200%; if they go, the cut isn't clean.
- **Fall back only when the cut isn't clean:** hair, glass that the ground shows through, a light or silver product, white print that matters, a product the colour of its ground, or a ground that is not one flat colour. Then let the page take the photo's colour, or multiply a white-ground photo onto a light ground (`studies/s13-seat-the-picture.md`), and write on the card's risk line what the page loses (no layering, no moving parts). A flat ground that isn't white is keyed in code (`s13`, Route 3: key).

## 2. What each kind of image can do

| What the client has | Motion it supports (best first) | Technique |
|---|---|---|
| A video or a frame sequence of the subject (24+ frames) | Scroll-scrubbed film; the subject turning or opening as you scroll | `scroll-scrubbed.md` |
| A turntable: 8 or more angles, evenly spaced, same light | Drag or scroll to turn the product; an idle slow turn | `carousels-and-sliders.md` "turntable", `product-in-motion.md` §4 |
| A 3D model | Any angle, explode, re-colour, a camera that travels | `3d-and-webgl.md` |
| 2–7 poses of one subject, same light (front, three-quarter, side, folded) | The pose follows the scroll; out-then-in pose changes at each section; a guided tour | `product-in-motion.md` §6, §7; `transitions-between-states.md` §1 |
| One cut-out per variant, alike | The stage: switch with the whole page re-tinting, the product leaving and arriving, float, tilt toward the pointer, the contact shadow breathing | `sections/09` "The stage"; `transitions-between-states.md` §1, §9 |
| A photo with real moving parts (a slider, a hinge, a swivel, a lid), on a ground that cuts out cleanly | Cut it into parts and move them along their real paths: a parts rig. The slider extends, the cups turn on their pivots, the lid opens, each as one step of the story | `product-in-motion.md` §13 |
| One clean cut-out | Float and idle bob, tilt toward the pointer, the object that travels through the page, the name behind it, parts called out | `product-in-motion.md` §2, `pointer-reactive.md`, `ambient-and-loops.md` |
| A photo on one plain ground (white, a flat tint) | Cut it out to alpha first (§1b), then everything a cut-out can do, layered over the page. Keep the ground as the page colour, or multiply, only when the cut isn't clean (§1b) | as above; `sections/09` "When there are no cut-outs" |
| A photo in a scene | Depth parallax from a hand-made depth map; a slow push-in with a light sweep; a word that sits behind the subject if a clean mask can be cut | `pointer-reactive.md` (depth map), `3d-and-webgl.md` (cheaper rungs), `sections/03` |
| Several scene photos of one subject | Out-then-in scene changes; a pinned story with one photo per beat | `pinned-scenes-and-scroll-stories.md` |
| Small images only (subject under about 450px) | Motion around the image, not of it: colour, type, the page re-tinting, a selector. Never scale the image up | `transitions-between-states.md`, `text-reveals.md` |
| No images of the subject | Type, drawn diagrams or canvas scenes made from real facts; in idea mode, a drawn sample of the product, labelled as a sample | `drawn-object.md`, `text-reveals.md`, `3d-and-webgl.md` |

**Real parts, real paths.** A parts rig moves only mechanisms the product really has, only along the path the product really allows, and no further than it really goes. A buyer review or the spec backs each movement; write that source beside the part in the audit. This is the client's own photo moved the way the product moves, so the rule below allows it. Inventing a part, a movement the product can't make, or a range it doesn't have is a fake version, so the rule below forbids it.

**Never:** generate or animate a fake version of a real subject, make a turntable from too few angles (it reads as a slideshow), cross-fade two different poses (`transitions-between-states.md` §1), or scale an image beyond its source to make it the hero.

## 3. Write the audit

In `brief.md`, under "Motion from the images", one table:

| Images (ids or files) | What they can do | Best motion they support | What would make it better (to ask the owner for) |
|---|---|---|---|

Each plain-ground photo's row says whether it was cut out (the file written) or why not.

A photo with moving parts gets one row per part as well: the part, the path it moves along, and its source (review or spec).

Then one line: **the strongest motion the images support today**, and the technique file. The motion-led choice (`DIRECTIONS.md` §3) starts from that line. If the strongest motion needs something the client doesn't have, say so on the card's risk line and in the report's list for the owner: "a turntable of 24 angles", "a cut-out of each colour, same angle, at least 1000px tall".

## 4. Check it moved the subject

- Does the motion-led choice move **the subject's own images**, where the audit says they can move? Motion only in type and colour, when the images could have carried more, is a miss.
- Where the audit found real moving parts, does a choice move them (a parts rig), and is each movement backed by a review or the spec? (Also `DIRECTIONS.md` §3b item 7.)
- Is every moving image shown at or below its source size?
- Would the motion still read on a slow phone (`TOUCH.md` §7)? A turntable of 24 large frames is heavy: preload at phone width.
