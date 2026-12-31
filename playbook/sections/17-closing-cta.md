# Closing call to action

The closing section answers question 7, **"What do I do now?"** (`STRUCTURE.md` §1). The visitor who gets here has read the page and is as warm as they will ever be. Their question is no longer whether the client is any good. It is what happens if they act, and what it costs them to try. The section has four jobs:

1. **Ask once, clearly.** The same one action as the hero and the nav, with the same label (`STRUCTURE.md` §4).
2. **Remove the last fear.** One short line that answers the thing that stops people clicking: the cost, the commitment, the time, the hassle.
3. **Offer a softer step** for people who are not ready, without splitting attention from the main ask.
4. **Feel like an ending.** The page should arrive somewhere, not run out. A bounded card, a scene, a horizon or a signature tells the visitor this is the last screen before the links.

It is not a second hero, a feature recap or a place for new claims. If the closing section introduces something the page has not shown, the page is missing a section.

Related files: Study: `studies/s18-show-the-work.md` (the guidance-and-result view as one recorded run).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| The action is a single field (an email for a list, a waitlist, a newsletter) | **The bounded card** |
| Visitors split into "ready to talk" and "still comparing" | **Two doors** |
| The brand has one strong image or illustration and few footer links | **The closing scene** |
| A software product with a real interface to show | **The product at the edge** |
| A person sells the service (a consultant, a solicitor, a tutor, a small studio) | **The signed letter** |
| The work itself is the persuasion (a florist, an illustrator, a furniture maker) | **The playground panel** |
| A long gallery or catalogue page ending on one thing to buy | **The last item becomes the ask** |
| A serious or regulated client (a bank, a clinic, a law firm) | **Two doors**, or the bounded card with no moving texture |

## Layouts

### The bounded card

**What it is.** One framed card holding a headline, a reason of no more than two lines, and the action. When the action is an email, the button sits inside the field, so signing up is one gesture. The card's fill can carry slow texture (smoke, grain, a moving pattern from the client's world), kept densest on the side away from the copy so the text always has contrast.

**Suits.** Waitlists, newsletters, product launches, a bakery's pre-order list, a planning tool's free trial.

**Desktop.** Centre the card with generous space around it. Size it from whichever is tighter, width or height: a unit of the smaller of container width over a reference width and dynamic viewport height over a reference height. The card then never needs scrolling to reach its button on a short laptop. Border radius in the same unit. A gradient stroke on the border, fading from about two thirds to under a third opacity of the accent, reads as an edge catching light.

**Phone.** The card goes nearly full width. Field and button stay on one line down to 360 if the button is an icon with a label for assistive tech; otherwise the button drops below the field at full width. The texture moves behind the top or bottom of the card, never under the field.

**Motion options.** *None:* still texture (a single plate). *Subtle:* the card's border draws itself once, the title rises, then the field opens from its centre and the button settles. *Animated:* the same entrance tied to scroll progress as the card reaches the middle of the viewport, plus the texture loop (a short clip made seamless in the edit, its tail dissolved into its opening, so there is no jump at the seam and no backwards motion).

**When not.** When the conversion needs more than one field (a booking, a quote). Then use two doors or link to a real form.

### Two doors

**What it is.** The main ask and a lower-commitment route side by side, with a reassurance line under both: "Book a garden survey" beside "See finished gardens first", and under them "The survey is free and you owe nothing after it." The main door gets the solid fill; the other gets an outline or a translucent fill.

**Suits.** Services with a long consideration: an accountant, a renovation firm, a private school, software with a sales call.

**Desktop.** Centred headline, the reassurance line, then the two buttons in a row. The solid button draws the eye more; decide on purpose which action gets it. The softer route should lead somewhere real on the page (pricing, process, an FAQ), not to a second form.

**Phone.** Buttons stack at full width, the main one first. Both at least 44px tall with 8px between.

**Motion options.** *None:* still. *Subtle:* the main button arrives a beat after the headline. *Animated:* the headline's key phrase reveals with scroll, then the buttons; see "One surface, two routes" below for a version where choosing a door changes the panel in place.

**When not.** If one action is clearly the goal, two equal buttons split attention. Then use one button and put the softer route as a text link.

### The closing scene

**What it is.** The last call and the footer merge into one full-screen scene. An image or illustration from the client's world fills the screen and carries the emotion; the ask sits in its quiet area; the footer is a pane across the bottom third, present but subordinate. One screen, one decision.

**Suits.** Brands with one strong picture and a short footer: a ferry line, a vineyard, a mountain hut, a climbing gym.

**Desktop.** Fix the composition to the viewport with an artboard unit capped so it stops growing on very large screens. Anchor the image so its focal point stays in frame (often bottom-right, slightly oversized). The footer pane can be frosted and tinted with a vertical gradient that warms and thickens toward the bottom, so it reads as the ground of the picture rather than a grey box. Text scrims follow aspect ratio, not width (see "Scrims by shape"). If the scene is moving footage that passes through light and dark, fixed UI over it (logo, nav, the ask's small labels) can use one difference or exclusion blend rule so it stays legible everywhere without restyling; check the button itself still meets contrast.

**Phone.** Drop the locked composition: stack the ask, the image and the footer in a normal scrolling column, and let the page scroll so legal text and socials are never clipped. Footer link columns go from three to two.

**Motion options.** *None:* still image. *Subtle:* entrance only: ask first, then the footer builds top to bottom. *Animated:* the image drifts a few percent as the scene scrolls into view, the footer pane rises from the bottom edge with scroll, and the ask's headline reveals line by line.

**When not.** Footers that must hold many links or long legal text. Then keep the closing scene and the footer separate (`sections/18-footer.md`).

### The product at the edge

**What it is.** The ask on one side, and a real screenshot or product shot cropped by the section edge, slightly tilted, bleeding off a corner. A line under the button removes the objections ("No install. No card.").

**Suits.** Software, apps and tools with a real interface; a stationery maker with a product that photographs well.

**Desktop.** Lay it out on an artboard unit from about 900px up; the product sits on its own plane behind the copy. Three planes work well: still text, the product bleeding off the edge, and one foreground element (a cursor, a notification, a hand) that overlaps both.

For a course, a tool or anything taught, one product view can show the guidance and the finished result side by side (the instruction panel beside what it produced), so the visitor sees both the help and the outcome at the moment of choosing. Use real screens and real results only; no income or outcome promises.

**Starting values (s18):** as a still record, both sides come from one recorded run, with the request, the date and what came back in `plan.md`, and nothing in it takes typing or focus. Give it 60–70% of the section's width; size the request column as text, about 14–20em of its own type (four to seven words a line), and keep the result at three-fifths of the frame or more, in full colour with the one hot spot, the request side in muted ink that still passes 4.5:1. At most three request rows, the asker's and the replies told apart by side and fill, each row capped at about four-fifths of the column. The frame is wide (about 3:2 to 16:9) and its shape fixed in the layout. It may lose up to about a tenth of its width to the side edge, and where the product or a foreground layer travels with scroll, check the cut at both ends of the travel and reserve space under the copy equal to the overlap. On a phone stack only where the guidance is itself what is sold; otherwise the result stands alone in an upright frame of about 4:5, with the request cut to one line above it or left to the caption.

**Phone.** Single column: ask first, product below, still bleeding off the side so it keeps its "there is more" hint. A side-by-side product view stacks guidance above result.

**Motion options.** *Subtle:* the product scales and untilts into place once. *Animated:* the product slides in from the corner with scroll progress, and its tilt flattens as the section centres.

**When not.** When the footer serves many pages with different asks, or when the product has no interface worth showing.

### The signed letter

**What it is.** For a person-led business, the page ends like a letter: a short paragraph in the first person, a handwritten signature, then two buttons. One of them can carry the founder's photo ("Talk to Priya"), so contact feels like talking to a person, not submitting to a firm.

**Suits.** Consultants, solicitors in small practices, tutors, therapists, one-person studios. The strongest form is a page written to **one named prospect**: a pitch page addressed to them, ending in the signature.

**Desktop.** A narrow column (about 440–600px) of body text at a comfortable size, generous spacing. The signature appears by a left-to-right clip wipe of a second or so, as if being written; mark it decorative and put the typed name below it.

**Phone.** The same column at full width with page gutters. Buttons stack.

**Motion options.** *Subtle:* the signature writes itself once when the section enters. *Animated:* the signature's wipe is tied to scroll progress through the section, so it finishes as the buttons arrive.

**When not.** Large firms where the founder will not be the contact. A letter to "you" with no name is just a long intro.

### The playground panel

**What it is.** A large, mostly empty panel with a big invitation. Moving over it leaves a short-lived trail of the client's real work (thumbnails of cakes, chairs, bouquets) that spawn at the pointer, tilt a little and fade. It is a last flash of the portfolio at the point of decision.

**Suits.** Makers and creative businesses with a deep body of work: an illustrator, a cake studio, a furniture workshop, a tattoo artist.

**Desktop.** Spawn at most one image every 80–120ms, random rotation within ±10°, each fading and shrinking over about a second, then removed. Cap the number alive at once.

**Phone.** Required, because the mouse version gives touch nothing. Either a finger drag leaves the same trail (with `touch-action: pan-y` so vertical scrolling still works), or the trail plays itself along a slow path while the panel is on screen. Tapping the panel's button still works on the first tap.

**Motion options.** Animated only. *Subtle* replaces the trail with a slow fan of three pieces behind the invitation. *Reduced motion:* a still arrangement of three or four pieces.

**When not.** Formal clients; heavy images that stutter; clients without a deep body of real work.

### The last item becomes the ask

**What it is.** A long gallery or catalogue ends, and the last item does not scroll away: a soft overlay in the page colour fades in behind it, the price or offer block lifts, and the action appears beside it.

**Suits.** A single-product shop, a course, a print edition, a ticketed event.

**Desktop.** Pin the final item for a short stretch (about one viewport). The overlay's opacity and the offer's rise both map to progress through that stretch.

**Phone.** The pin is shortened (half a viewport or less); the offer block sits under the item at full width.

**Motion options.** *Subtle:* no pin; the offer block rises once. *Animated:* the pinned version.

**When not.** Catalogues with no single thing to buy.

## Moves and moments

### Remove the last fear in one line

- **Move:** under the ask, one short line that answers the fear that stops the click: cost ("Free first visit"), commitment ("No contract"), effort ("Takes two minutes"), or what happens next ("We reply within a working day").
- **Why it works:** a visitor at the end of a page has already decided whether they want the thing. What remains is risk. Naming and removing it costs one line and moves more people than another benefit.
- **How to build it:** set it smaller than the button label, directly under or beside the button, never in a separate block. It must be true and in the client's words (`facts.json`). One line, ten words or fewer.
- **Phone:** directly under the button, centred with it.
- **Motion level:** none, subtle or animated; it arrives with the button, never after it.
- **When not to use it:** if there is no real reassurance to give. A vague line ("Hassle-free!") is worse than none.

### Say the floor before they ask

- **Move:** state what it involves plainly next to the ask: the starting price, the minimum engagement, the typical timeline. The same figure the page used earlier, repeated.
- **Why it works:** a visible floor filters out poor fits and reads as confidence. Repeating one number keeps the decision simple.
- **How to build it:** a short sentence of its own, in the voice of the page, not a badge. Same number as the pricing section, same wording.
- **Phone:** above the button.
- **Motion level:** any.
- **When not to use it:** when prices vary hugely by job, or when the client does not want a public price.

### One surface, two routes

- **Move:** when the closing section offers two routes (book a call, or see a short plan first), one panel holds both. Choosing a route changes the panel's content in place: the panel resizes to fit, and the new content slides in from the side of the chosen button.
- **Why it works:** a single persistent surface says "same place, new contents". The slide direction matches where the visitor pointed, so the mental map stays spatial. No panels flashing closed and open.
- **How to build it:** one container whose position, width and height animate together over roughly 0.4–0.6 seconds on an arrival (strong ease-out) curve. On the first open, snap the size and only fade in with a slight scale from just under full size; animate size only when switching. The outgoing content leaves a short distance toward the opposite side; the incoming starts on the entering side and moves to the centre while sharpening from a slight blur. Never transform the element that contains an absolutely positioned panel: it changes the panel's positioning.
- **Phone:** the two routes become a segmented control above the panel; switching cross-slides the content, the panel's height animates.
- **Motion level:** subtle or animated. Under reduced motion the size change is near-instant and blur is off.
- **When not to use it:** when the second route is just a link elsewhere. Then use two doors.

### Walk the eye to the field

- **Move:** the entrance or scroll moment ends on the action. The card's border draws, the headline rises, the reason fades in, then the field opens from its centre and the button settles last.
- **Why it works:** expanding the field from its centre makes the input the climax; the eye ends where the hand should go.
- **How to build it:** one sequence of 1–1.5 seconds, or the same steps mapped to scroll progress as the card crosses the middle of the viewport. Field width from 0 to full on an arrival curve; button scale from 0.95. Everything stays clickable as soon as it is visible (`MOTION.md`, choreography rule 4).
- **Phone:** the same order with shorter travel (roughly two thirds of desktop) and a slightly quicker tempo.
- **Motion level:** subtle (once) or animated (scroll-linked).
- **When not to use it:** when the action is two doors; there is no single climax.

### Keep the texture away from the words

- **Move:** a moving texture or image in the closing card is anchored to the side and corner away from the copy, at reduced opacity, and fades in only once it has loaded.
- **Why it works:** the ending gets energy without costing contrast. The text sits on calm ground.
- **How to build it:** a still plate first, then a short loop over it anchored right and bottom at about 70–85% opacity. Make the loop seamless in the edit (see `motion/ambient-and-loops.md`, the loop table). Check contrast against the brightest frame, not the average.
- **Phone:** the texture moves above or below the copy, never behind it.
- **Motion level:** subtle or animated. Reduced motion shows the still plate.
- **When not to use it:** serious clients, where a still plate is enough.

### Scrims by shape

- **Move:** when the closing scene is a cover-fitted image, set text scrims by the viewport's aspect ratio, not its width.
- **Why it works:** a cover-fitted image crops differently at each shape. On very wide screens the bright sky ends up behind the text; at ordinary shapes no scrim is needed. Aspect ratio tracks what is actually behind the words.
- **How to build it:** no scrim by default. Add a top scrim once the screen is clearly wider than 16:9 and strengthen it in a few steps as it widens; at the widest shapes, also move the image's focal position. Portrait gets its own fixed scrim. Fill the page background with the image's dominant colour so loading never flashes.
- **Phone:** portrait rule; usually the text is above the image in flow and needs no scrim.
- **Motion level:** none (it is layout).
- **When not to use it:** illustrations designed with clear text areas.

### A button with a face

- **Move:** on a person-led business, the main closing button carries a small round photo of the person the visitor will talk to.
- **Why it works:** contact feels like talking to someone. It answers "who will I get?" at the moment of acting.
- **How to build it:** a 28–36px circle inside the pill, before the label; the label names the person ("Talk to Ana"). The photo is real and current.
- **Phone:** same, at full width.
- **Motion level:** any; on hover the photo can scale slightly (fine pointer only).
- **When not to use it:** firms where the visitor will reach a team or a queue.

### A persistent ask on long pages

- **Move:** a small floating pill fixed at the bottom centre holds the monogram and the one action, so the next step is always in reach once the header has scrolled away.
- **Why it works:** a single persistent action in thumb reach; the monogram keeps the brand present.
- **How to build it:** 16–24px above the bottom edge plus `env(safe-area-inset-bottom)`; layered soft shadow; it hides while the closing section itself is in view so the ask is never shown twice.
- **Phone:** this is where it matters most. Check it never covers a focused field or the cookie banner.
- **Motion level:** subtle: it rises in after the hero leaves and sinks away over the closing section.
- **When not to use it:** short pages; pages where the nav already stays visible with the action in it.

### Scroll moment: the border draws as it arrives

- **Move:** the closing card's outline draws around the card as the card scrolls toward the centre; the field opens when the outline closes.
- **Why it works:** the drawing line says "this is the frame for the decision" and ends exactly at the field.
- **How to build it:** an SVG rectangle with rounded corners; stroke dash offset mapped from section progress (`MOTION.md` recipe B) between about 0.2 and 0.5; field width mapped from 0.5 to 0.6.
- **Phone:** the same, over a shorter stretch.
- **Motion level:** animated. Reduced motion: the card is drawn and open.
- **When not to use it:** cards with no visible border.

### Scroll moment: the words drift behind

- **Move:** two rows of very large, pale type (the client's own phrase, a place name, the product name) drift in opposite directions behind the closing card, moved by scroll rather than a timer.
- **Why it works:** opposite motion gives depth, and tying it to scroll means it moves only when the visitor does.
- **How to build it:** each row translates by section progress times a fixed distance, one positive and one negative. Low contrast (well under 3:1 against the ground) so the card stays the subject. Duplicate the words so the rows never show an end.
- **Phone:** one row, smaller.
- **Motion level:** animated. Reduced motion: rows still.
- **When not to use it:** when the words compete with a real headline.

### Scroll moment: the footer builds after the ask

- **Move:** in a merged closing scene, the ask arrives first; the footer assembles under it top to bottom as the visitor keeps scrolling: brand, tagline, link columns a beat apart, a divider drawing left to right, then legal and socials.
- **Why it works:** the order says "decide first, then the reference material", and the drawing divider marks the true end.
- **How to build it:** map each group to a slice of the remaining progress; if played as a sequence instead, stagger columns by under a tenth of a second. Shorten travel on phones.
- **Phone:** same order in a single column.
- **Motion level:** subtle or animated. Reduced motion: everything present.
- **When not to use it:** footers separated from the closing section.

### Scroll moment: the image opens in stripes

- **Move:** the closing image is revealed by a mask of parallel stripes that thicken until they join, at the moment the section settles in view, instead of fading in on entry.
- **Why it works:** the reveal has structure and direction, so the picture feels placed rather than switched on; it also lands when the visitor has stopped, so they see it happen.
- **How to build it:** a repeating stripe mask whose solid part grows from nothing to the full stripe pitch over a little under a second on an ease-out, then the mask is removed. Trigger it when scrolling has settled with the section in view, or map the stripe width to progress on an animated page. The image never scales during it. Supporting text follows after the image completes.
- **Phone:** wider stripes (fewer of them), same timing.
- **Motion level:** subtle (once) or animated (scroll-linked). Reduced motion: the image is simply there.
- **When not to use it:** busy photos with no clean edges, where the stripes look like a glitch.

## Content rules

- **The ask is the hero's ask.** Same verb, same label, same destination. Not "Get started" in the hero and "Let's talk" at the end.
- **The headline names the outcome or the next step,** in the client's words: "Bring us the bike, we'll call before we fix anything." Six to twelve words.
- **Reason: two lines at most,** 15–30 words. One idea.
- **Reassurance: one true line,** ten words or fewer.
- **No new proof here unless it is the strongest real proof** on the ladder (`STRUCTURE.md` §3). A customer count beside the field must be real, current and dated. If it isn't, leave it out.
- **The softer route leads somewhere real.**
- **Leave out:** a second feature list, a recap of the page, a logo wall, testimonials that the proof section already showed, "Ready to get started?" as a headline.

## How it turns into slop

- **The stock version:** a dark band, a large centred "Ready to transform your business?", a glowing gradient behind it, two pill buttons with arrows ("Get started", "Learn more"), and a fade-up as it enters. It could close any site.
- **Checks that catch it:**
  - Cover the logo. Could a competitor's page end with this section unchanged? Then it isn't from the client's world.
  - Does the headline ask a question? Rewrite it as a statement of the next step.
  - Are there two buttons of equal weight with no stated reason? Choose one.
  - Is there a number or logo near the button that the client can't prove? Remove it.
  - Does the moving texture sit behind the text? Move it or still it.
  - Is the closing ask labelled differently from the hero's? Make them the same.
  - Does the touch version exist for any pointer effect? If the panel does nothing on a phone, it isn't designed.
  - Does reduced motion stop loops and the drifting rows, not just the entrance?
