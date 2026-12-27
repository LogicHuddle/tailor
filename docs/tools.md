# Tools and tests

For people working on Tailor itself. You don't need these to make a site. [`CLAUDE.md`](../CLAUDE.md) holds the working rules.

## Where things are

| Folder | What it holds |
|---|---|
| `playbook/` | The design rules: colour, type, motion, copy, structure and more. Start at [its README](../playbook/README.md) |
| `skills/` | The five commands |
| `agents/` | The builder, the reviewer and the critic |
| `engine/tools/` | The tools below. They need Node 22 and nothing else to install |
| `engine/test/` | The tests |

Sites are written to `sites/<name>/` in the folder you run Tailor from. Don't build them inside this repo.

## Tests

```bash
npm run test:quick                            # no browser, a few seconds: use while editing
node --test engine/test/<file>.test.mjs       # one file
npm test                                      # everything, about 12 minutes: run before merging
```

Tests skipped by the quick run have not passed. Only `npm test` runs them.

## Tools

```bash
# Check a page: phone sizes, focus, contrast, motion, copy
node engine/tools/check.mjs sites/<name>
node engine/tools/check.mjs sites/<name> --only "fps,script errors" --section <id>

# Take screenshots at every width
node engine/tools/look.mjs sites/<name> --section <id> --out <folder>

# Work on one section at a time (also: join, get <id>, preview <id>)
node engine/tools/blocks.mjs split sites/<name>

# Design choices (also: render, pick <id>)
node engine/tools/choices.mjs validate sites/<name>

# Time spent on each step
node engine/tools/state.mjs times sites/<name>

# Colours and brand
node engine/tools/palette.mjs ground=#F4F5F1 ink=#151A3A accent=#2D3FE0
node engine/tools/brand.mjs https://example.com/

# Which browser Tailor will use
node engine/tools/browser.mjs
```

Tailor looks for Chrome, then Chromium, Edge and Brave. To use another one, set `CHROME_PATH` to its location.
