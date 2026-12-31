# Newer CSS: what it replaces, and what to watch for

Parts of CSS that now do jobs scripts used to do. Each entry says when it earns its place on a Tailor page, how it fits the one loop (`MOTION.md` principle 2), and what happens in a browser without it.

**The rule for all of them:** the page is complete without the feature. Write the plain version first, then add the feature inside `@supports`, and look at the page with that block removed. Check current support on MDN when you build: it changes from month to month, so no table is kept here.

## 1. Container queries: a block that knows its own width

**Use it when** the same block appears in places of different width: a card in a grid and in a sidebar, a product panel beside a stage and alone on a phone.

```css
.slot { container: slot / inline-size; }
.card { display: grid; gap: 1rem; }
@container slot (width > 32rem) { .card { grid-template-columns: 2fr 3fr; } }
```

- **The query goes on the parent.** An element can't ask about its own width, so the slot is the container and the card inside it changes.
- **`cqi` units** size type or padding by the slot (`1cqi` is 1% of its width). Clamp them, with a `rem` part inside the clamp, so text still grows with the reader's settings.
- **The slot needs a width from outside.** With `inline-size` its contents no longer give it one, so an inline or shrink-to-fit slot collapses.
- **Keep dialogs and fixed bars out of containers.** A container can become the frame that `position: fixed` is measured from.
- **Not for the page's own layout.** That still belongs to media queries.

## 2. View transitions: one state becomes the next

**Use it when** a thing on screen should be seen to become another: a thumbnail opening into its page, a grid re-sorting. `motion/transitions-between-states.md` says whether it should move at all.

```js
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!document.startViewTransition || still) update();
else document.startViewTransition(update);
```

- **`update` must do the whole change by itself,** since without support it is all that runs.
- **Between two pages of one site** both opt in: `@view-transition { navigation: auto; }`. Put it inside `@media (prefers-reduced-motion: no-preference)`.
- **A name joins the two ends:** the same `view-transition-name` on the thumbnail before and the picture after. A name may be on only one visible element at a time, or the transition is skipped. Set it when the press happens and take it off afterwards.
- **What moves is a picture of the page.** The old state is a still image and sits above everything, so a film or a loop appears to freeze. Keep it under about 400 ms, and never run one over a live scene.
- **Focus isn't handled for you.** Move it as `CONTROLS.md` §2 says.

## 3. Scroll timelines: scroll-linked motion with no script

**Tailor's motion runs from one loop,** which gives smoothing, shared values and joins that agree with each other. A scroll timeline runs outside it, so the two can drift apart on the same block. Don't mix them.

**Use it when** the page has no loop at all: a quiet site, an article with one reading-progress line, an export where a script isn't wanted.

```css
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .progress { transform-origin: 0 50%; animation: fill linear both; animation-timeline: scroll(); }
    @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  }
}
```

- **`animation-timeline` goes after the `animation` shorthand,** which resets it.
- **Start from the finished state.** With no support the element simply sits as its plain CSS says, so that must be the readable one.

## 4. Anchor positioning: a note that stays by its button

**Use it when** a popover, a tooltip or a callout belongs beside something that moves.

```css
.note { inset: auto; margin: 0; }
@supports (position-area: bottom) {
  .note { position-area: bottom; position-try-fallbacks: flip-block; }
}
```

- **A popover opened by its button is already anchored to it.** Anything else needs an `anchor-name` on the one and `position-anchor` on the other.
- **Names are shared across the page.** In a repeated card, put `anchor-scope` on the card, or every note goes to the last one.
- **`position-try-fallbacks` flips it** when it would leave the screen.
- **Without support** decide where it goes: centred near the bottom on a phone, or placed by a few lines of script. Look at that version, because some visitors will.

## 5. Small ones worth having

| Feature | What it does | Watch for |
|---|---|---|
| `text-wrap: balance` | Evens the lines of a heading | Short text only; not on lines you split by hand |
| `text-wrap: pretty` | Avoids a lone last word in a paragraph | Nothing breaks without it |
| `:has()` | Styles a parent by what it holds: a field row with an error, a card with a picture | Never the only sign of a state |
| `@starting-style` | An entrance for something that was `display: none` (a dialog, a popover) | Without support it just appears, which is fine |
| Logical properties (`margin-inline`, `inset-inline-start`) | Spacing that follows the reading direction | `TYPE.md`, "Right to left" |
| `color-mix()` | A tint or a hover shade from one token | Prove the result's contrast like any other colour |

## When not to

Don't use one of these because it is new. A feature that saves no script, fixes no jump and tells the visitor nothing is one more thing to test.
