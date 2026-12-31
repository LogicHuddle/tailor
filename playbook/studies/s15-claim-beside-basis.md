# s15: A claim beside its basis: figures as instruments and comparisons with the sum shown

## 1. The idea

A number is believed when the visitor can see what it is made of or what it measures, so every claim sits in one glance with its basis and the visitor checks it instead of taking it on trust.

## 2. How the parts fit

There are six parts. Each one removes a reason to doubt.

- **The claim** is one plain sentence or heading: what is promised, in words.
- **The figure** is the client's real number, typeset as a fact: unit, period, and a date if it changes.
- **The basis** is the thing that lets the visitor check the figure. It takes one of three forms, listed below.
- **The method line** says in one sentence how the basis was worked out or where it was measured.
- **The emphasis** shows which side of a comparison is the client's, without touching the numbers.
- **The arrival** brings the basis in before the figure, so the figure lands as a result.

The basis comes in three forms, and most choices below depend on which one a section uses:

- **The sum shown.** A price or saving beside the rows it is made of, with a total row the visitor can add up. For a bundle against its parts, plans against each other, or an estimate with its working.
- **The readout.** A measurement beside a drawing of the quantity itself: an arc inside its range, a trace of done and still to come, bars that climb to the total, a reading pinned to the spot it was taken.
- **The schematic.** A capability beside a line drawing of how it behaves. It carries no measurement; it shows a mechanism.

What breaks when a part is missing: without the basis, the figure is an announcement and reads like every other strip of big numbers. Without the method line, a comparison looks rigged, because nobody can tell where the larger number came from. Without typeset qualifiers, the visitor cannot tell a monthly price from a yearly one and stops trusting the rest. Without emphasis, a two-column table has no answer; with too much, it is an advert. Without the ordered arrival, basis and figure appear as decoration at the same instant and the "worked out" reading is lost. And if the claim is missing, the visitor is handed data with no point.

One rule sits above all of it: every number on screen, including the comparison side, the range ends and each bar, is the client's and is in `facts.json`. A basis that is invented is worse than no basis, because it invites a check it cannot survive.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The basis sits in the same block and the same viewport as the figure, with no heading between them | Checking happens by glancing back and forth. If the eye has to scroll to find the working, the visitor either trusts blindly or does not trust at all; neither is the aim. |
| A comparison ends in a total row, with the two totals on one baseline at one size | The visitor does the subtraction. A conclusion reached by one's own arithmetic is held more firmly than one that is told, and equal type sizes show that nothing is being tilted. |
| The larger number carries a mark that leads to one sentence of method directly under the table | A stated method turns "trust us" into something that could be checked. Most visitors never check; they only need to see that they could. |
| The client's side wins by material (`sections/11-pricing.md`, "The itemised receipt"), never by bigger digits or a louder colour | A difference of surface is read as a difference of standing before any digit is read, and it leaves the digits alone. With the numbers equal in size, the emphasis cannot be mistaken for distortion. |
| Where a claim has two kinds of proof, they bracket it: who trusts it above the claim, the figures below | The claim is read between its evidence, so doubt is met from each side and neither kind of proof has to shout. Stacked together under the claim, they compete with each other and read as one block of selling. |
| Each measured figure is paired with a drawing of that quantity, chosen by the kind of quantity | A bare number has no scale. An arc with labelled ends, a line with its axis or a pin on the real spot gives the figure a "compared to what", which is the question a sceptic asks. |
| A different drawing per figure, never one chart style repeated | Shape is read before text. When each card has its own shape, the visitor can tell the figures apart at a glance and each drawing visibly belongs to its own metric. |
| A schematic shows shape and order only: no axis values, no ticks, no figures inside it | A curve with numbers on it is a chart and claims to be data. Strip the numbers and it honestly says "this is how it behaves", which is all it knows. |
| The basis arrives first and the figure last; a figure that is a price, rate or date sharpens into place and never counts | Order implies cause: rows then total reads as a sum, drawing then number reads as a measurement taken. Counting through false values on the one number that must be exact undoes the point (`MOTION.md` principle 15). |
| One figure gets one beat | Attention holds one number at a time. A row of figures that all move together is read as a pattern, and none of them is remembered. |
| The finished state is in the markup as real text and a real table | The proof must survive a failed script, a screen reader and a search result. Evidence that only exists after an animation is not evidence. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved with a reason.

### Frame and units

- **One block, one glance.** Keep the figure and its basis within about one figure-height of each other, inside one card or one table. Further apart and they stop reading as one statement.
- **Text floors come before the composition.** Any figure a visitor is asked to check is body text: start at 16px and never go under 14px. Labels and method lines never go under 12px. If the block scales by a container unit, wrap each size in a floor, and when the floor bites let the block grow and something else in the screen shrink. A fluid table whose text falls under 12px has stopped being a proof.
- **A dense readout card is a rigid drawing,** built as `sections/07-features-and-services.md` ("Instrument cards") describes, for the reasons `s01` gives for its stage. This study adds two limits. Cap the unit at 1, so the drawing is never enlarged past the size it was drawn for and its hairlines stay hairlines. And bound the card by the height available as well as by its share of the row, so a short window shrinks the cards instead of cutting them. A caption that would fall under 12px is the signal to put fewer cards in a row.
- **Proof that brackets the claim.** In a one-screen opening with two kinds of proof, put who trusts it in one compact line above the claim and the figures in a row at the foot, with the claim and its one action between. Set the upper line as one line at label or small-body size, no taller than one line of the claim: it sets the context, and the figures below are the evidence. Each kind needs its own entry in `facts.json`; if one is missing, the claim keeps the other and is not padded.
- **Bounds that hold.** Reserve the block's height for its largest state (the longest breakdown, the widest total) by content, not by a fixed pixel height, so nothing below jumps when a row is added or a digit is gained.
- **Over a photograph.** Put the table where the picture is calm, and measure contrast on the actual pixels behind the smallest text (`LESSONS.md` #14). Darken only the band the text sits on. If the picture has detail exactly there, the table goes on its own ground instead.

### Typesetting a figure as a fact

- **Tabular figures, and align for adding.** In a column of prices, align on the last digit (or the decimal point) so the units stack as they would on paper. Centre a column only when every figure in it has the same number of digits.
- **Unit at about half the figure's size or less, a step lighter, on the same baseline,** with a non-breaking thin space. The number is read first and the unit qualifies it; an equal-sized unit makes one long word.
- **Currency on every figure in a sum,** period and tax status once, beside the total. The total is the one figure that will be quoted back, so it carries the qualifiers.
- **"+" and "about" only when true.** A rounded figure next to an exact sum makes the sum look invented.
- **A figure in a display face made of dots or segments** needs seven rows to draw a readable digit. Stand the digit 28px tall or more: that gives each row 4px, the least at which a dot and the gap beside it are each a whole pixel or more on an ordinary screen. Dot diameter at 75–90% of the pitch: under that the digit dissolves, over it the dots merge and the readout look is lost. Where such a face suits and where it never goes is in `sections/14-stats-and-numbers.md` ("Instrument readouts"). The real number is in the markup as text, and the drawn digits are hidden from assistive tech.
- **Small labels in a mono face** read as instrument markings only if they stay legible: 12px floor, tracking 0.06–0.14em (wider as the size gets smaller), and full secondary ink that passes 4.5:1. A label at 40% ink is a decoration, not a marking.

### The sum shown

- **Three to six rows.** Under three there is nothing to add and the figure belongs in a sentence. Past six, the visitor stops adding and the total row leaves the screen; group items until it fits.
- **Columns.** The item column takes a little over half to two-thirds of the width. The value columns are equal to each other, each as wide as its widest figure plus about 1em each side. Equal widths matter: a wider column for the client's side is emphasis by layout, and it reads as a thumb on the scale.
- **Row height 3.2–4× the table's text size,** towards 4 when item names may wrap to two lines. Hairlines between rows at a low but visible contrast, none under the last row, so the last row hands over to the total and not to another rule.
- **The total row stands apart by about half a row of space** and one clear weight step (regular to semibold). Space says "result"; weight says "read this". The two totals share a baseline and a size.
- **The mark and the method.** A single mark on the larger total, repeated at the start of the method line, which sits within one line's gap under the table at no less than 0.85× the table text. One sentence: what was added, whose prices, as of when. If the client cannot write that sentence truthfully, the comparison is not built.
- **The winning column is an object laid on the table** (the choice of material is in `sections/11-pricing.md`, "The itemised receipt"). Let it rise about 1–2em above the header row: enough to break the table's top edge so it reads as placed over it, not so much that it collides with what is above. The quiet surface continues behind it, so the slab reads as lying on top and not as a hole cut out. A soft shadow offset downward, in a deep shade of the ground it falls on (the reasoning is in `s01`, contact shadow), is what says "raised".
- **Ink flips on the slab.** Text on the solid column takes its own ink, with any legibility shadow removed. Prove contrast separately for each surface; one pair passing says nothing about the other.
- **Absent rows, table roles, the tick's label and the line of terms beside the heading** are in `sections/11-pricing.md` ("Matching lines", "The itemised receipt", "Terms before cards"). This study adds one check: a dimmed row is measured, sentence and icon, on the surface it actually sits on.
- **A former or reference price** follows `sections/11-pricing.md` ("Prices that are facts"). One addition: a reference price worked out by a formula of one's own is an invented figure, however reasonable it looks.
- **An estimate shows its working too.** Under the live figure, list the lines that make it (the base, each per-unit charge times the quantity, each extra), so the estimate is itself a sum shown. Defaults and per-row prices are in `sections/11-pricing.md` ("The estimate builder").
- **Stale guards on a live figure.** Work the figure out from the whole current state in one place, write it at most once per frame, and let the latest state win; a slider sends many changes a second. The swap itself follows `s06` (the total swap). Announce the new figure to screen readers only after about half a second of quiet, or a dragged slider reads out every step.
- **A row answers the pointer.** Hovering or focusing a row tints it across every column, which helps the eye travel across at small sizes. The tint comes in within 0.1–0.15 s and leaves in about twice that: quick in, so it keeps up with a pointer moving down the rows; slower out, so the row just left fades behind and nothing flickers.

### The readout

- **Pick the drawing by the kind of quantity.** The pairings for a machine's measurements are in `sections/14-stats-and-numbers.md` ("Instrument readouts"). The same rule reaches further. Progress: a line with the done part solid and the rest dotted. A total built over periods: bars to scale. A reading tied to a spot: a pin on the picture of that spot.
- **The figure sits at the drawing's focal point** (the centre of the arc, the end of the line, the top of the last bar), so the two are one object. A figure in one corner and a chart in another is a number beside an illustration.
- **Arc.** Sweep of a half circle up to about 240°. Past that the two ends come close enough to read as a ring that is nearly full, and the gap that holds the end labels is gone. A thick track at 8–12% of the radius and a thin value arc inside it at a quarter to a third of the track's width: the track is the range, the thin arc is the reading, and the difference in weight keeps them from being read as two values. Value arc length is the value's share of the real range. Range ends labelled at the arc's feet in label size. If there are ticks, they mark equal real steps and every fifth is longer, so the scale can be counted.
- **Done and still to come.** The done stroke at 2.5–3× the weight of the remainder; the remainder dotted and quieter, but still 3:1 against its ground, because it is information. Waypoints as dots on the line. Label at least the start and end of each axis. The layout and its legend are in `sections/14-stats-and-numbers.md`.
- **Bars that climb.** Five to seven bars, each with its value above it. Under five, the climb is two or three steps and reads as a comparison, not a trend; over seven, the values above the bars no longer fit a card at a readable size. A baseline at zero: a cut baseline exaggerates the climb, and that is a distortion of the client's own data. Say whether the headline figure is the last bar or the sum of them. Colouring is in `sections/14-stats-and-numbers.md` ("The chart that climbs").
- **Readings on a place** use the pins, targets and numbered list of `s12`. What is particular to a reading: three to five pins, because each opens a label of three parts (name, reading, unit) that needs clear picture beside it, and past five the open labels have nowhere to go. A reading opens on hover, focus or tap in 0.25–0.4 s: long enough to be seen growing from its pin, short enough to follow a moving pointer. Opening one closes any other. Pins arrive once the picture is still, 0.08–0.15 s apart, each growing from its own point in about 0.3 s, so they can be counted as they land. Frame marks only when the coordinates are real.
- **Sample data says so.** A product shown with example readings carries the word "Example" in the frame at label size (`LESSONS.md` #28). Without it, a sample value reads as a claim about the visitor or about the client.

### The schematic

- **One drawing per capability, each from a different family of shape,** chosen by how the thing behaves over time or space: a line that forks for something that sorts, say, and a closed ring for something that returns to its start. If two capabilities would get the same shape, they are probably one capability.
- **One stroke weight (1–1.5px at the reference size) and two inks at most:** the line and one highlight for the active part. More than that and it becomes an illustration to admire.
- **The drawing takes 45–60% of its card.** Less and it is an icon; more and there is no room for the sentence it explains.
- **Words inside the drawing are labels of parts,** four or five at most: each needs clear space and a leader shorter than itself, and past five the drawing is read as text. No values, no axis numbers.
- **Reference numbers on the points beside it** join the card's number to the point's number, set small in the label face. They are addresses, so copy elsewhere can cite a point; they are not a sequence and stay at label size (large numerals are for real sequences, `sections/14-stats-and-numbers.md`). Three points per card is about what a drawing can carry.
- **Unequal weight gets unequal rows.** If one capability carries more than the others, give it a wider row with drawing and copy side by side, and let lighter ones share a row. Equal cards claim equal importance; make them unequal only when that is true.

### Arrival

- **Inside one card the order runs outside in, then top down:** the card, what it is called, the drawing, the figure, and last the words under it and the action. The card starts partly visible (around half opacity), not from nothing, so the composition is never an empty hole. Space the parts 0.1–0.2 s apart: under a tenth of a second is not seen as a sequence, and with five parts anything over a fifth pushes the action past a second. The drawing resolves in 0.6–1 s, the longest part because it is the basis. The figure starts once the drawing is at least half resolved (0.3–0.6 s after its card) and takes 0.5–0.8 s, sharpening from a blur of 2–4px: enough to be seen as focus being found, too little to smear the digits into a blot. No false digit is ever shown.
- **Each drawing opens along its own structure:** an arc sweeps from its starting foot, a framed panel grows from its centre, a set of joined lines spreads from its busiest line, bars rise from the baseline. The reveal then repeats what the shape says.
- **Between cards: 0.08–0.15 s,** enough for reading order to show without the last card lagging. The whole block is done within 2–3 s; past that the visitor has started reading and the motion interrupts. The action in the last card lands last.
- **A trend line that draws once** follows `sections/22-app-screens-and-social-posts.md` (the pen-drawn line with its fill behind). Two additions: the fill finishes in the same frame as the line, so the chart is never left with a line ahead of its area; and one chart per page gets this, the one that carries the claim.
- **An arc and its number move on one progress value** when the number is a count or a measurement that may count (1–1.5 s, ease-out, per `MOTION.md` principle 15). They then finish in the same frame. Before it starts, show zero in the final figure's own format (same decimals, same suffix) so nothing shifts. A figure that is not a number does not count; it simply arrives.
- **One beat each, on scroll.** Each figure in a column fires once, when its row has cleared the bottom 10–20% of the viewport: nearer 20% for tall rows, so the figure is wholly in view before it moves. A hairline with it draws across in 0.6–1 s from the reading edge. Give each row about a fifth of the viewport height so that one enters at a time.
- **A claim held while figures pass** earns its pin only when the figures cannot share one screen; two or so sit beside the claim and need no pin. Hold the claim by its top edge when it fits the window and by its bottom edge when it is taller than the window, so a short window still shows its last line.
- **A sum arriving row by row** is in `sections/11-pricing.md` ("the receipt adds up"); keep the total visible when the last row lands.
- **Gate and fallback.** Hidden start states hang on a marker the script sets before first paint and removes when the last part lands (`motion/page-load-and-intro.md` §1), with a failsafe a little longer than the full arrival, 3–4 s. With no script, a failed script or reduced motion, the finished block is simply there.

### Idle and feedback

- **A readout at rest is still.** A pulse or ping belongs only on a value that is live from a real source (`motion/micro-interactions.md` §17); on a fixed figure it is a lie about freshness.
- **A loop inside a card** stays behind the figure and slow: one cycle in 8 s or more, with nothing crossing more than a few percent of the card's width in a second, so it cannot be mistaken for the readout updating. It plays only while the card is on screen, and never passes behind the digits at a brightness that costs them contrast.
- **Buttons in a proof block** take the page's ordinary hover and press. The block's job is to be read; the only strong response is the row or pin under the pointer.

## 5. Phone

Decide what stays side by side. Comparison is the idea, so the two things being compared never go to separate screens.

1. **The sum.** The collapse rule is in `sections/11-pricing.md` ("The itemised receipt", Phone): once item names wrap too far, the total row is what stays in two columns, because the total is the comparison and the rows have become its working. This study adds the sizes: row height 4–4.5× the text size, text at 15–16px, and the last row, the total and the method line on one screen together. With five rows at 56px that is a little over half a tall phone (budget it as `s05` does).
2. **Matched plans** stack in the order `sections/11-pricing.md` gives. The scan across rows is lost, so a short line at the top of the dearer card names what it adds.
3. **Readouts.** One rigid card per row at full width, scaled as a whole. Arrival is for what is on screen at load, on one shared delay; cards below it are present and still.
4. **A pinned claim with passing figures** becomes one column with nothing pinned. The claim comes before its figures and each figure keeps its rule; a picture goes where it supports the claim, not where the desktop grid left it.
5. **Pins on a place** follow `s12`'s numbered list. Every reading is written in that list; a reading that only appears on hover does not exist on a phone.
6. **The estimate** keeps its figure in a bar at the bottom of the screen while the questions are in view (`sections/11-pricing.md`); the working opens above the bar on tap.
7. **Schematics** stack with the drawing above its copy, in order of importance; unequal rows are a wide-screen device.

## 6. Reduced motion

It becomes a printed specification: every table complete, every arc and line drawn, every figure at its final value.

- No entrance, no counting, no drawing, no ping and no loop inside cards. A poster frame stands in for any footage.
- A live estimate still answers the visitor, with the figure replaced in one cut.
- A reading on a pin opens instantly on focus or tap.
- A held claim may stay pinned, since the visitor's own scrolling causes it; the figures beside it are simply there.
- Screen readers get the table as a table, each drawing a text alternative that states its values in words (an arc: the value, the range and the unit), and the drawn digits never read twice.

The test: a screenshot at any moment could be printed and handed to someone as the evidence.

## 7. Use it when / not when

**Use it when**

- **A service** with a bundled or fixed price whose parts are really sold one by one, or priced by a formula the client already uses: the sum shown.
- **A service or product** with measured performance the client can source: readouts. With parts that work in distinct ways: schematics.
- **A place** with real readings or facts tied to spots: capacity, distances, opening hours, conditions. Readouts on the place.
- **A person** with a checkable record: years, projects, a turnaround they keep. One or two readouts or a number in its sentence; rarely a table.
- **A range** whose members differ by spec or by what is included: matched rows and a total per set.

**Not when**

- **The client has no sourced figures.** Then there is no basis, and the section is left out. The move never suggests a number to fill a gap.
- **The comparison side cannot be sourced,** or the items cannot be itemised honestly.
- **More than two columns** in a sum, or more than about six rows that will not group.
- **The numbers are small or unflattering to scale.** A drawing shows true size; put a small figure in a sentence.
- **A value has no natural range** (`sections/14-stats-and-numbers.md`, "The gauge").
- **Capabilities do not really work differently.** Four drawings of one mechanism is decoration.
- **A warm, human subject** (`sections/14-stats-and-numbers.md`, "Instrument readouts"). Keep the claim beside its basis and set it in the site's ordinary type.
- **Figures the visitor must read exactly at once** (a price, a phone number): never in a display face, never moving.
- **One product in variants:** rarely. The choice there is made by looking, and the price belongs to the buying moment (`s06`).

## 8. Don't take

- Don't carry over any figure, price, item name, plan name or footnote wording from anywhere. Every number and every label comes from the client's facts.
- Don't reuse a subject or setting because a table or a readout looked convincing over it.
- Don't borrow interface dressing: panel materials, display faces, label styles, frame ornaments. Build each from this site's tokens, and only where it belongs to this client's world.
- Don't reuse a palette or a typeface pairing; colour comes from `COLOR.md` and type from `TYPE.md`.
- Don't copy a chart's shape. The shape of a line or the height of a bar is data, and this client's data draws its own.
- Don't lift a card's positions, a table's proportions or a set of delays as a set. Take the reasons above and derive this site's numbers.
- Don't add a comparison, a range or a second figure the client did not give in order to complete the layout.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/11-pricing.md`, "The itemised receipt" | Proportions, the total row and the method line | Three to six rows; equal value columns; total set apart by half a row and one weight step, totals at one size; one mark leading to one sentence of method at no less than 0.85× the table text. |
| Same file, "The itemised receipt" (the winning column) | Emphasis by material | Slab rises about 1–2em above the header, quiet surface continues behind it, contrast proven per surface. |
| Same file, "The estimate builder" | The estimate as a sum, and stale guards | List the lines that make the figure under it; write once per frame, latest state wins; announce after about half a second of quiet. |
| Same file, "Prices that are facts" | Aligning for addition | Align a column of prices on the last digit; unit at half the figure's size or less. |
| `sections/14-stats-and-numbers.md`, "Instrument readouts", and `sections/07-features-and-services.md`, "Instrument cards" | Limits on the rigid card, and display digits | Unit capped at 1; card bounded by available height as well as row share; digits seven rows and 28px tall or more, dots at 75–90% of pitch. |
| `sections/14-stats-and-numbers.md`, "The gauge" | Arc geometry | Sweep up to about 240°; track 8–12% of the radius, value arc a quarter to a third of that; every fifth tick longer. |
| Same file, "Done and still to come" and "The chart that climbs" | Weights and honesty of scale | Done stroke 2.5–3× the remainder; five to seven bars from a zero baseline with values on top. |
| Same file, "Scroll-scrubbed count" | One beat each | Fire each figure when its row has cleared the bottom 10–20% of the viewport; zero in the final format; arc and number on one progress value. |
| `sections/06-proof-and-trust.md`, the opening list of jobs (job 2, proof where the claim is) and "The proof strip at the hero's foot" | The distance rule and the bracket | Figure and basis within one figure-height, no heading between; checkable text at 14px or more; trust in one line above the claim, figures at the foot. |
| Same file, "The working artefact" | Schematics as the honest alternative when there is no artefact | One shape family per capability, one stroke weight, no values inside; drawing at 45–60% of the card. |
| `motion/page-load-and-intro.md` §1 The gated start and §2 Cast the elements, then order them | Arrival inside a proof card | Card from about half opacity; parts 0.1–0.2 s apart; figure sharpens from 2–4px of blur once the drawing is half resolved; failsafe 3–4 s. |
| `sections/22-app-screens-and-social-posts.md`, "Data over the thing it measures" | When the fill ends | Fill finishes in the same frame as the line; one such chart per page. |
| `s12` (pins and the numbered list) | Pins that carry readings | Three to five; a reading opens in 0.25–0.4 s and closes any other; pins land 0.08–0.15 s apart. |
| `motion/micro-interactions.md` §12 and §17 | Where the swap and the live signal apply to proof | A fixed figure never pulses; a live estimate swaps per `s06`. |
| `TOUCH.md` §2 Translate every hover and §6 Compositions on a phone | What stays side by side | Keep the totals in two columns when rows collapse; every hover-only reading is written in a numbered list. |
