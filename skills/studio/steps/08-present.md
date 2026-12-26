# Step 8: Present

Time box: 15 minutes. State step: `present`.

`$T`, `$P` and `$S` are set in `SKILL.md`.

## Reads

- `$S/report.md` (the score, the known gaps, and the `## Export` part when the run has a format).

## Does

1. **Open the site and the report** in the browser: `$S/index.html` and `$S/report.md`. Use `open` on macOS, `xdg-open` on Linux, `start ""` on Windows. If nothing can open them (no desktop), print their full paths instead.

   **Unattended.** If the run has no one to show it to (it runs unattended, or nobody is there to look), open nothing. Print the full paths of `$S/index.html` and `$S/report.md`, then the short summary in step 2.
2. **Tell the owner, in a few lines** (`COPY.md` §9): where the site is, the choice built and its style and family (as `report.md` names them), the last six-line score, the time without the pick (`report.md` part 9), and the number of known gaps, samples to replace and missing facts, with a pointer to `report.md` for the rest. When the run has a format, add the export folder `$S/export/<f>/` and whether the compare passed.
3. Ask nothing. The run is over.

## Writes

Nothing new.

## Done when

- `index.html` and `report.md` are open, or their paths are printed (always printed, and nothing opened, when the run is unattended).
- The owner has the short summary.
- Then: `node "$T/state.mjs" done "$S" present`. The next `state.mjs next` prints `{"step":"done"}`.
