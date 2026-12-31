---
name: choices
description: "Use when the user runs `/madewithtailor:choices <name | link | idea>`, or asks Tailor only for design choices for a website, without building it. Collects the facts, writes five design cards, has a critic show the strongest three, and stops at the choices page. Nothing is built and nothing is asked."
argument-hint: "[--paper | --live] [--slug <slug>] <name | link | idea>"
---

# Tailor: choices only

`/madewithtailor:choices <name | link | idea>` is the light run: the design choices for a subject, then stop. Nothing is built and the owner is asked nothing. To build one of them later, run `/madewithtailor:studio` with the same subject (or `--slug`): it carries on from these choices and goes straight to the pick.

## `--help`

If the argument is `--help` or empty, print this and stop. Do not start a run or make any folder.

```
/madewithtailor:choices [--paper | --live] [--slug <slug>] <name | link | idea>

  (no level)      still previews of the three choices (default)
  --paper         text cards only, no previews: the cheapest look
  --live          live previews, each measured on a slow phone
  --slug <slug>   use this folder name instead of one made from the subject

  /madewithtailor:choices Asha Rao
  /madewithtailor:choices --paper https://example.com

Writes sites/<slug>/ in this folder and opens the choices page.
Build one later with /madewithtailor:studio --slug <slug> <subject>.
Run the same command with a higher level to see more detail.
```

## Run

1. Read the level. At most one of `--paper` and `--live`. The mode is `think-quick` with neither, `think-paper` with `--paper`, `think` with `--live`. `--format` is ignored here; it belongs to `/madewithtailor:studio`.
2. Read `${CLAUDE_PLUGIN_ROOT}/skills/studio/SKILL.md` and follow it from "Start", with this mode in step 4 in place of `full`. Everything else is as that file says: the slug, the resume, the steps, the rules for the whole run, and the stop when `state.mjs next` prints `done` with `stoppedAt`. Reading that file is how this command runs; it is not calling another skill.
