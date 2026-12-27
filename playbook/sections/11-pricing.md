# Pricing

Pricing answers the visitor's fifth question, **"What does it involve?"** (`STRUCTURE.md` §1): what it costs, what they get for it, and what they commit to. Someone who has scrolled this far is already half convinced. The section's jobs:

1. **Make the price findable and plain.** A real figure, its currency, its tax status and its period, where the visitor expects it.
2. **Make options comparable at a glance.** The visitor should be able to scan across, not work things out from what is missing.
3. **Make the price feel fair.** Show what it is made of or what it replaces, with a method the visitor can check.
4. **Recommend one option** without shouting, if the client really has one to recommend.
5. **Answer the commitment questions before they are asked:** paid once or monthly, can I cancel, is there a trial, what happens next.

A client with no public prices can skip the section on purpose (`STRUCTURE.md` §1), but say so in the brief, and still answer "what drives the cost" somewhere. Vague copy standing in for a price is worse than no section.

Related files: `23-tables-and-comparisons.md` (tables on a phone, sorting, captions). Study: `studies/s15-claim-beside-basis.md` (the sum shown: a receipt, an estimate and its working, figures set as facts). Study: `studies/s22-compose-it-yourself.md` (order, defaults and undo for a package composed as a picture).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| Two or three fixed plans or packages (software tiers, cleaning packages, membership levels) | **Matching lines** |
| One bundled price for things that are also sold one by one (a health check, a wedding package, a starter kit) | **The itemised receipt** |
| A price that depends on a few answers (quantity, size, speed, add-ons) | **The estimate builder** |
| A subscription sold inside an app or on a sign-up step | **Mood above, decision below** |
| Custom work with no fixed price (architects, solicitors, bespoke joinery) | **The honest range** |
| One product at one price | No section: the price sits in the product block or the hero, with what is included beside it |

## Layouts

### Matching lines

**What it is.** Two or three plan cards that list the *same* features in the *same* order. Items a plan doesn't include stay in its list, dimmed, with a cross in place of a tick. The visitor reads across the rows and sees exactly what the upgrade adds.

**Suits.** Software tiers, gym or studio memberships, service packages (a basic and a full bookkeeping plan), anything where plans share most of their features.

**Desktop.**
- Cards side by side, equal width, the same row heights so lines align across cards. Each row has a hairline above it (not the first) and a small circle holding a tick or a cross.
- Excluded rows: dim the icon and its circle, not the text below contrast. The words must still pass 4.5:1 (`COLOR.md` step 6); use a lighter weight or a strike in the icon instead of fading the sentence.
- Price large and light, period and tax status beside it in small text, then one line of what the plan is for, then the button, then the feature rows.
- A short line about terms (paid once, cancel any time, first month free) sits beside the section heading, bottom-aligned with it, so the commonest objection is answered before the cards are read.

**Phone.** One card under another, recommended plan first. Keep the matching rows; a long list can collapse below the first five rows behind a real button that states the real total ("Show all features"). A sticky mini-bar with the plan name and price can follow the card while it is on screen. Check at 360 wide that the price, period and button sit on one line or stack cleanly.

**Motion options.**
- *None:* hover and press on buttons only.
- *Subtle:* the cards settle once as a group; the badge on the recommended plan arrives last.
- *Animated:* the comparison fills in with scroll (see "Scroll moment: the comparison fills in").

**When not.** Plans whose features barely overlap: a long column of crosses reads as a punishment. Show each plan's own list instead, and say who each is for.

### The itemised receipt

**What it is.** A compact comparison of the bundle against buying each part separately: rows for what is included, a tick in the bundle column, the separate price in the other column, then a total row with the bundle price beside the larger sum. A footnote says how the separate prices were worked out.

**Suits.** Bundles of things that are genuinely sold one by one: a health screening, a wedding photography package, a home survey bundle, a starter set of tools.

**Desktop.**
- Four to six rows; totals row in a heavier weight; footnote in small italic.
- Make the client's column win by material, not by colour alone: a solid, light slab that overhangs the header row slightly and casts a soft shadow, while the "separately" column stays quiet (translucent, or plain on the ground).
- Build it as a real table, or give a div grid table roles, so screen readers read rows and columns. Ticks carry an accessible "included" label.
- It can sit in the hero when the bargain *is* the offer: the headline names the three facts (what is checked, who does it, the total), the receipt proves them.
- **Starting values (s15):** four to six rows stays the default; the study allows three (a study value: under three there is nothing to add and the figure belongs in a sentence; past six the visitor stops adding and the total leaves the screen). The value columns are equal, each as wide as its widest figure plus about 1em a side, because a wider column for the client is emphasis by layout. Set the total row apart by about half a row of space and one weight step, the two totals on one baseline at one size, so the visitor does the subtraction and nothing is tilted. One mark on the larger total leads to one sentence of method within one line's gap under the table, at no less than 0.85× the table text: what was added, whose prices, as of when.
- **Starting values (s15):** the winning slab rises about 1–2em above the header row, enough to break the table's top edge without colliding with what is above, and the quiet surface continues behind it so it reads as lying on top, not as a hole. Text on the slab takes its own ink; prove contrast separately for each surface.

**Phone.** The same two value columns, narrower, rows taller. If the item names wrap past two lines, drop the separate prices into each row under the item name and keep only the total comparison as two columns.

**Motion options.**
- *None:* still.
- *Subtle:* the slab settles a few pixels as the section arrives.
- *Animated:* "Scroll moment: the receipt adds up".

**When not.**
- The separate prices aren't real, current and sourced. A made-up anchor is invented proof.
- More than two columns: a three-way receipt stops being a glance.
- Services that can't be itemised honestly.

### The estimate builder

**What it is.** A live calculator. On one side, three to five plain questions (what kind, how many, which extras, how soon). On the other, the price updating as the visitor answers.

**Suits.** Work priced by a formula the client already uses: a translation agency (words, languages, turnaround), a removals firm (rooms, distance, packing), a website studio (pages, extras, rush), a print shop (quantity, paper, finish).

**Desktop.**
- Two columns inside one rounded shape, no gap, questions left and result right. Questions separated by thin dividers.
- Pre-select the most common combination so a price shows on arrival. Each add-on shows its own price at the end of its row, so cost is visible before ticking.
- The slider's current value sits inside its question ("How many rooms? **4**"), in the accent.
- The formula is the client's own, written in the brief. Show its result with thousands separators and the currency; under it, one line saying what is not included and that the final quote may differ.
- One button under the figure that carries the answers into the enquiry (`STRUCTURE.md` §5: a pre-written `mailto:` or a form pre-filled with the choices).
- **Starting values (s15):** list the lines that make the figure under it (the base, each per-unit charge times the quantity, each extra), so the estimate is itself a sum shown. Work the figure out from the whole current state in one place, write it at most once per frame and let the latest state win, since a slider sends many changes a second. Announce the new figure to screen readers only after about half a second of quiet, or a dragged slider reads out every step.
- **Starting values (s22):** start complete, with the client's recommended default in every required place and said to be a default, so each press is a valid swap and nothing can be missing. Undo steps back one committed change from a visible button and the usual shortcut, for the whole session, since the state is a handful of values; a starter or a reset is itself one undo. Every choice is written into native inputs, which the submit sends, so the form is always the state that gets sent.

**Phone.** Questions first, then the result as a sticky bar at the bottom of the viewport while the questions are on screen, so the visitor sees the figure change as they tap. Radios and checkboxes at least 44px tall; the slider has a numeric stepper beside it for thumbs.

**Motion options.**
- *None:* the figure changes instantly.
- *Subtle:* digits roll to the new value in about 200–300ms (tabular figures, width reserved).
- *Animated:* the default figure assembles as the section scrolls in, then answers retarget it.

**When not.**
- Truly custom work where any formula misleads.
- Reference prices for "a typical big firm" or "a typical freelancer" shown beside the client's figure, unless they come from a real, cited source. Without one they are a straw man.

### Mood above, decision below

**What it is.** For a subscription step: the image or loop fills only the upper part of the screen and fades to a solid ground; below it sit a ruled heading, a short list of benefits (icon plus one line each), two plan cards side by side and one full-width button.

**Suits.** App subscriptions, memberships sold on a sign-up step, a premium tier inside a product.

**Desktop.** Usually shown in a phone frame or a narrow column; on a wide screen, the image takes one side and the decision the other.

**Phone.** The native shape. The fade starts around the top third and is solid by about two thirds, so the plans sit on a calm ground. The button clears the home indicator with safe-area padding.

**Motion options.**
- *None:* still image.
- *Subtle:* the image is a slow loop of the same frame (`motion/ambient-and-loops.md`); the saving badge pops in last.
- *Animated:* benefit rows draw their divider and arrive in reading order; the plans settle last.

**When not.** When the highlighted plan is not the better deal for the visitor. Emphasis by visual weight is persuasion; using it to hide the better-value option is a dark pattern.

### The honest range

**What it is.** For custom work: no price cards, but a clear answer. What drives the cost (three or four factors, each in one line), the range most clients pay (from the client), and the fixed price of the first step (a survey, a consultation, a sample).

**Suits.** Architects, solicitors, bespoke furniture makers, conservators, consultants.

**Desktop.** A short two-column block: the factors as a list on one side, the range and first step on the other, set large.

**Phone.** One column, the first-step price last, directly above the button.

**Motion options.** None or subtle. *Animated:* the factor list is laid out by a clip wipe as the section scrolls (options being laid out, `MOTION.md` 6b).

**When not.** A client unwilling to state even a range. Then skip the section and say so in the brief.

## Moves and moments

### Terms before cards

- **Move:** answer the commitment question in one short line beside the section heading: how often they pay, whether they can leave, what is free.
- **Why it works:** the commonest reason to hesitate is handled before the visitor starts comparing, and the heading can stay short.
- **How to build it:** split header: heading on the left, the line on the right, bottom-aligned with the heading's last baseline on wide screens and stacked below it on narrow ones. Cap the line at about 24–28 characters per line, two or three lines.
- **Phone:** stacked under the heading, before the first card.
- **Motion level:** any.
- **When not to use it:** when the terms are complicated; then they belong in the FAQ, linked from here.

### Recommend without shouting

- **Move:** make one plan the obvious choice with three small signals together: a ground one step lighter (or darker) than the others, the only solid button (the others get a quieter outline or translucent button), and a small badge straddling the card's top edge.
- **Why it works:** three modest signals read as a clear preference while the cards stay visibly matched. One loud signal (a glow, a gradient border) reads as an advert.
- **How to build it:** the grounds differ by about 0.04–0.06 in OKLCH lightness (`COLOR.md` step 3). The badge sits half above the card edge, centred, in inverted colours. Its words say *why* ("For teams over five"), not "Most popular", unless the client can prove it.
- **Phone:** the recommended card comes first.
- **Motion level:** any. On subtle and animated, the badge arrives last with a small, quick overshoot, so the eye lands on it after the cards settle.
- **When not to use it:** when the client has no honest recommendation; then present the plans as equals and say who each is for.

### Prices that are facts

- **Move:** set each price as a figure the visitor can rely on: currency, period, tax status, and a struck-through former price only if that price was really charged.
- **Why it works:** an exact, qualified number reads as a commitment; a vague one ("from…") reads as a trap.
- **How to build it:** tabular figures (`TYPE.md`), a non-breaking space between number and unit, the period and tax status in a smaller size on the baseline. A struck-through price sits beside the current one at about 40–50% of its size, and its words still pass 4.5:1.
- **Starting values (s15):** in a column of prices, align on the last digit (or the decimal point) so the units stack as on paper; centre only when every figure has the same number of digits. A unit sits at about half the figure's size or less, a step lighter, so the number is read first and the unit qualifies it.
- **Phone:** price and period on one line; if they don't fit at 360, the period goes under.
- **Motion level:** any.
- **When not to use it:** never skip the qualifiers; never invent a former price.

### Bookend with the hero's promise

- **Move:** repeat the hero's headline, very large and quiet, as a watermark behind the pricing cards, with the cards overlapping it.
- **Why it works:** at the moment of decision the visitor is reminded what they are paying for, and a long page closes its loop.
- **How to build it:** the headline at several times body display size, heavy, tight, in a tone only a little off the ground (a faint grain can give it texture on a dark page). The cards sit above it in stacking order. Hide it from assistive tech; the real heading is the section heading.
- **Phone:** shrink it, drop any texture or gradient and use a flat tint; it can sit above the cards rather than behind them.
- **Motion level:** subtle or animated. On animated, the watermark drifts a short way against the cards as the section scrolls, which reads as depth.
- **When not to use it:** long headlines (more than about five words); quiet, text-led directions where it becomes decoration.

### Monthly and yearly without a jump

- **Move:** a two-option switch above the cards changes the period; prices change in place, and the saving appears as a short line, not a red badge.
- **Why it works:** the visitor compares the two periods without leaving the cards, and the saving is stated as a fact.
- **How to build it:** a real radio group styled as a switch, labelled with both periods. Price digits roll vertically (old up and out, new up and in, 200–250ms, UI curve). Width reserved so the card doesn't reflow. The saving line gives the real figure worked out from the real prices, never an invented percentage.
- **Phone:** the switch at full width, 44px tall.
- **Motion level:** subtle or animated; none swaps instantly.
- **When not to use it:** one billing period.

### A ring of light on the card edge (desktop)

- **Move:** a thin border that lights up nearest the pointer, like a torch moving round the card.
- **Why it works:** it rewards attention to the card under the cursor without moving the layout or the text.
- **How to build it:** the card tracks the pointer in two custom properties (default far outside the card, so nothing shows). A radial gradient centred there is painted only on a 1px ring, by masking out the inside. Give the card a padded wrapper so the ring frames it with a small gap.
- **Phone:** off (`TOUCH.md` §2). The recommended card can keep a static lit edge instead.
- **Motion level:** subtle or animated, fine pointer only.
- **When not to use it:** next to another pointer effect on the same screen; quiet, paper-like directions.

### Scroll moment: the comparison fills in

- **Move:** on an animated website, the matching lines fill in as the section scrolls: rows arrive top to bottom, ticks land across the plans row by row, and the plan that has them all is complete last.
- **Why it works:** it shows the difference between plans as an accumulation, so the visitor watches what the upgrade adds.
- **How to build it:** drive one progress value from the section's scroll (`MOTION.md` recipe B). Each row owns a short window of it; within a row, the tick in each column appears a fraction later, left to right. Ticks scale in from about 0.9 with opacity; crosses only fade. Reversible, finished by the time the cards are fully on screen, so nobody has to wait for a price.
- **Phone:** the same, driven by native scroll; cards are stacked, so each card fills its own rows as it passes.
- **Motion level:** animated. Subtle: rows settle as a group. Reduced motion: the finished table.
- **When not to use it:** more than about twelve rows.

### Scroll moment: the receipt adds up

- **Move:** the separate prices stack up one row at a time and the "separately" total grows as they arrive; the bundle price lands beside it last.
- **Why it works:** the visitor sees the sum being made, so the bundle price reads as the end of a calculation, not a claim.
- **How to build it:** the total is the real sum, written in the markup (tabular figures, width reserved). Rows arrive on short windows of the section's progress; as each row lands, the total swaps from its old figure to the new one in one masked move (`motion/micro-interactions.md` §12), never counting through figures in between (`MOTION.md` principle 15), so it is always the sum of the rows shown. The bundle figure fades and settles when progress passes about 0.8.
- **Phone:** the same; keep the total row visible on screen when the last row lands.
- **Motion level:** animated. Reduced motion: the finished receipt.
- **When not to use it:** if the sum isn't exact.

### Scroll moment: the estimate assembles

- **Move:** the builder's default answers tick themselves in one by one as the section scrolls, and the figure climbs to the default estimate; after that, the visitor's own answers take over.
- **Why it works:** it demonstrates how the tool works before the visitor touches it: each answer changes the price.
- **How to build it:** the default state is in the markup. Scroll progress drives a "demo" value that steps through the defaults; any input from the visitor cancels the demo for good and sets the live state.
- **Phone:** the same, with the sticky result bar showing the figure.
- **Motion level:** animated. Reduced motion: defaults shown, figure shown.
- **When not to use it:** a builder with one question.

## Content rules

- **Real prices only,** from `facts.json`: currency, period, tax status. Never "from $X" when nobody pays X.
- **Features as outcomes the buyer can check,** under about eight words each: "Two site visits a month", not "Premium support".
- **The same feature words in every plan,** in the same order.
- **Anchors must be real.** A struck-through price was charged; a "separately" price is what it really costs separately, with the method in a footnote; a competitor figure has a cited source.
- **Badges say why,** in the client's words. "Most popular" only with the numbers behind it.
- **One button label per plan,** a verb and an object ("Start the monthly plan"), and the main plan's label matches the page's one action (`STRUCTURE.md` §5).
- **Leave out:** invented savings percentages, countdown timers, "limited offer" without a real limit, hidden fees revealed later.

## How it turns into slop

The stock version: three cards on a dark page, the middle one glowing with a gradient border and a "Most popular" badge, "$29/mo" that nobody chose, eight feature lines of adjectives ("Advanced analytics", "Priority support"), every check icon identical, a yearly toggle promising "Save 20%", and each card fading up on scroll.

Checks:
- **Can the visitor say, in one sentence, what the cheaper plan lacks?** If not, the lines don't match.
- **Is every number in `facts.json`,** including the anchors and the saving?
- **Do dimmed rows still pass contrast?** Measure them.
- **Does the recommended plan have a reason** written on it?
- **Are prices typeset:** tabular, unit with a non-breaking space, tax and period stated?
- **On a phone at 360,** is each price on one line, and is the button reachable without scrolling past the whole feature list?
- **Does the section still work with motion off?** Every figure in the markup, no number that only exists after an animation.
