# Step 5b: Plan critique

Time box: 8 minutes. State step: `plan-critique`.

`$T`, `$P` and `$S` are set in `SKILL.md`. Every agent dispatch below also starts with them as absolute paths (`SKILL.md`, "Dispatching an agent").

## Reads

- `$S/plan.md`, `$S/brief.md`, `$S/design.json`, `$S/facts.json`.
- Every `sections/` and `motion/` file the plan names, and every study in the page plan's Study column.
- `$P/STRUCTURE.md` §2c.
- `$P/MOTION.md` "Block moves" and principle 16, and `$P/studies/s16-one-continuous-place.md`, for the joins.

## Does

On a resume: if `$S/check/plan-critique.md` has a verdict, do not dispatch the critic again; if `$S/check/plan-facts.md` exists, do not dispatch the facts reviewer again. Dispatch alone whichever of the two is missing (the facts reviewer if only the critique is there, the critic if only the facts file is). Once both files exist, read them and carry on from step 3; skip step 3 if "Fixes" is already at the end of `plan-critique.md`. Apply every fix with edits to the lines that change, never by writing `plan.md` again in full.

1. **Dispatch a fresh `madewithtailor:critic` in `plan` mode** (`LESSONS.md` #11, #18). Before the two dispatches, run `mkdir -p "$S/check"`: neither agent makes folders. Give the critic only:
   - the paths of `plan.md`, `brief.md`, `design.json` and `facts.json`;
   - the paths of every `sections/` and `motion/` file the plan names, under `$P/`;
   - the paths of every study in the page plan's Study column, under `$P/studies/`;
   - the paths of `$P/MOTION.md` and `$P/studies/s16-one-continuous-place.md`;
   - the path of `$P/motion/pinned-scenes-and-scroll-stories.md`;
   - the answer file: `$S/check/plan-critique.md`. The critic writes its full answer there itself, and returns only its verdict and one line per numbered finding (id, severity, a few words);
   - the task: answer `STRUCTURE.md` §2c, items 0–4, in the fresh-reviewer format of `SCORECARD.md` (verdict first, numbered findings with severities); and check that each named study is followed in the plan (its decisions present, its starting values used or a reason given, its phone and reduced-motion versions in the touch and motion rows). A missing Study cell is a P2 (`LESSONS.md` #31). A fact id in the Proof cell of more than one section, with no reason in that row for the repeat, is a P2. So is the same line of copy given to two sections, unless the row says why, and a link in the plan that is not in `facts.json`. A contact row with no form, only mail links, is a P2 (`$P/sections/16-contact-forms-and-signup.md`). So is a nav that scrolls away with the hero, or a phone version with no menu button (`$P/sections/01-navigation-and-menus.md`, the plain bar). Check every pin's length against its beats, by `motion/pinned-scenes-and-scroll-stories.md` techniques 1 and 2 (ramps of 0.3 to 0.4, holds of half a screen or more). Check it as pinned scroll, not track height: pinned scroll is the track minus one screen. A change is one ramp with its hold. A pin with more than about 0.9 of a screen of pinned scroll per change is a P2. So is a pin with an empty half of the stage: the lower or upper half of the pinned frame holds no content at any beat. The plan must state each pin as "pinned scroll N screens, track N+1 screens"; a pin stated only as a track length is a P2. And check the joins (`madewithtailor:critic`, "The joins"; `LESSONS.md` #32): every boundary has a row in the Joins table; no block enters or leaves with a move outside `design.json` `block_moves`; at most one join explains; at least two seen joins (`LESSONS.md` #33); the house joins used, unless the page is quiet: quiet joins `rise`, seen joins `cover`, and each `cover` between two sections of the same tone naming its edge; `cover` rows and pinned scenes three at most, and at most one pinned scene with two covers; the thread row in the motion map starting at the signature's last lit point, never crossing text and ending at the one action, or `none` with the reason from `design.json`; no per-heading text reveal unless the plan says why.

   Never give it your reasoning or notes.

   **In the same message, dispatch `madewithtailor:reviewer` in `facts` mode** with effort `low` (`SKILL.md`, "Dispatching an agent"), on the plan as written: the paths of `plan.md` and `facts.json`, and the answer file `$S/check/plan-facts.md`. It checks every quoted line of copy in the plan against `facts.json` and writes its answer there itself.
2. **Read `$S/check/plan-critique.md` and `$S/check/plan-facts.md`**, written by the critic and the facts reviewer; never retype them.
3. **Fix what it finds in `plan.md` before any building**: P0 and P1 always; P2 and P3 when the fix is on paper and cheap. Replace the weakest section if the critic names a better one, with its file and row. Re-sketch a section if the critic shows its chosen idea is not the strongest of the three.
4. **Write what you changed** under "Fixes" at the end of `plan-critique.md`, one line per finding: fixed (how), or kept (why).
5. **Fix the facts.** Fix every line `plan-facts.md` can't trace in `plan.md` before the build: quote the client's words, or take the line out. Then check yourself, with no further dispatch, only the quoted lines your fixes added or changed in `plan.md` against `facts.json`.
6. If the number of sections changed, record the new count: `node "$T/state.mjs" sections "$S" <N>`. It changes only the count and keeps the plan step's time.

## Writes

- `$S/check/plan-critique.md`: the critic's answer (written by the critic) and the fixes. `$S/check/plan-facts.md`: the fact review.
- `$S/plan.md`, fixed.

## Done when

- `check/plan-critique.md` exists, written by a critic that never saw your reasoning.
- Every P0 and P1 finding is fixed in `plan.md`; every other finding is fixed or answered under "Fixes".
- Every boundary has a row in the Joins table, and every Block move cell is from the set.
- The house joins are checked: holds within three a page. If `design.json` has a `thread`, its row starts at the signature's last lit point and ends at the one action.
- The fact review of `plan.md` is in `check/plan-facts.md`, and every line it flagged is fixed in the plan.
- The section count in `state.mjs show "$S"` (`steps.plan.detail.sections`) matches the plan.
- Then: `node "$T/state.mjs" done "$S" plan-critique`.
