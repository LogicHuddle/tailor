# Speed: the first picture, the first tap, and a page that holds still

`MOTION.md` and `TOUCH.md` §7 keep a page smooth once it is running. This file covers the time before that, and what the visitor feels when they press something.

**Open it when** building the shell and the hero, when a page carries more than a few pictures, and when a page feels slow.

## 1. Three things a visitor feels

| What they feel | Its name | Aim, on a mid-range phone |
|---|---|---|
| "Is it there yet?" The main picture or headline is on screen | LCP (largest contentful paint) | 2.5 s or less |
| "Did it hear me?" A press shows a result | INP (interaction to next paint) | 200 ms or less |
| "It moved!" Things shift while being read | CLS (cumulative layout shift) | 0.1 or less |

These are the public thresholds, met when three visits in four are at or under them. A test on your own machine only hints at that. Say in the report which numbers were measured, and where.

## 2. The first picture arrives early

The largest thing on the first screen is usually the hero picture or the headline. Find out which, on a phone and on a desktop: they often differ. Then remove whatever it waits for.

- **It is in the HTML.** An `<img>` with its `src` in the markup is found at once. One set by a script or a stylesheet is found only after that file has arrived. If the hero has to be a CSS background, preload it.
- **It is never `loading="lazy"`.** The hero picture gets `fetchpriority="high"`; one picture a page, two at most. When everything is urgent, nothing is.
- **It isn't hidden by its own entrance.** A headline or picture that starts fully transparent isn't there yet, for the visitor or for the measurement. Let the largest element be visible in the first frame and move only its position or crop; save the fades for what supports it (`motion/page-load-and-intro.md`).
- **Nothing holds up the first paint.** The first screen's CSS is in the page, scripts are `defer` or at the end, and there is no import chain of stylesheets. Fonts follow `TYPE.md`, "Loading fonts".
- **The heavy hero has a light first frame.** Film, 3D and drawn scenes start on a still that is a real `<img>` (`motion/3d-and-webgl.md` technique 1).

## 3. The right size of picture

A phone given the desktop file pays for pixels it can't show.

```html
<img src="assets/kiln-960.jpg"
     srcset="assets/kiln-480.jpg 480w, assets/kiln-960.jpg 960w, assets/kiln-1600.jpg 1600w"
     sizes="(max-width: 760px) 100vw, 50vw"
     width="1600" height="1067" alt="The kiln door open, first firing">
```

- **`sizes` is a promise about layout:** how wide the picture will be drawn, not how wide the screen is. Write it from the real layout, breakpoint by breakpoint. A wrong `sizes` quietly picks the wrong file.
- **Three or four widths are enough,** from the smallest drawn width to about twice the largest. Phones have dense screens: a 390px column wants about 800px of picture.
- **`<picture>` is for a different crop,** when the subject would be lost: a wide shop front becomes a tall doorway. Give each `<source>` its own `width` and `height`.
- **Never upscale to fill the list.** If the client's largest file is 1200px wide, the list stops there.
- **WebP or AVIF for photographs** when the tools at hand can write them, checked beside the original at full size. Line art and logos stay SVG.
- **Pictures below the first screen** are `loading="lazy"`, except those a scrubbed or pinned scene needs: fetch those before the scene starts, or it opens on a gap.

## 4. Nothing jumps

- **Every picture, video and embed has its `width` and `height`** (`check.mjs` warns), with `height: auto` in the CSS. The browser then keeps the space before the file comes.
- **Whatever arrives late has a place waiting:** a map, a video player, a price from a feed, an error line. Use `aspect-ratio` or `min-height` at the size it usually takes. If nothing comes, keep the space and say so; closing it is a jump too.
- **A notice slides over the page or has its own row from the start.** It never pushes in at the top while someone is reading.
- **Move with `transform`,** never `top`, `height` or `margin` (`MOTION.md` principle 4).
- **Loading the rest of a list** happens below what is being read, or on a press.

## 5. A press answers at once

- **Show first, work after.** In the click handler do only what changes the picture: the pressed state, the open panel, "Sending…". Put saving, counting and measuring in the next task, so the frame can paint.

  ```js
  btn.addEventListener('click', () => {
    panel.hidden = false;
    requestAnimationFrame(() => setTimeout(prepareTheRest));
  });
  ```
- **Never read layout after writing it in the same task.** Setting a style and then asking for `offsetHeight` makes the browser lay the page out on the spot. The loop already splits `read` from `write`; handlers need the same discipline.
- **Cut long work into pieces.** Anything over about 50 ms (decoding a set of frames, building a big list) runs in slices with a pause between, or in a worker.
- **The loop is part of the cost.** If a frame takes 14 ms, every press waits behind it. A scene that is off screen does nothing.
- **Large pages:** `content-visibility: auto` lets the browser skip drawing far-off blocks, but it estimates their height until they come near. That breaks pinned scenes and anything the loop has measured. Use it only on plain, long pages (an archive, a set of terms), with `contain-intrinsic-size`.

## 6. Other people's scripts

A chat bubble, a map, a booking widget or a tag manager can outweigh the whole page.

- Ask whether a link does the job. A picture of the map that opens the real one often does.
- Load it when it is wanted: a still with a button, swapped for the real thing on press.
- Give it a fixed box, and check the page with it blocked.

## 7. Check it

1. Which element is the largest on the first screen, at 390 and at 1440? Is it in the HTML, eager, and visible in the first frame?
2. Load once with the network throttled to slow 4G and the cache off. What is on screen at one second, and at three?
3. Press the menu and the main button while the page is still loading.
4. Scroll to the end slowly. Does anything jump?
5. Is any picture more than about twice as wide as it is drawn?
