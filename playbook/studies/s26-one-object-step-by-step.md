# s26: one object, used step by step, its real parts moving and each step named by hand

Drawn from a private worked example that is not included here. `LESSONS.md` #34 is the lesson it taught.

## 1. The idea

The visitor watches one real product being used, a step at a time, with its real parts moving and a handwritten note naming each step, so by the buy card they know what owning it is like.

## 2. How the parts fit

- **The cut-out.** Every white-ground photo is keyed to transparency before anything else. Without it, nothing can pass behind the product, the lines and notes sit in a white box, and no part can be separated.
- **The parts rig.** One photo is cut at the line where its real parts separate; the parts move along their real paths (a slider extends, the cups swivel). Without it, the fit step is a still photo and a sentence.
- **The steps.** Each section is one step of use, in the order a buyer uses the product, ending on the buy card. Without them the page falls back to one block per question and the product is just shown again in each.
- **The buyers' words as beats.** Each step's line is a review fact in the buyer's words. Without them the steps read as feature headings.
- **The notes.** A short handwritten note with a computed arrow names each step on the product. Without them the visitor has to read the copy to know what moved.
- **One playhead.** A single damped scroll value drives every part, note, fade and the buy card. Without it, steps drift apart and scrolling back doesn't undo them.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Cut out to alpha, never place with multiply | Multiply leaves one rectangle that only darkens what is under it; a cut-out can be layered, cut and moved. |
| Cut where the real part separates | The seam hides in the product's own join, so the moved part looks like the product, not a slice. |
| Overlap the pieces by a pixel at the seam | Two pieces that only touch show a hairline of page when scaled. |
| Extend a slider by stretching a thin strip of its own shaft | The new length is the shaft's own pixels, so colour and shine match; nothing is painted. |
| Shear the strip along the shaft's slope | A slanted shaft stretched straight down bends at the seam. |
| Rotate parts about the point they really turn about, mirrored per side (for cups on a headband, where each shaft crosses the cut) | A swivel about any other point slides the part off its hinge. |
| Move only what a review or the spec says moves, only as far | The movement is a fact the buyer can check, so it can't be a fake. |
| Every value from one damped scroll playhead | Steps can't drift apart; scrolling back plays them backwards. |
| One note at a time, each with its own offset and arrow | One note reads as a hand marking a photo; several read as a diagram. Per-note placement keeps notes off controls and copy. |
| The buy card after the last step, with price and colours | The buyer reaches the price having seen the product used, which answers "is it worth it" first. |

## 4. Craft

**Prep**
- Key each white-ground photo with `engine/tools/cutout.mjs`: clear at 251 on the brightest channel, solid at 213, white taken out of the edges. `--fade-bottom` for a close-up whose subject runs off the bottom edge.
- Keep the 1500px square sources; write every point in photo pixels and convert through one box (offset and scale).

**The rig** (`motion/product-in-motion.md` §13)
- Cut at 44% of the photo's height, across both slider shafts; a 14px strip (about 1% of the height) under the cut; 1px seam overlap (the strip drawn 0.6px taller).
- Shaft slopes 0.22–0.25, measured per side; extension up to 44 photo px (about 3%), then back by 55% for "tighten to fit". Larger ranges are untested: check the strip by eye.
- Cup swivel ±3.2° as one out-and-back arc during the fit step.
- The contact shadow drops with the extension.

**The playhead**
- Scroll in screen heights, damped with `k` = 8 (`1 − e^(−8·dt)`), snapped within 0.0005.
- Each step's section 180–260% of the screen's height, pinned. Timings in screens of scroll from the section's top: extend 0.05–0.5, tighten 0.68–1.05, swivel 0.48–1.0.
- Redraw only when the playhead or the size changes.

**The notes** (`motion/product-in-motion.md` §14)
- A handwritten face at `max(22px, 36 × min(100vw/1440, 100vh/900))`, tilted −5°, in the accent's text colour.
- Default offset 70px left and 50px above the anchor; a note near a control gets its own (90px left, 200px above).
- Arrow: 2.2px stroke, a cubic from just past the words to the anchor, head strokes 6px wide and 11px back.
- Fade over 0.12 of a screen at each end of the step, with gaps so two notes never overlap.

**The story**
- Steps from reviews in use order: folded (it travels), fit (extend, then tighten), quiet (the noise canceling at work), control (one button, which the visitor can press), finishes (the colours swap in a strip), then the buy card with price, M.R.P. and colour chips.
- Background lines that carry the "noise" step settle flat as the quiet step plays: the explaining moment drawn around the product, not on it.

## 5. Phone

- The stage takes the top two thirds of the screen, the product up to 106% of its width; the copy and heading sit below on the ground.
- Notes sit 60px higher, their top at least 76px down (under a 64px bar), never on the copy; notes never wrap.
- The buy card becomes a sheet docked to the foot, 12px from the edges, with chips that still reach 44px.

## 6. Reduced motion

The rule (the worked example doesn't do this yet: there, reduced motion only drops the damping, so parts still follow the scroll and notes still fade):


- Each step jumps to its end state (extended then tightened, cups at rest, the quiet field flat) with no tween and no damping.
- Each note shows at its step, at its end-state position, with no fade.
- The control still works; the buy card appears without its rise.

## 7. Use it when / not when

**Suits:** one-product-variants (a single product with steps of use the photos can show, the native case); range (rarely: one hero item told this way before the range); service (a real kit or device the client hands over and the customer uses).

**Not when:** no steps of use worth showing (a gift card, a print); photos that don't show the moving parts or their paths; a ground that won't cut out cleanly (hair, glass, a product the colour of its ground); no reviews or spec that back the movements; a buyer who needs to compare specs fast (a table serves better).

## 8. Don't take

No product, photos, palette, fonts, lined-paper ground, words, notes or step names from the worked example. Take the order (cut out, rig the real parts, step through use, note each step, buy at the end) and the craft numbers with their reasons. The handwriting face, the ground and every word come from the new site's own tokens and facts.

## 9. Library links

- `motion/from-the-images.md` (§1b prep, the parts-rig row, real parts on real paths)
- `motion/product-in-motion.md` (§13 the parts rig, §14 a handwritten note per step)
- `sections/08-how-it-works.md` (One product, posed per step; steps of use)
- `sections/09-product-showcase-and-commerce.md` (When there are no cut-outs)
- `motion/pinned-scenes-and-scroll-stories.md` (pinned steps on one stage)
