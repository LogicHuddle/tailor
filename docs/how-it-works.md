<p align="center">
  <a href="../README.md">Overview</a> &nbsp;|&nbsp;
  <a href="install.md">Install</a> &nbsp;|&nbsp;
  <a href="commands.md">Commands</a> &nbsp;|&nbsp;
  <b>How it works</b> &nbsp;|&nbsp;
  <a href="compare.md">Comparison</a> &nbsp;|&nbsp;
  <a href="tools.md">Tools and tests</a> &nbsp;|&nbsp;
  <a href="https://madewithtailor.com/">Live demos ↗</a>
</p>

# How Tailor works

Tailor works like a small design studio: it learns about the business, designs for it, builds the page and checks the result.

## From a name to a site

1. **Learn the business.** Tailor reads the website or public pages and collects real facts, words, pictures and brand colours.
2. **Find the idea.** It looks for something only this business could show. A night kitchen's plate can be a clock; a bookkeeper for fishing crews can work below the waterline.
3. **Design.** Tailor picks a style that recent sites haven't overused, keeps colour calm unless there is a reason to be bold, and looks for a photo when several recent sites had none. You approve a quick draft, or pick from three designs.
4. **Prove the motion.** The main animation is measured on a simulated slow phone before the rest is built.
5. **Plan and build.** Each section answers a question a visitor would ask, and its motion helps explain the answer.
6. **Review and polish.** Separate reviewers check the design, the facts and the page. Tailor fixes what they find, in up to three rounds.
7. **Hand over.** You get the site and a report of what was checked and what is still open.

That is the full `/tailor:studio` process. `/tailor:design` is a shorter version, with no separate reviewers.

[![A night kitchen's website: as you scroll, the plate works as a clock and the food on it changes with the hour](images/scroll-night-kitchen.webp)](https://madewithtailor.com/demos/night-kitchen/tailor/)

*The night kitchen: the plate is a clock, and scrolling moves the ladle through the night.*

## What you get

Everything is in `sites/<name>/`:

| File | What it is |
|---|---|
| `index.html` | The website |
| `report.md` | What was checked, and what is still open |
| `brief.md` | What Tailor learned and what it decided |
| `facts.json` | The facts used |
| `check/` | Screenshots and check results |
| `fast/` | Your untouched draft, if studio finished one |

Beside your sites, `sites/DIRECTIONS-LOG.md` lists the style, photo use and colour of each one. Keep it: Tailor reads it so your next site doesn't look like the last.

## How it treats motion

- One main animation carries the idea, so the page doesn't move everywhere for no reason.
- It works by touch as well as by mouse. Its speed is measured on a simulated slow phone, and the report gives the result.
- Visitors who ask their device for less motion get a still version made for them.
- The words are in the page itself, so they can be read before any script runs.

The full rules are in [the motion guide](../playbook/MOTION.md).
