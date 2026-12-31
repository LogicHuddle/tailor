<p align="center">
  <a href="../README.md">Overview</a> &nbsp;|&nbsp;
  <b>Install</b> &nbsp;|&nbsp;
  <a href="commands.md">Commands</a> &nbsp;|&nbsp;
  <a href="how-it-works.md">How it works</a> &nbsp;|&nbsp;
  <a href="compare.md">Comparison</a> &nbsp;|&nbsp;
  <a href="tools.md">Tools and tests</a> &nbsp;|&nbsp;
  <a href="https://madewithtailor.com/">Live demos ↗</a>
</p>

# Install Tailor

## Before you start

- **[Claude Code](https://claude.com/claude-code)**
- **Node 22 or newer.** Check with `node --version`
- **npm**, which comes with Node. Claude Code uses it to download Tailor
- **Chrome, Edge, Brave or Chromium**, so Tailor can check how your page looks and moves

Tailor is tested on macOS. Windows is not tested yet.

## Install

In your terminal:

```bash
npx @logichuddle/tailor
```

If npm asks whether to install the package, press Enter. The command then runs Claude Code's own plugin commands. You can type them yourself instead:

```bash
claude plugin marketplace add LogicHuddle/tailor
claude plugin install tailor@logichuddle
```

Or inside Claude Code:

```
/plugin marketplace add LogicHuddle/tailor
/plugin install tailor@logichuddle
```

Claude Code reads the plugin list from GitHub and downloads Tailor from npm, as [`@logichuddle/tailor`](https://www.npmjs.com/package/@logichuddle/tailor). Don't run `npm install @logichuddle/tailor` yourself: that downloads the files but doesn't add the commands to Claude Code.

Restart Claude Code, then check that it works. This prints the help and starts nothing:

```
/tailor:design --help
```

## Update

Run `npx @logichuddle/tailor@latest`, or:

```bash
claude plugin marketplace update logichuddle
claude plugin update tailor@logichuddle
```

Restart Claude Code to use the new version.

## Remove

```bash
claude plugin uninstall tailor@logichuddle
```

The sites you made stay where they are.

## Run it from a copy of the code

Use this if you are changing Tailor. Your edits are used the next time you start Claude Code, with no reinstall:

```bash
claude --plugin-dir /path/to/tailor
```

Run it from a folder outside the copy, so your sites aren't saved inside it. An installed Tailor is a saved copy, so it won't show your edits.

## If something goes wrong

| Problem | What to do |
|---|---|
| `/tailor:` commands don't appear | Restart Claude Code, then run `claude plugin list` to check that Tailor is there |
| The install can't download Tailor | Run `npm view @logichuddle/tailor version`. If that fails too, check your connection and your npm settings: a company registry may block it |
| Tailor stops because of Node | Install Node 22 or newer |
| No browser found | Install Chrome, or set `CHROME_PATH` to the location of your browser |
| A run stopped part-way | Send the same command again, and it carries on |
