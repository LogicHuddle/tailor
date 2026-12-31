---
name: batch
description: "Use when the user runs `/madewithtailor:batch <list.md>`, or asks Tailor for design choices for many subjects at once. Runs the choices for every row of a list, unattended, and opens one board of the results."
argument-hint: "[--level paper|quick|live] [--parallel N] <list.md>"
---

# Tailor: choices for many subjects

## `--help`

If the argument is `--help`, print this and stop.

```
/madewithtailor:batch [--level paper|quick|live] [--parallel N] <list.md>

  --level paper|quick|live   how far each row goes (default: quick)
                             paper: text cards; quick: still previews;
                             live: live previews, measured on a slow phone
  --parallel N               run at most N rows at a time (default: all)

  /madewithtailor:batch thinking/batch.md

Writes thinking/<batch>/ in this folder and opens one board of the results.
Build a row later with /madewithtailor:studio --slug <slug> <subject>, from the batch folder.
```

## Run

`$T` is `${CLAUDE_PLUGIN_ROOT}/engine/tools`; take the plugin root, and the four paths every dispatch starts with, as `skills/studio/SKILL.md` says ("Dispatching an agent"). Check `node --version` is 22 or later first. Then, unless the level is `paper`, run `node "$T/browser.mjs"`; if it exits 1, ask once for the whole batch, as `skills/studio/SKILL.md` Start step 1 says, before any row starts.

`/madewithtailor:batch [--level paper|quick|live] [--parallel N] <list.md>` thinks over many subjects and puts the results on one board. The level is `quick` unless `--level` says otherwise. If no list is given, use `thinking/batch.md` in the working folder.

1. Run `node "$T/board.mjs" init <list.md> <working folder>/thinking --level <level>`, with `live` passed as `think`. It prints the batch folder: call it `$B`. It prints `skipped N: …` on stderr for rows it could not use; pass that on to the owner. If it exits with an error, say what it printed and stop.
2. Read `$B/batch.json`. Dispatch one `general-purpose` agent per row in `rows`, all at once, or `--parallel N` at a time if given. Each prompt is the four paths (`Site` is `$B/sites/<slug>`) and `unattended`, plus the line `Working folder: <absolute batch folder>` (`$B` written out in full) and this job: `follow <plugin root>/skills/choices/SKILL.md for "/madewithtailor:choices <flag> --slug <slug> <the row's url>"; the run is unattended; when the loop stops, reply with the slug and the last step`. The flag comes from the level: `paper` is `--paper`, `quick` is none, `live` is `--live`. Use the plugin's own `SKILL.md` path, written out in full.
3. When every agent is back, run `node "$T/board.mjs" serve "$B"` in the background. It prints the board's URL. If port 4174 is busy, pass `--port <free port>`. Open that URL.
Batch rows share the batch's own directions log, `$B/sites/DIRECTIONS-LOG.md`, beside the row site folders. It starts empty, and each row adds its offered cards at the end of its directions critique (`choices.mjs log`). Rows run at the same time, so a row sees only the rows that got there first: a batch sees itself in part. That is accepted (`DIRECTIONS.md` §5). The board's tally shows the whole batch.

4. Tell the owner how many rows are done and how many stopped early, and the board's URL.
