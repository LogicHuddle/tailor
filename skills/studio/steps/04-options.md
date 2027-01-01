# Step 4: Options and the pick

This file covers three state steps:

| Part | State step | Time box |
|---|---|---|
| A. Tokens for each choice | `tokens` | 30 minutes |
| B, quick. Still previews (modes `full` and `think-quick`) | `options` | 15 minutes, then the first half of C |
| B. Live previews, measured on a slow phone (mode `think` only) | `options` | 40 minutes, shared with the first half of C |
| C. Render, then the one question | `options`, then `pick` | `pick` has no box: it waits for the owner |

A full run picks from still previews and proves only the picked design after the pick (`04b-prove.md`, state step `prove`). Live, measured previews of every choice before the pick are the `think` level, for judging motion before choosing.

`$T`, `$P` and `$S` are set in `SKILL.md`.

## Reads

- `$S/choices.json`, `$S/brief.md`, `$S/facts.json`, `$S/choices/critique.md`.
- `$P/COLOR.md`, `$P/TYPE.md`, `$P/MOTION.md` (principles, the interaction layer, "Block moves", recipes A and G), `$P/TOUCH.md` §1–7.
- `$P/studies/s16-one-continuous-place.md` ("The still join", "Later joins: the moving join"), for each preview's join.
- The style and motion files each choice names, and the studies on each card's `studies:` line in `directions.md` (under `$P/studies/`).
- `$P/LESSONS.md` #9, #13, #15, #16, #31.

## Does

### Part A: tokens (state step `tokens`)

For each shown choice (the `shortlist` in `choices.json`; benched cards get no tokens), in `choices.json`:

1. **Colour** by `COLOR.md`: brand first (step 0), roles before colours (step 2), designed in OKLCH (step 3), light or dark from where visitors read it (step 4), checked against the clichés (step 5). Keep `ground`, `ink`, `accent` and `carrier`, and add the roles the page needs (for example `ink-2`, `surface`, `accent-text`, `on-accent`).
2. **Prove it** (`COLOR.md` step 6): `node "$T/palette.mjs" ground=#… ink=#… accent=#… …`. Every text pair reaches 4.5:1 (3:1 for large text); UI parts and focus rings 3:1. Fix the colours until it does. Save the output to `$S/choices/palette-<id>.txt`. The tool exits 1 when any pair misses its target: 4.5 for text roles (ink, text, on-, pencil, -text), 3 for other roles such as accent and ui; decorative roles (rule, border, mark) have none. Each `on-X` role is checked on `X`, the colour it sits on (`on-accent` on `accent`); every other role on the grounds. `--help` lists the options.
3. **Type** by `TYPE.md`: the brand face if there is one; otherwise from the subject's vernacular, avoiding the faces in "Choosing" 3 and 3b and the display faces the last five other sites in the directions log used. Write `type.display`, `type.body`, `type.mono` (only for real code or data) and `type.scale`.
4. **Motion range** by `MOTION.md` and the choice's motion files: `dials.motion`, `motion` (`cinematic` for the recommended choice unless `quiet_reason` is set), `interaction` (`crisp`, `soft` or `playful`), the techniques on the card, and its `block_moves` from step 3, kept unless the critique changed them.

Until `options` builds the previews, `choices.mjs validate` reports them as missing. That is expected.

You may start this part while the directions critic runs (`03b-directions-critique.md` step 1), since the critic needs no tokens. When the critique replaces a card, redo the tokens for that card only. Record `tokens` after `directions-critique` is recorded: the state tool keeps the order.

Then `node "$T/state.mjs" done "$S" tokens`.

### Part B, quick (modes `full` and `think-quick`; state step `options`)

Use this in place of Part B unless the run is in mode `think`. Time box: 15 minutes. **Write the three previews yourself**, one after another; don't dispatch builder agents for them. An agent starting cold spends most of its time reading its role and the playbook, and a still preview needs neither.

1. **Build one still preview per shown choice** (the three in `shortlist`) at `$S/choices/<id>.html`: the first viewport at 1440 and at 390, with the real copy from `facts.json` and the choice's proven tokens (Part A) as CSS custom properties.
2. **Draw the signature in its most explanatory frame** (`MOTION.md` recipe G), as a still. A drawn object shows its end state (`$P/motion/drawn-object.md` §2). A modelled object (`$P/motion/modelled-object.md`) is not modelled yet: draw it whole and large, as the first screen will be, at its real place and size, with one small second frame of its parts laid out, and say in `risk` that the preview is a sketch of a 3D object. A place tour (`$P/motion/place-tour.md`) is drawn as its opening view, the whole place in its best light, with one small second frame inside a room, and says the same in `risk`. A changeable object (`$P/motion/changeable-object.md`) is drawn finished, with its picker and price beside it.
3. **No loop, no join and no measuring.** Don't run `check.mjs` on a preview.
4. Put `<meta name="tailor-preview" content="quick">` in each preview's `<head>`, and its own design's favicon: `<link rel="icon" href="data:image/svg+xml,…">`, an SVG of that design's mark in its tokens (one or two shapes, legible at 16px), inline because a preview is one file.
5. Leave "Slow phone: not measured" out of `risk`: `choices.mjs render` and the board add it. `risk` names the real risks only.
6. The page must load without a script error: run the syntax gate in `06-build.md` ("The syntax gate") if it has any script.
7. Then go to the first half of Part C. Record `options` with `node "$T/state.mjs" done "$S" options '{"measured":false}'`. In `think-quick` the run stops there; in `full` it goes on to the pick, and the picked design is made live and measured in `prove`.

### Part B: live previews, measured on a slow phone (mode `think`; state step `options`)

Only in mode `think`. In `full` and `think-quick`, use Part B, quick. A full run does this for the picked design only, after the pick (`04b-prove.md`).

1. **Build one preview per choice** at `$S/choices/<id>.html` (`DIRECTIONS.md` §4): the first screen plus one join into a second block, with the signature element working.
   - **The join** is built with the choice's `block_moves`: its moving join and at least one entering block, so the picker sees how the page moves from one block to the next, not only the hero. Real content from `facts.json` in both blocks. Mark the entering block with `data-join` and a `data-section` id, so step 3 can measure it by that id. The picking page lets the preview scroll, so the join has to work under a real wheel and touch.
   - Real copy from `facts.json`, quoted. In idea mode, samples are labelled as samples on the screen. Missing facts are left out, never filled.
   - The choice's tokens as CSS custom properties.
   - Its own favicon, inline: `<link rel="icon" href="data:image/svg+xml,…">`, an SVG of the choice's mark or signature motif in its tokens, legible at 16px (a preview is one file, so the icon is a `data:` URI).
   - **It plays on its own** (`LESSONS.md` #9): an intro on load and an idle loop, then it carries on with scroll and pointer. A preview that moves only on scroll looks dead inside the picking page. The signature is written in code (a canvas, WebGL, CSS 3D or a pinned scroll stage), not fades.
   - One `requestAnimationFrame` loop (`MOTION.md` recipe A). Reduced motion parks the scene in its most explanatory frame (recipe G). Content is in the HTML; script only enhances it (`LESSONS.md` #13).
   - A phone version, not a squeezed desktop (`TOUCH.md`): `<meta name="viewport" content="width=device-width, initial-scale=1">`, touch versions of any hover.
   - **A stage choice** follows the stage composition (`$P/sections/09-product-showcase-and-commerce.md`, "Build it to spec" 1–6): product centred and large, name behind or around it, selector under it, price and buy in the frame, the intro and the switch working.
   - **A choice that names a study** is built from that study's Craft, Phone and Reduced motion sections, starting at its starting values, not from memory. A value can move along its range only for a reason written on the card (`studies/README.md`, "Using starting values"). Nothing in the study's "Don't take" comes across (`LESSONS.md` #31).
   - **The motion-led choice** moves the subject's own images as the brief's "Motion from the images" says they can, never above source size.
   - Mark the signature element with `data-signature`, so the slow-phone check scrolls through it.
   - One self-contained file: inline CSS and script. If it needs an image, put it in `$S/choices/`.
2. **Syntax gate** after writing or changing a preview's script (`LESSONS.md` #16). Run the gate in `06-build.md` ("The syntax gate") on the preview file. A measurement taken with a script error doesn't count.
3. **Measure each preview once each on a slow phone** (`LESSONS.md` #15): the signature, then the join. `--file` checks the preview in place, with the site's `facts.json`; no copy folder.
   ```bash
   node "$T/check.mjs" "$S" --file "$S/choices/<id>.html" --only "fps,script errors" --out "$S/choices/measure/<id>"
   node "$T/check.mjs" "$S" --file "$S/choices/<id>.html" --only "fps,script errors" --section <join id> --out "$S/choices/measure/<id>-join"
   ```
   `<join id>` is the `data-section` id of the `[data-join]` block. Without `--section` the check wheels through the `data-signature` scene; with it, through that block. Keep `script errors` in `--only`: the check collects errors on every page it opens, but lists them only when that check is asked for. Read each `result.json`:
   - the `slow phone` line in `notes` gives frames per second with motion and with reduced motion (390×844, 4× CPU throttle, real wheel input);
   - a `slow phone` line in `warnings` means it fell below the check's floor (24 fps);
   - any `script error` problem means the numbers don't count: fix the preview and measure again.
4. **A preview under about 30 fps** with motion says how it will degrade, on its card in `directions.md` and in the choice's `risk`, which records both numbers, the signature's and the join's (for example "On a slow phone the scene drops to a still frame of the belt halfway through and moves only on scroll"). Headless rendering is software-only and pessimistic: record the numbers, don't redesign to them.

### Part C: render, then the one question

**First half (still `options`):**

1. `node "$T/choices.mjs" validate "$S"`: no problems. Fix each warning, or say in the card why it stays.
2. `node "$T/choices.mjs" render "$S"`: in a think mode, skip this step (the loop in `SKILL.md` renders when it stops, and fixes preview faults there). Otherwise it writes `$S/choices/index.html`, every preview at desktop and phone size, with `why_these` on top, and `$S/choices/preview-check.json`.
2b. **Fix the preview faults** (`DIRECTIONS.md` §4c). Read `$S/choices/preview-check.json`. For each fault (a page wider than the phone, a missing or empty h1, placeholder text, a number not in `facts.json`), fix that preview and run `render` again, until the file lists none. A number that is real but is not a fact (a year, a model number) and must show stays: add it to `allowed_numbers` in `facts.json` (`06-build.md`, the shell), rather than taking it out. `validate` counts each fault as a problem. Without Chrome there is no file: say so in the report.
3. Record `options`: `node "$T/state.mjs" done "$S" options '{"measured":false}'` in `full` and `think-quick` (still previews); `'{"measured":true}'` in `think`. In `think-quick` and `think` the run stops here and `SKILL.md`'s loop opens the choices page: skip the second half.

**Second half (state step `pick`):** the only question the owner is ever asked.

1. Run `node "$T/choices.mjs" render "$S"` again (the mode is now full, so the pick buttons come back; after a think run the page on disk has none). Then open `$S/choices/index.html` in the browser: `open` on macOS, `xdg-open` on Linux, `start ""` on Windows.
2. Ask once, in one message: which choice should be built? List the three shown choices by name, the recommended one first and marked as recommended, each with its thesis in one line.
3. If the run can't get an answer (it runs unattended, or nobody is there to reply), take the recommended choice. Write "Picked by default: the run was unattended" in `$S/choices/critique.md` under "Pick", so the report can say so.
4. `node "$T/choices.mjs" pick "$S" <id>`: writes `design.json`, and replaces this site's offered rows in `sites/DIRECTIONS-LOG.md` with one `picked` row.
5. `node "$T/state.mjs" done "$S" pick`.

Next is `prove` (`04b-prove.md`): the picked design, made live and measured. After this, ask the owner nothing. A change of mind is a new pick, not an edit during the build (`DIRECTIONS.md` §4c).

## Writes

- Part A: tokens inside `$S/choices.json`; `$S/choices/palette-<id>.txt`.
- Part B, quick: `$S/choices/<id>.html` for each choice, still.
- Part B (think): `$S/choices/<id>.html` for each choice, live; `$S/choices/measure/<id>/result.json` and its screenshots.
- Part C: `$S/choices/index.html` and `$S/choices/preview-check.json`; then `$S/design.json` and the picked row in the log.

## Done when

- **tokens:** every choice has proved colours (every text pair 4.5:1, large text and UI 3:1), its type, and its motion range.
- **options:** in `full` and `think-quick`, every preview is a still that loads with no script error, `validate` has no problems and `options` is recorded `{"measured":false}`; in `full`, `choices/index.html` is rendered and `choices/preview-check.json` lists no faults, and in `think-quick` the loop renders it when the run stops and fixes any fault. In `think`, every preview plays on its own, passes the syntax gate and has slow-phone numbers on record; a slow one says how it degrades.
- **pick:** the owner picked, or the recommended choice was taken because the run was unattended and that is written down; `design.json` exists.
