# Step 3b: Directions critique

Time box: 8 minutes. One fresh critic, your fixes, then one fresh re-check of the replaced cards only. State step: `directions-critique`.

`$T`, `$P` and `$S` are set in `SKILL.md`. Every agent dispatch below also starts with them as absolute paths (`SKILL.md`, "Dispatching an agent").

## Reads

- `$S/choices.json` and `$S/directions.md`.
- The style and motion files each choice names (`styles`, `motion_files`).
- `$P/DIRECTIONS.md` §3, §3b and §5.
- `$P/MOTION.md` "Block moves" and principle 16, for item 9.
- `$P/motion/from-the-images.md`.
- `$P/studies/INDEX.md`, and the studies the cards name on their `studies:` lines.

## Does

On a resume, if `$S/choices/critique.md` already exists and has a verdict, read it and do not dispatch the critic again; carry on from step 2; if a `(re-check)` section is already in the file, skip step 4. Apply every fix with edits to the lines that change, never by writing `directions.md`, `choices.json` or a card file again in full.

1. **Dispatch a fresh `madewithtailor:critic` in `directions` mode** (`LESSONS.md` #11, #18). First run `mkdir -p "$S/choices"`: the critic never makes folders. Give it only:
   - the paths of `brief.md`, `facts.json`, `directions.md` (the rut, the candidates, the references, the cards) and `choices.json`;
   - the paths of every style and motion file the cards name, under `$P/`;
   - the path of `$P/studies/INDEX.md` and of every study the cards name (`$P/studies/<file>.md`);
   - the path of `$P/MOTION.md`, for its "Block moves" part and principle 16;
   - the paths under "Recent first screens" from `node "$T/choices.mjs" styles "$S"` (up to 10 recent sites' `check/desktop.png`; none on a first site), for item 13;
   - the answer file: `$S/choices/critique.md`. The critic writes its full answer there itself, and returns only its verdict, the shortlist and one line per numbered finding (id, severity, a few words);
   - the task: answer `DIRECTIONS.md` §3b, items 0–13, in the fresh-reviewer format of `SCORECARD.md` (verdict first, numbered findings with severities). That includes, for every card, the slot check (for a free card, its bet), the name swap and whether the motion follows from its `motion_from` fact. A card line that states a date, age, hour, count or place with no facts id is a finding. Each card's section ends with the two fixed lines `Name swap: pass | fail — <one line>` and `Verdict: keep | replace` (§3b), which `validate` reads. Then it chooses the three cards the owner sees and writes them on one line, `Shortlist: a, <id>, <id>`, with one line per benched card on why (§3b, "The shortlist").

   Never give it your reasoning, your notes, or which card you prefer beyond what `choices.json` already says.

   While it runs, you may start the tokens (`04-options.md`, Part A) for every card; after the shortlist, only the three shown need them.
2. **Read `$S/choices/critique.md`**, which the critic wrote; never retype it. Copy its shortlist into `choices.json` as `shortlist` (for example `["a","c","d"]`).
3. **Replace every shown card that fails items 1–4 or the name swap, or that the critic marks `replace`.** A benched card that fails stays benched, unreplaced. In place of writing a replacement, you may promote a benched card that passed: the re-check (step 4) then judges it as shown and writes the new shortlist. Replace (no one idea, a competitor could use it, the same move as another card including a shared lead move, or in the rut; the name swap is §3b item 11). Fix every P1 from item 8: give an unsuited card another lead move from the shortlist, or a library move, and add any layout study a card meets but doesn't name. Take the replacement from the candidates or references in `directions.md`, open its style and motion files, and update `directions.md` and `choices.json`. A replacement keeps the card's id and slot, and fills every field from `03-concept.md` step 6d. The rules between cards hold for the shown three: at least two families and one `motion-led` card, unless the page is quiet. List each replaced card by id and name under "Replaced" in `critique.md`.
4. **Re-check the replaced cards** (`DIRECTIONS.md` §3b, "Re-check the replaced cards"). Skip this when nothing was replaced. Do steps 4b and 4c first, so the re-check sees the cards as they will be shown. Then dispatch a fresh `madewithtailor:critic` in `recheck` mode. Give it only:
   - the replaced cards: their ids, and the paths of `directions.md` and `choices.json`;
   - for each other card, its `slot`, `philosophy` and `axes`, copied from `choices.json`, so it can judge the difference;
   - the ids of the three cards meant to be shown (the shortlist, with any benched card you promoted in place of a failed one).
   - the same paths as step 1: `brief.md`, `facts.json`, the style, motion and study files the replaced cards name, `$P/studies/INDEX.md` and `$P/MOTION.md`.

   Never give it the first critique, your reasoning, or why you replaced a card. Give it `critique.md` as its answer file: it appends its answer under "Re-check" at the end, and returns the short form. Its sections are headed `### <id>: <name> (re-check)`, and the last section for an id is the one that counts. Its `Shortlist:` line is the last one in the file, so it is the one that counts: copy it into `choices.json`.

   It runs once. A card that fails again (`Name swap: fail` or `Verdict: replace`) is replaced by the best remaining candidate in `directions.md`, with `"unchecked": true` on it in `choices.json`, and no further critic. Do steps 4b and 4c for it yourself: its motion against the brief's "Motion from the images", its block moves and its thread. Add it under "Replaced" with "(unchecked)". The board shows the mark.
4b. **Fix a motion miss** (item 7): change the motion-led card so it moves the subject's images as the audit allows, and update `directions.md` and `choices.json`.
4c. **Fix the block moves and the thread** (item 9): a set without the house joins `rise` and `cover` on a page that isn't quiet, a set with no seen move, a `cover` past the hold budget (three a page with the pinned scenes, at most one pinned scene with two covers), or two cards with the same own moves (the set without `rise` and `cover`). Give the card a set that follows from its idea (`03-concept.md` step 9c), and update its **Block moves** line in `directions.md` and `block_moves` in `choices.json`. Where a card has a `thread`, check it follows a real route, starts at the signature's last lit point and ends at the one action; fix it, or take the line out where it carries nothing real.
4d. **Fix the house style** (item 13). With logo, words and colours removed, would these look like one house style? If yes, change layout, shapes and imagery, not the motion. Give the card another allowed lead style, or show the one it has in the layout, shapes and imagery. Keep its idea, signature and motion level.
4e. **Fix the colour** (item 14). Is the page louder than this subject needs? If yes, quieten the grounds and keep one strong colour, not the motion. Change `colors` and `colour_strategy` in `choices.json` and the card's colour line in `directions.md`. Keep its idea, style and motion level.
5. **Answer items 5 and 6 in writing**, under "Answers" at the end of `critique.md`: the missed candidate (take it, or say why not) and the recommendation. If the critic disagrees with the recommendation and you keep it, say so in one sentence in `why_these`, so the owner sees the disagreement (`DIRECTIONS.md` §3b). The recommended card must be shown: if the critic benched it, recommend the shown card it names as strongest. If a replacement or the shortlist changed which card is best, update `recommended` and `recommend_reason`. When a free card is shown, say in `why_these` that it is the Tailor's own idea and what it bets.
6. **Log the offered cards** (`DIRECTIONS.md` §5): `node "$T/choices.mjs" log "$S"`. It writes one row per card to the directions log beside the site folder, the recommended card as `recommended` and the two left off the shortlist as `benched`. Run it in every mode, after the cards are final. Running it again replaces this site's rows.

   In a batch, another site may log a card while you work, so `log` can report a repeat you could not see before. If it says the recommended card repeats another site's recommended or picked card, or that its look is blocked, do one of these, then run `log` again:
   - make another card the recommendation: update `recommended`, rewrite `recommend_reason`, and give the new recommended card the motion `DIRECTIONS.md` asks of a recommended card ("The three dials");
   - or give the card another lead study (for a blocked lead style or full-bleed photo first screen, another allowed style or another use of the photo; for blocked bold colour, a calm `colour_strategy` and palette; always with the same motion), then re-check that card once with a fresh `madewithtailor:critic` in `recheck` mode, as in step 4.

## Writes

- `$S/choices/critique.md`: the critic's answer (written by the critic), the "Replaced" list, the re-check's answer when a card was replaced, and your answers to 5 and 6.
- `$S/directions.md` and `$S/choices.json`, updated for any replaced card (`unchecked: true` on a card that failed the re-check).
- `shortlist` in `$S/choices.json`: the critic's three.
- Five rows in the directions log, one per card written (two of them `benched`).

## Done when

- `choices/critique.md` exists, written by a critic that never saw your reasoning.
- Every shown card that failed §3b items 1–4 or the name swap, or was marked `replace`, is replaced (or a passing benched card promoted) and listed under "Replaced".
- `shortlist` in `choices.json` is the critic's last `Shortlist:` line: three cards, `a` among them, the recommended card among them.
- Every replaced card was re-checked once by a fresh critic, and the re-check is in `critique.md`; a card that failed it again is replaced and marked `unchecked: true`.
- Every shown card's last section in `critique.md` ends `Name swap: pass` and `Verdict: keep`, or the card is marked `unchecked: true`.
- Items 5 and 6 are answered in writing.
- No P1 from item 9 or 13 is left, and no two shown cards share a block-move set.
- `node "$T/choices.mjs" validate "$S"` reports no problems except the missing previews.
- `node "$T/choices.mjs" log "$S"` has run.
- Then: `node "$T/state.mjs" done "$S" directions-critique`.
