# Restyle: the same site in another style

This file runs `/madewithtailor:design --restyle <existing-slug> --style <style> [--slug <new>]`. It makes a copy of a finished site and redesigns how it looks. The idea, the words, the facts and the motion stay.

`$T` and `$P` are set in `SKILL.md`. Below, `$O` is the original, `sites/<existing-slug>`, and `$S` is the copy.

**What stays:** the hero idea, the signature, the motion level, every animation with its trigger and scroll range, the scroll scenes, the section order, the facts and the words.

**What is designed again:** type, layout, shapes, borders, texture, colour, and how the moving object is drawn. **A new palette or font on the old layout is a failure**, not a restyle.

**Never write to `$O`.** Read it, and give every tool that looks at it an `--out` folder inside `$S`: `check.mjs` writes into the site it checks when there is none.

## Start

1. Check Node and the browser as `SKILL.md` "Start" step 1 says for `/madewithtailor:design`.
2. `node "$T/restyle.mjs" start "$O" --style <style>` (and `--slug <new>` if given). It makes `sites/<existing-slug>-<style>` with the facts, the brief and its motion map, the assets, `holds.json`, and a `design.json` that keeps the idea and the motion. It prints the folder: that is `$S`. The original's page, design and plan are in `$S/original/`, to read. If it stops (the folder exists, the style is unknown), say what it printed and stop. Never delete a folder to get past it.
3. Follow "The loop" in `steps/fast.md` with the blocks below in place of its own. The run starts at concept: there is no new research and there are no new facts. No question is asked and no agent is dispatched. Over time, never drop the lock, an animation or the comparison.

## concept

**Reads:** `$S/original/` (all of it), the motion map in `$S/brief.md`, `$S/facts.json`. `$P/styles/<style>.md`, all of it. `$P/TOUCH.md` §2.

1. **Write `$S/motion-lock.md` first, before any design or edit.** Look at the original move, at both widths, for every section:
   ```bash
   node "$T/look.mjs" "$O" --section <id>,<id> --motion --at 0,0.25,0.5,0.75,1 --widths 1440,390 --out "$S/check/restyle/look-original"
   ```
   For a pinned scene use `--at pin:0,0.25,0.5,0.75,1` in its own command. Then read its script. One row for **every** animation, small ones included (hover, press, loops, joins between sections):

   | id | section | trigger | what changes on screen | scroll range | touch | reduced motion | 1440 | 390 |
   |---|---|---|---|---|---|---|---|---|

   Fill every cell (`none` where there is none, with the reason). Leave `1440` and `390` as `not checked`; review fills them. `restyle.mjs compare` reads this table, so keep the column names.
2. **Design the look inside the style.** Write `$S/directions.md`: for type, layout, shapes and borders, texture and depth, colour, imagery, and the moving object, one line on the original and one on the copy, each taken from the style file's ranges. Name the style's slop tells this page must not have. The style must show with the colours and the words removed.
3. **The photo.** When an animation depends on its photo, keep that photo and restyle round it: its frame, crop, edge, treatment and what sits beside it.
4. **Fill `$S/design.json`:** the six `axes` (`motion_idea` is already there), `photo_use`, `colour_strategy` (calm unless the subject's own thing is colour, as `steps/fast.md` concept step 3c), `interaction`, and first drafts of `colors` and `type`. Leave the idea, the motion fields, `restyle_of` and `style_reason` as they are: `style_reason` is the owner's own command, so the style is allowed even when recent sites used it.
5. `node "$T/choices.mjs" log-draft "$S"`. The copy is logged under its own slug, and its original does not count as another site.

## tokens

As `steps/fast.md`, with the style file's ranges for colour and type. A brand in `facts.json` keeps its colours and face: the style then shows in layout, shapes and imagery.

## plan

Write `$S/plan.md` from `$S/original/plan.md`: the same sections, order, questions, facts, words and moments. Only the layout and the look of each row change. Keep the motion map in `$S/brief.md` and keep `$S/holds.json` as they are. Record N as `steps/fast.md` says.

## build

As `steps/fast.md`, with its quality floor. Take the animation code from `$S/original/index.html` and keep it where it still works: the loop, the triggers, the ranges, the easing and the reduced-motion switch. Write the markup, the CSS and the drawing of the moving object again for the new layout. Every section keeps its `data-section` id and the signature its `data-signature`.

## review

1. The check and its fixes, as `steps/fast.md` review step 1. Leave out its comparison with recent sites: the owner chose this style.
2. **Look at both.** Take the copy's sheets with the same `look.mjs` commands as the original's, into `$S/check/restyle/look-copy`, and once more without `--motion` for the reduced-motion versions. Put each pair side by side. In `motion-lock.md`, write `yes` under `1440` and `390` only for an animation you saw in the copy's frames at that width, with the same trigger and the same change; otherwise `no` and why.
3. **Is it a restyle?** With the colours and words removed, is the copy a different design from the original in layout, shapes and type? If not, it has failed: go back to the layout.
4. **Compare:** `node "$T/restyle.mjs" compare "$O" "$S"`. It measures both pages the same way at 1440 and fails on a lower moving share, a new still stretch, a changed motion field or section order, or a locked animation not marked `yes` at both widths. Touch scroll has no measured share, so 390 rests on the frames in step 2. Fix what it lists in the copy, never in the lock, the holds or the original, and run it once more.
5. **If it still fails, the restyle has failed.** The first line of `$S/report.md` is "Restyle failed", then each reason it printed. Keep the folder. Never call it done.
6. Finish as `steps/fast.md` review steps 2–6. The report also gives: the original's slug and the style; what was redesigned, part by part; the lock's rows; both moving shares; the photo kept, if one was; and that the original is unchanged.
