# Step 7: Polish, then the review

Polish is the whole-site review: up to 3 rounds, each with a fresh critic and two fresh reviewers on the whole page, then one fix wave: one builder per owner, all at once. The build had no reviewers (`06-build.md`), so every review of the built page happens here. Polish never ends on fixes nobody scored: a fix wave starts only when there is time for a scoring round after it.

This file covers two state steps:

| Part | State step | Time box |
|---|---|---|
| The rounds | `polish` (`next` gives the `round`) | 35 minutes for all rounds |
| The whole-page review and the report | `review` | 10 minutes |

`$T`, `$P` and `$S` are set in `SKILL.md`. Every agent dispatch below also starts with them as absolute paths (`SKILL.md`, "Dispatching an agent").

**Where the page lives.** Outside a fix wave, `$S/index.html` is the page. A fix wave splits it into `$S/build/` first and joins it back after (step 8), so builders never edit `index.html`.

**Time you can see.** Before each dispatch and each check run `node "$T/state.mjs" mark "$S" "<what> sent"`, and when it comes back `node "$T/state.mjs" mark "$S" "<what> back"`, for example `"critic round-1 sent"`, `"fix hero back"`, `"check round-2 back"`. The report's Time part reads them.

## Reads

- `$S/index.html`, `$S/design.json`, `$S/plan.md`, `$S/brief.md`, `$S/facts.json`.
- Every library file named in `design.json` (`styles`, `motion_files`) and in `plan.md` (`sections/` and `motion/` files, and the studies in the page plan's Study column).
- `$P/SCORECARD.md` (the six-line score, the 19-line card, the library table, the persona walks, the flow findings, the slop list).
- `$P/MOTION.md`, "The interaction layer" (hover, press, focus, form states, choreography).
- `$P/LESSONS.md` #7, #8, #11, #12, #14, #16, #17, #32.
- The build notes (`LESSONS.md` #27): `$S/check/build/notes.md` (the shell's) and every file in `$S/check/build/notes/` (one per section builder).
- `$S/check/build/result.json`, the check after the build, if it exists.
- `${CLAUDE_PLUGIN_ROOT}/skills/studio/report-template.md`.

## Does

### The score

The critic scores six lines, 0–2 each, total 0–12, in this order (`SCORECARD.md`, the six-line score):

1. not AI slop, visual and copy;
2. made for this business;
3. clear in 5 seconds;
4. works on a phone;
5. feels finished;
6. works for everyone.

Line 1 at 0 fails the round outright. A round **passes** when every line is 2, or, in round 3, when lines 1 and 2 are 2 and the others are 1 or more (the report says which are short). In either case, a P0 or P1 in the round's `facts.md` or `site.md` fails the round.

### Each review round (state step `polish`)

For round `r`:

1. **Syntax gate** on the page (`06-build.md`, "The syntax gate"). Fix any error before measuring: a measurement with script errors doesn't count (`LESSONS.md` #16).
2. **The check.** In round 1, the build's check counts if the page hasn't changed since it ran (the same file hash):
   ```bash
   TT="$T" SS="$S" node --input-type=module -e 'const { resultFresh } = await import(new URL("file://" + process.env.TT + "/check.mjs")); const f = resultFresh(process.env.SS, process.env.SS + "/check/build/result.json"); console.log(f ? "fresh" : "stale"); process.exit(f ? 0 : 1)'
   ```
   It prints `fresh` (exit 0) or `stale` (exit 1). The paths go in by environment variables, not as arguments, so importing `check.mjs` runs no check. On `fresh`, the round's check folder is `$S/check/build/`: run no check, and mark `"check round-1 reused"`. Otherwise, and in rounds 2 and 3, run `node "$T/check.mjs" "$S" --out "$S/check/round-<r>"`, and that is the round's check folder. Below, `<check>` means the round's check folder; the three answers always go in `$S/check/round-<r>/` (make it if needed). The check writes `result.json` and the screenshots, all with reduced motion: `desktop.png` and `desktop-full.png` (1440×900, first screen and full page), `phone-360x780.png`, `phone-390x844.png`, `phone-390-full.png`, `phone-430x932.png` and `phone-844x390.png`. Keyboard focus, contrast over imagery, the slow phone and no script are results and notes in `result.json`, not screenshots. The flow check adds a `flow (1440x900):` note (the share of scroll with added motion, the dead stretches, each join's kind, the glide), any `flow:` warnings and problems, and `flow.svg`, a graph of the motion the page adds along its length with each join marked.
3. **Dispatch a fresh `madewithtailor:critic` in `page` mode** (`LESSONS.md` #11). Give it only:
   - the paths of `index.html`, `<check>/result.json` and the screenshots, `<check>/flow.svg`, `design.json`, `plan.md`, `brief.md`, `facts.json`, the picked preview (`choices/<id>.html`);
   - the paths of every library file named in `design.json` and `plan.md`, and of every study in the page plan's Study column, under `$P/studies/`;
   - the paths under "Recent first screens" from `node "$T/choices.mjs" styles "$S"` (up to 10 recent sites' `check/desktop.png`), for its house style check; leave them out for an approved draft;
   - from round 2, the previous round's `critique.md`, so it can mark each finding resolved, partial or unresolved;
   - the path of `holds.json`, and every `CARD TRADE` line from the build notes, copied out word for word (no other note). `grep -rh "CARD TRADE" "$S/check/build/notes.md" "$S/check/build/notes" 2>/dev/null` lists them all;
   - the task: score the six lines with evidence, fill the 19-line card with the library table (`SCORECARD.md`, lines 18–19), check that the build follows each named study (its decisions, the values in `plan.md`, its phone and reduced-motion versions), and list numbered findings P0–P3 in severity order, looking at the screenshots before reading the check output. Anything that looks like a copy of a known site rather than the study's move is a P1 (`LESSONS.md` #31). Read the `flow` note and `flow.svg` against the plan's Joins table, by the rules in `SCORECARD.md`, "The flow" (each join reads `<still part>, <moving part>`, for example `shared ground, still`): each dead stretch, each hard join and each `no moving join` is a finding, a hard join between two content sections at least P2, a missing moving join P2 (P3 where the Joins row plans it `still` with a reason); a `not measurable` note means it judges that stretch from its motion frames and the code; the persona walks record where the page goes still. The numbers say where to look. It judges motion from the five `SCORECARD.md` frames, taken in two commands, `look.mjs --section <id>,<id> --motion --at 0,0.25,0.5,0.75,1` and the same without `--motion` (`critic.md`, "Motion frames"; `--at` is the block's progress through the screen, 0 its top at the screen's bottom, 1 its top at the screen's top; a pinned block gets its own command, `look.mjs --section <id> --at pin:0,0.25,0.5,0.75,1`, which steps through its pinned stretch), and names what those can't settle as "judge in a real browser" for the owner (`LESSONS.md` #8). It looks with `look.mjs` and measures with `check.mjs --only …`, each with `--out` in a temporary folder outside the site, and never writes a script that starts Chrome.

   Never give it the builder's account of a fix: it is not evidence.
4. **Save its answer word for word** to `$S/check/round-<r>/critique.md`.
5. **Dispatch a fresh `madewithtailor:reviewer` in `facts` mode on the whole page** (`LESSONS.md` #5, #11). Give it the paths of `index.html` and `facts.json`, and say: the whole page. From round 2, also give it the previous round's `facts.md`. Dispatch it with effort `low` (`SKILL.md`, "Dispatching an agent"). Save its answer word for word to `$S/check/round-<r>/facts.md`.
6. **Dispatch a fresh `madewithtailor:reviewer` in `site` mode** (`madewithtailor:reviewer`, mode `site`). Give it:
   - the paths of `index.html`, `<check>/result.json`, `design.json`, `plan.md` and `facts.json`;
   - the paths of every `sections/` file, `motion/` file and style file named in `plan.md` and `design.json`, and of every study in the page plan's Study column;
   - the paths of `$P/MOTION.md` and `$P/studies/s16-one-continuous-place.md`, for the shell, the joins and the thread;
   - the path of `holds.json`, and every `card:` warning from the round's `result.json`;
   - every `CARD TRADE` line from the build notes (`notes.md` and every file in `notes/`), copied out word for word (no other note). It rules on each: accept or reject, with why. A rejected trade is a P1 finding: the value goes back to the card's. A `card:` warning with no `CARD TRADE` line for it is a P1 finding too;
   - from round 2, the previous round's `site.md`.

   It checks every block against its plan row and Joins rows, the shell, and the page across sections. Save its answer word for word to `$S/check/round-<r>/site.md`.

   Steps 3, 5 and 6 need nothing from each other: dispatch the three at once if the host allows it. Never give any of them the builder's notes or account of a fix; the `CARD TRADE` lines are the one exception, and only those lines.
7. **Record the round:** `node "$T/state.mjs" round "$S" <r> '{"score":<total>,"passed":<true|false>,"blocking":<count of P0 and P1 in facts.md and site.md>}'`. A round counts as a gain when the critic's score rises or the reviewers' P0–P1 count falls. `state.mjs` ends polish when the round passed, after round 3, or when the round made no gain on the round before.
8. **The fix wave.** Run `node "$T/state.mjs" next "$S"`. If it no longer says `polish`, polish is over. If it says `"room": false`, there is no time to score another round, so start no fix wave: run `node "$T/state.mjs" done "$S" polish`, and the round's open findings go in the report as known gaps, with their evidence. Polish then ends on the round just scored. Only with `"room": true`:

   1. **Merge** every finding of the round from `critique.md`, `facts.md` and `site.md` into one list, sorted by severity: P0, then P1, then P2, then P3 (`LESSONS.md` #17). A finding two answers share goes in once. Read the three files, not your memory of them.
   2. **Give each finding one owner:** the section id it names (or the `data-section` the reviewer names), else `shell` (the shell, a join between sections, the page as a whole). A finding that names two blocks goes to `shell`, which may edit those block files; those blocks' owners get no builder in this wave, and their findings go to `shell` too.
   3. **Split:** `node "$T/blocks.mjs" split "$S"`. It rewrites `$S/build/` from `index.html`, so every builder starts from the page as scored.
   4. **Dispatch one `madewithtailor:builder`, job `fix`, per owner with a P0, P1 or P2**, all in the same message, so they run at once. Never more than 6 at once: past 6, give neighbouring section owners to one builder, as the build does. P3s go to their owner's builder after its P2s, as time allows; an owner with only P3s gets no builder. Each gets:
      - the owner, and its fix list, numbered, in severity order;
      - the paths of the files it edits: `$S/build/blocks/<id>.html` for a section; `$S/build/shell.html` for `shell`, and the block files its fixes name;
      - the paths of `design.json`, `plan.md`, `facts.json`, `holds.json`, the build notes (`$S/check/build/notes.md` and every file in `$S/check/build/notes/`), and the library files the plan names for its sections;
      - its notes file: `$S/check/build/notes/<id>.md` for a section, `$S/check/build/notes.md` for `shell`; and its syntax folder, `$S/check/.syntax/<id>/` (`$S/check/.syntax/shell/` for `shell`).

      Before it answers, each fix builder runs "Before you hand in" (`agents/builder.md`) on its preview and fixes what is in its own block, but only when its fix changed layout or motion (not for a copy-only or fact-only fix). It runs the check a second time only when the first printed a line that is its own.

      The fixes cover the interaction layer (`MOTION.md`): hover on a fine pointer, press, focus, every form state (empty, error, sending, sent), choreography of the page load. **A frame-rate finding** from the round's own `check.mjs` run (one at a time, after the join) gets the slow-phone cap: apply the degrade path in `prove.md` once, then measure once with `check.mjs --only "fps,script errors"`. That measurement is taken while other fix builders run, so it only decides whether the finding is a known gap, and the builder says it was taken in a wave; the next round's check measures it alone. If it is still under the floor, it stays a warning with its numbers and goes in the report as a known gap. No further tuning. A frame rate a fix builder measures for any other reason is a hint for its notes and never triggers the degrade path.
   5. **Join:** when every builder has answered, `node "$T/blocks.mjs" join "$S"`. If it refuses, it names the block and the fault: send that to the builder that owns the block, then join again.
   6. **Syntax gate** on `$S/index.html`. If it fails, send the error to the builder whose block holds the broken script, then join and run the gate again.

   Then start the next round. Its facts reviewer checks the whole page again. A fix wave is always scored: the round after it runs to the end, even past the time box.

**Over time:** a round that has started always finishes: its check, its three answers and its score. A fix wave starts only with `"room": true` (step 8), so `"overTime": true` never stops the round after a fix wave. When `next` says `"room": false` after a round, run `node "$T/state.mjs" done "$S" polish`. The findings still open go in the report as known gaps, with their evidence.

### The whole-page review (state step `review`)

1. **Final check:** syntax gate, then `node "$T/check.mjs" "$S"` (writes `$S/check/result.json` and prints `PASS` or `FAIL`). If the last round left a P0 open, or the check fails on a P0 problem (the page is broken, `SCORECARD.md`), a `fix` builder for its owner fixes that, as in a fix wave (split, the builder, join, the syntax gate); then run the check again. Nothing else changes now. If the check still fails, every item left in `problems` in `result.json` is a known gap: the report lists each with its evidence (the line from `problems`) and its result says the check failed.
2. **Facts, whole page:** `madewithtailor:reviewer` in `facts` mode (effort `low`, `SKILL.md`, "Dispatching an agent") on all of `index.html` with `facts.json`. Any untraced line is removed, or listed as a known gap if removing it breaks the page.
3. **Write `$S/report.md`** from `report-template.md`, in plain English (`COPY.md` §9: the decision first, then only what the reader lacks). It holds:
   - the mode and the assumptions; in idea mode, every sample to replace;
   - all five cards, shown or benched (and whether a free card won a place), with each one's style (the titles of its `styles` files) and family, `why_these`, the critique's findings, and whether the pick was the owner's or the default because the run was unattended;
   - the structure chosen and why;
   - the build changes: every change against `design.json` and `plan.md`, with why, taken from `$S/check/build/notes.md` and every file in `$S/check/build/notes/`;
   - the six-line score for every round, and the result: passed, passed on the round-3 rule, or did not pass, naming every line under 2;
   - the 19-line card with the library table, from the last critic, and the persona walks;
   - the final check's result, `PASS` or `FAIL`; on `FAIL`, every problem still in `result.json`, as a known gap with its evidence;
   - every `check.mjs` warning fixed or explained, the `flow:` warnings included;
   - the final `flow` note (share of scroll with added motion, dead scroll, each join's kind, glide), and any join or stretch judged in a browser because the note said it was not measurable;
   - the slow-phone numbers for the previews and the page, noting that headless numbers are pessimistic;
   - known gaps: sections not built, findings still open (from `critique.md`, `facts.md` and `site.md` of the last round), problems the final check still reports, steps that ran over time;
   - missing facts, assets whose rights the owner should confirm, and the checks skipped (`skipped` in `result.json`, for example without Chrome);
   - a thin profile: the `frame.thin_profile` line from `choices.json`, and what to ask the owner for (the facts that would give each card its own starting point);
   - `$S/industry.md`, if step 3 wrote it, as a candidate for the playbook's industry map;
   - the preview check, if `render` skipped it because Chrome was missing.
4. `node "$T/state.mjs" done "$S" review`.
5. **Write part 9, Time** (`report-template.md`), after step 4 (`done review`), so the review counts: run `node "$T/state.mjs" times "$S"`. It prints minutes per step, each mark's minute from the start, and the total without the pick. From the marks, take the three slowest agents (a `sent` mark to its `back` mark) and every check.
6. **Write part 10, Repeats** (`report-template.md`): run `node "$T/repeats.mjs" --site "$S"` once. It prints the recorded repeats (`playbook/REPEATS.md`) that this site's critiques found again. If it prints `no recorded repeats found` or `no critique files found`, write "None." Otherwise copy each printed line as it is. Do not edit `REPEATS.md`; the owner does.

**Over time:** write the report with what you have; anything not checked is a known gap.

## Writes

- `$S/check/round-<r>/` for each round: `result.json` and the screenshots (none in round 1 when it reused the build's check), and the three answers word for word: `critique.md` (the critic), `facts.md` (the facts reviewer) and `site.md` (the site reviewer).
- `$S/index.html`, with the fixes, joined from `$S/build/` after each fix wave; the fix builders' notes in `$S/check/build/notes.md` and `$S/check/build/notes/<id>.md`.
- `$S/check/result.json` and `$S/report.md` (scores per round, and the Time part).

## Done when

- **polish:** `state.mjs` ended it (passed, three rounds, or no gain in score or in reviewer P0–P1 findings), or it was ended with no room for another round; the last round scored the page as it stands (no fix after it); every round has a fresh critic's `critique.md`, fresh reviewers' `facts.md` and `site.md`, and a recorded score.
- **review:** the final check ran with no script errors, its result is in `report.md` (`PASS`, or `FAIL` with every problem listed as a known gap), the whole page passed the fact review or its gaps are listed, and `report.md` covers every item above, its Time and Repeats parts included.
