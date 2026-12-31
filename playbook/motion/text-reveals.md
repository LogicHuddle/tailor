# Text reveals

How headlines and short copy arrive: masked lines, words and letters, clip wipes, scroll-lit sentences, decoding, typing, and text that reacts to the scene behind it. A text reveal is worth doing when **the sentence is the argument**, so its arrival is part of what it says. It never decides whether the text can be read.

- **None:** no reveal. Emphasis comes from the setting: value contrast, weight, size (technique 6 works with no motion at all).
- **Subtle:** one reveal on the hero headline at load, then still text everywhere else.
- **Animated:** the load reveal, plus one statement lit or scaled by scroll as that section's moment. Other section headings ride with their block's move (`MOTION.md`, "Block moves"). One kind of reveal is the house voice; one is the signature.

Related files: Study: `studies/s02-media-hero-arrival.md` (lines and a poster-size word in a media opening). Study: `studies/s14-type-in-the-picture.md` (a poster word with a subject crossing it). Study: `studies/s08-range-ring-arc.md` (a carousel's name as a readout of motion). Study: `studies/s16-one-continuous-place.md` (a scaling statement between two joins).

## When to use / when not

**Use a reveal for:**
- the hero headline;
- a statement the page turns on (what the client believes, the one-sentence service);
- a brand name set large;
- a short label family that carries the brand idea (a decode for a security tool).

**Don't use one for:**
- body copy over about 40 words, per letter or per word;
- anything the visitor needs while scanning: prices, hours, addresses, form labels, errors;
- every heading on the page. Once every heading arrives the same way, the reveal stops meaning anything;
- text that has to be there at once for the action to make sense.

**One or two text techniques a page, not one per section.** Containers and media carry the flow; text barely moves. A heading that rides with its block, or scales as one piece, keeps the page's one handwriting; a different reveal on each heading breaks it into separate blocks (`LESSONS.md` #32).

**The text is always readable at rest.** With script blocked, under reduced motion, and for a fast scroller who skips the moment, the final text is in the page.

## Techniques

### 1. Lines rising from masks (the workhorse)

**Move:** Each line, or each word, sits in a clipping box and rises into view from below its own baseline. The text emerges rather than fading in.

**Why it works:** The mask gives the motion an edge, so it reads as type being set, not floating. It is fast to read because each line arrives whole.

**How to build it:**
- **Splitting:**
  - Each written line becomes a block wrapper holding an inline-block span, so lines rise on their own but still read as normal line breaks.
  - For words, wrap each word in an unbreakable inline-block (`TYPE.md`, "Type in motion").
  - Count words with one continuous index across line breaks, so the stagger flows through the whole sentence instead of restarting on every line.
- **Mask padding:**
  - Pad each mask about 0.08–0.26em at the top and 0.2em at the bottom, with equal negative margins, so ascenders, accents and descenders are never cut.
  - Give the clip a wide horizontal margin (it can over-extend past the line), so italic overhangs and side bearings aren't shaved.
  - The final clip state must be larger than the text, never exactly its box.
- **Motion:**
  - Rise from 110–132% of the line height, or a quarter of an em for a quieter version.
  - 0.9–1.05 s on `cubic-bezier(.16,1,.3,1)`; lines 55–90 ms apart, words 55–70 ms.
  - Let opacity reach 1 by about 35% of the move so the line is legible while it is still settling.
  - A slight rotation (up to 4°) on each word as it rises adds a hand-set feel. Pivot it from the word's left baseline.
- **Gradient or textured text:** apply it to each word, never the wrapper. A wrapper gradient breaks when the words move independently.
- **Clean up:** after the entrance, restore the original markup if the text was split only for the intro.

**Starting values (s02):** in a media opening, start a line 110–120% of its height below its resting place, inside the range above: 100% hides the body of the letters and the rest hides descenders and the antialiased fringe. The study goes as low as 105% for the same reason. Extend the window upward by a third to a half of the line height so ascenders, accents and italic overhang aren't sliced. A line clipped on itself instead of in a window may rise far less, from a sixth to three-quarters of its own height, a study value beside the full rise, because there the clip does the hiding and the travel only gives direction: less travel reads as precise, more as dramatic.

**Phone:** Lines rewrap at 360–430, so split by measured rendered lines, or by words if lines can't be known. Cut travel to 0.75–0.8×. Stagger the first four or five units; the rest arrive with the fifth.

**Motion level:** Subtle (hero only) and animated (the hero; other headings ride with their block, see "When not").

**When not to use it:** As a fade-and-rise on every section heading as it enters view. On an animated website, section headings ride with their block's move, and one statement may use scroll progress (technique 3 or 13), never a one-shot trigger.

### 2. Letter by letter: wipes, lids and baselines

**Move:** A wordmark or a short display line reveals one letter at a time:
- a left-to-right clip wipe on each glyph;
- or a lid over each letter that retracts upward, uncovering an image or footage inside the letterforms;
- or every glyph clipped at the line it stands on and pushed up through that line, going a touch too high before it settles.

**Why it works:** Per-letter timing turns a name into an event. It suits a brand name, or a word of four to ten letters that is the whole idea. Wipes left to right read like a stroke being made: a pen, a brush, a spray, a cutter.

**How to build it:**
- Wipe: 0.5 s per letter, 70 ms apart, on the in-out curve (`cubic-bezier(.65,0,.35,1)`).
- Lids: solid shapes in the ground colour over each letter, translating up in order. The letters themselves are a cut-out over the footage, with a hidden text copy giving the heading its accessible name.
- Baseline rise: each letter clipped just below its baseline, a 30–40 ms stagger, and an overshoot of a few percent on landing.
- **Fit-to-width wordmarks:**
  - Measure each glyph's ink box (not the font box) with canvas text metrics, then stretch each letter with `scaleX` into a measured slot so the word meets both margins with even gaps.
  - Fit cap height to a set line with the font's own cap ratio.
  - Re-run after the font loads and on resize.
  - Compress only; never stretch a face past 100% width.

**Starting values (s02):** for a word at poster size, set the stagger so the whole cascade stays under about a third of a second however many letters, or the word is read as a list. Travel 0.1–0.2 em, since at that size a fraction of an em is already tens of pixels. The split letters are hidden from assistive technology and the heading carries one label with the full phrase.

**Starting values (s14):** when a subject stands in front of the word, it arrives last and is seen crossing the letters: the stretch of its move across them takes 0.3–0.6 s, since under 0.3 s it reads as a pop and over 0.6 s the word sits half covered while the visitor tries to read it.

**Phone:** Short wordmarks keep the effect. On a two-line phone setting, run the stagger across both lines as one sequence. A wordmark fitted to width needs a height cap too (about 26% of the viewport height), or it covers the image on a landscape phone.

**Motion level:** Subtle (a wordmark at load) or animated.

**When not to use it:** Sentences. Per-letter on more than about 20 characters becomes a wait.

### 3. The scroll-lit statement

**Move:** A statement is in the page from the start, dimmed. As the visitor scrolls through it, each letter brightens in turn, so reading speed becomes scroll speed.
- **Quiet version:** letters go from about 20% to full opacity. Dim text is still legible, so nothing is hidden.
- **Strong version:** letters pass from invisible and blurred, through the accent colour, to the final ink.

**Why it works:** The visitor controls time, and the sentence arrives at the speed it is read. It is the clearest way to make one sentence the section's scroll-linked moment, and it reverses when the visitor scrolls back.

**How to build it:**
- Use the per-letter window from `MOTION.md` recipe D.
- Measure progress from the block's top at 80% of the viewport to its bottom at 20%. A window of about 0.15 sweeps a soft gradient of brightness through the text.
- **Three-phase version:**
  - progress 0–0.35 fades in, with blur going from 8 px to 1.5 px;
  - 0.35–0.70 passes through the accent and sharpens;
  - 0.70–1 settles to the ink colour.
- **Pinned version for one key sentence:** a section about 300vh tall with a sticky 100vh stage. A negative top margin (about −30vh) lets the pin engage while the previous section is still leaving. The text rises over the last ~20vh with a squared ease as it finishes.
- The same reveal can run on a 1.25 s timer for the hero headline, and on scroll for the next heading. That is one voice in two modes.

**Phone:**
- Shorten the pin to 180–220vh (`TOUCH.md` §3).
- Start the window later (around 60% from the top rather than 90%) so the reveal happens where a thumb-scrolling visitor is looking.
- Cap the blur at 2–5 px.

**Motion level:** Animated.

**When not to use it:**
- Long paragraphs: the effect becomes tiring after two or three sentences.
- More than one such statement per page; it is a signature, not a house style.

### 4. The decode

**Move:** Text resolves from noise. Each letter flickers through random glyphs (or 0s and 1s) for a fraction of a second before landing on the real one, left to right. Links can re-decode on hover, and a menu decodes its rows as it opens.

**Why it works:** For a client whose story really is code, signal, encryption, compilation or translation, the reveal is the brand idea itself. Used as one reveal for the whole site, it becomes a voice.

**How to build it:**
- Each letter scrambles for about 0.2 s, then resolves. Stagger by role:

| Role | Stagger between letters |
|---|---|
| Headline | 75 ms |
| Logo and menu | 40 ms |
| Buttons | 30 ms |
| Small copy | 12.5 ms |
| Hovered links | 20 ms |

- Short labels should take the same total time whatever their length, so scale the stagger to the label.
- Menu rows start decoding about 400 ms after the menu opens.
- **Reserve the final width,** or the line jitters: a monospace face for the decoding text, or a hidden copy holding the final width.
- Draw scramble glyphs from a set the face renders at the same width.
- The accessible name is the real text from the start; the scrambling spans are hidden from assistive tech.

**Starting values (s08):** where a carousel's large name reads out motion, it holds a moving state while the position is more than a few thousandths of a slot from its target and resolves to the nearest item's name when it stops. The moving state is the same length and width as a real name, so nothing reflows, and refreshes only every few frames, since faster is noise. A scrambled state is only for a client with a code or signal story; otherwise dim the name or show a plain rule. A small caption keeps the real name readable throughout, and the readout is never used where the name is needed to choose.

**Phone:** No hover, so decode on entrance and on tap feedback only. Keep it on short labels.

**Motion level:** Subtle (labels only) or animated (headlines and labels).

**When not to use it:** Any client without a code or signal story, such as a bakery, a family lawyer or a florist. Long copy. People with motion sensitivity should get the plain word.

### 5. Typed text

**Move:** Text types itself, character by character, with a caret. Variations:
- a giant word that cycles through the client's real offerings;
- a scripted exchange (a question, then a reply that types) that shows a conversational product working;
- a last word that backspaces to its first letters, holds, and retypes once.

**Why it works:** Typing is the native motion of writing, terminals and conversation. For a product that is a chat, an editor or a tool for writers, it shows the product in its own medium.

**How to build it:**
- Speed: 12–20 characters a second for sentences (about 50–80 ms each). Terminal-style lines run faster, up to about twice that, since they are scanned and not read, with a pause between lines several characters long so each line registers.
- A reply can show a short "thinking" state (650 ms) before typing.
- **Reserve the final size:** place an invisible full-length copy of the text in the same grid cell as the typing copy, so the card never changes height while it types.
- Caret: blinks on a 1 s step cycle; stays solid for 500 ms after each keystroke; fades in over about 0.6 s on load.
- Restarted typing loops carry a generation token, so an old loop stops when a new one starts.
- The whole text is available to screen readers at once (an `aria-label`, or a visually hidden copy). The typing spans are hidden from them.

**Phone:** Identical, but check that the reserved box doesn't push the action below the fold at 360.

**Motion level:** Subtle (one typed word) or animated (a scripted exchange).

**When not to use it:**
- Typing the main headline at load when it delays the action by more than about 1 s.
- Typing every piece of text on a page: slow, tiring, and a common failure.
- A scripted exchange that is better than the real product: it oversells.

### 6. The two-value sentence

**Move:** One sentence, two values. The words that matter (the brand and the verb, or the claim) are set in full ink; the rest falls to a mid grey. Or the words are graded from darkest to lightest so the sentence fades out, or a second line is dimmed to separate the claim from the payoff.

**Why it works:** It builds a reading order into one heading without changing size or weight, so the sentence still reads as one calm thought. It needs no motion at all, which makes it the best reveal for a still page.

**How to build it:**
- Two colours: ink, and about 55% grey (check the grey's contrast against the ground; at large sizes it needs 3:1).
- On an animated website the grey part can brighten with scroll progress, as in technique 3 but by word.
- A small inline pictogram sized to the cap height can sit between two words as a wink of meaning. It is hidden from screen readers, or labelled.

**Phone:** Release the hand-set line breaks and let the heading wrap with `text-wrap: balance`. The value split is by words, so it survives any wrap.

**Motion level:** None, subtle or animated.

**When not to use it:** If the grey half carries the promise (it reads as secondary), or the ground makes mid grey fail contrast.

### 7. Slow pacing as tone

**Move:** For a contemplative brand (a retreat, a gallery, a meditation teacher), the headline fades in letter by letter, opacity only, at an even, unhurried pace. The subtitle follows only once it has landed.

**Why it works:** The pace is the message. Opacity with no travel feels like light coming up rather than motion.

**How to build it:**
- 70 ms per character, opacity only.
- Subtitle at about 1.6 s, the action at about 2.0 s, each a 0.8 s fade with a 20 px rise.
- The action must be reachable by keyboard and visible to screen readers from the start.

**Phone:** The same pace, but the action appears at 1.2 s at the latest.

**Motion level:** Subtle.

**When not to use it:** Anything conversion-led. A 2 s wait for the action costs clicks.

### 8. Text that reacts to the scene

**Move:** The type and the image are one composition, and the text responds to what passes behind or through it:
- letters in a difference blend invert where a bright object passes behind them;
- ghost-coloured words turn solid where the product (a pour, a beam of light, a passing object) crosses them, or fill from the bottom like a glass filling;
- light type uses additive blending so it brightens over a dark moving scene;
- a phrase "paints" itself left to right along a curve set on an object.

**Why it works:** The words and the product act together, so the reveal shows the product's action rather than decorating the heading.

**How to build it:**
- Fills are clip or mask ranges driven by section progress. Give each word its own range: start each a little after the one before and let the ranges overlap for most of their length, so the fill runs through the phrase as one pour and not word by word. Wobble the fill edge with a little noise.
- Difference and exclusion blends live on the positioned wrapper. The ground must be dark or flat for the result to be predictable.
- Painted phrases: SVG text on a path, revealed by a left-to-right clip.
- A signature or hand-drawn mark: draw it with dash offset, 0.8–1.4 s.

**Starting values (s14):** where the clip's ground equals the page ground exactly, a darken blend (white ground) or a lighten blend (black ground) puts live text behind a filmed subject. Sample the subject's lightest pixel across the whole clip (darkest, for lighten) and set the word just lighter than the subject's lightest pixel (just darker, for lighten), with a margin for compression noise, or the letters print through the highlights. A word that is the page's only statement of the name is text and holds 3:1 (`COLOR.md`); otherwise the name also appears as readable text in the same screen.

**Phone:** Blends cost little; noise-wobbled fills cost more. Simplify to a straight-edged fill below 430 wide.

**Motion level:** Animated.

**When not to use it:** Ghost states lower contrast. Never use them for text that must be read before the effect runs. Difference blends on light, colourful grounds produce colours nobody chose.

### 9. Swapping text in place

**Move:** When a label, a product name or a chapter title changes (a variant picker, a tab, a chapter switch), the old text sinks back into its masks and the new text rises out of them.

**Why it works:** The masks make the change read as the same slot getting new content. A crossfade overlaps two words into mush.

**How to build it:**
- Out: short and all but together, about a third to half the length of the way in, with the letters only a frame or so apart, on an ease-in.
- In: starting when the out finishes, on a strong ease-out, with about twice the outgoing gap between letters, because the arrival is what should be watched. The whole swap stays inside the range for moments seen once or twice a visit (`MOTION.md` principle 9, the approved exception); a label swapped many times a visit stays under 300 ms.
- For lines, drop them back into masks over 0.5 s, swap the text, force a reflow, then rise.
- A token cancels stale swaps, so a quick second click always wins.
- Names of different lengths can be scaled to the width of a reference name, so the composition never shifts.
- Announce the new name in a polite live region, but only when the visitor caused the change.

**Phone:** Halve the stagger. Swaps on phones come from taps and swipes, which happen fast.

**Motion level:** Subtle or animated.

**When not to use it:** High-frequency controls (filters, sort), where the change should be instant.

### 10. Text that leaves

**Move:** On scroll, headline lines exit before the scene changes: they fade and drop, or two lines fly apart to opposite sides as the visitor crosses a threshold.

**Why it works:** Text leaving first clears the stage for the camera. Lines parting sideways read as a door opening.

**How to build it:**
- Exit on an ease-in (the arrival curve mirrored works), fading and dropping about a line of body text.
- To part the lines, make each a full-width block so 100% of its width sends it fully off screen: line one to −100%, line two to +100%, on a strong ease-in for a time-based move, or linear for a scroll-scrubbed one.
- Text never travels with the camera.

**Phone:** Parting lines work well at 390 because the lines are short. Keep them scroll-linked so they reverse.

**Motion level:** Animated.

**When not to use it:** If the next section doesn't need the space.

### 11. The product writes the sentence

**Move:** Pieces of the product's interface (clips on a timeline, cards in a board, items in a cart) fly out of their places and land in empty word-sized slots inside a sentence below. Scrolling back returns them.

**Why it works:** The claim is illustrated by its own output, and it is reversible, so it feels like a toy the visitor controls.

**How to build it:**
- The slots are inline boxes 1em square, so they wrap with the text.
- Each piece keeps its home in the interface. A computed transform parks it over its slot (scale equals the slot-width ratio; x and y are the difference between centres), recomputed when the width changes.
- Each piece starts 0.1 s after the last (0.05 s going back) and moves over 1.5 s in-out, with a small wobble.
- Trigger it by scroll direction while the sentence is visible.

**Phone:** The sentence wraps differently, so recompute on width change. If the slots end up far from the interface, run a shorter version: pieces fade into slots instead of flying.

**Motion level:** Animated.

**When not to use it:** Products without a recognisable interface. And the sentence must still make sense with empty slots, because it is read before the pieces arrive.

### 12. The visitor sets the type

**Move:** The headline is the visitor's own: an empty field with a caret, and whatever they type is set huge in the centre and decorated live with the client's motif growing from each letter (icing for a bakery, ink seals for a law firm, data lines for a tool). Each key gets a verb in that metaphor: a letter grows, space finishes the word, backspace withers it. A quieter cousin: one letter of the wordmark is a real control, and pressing it plays the brand's promise (a light switching off, a door opening).

**Why it works:** Instant authorship. The visitor's own word becomes the hero image, the payoff comes with every keystroke, and a small grammar is learnable in seconds.

**How to build it:**
- Size the word to fit: the smaller of a height cap (the word about a quarter to a third of the viewport tall, leaving room for the hint and the real headline) and the size at which its measured width fills most of the stage. When a phrase would fall below a size that still shows the motif, switch to a wrapped layout: search for the largest size at which the wrapped lines fit the stage's height with a margin.
- Measure glyph widths once and cache them; clear the cache when the web font loads.
- Letters, size and caret glide to their targets with a time constant of about 80 ms, so the word reflows smoothly as it grows. Snap on resize.
- Motif growth: each piece starts a little after the one before, the whole growth done in a few hundred ms so it keeps pace with typing, drawn on with an ease-out. Backspace shrinks the pieces faster than they grew.
- Show the verbs as a quiet hint row, with touch wording on phones ("Tap to type").
- Start with a real example word in place, so the page isn't empty for someone who doesn't type. The page's real headline sits above or below the toy.

**Phone:** Don't autofocus: a keyboard over the page on arrival is hostile. A clear "Tap to type" field opens it. Size the word against the visual viewport so it stays visible above the keyboard.

**Motion level:** Animated. Under reduced motion the word is set instantly with the motif drawn in full, no trembling or growth.

**When not to use it:** When the visitor came for information. As the hero it delays the message, so it suits campaigns, launches, gift tools and type-led brands. It needs a motif the client really owns.

### 13. A heading that scales with scroll

**Move:** One short statement grows as one piece as it nears the middle of the screen, from its smaller start to its full size, and shrinks back when the visitor scrolls back. No letters are split; the line is whole and readable at every point.

**Why it works:** The statement seems to come closer as attention reaches it, so its weight on the page arrives with the scroll. It is text motion that costs nothing to read, and it fits a page where containers and media carry the flow: the heading moves the way a block does, as one object.

**How to build it:**
- **Set the type at its end size and scale up to it.** Starting value: about 1.0 → 1.4 over the stretch the heading crosses, so `scale()` runs from about 0.71 (1 ÷ 1.4) to 1. The layout then reserves the largest size, nothing overflows at the end, the text is never rasterised above its size, and with no script the heading shows at full size.
- **The range, with its reason.** About 1.4 was measured, roughly, from frames of well-made animated sites. Under about 1.2 the growth reads as a layout wobble rather than a move; much over 1.5 the start is too small to read as the same heading.
- **Progress** runs from the heading's top entering the bottom of the viewport to its centre reaching the middle (`MOTION.md` recipe B), linear, since the scroll is the easing; the loop's smoothing is enough. Past the middle it holds at full size and rides out with its block.
- **Origin at its alignment:** left for a left-aligned heading, centre for a centred one, so it grows from where the eye already is.
- `transform` only; it never pushes a neighbour. Set `will-change: transform` while it moves and remove it when it settles, so the text is redrawn sharp at rest.
- One per page. It counts as one of the page's one or two text techniques; never combine it with a letter reveal on the same line.

**Starting values (s16, at a join):** a heading keeps its place in its block through a join. A scaling statement sits between two joins, not on one: its growth ends as it reaches mid-screen and the join below it starts no later than that, so the scroll is never left with nothing to do.

**Phone:** A smaller range, about 1.0 → 1.2, because a thumb flick crosses the stretch fast and the end size must still fit 360px with the page margins. If it doesn't fit, show it at full size, still.

**Motion level:** Animated. Under reduced motion the heading is at full size and doesn't move.

**When not to use it:**
- Body text, captions, or any heading over about six words or two lines at full size: a growing paragraph is hard to read and crowds the screen.
- More than one per page; on every heading it stops meaning anything.
- A heading with a link or control in it (a moving target), or one set over a picture whose subject it would cover as it grows.

## Reduced motion

- Every reveal shows its final text at once. Scroll-lit statements are at full ink. A scaling heading is at full size. Decodes show the real word. Typed text is complete. Ghost words are solid.
- Keep a colour or value change only if it explains a state (the current chapter's title in ink, the others grey). It happens instantly, or as a 150 ms fade.
- Swaps become instant replacements, announced the same way.
- Nothing that was split for animation is left split. Screen readers read words, not letters.

## Phone and performance

- Split text costs one element per letter. Keep per-letter splitting under about 150 characters a page; use words or lines beyond that.
- Blur on many letters is expensive on phones. Cap it at 2–5 px, or drop it and use opacity alone.
- Wait for fonts before splitting or measuring (`document.fonts.ready`), or the line breaks you split by will be wrong.
- Re-split on width change only, never on every resize event. Debounce to one frame.
- Check at 360, 390, 430 and landscape that no masked line clips its descenders and no fitted wordmark overflows.

## How it turns into slop

- **Word pull-up plus blur on every heading.** It is one of the most common defaults, and on every heading it says nothing.
- **Per-letter fades on paragraphs:** slow, unreadable while they run, and hard on screen readers if the parent has no label.
- **Decode or glitch for a client with no code story:** a costume.
- **A typed headline that keeps the action hidden.** Also a block cursor blinking forever after a headline.
- **Ghost text that fails contrast** and stays ghosted if the scroll moment is skipped.
- **Gradient text on the wrapper,** broken by per-word motion. Gradient text as decoration at all.
- **Clipped descenders** from masks with no padding: the cheapest tell of a rushed reveal.
- **A uniform stagger** across a long line: a metronome.
- **One italic serif word** dropped into a sans headline and revealed differently from the rest.

**Checks:**
- Read every revealed heading with a screen reader.
- Scroll fast past every scroll-lit block: is the text whole?
- Block scripts.
- Look for clipped glyphs at 360 and 1440.
- Count reveal kinds on the page: one voice and one signature, no more.
