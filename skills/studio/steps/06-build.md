# Step 6: Build

Time box: 20 minutes for the whole build. State step: `build`. `state.mjs next` gives the first section not yet built (`section`, 1 to N in plan order) and the number of sections (`sections`).

The build is one pass over the whole page, with no reviewers, in two waves. Wave 1: one builder writes the shell and the signature section. Wave 2: one builder per remaining section, all at once, each in its own file. Then the files are joined and checked once. Polish reviews the whole site afterwards, in up to 3 rounds (`07-polish.md`).

**Time you can see.** Before each dispatch run `node "$T/state.mjs" mark "$S" "<job> <ids> sent"`, and when its answer comes back `node "$T/state.mjs" mark "$S" "<job> <ids> back"` (for example `"shell tide sent"`, `"sections how,proof back"`). Mark the build check the same way (`"check build sent"`, `"check build back"`).

`$T`, `$P` and `$S` are set in `SKILL.md`. Every agent dispatch below also starts with them as absolute paths (`SKILL.md`, "Dispatching an agent").

**A kept draft** (`next` prints `"draft": "kept"`): the page already exists. Follow `kept-draft.md`, "build"; the resume rules below are not for it.

## Reads

- `$S/plan.md` (each section's row with its Block move cell, sketch and motion map line, and the Joins table with its join values and glide line), `$S/design.json` (the tokens and `block_moves`), `$S/holds.json` (the card values the build may not shrink), `$S/facts.json`.
- The named library files for each section: its `sections/` file and row, its `motion/` file, and the style files in `design.json`.
- `$S/check/build/notes.md`, the shell's build notes, and every file in `$S/check/build/notes/` (one per wave 2 builder), if they exist.
- `$S/build/` after wave 1: `shell.html` and `blocks/<id>.html`, written by `blocks.mjs split`.
- `$S/prove.md` and the live preview it names (`$S/choices/<id>-live.html`, or `$S/choices/<id>.html` after a `think` run), for the signature section: start from that working code, and keep the degrade path `prove.md` records for a slow phone.
- `$P/LESSONS.md` #5, #6, #11, #13, #16, #27, #32.
- `$P/MOTION.md` "Block moves" and recipe J, and `$P/studies/s16-one-continuous-place.md` ("The still join", "Later joins: the moving join", §5 Phone, §6 Reduced motion), for the shell and every join.
- Only if `design.json` has a `thread`: `$P/studies/s16-one-continuous-place.md` "The thread" and the plan's thread row in the motion map, for the line from the signature's last lit point to the one action. Without a `thread`, build no line. Mark the line's element `data-thread` and draw it by an SVG stroke dash, a `clip-path: inset()` or a `scaleY`/height change, so the check can measure its tip.

## Does

**Where the page lives.** Wave 1 writes `$S/index.html` directly. Then `blocks.mjs split` copies it into `$S/build/shell.html` and one file per section, `$S/build/blocks/<id>.html`. From then until the join, the files in `$S/build/` are the page: builders write only their own block file, and only `blocks.mjs join` writes `index.html`. After the join, `index.html` is the page again; polish splits it again before each fix wave (`07-polish.md`).

**On a resume.** If `$S/build/shell.html` exists, wave 1 is done: go to wave 2 and build every section whose block file is empty. If `index.html` exists but `build/shell.html` doesn't, wave 1 is done only if `index.html` holds a section marker for every plan section (`grep -c '<!-- section:' $S/index.html` equals N): then run the syntax gate and `split`, and go to wave 2. Otherwise wave 1 didn't finish: dispatch the shell job again. It starts from the `cp` again and overwrites `index.html`.

### Wave 1: the shell and the signature section

One `madewithtailor:builder` dispatch, job `shell`, copies the preview to `$S/index.html`, then adds the shell around its signature section, which sits in its marked block. The signature goes first because the other sections lean on it: its constants, the thread's start, the join below it. Give the builder what a wave 2 builder gets for that one section (below), plus the paths of `$S/prove.md` and the live preview it names.

**The shell starts from the proven preview.** The job's first action is `cp` of that live preview (`$S/choices/<id>-live.html`, or `$S/choices/<id>.html` after a `think` run) to `$S/index.html`. It keeps the signature's code as it is (constants, loop, degrade path) and adds the shell around it: a block region for every plan section, in plan order, with the signature inside its own marked block; the remaining tokens; nav; footer; and `contrast_pairs`. Block markers are `<!-- section:<id> -->` and `<!-- /section:<id> -->`, the ones `blocks.mjs` reads. The proven preview is written in this form (`04b-prove.md`), so the markers are there; if one has none, the builder adds them around the signature's lines and never rewrites the signature to do so. After the `cp`, the builder also moves (copies) every image or other asset the preview uses from `$S/choices/` into `$S/assets/` and points its `src` and `url()` paths there (the export ships only `assets/`), writes the preview's inline `data:image/svg+xml` favicon out to `$S/assets/favicon.svg` and points its `<link rel="icon">` there (`assets/favicon.svg`), and deletes the preview-only `<meta name="tailor-preview">` tag. The signature's markup goes inside its own markers as it is. Every other part of the preview that isn't the signature (its own join or demo blocks, placeholder sections) is deleted or becomes an empty marked block for a planned section. The preview's loop, hook and constants move to the `<head>` where the shell rule below puts them, as they are, not rewritten. Script that is only the signature's stays with it, inside its block, as the shell rule allows. The builder writes the page with Write and Edit, never as scratch pieces joined by a script.

The shell is:

- `<html lang>`, title, description, `theme-color`, the viewport meta, the fonts (`TYPE.md`, "Loading fonts"), and the favicon: an SVG drawn for this design (its mark or the signature's motif, in its tokens, one or two shapes, legible at 16px), at `assets/favicon.svg`, linked `<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">`;
- the tokens from `design.json` as CSS custom properties on `:root`, and the interaction layer base (`MOTION.md` recipe H), `:focus-visible` styles and a skip link;
- the one `requestAnimationFrame` loop and the reduced-motion switch (`MOTION.md` recipes A and G), which every section's moment joins. The hook sections call (`Tailor.add`), the loop and every other shell script go in an inline script in `<head>`, and the shell styles in `<head>` too: a section's script runs as the page is read, and must find the hook already there. In `<body>`, a script or style goes only inside a section's marked block; the export refuses one anywhere else;
- **the page scroll glide** (`MOTION.md` recipe J) when the plan's glide line says `on`: the window's own scroll stays the source of truth, never a transformed wrapper; on only with `(hover: hover) and (pointer: fine)` and motion allowed; off on touch, under reduced motion and with no script. It runs in the one loop, and recipe A's scroll lerp steps aside while it is on ("Don't smooth twice");
- **this site's block-move helpers**, one per move in `design.json` `block_moves`, written for this site, not imported from another site or a library (`MOTION.md` "Block moves"): each reads one progress from the scroll position, runs back when the visitor scrolls back, joins the one loop, and uses the set's one easing and direction and the join values under the plan's Joins table. Content is visible by default: the moves switch on by a marker set before first paint when motion is allowed, so with no script and under reduced motion every join is its still join (s16, §6);
- **the thread** (s16 "The thread"), only if `design.json` has a `thread`: built by the shell, since it crosses every join. One 2px line marked `data-thread` and `aria-hidden`, drawn by an SVG stroke dash, a `clip-path: inset()` or a `scaleY`/height change in the one loop, from the `data-thread-from` element (the signature's last lit point) to the `data-thread-to` one action, which the sections mark; drawn whole with no script and under reduced motion;
- one empty marked block per section, in plan order:
  ```html
  <!-- section:<id> -->
  <!-- /section:<id> -->
  ```

The builder starts `$S/check/build/notes.md` (make `$S/check/build/` if needed) with what later sections need from the shell and the signature: the phone and short-landscape breakpoints as written in the CSS, the skip link's target id, the loop hook's name, the block-move helpers' names and how a section calls them, the join values, the signature's constants and any shared constants. Wave 2 builders read it as it stands after wave 1.

The shell dispatch asks the builder to add the token pairs that carry text to `facts.json` as `contrast_pairs` (for example `["--ink", "--ground"]`, with `"large"` as a third item for large-text-only pairs), so the check proves them on the page. The builder may change no other part of `facts.json`: when it names a number that is not a fact but must show (a footer year), add it to `allowed_numbers` in `facts.json` yourself. The site reviewer in polish checks the shell (`madewithtailor:reviewer`, mode `site`).

When it comes back:

1. **Syntax gate** (below) on `$S/index.html` (`LESSONS.md` #16). If it fails, send the error straight back to the same builder, and run the gate again.
2. **Split:** `node "$T/blocks.mjs" split "$S"`. If it refuses, it names the broken marker: send that back to the builder, then split again.
3. **Record:** only if the signature is section 1 in plan order, `node "$T/state.mjs" built "$S" 1`. Otherwise record nothing now; wave 2 records the whole build.

### Wave 2: every other section, at once

Take every section except the signature, in plan order. Each section's `<id>` is the section id in its row of the page plan in `plan.md`.

- **Up to 6 sections:** one builder each.
- **More than 6:** never more than 6 builders at once. Pair neighbouring sections in one builder until there are 6, starting from the bottom of the page (the last section and the one above it, then the next two up). The join inside a pair then has one owner. For example, 7 sections left make 5 single builders and one pair. Past 12, pairs can't get down to 6: group neighbouring sections in threes the same way, from the bottom.

Dispatch every builder in the same message, so they all run at once. This is one wave: never wait for one builder before sending the next. Each `madewithtailor:builder` dispatch, job `sections`, gets:

- for each of its sections: its id and plan row (with its Block move cell, sketch and motion map line), the Joins table rows for its join with the section above and with the section below, the paths of its `sections/` file (and the row), its `motion/` file and any study its Study cell names;
- the tokens, `block_moves` and `thread` from `design.json`, and, if there is a `thread`, the plan's thread row from the motion map (the shell builds the line; the signature marks its start `data-thread-from`, the section with the one action marks its end `data-thread-to`);
- the paths of `holds.json`, the style files, `facts.json`, `$S/check/build/notes.md` and its own block files, `$S/build/blocks/<id>.html`;
- its notes file, `$S/check/build/notes/<id>.md` (for a pair, the first id), and its syntax folder, `$S/check/.syntax/<id>/`.

Each builder writes only its own block files. It never runs `join` and never writes `index.html`. Each section's styles and script go inside its block and join the shell's one loop. It follows:

   - **content in the HTML, script only enhancing it** (`LESSONS.md` #13): every word of the section is in the markup; scenes copy what is already on the page; with motion on, the readable version stays reachable by screen readers (visually hidden, never `display:none`);
   - facts quoted from `facts.json`, in the client's words (`LESSONS.md` #5); samples labelled as samples on the page; missing facts left out; no invented numbers in artefacts (`LESSONS.md` #6);
   - **copy is labelled** (only when the run has a format other than `single`; always safe to do): every piece of visible copy carries `data-copy="<section>.<key>"` on its element, with the section id from the marker and a key of `a-z`, `0-9` and `_` segments joined by dots. A value holds inline markup only (`strong em b i a br span small sup sub abbr s q cite time code`). Copy in an attribute gets `data-copy-<attr>` (`alt`, `aria-label`, `title`, `placeholder`, `content`, `value`, `href`). Copy outside every section uses `site.*`. Copy a script needs goes in `<script type="application/json" data-copy-json="<section>.<key>">`, never in a string in the script. In wave 2, `node "$T/check.mjs" "$S" --file "$S/preview-<id>.html" --only copy --out "$S/check/only/<id>"` lists what is unlabelled (static, no browser); in wave 1, `node "$T/check.mjs" "$S" --only copy`:
     ```html
     <h1 data-copy="hero.title">Unfold the quiet</h1>
     <img src="assets/front.png" data-copy-alt="hero.photo_alt" alt="Front view">
     <a data-copy="buy.label" data-copy-href="buy.url" href="https://example.com">Buy now</a>
     <script type="application/json" data-copy-json="noise.words">["snoring in trains","honking"]</script>
     ```
   - **scripts start at once**: a script that waits for `load` checks `document.readyState === 'complete'` first, and one that waits for `DOMContentLoaded` checks `document.readyState !== 'loading'` first, so it runs however the page is loaded;
   - the signature scene carries `data-signature`;
   - each block's outer element carries `data-section="<id>"`, so the `flow` note in `check.mjs` names each join by the plan's section ids (a nav carries none, whether it stays on screen or sits inside or above the hero: it is not in the flow);
   - **the build notes** (`LESSONS.md` #27): it reads `$S/check/build/notes.md` before building, uses the ids, breakpoints and constants written there, and appends what later blocks need to its own notes file, `$S/check/build/notes/<id>.md`: ids other blocks link to, shared constants it set or changed, and every change against `plan.md` or `design.json`, with why. `notes.md` stays the shell's. They are the only record of these; the report's build changes come from `notes.md` and every file in `notes/`.

Before it answers, each builder runs "Before you hand in" (`agents/builder.md`) on its preview and fixes what is in its own block. The check runs a second time only when the first printed a line that is the builder's own; a clean first run is the end. The wave 1 `shell` builder runs it on `index.html`, for the signature.

The wave 1 builder follows the same rules for the signature section, in `index.html`, and writes its notes to `notes.md`.

### Looking during the wave

A builder never joins into `index.html` mid-wave. It runs `node "$T/blocks.mjs" preview "$S" <id>`, which writes `$S/preview-<id>.html`, beside `index.html` so its images, fonts and linked CSS load as on the page: the shell plus every block as it stands at that moment, its own included, without touching `index.html`. The join removes every `preview-*.html`. It looks at that file with `node "$T/look.mjs" "$S/preview-<id>.html" --section <id> --out "$S/check/look/<id>"`. Neighbours may be half-written: it judges its own block and its join's still edge, and the build check after the join judges the joins. It runs the syntax gate on its preview in its own folder, `$S/check/.syntax/<id>/`, and its copy check with `check.mjs "$S" --file "$S/preview-<id>.html" --only copy --out "$S/check/only/<id>"` (a static check, instant; its own `--out`, so builders don't overwrite each other's result), not a full `--copy` run. On a preview it also prints static faults from half-written neighbours, and `FAIL`: a builder ignores all of that except its own section's `copy:` lines.

The `shell` builder looks at and measures the signature in `index.html` itself: `node "$T/look.mjs" "$S" --section <signature id> --out "$S/check/look/<signature id>"` and `node "$T/check.mjs" "$S" --only "fps,script errors" --section <signature id> --out "$S/check/only/<signature id>"`. It runs alone, so its reading counts: under the floor, it applies the slow-phone cap (`agents/builder.md`). A wave 2 builder's frame rate, taken while other builders run Chrome, is a hint only, written in its notes as taken in a wave; it never triggers the degrade path. The build check after the join measures every block one at a time.

### The join

When every wave 2 builder has answered:

1. **Join:** `node "$T/blocks.mjs" join "$S"`. If it refuses, it names the block and the fault (a marker in a block file, content in the shell's block regions) and writes nothing: send that to the builder that owns the block, then join again.
2. **Syntax gate** (below) on `$S/index.html`. If it fails, send the error to the builder whose block holds the broken script, then join and run the gate again.
3. **Record:** `node "$T/state.mjs" built "$S" <sections>`, the last section in plan order. `state.mjs` marks the build done by itself.

A section a builder reports under "Not built" stays an empty block: record and list it as under "Over time".

### The check, once

When the build is done, run the syntax gate, then `node "$T/check.mjs" "$S" --out "$S/check/build"`. Fix nothing now: polish round 1 starts with these problems known.

### The syntax gate

Extract every inline script from the page and check it with Node. Any `SYNTAX ERROR` line means the edit is broken. It works in bash and zsh, and an empty folder (no script) is fine.

```bash
F="$S/index.html"; D="$S/check/.syntax"     # a wave 2 builder: F="$S/preview-<id>.html"; D="$S/check/.syntax/<id>"
                                            # a preview: F="$S/choices/<id>.html" or "$S/choices/<id>-live.html"; D="$S/choices/.syntax/<id>"
rm -rf "$D" && node -e 'const fs=require("fs"),[p,d]=process.argv.slice(1);fs.mkdirSync(d,{recursive:true});let i=0;for(const m of fs.readFileSync(p,"utf8").matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/\bsrc=|\btype=(?!["\x27]?(?:module|text\/javascript))/i.test(m[1]))continue;fs.writeFileSync(`${d}/s${i++}.${/module/i.test(m[1])?"mjs":"js"}`,m[2])}' "$F" "$D" \
  && find "$D" -type f -exec sh -c 'node --check "$1" || echo "SYNTAX ERROR: $1"' _ {} \;
```

Run the gate on `index.html` only when no builder is running: its `rm -rf` clears the builders' folders inside `$S/check/.syntax/` too.

### Over time

If `next` prints `"overTime": true`, the wave still running finishes; start no new dispatch, except wave 2 itself if wave 1 has just ended, since without it the page is only a shell and a signature. Then join (if `split` ran), run the syntax gate, and record `node "$T/state.mjs" built "$S" <n>`, where `n` is the last section built with every section before it built too. If any section is still not built, run `node "$T/state.mjs" done "$S" build`, and list each one in the report as a known gap under "sections not built". Then run the check, once (above).

## Writes

- `$S/index.html`: written by wave 1 (the shell and the signature), then only by `blocks.mjs join`.
- `$S/build/shell.html`, `$S/build/blocks/<id>.html` and `$S/preview-<id>.html` (removed by a good join).
- `contrast_pairs` (from the builder) and any `allowed_numbers` in `$S/facts.json`.
- `$S/check/build/notes.md` (the shell's and the signature's) and `$S/check/build/notes/<id>.md` (one per wave 2 builder): cross-section notes (ids, breakpoints, shared constants) and every change against `plan.md` or `design.json`, with why.
- `$S/check/build/` (`result.json` and the screenshots): the check after the build.

## Done when

- Every section is built, or the build was marked done over time with the sections not built listed as known gaps.
- `index.html` is the join of `build/`, and the check ran once on it and wrote `$S/check/build/result.json`.
- The whole page passes the syntax gate.
- With a format, `check.mjs "$S" --only copy` lists no `copy:` problems.
- Every section's content is in the HTML, and every block in the page's flow carries its `data-section` id.
