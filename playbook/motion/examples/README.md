# Drawn objects: worked examples

Code for `playbook/motion/drawn-object.md`. Start at `INDEX.md`: 19 subjects and `chai-glass.html`, each listed by camera and material, with the one thing worth reading it for.

- `INDEX.md`: the rule for using them, the line a build uses to get the kit's helpers, and the list.
- `chapters.js`: the four stops of each subject: the object's place in its story, and the words shown there (§7).
- `scenes-a.js`, `scenes-b.js`: one entry per subject; `draw()` is a pure function of `t` (0 to 1) and `live` (seconds).
- `chai-glass.html`: one hero in a single file.

The drawing helpers these scenes use are now the kit, `engine/kit/draw.js`, and the stops and loop are `engine/kit/stops.js`. The scenes are written in the gallery's older form and are not edited; a build destructures the kit instead (`INDEX.md`). The gallery page that ran all 19 stays outside the repo.

Read them for how a thing is drawn. Don't recolour one for a client: the object, the palette and the words come from the client (`playbook/LESSONS.md` #1, #31). All words, names and numbers in them are samples.
