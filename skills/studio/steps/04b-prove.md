# Step 4b: Prove the picked design

Time box: 8 minutes. State step: `prove`. It runs once, after the pick, for the chosen design only.

`$T`, `$P` and `$S` are set in `SKILL.md`. Every agent dispatch below also starts with them as absolute paths (`SKILL.md`, "Dispatching an agent").

The owner picked from still previews. This step makes the chosen design move and measures it on a slow phone, so the plan and the build start from numbers, not hope. It records; it doesn't redesign.

## Reads

- `$S/design.json` (the picked choice), `$S/choices.json`, `$S/choices/critique.md`, `$S/brief.md`, `$S/facts.json`.
- `$P/MOTION.md` (principles, "Block moves", recipes A and G), `$P/TOUCH.md` §1–7.
- `$P/studies/s16-one-continuous-place.md` ("The still join", "Later joins: the moving join"), for the join.
- The style and motion files in `design.json`, and the studies on the picked card's `studies:` line in `$S/directions.md`.
- `$P/LESSONS.md` #9, #13, #15, #16, #31.

## Does

0. **A run that came through `think` already has it.** If `node "$T/state.mjs" show "$S"` shows `options` with `"measured": true`, the chosen preview `$S/choices/<id>.html` is live and measured. Read `$S/choices/measure/<id>/result.json` and `$S/choices/measure/<id>-join/result.json`, write `$S/prove.md` (step 5 below) from them, and record the step. Build nothing.

Every card was checked by the critic before the pick (`03b-directions-critique.md`), replaced cards included, so this step dispatches no critic.

**Steps 1 to 5 go to one `tailor:builder`, job `prove`**, so your own context stays free and small. Give it the picked choice's id, the paths this step reads (above) and steps 1 to 5 below. Run `node "$T/state.mjs" mark "$S" "prove <id> sent"` before the dispatch and `node "$T/state.mjs" mark "$S" "prove <id> back"` when it answers. Then read `$S/prove.md`, and record the step (Done when).

1. **Build the live preview** at `$S/choices/<id>-live.html`. Start from the still preview `$S/choices/<id>.html`, so what the owner picked is what moves. **The builder writes the live preview as HTML directly** (Write and Edit on that one file), never a script that generates it:
   - **The signature works and plays on its own** (`LESSONS.md` #9): an intro on load and an idle loop, then it carries on with scroll and pointer. It is written in code (a canvas, WebGL, CSS 3D or a pinned scroll stage), not fades. Mark it with `data-signature`.
   - **A modelled object** (`motion_files` has `motion/modelled-object.md`) is modelled here, before anything else, so the plan starts from the real thing. This step may then take 15 minutes; `overTime` is expected. Build the parts, the three views and the light, then look at the whole object, the air and the rows with `look.mjs --motion --webgl` before writing the join. If after two looks it still reads as a toy, or the library can't be fetched, say so in `prove.md` and build it as a drawn object, starting whole.
   - **A place tour** (`motion_files` has `motion/place-tour.md`) or **a changeable object** (`motion/changeable-object.md`) is modelled here, with the place kit (`$T/../kit/place/README.md`). Prove the hardest part first: for a tour, the whole site in its light, one stretch at eye height and one furnished room; for an object, its parts list run through every main choice, and two of them drawn. This step may take an hour; `overTime` is expected. Run `node "$T/tour.mjs" "$S"` only once the tour is in `index.html`; before that, look with `look.mjs --motion --webgl`, each time beside photographs (`$P/motion/realistic-3d-model.md`, technique 17). If after three rounds of looking it still reads as a toy, say so in `prove.md` and take the card's stills or another motion file.
   - **One join** into a second block, built with the choice's `block_moves`: its moving join and at least one entering block, real content from `facts.json` in both. Mark the entering block with `data-join` and a `data-section` id, so step 3 can measure it by that id.
   - **Write it in the shell's form**, so the build can copy it as it is (`06-build.md`, wave 1; `agents/builder.md`, "The shell"): the one `requestAnimationFrame` loop (`MOTION.md` recipe A), the `Tailor` hook (`Tailor.add({ read, write })`) and the shared constants in one inline `<script>` in `<head>`; the signature between `<!-- section:<id> -->` and `<!-- /section:<id> -->`, on an element with `data-section`, with its own `<style>` and `<script>` inside, calling `Tailor.add`; and the join block in its own markers the same way. Reduced motion parks the scene in its most explanatory frame (recipe G). Content is in the HTML; script only enhances it (`LESSONS.md` #13).
   - **A phone version**, not a squeezed desktop (`TOUCH.md`): the viewport meta, touch versions of any hover.
   - **Its favicon, inline:** keep the still preview's `<link rel="icon" href="data:image/svg+xml,…">` (the picked design's own); the shell job writes it out to `assets/favicon.svg`.
   - A stage follows `$P/sections/09-product-showcase-and-commerce.md` "Build it to spec" 1–6. A card that names a study is built from that study's Craft, Phone and Reduced motion sections. The motion-led choice moves the subject's own images as the brief's audit says they can, never above source size.
   - Real copy from `facts.json`, quoted; idea-mode samples labelled; missing facts left out. The tokens as CSS custom properties. One self-contained file; any image sits in `$S/choices/`.

2. **Syntax gate** (`LESSONS.md` #16): the gate in `06-build.md` ("The syntax gate") on `$S/choices/<id>-live.html`. Then look at it once with `node "$T/look.mjs" "$S/choices/<id>-live.html"` (every width at once) and fix what is broken in the layout.

3. **Measure once each, on a slow phone** (`LESSONS.md` #15): the signature, then the join. `--file` checks the preview in place, with the site's `facts.json`; no copy folder.
   ```bash
   node "$T/check.mjs" "$S" --file "$S/choices/<id>-live.html" --only "fps,script errors" --out "$S/choices/measure/<id>"
   node "$T/check.mjs" "$S" --file "$S/choices/<id>-live.html" --only "fps,script errors" --section <join id> --out "$S/choices/measure/<id>-join"
   ```
   `<join id>` is the `data-section` id of the `[data-join]` block. Without `--section` the check wheels through the `data-signature` scene; with it, through that block. Read only the `slow phone` lines and any `script error` in each `result.json`. Keep `script errors` in `--only`: the check collects errors on every page it opens, but lists them only when that check is asked for.

   **When the signature is WebGL,** those numbers are its fallback's. Also run `node "$T/check.mjs" "$S" --file "$S/choices/<id>-live.html" --only webgl --out "$S/choices/measure/<id>-webgl"`, and copy its lines into `prove.md`: whether the scene drew, how long it took at each size, and that it is untimed on a real phone.

4. **Measure once, fix at most once.** Headless rendering is software-only and pessimistic: record the numbers, don't redesign to them. If a `script error` shows, the numbers don't count: make one fix, then run both measures again (the signature's and the join's) and stop. If a script error is still there, `prove.md` records "no number: script error <message>", and its degrade line says the build must take the reduced-motion version on a slow phone until it is fixed. Never a third measure, and never a script that builds or tunes the preview.

5. **Write `$S/prove.md`:**
   - the preview file, and whether the card is marked `unchecked` in `choices.json`;
   - the signature: frames per second with motion and with reduced motion, and whether it fell under the check's floor (24 fps);
   - the join: the same two numbers;
   - **how it degrades** when a number is under about 30 fps with motion (for example "on a slow phone the scene drops to a still frame of the belt halfway through and moves only on scroll");
   - any risk from the critique of the picked card (`critique.md`, its last section) the plan must answer.

## Writes

- `$S/choices/<id>-live.html` (the builder); `$S/choices/measure/<id>/` and `$S/choices/measure/<id>-join/` (the two measures).
- `$S/prove.md` (the builder).

## Done when

- `prove.md` holds the signature's and the join's slow-phone numbers and, where one is slow, how the page degrades.
- The live preview passes the syntax gate and was measured without a script error, or `prove.md` records "no number: script error" and its reduced-motion degrade line (or, from a `think` run, the numbers were copied).
- Then: `node "$T/state.mjs" done "$S" prove`.
