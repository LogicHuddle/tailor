# Commands

Run these in Claude Code, from the folder where you want your sites. Add `--help` to any command to see its options.

A subject can be a **name** (`Asha Rao`), a **link** (`https://example.com`) or an **idea** (`a neighbourhood bakery`). A link works best, because Tailor can read the real words, facts and brand.

## `/tailor:design`: a first look

```
/tailor:design https://example.com
```

Makes one design and builds it with its motion in about 15 minutes. It asks nothing. The page is marked as a draft.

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
- **No browser found?** Studio, choices and batch ask before they carry on. Design tells you and continues. The page is still built, but nobody has checked how it looks or moves.
- **Tested on macOS.** Windows is not tested yet.
