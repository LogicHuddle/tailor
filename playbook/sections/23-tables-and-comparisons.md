# Tables and comparisons

A table answers **"Which one is right for me?"** and **"What exactly do I get?"** (`STRUCTURE.md` §1) for visitors who already want to know. They are looking something up, so its jobs are:

1. **Find the row, find the column, read the cell.** Everything else is in the way.
2. **Compare like with like.** Same unit, same precision, same order, all the way down.
3. **Work on a phone** without shrinking to a grid of dust.
4. **Still be a table** to a screen reader, whatever it looks like.

Related files: `11-pricing.md` (plans and prices). `14-stats-and-numbers.md` (a few figures that make a point). `CONTROLS.md` (announcing a sort).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| Items that share the same few facts (sizes, tide times, opening hours, delivery areas) | **The plain table** |
| Two to four things to choose between | **Side by side** |
| Many columns of numbers that must stay lined up | **The table that scrolls sideways** |
| A directory: people, branches, stockists | **Rows that become cards** |
| One thing with many facts | A list of label and value pairs (`<dl>`), not a table |
| Cells that need whole paragraphs | Headed sections, not a table |

## Layouts

### The plain table

**What it is.** A caption, one row of headings, and rows divided by hairlines or space.

**Suits.** A swimming pool's timetable, a timber yard's sizes, a ferry's crossings.

**Desktop.** Only as wide as the content needs: a short table stretched across 1200px makes the eye jump the gap. Text to the left, numbers that are compared to the right with `tabular-nums` and the same number of decimals. Phone numbers, dates and postcodes are labels, not amounts, so they stay left. The unit goes in the heading ("Depth, m") and leaves the cells clean. Row lines help the eye across; vertical lines are rarely needed.

**Phone.** Two or three short columns fit as they are. More than that: one of the next two layouts.

**Motion options.** *None* is usual. *Subtle:* the row under a fine pointer tints. *Animated:* the row that answers the section's heading ("the next crossing") lights as the table centres.

**When not.** Fewer than three rows: write a sentence.

### Side by side

**What it is.** The options as columns, the questions people choose by as rows, most decisive first.

**Suits.** Two boilers, three memberships, a hire van against a removal crew.

**Desktop.** Two to four options. The option names stay in view while the rows scroll. Rows where every option is the same go last, or behind "Show what's the same". Say what differs in words: "Collected from your door", not a tick against "Collection". A tick or a cross needs a text equivalent.

**Phone.** Two options stay side by side with the question as a full-width line above each pair. With three or four, let the visitor pick which two to see.

**Motion options.** *Subtle:* changing an option swaps its column in place, with no width jump. *Animated:* the decisive row holds for a moment while its cells fill in turn.

**When not.** Against named competitors, unless every cell can be proved and dated.

### The table that scrolls sideways

**What it is.** A real table in a box that scrolls, with the first column staying put.

**Suits.** A size chart, a specification with eight models, a season's results.

**Desktop and phone.** The box has `overflow-x: auto`, `tabindex="0"`, `role="region"` and a name taken from the caption, so a keyboard can reach and scroll it. The first column is sticky with a solid ground. The last visible column is cut, never cleanly aligned to the edge, so it is plain there is more. The page itself never scrolls sideways.

**When not.** When people read whole rows as records. Then use cards.

### Rows that become cards

**What it is.** A table on a wide screen; on a phone each row is a small block with its name as a heading and the other cells as label and value.

**Suits.** Stockists, a team list, courses with dates.

**How to build it.** `display: block` on table parts can strip their meaning for screen readers, so either restate the roles (`role="table"`, `row`, `cell`) or build it as a list of cards at every width. Labels are real text, not only generated content.

**When not.** When the point is comparing one column down the page: stacking pulls those numbers apart.

## Moves and moments

### Say which row is yours

- **Move:** the visitor's own case is picked out: today's row, their size, their area.
- **Why it works:** they came for one row, and finding it is all the work a table asks of them.
- **How to build it:** mark it with words as well as colour ("Today"), from the real date in the client's time zone or from the visitor's own choice. Don't scroll the page to it.
- **Phone:** on a long table, repeat that row alone above it.
- **Motion level:** none or subtle.
- **When not to use it:** when you'd be guessing.

### Sorting that tells you

- **Move:** headings that sort are buttons, with the present order shown.
- **Why it works:** a long table is several questions at once (cheapest, nearest, soonest), and one order can answer only one.
- **How to build it:** a `<button>` inside the `<th>`, `aria-sort` on that `<th>`, an arrow that isn't colour alone, and a status line ("Sorted by price, lowest first"). Start in the order most people want. Sort by the real value, never the printed text: £9 comes before £10. Don't merge cells in a table that sorts.
- **Phone:** when rows become cards there are no headings to press, so offer the same orders in a `<select>`.
- **Motion level:** subtle: rows may slide to their new places in under 300 ms, up to about twenty of them. Beyond that, swap.
- **When not to use it:** under about ten rows.

## Content rules

- **A caption on every table** saying what it holds, with the source and date when the figures come from somewhere.
- **`<th scope="col">` and `<th scope="row">`.** The first cell of each row is usually its heading.
- **Short cells.** A long explanation goes under the table.
- **An empty cell says why:** "Not made", "Ask us". Never a bare blank or an unexplained dash.
- **Every figure comes from `facts.json`.** Never fill a column to make it look complete.
- **Fewer columns.** Cut any where every row says the same, and put that in the caption.

## How it turns into slop

- **The stock version:** three columns of green ticks and grey crosses, "Us" beside "Others", every tick in our own column, at 13px in a rounded card.
- **Checks that catch it:**
  - Can you answer one real question from it in five seconds?
  - Is every column in one unit, with the same decimals?
  - At 360px, does the page stay still sideways, and can you reach the last column with a thumb and with the keyboard?
  - Do the row and column headings read out with each cell?
  - Is there a row where our option loses? If the client really wins every row, say why in words.
