# Search, filters and long lists

For pages where the visitor has to find one thing among many: a plant list, a hire catalogue, an archive, a programme of events. It answers **"Do you have the one I need?"** Its jobs:

1. **Show what there is** before asking for anything.
2. **Narrow it in the visitor's own terms,** not the client's stock codes.
3. **Never lead to a dead end.** Nothing found still offers a next step.
4. **Keep their place** when they open something and come back.

Related files: `09-product-showcase-and-commerce.md` (a small range, shown well). `10-gallery-and-portfolio.md` (work to look at). `CONTROLS.md` (suggestion lists and announcements).

## Choosing a layout

| If there are… | Use |
|---|---|
| Up to about 12 items | No tools. Show them all |
| 12 to about 40, in clear groups | **The row of choices** |
| Dozens, chosen by two or more facts (size, price, date, place) | **Filters beside the list** |
| Hundreds, or things people know by name | **Search first** |
| A short single-page site | No search |

## Layouts

### The row of choices

**What it is.** One line of options above the list ("All, Shade, Part shade, Full sun") that filters it in place.

**Suits.** A nursery, a small festival's programme, a studio's kinds of work.

**Desktop.** Radio buttons drawn as pills when one can be chosen, checkboxes when several can. "All" comes first and is chosen at the start. Each says how many it holds, if the count is live. The list changes at once.

**Phone.** One row that scrolls sideways with the last choice cut at the edge, sticky under the nav while the list is on screen.

**Motion options.** *Subtle:* leaving items fade fast and the rest close up in under 300 ms. *Animated:* the chosen group gathers on its own ground (each light condition with its own colour).

**When not.** When groups overlap so much that most items sit in all of them.

### Filters beside the list

**What it is.** Groups of choices in a side column or a top bar, the results next to them, and the chosen ones listed above the results.

**Suits.** Tool hire, second-hand bikes, holiday lets, courses.

**Desktop.** At most four or five groups, the most used first and open. Apply each choice at once when results are quick; use one "Show 14 results" button when each change means a slow request. Every active choice appears above the list as a small button that removes it, with "Clear all" at the end. Values that would give nothing are shown with a 0, or disabled, rather than vanishing.

**Phone.** A "Filter" button opens a full-height dialog (`CONTROLS.md` §2). Its bottom button carries the live count ("Show 14 bikes"). Closed, the page's button says how many are on ("Filter, 2 on"), so a short list is never a mystery.

**Motion options.** *Subtle:* the count changes in place with steady figures. Don't animate the whole grid on every tick.

**When not.** Fewer than about 40 items.

### Search first

**What it is.** The field is the section's main object, with real examples of what to type and the list below.

**Suits.** An archive, a parts supplier, a library, a directory of clinics.

**Desktop.** Wide enough to see a whole phrase: about 30 characters or more. A visible label, or a magnifier with a name for screen readers. A real `<form role="search">`, so Enter works. The words stay in the field with the results. Under it, two or three real searches as links ("bearings 6204", "drive belts").

**Phone.** The full width, `type="search"` and `enterkeyhint="search"`. Never focused on load.

**Motion options.** *Subtle:* results swap in place. *Animated:* the example searches show themselves once by filtering the list as the section arrives.

**When not.** When you can't make it good. A search that misses a plural or a small slip is worse than a well-grouped list.

## Moves and moments

### The empty result that helps

- **Move:** when nothing matches, say what was looked for and offer the nearest way on.
- **Why it works:** "No results" reads as "we don't have it", when often one filter too many is to blame.
- **How to build it:** repeat the search ("No bikes under £100 in Leeds"), then the one change that would find something, as a button ("Show all 6 in Leeds"), then a person to ask. Keep the field and filters as they are. Say it through a `role="status"` line, never as an error.
- **Phone:** the button sits above the keyboard.
- **Motion level:** none.
- **When not to use it:** never skip it.

### Empty for now

- **Move:** a list with nothing in it yet (no events this month, an empty bag) says what will be there and what to do meanwhile.
- **Why it works:** an unexplained blank looks broken.
- **How to build it:** one line on what belongs here, one real action ("Tell me when dates are out"). A small drawing from the page's own world is welcome, but not a sad face.
- **Motion level:** none or subtle.
- **When not to use it:** if it will be empty for good, take the section out.

### More, on request

- **Move:** show a first batch and a button that says what comes next: "Show 12 more of 86".
- **Why it works:** the visitor knows how much is left and can still reach the footer. A list that loads for ever hides both.
- **How to build it:** add the new items below, move focus to the first of them, and put the state in the address (`?show=24`). Use numbered pages when people come back to look things up.
- **Phone:** the same button at full width.
- **Motion level:** subtle: new items arrive together, with no long stagger.
- **When not to use it:** under about 24 items; show them all.

### The address remembers

- **Move:** the search, the filters and the order are part of the page's address.
- **Why it works:** Back returns to the same list, and a link can be sent to someone else.
- **How to build it:** write them as query parameters with `history.replaceState` on each change, read them on load, and let the browser restore the scroll. Without a script, a plain form sends the same address, where there is a server to answer it.
- **Motion level:** none.
- **When not to use it:** a single row of choices on a one-page site can skip it.

## Content rules

- **Names people use.** "Walking boots", not "Footwear, technical". Ask the client what customers say on the phone.
- **Every count is real** and comes from the list itself.
- **Each item shows the facts people filter by,** or they can't tell why it is there.
- **Say the order** ("Newest first") and let them change it when more than one makes sense.
- **Sold or past items** are marked, or left out. Never mixed in silently.

## How it turns into slop

- **The stock version:** a search box on a six-item page, twelve filter groups copied from a shop template, skeleton cards that shimmer for a second over content already loaded, and "Oops! Nothing here."
- **Checks that catch it:**
  - Is there enough here to need finding?
  - Filter to nothing: is there a way on that isn't starting again?
  - Open an item and go back: same filters, same place?
  - On a phone, can you tell that filters are on without opening them?
  - Using only the keyboard, change a filter: do you hear how many are left?
