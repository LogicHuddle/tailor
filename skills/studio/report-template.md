# Report template

Step 7 (`steps/07-polish.md`, the review) copies this into `$S/report.md` and fills it in. Plain English, short sentences, no hype (`playbook/COPY.md`). The decision first, then only what the reader lacks (`COPY.md` §9): no retold brief, no "compiled from", no chat wrapper, no guesses. Where a part has nothing to say, write "None." Don't delete the part.

The line in italics under each heading says where its content comes from. Delete those lines in the finished report.

---

# <Client name>: build report

**Built:** <date> · **Choice:** <id and name of the design built> · **Style:** <the titles of its `styles` files, and its family> · **Last score:** <total>/12 (round <n>) · **Check:** <PASS or FAIL> · **Known gaps:** <n> · **Samples to replace:** <n, stand-ins included> · **Missing facts:** <n>

<One or two sentences: what was built, and what the owner must do before it goes live.>

*From: `state.json`, `design.json`, the counts below.*

## 1. Mode and assumptions

- **Mode:** <real | thin | idea>
- <Each assumption, one line. In idea mode the first is the guess about what the idea means.>
- **Thin profile:** <the `frame.thin_profile` line, and what to ask the owner for: the facts that would give each card its own starting point. "No." if it is not set.>
- **Playbook candidate:** <"`industry.md` was written for this kind of site; consider adding it to `playbook/industries/`." or "None.">

*From: `facts.json` `mode` and `assumptions`; `choices.json` `frame.thin_profile`; `industry.md`, if it exists.*

## 2. Directions offered

*A kept draft: no table. Write "The approved draft was kept", then what `steps/kept-draft.md` ("polish and review") asks for.*

| Choice | Slot | Name | Style | Family | Shown or benched | Why it was offered, or why benched |
|---|---|---|---|---|---|---|
| <id> | | | | | | |

*All five cards, the shown three first. For a free card (`d`, `e`), put its bet in the last column.*

*Style is the title (the first heading) of each file in the card's `styles`, joined with " + ", as the choices page shows it.*

- **Why these three:** <`why_these`, in a sentence or two.>
- **Free cards:** <"A free card won a place: <id>, <name>." or "Both free cards were benched." Then the critic's one line on each benched card.>
- **Recommended:** <id>, because <reason>.
- **Picked:** <id>, in <its style titles> (<family>). <"The owner picked it." or "Picked by default: the run was unattended.">
- **The critique's findings:** <the numbered findings from the directions critic, with what was done about each, or "None.">

*From: `directions.md` and `choices.json` (`slot`, `bet`, `family`, `styles`, `shortlist`, `why_these`); the critic's shortlist section in `choices/critique.md`; `choices/critique.md` (the findings and the "Pick" line, which says if the pick was the default); `design.json`.*

## 3. Structure

<The sections in order, one line each: the visitor question it answers and its `sections/` file and row. Then one or two sentences on why this order and this length suit this audience. Then the plan critic's findings and what was done, or "None.">

*From: `plan.md` and its critique.*

## 4. Build changes

<Each change the build or polish made against `design.json` or `plan.md`, one line each: where, what changed, and why (a fact review, a reviewer's or critic's finding, a phone or reduced-motion problem). List every `CARD TRADE` line from the build notes here too, with the site reviewer's ruling from `site.md`. "None." if the page follows both.>

*From: `check/build/notes.md` and every file in `check/build/notes/`; each round's `critique.md`, `facts.md` and `site.md`.*

## 5. Score per round

| Round | 1 Slop | 2 This business | 3 Five seconds | 4 Phone | 5 Finished | 6 Everyone | Total /12 | Facts (P0–P1) | Site (P0–P1) | Passed |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | | | |

The six lines come from the round's `critique.md`. The Facts and Site columns count the P0 and P1 findings in the round's `facts.md` and `site.md`; any above 0 fails the round.

- **Result:** one of:
  - "Every line at 2 in round <n>."
  - "Passed on the round-3 rule: lines 1 and 2 at 2, others at 1 or more. Short: line <n> at 1 (<what is missing>)."
  - "Did not pass. Last round <n>. Short: line <n> at <0 or 1> (<what is missing>), …" Name every line under 2. If line 1 was at 0 in any round, say so: it fails that round outright.
- **Why polish ended:** <passed, three rounds, no gain on the round before (the score didn't rise and the reviewers' P0–P1 count didn't fall), or no time for another scored round (its open findings are known gaps).>

*From: `state.json` (`polish.rounds`); each round's three review files in `check/round-<r>/`: `critique.md` (the critic), `facts.md` (the facts reviewer) and `site.md` (the site reviewer).*

## 6. The 19-line card

<The card from `playbook/SCORECARD.md` ("Copy into `report.md`"): score and evidence for every line, total /38, and whether it ships (no 0s, every ★ line at 2).>

### Library table

<The critic's table: one row per section (its `sections/` file and row, content rules, phone version, slop tells, `motion/` file, reduced and phone versions), then one row per style file (each range inside or outside, slop tells).>

### Persona walks

- **First-timer:** 
- **Distracted phone user:** 
- **Keyboard and screen-reader user:** 
- **Stress tester:** 
- **The real buyer:** 

### Check problems

<The final `check.mjs` result: "PASS.", or "FAIL: the check failed." followed by every item in `problems`, word for word, each with what it means on the page. Each is also a known gap in part 7.>

### Check warnings

<Every `check.mjs` warning from the final `check/result.json`: fixed, or kept with the reason. "None." if there are none.>

### Slow phone

<Frame-rate numbers for the previews and the page, with one line saying headless numbers are pessimistic. Then whether the page was tried on a real mid-range phone: which one and what was seen, or "Not tried on a real phone. Do this before showing a client.">

*From: the last critic's answer (`check/round-<r>/critique.md`), `check/result.json` (`pass`, `problems`, `warnings`, `notes`).*

## 7. Known gaps

<Each gap on one line: where, what is wrong, the evidence, and why it was left (budget ran out, over time, no time for another scored round, three rounds on one line, a frame rate still under the floor after the degrade path, removing it would break the page). Include sections not built (the build ran over time), findings still open from the last round's `critique.md`, `facts.md` and `site.md` (with their P0–P3 number), every problem the final check still reports (the line from `problems` is the evidence), and steps that ran over time. "None." if none.>

*From: the last round's open findings (`critique.md`, `facts.md`, `site.md`); `check/result.json` `problems`; `state.json` (`build.built` against the section count, `overTime`); the final fact review's leftovers.*

## 8. To replace, to supply, not checked

### Sample content to replace

<Idea mode only. Each sample fact, and each stand-in from the assumptions (a stand-in name, say): where it shows on the page, and what real thing goes there. For a stand-in name, how far it was checked against real businesses (`LESSONS.md` #28). "None." in real and thin mode.>

*From: `check/result.json` `samples`; `facts.json` `assumptions`.*

### Missing facts

<Each missing fact: what the page needs and where it shows (a price, a phone number, a photo). Also any asset whose rights the owner should confirm.>

*From: `check/result.json` `gaps`; `facts.json` entries marked `missing`.*

### Checks skipped

<Each check that did not run, and why (for example: "Chrome not found, so the browser checks were skipped: keyboard focus, contrast over imagery, the phone sizes, the slow phone"). Include the preview check if `choices.mjs render` printed "preview check skipped" because Chrome was missing. "None." if all ran. If any ran short of this, the score lines that depend on them say so.>

*From: `check/result.json` `skipped` and `notes`; the `render` output in step 4.*

## 9. Time

| Step | Minutes |
|---|---|
| <step> | <n> |

- **Slowest agents:** <the three slowest, one line each: the mark's label without `sent`, and its minutes from `sent` to `back`.>
- **Checks:** <each check, one line: its label and its minutes from `sent` to `back`; "round 1 reused the build's check" when it did.>
- **Total without the pick:** <n> minutes. The pick waited <n> minutes. <Export and present come after this report and are not in it.>

*From: `node "$T/state.mjs" times "$S"` (minutes per step, each mark's minute from the start, the total without the pick), run after `done review`. The review step writes this part after `done review`, before part 10.*

## 10. Repeats

<Each line `repeats.mjs` prints, copied as it is ("a hole: <id> <title> (<n> findings), caught by <where>"). "None." when it prints `no recorded repeats found` or `no critique files found`.>

*From: `node "$T/repeats.mjs" --site "$S"`, run once when the report is written. The review step fills it after the Time part.*
