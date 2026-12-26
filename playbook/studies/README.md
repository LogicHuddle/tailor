# Studies: how to read one

A study is one design move learned in depth. It keeps both the why behind each decision and the craft that makes the move feel right: timings, curves, order, layout and the phone version. It is written in our own words and drawn from several designs that use the same move for different subjects. So it teaches a move, not a site.

The library files in `styles/`, `sections/` and `motion/` say what to do and why. A study adds the whole move: one idea that every part serves, and the numbers to start from. Library files link to the studies that deepen them, and `INDEX.md` lists every study.

## When a run opens a study

- **Concept:** read `INDEX.md` before drafting any card, and shortlist the studies that suit the subject (open each for "The idea" and "Use it when / not when"). Each card leads with a different move, a studied one where the subject can carry it honestly, and names its studies in `directions.md`, lead first. A study whose index line says "picked by layout" is named by every card or section that meets its condition.
- **Options:** build the preview for that choice from the study's Craft section, not from memory.
- **Plan:** `plan.md` names, per section, the study used and the starting values taken, or says `none fits`. For example: "stage: s07, re-tint 1.0s, intro order name → product → controls → buy".
- **Build:** open every study `plan.md` names before writing that section.
- **Plan critique and polish:** check that each named study was followed, including its phone and reduced-motion versions.

## The nine sections

Every study has these headings, in this order. `engine/test/studies.test.mjs` checks them.

1. **The idea.** One sentence: what the move makes the visitor understand or feel.
2. **How the parts fit.** The parts of the move, how each serves the idea, and what breaks if one is left out.
3. **Decisions.** A table of decisions, each with why it works. 6–12 rows.
4. **Craft.** Starting values grouped by part (for example layout and units, the switch or scene, input, intro, idle, feedback). Each value is a range or a starting value, with what it does.
5. **Phone.** How layout and input change on a phone. A decision, not a squeeze.
6. **Reduced motion.** What the move becomes, designed rather than switched off.
7. **Use it when / not when.** The subject shapes it suits (`one-product-variants`, `range`, `service`, `person`, `place`) and the cases where it fails.
8. **Don't take.** What must not come across into a build.
9. **Library links.** The library files and techniques it deepens.

A study file is named `sNN-<technique>.md`, and its title starts with its ID: `# sNN: <what the move does>`. The title describes the technique, never where it came from.

## Using starting values

- **Start there.** A starting value is where a first build begins, not a rule.
- **Move along the range for the stated reason.** Each range says what moves you along it: a heavier product, a calmer brand, more variants, a smaller screen. Move only for that kind of reason, and only as far as the reason asks.
- **Write the value used in `plan.md`.** Name the study and the value, and say why if it differs from the starting value. The critic checks the build against it.
- **Never take a number without its reason.** If you can't say what a value does on this page, don't use it.

## "Don't take" applies to the build

Section 8 is a rule for the build, not advice. The site keeps the move and the craft, and takes nothing else: no product, palette, font, interface theme, layout or wording from the designs behind the study. The site's look comes from its own tokens (`COLOR.md`, `TYPE.md`, `MOTION.md`). If the build looks more like any one design than the study does, it has gone wrong. `LESSONS.md` wins over any study.
