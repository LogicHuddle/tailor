# Motion for classic animated websites

Related files: Study: `studies/s17-two-states-one-promise.md` (a boundary the subject is dragged through, built on recipe C). Study: `studies/s23-chapter-rail-one-stage.md` (the pause key's scope on a chapter stage). Study: `studies/s16-one-continuous-place.md` (block moves as the joins between sections).

## Principles

**Lead with something worth doing or watching.** Before any easing, name the one thing the visitor can do or watch here that only this subject has (`DIRECTIONS.md` §3 has the list: ride through it, see it built, take it apart, change it and its price, follow one thing through, cross the land). That is the page's motion. Fades, slides and hover states support it, and a page that has only those is not an animated website. Calm briefs and the subtle and none levels keep their own rules.

1. **Motion explains a change.** Something becomes something else, comes in, goes out, or answers you. If you can't say what a motion explains, cut it.
2. **One system, one loop.** A single `requestAnimationFrame` loop owns every continuous animation on the page. Scroll and pointer handlers only *set targets*; the loop *moves toward* them.
3. **Lerp everything.** `cur += (target − cur) * k`, with k ≈ 0.08–0.15 per frame, or the frame-rate-independent form `1 − exp(−rate·dt)`. That one line gives the expensive "weighted" feel of well-made animated websites.
   - **Except while held:** a dragged thing tracks the pointer 1:1; smoothing starts on release.
   - **Time constants** (`dt` capped at 0.05s): about 0.06–0.1s attached to the pointer, 0.18–0.22s weighted layers, 0.3s+ drifting backgrounds.
   - **Stop drawing when settled** (movement under ~0.1px, no input pending). After a frame gap over ~250ms (hidden tab), resume from rest, not mid-move.
4. **Compositor-only properties:** `transform`, `opacity`, `filter`, `clip-path`. Set `will-change` only on elements that animate every frame.
   - `will-change` only once you see a shift or dropped frames, never on containers.
   - Animate a shadow by fading a pseudo-element that carries it, never `box-shadow` per frame.
   - Never write an inherited custom property on `:root` or a section per frame (it restyles the subtree); write it on the moving element.
   - Read all layout first, then write. At 120Hz a frame is ~8ms; judge on a mid-range phone.
5. **Scroll-linked beats scroll-triggered.** Mapping progress to scroll (the visitor controls time) feels better than firing a one-shot animation when something enters view.
6. **Entrances: once, orchestrated.** One page-load sequence (nav, then headline, then hero mechanic). On a hero, steps of 100–150ms on 0.5–0.6s entrances read as a wave; it is seen once a visit. Offsets are **not uniform**: the lead moves furthest and first, support less, decoration only fades (see "Choreography" below). Don't fade up every section, and never fire a one-shot fade or rise on cards as they scroll into view: that is the stock reveal, not a motion map. The ban is on time-based reveals set off by entering the view. A block move ("Block moves" below) is not one: its state is read from the scroll position, so it runs back when the visitor scrolls back and stops when they stop.
   - **Content is visible by default.** Start states exist only behind a marker set before first paint when motion is allowed, with a 2.5–4s failsafe; if the script fails, the page is complete (`motion/page-load-and-intro.md` technique 1).
   - **Load-time motion runs in CSS or the Web Animations API,** not the loop; cancel it when finished so plain CSS takes over.
   - **Budgets:** lead moving within ~150ms, primary action clickable by ~1–1.2s, all done by ~2s; any key or press skips the rest. Phones: travel ×0.6–0.8, durations ×0.85, no blur.
6b. **Motion map.** On an animated website every section moves, in two layers (`LESSONS.md` #8). How each block enters and leaves is the shared layer, from the site's block moves (below). Inside the block, each section gets one moment that explains something; that is the motion map. Good supporting moves, with what each explains:
   - one statement lit by scroll or scaling as one piece (`motion/text-reveals.md` techniques 3 and 13): the argument arriving. Other headings ride with their block. Per-heading letter reveals are not a default: a page uses one or two text techniques at most, not one per section;
   - pinned scenes that step through a process: sequence;
   - counters reaching real figures: scale;
   - timelines drawing themselves: duration;
   - rows sliding in column by column: grouping;
   - clip wipes on lists: options being laid out;
   - magnetic primary buttons: "act here".
7. **Interaction responds within one frame.** Hover, press and drag give immediate feedback; easing happens afterwards.
8. **Easing vocabulary:**
   - out `cubic-bezier(.16,1,.3,1)` for arrivals (scenes, entrances);
   - out `cubic-bezier(.23,1,.32,1)` for UI responses (menus, popovers, buttons);
   - in-out `cubic-bezier(.65,0,.35,1)` for state swaps and things moving across the screen;
   - `cubic-bezier(.22,.7,.2,1)` as a calm general-purpose curve;
   - `cubic-bezier(.32,.72,0,1)` for sheets and drawers sliding from a screen edge;
   - linear only for constant motion (belts, marquees, progress) and for scroll-scrubbed values, where the scroll is the easing.
   - **Never `ease-in` on UI:** it delays the moment the visitor is watching. The built-in `ease-out` is too weak; use the curves above.
   - **Extend these tokens; never start a second set.**
9. **Durations:** micro 100–160ms (press, hover), UI 150–250ms (menus, tooltips), drawers and dialogs 200–500ms, scene 600–1200ms. UI motion stays under 300ms. Nothing that blocks reading should last longer than 400ms.
   - Scale UI duration with distance, within about 150–270ms.
   - Separate channels (x, y, scale) may have separate durations to bend a path, each starting from its live value (`motion/product-in-motion.md` technique 3).

   > **Approved exception (2026-12-12).** Moments seen once or twice a visit that confirm an outcome or open a whole-screen menu (a label roll, the bag reacting to an add, a value rolling into place, a full-screen phone menu with its stagger) may run 300–700ms, and a playful family may press to 0.93–0.94. Hovers and controls used many times stay under 300ms and press at 0.95–0.98. See `motion/micro-interactions.md`.
10. **Reduced motion** (`prefers-reduced-motion: reduce`): stop autoplay, keep interaction, and park scenes in their most explanatory state.
   - **Split it in two:** remove ambient motion (loops, drift, autoplay, tickers, inertia); keep what the visitor drives (scroll- and pointer-mapped state) but switch instantly between designed stills. Parallax sections become grids; decks become lists. Shorter durations alone don't count.
   - If the signature is ambient or pointer motion, add an on-page motion toggle as well.
11. **Anything that moves on its own for more than 5 seconds gets a visible pause control** (WCAG 2.2.2), even with motion allowed. The belt counts. Pausing is a state the loop reads, like `calm`.
   - Autoplay also stops on hover, focus inside it and drag, and never moves focus.
   - **Starting values (s23):** if a key is bound to the pause, it works only while focus is inside the stage; a page-wide key steals scrolling.
   - **Vestibular limits:** no full-viewport background moving on its own; no large slow sway near 0.2Hz; ground changes eased, never flashed.
12. **Touch gets its own version** of every hover or pointer interaction, and scrolling is never hijacked on touch. See `TOUCH.md`.
13. **Loops.** Hide the seam to suit the footage (`motion/ambient-and-loops.md` technique 2). **Forward-then-backward (ping-pong) is allowed only for footage with no direction** (mist, water, breathing light). **Never for directional motion** (walking, traffic, rain, a camera push): it reads as rewinding. Reverse from captured frames, never by seeking the video.
   - Loops sharing a screen use periods with no common factor (7, 11, 13s).
   - Idle motion visibly changes within 2–4s; at most three layers; near text, single-digit px or degrees.
   - An entrance hands over at the loop's speed, not at rest; live elements start 0.3–0.7s after its last beat.
   - Decorative loops on persistent elements play once or go; a pulse only marks a real live state; one marquee a page at most.
14. **Throws, springs and snaps.** Every input sets one target; one follower moves toward it, on a fixed timestep (`motion/3d-and-webgl.md` technique 9).
   - UI springs are critically damped. Bounce only after a throw, less for larger objects.
   - On release, hand over the velocity and project it to pick the snap target (zero if the last move was over ~90ms before release). Past an edge, give about a fifth to a quarter of the overscroll.
   - Thresholds: `TOUCH.md` §2; rails: `motion/carousels-and-sliders.md`.
15. **Numbers being read don't move for style.** Count only a real figure, scrubbed by scroll or once (1–1.5s ease-out); the final figure is in the markup, width reserved, readable at rest. Never count prices, years, phone numbers or rates; one per screen (`sections/14-stats-and-numbers.md`).
16. **Pin rarely.** Every section on an animated website gets a scroll-linked moment, but at most one or two sections a page need a pinned scene. A moment per section is not a pin per section.
   - **`cover` is a hold.** The block move holds the covered block in place while the next one slides over it, so each `cover` join counts with the pinned scenes: every `cover` join and pinned scene together, three a page at most, and at most one pinned scene when there are two covers. The other joins use moves that don't hold (`widen`, `rise`, `grow`, a ground change during the overlap).
17. **Check the feel, not just the frames.** Review slowed down, frame by frame, and again the next day. Interrupt it at 30% and 70%, toggle it five times, press Escape mid-way, leave the tab and return. Name what breaks: **replay** (runs again on resize or return), **crossfade dip** (background shows through two half-states), **orphan** (a leftover transform or layer), **end swap** (the final state snaps in), **shadow jump**.
18. **One peak, with quiet before it.** Give every section one word for what the visitor should feel there. Neighbours never share a word: if two do, one of them is filler. One moment is the peak. It gets the most scroll, the best asset and the most time, and the stretch just before it is quieter, so it lands. A page with three peaks has none. The ending resolves: it finishes what the opening began and then holds still, with the action beside it. Where it can, the visitor does the last thing themselves. Fees, rules and opening times stay short and plain; they are the rest between.

---

## The interaction layer

The scroll motion above is the page's argument. The interaction layer is how every control answers the visitor. It is small, fast and the same everywhere, and it is where a page feels made or generated. Where these rules came from is in `SOURCES.md`.

**Should it animate at all?** Decide by how often the visitor sees it.

| How often | Decision |
|---|---|
| Many times a visit (hover on links, nav, keyboard actions) | Barely: a colour or underline change, 150ms. Never animate something started from the keyboard |
| A few times (menu, dialog, form submit, tab change) | A standard transition |
| Once (page load, the signature, a success state) | Room for delight |

**Rules:**
- **Every control answers:** hover (fine pointer only), press, focus. Press is `scale(.97)` (0.95–0.98) on `:active`, 100–160ms. Hover never resizes anything or pushes a neighbour.
- **Gate hover motion** with `@media (hover: hover) and (pointer: fine)`: touch fires false hovers on tap. Keyboard focus shows the same state as hover, everywhere (`TOUCH.md`).
- **Nothing appears from `scale(0)`.** Start from `scale(.95)` with `opacity: 0`.
- **Popovers and menus grow from their trigger** (`transform-origin` at the trigger). Dialogs stay centred.
- **Transitions, not keyframes, for anything the visitor can trigger quickly:** transitions retarget mid-way, keyframes restart from zero. `@starting-style` animates an element's first appearance without script.
- **List the properties.** Never `transition: all`; name `transform`, `opacity`, `color`, `background-color`.
- **Exits are shorter and simpler than entrances,** all at once, leaving the way they came. Slow where the visitor is deciding (a hold-to-confirm), fast where the page responds.
- **A crossfade that shows two overlapping states** can be bridged with `filter: blur(2px)` during the change (keep blur under 20px; Safari pays for it).
- **Reduced motion means fewer and gentler, not none:** keep opacity and colour changes that explain a state; remove movement and scale.
- **Hover moves a child, never the hit area.** A card that lifts moves an inner layer; the clickable box stays put, so the pointer never falls off its edge. Lifts are for primary cards; secondary cards change colour only.
- **Hover intent:** wait about 80ms on enter before a reaction that shows something new, so passing over doesn't flicker; never delay the leave. Tooltips: the first waits, neighbours then open instantly.
- **Every new action cancels the one in flight.** Give each tween a token; a newer click retires the older one. Start from the live on-screen value, never from a stored start. Set the final state directly (or by timer), never only on `animationend` or `transitionend`, which can be skipped. What new input does during a longer transition (retarget, queue one, ignore) is decided per transition: `motion/transitions-between-states.md` technique 12.
- **Menus are asymmetric.** A full-screen phone menu is a drawer (principle 9): it opens toward the top of that range with the links stepping in 50–80ms apart, and closes in about two-thirds of the time, all at once, every delay zero. Toggle by visibility (never unmount) so it animates both ways; the closed menu is `inert`. Never play the entrance backwards as the exit.
- **What leaves, leaves the layout at once;** it doesn't hold its space while fading.
- **Direction follows cause.** Going forward moves content left (or up); going back reverses it. A tab change is between peers: the indicator may slide, the panels swap in place.
- **Accordions:** animate the answer's wrapper as a grid row from `0fr` to `1fr` in about 250ms on the UI curve; never animate to a fixed height, which breaks at 200% text zoom. The trigger is a real button with `aria-expanded`.
- **Fades end fully gone or stay above about 0.2 opacity;** a 5% ghost reads as a bug.
- **Commit every atom.** Buttons, inputs, the menu and the cursor speak the same family as the signature; a stock control inside a committed page is the lapse people notice.

### Choreography

When several things move together (the page-load sequence, a pinned scene stepping, a list arriving):

1. **One entrance per container.** If a panel slides in, its content is already there. Never animate the parent *and* stagger its children.
2. **No uniform stagger.** Equal delays move like a metronome. Vary delay and distance by importance; gaps that shrink as the group goes on read as natural.
3. **Order follows importance,** not DOM order; a heading and its first line can be one beat.
4. **Never block interaction.** Everything is clickable as soon as it is visible; a delayed item never holds back a button.
5. **Survive interruption.** Scroll back mid-scene, hover out halfway, click twice: each run stops what is in flight before starting. Scroll-linked scenes get this for free, which is another reason to prefer them.
6. **Sub-animations of one thing share one timing family,** so it reads as one object.
7. **Cast before you time.** Each element is lead, support, decoration or static. Two leads in one moment is a hierarchy problem, not a timing one: fix the design. Casting and verbs per element kind: `motion/page-load-and-intro.md` techniques 2–3.
8. **Cap the stagger.** Stop adding delay after five or six items (gaps of 30–80ms); later items arrive with the last stepped one, so nothing waits.
9. **Secondary motion syncs to its cause.** A tick appears as the stroke finishes, a badge pops as the item lands; accents land in the last fifth of the main move. A repeat of the same action skips the build-up.

---

## Motion range

How much of the page's scroll carries added motion (a scrub, a pin, a block move, a moving join) depends on the card's motion level. `check.mjs` measures it and compares it with `holds.json` (`moving_share_min`, the percent of the scroll):

| Motion level | Moving share, at least |
|---|---|
| cinematic | 20% |
| animated | 12% |
| subtle, still | none (leave the key out) |

Why: the owner's cinematic run measured 7% and read as mostly still. These are starting values; tune them after two runs.

The thread is counted twice on purpose. Its tip moving keeps a stretch from reading as `flow: dead scroll`: the line is drawing there, so the scroll is not dead. It does not count toward `moving_share_min`: a 2px line alone would put any page far over the hold, so the `card:` line compares the share without the thread. The flow note gives both (`N% of scroll with added motion (M% without the thread; …)`).

---

## The technique vocabulary

Names for the techniques you will meet, so a brief can say exactly what it wants. Each one needs a reason from the subject; none is a default.

**Worth reaching for when the subject gives a reason**

| Technique | Use when | Watch out for |
|---|---|---|
| Sticky / pinned scroll scene | A sequence must be read in order (steps, a process, a before → after) | Long pins on phones; shorten them (`TOUCH.md` §3). One or two pins a page (principle 16) |
| Scroll-scrubbed video or frame sequence | You own strong footage of the product or place | File weight; a still poster for reduced motion and slow networks |
| Clip-path / mask reveal | Something is uncovered or laid out (options, an image, a document) | Revealing every block the same way |
| Blur-to-sharp or letter-by-letter text | The sentence is the argument and should arrive as you read | Using it on every heading so it stops meaning anything |
| Horizontal scroll section | Content is truly a row: a timeline, a rail of products, a gallery | Trapping the vertical scroll; keyboard and touch access |
| Number counter / ticker | A real number is the point, and the count-up shows scale | Counting up invented or unsourced numbers; see principle 15 |
| Marquee / ticker row | A continuous stream is part of the subject (news, menu, live work) | A "trusted by" logo marquee without real logos; more than one a page |
| Typewriter text | The subject is writing, a terminal or a conversation | Slowing the visitor down before the point is made |
| Tabs / switcher | Parallel options the visitor compares (plans, audiences) | Hiding content that should be read in sequence |
| Accordion / FAQ | Real objections with real answers (`STRUCTURE.md`) | Filler questions; animating to a fixed height (see "The interaction layer") |
| Parallax | Depth is part of the idea (layers, landscape, a place) | Motion sickness; keep speed differences to about 5–15%, background slowest, never on body text, and off in reduced motion |
| Grain / noise texture | The subject's world is printed, analogue or photographic | Heavy texture over body text |
| ASCII / pixel / dither art | The subject is technical, retro or about data | Becoming the whole idea when it says nothing about the client |
| WebGL / shaders | The 3D or the material *is* the product | Weight and battery; a designed still for phones and reduced motion |
| Smoothed page scroll | An animated site on desktop with a fine pointer, so the page glides after each wheel push (recipe J) | Never on touch, under reduced motion or on a quiet site. Never a transformed content wrapper: it breaks `position: sticky` |
| Bento grid | Several small, real features of equal weight | Identical cards that all say the same thing |

**Common defaults: avoid unless the brief asks** (see `README.md`, "Common defaults")

Glass panels, video backgrounds, oversized type everywhere, aurora or radial glows, fade-up on every block, numbered indices (01 / 02) on content that isn't a sequence, all-caps mono labels, one italic serif accent word, pill buttons everywhere, a cursor follower or magnetic buttons on every control.

## Block moves

How every block of one page enters and leaves. Each site picks a small set from this list and uses only those, so the page has one handwriting; each section keeps its one explaining moment inside the block (`LESSONS.md` #8). Chosen per choice in `choices.json` as `block_moves` (moves, easing, direction) and carried into `design.json` by `choices.mjs pick`.

| Id | The move | Technique |
|---|---|---|
| `rise` | rises from below into place, as a whole block | `motion/text-reveals.md` technique 1, applied to a block |
| `widen` | enters as an inset, rounded card and widens to full width (and back as it leaves) | `motion/transitions-between-states.md` technique 6, `sections/13`, `sections/21` |
| `grow` | scales into place | `motion/transitions-between-states.md` technique 6 |
| `cover` | the next block slides over this one, which darkens and slips back; the sticky part sits in a wrapper that holds only these two blocks, so it lets go after | `motion/pinned-scenes-and-scroll-stories.md` technique 12 (the covered card darkens) |
| `drift` | a row moves sideways with scroll, read from position and never on a clock | `motion/carousels-and-sliders.md` technique 23 (a row placed by scroll; not technique 7's idle drift) |
| `rows` | rows or items rise one after another | `motion/text-reveals.md` technique 1 timing, applied to rows |
| `wash` | media rises washed out and comes up to full colour | `motion/scroll-scrubbed.md` technique 15 |
| `type-scale` | a statement heading grows as it nears the middle of the screen | `motion/text-reveals.md` technique 13 |
| `swap` | a panel stays put while its content changes | `motion/transitions-between-states.md` technique 11 |

Rules:

- **Three to five moves** per choice, one easing from principle 8 above, one direction (`up`, `down`, `left` or `right`).
- **Scroll-linked and reversible.** State is read from scroll position and runs back as the visitor scrolls back. A block move is never a one-shot animation fired on entry (principle 6 forbids that).
- **Seen, not only moving.** `rise`, `rows`, `wash`, `type-scale` and `drift` read as ordinary scrolling on their own: a trial whose set was `type-scale`, `wash`, `rise` and `rows` passed every check and looked like a page with no transitions (`LESSONS.md` #33). So a set includes at least one *seen move*, `widen`, `grow`, `cover` or `swap`, and the page uses it: at least two joins a page are *seen joins* (one on a page of three joins or fewer), each a `widen`, `grow`, `cover`, `swap` or ground change. The other joins may be quiet. `choices.mjs validate` fails a set with no seen move, and warns when two choices on a site share the same set; `check.mjs` reads each join's geometry and warns `flow: too few seen joins`.
- **`cover` is a hold** and counts against principle 16: `cover` joins and pinned scenes together, three a page at most, and at most one pinned scene when there are two covers. On phones it falls back to the still join.
- **House joins.** Every set has `rise` and `cover`, plus one to three moves from the card's own idea, so a set is still three to five moves. `rise` is the quiet join: the whole section moves up as one block, from 14% of a screen low (phones 10–12% of the small viewport). `cover` is the seen join: the next section slides over the last, which holds by its foot for one screen, dims toward 0.5 and steps back to 0.95 (over copy still being read, the light end of s16's darkening, 0.3). This is the owner's standing choice for how pages move, taken from a trial whose covers read as one place (Sony trial 7) and from the owner's own site (2026-12-18). The card's own moves still come from its idea, and they are what makes the three cards move differently. A page that carries a `quiet_reason` may leave the house joins out. `choices.mjs validate` fails a set that isn't quiet and lacks either, and leaves the house moves out when it compares two cards' sets.
- **A cover lets go.** The sticky part of a `cover` sits in a wrapper that holds only the covered block and the block that covers it, so it lets go when the wrapper ends; without one it stays pinned, dimmed, over every later section (first drawn-object trial), and `check.mjs` warns `flow: cover never lets go`.
- **A cover needs an edge.** When the two blocks are the same tone, the covering block gets a 1px edge with a radius, or an upward shadow on its leading edge that fades as the darkening takes over. Without one, the cover reads as the upper block's text dimming for no reason.
- **The thread is a design choice, not a default.** A line drawn down the page by scroll, from the signature to the one action, is right only when the subject has a real route a visitor follows: a request that travels, a repair from drop-off to return, a story told in order. Most pages have none. A dentist's visitor wants treatments, prices, hours and a booking, and a line down that page means nothing. Never add one because another page had it: a line on every site becomes a Tailor mark, not the client's. A card that chooses one writes `thread` in `choices.json`, `{ "carries": "<what the line follows>", "ends_at": "<the one action>" }`; a card without one leaves `thread` out and has no line. `pick` copies it into `design.json`. Its weight, colour and place come from the design; the craft is in s16, "The thread".
- **A quiet site** (`quiet_reason`) may name one to five moves, or `["still"]`.
- Run from the one loop (recipe A); content is visible by default.
- On desktop the page scroll itself glides under all of it (recipe J).

**Starting values (s16, `studies/s16-one-continuous-place.md`):** at every join below the first screen the block moves are the joins. Quiet joins share one move and one set of join tokens (inset, radius, travel, span, darkening), because two that differ a little read as a mistake and identical ones read as the page's gait. A quiet join completes by the time the lower block's top is 40–50% up the screen, so nobody reads a block that is still changing shape; under a third of a screen of travel one wheel notch steps it. `rise` starts 12–16% of a screen low (phones 10–12% of the small viewport), at least a quarter of the span: at 8% over a 0.45 span a trial's blocks ran 18% faster than the page for a moment and nobody saw it, and `check.mjs` warns under 10% (`flow: rise too small`). Even then a rise is a quiet join; `grow` starts from 0.92–0.96, under about 4% unseen and past 8% the copy starts too small. A ground change spans 0.4–0.6 of a screen centred on the lower block's top crossing mid-screen, where neither block owns the ground, with one writer, set each frame from scroll and never a timed transition, since a fast scroll past three joins would queue three and could settle on the wrong colour. Each join reads one progress from position and starts before the upper block's own moment has gone quiet, so the scroll is never left with nothing to do.

Why: one set of moves is one handwriting for the page, and the explaining moment lives inside the block instead of every block moving differently.

## Recipes

### A. The single loop

```js
const state = { scroll: 0, scrollT: 0, t: 0 };
addEventListener('scroll', () => { state.scrollT = scrollY; }, { passive: true });
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; state.t += dt;
  state.scroll += (state.scrollT - state.scroll) * (1 - Math.exp(-10 * dt));
  // update every animated thing from state here
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

### B. Section progress (for scroll-linked scenes)

```js
// 0 when the section's top reaches the bottom of the viewport; 1 when its bottom reaches the top
const progress = el => { const r = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight))); };
```

For pinned scenes, use a tall section (`height: 300vh`) with a `position: sticky; top: 0; height: 100vh` child, and map `-(r.top) / (r.height - innerHeight)`.

Read every section's rect in one pass at the start of the frame, then write all styles (principle 4). A scene keeps two values: the raw target decides which text is showing and what is clickable (instant), the smoothed value moves the picture (`motion/pinned-scenes-and-scroll-stories.md` technique 4).

### C. Transformation belt

Each item is two stacked layers, the raw version and the finished one, and a fixed vertical line does the work.

- **Moving:** every item sits at an absolute position and moves only with `translate3d`. One shared offset scrolls the whole row; each item's place is its slot times the item pitch plus the offset, wrapped into the row length so the row never ends.
- **Transforming:** for each item, measure how far the line has passed into it (`passed = clamp(lineX - itemX, 0, itemWidth)`). Hide that much of the raw layer from its left edge and show that much of the finished layer, both with `clip-path: inset(...)`. The item seems to change as it crosses the line.
- **Speed:** a steady base speed; while the pointer is over the row, ease towards about a third of it (multiply by `1 - 0.65 * hoverAmount`). Dragging adds to the offset directly and keeps the release velocity, which then decays, so the row coasts.
- **Readout:** a label fixed at the line names what is happening to the item crossing it right now.
- **Reduced motion:** base speed 0, one item stopped halfway across the line (the most explanatory frame), dragging still on.
- **Control and touch:** a pause button (principle 11). On touch, holding pauses and dragging scrubs; set `touch-action: pan-y` on the row so vertical page scrolling still works.
- **Starting values (s17):** use four or more different examples when the claim is "whatever you bring" (with about two in view, four keeps a repeat off screen), or one resting item that waits for the hand. Soften the join over 2–6% of the item's width and never under 8px: wide enough to hide a pixel of registration error, narrow enough to read as a line. A drifting item takes 5–8 s to cross the line, long enough to read each half, with speed set as the item's width over that time so it holds on every screen. Open with the first item a tenth to a quarter of the way across (reduced motion keeps the halfway still), so the finished state shows a readable strip at first paint. With the band focused, an arrow key moves a twentieth of one item's crossing, so a single press can hold a halfway state; Home and End jump to the two whole states.

### D. Scroll-revealed statement

Split the text into letters and give each one its own small window of the section's scroll progress. With `progress` from 0 to 1, a window width `w`, and the letter's place `k` out of `count`, the letter's own amount is `clamp((progress * (1 + w) - k / count) / w)`: early letters finish first, and the `1 + w` lets the last one finish exactly at 1. Drive opacity, blur and colour from that amount. A narrow window (about 0.16) reads like a sentence being typed, suited to a long statement; a wider one (about 0.35) makes a short headline arrive as a soft wave.

### E. Scroll-scrubbed video

Seeking a `<video>` on every scroll event stutters. Instead, decode the clip once into still frames (around 90 is enough for a hero; more costs memory) as `ImageBitmap`s from a hidden video, and paint the frame that matches the smoothed scroll progress onto a canvas, scaled to cover it. Until the frames are ready, seek the video itself, but only when the target time has moved by more than about 0.04 s (roughly one frame at 25 fps), so it isn't asked to seek constantly. Reading pixels from video on another domain needs CORS headers on that host; painting alone doesn't. Encoding the clip for seeking (dense keyframes), downloading it whole with real progress, and the iOS first-frame trick: `motion/scroll-scrubbed.md` techniques 2–3.

### F. Pointer magnetism (use rarely)

On pointermove within about 80px, set the button's target offset to `(dx, dy) * 0.25`. The loop lerps it, and it springs back on leave. Only for the one primary CTA.

### G. Reduced-motion switch

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let calm = reduce.matches; reduce.addEventListener('change', e => calm = e.matches);
```

Read `calm` inside the loop. Don't skip building the scene.

### H. The interaction layer in CSS

```css
:root { --ease-ui: cubic-bezier(.23,1,.32,1); }
.btn { transition: transform 160ms var(--ease-ui), background-color 150ms ease; }
.btn:active { transform: scale(.97); }
@media (hover: hover) and (pointer: fine) {
  .btn:hover { background-color: var(--accent-hover); }
  .card-link:hover .card-face { transform: translateY(-2px); }   /* the face lifts; the link's hit area stays */
}
/* closed menus are hidden from keyboard and screen readers too: visibility flips after the fade */
.menu { transform-origin: top right; transition: opacity 180ms var(--ease-ui), transform 180ms var(--ease-ui); }
.menu:not(.is-open) { opacity: 0; transform: scale(.96); visibility: hidden;
  transition: opacity 120ms var(--ease-ui), transform 120ms var(--ease-ui), visibility 0s 120ms; }
@media (prefers-reduced-motion: reduce) {
  .btn:active, .card-link:hover .card-face { transform: none; }
  .menu, .menu:not(.is-open) { transform: none; }   /* the fade stays: it explains open and closed */
}
```

### I. Non-uniform page-load stagger

```css
.enter { animation: enter .6s cubic-bezier(.16,1,.3,1) both; animation-delay: var(--d, 0ms); }
@keyframes enter { from { opacity: 0; transform: translateY(var(--y, 16px)); } }
/* lead first and furthest, then shrinking gaps; decoration fades only */
/* h1 --d:0 --y:24px | lede --d:140ms --y:14px | action --d:240ms --y:10px | mark --d:300ms --y:0 */
@keyframes fade { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .enter { animation-name: fade; animation-delay: 0ms; } }   /* travel and stagger go; the fade stays */
```

### J. Smoothed page scroll

**Move:** after a wheel push the page coasts and settles, instead of jumping a notch at a time. A notch's move is mostly done in about a third of a second and settles in about half a second.

**Why it works:** the scroll-linked moments are already smoothed, but the scroll under them still steps, so every block move steps with it. With the window gliding, the whole page moves as one weighted thing, and the block moves read as one continuous flow.

**When it is on:** all four at once, checked live (recipe G), not once at load:
- `(hover: hover) and (pointer: fine)` matches (desktop with a mouse or trackpad);
- `prefers-reduced-motion: reduce` does not (smoothing is inertia, principle 10);
- the design has no `quiet_reason`;
- the script runs. With no script the page has the browser's own scroll and nothing is lost.

Off on touch (`TOUCH.md`: never hijack touch scrolling), under reduced motion, on a quiet site, and with no script.

**How to build it:**
- **The window's own scroll stays the source of truth.** The wheel sets a target; the loop moves the real window scroll toward it with `scrollTo`. Never a transformed content wrapper or a fixed body with translated content: it breaks `position: sticky`, which pinned scenes, decks and the joins between sections are built on, and it breaks find-in-page and anchors.
- **k between 0.08 and 0.15 per 60 fps frame; about 0.11 is a good start.** Measured frame by frame on well-made animated sites, a heading covered about 11% of its remaining distance each frame. Under 0.08 the page trails the hand; over 0.15 the glide is too short to feel. In the frame-rate-independent form, 0.11 is a rate of about 7 a second.
- **Everything except the wheel goes straight to native scroll, and the smoothing follows.** Scrollbar drag, keyboard (arrows, Page Up and Down, Space, Home, End), anchor links, find-in-page, focus moving into view and the browser restoring a position all move the window without the loop. When a scroll event lands more than a pixel away from the last value the loop wrote, set both the current value and the target to `scrollY`, so the next glide starts from where the page really is.
- **Leave the wheel alone** when Ctrl is held (zoom), when the movement is mainly sideways, when the wheel is over something that can still scroll that way itself (a nested list, a text area, a map), while a dialog holds the page, and inside a scene that steps on the wheel (`motion/pinned-scenes-and-scroll-stories.md` technique 9).
- **Keep `scroll-behavior: auto` on the root.** With `smooth`, each write the loop makes starts its own animation and the two fight. Set `scroll-padding-top` to the fixed nav's height, so anchors and focus land below it.
- **Clamp the target every frame** to the page's current scroll height, which changes as images load and sections resize.
- **Stop writing when settled** (under half a pixel from the target), and after a frame gap over about 250 ms resync to `scrollY` instead of finishing the old glide (principle 3).
- **Don't smooth twice.** Scenes that read `scrollY` now glide for free. While the glide is on, set `state.scroll = state.scrollT` in recipe A's frame (the glide already smooths it); keep A's lerp for touch and when the glide is off. A scene that also eases its own progress lags twice behind the hand: lighten its smoothing, or read progress straight.

```js
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const glide = { on: false, moving: false, cur: 0, target: 0, wrote: 0 };
const follow = () => { glide.cur = glide.target = glide.wrote = scrollY; glide.moving = false; };
const setGlide = () => { glide.on = fine.matches && !reduce.matches && !QUIET; follow(); };
fine.addEventListener('change', setGlide); reduce.addEventListener('change', setGlide); setGlide();

addEventListener('wheel', e => {
  if (!glide.on || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || scrollsItself(e)) return;   // also: a dialog open, a wheel-stepped scene
  e.preventDefault();
  if (!glide.moving) follow();                          // start from where the page really is
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
  glide.target += e.deltaY * unit; glide.moving = true;
}, { passive: false });

// scrollbar, keys, anchors, find-in-page, focus: native scroll moved; follow it
addEventListener('scroll', () => { if (Math.abs(scrollY - glide.wrote) > 1) follow(); }, { passive: true });

// in frame() from recipe A, before reading any section's rect:
if (gapMs > 250) follow();                              // tab was hidden: resync, don't finish the old glide
if (glide.moving) {
  const max = document.documentElement.scrollHeight - innerHeight;
  glide.target = Math.max(0, Math.min(max, glide.target));
  glide.cur += (glide.target - glide.cur) * (1 - Math.exp(-7 * dt));   // about k 0.11 at 60 fps
  if (Math.abs(glide.target - glide.cur) < 0.5) { glide.cur = glide.target; glide.moving = false; }
  scrollTo(0, glide.cur); glide.wrote = glide.cur;
}
if (glide.on) state.scroll = state.scrollT = scrollY;    // the glide already smooths it; skip A's lerp
```

`QUIET` is true when `design.json` has a `quiet_reason`. `scrollsItself(e)` walks up from `e.target` and returns true at the first element with `overflow-y: auto` or `scroll` that can still move in the wheel's direction; extend it to return true while a dialog holds the page or the wheel is over a scene that steps on it. `gapMs` is `now - last`, read before recipe A updates `last`. A gliding page counts as pending input, so the loop keeps drawing until it settles.

**Phone:** off. The wheel listener does nothing when the pointer query fails, and the phone's own scrolling is untouched. `check.mjs`'s `flow` check treats a glide at phone size or under reduced motion as a problem, and no glide at desktop on a design that isn't quiet as a warning.

**Reduced motion:** off, switched live; when the preference turns on mid-glide, the page stops where it is.

**When not to use it:** a quiet site; a page the visitor works in rather than reads (a long form, a tool, a document they search and jump around in), where scroll must land exactly where the hand puts it.
