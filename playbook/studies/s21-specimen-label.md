# s21: The specimen label: facts about a real thing set as a catalogue entry with scale and time

## 1. The idea

Facts about one real thing, set the way a keeper would record it (what it is, what kind, when, how big, what was measured), read as recorded rather than claimed, and a scale bar and a period strip let the visitor place the thing in size and in time before reading a word.

## 2. How the parts fit

There are six parts. Each does one job for that idea.

- **The thing** is shown at rest, whole, larger than anything else in the view. The label describes it; it never replaces it.
- **The entry head** says what the thing is, in a fixed order: a class or reference line, the name, a secondary name, then the date or period.
- **The fact rows** are four to six pairs of label and value, the value short enough to read in a glance.
- **The scale** is a short bar under the thing with a real length written beside it. It says "measured" and gives the picture a size.
- **The period strip** places the thing's date as a position on a span the visitor can see whole.
- **The frame marks** (corner brackets, hairlines, one double rule) say that someone set this carefully. They hold the thing and the entry together as one record.

What breaks when a part is missing. Without the thing in the same view, the label is a spec table and nobody trusts a spec table more than a paragraph. Without the fixed order, each entry must be read afresh and a set of entries stops looking like a catalogue. Without rows, the facts sink back into prose and can't be scanned. Without the scale, the picture has no size and a small thing and a large one look alike. Without the period strip, a date is only a number; the strip is what turns it into "early" or "late". Without the frame marks the parts still work, but they read as a card and a picture that happen to sit together.

Two parts are conditional, and the move survives without them. The scale needs a measured size from the client. The strip needs a date that means something against a span. A label with neither is still a label. A label with an invented one is a forgery.

**Every fact on a label comes from the client.** This is the rule the whole move stands on. A row with no fact is removed, not filled. A reference number appears only if the client numbers their things. A size, a date, a weight, a place of making: each is in `facts.json` or it is not on the page. If fewer than three real, checkable facts exist, this move is not available; use a sentence instead (`sections/14-stats-and-numbers.md`, "The number in its sentence").

The label comes in three settings. Most craft choices depend on which one a site is in.

- **Leader rows:** label, a dotted line, the value at the right edge. For a narrow card beside the thing.
- **Ruled table:** label left, value right, a hairline between rows. For a wider column and longer values.
- **Stacked pairs:** a small label above a heavy value, in a grid. For a wide band that sums a thing up after its picture.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Facts go in rows of label and value, never in a paragraph and never as giant numerals | A row is a lookup, a sentence is an argument. A visitor trusts what they can check line by line, and a row gives each fact its own line to be checked on. Giant numerals turn a measurement into a boast, which is the opposite of a record. |
| The entry head keeps one order on every entry: class or reference, name, secondary name, date | A convention is only readable once it repeats. After one entry the eye knows where the date lives, so the second entry is read in half the time, and the sameness itself says "these were all recorded the same way". |
| The value carries the weight; the label is small and quiet | The visitor came for the value. A muted label and a heavier or accented value let the eye run down the value column alone and dip left only when it needs to know what a value is. |
| The thing and its label share one view, with the thing much larger | A fact gains authority from sitting next to what it measures. Split them and the visitor must hold the picture in memory while reading; keep them together and each row can be checked against the thing by a glance. |
| The scale is a bar with a number, not a number alone | A length in words needs imagination. A bar is the same kind of thing as the picture (a length on the screen), so the eye can lay it against the object without thought. It is also the one mark no decorator would bother to add, which is why it reads as honest. |
| The date is shown as a place on a span | "When" is a comparison: early or late, long or brief. A marker on a proportional strip answers that before the numeral is read, and a set of entries on the same strip can be compared by position alone. |
| Each frame mark must carry information, or it goes | Brackets say "this area is the plate". A rule says "the record starts here". A counter says "one of several". Marks that say nothing are costume, and costume is what makes the form look fake-old. Few and thin keeps them below the content. |
| Values are plain and exact: a range with its unit, a place, a material; and a value that is someone's finding names whose | Flat wording is what a record sounds like, so it borrows the record's credibility. Attribution ("as measured by", "as listed by") lets the reader see where the fact came from, which is stronger than any adjective. |
| A change of ground or a full-width rule opens the record | The visitor should feel the switch from looking to reading. A clear edge tells them the voice has changed from picture to data, so the dry tone of the rows reads as intended, not as a lapse. |
| One fact may open into looking: a close-up, a detail view, a number that can be copied | A record that lets itself be checked is more believable than one that only asserts. A thumbnail of the detail beside the control makes the result known in advance, so pressing it costs the visitor nothing. |
| When the entry changes, the old rows leave together and the new ones arrive in reading order | Leaving together says "that record is closed". Arriving top to bottom walks the eye down the new entry in the order it is meant to be read. Text never changes in view. |
| Nothing on the label counts up, spins or pulses | A measurement that animates looks like it is being made up as it goes. The thing may move; the record is still. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Layout and units

- **Label width.** Set it in characters, then convert. A leader row needs room for a label of about a dozen characters, a leader worth drawing and a value of about fourteen, so 34–42 characters of value-size text plus the card's padding: roughly 290–350px at 14px. A label that holds only a name, a date and two or three short facts needs 22–28 characters, roughly 190–240px. Below the floor, values wrap. Past about 45 characters the leader becomes longer than the words it joins and the pair stops reading as a pair, so change to the ruled table.
- **The thing's share.** The object fills 60–75% of the stage's shorter side. Below that it is no longer the subject; above it the brackets and the scale bar have no clear ground to sit on.
- **Fit, don't crop.** The image is fitted whole into the stage. A cropped object can't carry a scale bar, because the bar then measures something the visitor can't see the ends of.
- **One box for a set.** When several things take turns in the same stage, fit them to one shared box with one floor line and a soft contact shadow, as in [s01](s01-variant-stage-retint.md) ("Shared floor box" and "Contact shadow"). The scale number then changes per thing while the bar keeps its place.
- **Where the label sits.** Beside the thing on the reading side's far edge (the eye lands on the thing, then travels to the entry), or directly under it as a caption. Under is right when the thing is one of a row and the label must stay with the one in focus.
- **Which setting.** Leader rows when labels and values are each one to three words. Ruled table when any value runs past about half the column. Stacked pairs when the record gets its own band and there are six facts or fewer; set them two or three across.

### Type and rows

- **Three sizes only.** The three-voice idea is in `styles/vintage-print-heritage.md`; the sizes are here. Labels and metadata at 11–12px on desktop and never under 12px on a phone, since they are the smallest text a visitor must read. Values at body size, 13–15px, a step heavier than body text. The name at 3–4.5× the value size, so it is plainly the title of the entry and nothing else competes.
- **Secondary name** at a third to two-fifths of the name's size, on its own line under the name, italic or muted. Smaller and it is lost; larger and the entry has two titles.
- **Stacked pairs.** The value at 2.5–3× its label: with a 12px label that is 30–36px. That ratio lets six values read as one heavy block with the labels as quiet footnotes above each. Label sits above its value at a gap of about a third of the label's size, close enough to belong to it. Each column is as wide as the longest value on one line (count its characters; at about half an em each, a 14-character value at 32px needs some 230px). Rows are a value's height apart and columns half that, so the eye groups across a pair before it groups down a column.
- **Capitals.** Tracked capitals belong to one tier only, the labels, and only where a record in the client's trade would use them (`TYPE.md`). Open them until the space between letters matches the space inside them: about a tenth of an em at 12px, wider as the size falls (small capitals clog first), and closing towards nothing above 14px, where wide tracking breaks a word into letters.
- **Figures.** Tabular figures and the space before a unit are in `sections/14-stats-and-numbers.md` ("The number in its sentence") and `TYPE.md`. A label adds one thing: a range is set with an en dash and its unit once, at the end.
- **Row rhythm.** Leader rows: a gap of half to three-quarters of the text size between rows, so rows read as one list but each stays its own line; the tight end for six rows, the loose end for three. Ruled table: padding of about one text size above and below each row, split evenly, since the rule already separates them and the text needs air from it.
- **The leader** is a dotted line one device pixel thick in the line colour, lifted about a fifth of the text size so it sits on the baseline, and it stops half a text size short of the words at each end so a dot never touches a letter. Its job is to carry the eye across the gap; a gap shorter than about four characters has nothing to carry across, so that row goes without one.
- **Ruled table columns.** Give the value column the larger share, about three-fifths: labels are one or two words and values three or four, so equal columns wrap the values first. Or right-align the value to the column edge, which gives a clean edge to scan down; use it when values are short. Left-align the value column when values wrap to two lines.
- **Hairlines** at 15–20% of the ink colour. Strong enough to rule a row, too faint to read as a box. Never the only thing separating two rows: spacing does that, the line confirms it.

### Frame marks

- **Corner brackets.** Arms of 12–16px, one pixel thick, in the line colour, inset 8–12px from the stage edge. Around 2–3% of the stage's shorter side: longer arms read as a camera viewfinder, which is a different promise.
- **Double rule** inside the card: the gap between the card's edge and the inner line is three to five times the line's thickness. Under three, edge and line fuse into one grey band; over five, the inner line reads as a second box.
- **Radii** square, or no more than a quarter of the smallest text size: enough to take the sharpness off a screen corner, too little to read as a rounded card. A record is cut, not moulded.
- **Counters and section marks** ("2 of 5") only when the set is real and that size. They promise a structure, so the structure must exist.
- **Budget.** Three kinds of mark at most in one view. Past that the marks outnumber the facts.

### The scale

- **Only from a measured size.** The client supplies a real dimension of this thing and the picture shows that dimension unforeshortened (a side view for a length, a front view for a height).
- **Compute the bar; never draw it by eye.** Screen pixels per real unit = the object's drawn extent ÷ its real extent. The bar's length is a round real value times that.
- **Pick the round value.** Choose from 1, 2 or 5 times a power of ten in the client's own unit, taking the one whose bar lands between 48 and 120px. Shorter than 48px and the end ticks crowd the number; longer than 120px and it competes with the object.
- **Fixed bar or fixed number.** When every thing is fitted to the same box, keep the bar's length and place fixed and change the number, so the eye compares numbers. When things are drawn at one common scale, the bar and its number stay the same for every thing and the objects themselves differ in size, which is the stronger statement. Common scale works only while the smallest thing is still drawn about 120px on its longer side, enough to show its shape and to stand longer than its own scale bar. Divide the object box by 120 to get the allowed spread: a 400px box allows the largest to be about three times the smallest.
- **Shape and place.** A baseline with a tick at each end as tall as half the number's text size, so the ends are plain without the bar becoming a box; the value in the metadata voice just under it. Bottom-left of the stage, clear of the contact shadow, where printed plates put it.
- **It is true at one zoom.** If the visitor can zoom or turn the object, recompute the bar from the live scale or hide it until the view is home again. A bar that stays put while the object grows is now wrong.
- **Re-measure** whenever the stage changes size, and after the image has loaded with its real dimensions.

### The period strip

Two forms. The base build for each is in `styles/vintage-print-heritage.md` ("An era bar", "A ruler along the bottom"); these are the values.

- **Segmented bar (one thing, a few named periods).** The bar is about half as tall as the label text: thick enough to hold a fill, thin enough to stay a rule. Segments are in proportion to their real lengths, with a hairline gap in the ground colour between them. The marker is in the accent and about twice the bar's height, so it breaks the bar's edge and is found at once. Its width never falls below half the bar's height, so a single date on a long span is still a mark and not a hairline.
- **The marker's label** sits under the marker, in the accent; keeping it inside the bar is covered in "An era bar". Period names sit below on the same grid at the smallest size.
- **Honest proportions.** A segment must be at least as wide as its own name set beneath it. Work it out at the card's width: a bar of 250px split ten to one gives the short period about 23px, room for three characters at 12px, so its name cannot sit under it. That is why a period more than about ten times another fails on a card. Then either show a broken axis that is plainly marked as broken, or drop the bar and state the date in words. Never even out the segments quietly.
- **Ruler (a set of things across a span).** A tick for every unit; a taller tick at every fifth or tenth, about twice the height and nearly twice the opacity of the small ones; numerals only under the tall ticks. One dot, 8–10px, in the accent.
- **The dot's movement.** It follows the set's continuous position, so between two things it rests between their dates. It closes most of the gap in about a fifth of a second: quick enough to feel tied to the browsing, slow enough to be seen moving. When the target is more than about a sixth of the span away, it cuts there; a long sweep draws the eye away from the thing. On a set that loops, the wrap from the final thing to the first is also a cut, made when the browsing is midway between the two: a dot running the whole ruler in reverse would say the visitor had gone back through everything.
- **The ruler as an index.** Pressing the ruler to reach a date is built in "A ruler along the bottom". Two things to add: the pressable strip meets the 44px touch floor though the line is a hairline, and it is a second route. The set's own list or arrows are the first, and the keyboard route.
- **In words too.** The date is real text in the entry head. The marker and dot are hidden from assistive tech; the strip adds nothing a screen reader user lacks.

### Colour roles

- **Six roles are enough:** ground, panel (a step from the ground), line, ink, muted ink, one accent. Derive and prove them by `COLOR.md`.
- **The accent has two jobs at most:** the period marker, and one of either the values or the active state. If everything precise is in the accent, nothing is marked.
- **Muted is still text.** Labels in muted ink pass 4.5:1 on the panel, with any grain on. Accent values pass it too. Hairlines and leaders are decoration and may sit lower.
- **An inverted or tinted band** for the record keeps the same roles, swapped. Prove the swapped set as well.

### Entrance

- **Frame marks are there at first paint.** They are the page, not an event.
- **The thing first,** by its own entrance (see [s02](s02-media-hero-arrival.md) for a picture arriving).
- **Rows rise** by half to one row pitch (a line of text plus its gap) on a strong ease-out, top to bottom. A whole pitch makes each row arrive from the slot below its own, which reads as a list being set; more reads as a list sliding past. Each row takes 0.5–0.6s. The stagger comes from a budget: the whole entry lands within about a second, so share what is left of that second after one row's duration among the gaps between rows. Ten lines get about 50ms; four get more, capped at about 80ms, past which the rows read as separate events.
- **Marker and scale last.** The period marker slides from the start of the span to its place in the time one row takes to rise, 0.5–0.6s, timed to end with the last row. Shorter and the slide is missed, and the slide is what shows the span has a start. Longer and the marker is the last thing moving on the page, which takes the eye off the thing. The scale's number is simply there.
- **Values appear finished.** No counting.

### Changing the entry

- **The old entry clears as one; the new one is read in.** Every line leaves at the same moment, on the clearing value in `motion/transitions-between-states.md` §13 (from [s04](s04-detail-opens-from-item.md)). The exit travels a quarter to half a row pitch: enough to show the lines going, too little to cross the row above. Each new line takes two and a half to three times as long as the exit and travels about twice as far, half to one row pitch, because arrival is what should be read and the exit only makes room. Stagger by the entrance budget above: 30–60ms for most entries, the tight end for eight or more lines.
- **A caption under a moving row** swaps through a clipping mask instead: the new line slides in from the direction of travel while the old leaves the other way. Give it the same length as the row's own settle, 0.5–0.9s, so the words and the thing come to rest together: the short end for a single step, the long end for a glide across several. Direction ties the words to the thing that moved.
- **The hidden moment.** Text, scale number, marker target and any thumbnail change while the entry is out. The marker then glides to its new place while the rows arrive.
- **Stale updates.** Guard every delayed step with the sequence number in [s01](s01-variant-stage-retint.md). On a record, a slow picture landing under the wrong label is the worst possible bug.
- **Announce once.** The entry is a polite live region; the new name is announced, not every row.
- **Opening the full record** from an entry follows [s04](s04-detail-opens-from-item.md).

### One fact that opens

- **A close-up tied to a row.** A square thumbnail as tall as three fact rows shows the detail cropped tight, positioned per thing, with one line saying what to look for. Pressing it enlarges the object until the named detail fills a quarter to a third of the stage's shorter side: usually 2–3.5×, the low end for a large feature, the high end for a small mark, and never past the point where the picture runs out of real pixels. Or it swaps to a real close-up photograph. The control reports itself as pressed; pressing again returns. The detail must be real and visible at that enlargement.
- **A reference that can be copied.** If the client's reference number matters to buyers, a small copy action sits in its row and confirms in place for about a second and a half, long enough to notice, short enough not to linger.
- **Text stays selectable.** Names, numbers and values are things people copy. Never switch selection off on a record.

### Without script, and for assistive tech

- The entry is ordinary markup: a heading for the name, a description list or a table with row headers for the facts, a figure with its caption for the thing and its scale.
- Leaders, brackets and rules are drawn in CSS and carry no content.
- The marker's place and the bar's length can be written into the markup as percentages at build time, so the label is complete with no script. Script only re-measures.
- The action nearest the label (enquire, visit, buy) is a real link or button below the rows.

## 5. Phone

Decide six things; don't shrink the columns.

1. **Order.** The thing first at full width, then the entry head, then the period strip at full width, then the rows. The strip moves up because on a phone it is the fastest fact on the screen.
2. **Page or sheet.** If the thing is a fixed stage the visitor handles, the label becomes a bottom sheet that scrolls inside itself, with safe-area padding. Its resting height is the label-block term of the vertical budget in [s05](s05-phone-stage.md): what is left of the visible height after the object at its two-thirds minimum, the gaps and the bottom reserve. If the page scrolls, the label is simply the next block. Don't use a sheet on a scrolling page.
3. **Rows.** Leader rows stay while label and value fit one line at 360px; what happens when they don't is in `styles/vintage-print-heritage.md` ("Three voices for three kinds of fact"), and the half-row test from "Which setting" still decides on the phone: a value longer than half the row goes under its label. Stacked pairs go to two across; three across leaves values too narrow to stay on one line.
4. **The scale is recomputed, not scaled.** The picture is a different size, so the bar is a different length or a different round value. Check it lands inside the 48–120px window again.
5. **What drops.** Hover states, and any frame mark that repeats one already on the screen. Brackets shrink to about two-thirds of their desktop arm or go. **No fact is ever dropped:** if a row doesn't fit, the layout changes, not the content.
6. **Sizes and overflow** follow the checks in `styles/vintage-print-heritage.md` ("Phone").

## 6. Reduced motion

It becomes a printed entry: the finished state, changed in cuts.

- Rows, marker and scale are in place at first paint.
- A change of entry swaps every line in one frame; the marker and the ruler's dot jump.
- The close-up is a cut to the enlarged view, or a link to the close-up image.
- A copy confirmation still shows, without sliding.
- Any idle movement of the thing stops. The label never had any.

The test: one still of the section shows what the thing is, when, how big, and every fact in the list.

## 7. Use it when / not when

**Use it when**

- **A range** of real, distinct things that each have facts worth recording: instruments, plants, tools, vintages, restored pieces. One entry per thing, the same order every time.
- **A person,** as a body of work: each piece with its year, material, size and where it is now. The ruler form suits a career. Facts about the work, not a life reduced to a grid.
- **A place** with a date and dimensions that matter: a building, a garden, a vessel, a site. The scale bar can sit under a plan or an elevation.
- **Heritage and craft:** a made object where material, method and date are the selling point, and the client really keeps records.
- **One product** only where the facts are few, fixed and physical. Then the label is a quieter alternative to a spec table.

**Not when**

- **Fewer than three checkable facts,** or facts the client can't source. No label.
- **No measured size:** leave the scale out. **No meaningful date,** or dates so close the marker barely moves: leave the strip out.
- **The picture is not of the actual thing** (a stock or generic image). A scale bar and a record under a stand-in is a false claim.
- **Facts that change often** (price, stock, availability). A label implies permanence; keep those beside it, in the buying controls ([s06](s06-buying-moment.md)).
- **Visitors need to compare** across things. One entry at a time hides the comparison; use a table with the things as columns.
- **Long specifications.** Past six or seven rows the label becomes a data sheet. Give the label the facts that identify the thing and link to the full sheet.
- **A service with no object,** or a young brand that would look dressed as an institution. Take the rows and the order; leave the brackets, rules and any look of age.
- **A brand that needs warmth in the frame itself.** Keep the label to one section.

## 8. Don't take

- Don't choose the subject, the kind of collection or the field of study because the form suits it. The record is of this client's things.
- Don't reuse a palette. Paper-and-one-ink is the rut for this move; colour comes from `COLOR.md`.
- Don't choose a typeface or pairing because it looks archival; choose by `TYPE.md`, including its list of faces to avoid.
- Don't borrow the dressing of another trade's record: its numbering scheme, its classification words, its icon set, its stamps or seals. Use the form the client's own trade uses, or the plain one.
- Don't write row labels, headings or captions for effect. Labels are the client's own terms for their own facts, and the tone is plain.
- Don't invent a fact, a reference number, a date, a size or a source to complete a row or balance a grid. Remove the row.
- Don't add age (stains, worn edges, sepia) to imply a history the client lacks.
- Don't set sizes, positions and timings as a fixed set. Take the ratios and reasons above and derive this site's numbers.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/14-stats-and-numbers.md`, "Choosing a layout" and a new layout, "The specimen label" | Facts that describe one real thing, as a record beside it | Four to six rows of label and value in one fixed order beside the thing; fewer than three real facts means no label. |
| Same file, "Content rules" | When a fact may sit on a label | A row with no sourced fact is removed, never filled; a value that is someone's finding names whose. |
| Same file, "Scroll-scrubbed count" | What never counts | Values on a label appear finished; only the period marker moves, 0.5–0.6s, once. |
| `sections/09-product-showcase-and-commerce.md`, "The stage" | The object's share when a label and scale sit with it | Object at 60–75% of the stage's shorter side, fitted whole, so brackets and scale bar have clear ground. |
| Same file, "The annotated plate" | The record beside the plate | Label width from characters: 34–42 of value-size text for four to six leader rows, 22–28 for two or three facts; change to a ruled table past about 45. |
| Same file, "Notes only where they are true" | One fact that opens into looking | A thumbnail three fact rows tall; the press enlarges until the detail fills a quarter to a third of the stage's shorter side, usually 2–3.5×. |
| `styles/vintage-print-heritage.md`, "The specimen plate" | Bracket, rule and scale-bar sizes | Bracket arms at 2–3% of the stage's shorter side; the double rule's gap three to five times the line; scale bar computed from the picture, a round value landing at 48–120px. |
| Same file, "Three voices for three kinds of fact" | The size ladder and the leader | Labels 11–12px, values 13–15px, name at 3–4.5× the value, secondary name at a third to two-fifths of the name; row gap half to three-quarters of the text size; no leader across a gap under four characters. |
| Same file, "An era bar" | Marker and proportion rules | Bar half the label text's height, marker twice the bar; a segment narrower than its own name gets a marked broken axis or words. |
| Same file, "A ruler along the bottom" | Tick hierarchy and the dot | Tall ticks at twice the height of small ones, numerals under tall ticks only; the dot closes most of a gap in about a fifth of a second and cuts past a sixth of the span; pressable strip 44px. |
| Same file, "Phone" | The label on a phone | Thing, entry head, strip, rows; the scale is recomputed for the phone picture; no fact is dropped. |
| `motion/transitions-between-states.md` §13 The way back is the way out (the s04 clearing value) | Swapping a record | New lines take two and a half to three times the exit and travel twice as far, half to one row pitch, 30–60ms apart; the marker glides under the arrival. |
| `TOUCH.md` §6 Compositions on a phone | Sheet or page | A label on a fixed stage is a sheet whose resting height is the label-block term of the s05 vertical budget; on a scrolling page it is the next block. |
