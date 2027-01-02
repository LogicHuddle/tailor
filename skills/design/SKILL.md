---
name: design
description: "Use when the user runs `/tailor:design <name | link | idea>`, or asks Tailor to design, draft or make a website without asking for the full process. The usual starting point - a first impression in about 15 minutes (about 50 for a place in 3D), one design made from the subject's own world, built with its motion, with nothing asked. /tailor:studio can then finish the same design."
argument-hint: "[--slug <slug>] <name | link | idea> | --restyle <existing-slug> --style <style> [--slug <new>]"
---

# Tailor: a fast first draft

`/tailor:design <name | link | idea>` is the quick run: one design, decided by Tailor, built whole with its motion, in about 15 minutes (20 to 25 when its main object is built in 3D, about 50 for a 3D place). The owner is asked nothing and picks nothing. The page is labelled a draft. Web designers use it to show a client a first impression. When the client approves it, run `/tailor:studio` with the same subject (or `--slug`): it keeps this design and finishes it.

## `--help`

If the argument is `--help` or empty, print this and stop. Do not start a run or make any folder.

```
/tailor:design [--slug <slug>] <name | link | idea>
/tailor:design --restyle <existing-slug> --style <style> [--slug <new>]

  --slug <slug>   use this folder name instead of one made from the subject
  --restyle <existing-slug>
                  copy a finished site in sites/ and redesign its look; the
                  idea, the words, the facts and every animation stay, and the
                  original is never changed
  --style <style> the style of the copy, a name from playbook/styles/
                  (bauhaus, bento, neo-brutalism, swiss-editorial, …)

  /tailor:design Asha Rao
  /tailor:design https://example.com
  /tailor:design --restyle acme --style bauhaus     makes sites/acme-bauhaus

One design, built in about 15 minutes (a 3D place: about 50), nothing asked.
Writes sites/<slug>/ in this folder and opens it.
Finish it when it is approved: /tailor:studio --slug <slug> <subject> [feedback: …]
Export the draft as it is: /tailor:export <slug> <html|astro|next>
```

## Run

1. Read the flags. **With `--restyle`, this is not a new design:** follow `${CLAUDE_PLUGIN_ROOT}/skills/studio/steps/restyle.md` from its "Start", in place of steps 2 and 3. It needs `--style`; without it, list the styles in `playbook/styles/INDEX.md` that suit the site and stop. Otherwise only `--slug <slug>` is used. `--format` is ignored here; it belongs to `/tailor:studio`.
2. **Only a new folder or a fast run.** Make the slug as in `skills/studio/SKILL.md` Start step 2. If `sites/<slug>/state.json` exists and its run is not `fast` (its `mode` field; a run with no `mode` and a step done is `full`), say "this is already a <mode> run", point to `/tailor:studio --slug <slug> <subject>`, and stop. A fast run carries on from where it stopped; when its `design.json` has `restyle_of`, it is a restyle, so carry on with `steps/restyle.md`.
3. Read `${CLAUDE_PLUGIN_ROOT}/skills/studio/SKILL.md` and follow it from "Start", with mode `fast` in step 4 in place of `full`. Then follow `${CLAUDE_PLUGIN_ROOT}/skills/studio/steps/fast.md` in place of "The loop" and its step table. The "Rules for the whole run" still hold, except where `fast.md` says otherwise: no question is asked, no agent is dispatched, and overtime never cuts a planned section or its motion. Reading those files is how this command runs; it is not calling another skill.
