# Stats and numbers

Numbers are proof (question 4, "Why should I believe it?") and often the answer to question 5 ("What does it involve?": how long, how many, how much). A real number is the most specific thing a page can say. The section's jobs:

1. **Make each number true and traceable:** from `facts.json`, with its unit, its period and, if it changes, its date.
2. **Make each number mean something:** put it in the sentence it proves, or beside a picture of what it measures.
3. **Make it feel earned, not announced.** Show the accumulation, the range or the comparison behind it.
4. **Keep it readable without motion.** The final figure is in the markup; any counting only arrives at it.

The default to avoid is the strip of three or four big figures over one-word labels under the hero (`COPY.md`, "the strip of figures"). It is a common default and it is usually invented.

Related files: Study: `studies/s15-claim-beside-basis.md` (readouts drawn as the quantity they measure, and one beat per figure). Study: `studies/s21-specimen-label.md` (facts about one real thing set as a catalogue entry with scale and time). Study: `studies/s18-show-the-work.md` (an unlabelled series inside a result card).

## Choosing a layout

| If the number is… | Use |
|---|---|
| One or two facts that back a claim | **The number in its sentence** |
| A total built up over time (orders this year, trees planted, hours saved) | **The chart that climbs** or **The pinned count** |
| A reading from a machine or a measurement (speed, capacity, uptime, temperature) | **Instrument readouts** |
| A value inside a range (today's wait time, this week's water level) | **The gauge** |
| Progress through a journey (a route, a course, a build) | **Done and still to come** |
| Two or three figures in a strong poster-like hero | **Annotated corners** |
| Figures that belong to the brand's work, with footage of it | **The logo window** |
| Speed and track record, for a buyer of custom work | **Under the action** |
| Facts that describe one real thing (what it is, when, how big, what was measured), shown beside it | **The specimen label** |

## Layouts

### The number in its sentence

**What it is.** No stats block. Each figure sits inside the sentence it proves, set a little larger or in the accent: "We answer every call within **[the client's measured figure]** during opening hours." The figure is the client's, never a placeholder left in.

**Suits.** Every client. The default.

**Desktop.** Tabular figures, a non-breaking space between number and unit (`TYPE.md`). One emphasised figure per paragraph at most.

**Phone.** The same; check the figure and its unit never split across lines.

**Motion options.** *None:* still. *Subtle:* the figure's ink deepens as the sentence passes. *Animated:* the figure counts to its value on the sentence's own scroll progress (see "Scroll-scrubbed count").

**When not.** Never wrong.

### The chart that climbs

**What it is.** A small bar chart that rises through a period to the headline number, with only the final bar in the accent.

**Suits.** Totals that grow: a food bank's meals by month, a bakery's loaves by weekday, a software tool's tasks done this week.

**Desktop.** Quiet bars in a neutral tint with their values on top; the final bar coloured; the headline figure above it. The chart's `aria-label` lists every value in words.

**Starting values (s15):** five to seven bars: under five the climb reads as a comparison, over seven the values on top no longer fit at a readable size. The baseline is zero, because a cut baseline exaggerates the client's own data. Say whether the headline figure is the last bar or the sum.

**Starting values (s18):** an unlabelled series inside a small result card, where it is a shape and not a set of values, takes about 20–30 bars, each four to six times as wide as its gap and the gap at least one whole device pixel; under about 12 the bars need their values (the five to seven above), past about 30 they thin to stripes. The shortest real value still stands 3px tall, and a true zero shows no bar, only the baseline. Four or five axis labels from the series' own record, at 12px or more. In a first screen it rises once, after the card is at rest, as one sweep of 0.6–1.0 s along the time axis, earliest first, whatever the count. On a phone, if the bars' pitch would fall under 6px, drop the oldest measured items.

**Phone.** Fewer bars (the last six or seven periods), same idea.

**Motion options.**
- *None:* the finished chart.
- *Subtle:* bars grow once in order, under a second in all.
- *Animated:* bars grow with scroll, left to right, and the figure counts with them.

**When not.** If the data isn't real per period; a smooth invented climb is the worst kind of chart.

### The pinned count

**What it is.** The stats section pins; while the visitor scrolls, the counters climb to their values and an image of what the numbers measure rises from behind the figures.

**Suits.** A turning-point number that deserves a moment: a conservation trust's hectares restored, a co-op's members, a school's graduates.

**Desktop.**
- Pin for about one to one and a half screens of scroll (`MOTION.md` recipe B, pinned form). One progress value drives every figure (value × progress, fixed decimals, suffix, tabular) and the image's rise from mostly hidden to nearly in place.
- Figures sit on cards or plain ground; the rising image passes behind them, so growth is pictured as well as counted.

**Phone.** No pin. Each figure counts once, over one to one and a half seconds, when it is well in view, or simply shows its value.

**Motion options.** Animated only; subtle shows the finished figures and image; none the same.

**When not.** Small or unverified numbers. Counting up a small number makes it look smaller.

### Instrument readouts

**What it is.** Each figure set like a readout from a machine (a dot-matrix or segment style built from small circles or bars) and paired with a visual that matches what it measures: a dial for speed, a lit window over a wall of tiles for capacity, a network of lit nodes for connections.

**Suits.** Technical products and services where the figure is a measurement: a hosting company's latency, an energy firm's output, a lab's throughput.

**Desktop.**
- The digits are drawn as small shapes from bitmap glyphs (a few rows tall), filled with the current text colour so the colour stays in CSS; the real figure is in the markup as text for screen readers.
- Each card is a rigid object designed at a reference size and scaled uniformly (container units), so the dense artwork never reflows. One word of the section heading can use the same dot style to tie the system together.
- **Starting values (s15):** cap the card's unit at 1, so the drawing is never enlarged past the size it was drawn for and its hairlines stay hairlines, and bound the card by the available height as well as its share of the row, so a short window shrinks the cards instead of cutting them. Drawn digits need seven rows and stand 28px tall or more, so each row gets 4px and a dot and its gap are each a whole pixel; dots at 75–90% of the pitch, since under that the digit dissolves and over it the dots merge.

**Phone.** Cards one per row at full width, scaled as wholes.

**Motion options.** *None:* lit. *Subtle:* dots light column by column once. *Animated:* the readout lights with scroll and the paired visual moves with it (the dial sweeps, the nodes light).

**When not.** Warm, human subjects. And never on a price or a figure people need to read exactly at once.

### The gauge

**What it is.** A thick half-circle with a thin arc inside it, the value large in the middle and the range's ends at each side.

**Suits.** Values in a range: a clinic's wait today, a river's level, a gym's busyness.

**Desktop.** Arc length proportional to the value within the real range; range labels in small text.

**Starting values (s15):** the half circle stays the default; the study lets the sweep open to about 240° (a study value: past that the ends close into a nearly full ring and the gap holding the end labels is gone). A thick track at 8–12% of the radius and a thin value arc a quarter to a third of the track's width, so range and reading are never read as two values. Ticks, if any, mark equal real steps with every fifth longer, so the scale can be counted.

**Phone.** The same, at full width of its card.

**Motion options.** *None:* still. *Subtle:* the arc draws and the number counts together once. *Animated:* the arc follows scroll.

**When not.** Values with no natural minimum and maximum.

### Done and still to come

**What it is.** A line chart of a journey where the part already done is a thick solid line and the rest a thin dotted line, with waypoints as dots.

**Suits.** Progress: a walking route, a course's modules, a building project's stages, a fundraising target.

**Desktop.** Small axis labels; a legend even though the shapes read without one.

**Starting values (s15):** the done stroke at 2.5–3× the weight of the remainder; the remainder quieter but still 3:1 against its ground, because it is information.

**Phone.** The chart full width; waypoints as tappable dots that show their label.

**Motion options.** *None:* still. *Subtle:* the solid part draws once. *Animated:* the solid part draws with scroll up to "today".

**When not.** When progress isn't meaningful to the visitor.

### Annotated corners

**What it is.** Two or three small stat blocks tucked into the gaps of a poster-like hero, each joined to the type by a short thin rule at an angle, like annotations on a diagram.

**Suits.** Bold, type-led heroes for confident clients: a structural engineer, a climbing gym, a printing house.

**Desktop.** Short rules at a clear angle, at partial ink; labels aligned toward the type they annotate. The headline stays one heading for screen readers even if its words are placed apart.

**Phone.** Rules hidden; stats move under the headline as plain lines.

**Motion options.** *None:* still. *Subtle:* rules draw toward the type after the headline lands. *Animated:* the rules draw with the first scroll, the figures brightening as their rule reaches them.

**When not.** Figures that aren't real; a crowded hero.

### The logo window

**What it is.** Beside the figures, footage of the client's work plays inside the shape of their logo mark, so the brand symbol becomes a window onto what the numbers measure.

**Suits.** Clients with a bold, solid mark and real footage: a landscaping firm, a brewery, a removals company.

**Desktop.** A square container; the mark as a mask (contain, centred) over a muted loop. It can be slightly larger than its column so it bleeds.

**Phone.** Above the figures, smaller.

**Motion options.** *None:* a still frame in the mark. *Subtle:* the loop plays while visible. *Animated:* the window grows a little with scroll as the figures count.

**When not.** Thin or detailed marks (wordmarks, line icons), which show nothing through them.

### Under the action

**What it is.** Two small stat cards directly under the hero's buttons: one about speed (typical time to deliver), one about track record (projects done, years).

**Suits.** Custom work bought on trust: web studios, builders, interior designers.

**Desktop.** Icon top, the figure in the display face, a one-line label; cards about a fifth of the content width.

**Phone.** Side by side if they fit at 360, otherwise stacked.

**Motion options.** Any; they arrive after the buttons in the entrance.

**When not.** Without real figures. And a "now booking" badge above the headline only if capacity is genuinely limited.

### The specimen label

**What it is.** Facts about one real thing set as a catalogue entry beside it: an entry head in a fixed order (class or reference, name, secondary name, date), rows of label and value, and, where the client has them, a scale bar from a measured size and a period strip that places the date on a span.

**Suits.** A range of real, distinct things with facts worth recording (instruments, plants, tools, restored pieces); a person's body of work; a place with a date and dimensions that matter; heritage and craft.

**Desktop.** The thing at rest, whole and much larger than the entry, in the same view. Rows, never a paragraph and never giant numerals; the value carries the weight and the label is small and quiet.

**Starting values (s21):** four to six rows of label and value, in the same order on every entry, beside the thing: a row is a lookup, and after one entry the eye knows where each fact lives. Fewer than three real, checkable facts means no label; use "The number in its sentence". The scale needs a measured size and the strip a date that means something against a span; a label with neither is still a label, a label with an invented one is a forgery.

**Phone.** The thing, the entry head, the strip, then the rows (`styles/vintage-print-heritage.md`, "Phone").

**Motion options.** *None:* the printed entry. *Subtle:* rows rise in reading order and the period marker slides once. *Animated:* the same; the thing may move, the record never does.

**When not.** Facts the client can't source, a picture that is not of the actual thing, facts that change often (price, stock), or visitors who need to compare things side by side.

## Moves and moments

### Scroll-scrubbed count

- **Move:** a figure counts from zero (or from a meaningful start) to its value on scroll, so the visitor's scroll causes the growth.
- **Why it works:** counting implies accumulation; tying it to scroll makes it reversible and paced by the reader (`MOTION.md` 5).
- **How to build it:** the final figure is in the markup (it shows with script off, under reduced motion and on slow phones). Width reserved with tabular figures. The count is linear on scroll progress; if it runs on a timer instead, 1–1.5s, ease-out, once. Never count prices, years, phone numbers or rates being compared.
- **Phone:** works on native scroll; a timed version once in view is fine.
- **Motion level:** animated (scrubbed) or subtle (once). Reduced motion: the figure.
- **When not to use it:** more than one counting figure per screen; numbers people must read precisely at once.
- **Starting values (s15):** in a column of figures, each fires once when its row has cleared the bottom 10–20% of the viewport (nearer 20% for tall rows, so the figure is wholly in view before it moves). Before it starts, show zero in the final figure's own format, same decimals and suffix, so nothing shifts. An arc and its number move on one progress value and finish in the same frame.
- **Starting values (s21):** values on a specimen label appear finished and never count: a measurement that animates looks like it is being made up as it goes. Only the period marker moves, once, in 0.5–0.6 s.

### A shape from the client's world

- **Move:** give stat cards a shape that means something in the client's world: a ticket with notches for an events venue, a tag with a punched hole for a tailor, a chamfered plate for an engineering firm.
- **Why it works:** the shape says what kind of value the number is, and breaks the generic rounded card.
- **How to build it:** cut the shape with masks or clip paths; keep a thin border that follows the cut by giving the wrapper a hairline padding and the same clip on the inner layer. If the cards differ in cut, keep one system (same size of cut, different corners).
- **Phone:** the same shapes, full width.
- **Motion level:** any.
- **When not to use it:** if the shape is a costume with no link to the client.

### Cut-out footage beside the figures

- **Move:** a figure (a person at work, a product) filmed on white is placed on a coloured page so it reads as a cut-out, beside the numbers it relates to.
- **Why it works:** the footage loses its rectangle, so the numbers and the subject share one surface.
- **How to build it:** brighten the clip's backdrop to pure white, then multiply it onto a box filled with the page colour (white becomes exactly the page colour). Mask the top and sides with short gradients; let the bottom bleed off the frame. Restore lost saturation slightly.
- **Phone:** the figure above the numbers.
- **Motion level:** subtle (loop) or animated (the clip scrubbed by pointer or scroll). Reduced motion: first frame.
- **When not to use it:** a page darker than the subject, or footage with no clean light backdrop.

### Numerals as structure, only for sequences

- **Move:** huge pale numerals beside short bold titles, alternating sides, to mark a short real sequence of sections.
- **Why it works:** big numbers promise a short read and give a rhythm.
- **How to build it:** numerals very large (viewport-based with a clamp), tight tracking, a very light tint; titles short. Only where the content is truly a sequence (`README.md` principle 4).
- **Phone:** numerals shrink and sit above the titles.
- **Motion level:** any; on animated, each numeral drifts a little slower than its section.
- **When not to use it:** more than about five, or content that isn't a sequence.

### Scroll moment: the readout lights

- **Move:** an instrument readout lights its dots or segments column by column as its card passes through the viewport, and its paired visual follows (the dial sweeps to the value).
- **Why it works:** it reads like a machine taking a measurement, which is what the number is.
- **How to build it:** each column of dots owns a slice of the card's progress; the dial's angle is the value's share of its range times the same progress. Reversible.
- **Phone:** the same per card.
- **Motion level:** animated. Reduced motion: lit.
- **When not to use it:** non-technical subjects.

### Scroll moment: the window opens

- **Move:** in the logo window, the masked footage grows a little and its mark scales from slightly small to slightly large as the figures count.
- **Why it works:** the brand and the evidence grow together, which ties the numbers to the work.
- **How to build it:** a modest scale from a little under to a little over full size on the section's progress; the loop plays only while the section is on screen.
- **Phone:** a smaller range of scale.
- **Motion level:** animated. Reduced motion: still at 1.
- **When not to use it:** thin marks.

## Content rules

- **Every figure from `facts.json`,** with its unit and its period; a date for anything that changes.
- **Exact where exact is known.** Don't round up; "+" only when "more than" is true.
- **One idea per figure.** A label says what was counted ("orders delivered in 2025"), not a mood ("happy customers").
- **Each figure once,** in one wording (`COPY.md`).
- **Starting values (s21):** on a label, a row with no sourced fact is removed, never filled, and a value that is someone's finding names whose ("as measured by", "as listed by"), since seeing where a fact came from is stronger than any adjective.
- **Leave out:** filler figures (uptime with no published record, a count of countries, "24/7"); counters on everything; gradient numbers.

## How it turns into slop

The stock version: a dark band of four huge gradient numbers ("10K+", "99.9%", "24/7", "150+") over one-word labels, each counting up when it scrolls into view, none of them sourced.

Checks:
- **Can the client name the source** of every number?
- **Does each number sit beside what it proves?**
- **With script off and reduced motion on,** is every final figure visible?
- **Is anything counting that shouldn't** (a price, a year, a phone number)?
- **Do the figures use tabular numerals** and keep their units on the same line?
