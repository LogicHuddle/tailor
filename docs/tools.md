<p align="center">
  <a href="../README.md">Overview</a> &nbsp;|&nbsp;
  <a href="install.md">Install</a> &nbsp;|&nbsp;
  <a href="commands.md">Commands</a> &nbsp;|&nbsp;
  <a href="how-it-works.md">How it works</a> &nbsp;|&nbsp;
  <a href="compare.md">Comparison</a> &nbsp;|&nbsp;
  <b>Tools and tests</b> &nbsp;|&nbsp;
  <a href="https://madewithtailor.com/">Live demos ↗</a>
</p>

# Tools and tests

For people working on Tailor itself. You don't need these to make a site. [`CLAUDE.md`](../CLAUDE.md) holds the working rules.

## Where things are

| Folder | What it holds |
|---|---|
| `playbook/` | The design rules: colour, type, motion, copy, structure and more. Start at [its README](../playbook/README.md) |
| `skills/` | The five commands |
| `agents/` | The builder, the reviewer and the critic |
| `engine/tools/` | The tools below. They need Node 22 and nothing else to install |
| `engine/kit/` | Code copied into a site: the drawing kit, and `place/`, the machinery for [3D tours](../engine/kit/place/README.md). three.js and esbuild are installed in the site, never here |
| `engine/test/` | The tests |

Sites are written to `sites/<name>/` in the folder you run Tailor from. Don't build them inside this repo.

## Tests

```bash
npm run test:quick                            # no browser, a few seconds: use while editing
node --test engine/test/<file>.test.mjs       # one file
npm test                                      # everything, 12 to 15 minutes: run before merging
```

Tests skipped by the quick run have not passed. Only `npm test` runs them.

## Release a new version

People install Tailor from npm, as `@logichuddle/tailor`. Merging into `main` publishes nothing. A new version goes out when you publish a release on GitHub:

1. Raise the version in `package.json` and `.claude-plugin/plugin.json` (both must match), and merge that into `main`.
2. On GitHub, open **Releases**, then **Draft a new release**. Create the tag `v` and the version, such as `v0.5.0`, with `main` as the target.
3. Press **Generate release notes**, edit them, and press **Publish release**.

GitHub then runs the tests and sends that version to npm. It stops if the tag doesn't match the version, or if the tagged code isn't on `main`. A draft or a pre-release isn't sent until it becomes a full release, and a version npm already has is never sent again. If a run fails for a passing reason, run it again from the **Actions** tab.

**Set it up once:**

1. Publish the first version by hand, because npm can only trust a package that exists. Set `TAILOR_BANNED_TERMS_FILE` to your list of private names, kept outside the repo, then run `npm publish`.
2. On GitHub, save the same list as a repository secret called `BANNED_TERMS`.
3. On npmjs.com, open the package's settings and add a trusted publisher: GitHub Actions, `LogicHuddle`, `tailor`, `release.yml`, and tick direct publishing with `npm publish`. npm drops it if nothing is published within two days, so do this just before a release.

npm shows how many times it was downloaded, never by whom. Updates and bots count too, and one install can count more than once.

## Tools

```bash
# Check a page: phone sizes, focus, contrast, motion, copy
node engine/tools/check.mjs sites/<name>
node engine/tools/check.mjs sites/<name> --only "fps,script errors" --section <id>

# Take screenshots at every width
node engine/tools/look.mjs sites/<name> --section <id> --out <folder>

# Go round a 3D tour: the loader, paths against walls, the camera, every place and room button, how much of the 3D is covered, the version with no 3D.
# --stills first takes the page's pictures of its own scene (run it after any change to the scene)
node engine/tools/tour.mjs sites/<name> --stills
node engine/tools/tour.mjs sites/<name> --only walks,camera --sizes 1440x900

# Work on one section at a time (also: join, get <id>, preview <id>)
node engine/tools/blocks.mjs split sites/<name>

# Design choices (also: render, pick <id>)
node engine/tools/choices.mjs validate sites/<name>

# Styles: which are allowed for a site, and which recent sites used too often
node engine/tools/choices.mjs styles sites/<name>

# Measure how much of a finished page sits on coloured grounds
node engine/tools/check.mjs sites/<name> --only colour

# Fill the lead style, photo use and colour strategy of older rows in sites/DIRECTIONS-LOG.md (safe to run again)
node engine/tools/choices.mjs backfill-styles sites

# Restyle: make the copy, then compare its motion with the original
node engine/tools/restyle.mjs start sites/<name> --style bauhaus
node engine/tools/restyle.mjs compare sites/<name> sites/<name>-bauhaus

# Time spent on each step
node engine/tools/state.mjs times sites/<name>

# Colours and brand
node engine/tools/palette.mjs ground=#F4F5F1 ink=#151A3A accent=#2D3FE0
node engine/tools/brand.mjs https://example.com/

# Which browser Tailor will use
node engine/tools/browser.mjs
```

The style limits are in `STYLE_LIMITS` in `choices.mjs`: a style rests for 3 sites and leads at most 4 of the last 30, and at most 10 of the last 30 open on a full-bleed photo.

The colour and photo limits are in `LOOK_LIMITS` in `choices.mjs` and `CALM` in `lib/colour.mjs`. A design is calm (a quiet ground, one strong colour, up to 25% of the page on coloured grounds) unless it gives a reason to be bold, and the four sites after a bold one are calm. When 3 of the last 5 sites open with no photo, the next one shows a photo or says why it can't.

`tour.mjs` needs the page to call `exposeTour` from the place kit. It fails a page with no loader, with a current item scrolled out of sight, or with panels across the bottom over a quarter of the 3D's height on a wide screen. It measures how much of the 3D the page covers in every view (about 20% is the aim, 35% on a phone), and warns over 1.5 million triangles (600,000 on a phone). It counts how often each view is still drawn once it has settled, and warns when a still scene keeps drawing. It saves a picture of every stop, place and room in `sites/<name>/check/tour/`, with one sheet per screen size. It exits 1 on any fault, and it never measures speed: that needs a real phone. Nor can it say whether a place looks real: compare it with photographs.

Tailor looks for Chrome, then Chromium, Edge and Brave. To use another one, set `CHROME_PATH` to its location.

## A worked example

[How the Raigad Fort demo was built](demos/raigad-fort/HOW-IT-WAS-BUILT.md) goes through a realistic 3D site from first version to last, with its full source. It is for learning, not a template.
