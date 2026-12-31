# Critique scorecard

"Take a screenshot and critique it" depends on taste and mood. This card makes a review repeatable: the same 19 questions every time, each scored with **evidence**.

**Scores**
- **2:** met, with evidence (a screenshot, a tool output, a file and line, a test answer).
- **1:** partly met, or met without evidence.
- **0:** missing.

**To ship**
- No line scores 0.
- Lines marked ★ must score 2.
- Copy the card into the site's `report.md` with the evidence for each line.

## The six-line score

Each polish round scores these six lines, 0–2 each (total 0–12), **in this order**. The order is the ranking: when two lines pull apart, the lower number wins.

- **2:** met, with evidence.
- **1:** partly met, or met without evidence.
- **0:** not met.

| # | Line | How it's checked | Built from (card lines and files) |
|---|---|---|---|
| 1 | **Not AI slop**, visual and copy | The slop list below: visual tells (purple-blue gradients, glass everywhere, identical cards, glowing blobs, the one italic serif word, emoji icons, the common defaults) and copy tells (banned words, lists of three, filler). Plus the slop tells of every style, section and motion file the page uses | Taste, Impeccable and Humanizer lessons; `COPY.md`; `README.md` common defaults; card lines 11, 16, 18, 19 |
| 2 | **Made for this business** | Competitor-swap test; the memory test; the page stays inside the picked styles' ranges and each section meets its file | Card lines 3, 15, 18, 19; `DIRECTIONS.md`; `styles/`, `sections/` |
| 3 | **Clear in 5 seconds** | Five-second answers, desktop and phone | Card lines 4–6; `STRUCTURE.md` §7 |
| 4 | **Works on a phone** | Screenshots at 360, 390, 430 and in landscape; no sideways scroll; tap targets; a touch version of every hover; frame rate with a 4× slowed CPU and real scrolling | Card lines 13–14; `TOUCH.md` |
| 5 | **Feels finished** | Hover, press, focus and form states; timings from the interaction layer; the page flows between sections, with no hard join between content sections, a moving join at every join the plan didn't keep still, and no dead stretch the plan didn't choose (the `flow` note, "The flow" below) | Card lines 7, 17; `MOTION.md`; `LESSONS.md` #32 |
| 6 | **Works for everyone** | Contrast, including measured on the pixels behind text over imagery; keyboard, with every focus stop on screen; screen reader, with scene content reachable; reduced motion and a pause control; the page complete with scripts off | Card lines 9–12; `LESSONS.md` #12–14 |

**Line 1 at 0 fails the round outright.** A round passes when every line is at 2, or when lines 1 and 2 are at 2 and the others are at 1 or more after round 3 (the report says which are short).

The 19-line card below (out of 38) stays as the detailed card. These six are its ranked summary, and `report.md` shows both: the six lines for every round, the full card for the last one.

---

## The card

### A. Fits the client

| # | Question | Evidence | From |
|---|---|---|---|
| 1 ★ | Are the client's own brand colours and fonts kept (unless a rebrand was asked for)? | `brand.mjs` output next to the page's tokens | `LESSONS.md` #2 |
| 2 ★ | Is every claim, number, name and quote traceable to `facts.json`, in the client's own words? | `engine/tools/check.mjs` passes; no paraphrased facts | `LESSONS.md` #3, #5, #6 |
| 3 | Is the hero specific: could a competitor use it unchanged? | One sentence on what in the hero only this client could own; the memory test (what would a visitor describe an hour after the first screen?) answered with a thing, not a mood | `README.md` step 2, `DIRECTIONS.md` §3 |

### B. Works for the visitor

| # | Question | Evidence | From |
|---|---|---|---|
| 4 | In five seconds, can a newcomer say what the company does and what they'd click? | Five-second test answers, desktop and phone | `STRUCTURE.md` §7 |
| 5 | Does every section answer a visitor question, with nothing left over? | The page plan table, fully filled | `STRUCTURE.md` §1–2 |
| 6 ★ | Is the one action clear, the same everywhere, and does it really work? | The route used (mailto, booking, endpoint); every form state shown | `STRUCTURE.md` §5 |

### C. Motion

| # | Question | Evidence | From |
|---|---|---|---|
| 7 | Is there one signature motion, plus a scroll-linked moment in every other section, and does every join between sections move with the site's block moves? | Motion map and Joins table; the `flow` note and `flow.svg` from `check.mjs`; a screen recording scrolling in a real browser | `LESSONS.md` #8, #32 |
| 8 | Does each motion explain something, from one loop, using compositor-only properties? | The "what it explains" column; one rAF loop in the code | `MOTION.md` principles 1–4 |
| 9 ★ | With reduced motion, does the story still read? Can anything that moves for more than 5s be paused? | Reduced-motion screenshots; the pause control | `MOTION.md` 10, WCAG 2.2.2 |

### D. Craft

| # | Question | Evidence | From |
|---|---|---|---|
| 10 | Is contrast proved for every text and UI pairing, including over motion? | `palette.mjs` output | `COLOR.md` step 6 |
| 11 | Does it avoid the common defaults and obey the brief's "do not" list? | The do-not list, checked line by line | `README.md` |

### E. Every visitor, every device

| # | Question | Evidence | From |
|---|---|---|---|
| 12 ★ | Does it work by keyboard, with visible focus, and does it make sense to a screen reader? | Tab through the page; check `aria-label`s on split text and canvases; no a11y warnings left in `check.mjs` (or each one explained) | `README.md` step 6, `SOURCES.md` |
| 13 | Is the touch version designed, with no sideways scroll at 320px and in landscape? | Touch column of the page plan; screenshots at the `TOUCH.md` §6 sizes (`check.mjs` takes 360, 390, 430 and 844×390; the critic captures the rest) | `TOUCH.md` |
| 14 | Does it run smoothly on a phone? | DevTools with 4× CPU slowdown: no stutter in the signature motion; DPR capped; animation pauses off screen | `TOUCH.md` §7 |

### F. Finish

| # | Question | Evidence | From |
|---|---|---|---|
| 15 | Does the build hold the chosen direction? Is it recognisably the card, not a safer version of it? | The direction card beside the 1440 and 390 screenshots, field by field | `DIRECTIONS.md` |
| 16 | Is the copy free of generated-copy tells, with buttons as a verb and an object and errors that say what to do? | `check.mjs` copy warnings at zero or explained; the page read aloud | `COPY.md` |
| 17 | Does every control answer: hover on a fine pointer, press, focus, and every form state (empty, error, sending, sent)? Are UI timings and curves from the interaction layer, with no `transition: all`? | Browser test recording the states; `check.mjs` | `MOTION.md`, "The interaction layer" |

### G. Held against the libraries

The `styles/`, `sections/` and `motion/` files are what a large study of animated websites was boiled down to, and `studies/` keeps the depth of the strongest moves. The build is checked against them file by file, not from memory (`LESSONS.md` #19).

| # | Question | Evidence | From |
|---|---|---|---|
| 18 | Does every section meet its `sections/` file: the layout row the plan named, the file's content rules, its phone version, and none of its slop tells? Does every moment meet its `motion/` file: technique, reduced-motion version, phone version and performance notes? | The library table below, one row per section, with screenshots at 1440 and 390 | `sections/`, `motion/`, `STRUCTURE.md` §2b |
| 19 | Does the page stay inside the ranges of the style files the picked card names (colour, type, layout, imagery, depth, motion), and avoid each file's "avoid when" cases and slop tells? | The style files from `design.json` (`styles`), checked range by range against the screenshots | `styles/`, `DIRECTIONS.md` §2b |

### Persona walks (evidence for lines 4, 7, 12, 13 and 17)

Walk the page once as each of these, and write one line per walk in `report.md`. Adapted from an open-source critique method (`SOURCES.md`). Each walk also records where the page goes still while scrolling: the section, and whether the `flow` note found it too.

- **First-timer:** has never heard of the client. In five seconds, what is this and what would they click?
- **Distracted phone user:** one thumb, interrupted halfway. Can they find the one action again without scrolling to the top?
- **Keyboard and screen-reader user:** Tab from the top. Is the skip link first, is focus always visible and never under the sticky header, does split text read as words?
- **Stress tester:** the longest name in `facts.json`, an empty form submitted, a double click on submit, a 320px screen, text zoomed to 200%.
- **The real buyer:** one persona drawn from the audience in `facts.json` (the recruiter, the clinic manager). What do they need to see before they act, and is it there?

### Counted checks (evidence for lines 5, 7–17)

Put the counts in the evidence column.

**Layout (lines 5, 11, 15; `STRUCTURE.md` §8):**
- The layout family of every section, in order: no two neighbours alike, card layouts at most twice, at most two zigzag pairs in a row.
- The hero alone on the first screen at 1440×900 and 390×844, with at most four text items and the one action visible.
- The screen test: no tile half empty or split between two sections (pinned scenes aside).
- Bento cells equal items; the whole subject in at most the hero and two more sections.
- The squint test: blur the 1440 screenshot; the headline and the one action should still be the first two things you see. No decision with more than four equal options.

**Decoration (line 11; `README.md` common defaults):** eyebrows at most one per three sections; status dots, "live" marks, counters and clocks only for real live data; no scroll cue; no control that does nothing.

**Copy (line 16; `COPY.md`):** the device counts against the limits in §2; words per screen and card bodies against §6; the rival's-name test on every heading; the fact diff of §7 done after the last rewrite; the voice sample matched, or the voice card recorded.

**Motion and robustness (lines 7–9, 14, 17):**
- Reload with scripts blocked: the page is complete, nothing stuck at opacity 0. Resize during and after an entrance: it doesn't replay.
- Motion judged from frames in a real browser (before, first movement, middle, last movement, settled), normal and reduced. A shorter duration is not reduced motion; check the distance moved. Reduced motion never removes a function (buy, open and choose still work, instantly).
- Interruption: close while opening, five toggles in a second, Escape halfway, click through a closing layer. The last action wins and focus returns to the trigger.
- Fling every scroll scene both ways: nothing sticks. Pause any swap midway: no two products half-faded. One notch, flick or swipe moves one item.
- Every autoplaying thing lists its pause conditions (hover, focus, touch, drag, tab hidden, off screen) and has a visible pause control. Watch each loop restart three times: no jump, flash or seam.
- At most one pointer-reactive effect per viewport; the nav, headline and action never move with it. Live WebGL contexts at most two or three, with a still fallback when one is lost.
- A throttled cold load at 390 and 1440: first paint is the poster, never an empty box or white flash. A loader skips on a key press and on a same-session reload.
- Both ends of every scene at a spread of sizes from 320×568 to 2560×1440, landscape phones included: no overlap, no off-screen control, no sideways scroll, no text under 12px, no visible image edge.

**The flow (lines 5, 7; `LESSONS.md` #32).** `check.mjs` writes a `flow (1440x900):` note and `flow.svg` (the motion the page adds along its length, joins marked). Each join reads `above→below: <still part>, <moving part>, <seen>`: the still part is `overlap`, `shared ground` or `none`, the moving part `moving` or `still`, and the last part says whether a visitor sees a change there, `seen (ground, scale, clip or held)` or `quiet` with any rise in px (for example `noise→proof: shared ground, moving, quiet (rise 72px)`). Read them against the plan's Joins table:
- Each `flow: hard join` (still part `none`, moving part `still`) is a numbered finding. A hard join between two content sections is at least P2.
- Each `flow: no moving join` (an overlap or a shared ground with nothing moving at the edge) is a numbered finding: P2, or P3 where the Joins table plans that join's moving join as `still` with a reason.
- `flow: too few seen joins` (a join's note ends `seen (<what>)` or `quiet`) is a P2 finding: every join is only rise, rows, wash, type-scale or drift, and the page reads as one long scroll (`LESSONS.md` #33). Each `flow: rise too small` is P3.
- Each `flow: dead scroll` stretch is a numbered finding, with the sections it covers: P2, or P3 where the plan chose stillness there with a reason. A drawing thread (`data-thread`) keeps a stretch from being dead, so a page with a thread rarely warns; read the share without the thread in the note (`MOTION.md`, "Motion range") for how much the blocks themselves move.
- Each `flow: cover with no visible edge` (a `cover` between two same-ground blocks whose covering section shows no edge: no top border, no rounded edge on another ground, no shadow showing above it, on the section, its `::before` or its first full-width panel) is a P2 finding (s16, "Later joins: the moving join").
- A note that a stretch or join is `not measurable` or `not measured` is not a pass: the reviewer judges that stretch in a real browser and says what they saw.
- `flow: no glide at desktop` on a site without `quiet_reason` is P2; smoothed scroll on touch or under reduced motion is a problem from the check and P1 (`TOUCH.md`).
- The numbers point at where to look. Motion is still judged scrolling in a real browser (`LESSONS.md` #8).

**The library table (lines 18, 19).** The critic opens every file the plan and `design.json` name; the index is not enough. One row per section:

| Section | `sections/` file and row | Content rules met | Phone version as the file describes | Slop tells found | `motion/` file | Reduced and phone versions as the file describes |
|---|---|---|---|---|---|---|

Then one row per style file: each range (colour, type, layout, imagery, depth, motion) inside or outside, and any slop tell found. A section with no file named in the plan scores line 18 at 0: it was never designed against the library. Each slop tell found is a numbered finding (P2 unless it breaks something).

**Contrast and access (lines 10, 12):** text over video measured at the lightest frame it can sit over and at every phone crop; glass panels hold 4.5:1 and turn solid without `backdrop-filter` or under reduced transparency; the dim state of scroll-brightened text at least 3:1. Split, cut-out and canvas-drawn words have a real heading or `aria-label`; decorative SVG is hidden from screen readers; focus never sits under the sticky header. Playful browsers (3D galleries, object maps) have a list a keyboard can use.

---

## Slop list

These are the marks of a page made from defaults (lines 11, 16 and 19). `engine/tools/check.mjs` reads the two blocks below and warns on each tell it finds. The lists live only here: change a tell here and the check changes with it.

One tell proves little; a cluster is the signal (`COPY.md` §2). Fix each warning, or say in `report.md` why it stays. Literal uses stay: a climbing harness, a seamless knit, the client's own name.

Each line in a block has four parts, split by ` | `: the name, where to look, how many it takes, and what to look for.

- `css`: the page's CSS, inline styles included. A regular expression.
- `elements`: CSS declarations that match the expression, counted by the elements they reach.
- `gradient`: a gradient with one colour in each of two hue ranges (degrees on the colour wheel).
- `html`: the page's markup. A regular expression.
- `words`: the visible text, as whole words. Comma-separated, any case.
- `phrases`: the visible text, as phrases. Comma-separated, any case.
- `text`: the visible text. A regular expression.

### Visual tells

- **Purple-to-blue gradient:** the stock wash behind a generated hero.
- **Backdrop-filter on 3+ elements:** glass panels as the page's look, not one overlay.
- **Emoji used as icons:** an emoji opening a card, a list item or a heading.
- **Glowing blob:** a large blurred shape or a wide glow shadow, there for mood.
- **Gradient text:** a headline filled with a gradient.

`transition: all` is checked on its own (`MOTION.md`, the interaction layer).

```tells
purple-to-blue gradient | gradient | 1 | 255-320, 190-250
backdrop-filter on 3+ elements | elements | 3 | backdrop-filter\s*:\s*(?!none)[^;}]+
emoji used as icons | html | 1 | >\s*(?![©®™])\p{Extended_Pictographic}
glowing blob | css | 1 | (?<!backdrop-)filter\s*:[^;}]*blur\(\s*(?:[3-9]\d|\d{3,})(?:\.\d+)?px|box-shadow\s*:[^;}]*\b0(?:px)?\s+0(?:px)?\s+(?:[4-9]\d|\d{3,})px
gradient text | css | 1 | background-clip\s*:\s*text
```

### Copy tells

From `COPY.md` §2. Each stands in for a fact; put the fact in its place.

- **Ban words:** one is a tell.
- **Stock lines:** openings and slogans seen on thousands of pages.
- **Residue:** chat replies, placeholders and markdown left on the page. The strongest single tell.
- **Three dots:** `...` where the ellipsis `…` belongs.

```tells
ban words | words | 1 | delve, tapestry, testament to, realm, embark, beacon, multifaceted, paradigm, myriad, plethora, meticulous, intricate, interplay, garner, boasts, elevate[sd]?, unlock, unleash, empower, harness, supercharge, seamless(?:ly)?, effortless(?:ly)?, cutting-edge, revolutionary, transformative, holistic, next-level, next-generation, world-class, best-in-class, game-chang(?:er|ing), state-of-the-art, bespoke, synergy, leverage, reimagine[sd]?, powerful, robust, nestled, unparalleled
stock lines | phrases | 1 | in today's fast-paced, unlock the power of, the future of [\w ]{1,30} is here, say goodbye to, whether you're, join thousands of, trusted by teams worldwide, imagine a world where, ready to transform your, look no further, one-stop shop, made simple, at your fingertips, in just a few clicks, elevate your
residue | text | 1 | Certainly!|\[Company Name\]|[Ll]orem ipsum|\{\{[^}]*\}\}|\*\*\w|^#{1,3}\s
three dots | text | 1 | \.\.\.
```

### Tells the critic judges

The check can't read these, so they are not in a `tells` block. The critic looks for them on the screenshots and in the text, and each one found is a numbered finding (P2 unless it breaks something). They count toward line 1 with the tells above.

- **Identical cards:** three or more cards with the same shape, the same icon-heading-line parts and the same weight, standing in for content that differs.
- **The one italic serif word:** a single word in an italic serif inside a sans headline, for flavour.
- **Lists of three:** triads of features, benefits or examples where the facts hold a different number (`COPY.md` §2).
- **Filler:** a sentence that restates its heading, a section that answers no visitor question, a lede that adds nothing the heading hasn't said.
- **The common defaults** in `README.md`, and each tell the style, section and motion files the page uses list under their own slop headings.

---

## Keeping the card honest

- **Score it before saying "done"**, and again after fixes. Keep both in `report.md`, so the change is visible.
- **Every new lesson changes the card.** When a client review in `LESSONS.md` reveals a failure that the card didn't catch, add a line or sharpen an existing one, and name the lesson in the "From" column. The card is the lessons, made checkable.
- **A 1 is not a pass by default.** Write what is missing and either fix it or record why it is acceptable for this client.
- **Look before you run the tools.** Judge the screenshots for specificity first, then run `check.mjs`, so its output doesn't anchor the judgement.
- **A fresh reviewer scores, not the builder.** A new agent or fresh context gets the screenshots, the picked card and its preview, and the library files the plan and `design.json` name. It looks before reading any notes, opens those files for lines 18 and 19, and answers ship, fix, rebuild or recapture. The builder's account of a fix is not evidence.
- **Findings are numbered,** each with a severity (P0 broken, P1 a visitor would get stuck or ask for help, P2 visible flaw, P3 polish). For every line under 2, name the findings that would raise it. The second round marks each finding resolved, partial or unresolved; partial is not ship.
- **Three failed fix rounds on one line: stop fixing it.** In a `/madewithtailor:studio` run nobody is asked: the findings still open go in `report.md` as known gaps, each with its evidence. In a hand-run review, a person may decide instead. A warning kept on purpose goes in `report.md` with its reason; more than a handful means the page, not the checker, is wrong.

## Copy into `report.md`

```markdown
## Six-line score (date, round <n>)

| # | Line | Score | Evidence |
|---|---|---|---|
| 1 | Not AI slop (0 fails the round) | | |
| 2 | Made for this business | | |
| 3 | Clear in 5 seconds | | |
| 4 | Works on a phone | | |
| 5 | Feels finished | | |
| 6 | Works for everyone | | |
| | **Total** | /12 | |

## Scorecard (date)

| # | Score | Evidence |
|---|---|---|
| 1 ★ brand kept | | |
| 2 ★ facts traceable | | |
| 3 hero specific | | |
| 4 five-second test | | |
| 5 every section answers a question | | |
| 6 ★ one action works | | |
| 7 signature + section motion | | |
| 8 motion explains, one loop | | |
| 9 ★ reduced motion + pause | | |
| 10 contrast proved | | |
| 11 defaults avoided, do-nots obeyed | | |
| 12 ★ keyboard, focus, screen reader | | |
| 13 touch designed, 320px, landscape | | |
| 14 smooth on a phone | | |
| 15 holds the direction | | |
| 16 copy without tells | | |
| 17 every control and state answers | | |
| 18 sections and motion meet their library files | | |
| 19 inside the picked styles' ranges, no slop tells | | |
| **Total** | /38 | Ship: no 0s, all ★ = 2 |
```
