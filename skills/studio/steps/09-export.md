# Step 9: Export

Time box: 30 minutes. State step: `export`. It exists only when the run has a format (`html`, `astro` or `next`). It comes after review and before present. A finished fast draft has it too, once `/madewithtailor:export` sets a format.

`$T`, `$P` and `$S` are set in `SKILL.md`. `<f>` is the run's format, from `state.json`.

## Reads

- `$S/state.json` (the format).
- `$S/index.html`.
- `$S/check/result.json`.

## Does

1. **Check the labels.** Run `node "$T/check.mjs" "$S" --copy`.
   - **A fast draft** (`"mode": "fast"` in `state.json`) has its labels from the build. An older one has none, or only some: when the check prints `copy:` problems on a draft, do this. Copy `$S/index.html` to `$S/check/before-labels.html` (keep that file if it is already there), run `node "$T/label.mjs" "$S"`, and fix by hand each `x` line it prints: move words in a script to a `data-copy-json` block (`agents/builder.md` rule 12; show the same words), and wrap text that sits beside block markup in a `<span>`. Run the syntax gate if you touched a script, then check again.
   - Any other run with no labels at all is an old site. Stop. Write the refusal (`this site has no copy labels: rebuild it with a format, or label it first`) under `## Export` in `$S/report.md`, mark the step done with `{"refused":true}`, and go to the end.
   - A few `copy:` problems: fix the labels in `$S/index.html`. Labels are the only edit to the source. Run the syntax gate (`steps/06-build.md`), then check again.
2. **Write the export.** `node "$T/export.mjs" "$S" --format <f>`. It writes `$S/export/<f>/`.
3. **Build it.** First `node "$T/export.mjs" node --format <f>`. When this Node is too old, don't install or build: write "export not built" and the Node it needs as a known gap, and go to step 5.
   - `html`: `node build.mjs` in `$S/export/html`.
   - `astro` and `next`: in `$S/export/<f>`, use npm to install the packages its `package.json` lists. When that succeeds, run its `build` script with npm.
   - No network or no npm: write "export not built" as a known gap and go to step 5.
4. **Compare.** `node "$T/export.mjs" compare "$S" --format <f>`. It prints PASS or FAIL.
   - On FAIL, fix the cause. It is in the tool's output or in a source label. Never loosen the comparison. If the tool is wrong, report a tool bug.
   - Run the export, build and compare again. Retry at most twice inside the time box.
   - Then record what still fails as known gaps.
5. **Write the report part.** Write or replace `## Export` in `$S/report.md`:
   - the format and the folder;
   - the commands to run it and to build it;
   - the compare result and any gaps;
   - the export README's "Not moved" list.

## Writes

- `$S/export/<f>/`.
- `## Export` in `$S/report.md`.

Never commit or copy `export/` into the plugin folder.

## Done when

- `## Export` is in `report.md`.
- Then: `node "$T/state.mjs" done "$S" export` (with `'{"refused":true}'` for an old site).

## Late export

On a finished run or a finished fast draft, `/madewithtailor:export <slug> <f>` (`skills/export/SKILL.md`) sets the format (`state.mjs format`) and runs this step: the next `state.mjs next` gives `export`. The old form, `/madewithtailor:studio --format <f> --slug <slug> <subject>`, does the same.

## Unattended runs

Never ask. A missing network is a known gap.
