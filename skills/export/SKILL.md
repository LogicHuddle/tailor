---
name: export
description: "Use when the user runs `/madewithtailor:export <slug> <html|astro|next>`, or asks to export a site Tailor has already built as a plain HTML folder, an Astro project or a Next.js project. Needs only the site's folder name, never the subject again."
argument-hint: "<slug> <html|astro|next>"
---

# Tailor: export a site or a draft

`/madewithtailor:export <slug> <format>` exports a site that `/madewithtailor:studio` has finished, or a draft that `/madewithtailor:design` has finished, with all copy in `content/*.json`. It changes nothing in the site but its copy labels, and only where they need adding or fixing (words held in a script move to a data block).

## `--help`

If the argument is `--help`, or the slug or the format is missing, print this and stop.

```
/madewithtailor:export <slug> <html|astro|next>

  html    a plain HTML folder with a small build script
  astro   an Astro project
  next    a Next.js project

  /madewithtailor:export asha-rao next

Reads sites/<slug>/ in this folder and writes sites/<slug>/export/<format>/.
Works on a finished site (/madewithtailor:studio) or a finished draft (/madewithtailor:design).
```

## Run

`$T` is `${CLAUDE_PLUGIN_ROOT}/engine/tools` and `$P` is `${CLAUDE_PLUGIN_ROOT}/playbook`; take the plugin root as `skills/studio/SKILL.md` says ("Dispatching an agent"). `$S` is `sites/<slug>` in the working folder.

1. Check the format is `html`, `astro` or `next`, then run `node "$T/export.mjs" node --format <format>`: it says whether this Node can build that format (Astro needs a newer one than the rest). If the format is wrong or the line says Node is too old, say so, with the version it needs, and stop. Change nothing.
2. If `$S/state.json` doesn't exist, say "no Tailor site called <slug> in this folder" and stop.
3. Run `node "$T/state.mjs" next "$S"`. Go on when it prints `done` with no `stoppedAt` (a finished site), `done` with `"mode":"fast"` (a finished draft), or `export` (an export that was started). Anything else isn't finished: say so, give the line to finish it (`/madewithtailor:design --slug <slug> <subject>` when `state.json` has `"mode": "fast"`, else `/madewithtailor:studio --slug <slug> <subject>`), and stop. Export nothing.
4. Run `node "$T/state.mjs" format "$S" <format>`, then `node "$T/state.mjs" next "$S"`. It gives `export`. If it gives `done`, this format was already exported: say where (`$S/export/<format>/`) and stop.
5. Read `${CLAUDE_PLUGIN_ROOT}/skills/studio/steps/09-export.md` and do the step, then `node "$T/state.mjs" done "$S" export` as it says.
6. Tell the owner, in a few lines: where the export is, whether it built, whether the compare passed, and that `report.md` has the details under `## Export`. For a fast draft, say it is still a draft: the export keeps every fault on the report's "Not done yet" list. Ask nothing.
