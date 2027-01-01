# Fast: one design, drafted in about 15 minutes

This file runs `/tailor:design` (`skills/design/SKILL.md`) in place of "The loop" in `SKILL.md`. Mode `fast`. Seven state steps, 15 minutes in all.

`$T`, `$P` and `$S` are set in `SKILL.md`.

**Every step runs here, in the main session. No `tailor:*` agent is dispatched.** An agent starts cold: it spends minutes reading its role and the playbook before any work, and 15 minutes has no room for that. No critic either: the checks a critic would run (the name swap, the rut) are done here, in the step that writes the card.

**What stays, what goes.** The draft keeps what makes it Tailor's: a design made from the subject's own world and real copy (the rut named, candidates from their world, a hero idea that passes the name swap), and real motion (one signature, a scroll-linked moment in every other section, all from one `requestAnimationFrame` loop, with a designed reduced-motion version). It cuts the rest: other cards, previews, the pick, critiques, polish, the slow-phone proof and export.

**Read small.** Each step has a short **Reads** list. Open only those, and the named section of each file, not all of it. Open a file from `$P/styles/`, `$P/sections/` or `$P/motion/` only when the card names it, after that folder's `INDEX.md`.

## The loop

1. `node "$T/state.mjs" next "$S"`. It prints `{step, ..., overTime?, runOverTime?}`.
2. If `step` is `done` (with `stoppedAt: "review"`, `mode: "fast"`), the draft is finished: stop.
3. `node "$T/state.mjs" mark "$S" "<step> start"`, then do the step from its block below.
4. Record it: `node "$T/state.mjs" done "$S" <step>`, except plan (`done plan '{"sections":N}'`) and build (`built <n>`). Go back to 1.

**Over time.** When `next` prints `overTime` (this step) or `runOverTime` (the whole run past 15 minutes), drop extras only: a second look, a second screenshot pass, fixes beyond the failing lines, the blocking faults and the five warnings in review (`nav`, `contact form`, `first screen`, `links`, `drawn object`), extra candidates, and a drawn object's stops down to 3 (never its still). **Never drop a planned section or its motion.** The run goes on until every planned section is built with its moment. The report states the real time.

**On a resume**, read the step's **Reads** again; don't trust memory of an earlier session.

**Never leave the shell in another folder: give tools the folder as an argument.** No `cd` into the site; a preview server is `python3 -m http.server <port> --bind 127.0.0.1 --directory "$S"`, run in the background and stopped before the run ends.

## collect (2 minutes)

**Reads:** `steps/01-collect.md`, its **Does** steps 3, 7 and 8 (quote, the mode, a status for every fact) and its **Writes** (the `facts.json` format).

- Search the subject by name, or open the link. Read their own site's home page and the one or two inner pages that hold what they do, the proof and the contact. Skip the full crawl.
- Pull the brand when there is a site: `node "$T/brand.mjs" <url>` prints a table; copy it into `brand` in `facts.json` by hand. Else `brand` is `{ "site": null }`.
- Write `$S/facts.json` exactly as a full run writes it: every fact `found` with a source URL and quoted, `sample` in idea mode only, or `missing`. Keep their voice in `voice`. In idea mode, the guess is the first line of `assumptions`. The carry-on keeps this file, so it must be a real one.
- Check it: `node -e 'import("'"$T"'/lib/facts.mjs").then(m=>{const f=m.loadFacts(process.argv[1]);console.log(f.mode,f.problems)})' "$S"` prints the mode and `[]`.

## why (1 minute)

**Reads:** `$S/facts.json`. `steps/02-why.md`, its **Does** steps 1–11, except 9b.

Write `$S/brief.md`, short, in plain English (`$P/COPY.md`): the mode and assumptions at the top; the kind of site and its shape; what they sell in one sentence and who buys it; two visitors and what each needs; the one action and its honest route; the visitor's questions in order, each with fact ids; the proof they really have; ten things from their world; the voice (from `voice` in `facts.json`, or a register chosen from their real character); the calm line (quoted, or "no reason for calm found"); the "do not" list. This is the brief the carry-on keeps. **Step 9b (motion from the images) is skipped in fast;** the concept step looks at the images it needs. When the draft is carried on, the full run does 9b before its concept step.

## concept (3 minutes)

**Reads:** `$P/DIRECTIONS.md` §1 (name the rut), §2 (seven candidates, "Style before idea"), the families table in §2b, and in §3 "Philosophy and six axes" and "The three dials". `$P/README.md`, the hero-pattern table in process step 2. `$P/industries/INDEX.md`, then only the Rut looks and Keep lines of this site's type in its group file. `sites/DIRECTIONS-LOG.md` in the working folder, if it exists, its last 30 rows. Then the three style files of the shortlist and the one motion file the card names, each after its folder's `INDEX.md`, and of the lead study only §4 "Craft" (its starting values). If the card names `motion/drawn-object.md`, read only its §1–3, §7 and "Build it with the kit". If it may name `motion/modelled-object.md`, `motion/place-tour.md` or `motion/changeable-object.md`, read that file whole.

1. **Name the rut.** Write `$S/directions.md`, opening with two lines: **Rut** (the page this category always ships, its predictable opposite, the four generated looks and Claude's own prior, the map's rut looks; looks, not conventions) and **Keep** (the conventions visitors rely on, kept).
2. **Candidates from their world.** Five, from the brief's ten things, two lines each: why it can carry what the subject does, and how it looks. Tag each with its family; at least one is not `artifact`. At most one literal reading of the name. Drop any that needs invented facts.
2b. **Style before idea.** The order is the subject's world, the style, the hero idea, the motion. Run `node "$T/choices.mjs" styles "$S"`: it lists each style as allowed or blocked, and the recent sites' first screens. Shortlist three allowed styles that suit this subject, read their three files in one go, and pick one. Write the three and the reason for the pick in `directions.md`, in four lines. It is the **lead style**: it shows in the type, layout, shapes, imagery and depth, not only in the colour and font. Any family may use any style. Cinematic motion is a motion level, not the `cinematic-photo-video-led` style: any style can carry it.
3. **One card.** Take the strongest candidate, design its hero idea inside the lead style, and write one direction card in `directions.md` with these fields only (leave out the other fields of `DIRECTIONS.md` §3): name, philosophy, the six axes (each from its list in §3), starts from (fact ids), motion from (one fact id, and why it moves), the three dials, family, the lead style and where it shows, photo use (`full-bleed`, `framed`, `cut-out`, `treated` or `none`, for the first screen), the hero idea (what the subject does to something, acted out in the first viewport, from the README patterns or its own), the signature element, the motion idea (the `motion/` file that carries the lead move), the skeleton, studies (lead first, or none fits), a motion map sketch (one line per section), block moves (`rise` and `cover`, plus one to three of the card's own, at least one seen move), and the honest risk. No field may read as a mood.
3b. **A drawn object.** When the subject has no usable images, the card may name `motion/drawn-object.md`. It then carries the three scored candidates (§1, as `object / change / fact id / 0–2 ×4`) and the five lines (§2). Under 5 points, or 0 on Theirs, take another motion file.
3b1. **What can the visitor do or watch here that only this subject has?** (`$P/DIRECTIONS.md` §3; read that paragraph and its list.) Answer in one sentence and make it the motion idea. Fades and slides alone are not an answer. A calm brief, a quick task, or real footage that shows it better are good reasons for less.
3b2. **A physical object: 3D is decided first** (`$P/DIRECTIONS.md` §3, "A physical object"; `$P/LESSONS.md` #44, #45). When the card is led by an object whose inside, parts or mechanism matter, and the client has no footage of it opening, read `$P/motion/modelled-object.md` and decide between modelled and drawn before styling it. Modelled: `axes.imagery` is `3d-object`, `motion_files` lists `motion/modelled-object.md`, and the card carries the parts list, the three views and what the visitor does at the end. Such a draft may take 20 to 25 minutes, most of it in the build; `overTime` and `runOverTime` are expected, and the report gives the real time. Drawn: write `flat_reason` in `design.json`; here the time limit alone is not a reason. Either way the object is whole and large on the first screen, and the scroll opens it.
3b3. **A place someone sells, rents or books, or an object the visitor changes** (`$P/DIRECTIONS.md` §3; `$P/LESSONS.md` #46, #47). When the brief asks for a tour, or there is no good footage or photography of the place, read `$P/motion/place-tour.md`, and `$P/motion/realistic-3d-model.md` whole; for a made-to-order object with choices, `$P/motion/changeable-object.md`. `axes.imagery` is `3d-object` and `motion_files` lists the guide. The card names the stops, the places and the rooms, or the choices and the bill. The loader is part of it: over the still, with the words, links and buttons in use (`$P/LESSONS.md` #49). It can't be done well in 15 minutes: take the time it needs, expect `overTime` and `runOverTime`, and give the real time in the report.
3c. **Colour and photos.** Choose the `colour_strategy` (`$P/COLOR.md` step 2, "Calm by default"): `restrained` or `committed` unless the subject's own thing is colour. `full` and `drenched` need a `colour_reason`, one sentence on what in this subject needs it; a style is not a reason. When the subject has something real to show, use a photo `framed`, `cut-out` or `treated` before you choose `none`; with `none`, write `no_photo_reason`.
4. **Motion level.** Motion 8+ and `cinematic`, unless the brief quotes the client asking for calm (then `quiet_reason`, with the quote).
5. **Test it before going on.**
   - **Name swap** (`DIRECTIONS.md` §3b item 11): could a competitor use this card with only the name changed? If yes, start again from a fact only this subject has.
   - **The rut:** does the card land on a look on the Rut line? If yes, change the look, not the conventions.
   - **The log:** the card's skeleton and lead study must not match a `recommended`, `picked` or `draft` row from another site in the last 30 rows. Old rows with no skeleton or study column: compare the hero pattern instead.
6. **Write `$S/design.json`**, the draft's contract: `id` (`"fast"`), `name`, `slug`, `kind` (`facts.subject.kind`: person, place, business or product), `brand` (true when `facts.json` has a brand), `shape`, `family`, `philosophy`, `axes` (all six: `skeleton`, `type_voice`, `colour_use`, `density`, `motion_idea`, `imagery`), `starts_from`, `motion_from`, `dials` (`variance`, `motion`, `density`), `studies`, `hero` (`pattern`, `signature`, `explains`), `styles` (the lead style first), `photo_use` (with `no_photo_reason` for `none`), `colour_strategy` (with `colour_reason` when bold), `motion_files`, `block_moves` (`moves`, `easing`, `direction`), `motion`, `interaction`, and first drafts of `colors` and `type`, which tokens sets. Add `quiet_reason` only from the brief, and `style_reason` only to quote the owner asking for that style by name (`The owner said: "…"`), never a reason of your own.
7. **Log it now, before tokens, plan and build:** `node "$T/choices.mjs" log-draft "$S"`. It checks the palette against the `colour_strategy`, and the lead style, the use of photos, bold colour and the skeleton and lead study against the other sites, and holds the look for this one. When it refuses, it exits 1 and logs nothing: change the style, the layout, the colours or the use of photos in `directions.md` and `design.json`, and run it again. Never lower the motion to pass, and don't go on to tokens until it logs.

## tokens (1 minute)

**Reads:** `$P/COLOR.md` steps 0, 2, 3, 4 and 6 (brand first, roles, OKLCH, light or dark, prove it). `$P/TYPE.md` "Choosing".

1. **Colour.** Brand first. Then roles before colours: `ground`, `ink`, `accent`, and the roles the page needs (`ink-2`, `surface`, `accent-text`, `on-accent`). A bright brand accent that fails as text on the ground is `mark`, with `mark-text` for its text and `on-mark` for text on it (COLOR.md step 6). Name which one carries the page. Keep the `colour_strategy`: a calm one has a quiet ground and one strong colour, on about one full section at most.
2. **Prove it:** `node "$T/palette.mjs" ground=#… ink=#… accent=#… …`. Fix colours until it exits 0. Save the output to `$S/palette.txt`.
3. **Type.** The brand face if there is one. Else from the subject's vernacular, never a face from "Choosing" 3 and 3b, and not a display face the log's last five rows used. Set `type.display`, `type.body` and `type.scale`.
4. Write both into `design.json` (`colors`, `type`).
5. Log the draft again, for the display face and the final colours: `node "$T/choices.mjs" log-draft "$S"`. It replaces the row. The row is for other sites: their directions stay off this skeleton and lead study. When this site's own full run starts fresh, `fast/design.json` keeps it off the draft.

## plan (1 minute)

**Reads:** `$P/STRUCTURE.md` §1 (the question sequence), §2 (the page plan), §5 (the one action) and §8 (layout rhythm). `$P/sections/INDEX.md`, then the `sections/` file of the hero and of the signature section only, and two more: `$P/sections/01-navigation-and-menus.md` "The plain bar" (or the layout its table picks) and "Phone menus", and `$P/sections/16-contact-forms-and-signup.md` "Choosing a layout" and the layout it picks.

1. **Sections from the visitor's questions,** in the brief's order, usually 5–7. Headings state the answer, in the client's words.
2. **Write `$S/plan.md`:** one row per section with the section id, the visitor question, the answer, the proof (fact ids; an empty cell means cut the claim), the moment (what moves and what it explains), the block move (`enter / leave`, from `block_moves`) and the phone version. Then the one action: its route and one button label, the same everywhere; the nav's layout and phone-menu shape; and, when there is contact, the form's layout from sections/16.
3. **Write the motion map in `$S/brief.md`,** under a heading "Motion map": one signature, the boldest, in its named section; every other section gets one scroll-linked moment that explains something, reversible, never a one-shot fade-up. Each row has its reduced-motion frame (where the scene parks so the idea still reads) and its phone version. At most one pinned scene. A drawn object's signature row lists its stops: what each says, from the plan, and its `t`.
4. **Write `$S/holds.json`** so the check guards the motion: `{ "signature": "<section id>", "moving_share_min": 20 }` (20 unless `quiet_reason` is set; then leave the key out).
5. Count the marked sections (nav and footer too if they are plan sections). That is N. `node "$T/state.mjs" done "$S" plan '{"sections":N}'`.

## build (4 minutes)

**Reads:** `$S/plan.md`, the motion map in `$S/brief.md`, `$S/design.json`, `$S/facts.json`. `$P/MOTION.md` principles 1–6b, 10 and 16, "Block moves" (the house joins), recipes A (the single loop), B (section progress) and G (reduced-motion switch). `$P/TOUCH.md` §2 (translate every hover) and §3 (scrolling). `steps/06-build.md`, only "The syntax gate".

Write `$S/index.html` yourself, in one pass, with Write and Edit. Build in this order, so the page is in its best shape at every minute:

1. **The shell and the loop.** `<html lang>`, title, description, viewport, fonts, an inline SVG favicon in the design's tokens; the tokens as CSS custom properties on `:root`; `:focus-visible` styles and a skip link; the one `requestAnimationFrame` loop and the reduced-motion switch in an inline `<head>` script, with a hook every section joins (each frame it reads every section's rect first, then writes; it writes a style only when the value changes; a scene off screen does no work); this site's own block-move helpers, read from scroll and reversible; a marked block per plan section, in plan order: `<!-- section:<id> -->` … `<!-- /section:<id> -->`, each outer element with `data-section="<id>"`.
2. **The menu.** One bar outside the hero, `position: sticky; top: 0` (or fixed), the same element at every width, on a solid or blurred ground over the scene; anchored sections get `scroll-margin-top` equal to the bar's height. On phones: the logo, the main action if it fits, and a menu button (`aria-expanded`, `aria-controls`) that opens a sheet with every link and closes on Esc, on a link tap and on the button, with focus kept in order. Mark it `data-nav` when the first `<nav>` on the page isn't it (`check.mjs` `nav`).
3. **The signature.** Its scene carries `data-signature`. It acts out the hero idea from `design.json`, moves on load with no input (a drawn object's first motion is the scroll to stop 1, or a short intro that ends on stop 0), then carries on with scroll and pointer. A drawn object is built with the kit (`$P/motion/drawn-object.md`, "Build it with the kit"): `$T/../kit/draw.js`, then `$T/../kit/stops.js` (`engine/kit/` under the plugin root), copied unchanged; the object in the upper 58% of the phone screen with the words below, then `node "$T/still.mjs" "$S" --section <id>` once. A modelled object is built first, before the rest of the page, by `$P/motion/modelled-object.md`, without the kit; look at it with the `look.mjs` command in its "Checking it", fix what reads as a toy, and look once more. A place tour or a changeable object is built first too, by its own guide, with the place kit (`$T/../kit/place/`, its `README.md`): run `node "$T/tour.mjs" "$S" --stills`, fix every `x` line, and look at its sheets.
4. **Every other section**, in the visitor's-question order, each with its moment from the motion map, run from the one loop.
5. **Contact**, in its place among them. When `facts.json` has a contact email or the plan has a contact part, contact is a form by sections/16: name, email, message (a reason picker when there is more than one kind of enquiry), with every state. With no back end it hands off to the mail app ("Opens your mail app") and never says sent; the email is also shown as text (`check.mjs` `contact form`).

The quality floor holds even in a draft:

- **Responsive to 360px**, with the phone version from the plan, not just a narrow layout; no hijacked scroll on touch. Taps at least 44px, nothing only on hover, and the signature works by touch.
- **The menu stays on screen** and the phone has its menu button; **contact is a form**, not mail links only (build items 2 and 5).
- **The main action** carries `data-action="primary"` and shows on the phone's first screen (`check.mjs` `first screen`). Link only addresses and URLs that are in `facts.json` (`links`).
- **Keyboard:** focus visible on everything that takes it, and a skip link to the main content.
- **Designed reduced motion:** each scene parks in its most explanatory frame (a caret stops blinking); content is visible by default, with no script and under reduced motion. A CSS `@media (prefers-reduced-motion: reduce)` rule as well as the JS switch.
- **Ready to export:** words a script shows (error messages, a picker's names and lines, what a form says after sending) sit in `<script type="application/json" data-copy-json="<section>.<key>">` in the same section, just before the script, which reads them with `JSON.parse(document.querySelector('script[data-copy-json="<section>.<key>"]').textContent)`; never in a string in the script. Text beside block markup or an icon goes in its own `<span>`. Don't write `data-copy` labels by hand: `label.mjs` adds them.
- **Real facts only:** copy from `facts.json` in the client's words; samples labelled as samples; missing facts left out. No invented numbers, logos or people. Every numeral on the page, labels included, is in a fact's text; otherwise write the label in words.
- Add the text pairs to `facts.json` as `contrast_pairs` (for example `["--ink", "--ground"]`), so the check proves them on the page.

Check the signature at 390 for wrapped lines: a strike or underline covers every line (draw per line box with `getClientRects`, or use `text-decoration`). Run `node "$T/label.mjs" "$S"` (instant): it labels the visible copy so the draft can be exported; fix each `x` line it prints and run it again. Run the syntax gate on `$S/index.html`. Then `node "$T/state.mjs" built "$S" N`, with N the last section.

## review (3 minutes)

**Reads:** nothing new.

1. `node "$T/check.mjs" "$S"` (about 1.3 minutes a run). If a fix adds or changes words on the page, run `label.mjs` again before the next check. Fix every failing (`x`) line first, then the blocking faults: a script error, a broken page, a contrast fail, text cut off at 360px. Fix the `nav`, `contact form`, `first screen`, `links` and `drawn object` warnings in the same pass. Run it once more; whatever it still shows goes on "Not done yet".
1b. **Compare the first screen, once,** between the two checks, so the second one covers what you change. Look at `$S/check/desktop.png` beside the recent first screens the `styles` command listed (up to 10 recent sites' `check/desktop.png`), all in one go. With logo, words and colours removed, would these look like one house style? If yes, change layout, shapes and imagery, not the motion. Then look at `$S/check/desktop-full.png`. Is the page louder than this subject needs? If yes, quieten the grounds and keep one strong colour, not the motion. Say in the report what you compared and changed.
2. `node "$T/state.mjs" done "$S" review`, then `node "$T/state.mjs" times "$S"`.
3. **Write `$S/report.md`,** short, in plain English (`$P/COPY.md` §9). It opens with "Draft" and one line on the design and why it fits this subject. Then the time from `times` (say so plainly if it ran past 15 minutes), the check's result, and a **Not done yet** list: no critiques, no polish rounds, no slow-phone proof, no export, no smoothed scroll (`flow: no glide at desktop` is expected), and every fault or warning still open. When the `slow phone` line shows the signature under 24 fps, the report says so in its first lines, with the number, not only under "Not done yet".
4. If the run is unattended, open nothing; print the path `$S/index.html`. Otherwise open it (`open` on macOS, `xdg-open` on Linux, `start ""` on Windows).
5. Print how to carry on: `cd <working folder, written out in full>`, then `/tailor:studio --slug <slug> <subject>`: it keeps this design and finishes it. The client's feedback goes at the end (`feedback: …`), and `--fresh` asks for new designs instead. Leave out `--slug <slug>` only if none was given. Then the export line: `/tailor:export <slug> html` (or `astro`, `next`), which exports the draft as it is.
6. Run `next` once more: it prints `done`. Stop.
