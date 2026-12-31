# Controls: dialogs, popovers, tabs, choosers and announcements

How the working parts of a page behave for every visitor: mouse, touch, keyboard and screen reader. `MOTION.md` ("The interaction layer") says how they move and `TOUCH.md` how they fit a phone. This file says what they must do.

**Open it when** the page has a dialog, a popover or menu, tabs, a chooser with suggestions, or a part that changes without the page reloading.

The look is free. A tab can be a sticker, a ticket or a switch. The behaviour isn't: people arrive knowing how a tab works, and a screen reader user has only the behaviour to go on.

## 1. Start with what the browser gives

| The job | Use first | What comes free |
|---|---|---|
| Something happens | `<button type="button">` | Focus, Enter and Space, a role |
| Go somewhere | `<a href>` | All of that, plus opening in a new tab |
| Hold the page until it is answered | `<dialog>` with `showModal()` | The page behind goes inert, Escape closes, focus returns, it sits above everything |
| A small extra that needn't hold the page | the `popover` attribute, opened by a button with `popovertarget` | Closes on Escape or an outside press, sits above everything |
| Show or hide an answer | `<details>`, or a button with `aria-expanded` | Open and closed states announced |
| One of a few | radio buttons, styled as you like | Arrow keys, one stop for Tab |
| One of many | `<select>` | The phone's own picker, typing to find |

Build your own only when none of these can do the job, and then build all of the behaviour below. Half a pattern is worse than none: `role="tab"` promises arrow keys, so a tab without them is a broken promise.

## 2. Dialogs

**Use it when** the visitor must finish or dismiss one thing before going on: a size guide, a photograph seen large, a confirmation. **Not for** a newsletter box nobody asked for, or anything that could sit on the page.

- **Opening.** Focus moves inside. By default it lands on the first control. When the dialog is mainly for reading, or tall enough that the first control would scroll its start away, put focus on the title instead (`tabindex="-1"` and `autofocus` on it). When the action can't be undone, put focus on the safe choice.
- **While open.** Tab stays inside and the page behind can't be used or scrolled. `showModal()` handles the first; lock the scroll as in `TOUCH.md` §3, and stop the page's glide (`MOTION.md` recipe J).
- **Closing.** Escape, and a visible close button, always. A press on the backdrop is a welcome extra, but not when it would throw away typed text.
- **After.** Focus returns to the button that opened it. If that button has gone, send focus to the next sensible thing (the item just added, the section's heading).
- **Name.** `aria-labelledby` pointing at the visible title. Add `aria-describedby` only for one short sentence; for lists or several paragraphs leave it out, or they are read as one unbroken string.
- **Without `<dialog>`** you owe all of it by hand: `role="dialog"`, `aria-modal="true"`, `inert` on the rest of the page, focus kept in and sent back. Never set `aria-modal` on something that leaves the page usable: it hides the page from people who can't see that it is still there.

```html
<button type="button" id="guide-open">Size guide</button>
<dialog id="guide" aria-labelledby="guide-title">
  <h2 id="guide-title" tabindex="-1" autofocus>Size guide</h2>
  …
  <button type="button" id="guide-close">Close</button>
</dialog>
```
```js
const guide = document.getElementById('guide');
document.getElementById('guide-open').addEventListener('click', () => guide.showModal());
document.getElementById('guide-close').addEventListener('click', () => guide.close());
```

A closing animation needs the dialog to stay until it ends. Play it, then call `close()` from a timer, and let a second Escape close it at once.

## 3. Popovers, menus and tooltips

- **A list of links is a list of links.** A site menu that drops down is a button with `aria-expanded` over a `<ul>` (`STRUCTURE.md`, "Accessible menus"). `role="menu"` is for commands in an application and brings its own set of keys; a marketing page almost never needs it.
- **A popover doesn't hold the page.** Tab can leave it. If the visitor must deal with it first, it is a dialog.
- **Put it next to its button in the document,** so Tab goes from one to the other.
- **A tooltip only adds.** It shows on hover and on keyboard focus, closes with Escape, stays while the pointer is over it, and never holds the only copy of something needed. Touch has no hover, so the same words must be reachable there (`TOUCH.md` §2).
- **An icon with no words** needs a name on the button itself (`aria-label`), not in the tooltip alone.

## 4. Tabs

**Use them when** the panels are peers, the visitor wants one at a time, and each can stand alone. **Not when** people will compare the panels (put them side by side) or should read all of them (stack them): a hidden panel is mostly an unread one.

- **Roles.** The row is `role="tablist"` with a name. Each tab is a `<button role="tab">` with `aria-selected` and `aria-controls`. Each panel is `role="tabpanel"` with `aria-labelledby` naming its tab.
- **One stop for Tab.** Only the chosen tab is in the Tab order (`tabindex="0"`, the others `-1`). The next Tab goes to the panel. If nothing in the panel can take focus, or it opens with plain text, give the panel `tabindex="0"`.
- **Arrow keys move between tabs,** left and right in a row, wrapping at the ends; Home and End go to the first and last. In a column, up and down, with `aria-orientation="vertical"`. A row leaves up and down alone, so the page can still scroll.
- **Moving selects, when the panel is ready.** If a panel has to load, arrows only move focus, and Enter or Space opens it; otherwise passing over a tab sets off a load.
- **Hidden panels are `hidden`,** not faded: a transparent panel can still be tabbed into.
- **Without script** every panel shows, one under another, with its heading. The script adds the roles and does the hiding.
- **On a phone** a row that doesn't fit scrolls sideways with a tab cut at the edge to show there is more, or becomes stacked sections. Never two rows of tabs.

If picking one changes the *value* of something (a colour, a size), those are radio buttons, not tabs.

## 5. Choosers with suggestions

First ask whether it is needed. Up to about seven choices: radio buttons. A longer list people know: `<select>`. A text field with a few suggestions where any answer is fine: `<input list>` with a `<datalist>`, checked in the browsers the client's visitors use, since each draws it differently. Build a combobox only for a long list people search by typing (a town, a part number, a species).

- **Roles.** The field is `<input role="combobox">` with a real `<label>`, `aria-expanded`, `aria-controls` naming the list, and `aria-autocomplete="list"`. The list is `role="listbox"` and its rows `role="option"`.
- **Focus never leaves the field.** Down and up move a highlight through the list; `aria-activedescendant` on the field names the highlighted row, and that row has `aria-selected="true"`. Scroll it into view yourself.
- **Keys.** Down opens the list or moves on. Enter takes the highlighted row and closes the list, without sending the form. Escape closes the list and keeps what was typed. Leave every normal editing key alone.
- **Never swap the answer silently.** Typed text stays as typed until a row is taken. If only listed answers will do, say so when the field is left, and keep the text.
- **Say how many.** After a short pause in typing, a status line says "4 towns" or "No towns match. Check the spelling, or type your postcode."
- **By touch,** rows are at least 44px tall and the list ends above the keyboard.

## 6. Saying what changed

A change on screen is silent to someone who can't see it. Announce it only when it matters and focus hasn't moved to it.

| What happened | How to say it |
|---|---|
| Something finished: added, copied, sent, 12 results | A `role="status"` region; it waits its turn |
| Something went wrong and needs attention now | `role="alert"`; it interrupts, so keep it rare |
| Focus moved to the new thing (a dialog, a list of problems) | Nothing more; focus already reads it |
| A price or total that follows a control | Status, once the visitor stops, never on every step |
| Decoration, a counter running up, a scene changing with scroll | Nothing |

- **The region is there, empty, from the start.** Many screen readers ignore one that arrives with its words already in it.
- **Change its text; don't stack messages.** For the same message twice, clear it first.
- **Whole sentences that make sense alone:** "Blue mug added. 2 items in your bag."
- **A toast** that leaves on a timer mustn't hold the only way to do something: put "Undo" where it stays as well.

## 7. Check it by hand

Put the mouse away. For each control on the page:

1. Tab reaches it, and you can see where you are.
2. Enter, Space, the arrows and Escape do what this file says.
3. After closing, focus is back where you were, not at the top of the page.
4. Nothing hidden can be reached with Tab.
5. In the accessibility tree it has a name, a role and its state, and the state changes when you use it.
6. At 200% zoom, and at 360px wide, it still opens, fits and closes.
7. Under reduced motion it does all of the same things.
