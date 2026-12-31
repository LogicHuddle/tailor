# Phones and touch: a different input, not a narrow screen

"Responsive to 360px" checks that things *fit*. It doesn't check that they *work*. Most of the signature ideas in this playbook depend on hover or a mouse: hover slows the belt, buttons pull toward the cursor, a spotlight follows the pointer. On a phone none of that exists. **Every interaction in the motion map needs a designed touch version**, written in the brief's "Touch version" column (`STRUCTURE.md` §2).

Many animated websites ignore touch; the good patterns are below.

---

## 1. Detect the input, not the width

Decide by what the device can do, not by screen size. A tablet with a keyboard has a fine pointer; a big phone in landscape is wide but has no hover.

```css
@media (hover: hover) and (pointer: fine) { /* mouse: hover effects, magnetism, custom cursor */ }
@media (hover: none), (pointer: coarse)   { /* touch: tap versions, native scroll */ }
```

```js
const fine = matchMedia('(hover: hover) and (pointer: fine)');
let mouse = fine.matches; fine.addEventListener('change', e => mouse = e.matches);
```

Read `mouse` in the single loop the same way as `calm` (`MOTION.md` recipe G).

## 2. Translate every hover

| On a mouse | On touch | Seen working in |
|---|---|---|
| Hover reveals something (a turn, a preview, details) | **Split it into two taps:** the first shows what hover would have shown, the next one carries out the action. Tell people on screen (e.g. "Tap to preview, tap again to open") | Product galleries |
| Hover shows information | Show it by default, or on tap. Never hide content behind hover alone | Cards that switch hover effects off on touch |
| Hover slows an autoplaying scene (the belt) | Press-and-hold pauses; dragging scrubs; a visible pause control | The transformation belt (`MOTION.md` recipe C) |
| Drag to scrub or turn | Pointer events (they cover touch), with `touch-action: pan-y` so vertical page scrolling still works | Product rails, carousels, portfolios |
| Pointer magnetism on the primary button | Off. A clear pressed state instead | `MOTION.md` recipe F |
| Custom cursor | Hidden on `pointer: coarse` | The drag pages above |
| Cursor-follow spotlight or tilt | Drive it from scroll progress instead, or park it in its best frame | — |

**Starting values (s06, `studies/s06-buying-moment.md`):** in a shop whose current item follows hover, the first tap makes an item current and the buy bar rolls to it; the bar's action, or a second tap, commits.

**Starting values (s09, `studies/s09-turn-in-hand.md`):** on a turning stage, let the finger travel a few pixels before deciding: sideways larger and the stage turns, otherwise the page scrolls. Keep the stage shorter than the screen, so a strip of page stays reachable, and set turn sensitivity from stage width so a drag across the phone gives the same turn as on desktop.

**Starting values (s10, `studies/s10-walk-past-things.md`):** a display that shares a flowing page becomes a strip about three-fifths of the visible height. Item scale drops to about two-thirds of desktop, but pitch never goes under 44px, since the slot is the tap target. Tapping is two-stage: one tap turns an item to the visitor, and a further tap on that item opens it.

**Starting values (s12, `studies/s12-shop-the-picture.md`):** on a pinned photo, a tap on a pin lights it, shows its label and snaps the list to its card; a tap on a card lights its pin, and the card resting in the snap position lights its pin with no tap, so swiping the list walks the pins in order. A tap on a region of the picture opens the sheet at once, headed by the part's name, since no label came first, and the written hint says "tap".

**Starting values (s15, `studies/s15-claim-beside-basis.md`):** a reading that only appears on hover does not exist on a phone: every reading on a pinned picture is also written in its numbered list.

**Starting values (s18, `studies/s18-show-the-work.md`):** a card whose act performs its claim plays it once, when the card has come to rest with its centre in the middle fifth of the screen, then returns to rest; the rest state already carries the claim, so a visitor who scrolls straight through loses nothing. A tap on a card that links follows the link: the act never costs a tap.

**Starting values (s20, `studies/s20-place-as-the-menu.md`):** on a place that is the menu, the first tap on a chip or dot makes it active and shows the preview and the invitation; a tap on the invitation, drawn here as a labelled button, or a second tap on the same chip, opens. With three or fewer choices and a quick opening (trade places), one tap may open directly. The chips sit in a row along the bottom inside the safe area, each 44px high, scrolling sideways and bringing the active chip into view by itself.

**Starting values (s23, `studies/s23-chapter-rail-one-stage.md`):** a chapter rail over a scene sits in the one band of the picture that stays calm at every crop; over a panel, directly above it; either way rail and stage stay in one screen. Every name and the pause control are 44px targets. With no hover to hold the clock, touching the stage holds it and it resumes several seconds after the finger lifts; the first tap on the rail stops it. A ruler's swell follows the finger only while dragging. A sideways drag on the stage takes `touch-action: pan-y` and commits by the drag rule below.

**Drag versus tap.** Commit to a drag after 6–10px, and only if horizontal travel beats vertical by about 1.2×; otherwise the page scrolls. A drag never opens an item: swallow its closing click. Ignore a second finger; clean up on `pointercancel` and `lostpointercapture` too, so the stage still snaps to rest when the browser takes the scroll. No text selection while dragging. Every drag has a button or arrow-key alternative (WCAG 2.5.7). Build: `motion/carousels-and-sliders.md` technique 2.

**A draggable object in a scrolling page** cancels touch defaults only when the finger lands on it, and blocks `touchmove` only while dragging.

**Hints follow the live input** ("drag" on touch, "move your cursor" with a mouse), switching on the media query's change event. Pointer-driven scenes get a virtual pointer on touch so they are never dead (`motion/3d-and-webgl.md` technique 10).

**`touch-action: none` takes over all touch input,** including scrolling. Use it only on a control that is clearly separate from the page (a scrub rail), or on a full-screen piece that is the whole page (an interactive scene that fills the screen). Never put it on a large element in the middle of a scrolling page.

## 3. Scrolling

- **Never hijack scrolling on touch.** Smoothed page scroll (`MOTION.md` recipe J) is for desktop with a fine pointer, motion allowed and not a quiet site, only. On touch, use the phone's own scrolling. The best portfolio and card-stack designs state this rule outright.
- **Shorter pinned scenes on phones.** A thumb flick covers a lot of distance. A 300vh pinned scene on desktop is often 180–220vh on a phone, or the scene steps through on tap.
- **Wheel stepping is desktop only.** On phones the page scrolls and swipes step. Pinned decks and stacks become plain vertical lists below tablet width.
- **Overscroll:** menu sheets, drawers and inner scrollers get `overscroll-behavior: contain`. To stop the desktop rubber-band jolting a pinned scene, set `overscroll-behavior: none` on the root inside `(pointer: fine)` only.
- **Scroll lock** compensates the scrollbar (`scrollbar-gutter: stable`); the phone menu closes when the window widens to desktop.
- **Starting values (s03, `studies/s03-scroll-camera-move.md`):** a scrubbed camera move scrubs on a phone only if the shot survives a portrait crop (a climb or a centred push-in does; a sideways glide or an orbit doesn't); otherwise a portrait version of the shot or a still per beat. Cut its budget by 35–45%, and cut travel more than holds, since reading time doesn't shrink.
- **Starting values (s07, `studies/s07-product-scroll-story.md`):** in a product story on a phone, the product stays on the centre line at about a third of viewport height, text above or below it rather than beside. Cut the story's budget from the travel, not the rests.
- **Starting values (s16, `studies/s16-one-continuous-place.md`):** at the first screen's join, nothing is held and there is no hold-back: the first screen scrolls away normally, since a fixed one feels like a stuck page under a thumb and a small hold-back reads as jitter. A travelling cover may still run over the moving picture. A cover made of the subject's material follows the finger with a quarter of the desktop lag or none: the page is already moving at the hand's speed, and a trailing edge parts from its own content.
- **Starting values (s16, `studies/s16-one-continuous-place.md`):** later joins keep the still join and add the lighter moves. `rise` starts 10–12% of the small viewport low (0.6–0.8 of its desktop travel, from the long end of 12–16%), and where that would fall under 0.15 of the phone span the join is its still join. A quiet join completes by the time the lower block's top is 30–40% up the screen, because a narrow column puts the first heading at the block's top and a flick passes it quickly. `wash` is by opacity. `grow` is kept from the deep end only (0.92–0.94), since the light end moves each edge a few pixels and reads as a wobble. The ground change stays. There is no inner picture travel and no `cover`.
- **Scroll-linked motion still works on touch,** which is why it's preferred to hover-driven motion as supporting motion (`MOTION.md` principle 5).

## 4. Viewport units and safe areas

- Use `100svh` for hero height (stable as the browser toolbar shows and hides) and `100dvh` for full-screen overlays and menus. `100vh` on iOS is taller than the visible screen.
- **Budget phone stages at about 640px of `svh`,** not the device height. With the browser bars showing, `svh` is far shorter than the screen: a 390×844 phone gives about 640–700px. A pinned scene planned for 844px never pins there.
- **Latch the height:** re-measure a stage only when the width changes or the height moves more than ~120–160px (the address bar is not a resize). One-screen pages pin `html`, body and stage to `100dvh` with `overscroll-behavior: none`.
- A transformed ancestor traps `position: fixed`: append sheets and dialogs to `body`, or use `<dialog>` with `showModal()` or the `popover` attribute, which sit above the page whatever their parent does (`CONTROLS.md`).
- **Starting values (s05, `studies/s05-phone-stage.md`):** a portrait frame takes the visible-height budget as its reference height, not the device height, since the first view is the short one. Bottom reserve = the bar's height + its offset + the safe-area inset. On a phone on its side, add the left and right insets to pinned chrome and side margins. Clamp a measured height to at least 1px: a backgrounded page can measure zero, and every ratio built on it then fails.
- **Starting values (s16, `studies/s16-one-continuous-place.md`):** a pull-up moves to the short end of its range, in small-viewport units so the browser bar doesn't move it, because copy in a narrow column reaches further up the picture; a sheet lip keeps its pixels. Place a band's opening, a continuous line or a landing spot from the lower section's focal point and live layout, so stacked panels stay registered without a second set of numbers.
- Never disable zoom. With typed input, add `interactive-widget=resizes-content` and follow the visual viewport.
- Fixed bars and floating buttons need `padding-bottom: env(safe-area-inset-bottom)` (and `viewport-fit=cover` in the viewport meta tag) to clear the home indicator.

## 5. Sizes

- **Tap targets:** at least **44×44px** for primary controls; never under 24×24px for any control (WCAG 2.5.8). Keep 8px between neighbouring targets. Make links in lists tall through padding, as good agency sites do.
- **Grow the hit area, not the drawing:** an invisible pseudo-element, or padding with an equal negative margin, brings a small control to 44px without moving the layout. A cut-out product's hit area is its body, not its transparent box (`motion/micro-interactions.md` technique 21).
- **Controls:** `touch-action: manipulation` (no tap delay); `-webkit-tap-highlight-color: transparent`, replaced by the designed pressed state; `user-select: none` on controls only, never on text.
- **Text:** nothing under 12px. **Inputs at 16px or more**, or iOS zooms in when they are focused. Text in a scaled composition gets a floor: `max(12px, n × unit)`.
- **Starting values (s05, `studies/s05-phone-stage.md`):** draw each tier at its floors, since when a floor takes over that text stops shrinking while its neighbours go on, and a layout drawn only at design size collides. On a flowing phone layout, set the chrome unit to one real pixel so chrome stops depending on the frame.
- **Starting values (s06, `studies/s06-buying-moment.md`):** a phone buy bar runs edge to edge along the bottom, above the safe-area inset. A full-width action is the page's main touch target, so make it 48–52px, taller than the 44px minimum. A goal bar gives up its row on a one-screen stage: run the track at 4px along the buy bar's top edge, where it costs no height, and put the amount left in the button's confirmation.
- **Forms:** the right `type`, `inputmode`, `autocomplete`, `autocapitalize` and `enterkeyhint` on every field. Never autofocus on a marketing page; at most on a fine pointer, or the keyboard covers the page on load.

## 6. Compositions on a phone

- An art-directed composition gets a **phone composition**: reordered, recropped and rescaled. Not the desktop one shrunk, and not a stack of everything.
- **Choose the composition by aspect and height, not width alone.** Portrait when height exceeds about 1.15× width (catches portrait tablets and split windows). Short landscape (under ~500–550px tall) is its own tier: copy one side, object the other, headline sized by height. A phone breakpoint by width alone misses it, so breakpoints use height as well (for example `(max-height: 500px)`). Break where something measurable fails (a label below its minimum, a button pair no longer fitting), not at device widths.
- **Wide scenes on portrait screens:** drop `cover`; place the media full-width after the copy at its own ratio.
- **Copy length is a layout decision:** keep a short version of any line that must fit beside a button.
- **Starting values (s01, `studies/s01-variant-stage-retint.md`):** on a product stage, the product takes 80–90% of the phone's width; a stage with more than three controls becomes a scrolling column rather than a fixed screen. In the travel family (neighbours visible beside the centre product), the arrows pair up under the product as 44px targets with 8px between them, the spacing of §5.
- **Starting values (s02, `studies/s02-media-hero-arrival.md`):** a media opening drops one family on a phone (an opening shot becomes a camera settle, a settle on a weak crop becomes a still scene), since phones decode slower and see more repeat visits. A settle starts at half the desktop's excess over 1 (1.10 becomes 1.05). Drop the clip when its moving band is cropped out in portrait.
- **Starting values (s04, `studies/s04-detail-opens-from-item.md`):** a short detail (three or four lines and an action) fits a bottom sheet inside the safe area, action in thumb reach; anything longer goes in a section under the stage, and opening scrolls to it. The system Back closes the detail.
- **Starting values (s05, `studies/s05-phone-stage.md`):** there is no stock width trigger. Find where the smallest label meets its floor (design width × floor ÷ label size), narrow until the first pair touches, and switch a little above that width. The shape trigger has no width limit, so an upright tablet never gets the landscape frame fitted by width.
- **Starting values (s08, `studies/s08-range-ring-arc.md`):** a ring or arc on a phone shows one neighbour a side, the first slot a third to two-fifths of the width from centre so the screen edge cuts it, with the front item about 70% of the width. Cap the stage at 80–90% of the small viewport height so the panel below starts on the first screen.
- **Starting values (s11, `studies/s11-pointer-turns-footage.md`):** footage that sat behind a form moves out from under it, as a 1:1 block after the content (about 3:2 on a tablet). Footage that is the subject takes the lower 55–65% of the screen, and the copy centres in the space above. A phone clip is half the dimensions and under 1 MB; send the still with data saving on.
- **Starting values (s12, `studies/s12-shop-the-picture.md`):** options and notes for a pinned photo open as one bottom sheet, rising in 0.4–0.5 s (the taller, the longer, within the library's 200–500 ms for drawers) and taking at most three-quarters to five-sixths of the height, so a strip of page above says it is a layer and gives a place to tap away; under 40% when stepping through a plate's notes, so the hot pin stays visible. Its head repeats the crop, name and price, since it covers the row it came from.
- **Starting values (s13, `studies/s13-seat-the-picture.md`):** a seated picture on a portrait screen floods its matched colour over the whole stage, browser bar included, and moves its feather from the sides (now cropped) to the top and bottom (now exposed), re-set as shares of the picture. A cover-fit crop moves its focal point so the subject and its contact point stay in view.
- **Starting values (s15, `studies/s15-claim-beside-basis.md`):** the two things being compared never go to separate screens. When a receipt's rows collapse, the total row stays in two columns, with rows 4–4.5× the text size, text at 15–16px, and the last row, the total and the method line on one screen together.
- **Starting values (s19, `studies/s19-wander-a-large-body.md`):** a large body on a phone is body first or list first. Body first, when the amount is the pitch: let it bleed, a path's radius 55–65% of the width so the outer turn leaves each side (clipped by design, with the list as the complete version), with pieces never under 44px and about 60px where they must be recognised. List first, for a priced set, visitors who come for one known item, or a screen that can't show a dozen pieces at 44px on the near side: the grid leads and the body is a strip above it.
- **Starting values (s21, `studies/s21-specimen-label.md`):** a specimen label beside a fixed stage the visitor handles becomes a bottom sheet that scrolls inside itself, with safe-area padding, its resting height the label-block term of the vertical budget in `studies/s05-phone-stage.md`. On a scrolling page the label is simply the next block; don't use a sheet there.
- **Starting values (s22, `studies/s22-compose-it-yourself.md`):** a builder pins its result in the upper 40–50% of the screen while options are browsed, since a builder whose supply scrolls the result away is a form again. Under it, one sideways strip of options per step, with steps as tabs above. A tap adds the piece to its next free place or swaps it. The record folds into the bottom bar (piece count, total and the one action, above the safe area), and tapping the count opens the full record as a bottom sheet.
- **Starting values (s24, `studies/s24-working-surface-hero.md`, for a real working tool only):** with a real working tool as the hero, the control band becomes two rows: options on the first; on the second, the primary at the end under the thumb, never centred between options, where it loses its rank. The hero takes a minimum height in small-viewport units, never a fixed height, so when the keyboard opens the field scrolls to sit above it with its label in view. In the short tier the hero takes its natural height so the surface is not cut, and the answer strip moves below the first view. Keep the surface and its primary in the first view at 360×640.
- **Starting values (s25, `studies/s25-picture-from-marks.md`):** a picture drawn from marks becomes a band of its own below the action, wider than the screen, and the quiet zone moves up with the copy. At a 5px floor a 390px screen has under 80 columns against about 200 on a desktop, so crop to the part that carries the meaning or take the coarser row pitch, and check it with the real photograph first. Nothing answers touch: the idle and the event carry the phone version, and the canvas never takes a gesture. If the phone cannot hold about 30 frames a second under throttle, or the visitor asks for reduced data, it gets the still and its own crop.
- **Check these sizes,** including landscape, which most builds forget. At least:
  - 360, 390 and 430 wide, plus 375×812 and 320×568 (phone portrait);
  - 812×375 and 568×320 (phone landscape);
  - 768×1024 and 820×1180 (tablet);
  - one short laptop window (about 1280×720) and one ultra-wide, where full-bleed scenes break.
  
  At each: no sideways scroll, nothing cut off, every control visible.
- Describe the phone version in the brief as concretely as the desktop one, e.g. "On a phone, dragging rotates the scene and tapping opens an item. All controls and all text remain on screen; the smallest text is 12px and the smallest target 24px."

## 7. Phones are slower

Loading, picture sizes and how fast a press answers: `SPEED.md`.

- Cap canvas resolution at `devicePixelRatio` 2
- Fewer particles or frames on `pointer: coarse` or small screens.
- Pause animation when it is off screen (IntersectionObserver) and when the tab is hidden (`visibilitychange`).
- Video: a poster image, `playsinline muted`, and a smaller file for phones. On iOS a video shows no picture until it has been played once: play and pause it on the first touch.
- Respect the browser's data-saving signal: a smaller clip, half the frames, or stills only for scrubbed scenes.
- iOS Low Power Mode caps animation frames at 30 a second and can block autoplay: the loop must use `dt`, and every video needs its still.
- Phone entrances: shorter travel and duration, no blur (`MOTION.md` principle 6).
- **Starting values (s13, `studies/s13-seat-the-picture.md`):** match, blend and fade cost almost nothing; a runtime key does not. Key at the phone's display size, only the first picture before reveal and the rest as needed, and fall back to match for a large set. Keep blended footage to the picture itself and ship the still if frames drop.

## 8. Skip these unless they are the concept

- **Gyroscope / tilt** (`deviceorientation`): needs a permission prompt on iOS, so it's a poor default.
- **Vibration:** not supported on iOS.

## 9. How to test it

- Headless screenshots can't test touch.
- Headless tests make `svh` equal to the window, so a 390×844 window shows more than a real phone does. Test at a short window too, for example 390×640.
- Use Chrome DevTools device mode with touch emulation, in a real browser.
- Better still, use a real phone on the same network (`python3 -m http.server 8000 --bind 0.0.0.0 --directory "$S"`, with no `cd`, then open the Mac's IP; the phone can't reach 127.0.0.1).
- Try each interaction from the motion map with a thumb, in portrait and landscape.
- In the report, say which evidence came from emulation and which from a real device.
