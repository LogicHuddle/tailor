<p align="center">
  <a href="../README.md">Overview</a> &nbsp;|&nbsp;
  <a href="install.md">Install</a> &nbsp;|&nbsp;
  <b>Commands</b> &nbsp;|&nbsp;
  <a href="how-it-works.md">How it works</a> &nbsp;|&nbsp;
  <a href="compare.md">Comparison</a> &nbsp;|&nbsp;
  <a href="tools.md">Tools and tests</a> &nbsp;|&nbsp;
  <a href="https://madewithtailor.com/">Live demos ↗</a>
</p>

# Commands

Run these in Claude Code, from the folder where you want your sites. Add `--help` to any command to see its options.

A subject can be a **name** (`Asha Rao`), a **link** (`https://example.com`) or an **idea** (`a neighbourhood bakery`). A link works best, because Tailor can read the real words, facts and brand.

## `/tailor:design`: a first look

```
/tailor:design https://example.com
```

Makes one design and builds it with its motion in about 15 minutes, or about 50 when it is a place in 3D. It asks nothing. The page is marked as a draft.

### Try a finished site in another style

```
/tailor:design --restyle acme --style bauhaus
```

Makes a copy of `sites/acme` in `sites/acme-bauhaus` with a new look: type, layout, shapes, texture and colour. The idea, the words, the facts and every animation stay the same, and your original is never changed. Add `--slug <name>` to choose the folder name. It stops if that folder already exists.

At the end it compares the two pages. If an animation is missing or the copy moves less than the original, the report says the restyle failed and why.

The style is a file name from [`playbook/styles/`](../playbook/styles/INDEX.md), such as `bento`, `neo-brutalism` or `swiss-editorial`.

## `/tailor:studio`: the finished site

What it does depends on what is already there:

| You have | Studio does this |
|---|---|
| A finished draft | Keeps the design, then completes and polishes the page |
| An unfinished draft | Asks whether to finish it first or start fresh |
| Nothing yet | Shows three designs, and you pick the one to build |

Say what you want changed after `feedback:`

```
/tailor:studio https://example.com feedback: bigger prices, less purple
```

To set a draft aside and see three new designs:

```
/tailor:studio --fresh https://example.com
```

An untouched copy of your draft is always kept in `sites/<name>/fast/`.

## `/tailor:choices`: only the designs

```
/tailor:choices https://example.com
```

Shows three designs and builds nothing. Add `--paper` for quick text cards, or `--live` for moving previews. Run `/tailor:studio` with the same subject to carry on.

## `/tailor:export`: take the code elsewhere

```
/tailor:export example astro
```

The first word is the site's folder name inside `sites/`. It works on a finished site or a finished draft.

| Format | What you get |
|---|---|
| `html` | A plain HTML folder with a small build script |
| `astro` | An Astro project |
| `next` | A Next.js project |

The export is saved in `sites/<name>/export/<format>/`. The words go in separate content files, so you can edit them without touching the design. Your original site isn't changed.

To export as soon as studio finishes, add the format: `/tailor:studio --format next https://example.com`

## `/tailor:batch`: many businesses at once

```
/tailor:batch list.md
```

Makes design choices for every subject in the list and shows them on one board.

## Good to know

- **A run stopped?** Send the same command again and it carries on.
- **Choose the folder name** with `--slug`. Use the same one each time: `/tailor:design --slug acme https://acme.com`, then `/tailor:studio --slug acme https://acme.com`
- **Sites too alike?** Tailor keeps a log of the styles it used in `sites/DIRECTIONS-LOG.md` and won't lead with the same one too often. If you want a certain style, ask for it by name and it is used anyway.
- **Too loud, or too quiet?** Tailor keeps colour calm unless the business is about colour. To get more, say so in your own words, such as "make it colourful".
- **No browser found?** Studio, choices and batch ask before they carry on. Design tells you and continues. The page is still built, but nobody has checked how it looks or moves.
- **Tested on macOS.** Windows is not tested yet.
