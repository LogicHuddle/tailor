# Tailor

Tailor designs and builds an animated one-page website for any business, from a name, a link or an idea. It is made by [LogicHuddle](https://github.com/LogicHuddle). In this directory its name is `madewithtailor`, so its commands start with `/madewithtailor:`.

![Tailor: animated websites for any business. Beside the words, six websites made with it.](https://raw.githubusercontent.com/LogicHuddle/tailor/main/docs/images/banner.webp)

See finished sites at [madewithtailor.com](https://madewithtailor.com/).

## Commands

| Command | What it does |
|---|---|
| `/madewithtailor:design <name, link or idea>` | Makes one design and builds it as a draft, in about 15 minutes (about 50 for a 3D place). It asks nothing |
| `/madewithtailor:studio <name, link or idea>` | The full process, in one and a half to two hours: three designs to pick from, then build, reviews and polish. It can also finish a draft |
| `/madewithtailor:choices <name, link or idea>` | Shows three designs and builds nothing |
| `/madewithtailor:batch <list.md>` | Makes design choices for every business on a list |
| `/madewithtailor:export <site folder> <html, astro or next>` | Saves a finished site as plain HTML, an Astro project or a Next.js project |

Add `--help` to a command to see its options. It starts nothing.

## What it needs

- **Node 22** or newer.
- **A Chromium browser**: Chrome, Edge, Brave or Chromium. Without one, pages are built but not checked in a browser, and the report says so.

It has no accounts and asks for no keys or passwords. It has been tested on macOS, and not yet on Windows.

## What it does on your computer

**Runs**

- Its own Node scripts, all in `engine/tools/`. They check pages, take screenshots, compare designs and write exports.
- Your browser, in the background, with a temporary empty profile that is deleted afterwards. It never uses your own profile, logins or history. The scripts list running processes to find and close the browsers they started.
- A small web server that only your own computer can reach (`127.0.0.1`), to show some pages. For a preview you ask for, this can be Python's built-in server.
- Ordinary file commands, such as making a folder or copying a page, and your system's `open` command to show you the designs.
- npm, only for an Astro or Next.js export. It installs the packages that project lists, inside that export's folder, and builds the project to check that it matches.
- Up to three kinds of helper agent, to build, review and critique. They work on the site's files on your computer.

**Reads**

- The pages, pictures and files you give it, and the sites it has made.
- The environment variables `CHROME_PATH`, if you set it, and `PATH`, to find your browser. On Windows it also reads the standard program folder locations.

**Writes**

- The website, its facts, designs, screenshots and reports, in `sites/` in the folder you run it from. A batch writes in `thinking/`.
- A short log of past designs beside them, so new sites don't look like old ones.
- Temporary files in your system's temporary folder.

**Fetches**

- Public web pages about the business, through Claude's web search and web page tools.
- The address you give it, and that page's stylesheets, to read the brand's colours, fonts and logo.
- Packages from the npm registry, only for an Astro or Next.js export.
- A page may load its fonts or other files from the web when your browser opens it.

It has no server of its own, no tracking, and sends nothing to LogicHuddle. Claude handles your requests and the pages it reads, as in any Claude Code session.

## Help

- [Guide to every command](https://github.com/LogicHuddle/tailor/blob/main/docs/commands.md). It writes the commands under Tailor's own name; here, put `/madewithtailor:` in front.
- [How it works](https://github.com/LogicHuddle/tailor/blob/main/docs/how-it-works.md)
- [Report a problem](https://github.com/LogicHuddle/tailor/issues)
- Licence: [Apache 2.0](https://github.com/LogicHuddle/tailor/blob/main/LICENSE)
