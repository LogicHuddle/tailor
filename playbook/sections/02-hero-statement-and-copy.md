# Hero: the statement and the copy

The first screen answers **"What is this?"** (`STRUCTURE.md` §1), mostly in words: headline, sub-line, proof, action and where each goes. The picture is in `sections/03-hero-media-and-legibility.md`, try-it heroes in `sections/04-hero-interactive-and-try-it.md`, and scaling the composition in `sections/05-hero-composition-and-scaling.md`.

Its jobs:

1. **Say what is offered, for whom or where, in five seconds** (`STRUCTURE.md` §7). The h1 names the thing, not a mood (`COPY.md` §1).
2. **Give one hard fact** from `facts.json`: a place, a price, a date, a real number. Facts persuade; adjectives don't.
3. **Put proof where the eye meets it** (`STRUCTURE.md` §3): before the headline when the visitor needs it to believe, beside it when it supports, nowhere when there is none.
4. **Make the one action obvious and the same everywhere** (`STRUCTURE.md` §5).
5. **Arrange the parts in reading order.** The order the eye takes (picture, headline, proof, action) is decided more by layout than by size.

Related files: Study: `studies/s24-working-surface-hero.md` (for a real working tool only: the input under the headline, its handed-on answer and its one light).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| One clear offer, a real fact, one action (a common default) | **Name, promise, fact, action** |
| A strong scene that sets the mood, plus some proof | **The caption band** |
| A picture that tells the story, action at its end | **Story at the top, action at the foot** |
| A firm whose offer, reason, claim and contact person are separate things | **Four corners** |
| A person or small studio with many short facts | **The information sheet** |
| A new firm with one strong credential | **Proof first** |
| Work that persuades better than any sentence | **Work before words** |
| A shop with a featured product, real reviews and an action | **The shop front** |
| Several distinct offers under one promise | **Fixed frame, changing word** |
| One memorable name and a subject to overlap it | **The poster** |
| A small range of physical products (three to eight) | **The range on one stage** |
| A product whose input is the product | **The input under the headline** |
| A gated offer where signing up is the point | **The entry panel** |

When two fit, choose the arrangement that says something true about the client: a firm known for its people takes four corners; a bakery known for its window takes the shop front.

## Layouts

### Name, promise, fact, action

**What it is.** The plain, strong default: a headline naming the category, a sub-line with how it works or the main benefit and one fact, one primary action and at most one secondary (see "Content rules").

**Suits.** Almost any client: an accountant, a physiotherapist, a software tool, a carpenter. Every other layout must beat it.

**Desktop.** Headline on one or two lines (four is a size error: shrink the type). Sub-line narrow enough to read as a caption. Modest top padding, so the message starts high.

**Phone.** Headline in two or three balanced lines at 360px; the sub-line keeps its fact; the primary action near full width and visible without scrolling.

**Motion.** *Subtle:* lines rise out of masks once, headline first (`motion/text-reveals.md`, technique 1). *Animated:* the same, then a scroll moment from "Moves and moments".

**When not.** When a picture or demonstration says it better; then the words caption it.

### The caption band

**What it is.** The top two-thirds of the screen belong to the scene. The words sit in a band at the bottom: headline and action on one side, proof (one real figure or attributed quote) on the other, at the same eye level.

**Suits.** Places and atmospheres with strong footage and some proof: a vineyard, a retreat, a marina, a calm software tool whose mood is the point.

**Desktop.** A full-height column with the content pushed to the bottom, in a row aligned to bottom edges. On a light page, fade the picture into the page colour under the band instead of darkening it; on a dark page, choose footage dark at the bottom, or shade only the band.

**Phone.** The band stacks: headline, action, proof. The phone crop puts a different, often busier part of the frame behind the text, so decide text colour per breakpoint against what is actually there.

**Motion.** *Subtle:* the scene settles from a slight zoom as the band rises. *Animated:* scrolling lifts the band away, then the scene plays (`motion/scroll-scrubbed.md`).

**When not.** Busy footage in its lower third; a subject that needs explaining first.

### Story at the top, action at the foot

**What it is.** A full-height column: headline at the top, a short promise and the action pinned to the bottom, and the picture filling the gap, so the image is the middle of the sentence.

**Suits.** Studios and services where the picture shows the result: a garden designer, a restorer, a film-maker.

**Desktop.** Content height is the viewport minus the nav. Shift the picture's focus away from the text side so the subject sits clear. The big gap between headline and promise should match the picture's own spacing.

**Phone.** Same order; crop so the subject sits in the middle band.

**Motion.** *Subtle:* headline, then promise, then action, with a pause matching the gap. *Animated:* scroll widens the gap as the picture comes forward.

**When not.** When the headline must be read first and the picture is weak.

### Four corners

**What it is.** The first screen split into four reads: what we do (top-left, a short service list), why (top-right, one sentence), the claim (bottom-left, the headline), and who to talk to (bottom-right, a named person with a role and a time-boxed ask such as a short call).

**Suits.** Firms where a person is the product: a law practice, an architecture studio, a consultancy. The named person must be real and willing.

**Desktop.** Four blocks anchored to the corners of one grid around a middle spacer. The person card is small: portrait, name, role, one button.

**Phone.** One column in reading order: claim, why, services, person.

**Motion.** *Subtle:* corners arrive in reading order. *Animated:* on scroll the claim stays while the other corners slide away for the next section.

**When not.** When nobody at the firm will put their face and name to the first screen.

### The information sheet

**What it is.** A whole pitch on one screen, like a printed specification: four short columns across the top (name, role, what I do, services), an open middle, the headline and actions at the bottom, and a thin line saying what work the person is open to, with one link to book.

**Suits.** Freelancers and small studios with many short facts: an illustrator, an engineer, a translator.

**Desktop.** Full height with a flexible spacer; columns of a few lines each; the bottom line answers the hiring question, only if true.

**Phone.** Four columns become two, alternate columns aligned right so the pairs mirror.

**Motion.** *None* suits it best. *Subtle:* columns appear in reading order.

**When not.** When there is more to say than a handful of lines.

### Proof first

**What it is.** One small, real credential above the headline frames it as backed: a link to a press article, a card naming who teaches the course, a regulator or an award.

**Suits.** Unfamiliar firms with one strong, checkable credential: a new clinic with a known surgeon, a course taught by practitioners, a brewery with a national prize.

**Desktop.** Smaller than the sub-line, in the link or accent colour, linked to its source; or a small card beside the headline with its year. Keep one; a row of badges is a template trust strip.

**Phone.** Same order; the credential stays above the headline on one line.

**Motion.** *Subtle:* credential first, then headline. *Animated:* on scroll the credential settles beside the section that expands on it.

**When not.** When there is no checkable credential. Stock avatars standing for "clients" are invented proof.

### Work before words

**What it is.** The headline says what the client is, a short promise beneath, then the work itself (a strip of real projects or products), and only then the explanation and actions.

**Suits.** Makers and studios whose work persuades: interiors, joinery, photography, landscape design.

**Desktop.** A full-bleed strip of tall images under a short headline; actions below it as underlined text links, the only solid button in the nav. The strip can crawl and be grabbed and flung (`sections/10-gallery-and-portfolio.md`); curved page-colour masks biting into its top and bottom make it a wall you stand inside.

**Phone.** Smaller cards (a partial card visible at the edge), drag with `touch-action: pan-y`, actions below.

**Motion.** *Subtle:* the strip drifts. *Animated:* the strip's speed follows the scroll.

**When not.** When the images need captions to make sense, or the work is confidential.

### The shop front

**What it is.** A shop window: headline centred at the top, a featured product card (image, real price) in one upper corner and real review proof in the other, and a row of photos rising from the bottom edge, tallest in the middle, each with one overlay (a real figure, the main action, a real rating).

**Suits.** Shops with strong cut-out photography and real reviews: a hardware shop, a florist, a bike shop.

**Desktop.** The bottom row has no gaps and steps up to a noticeably taller middle photo that frames the action. Side cards sized with `clamp()` hold between laptop and wide screens.

**Phone.** Rearranged, not squeezed: title, sub-line and action first; product and review cards side by side; the real figures in a small row; photos at the bottom.

**Motion.** *Subtle:* photos rise, centre first; overlays pop in last (overshoot for playful brands only). *Animated:* scrolling lifts the photo row into the next section's product grid.

**When not.** Services with no product; numbers that aren't sourced.

### Fixed frame, changing word

**What it is.** One sentence with one swappable slot ("Joinery for [kitchens]") cycling through the real offerings, or a fixed second line holding the promise while the first word changes. Each word can bring its own icon or colour.

**Suits.** Several distinct offers under one promise: a print shop (posters, menus, signs), a lab, a person with several roles.

**Desktop.** Reserve the longest word's width so nothing reflows. Each word holds two to three seconds, entering with a small rise and unblur, leaving quickly; any colour change passes through a soft mix. The first word must be the main offer.

**Phone.** Check the reserved width at 360px; shrink the type before letting it wrap.

**Motion.** *None:* the full list in the sub-line. *Subtle:* the cycle. *Animated:* scroll changes the word instead of a timer.

**When not.** The client does one thing (a rotating word looks like indecision), one role should dominate, or each word needs explaining. Screen readers get the full list as text; anything cycling over 5 seconds needs a pause (`MOTION.md` principle 11).

### The poster

**What it is.** The hero as a poster: one giant name or word across the screen, one subject (a person, a product, a building) standing in front of part of it, and two short statements in the bottom corners.

**Suits.** Brands with a short, strong name and a separable subject: a boxing gym, a perfumer, a festival, a person.

**Desktop.** The word is sized to fit both width and height (the smaller of a width-based and a height-based size). Layers: word, subject, corner copy, nav. The subject may bleed off the bottom. See `sections/05-hero-composition-and-scaling.md`, "Fit a wordmark to an exact width".

**Phone.** The word fits the width, the subject overlaps its lower half, corner statements stack below.

**Motion.** *Subtle:* frame elements, then the word rising out of a mask, then the subject in front, then the corners. *Animated:* the word drifts up with scroll faster than the subject, so they part.

**When not.** When the name says nothing yet; at least pair it with a sub-line that names the category.

### The range on one stage

**What it is.** A small range on one stage, one item the star and the rest in depth. Three forms: a **role carousel** (centre, sides and back; next and previous rotate who holds which role); a **queue in depth** (items one behind another on one floor, a panel always naming the front one); or a **catalogue as the decoration** (the products orbit or line the headline; clicking one brings it forward with its details).

**Suits.** Ranges of three to eight physical items: a ceramicist's vases, a set of chairs, a run of bicycles.

**Desktop.** Depth from size and blur, not 3D: smaller and a few pixels blurred for neighbours, more for the back. One shared scale keeps real relative sizes. The page ground can take the centre item's colour in the same transition (check contrast on each). Preload images so swaps never pop.

**Phone.** Its own geometry: centre item smaller and lifted, neighbours closer; swipe moves one item; name and price kept, long descriptions hidden.

**Motion.** *Subtle:* swaps on click. *Animated:* scroll or drag moves one continuous position through the range, and every visual state is a function of it, so going back reverses exactly. In a queue, the item leaving the front becomes a faint ghost that travels back through the line to its end while the rest glide forward: it goes somewhere instead of vanishing.

**When not.** More than about eight items; items that need side-by-side comparison; services with nothing to photograph.

### The input under the headline

The headline says what the product does; under it, the product's own input (a search, a planner, a message box) with a sample request, as the main action. For products understood by using them once; never if the input does nothing. Full detail in `sections/04-hero-interactive-and-try-it.md`, "The product's own input, filled in".

**Starting values (s24, for a real working tool only):** a strip of what really came back for the example shows above the bottom of the first screen, tall enough for its heading and one line beneath: less is a stray rule, more crowds the reassurance. By wiring it is the real answer, a true crop of the page the example opens with its first result readable, the client's real reply time and who writes, or the next two or three real items under a player. Check it at a short laptop window.

### The entry panel

**What it is.** The first screen converts instead of explaining: film or photograph fills most of it, and a side panel holds a label, the brand name as headline, one line on what membership gives, the form, and a consent line.

**Suits.** Waiting lists, invitation-only services, member clubs, launches where signing up is the only action.

**Desktop.** Panel about a third of the screen wide, with a sensible minimum. Shade only the panel side of the picture. Two actions differ by fill strength, not shape.

**Phone.** The panel is full width under a shorter picture.

**Motion.** *Subtle:* the panel settles in after the picture; form states per `MOTION.md`. *Animated:* the picture drifts slowly with scroll behind a still panel.

**When not.** When visitors need to understand the offer before signing up for it.

## Moves and moments

### Two reading levels by tone

- **Move:** Set part of the headline at full strength and the rest muted (roughly half to two-thirds of the ink), so the strong words alone form a shorter message: the gain bright and the pain dim, or two opposing values ("Fast. Careful.") with the expected one grey and the surprising one dark.
- **Why it works:** Skimmers get the short message, readers the whole sentence: a reading order without changing size or weight.
- **How to build it:** One heading, a span in the muted colour, which must still pass 4.5:1. Hand-placed breaks on desktop; on small screens a `max-width` in `ch` controls wrapping. For an opposing pair, same size and tight leading so they bind.
- **Phone:** Check the muted half over the phone crop.
- **Motion level:** All; animated sites can fill the muted words in with scroll.
- **When not to use it:** The strong words don't stand alone; low-contrast footage behind; another emphasis device already on the page (`TYPE.md`).

### The key phrase lands last

- **Move:** The headline's final words start muted and are painted over left to right, first in a pale tint, then in the full brand colour, each with a soft edge.
- **Why it works:** The payoff arrives once the reader has reached it, so it sticks.
- **How to build it:** Two stacked copies over the muted base, each revealed by a soft-edged mask travelling left to right, the second starting halfway through the first. Keep the phrase on one unbreakable line. Timed on load (about a second), or tied to the first screen of scroll.
- **Phone:** The phrase must fit one line at 360px.
- **Motion level:** Subtle or animated.
- **When not to use it:** Long phrases that wrap; brands whose colour fails contrast on the ground.

### Pictographs inside the headline

- **Move:** Drop small line icons inline beside the headline words they illustrate (a lock beside "safe", a leaf beside "fresh"), or one small inline object at cap height as a wink of meaning.
- **Why it works:** Abstract words get a picture, and the headline gains rhythm without more copy.
- **How to build it:** Icons about cap height in the heading colour, vertically centred and nudged to the x-height, `aria-hidden`, scaling with the type.
- **Phone:** Keep them; none alone at a line start.
- **Motion level:** None or subtle (each icon draws once with its word).
- **When not to use it:** More than two or three icons (emoji soup); icons that don't match their words exactly.

### Two faces for a two-sided offer

- **Move:** When the offer is a hybrid (craft and science, tradition and technology), set one side's words in a second face that embodies it, such as a pixel or monospace face for the technical half.
- **Why it works:** The reader feels the hybrid before reading it, and a single typographic exception becomes the anchor the eye remembers.
- **How to build it:** The second face only on the words that carry its meaning, slightly larger so it swells above the line, tight leading so the block stays dense. One exception per page.
- **Phone:** Same.
- **Motion level:** None.
- **When not to use it:** When the second face means nothing for the subject; monospace as a "technical" costume is a tell (`TYPE.md`).

### Nouns carry, joiners whisper

- **Move:** Build the headline from service and audience nouns in capitals, with the joining words ("and", "for", "in") small and lowercase.
- **Why it works:** The meaningful words carry the line; the joiners add rhythm, not weight.
- **How to build it:** Joiners well under half the cap height, raised to sit mid-line, in the same family.
- **Phone:** Works if the nouns are short; three lines at most.
- **Motion level:** None or subtle.
- **When not to use it:** Long service names; more than three capital lines.

### What we do, in the corner

- **Move:** A small tag in the corner opposite the headline lists the main practice areas ("Wills. Probate. Trusts."), or grey tag pills beside the headline name the client's fields.
- **Why it works:** The headline sells; the tag gives the facts at a glance without a services section above the fold.
- **How to build it:** Aligned to the headline's bottom edge on desktop. Tags must not look clickable unless they are.
- **Phone:** One line under the headline; tag pills often hidden.
- **Motion level:** None or subtle.
- **When not to use it:** When the offer doesn't reduce to a few crisp nouns.

### Honest urgency, honest availability

- **Move:** Where true, one line states a real limit or opening: an intake date, "Taking on two gardens for spring".
- **Why it works:** A date or a capacity creates urgency without a countdown, and availability answers the hiring question.
- **How to build it:** One line near the action, from `facts.json`, removed when it stops being true.
- **Phone:** Next to the action.
- **Motion level:** None.
- **When not to use it:** Whenever it isn't true. A fake countdown or "only 3 left" is invented proof.

### One quiet motion that points at the action

- **Move:** After the entrance, exactly one thing keeps moving, and it is on the primary action: a light travelling slowly round the button's rim, or a signal from the subject's world (a pulse line, a tide line) running through the button row.
- **Why it works:** On a still page the one moving thing draws the eye, so make it the thing to click.
- **How to build it:** A thin gradient ring around the button with a layer rotating slowly (several seconds a turn), started after the entrance; or a bright head sweeping along the line every few seconds.
- **Starting values (s24, for a real working tool only):** on the surface of a real working tool, the light makes one turn of 3–4.5 s at constant speed, then stays still, with no repeat. Under 3 s it looks like a spinner and says "loading"; one turn stays inside the five-second line of `MOTION.md` principle 11, so no pause control is needed. A constant speed reads as a condition of the control, noticed and then left, where easing would make an event to watch. It starts 0.3–0.7 s after the last entrance beat, and any input cancels it and leaves the ring still and whole. Only the light travels; the button stays where it is, since a target that shifts is harder to press.
- **Phone:** Same; it costs almost nothing.
- **Motion level:** Subtle.
- **When not to use it:** Alongside other loops; under reduced motion (turn it off); if the motif is a cliché of the field.

### Two levels of commitment, ranked by weight

- **Move:** A low-commitment action and a high-commitment one side by side, ranked by fill: a pale "See the rooms" beside a dark "Book a stay".
- **Why it works:** Both are available, the order is clear, and nobody is pushed into the big step first.
- **How to build it:** Same shape and size, different fill. The primary label matches nav and closing action word for word (`COPY.md` §1).
- **Phone:** Side by side if both fit at 360px; otherwise stacked, primary first.
- **Motion level:** None; press and hover per `MOTION.md`.
- **When not to use it:** When there is only one honest action.

### Compose the picture with room for the words

- **Move:** Commission or choose artwork with a designed empty band for the copy (a sky, a dark upper half, a plain wall), anchored so the band always lands under the text, whatever the screen shape.
- **Why it works:** No scrim or blur: headline and picture both keep full strength.
- **How to build it:** Anchor the art to the band's edge (top for a sky), size it by width, never shorter than the viewport, overflowing at the other edge. On extreme ratios, re-anchor and add a gentle gradient behind the words.
- **Phone:** A portrait crop or version with the band above the subject.
- **Motion level:** All.
- **When not to use it:** When no picture with the space can be made or found; see `sections/03-hero-media-and-legibility.md`.

### Hold everything still except the thing being sold

- **Move:** In a product hero, keep subject, framing and layout fixed and change only the product: the next item travels from a side rail onto the subject and settles into its "worn" or "installed" state, while title and price roll over in masks.
- **Why it works:** The product is the only variable, so differences read at once, and the movement explains the offer: "this goes here".
- **How to build it:** Pixel-identical plates (a base, one per item). The incoming plate fades in over the old one, which stays visible so the bare base never flashes. Text exits as the move starts and lands before the image settles. Autoplay may demonstrate it; any input sets a longer hold, and hovering anything buyable pauses it.
- **Phone:** Portrait crop of the same plates; swipe steps one item; the buy action spans the bottom with the safe-area inset.
- **Motion level:** Subtle or animated.
- **When not to use it:** When fit or size is the real question (one model reads as "the" body); without identical framing.

### A second state under the pointer

- **Move:** Two pixel-aligned images of one subject (two materials, day and night, bare and finished); a soft circle following the pointer shows the second through the first.
- **Why it works:** The visitor discovers the variant instead of being told it.
- **How to build it:** A CSS radial-gradient mask positioned by custom properties the loop sets, solid through the inner part and feathered to the rim; never re-encode a canvas image as a mask every frame. See `motion/pointer-reactive.md`, "The pointer as a lens".
- **Phone:** The finger paints while pressed, scroll moves the circle along a path, or both states sit side by side.
- **Motion level:** Subtle when confined to one image; animated as the signature.
- **When not to use it:** When the hidden state holds needed information, or the images aren't truly aligned.

### Make the page out of the product

- **Move:** For a product that makes things look a certain way (a glazing, a finish, a typeface, a paper stock), build the first screen out of its own output: panels made of the glass, the headline in the typeface being sold.
- **Why it works:** The medium is the demonstration: anyone who has seen the page has seen the product working.
- **How to build it:** Keep text real: if drawn in a canvas, lay a transparent DOM copy over it, transformed to match. Serve a static version under reduced motion and when graphics fail.
- **Phone:** A simpler, still version of the same material.
- **Motion level:** Animated when the material responds to the pointer; none as a still.
- **When not to use it:** Products not about appearance; when the cost would slow the page.

### Borrow the conventions of an authority

- **Move:** Dress the first screen in the conventions of the client's most respected publication form: corner brackets and a scale bar, catalogue numbers, a double hairline inside a card, a dated timeline bar, dotted leaders on a fact list.
- **Why it works:** Conventions from scholarly or professional publishing signal rigour; a playful subject becomes more charming treated straight.
- **How to build it:** Small radii, three voices for three kinds of information (quiet for metadata, expressive for names, plain for body), real measurements only.
- **Phone:** Brackets and rules survive; secondary metadata moves below.
- **Motion level:** None or subtle.
- **When not to use it:** Brands that need warmth; consumer products where it reads as dusty; conventions that aren't the client's field's own.

### Scroll moment: the headline lets go

- **Move:** On the first scroll, the hero copy fades and drops a short way on an ease-in before anything else moves; then the picture moves (a push in, a pull back, a shrink into a window).
- **Why it works:** Text never travels with the camera, so it stays readable until gone, and the change of mode is clear.
- **How to build it:** Copy exits over the first tenth or so of the scene; the picture moves after. A variant shrinks the hero into a framed window over the page (`motion/pinned-scenes-and-scroll-stories.md`, technique 10).
- **Phone:** Same on a shorter track.
- **Motion level:** Animated.
- **When not to use it:** When the hero isn't followed by a scene.

### Scroll moment: the tagline, one word at a time

- **Move:** Scroll carries a few big tagline words one at a time past or around the subject: each arrives, rests in the centre, and leaves.
- **Why it works:** Scrolling reads the sentence, so the visitor performs the message; the rest gives each word a beat.
- **How to build it:** Between word centres, ease with a curve flat at both ends (smootherstep) so each word dwells. A cut-out subject drawn in front makes the words pass behind it. Keep the full tagline in the DOM.
- **Phone:** Shorter track; words smaller and on a straighter path.
- **Motion level:** Animated.
- **When not to use it:** Messages over about six words; visitors who came for information.

### Scroll moment: two lines crossing

- **Move:** The headline's two lines slide across the screen in opposite directions with scroll, crossing midway, a small caption between them.
- **Why it works:** Opposite movement reads like two trains passing: energy without added graphics.
- **How to build it:** Both lines rise into place early in the scroll, then travel from off one edge to off the other over most of the scene. Give the heading an accessible label with the full text.
- **Phone:** Shorter travel; both lines must read in full at some point.
- **Motion level:** Animated.
- **When not to use it:** When the headline must be read in full on arrival.

### Scroll moment: the statement fills in

- **Move:** A positioning statement after the hero lights up at reading pace with scroll (`motion/text-reveals.md`, technique 3), and the nav's main action appears once the reader is partway through.
- **Why it works:** The reader's pace is set, and the action arrives when they know enough to want it.
- **How to build it:** See `sections/01-navigation-and-menus.md`, "The button arrives when it is earned".
- **Phone:** Same.
- **Motion level:** Animated.
- **When not to use it:** When nothing more needs reading before the action.

## Content rules

- **Headline:** 2–8 words naming the category and, for an unknown brand, who or where. Never a riddle, a mood or a bare command.
- **Sub-line:** 15–30 words: how it works or the main benefit, with one fact; at most four lines.
- **One hard fact** on the first screen, from `facts.json`.
- **Proof:** only real and attributable. A figure needs its source; a quote needs name, role, company and permission; a credential links to where it can be checked. No stock avatar rows, no unearned "trusted by" logo strip, no strip of three round numbers (`COPY.md` §2).
- **Actions:** one primary, at most one secondary; a verb plus what the visitor gets, 1–5 words, never wrapping. The primary label is identical in nav, hero, close and any phone bar.
- **At most four text elements.** A tagline under the buttons, a trust strip, a pricing teaser or a bullet list all go.
- **Leave out:** version labels, decorative status dots, scroll cues, a floating corner paragraph, a corner city-and-clock (unless place or time zones matter), "new" badges that aren't new.

## How it turns into slop

The stock version: a dark video, a tracked uppercase label, a centred four-line headline with one italic serif word, "the future of" something, "Get started" and "Learn more" pills with arrows, stock avatars with "Join 10,000+ happy customers", three round numbers, a bouncing chevron. It could be any company.

Checks that catch it:

- **The rival's-name test:** swap in a competitor's name. If the hero still works, it says nothing.
- **The five-second test** on desktop and phone (`STRUCTURE.md` §7).
- **Count:** text elements (four), headline lines (two on desktop), eyebrows on the page (one or two), buttons (two).
- **Every number and name** traced to `facts.json`.
- **The emphasis count:** one device per page (a muted half, a second face, a colour fill).
- **The button test:** do labels say what happens, and match word for word in nav, hero and close?
- **The cycling test:** is the first word the main offer, the full list in the text, and a pause offered?
- **The phone crop:** is the headline readable over the phone crop, and the action visible without scrolling at 360×640 and in landscape?
