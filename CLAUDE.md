# Working on Tailor

Tailor is a Claude Code plugin that turns a name, a link or an idea into a one-page animated website made for that subject. This file is for people and agents changing the plugin. Installed copies don't load it, so any rule a run needs belongs in `skills/`, `agents/` or `playbook/`.

## Layout

- `skills/`: the commands `design` (a quick draft), `studio` (the full process), `choices`, `batch` and `export`. The steps of a studio run are in `skills/studio/steps/`.
- `agents/`: `builder` writes, `reviewer` checks the page and the facts, `critic` judges the designs, the plan and the page.
- `playbook/`: the design system. Start at `playbook/README.md`. In `styles/`, `sections/`, `motion/`, `studies/` and `industries/`, read `INDEX.md` first and open only what you need.
- `engine/tools/`: the Node tools. Each file starts with a comment on how to use it. The main ones are `check.mjs` (quality gate), `look.mjs` (screenshots), `choices.mjs` (design choices and style limits), `restyle.mjs` (a copy in another style), `tour.mjs` (goes round a 3D tour and takes its stills), `state.mjs` (run state) and `export.mjs`.
- `engine/kit/`: drawing code that gets copied into a page. `engine/kit/place/` is the machinery for 3D tours, copied into a site's source; three.js is installed there, never here.
- `engine/test/`: the tests and their fixtures.
- `docs/`: the public guides, their pictures and two demo sites.
- `.claude-plugin/`: the plugin and marketplace manifests.

## Rules

- **No templates.** Never swap new content into a ready-made design (`playbook/LESSONS.md` #1).
- **Nothing invented.** No made-up facts, numbers, logos or people about a real subject.
- **Lessons stay general.** Before adding one, search `playbook/LESSONS.md` and `playbook/REPEATS.md`. Lesson numbers are fixed because other files cite them. Never name a client.
- **One rule, one wording.** When two agents apply the same rule, both files carry the same sentence.
- **Credit sources** in `playbook/SOURCES.md`, with their licence, and write ideas in your own words.
- **No packages.** The tools use only what comes with Node 22.
- **Don't build sites in this repo.** Run the commands from another folder.

## Tests

- While editing, run `npm run test:quick`: a few seconds, no browser. The tests it skips have not passed.
- For one change, run only the tests that cover it: `node --test engine/test/<file>.test.mjs`.
- The full `npm test` takes 12 to 15 minutes and needs a browser (Chrome, Chromium, Edge or Brave). Agents run it with the shell tool's background option, wait for its completion notice and read the output once.
- Never write a wait loop (`sleep`, `until`, polling). Before you finish, stop every background command you started.
- Use `look.mjs` to look and `check.mjs --only` to measure. Use `tour.mjs` for a 3D tour. Don't write scripts that start Chrome: these close theirs. Set `CHROME_PATH` if your browser isn't found.
- When a check fails correct work, fix the check and add a test. Don't work around it in the page.
- After changing a manifest, run `claude plugin validate .`.
