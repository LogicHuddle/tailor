# Type for animated websites

Typography carries the personality. On a motion page, type is also often *the thing that moves*: letter reveals, scrubbed headlines, typed words. So choose faces that hold up when animated.

## Choosing

0. **Start from the client's existing brand.** `engine/tools/brand.mjs` reports the fonts their site already loads. If they have a brand face, keep it, even if it appears in the "avoid" list below (LogicHuddle uses Geist, and Geist is what their build uses). Your design job is then the *setting*: scale, weight, measure and what moves. Choose a new face only when there is no brand type or a rebrand is asked for. Then follow steps 1–4.
0b. **The script decides the face.** For readers of Arabic, Hebrew, CJK, Devanagari or Thai, choose a family that really supports that script, use logical properties so right-to-left works, and allow 30–40% longer translations.
1. **Start from the subject's vernacular.** What type lives in the client's world? Ledgers and invoices → sturdy news grotesques and typewriter faces. Luxury fashion → high-contrast didones. Infrastructure → engineered grotesques. Kids → rounded faces.
2. **One family, or two clearly distinct ones.** Two similar sans faces look like a mistake. Pair by role: expressive display with a quiet text face, or one family by weight; a display or script face always needs a plain body partner. Keep to 3–4 sizes and 2–3 weights a page.
3. **Avoid the common habits:** Inter (the most common default), Helvetica, Instrument Serif and Geist, and the system defaults Roboto, Open Sans, Lato, Montserrat and Poppins. The system UI face is never a world's display voice. Use one only if it is the client's brand face or the brief asks.
3b. **Avoid the generated-page faces too.** These are the faces models reach for when they stop looking (`SOURCES.md`): Fraunces, Playfair Display, Cormorant, Lora, Crimson, Newsreader, Syne, Space Grotesk, Space Mono, IBM Plex, Inter as display, DM Sans, DM Serif, Outfit, Plus Jakarta Sans, Instrument Sans. Faces once recommended as the fresh alternative (Geist, Outfit, Satoshi, Cabinet Grotesk) have since become the same kind of default. Using one needs a reason no other face could meet, and "it suits the subject" is not that reason. The client's brand face is always exempt.
4. **Check that it animates.** Per-letter reveals need even spacing and good kerning at display sizes. Variable fonts (weight or width axes) allow motion through the axis itself, e.g. animating Archivo's width axis in an editorial layout.

Good, less-overused families on Google Fonts, by character:

| Character | Families |
|---|---|
| Newsy, sturdy grotesque | Schibsted Grotesk, Familjen Grotesk, Hanken Grotesk, Public Sans |
| Engineered, technical | Chivo, Red Hat Display, Rubik |
| Expressive display | Bricolage Grotesque, Unbounded, Archivo (width axis), Big Shoulders |
| Literary serif | Source Serif 4, Spectral, Literata |
| Typewriter / documents | Courier Prime, Cutive Mono, Special Elite (use only for artefacts) |
| Code | JetBrains Mono, Martian Mono (only for real code or data) |

Space Grotesk, Syne, Newsreader, Fraunces and IBM Plex Mono were in this table; they are now on the 3b list. This table will date the same way. The directions log (`sites/DIRECTIONS-LOG.md`) records each card's display face: read it, and don't pick a face recent sites keep using. Nothing checks faces for you: the repeat check in `DIRECTIONS.md` §5 is by skeleton and lead study.

## Setting

- **Scale:** pick a ratio and stick to it. 1.25 suits text-led pages, 1.333–1.5 suits display-led pages. Use fluid display sizes with `clamp(min, vw-based, max)`.
- **Display:** line-height 0.95–1.08, tracking −0.02 to −0.045em. The bigger the type, the tighter the setting.
- **Body:** 16–19px, line-height 1.5–1.6 (serif slightly more), measure 45–75 characters (`max-width: 62ch`); 35–60 on phones. Serif body can run slightly longer lines.
  - Leading rises with the measure; light text on dark gets +0.05–0.1 line-height. Paragraphs by space or indent, never both. Don't justify narrow columns.
- **Weights:** headings at text sizes 600–700, body 400, labels 500. At display sizes, size and tight tracking do the work, so 400–500 often reads better than bold. No light weights under 20px.
- **Labels:** sentence case at body weight. All-caps tracked labels are the generated-page tell; use them only where the subject uses them (a stamp, a form field, a ticket).
  - When caps are right, uppercase in CSS so screen readers don't spell the words; centred tracked text gets one tracking unit of left padding to sit centred. Text in a scaled composition is floored at `max(12px, n × unit)`.
- **Numbers:** `font-variant-numeric: tabular-nums` for anything that counts or animates. In a key figure, decimals and units go smaller and muted; use a true minus (−); live readouts get a fixed width so they never jitter.
- **One emphasis device per page.** Don't put one word of a headline in italic or a different colour by reflex.
  - **Emphasis by tone** counts as that device: dim the connecting words (or a context line) so the full-ink words alone form a shorter headline. Those words must make sense alone; the dimmed ones still pass 4.5:1 (3:1 at display size), over the phone crop too (`motion/text-reveals.md` technique 6).
  - Italic display lines need line-height of at least 1.1, or descenders clip.
- **Limits:** display no larger than about 6rem; tracking no tighter than −0.04em (−0.02 to −0.03em usually reads better); more space above a heading than below it.
- **Headings** get `text-wrap: balance`, body `text-wrap: pretty`, so no line ends on one word.
- **Breaks:** hand breaks only between phrases, checked at every width; no-break spaces inside a phrase, a non-breaking hyphen (U+2011) in big compound words.
- **Long tokens** (emails, URLs) get `overflow-wrap: anywhere`, never `break-all` on prose. Wrap rather than truncate; never truncate a number.
- **Typesetting details:** `…` not `...`, curly quotes “ ” and ’ not straight ones, a non-breaking space between a number and its unit (`10&nbsp;km`), `translate="no"` on the brand name.
- **Monospace only for real code, data or measurement,** never as a "technical" costume.
- **Theme the browser's own surfaces** from the palette: `::selection`, `caret-color`, `accent-color` on form controls, `text-underline-offset` on links.

## Loading fonts

- Load only the weights used (every `font-weight` in the CSS must be in the request). Preconnect to the font host; preload only the first screen's faces.
- `font-display: swap` with a **metric-matched fallback** (`size-adjust`, `ascent-override`, `descent-override`), so the swap doesn't shift layout or re-wrap split text.
- A display face in a fixed composition may use `block`, subset to the characters shown.
- Labels that sit low in buttons: `text-box: trim-both cap alphabetic` where supported.

## Right to left

For Arabic, Hebrew, Persian or Urdu readers (step 0b chooses the face):

- **Set it on the document:** `<html lang="ar" dir="rtl">`. Grid, flex and text alignment then turn round by themselves.
- **Write spacing by the reading direction:** `margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`. A `left` or `right` in the CSS is a thing to fix by hand later.
- **Turn what points along the reading:** arrows, "next", progress bars, breadcrumbs. **Don't turn** clocks, play buttons, logos, photographs or charts of time unless the client's own material does.
- **Sideways motion follows.** A rail starts at the right and "next" comes from the left; take the sign from one constant that reads `dir`, not from each scene.
- **Mixed text:** wrap a name, a phone number or a product code in `<bdi>`, so its punctuation stays put.
- **No letter-spacing on Arabic,** which joins its letters, and no text split into single letters: split by word.
- **Have a reader of the language check it.** A mirrored page can look right and read wrong.

## Type in motion

- When splitting text for animation, wrap each **word** in an element that can't wrap internally (`display: inline-block; white-space: nowrap`) and put the letters inside it, or lines will break in the middle of words. Turn intended line breaks into real `<br>` elements, and give the parent an `aria-label` with the whole text so screen readers don't spell it out.
- **Letters that come into focus:** each letter starts faint and blurred (about 8px) and ends sharp and solid; on the way it passes briefly through the accent colour before settling in the text colour. Drive it with scroll progress (`MOTION.md` recipe D), not a timer, when the sentence is the argument.
- **Blur budget:** 2–5px is usually enough; on phones blur per word or line, or drop it.
- **Split letters only for short text** (under ~150 characters a page); longer statements split by word or line. Masks need padding beyond the text box (`motion/text-reveals.md` technique 1). Scroll-lit words start at about 15% opacity, not 0.
- **Reserve the final size** of text that decodes, types or rotates, so nothing reflows. Scramble only monospace faces; screen readers get the final text at once.
- Animate `transform`, `opacity` and `filter` only. Never animate `font-size` or `letter-spacing` per frame. To scale text, animate a wrapper; never animate the transform of an element that already carries an optical `scaleX`.
- **Fitting a word to a width:** measure its ink box after fonts load, scale or track it to fit, refit on resize; compress, never stretch. Align mixed display lines by cap height (font-size = cap height ÷ the face's cap ratio).
- **Starting values (s14, `studies/s14-type-in-the-picture.md`):** on a covering stage, fit the word to the stage's visible span (its visible left and right edges in stage units, less a fixed screen pad divided by the scale), because a word fitted to the whole stage loses its ends on a narrow window. Reach the span by size first, up to the cap-height ceiling, then by tracking up to about +0.03em (a study value above the display tracking range, for a fitted word only; past that a heavy word reads as spaced letters); if the span is still wider, the word stays narrower and centres on the subject's axis. A per-letter correction that widens is stretching too. The fit lives on one wrapper and any entrance on an inner one, so the entrance can never overwrite the fit.
- Load fonts before measuring: `await document.fonts.ready` before any layout maths.
