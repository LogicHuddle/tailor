# Features and services

This section answers the visitor's second question, **"Is it for me?"** (`STRUCTURE.md` §1), with the version they ask once the hero has landed: *what exactly do you do, and does it cover my case?* A clinic lists its treatments, a studio its services, a software tool its capabilities, a bakery its ranges. It has three jobs:

1. **Name every real offering**, and no more. The count is the client's count, not three because three looks tidy.
2. **Show each one doing its job** instead of describing it. A feature the visitor can see working needs fewer words than one they have to imagine.
3. **Make the items read as one family with separate identities**, so the visitor can tell them apart and remember them.

The default this section falls into is the row of three equal cards, each with an icon in a rounded tile, a two-word heading and a sentence of adjectives. Everything below is a way out of that.

Related files: Study: `studies/s15-claim-beside-basis.md` (limits on the rigid instrument card). Study: `studies/s18-show-the-work.md` (fragments of real output in cards, and cards that act out their claim). Study: `studies/s23-chapter-rail-one-stage.md` (dwell floors and the fill when words and stage change together).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A product whose features have a visible interface (software, a booking tool, an app) | **Demonstration cards** |
| A service firm with 3–6 lines of work that need words, not pictures (a law practice, a consultancy, an accountant) | **Spec-sheet rows** |
| Features that are ideas you can feel (coordination, approval, growth), on a page that wants play | **Toy cards** (three at most) |
| One strong photograph of the place or the work, and 3–6 services that all happen there (a dental clinic, a spa, a garage) | **Windows onto one photo** |
| Abstract capabilities with no screen to show (insight, reporting, protection) | **Gesture objects** |
| Many features, little room, and an audience that compares them | **Stepped tabs with a progress line** |
| A buyer who knows their pain better than your feature names | **Pain and fix columns** |
| A list of uses or audiences more than a list of features | **Short intro beside a long list** |
| Physical work you can film (logistics, construction, manufacturing, a kitchen) | **Film into a service strip** |
| A person or very small firm answering first-meeting questions | **One question per tile** |
| Three real, measured figures that *are* the product's value | **Instrument cards** (only with real figures) |

When two fit, pick the one whose shape says something true about the client. A firm whose services are separate departments suits rows; a product whose features are one workflow suits stepped tabs.

## Layouts

### Demonstration cards

**What it is.** Each card holds a small, frozen moment of the feature in use, drawn in the product's own interface vocabulary, with the title pinned to the bottom as a caption. The picture is the explanation; the title only names it. The strongest version freezes the moment *just before* the result: a pointer about to press a button, a suggestion chip about to be accepted, a file about to drop into a folder. The visitor completes the action in their head.

**Suits.** Software and tools; also any service with a visible artefact (an architect's drawing being marked up, a recipe card being scaled, a contract clause being flagged).

**Desktop.** Cards share one height, and each card pushes its title to the bottom edge, so titles line up across the row whatever the vignette above holds. The vignette fills most of the upper card, built from real markup sized in container units (`cqw`) so the whole card scales as one object (`README.md`, "Units decide everything"). Draw interface pieces as simplified shapes (pills, rows, a cursor) in the product's own colours and radii: they read as the product without being a screenshot.

**Phone.** One column. Keep the vignette at full card width rather than shrinking three cards side by side; a miniature interface at 110px wide reads as noise. Give the cards a fixed aspect so the row of titles doesn't jump.

**Motion.** *None:* the frozen moment carries it. *Subtle:* the vignette plays its one action once when the card is half in view, then holds the finished state. *Animated:* scroll scrubs the action (pointer travels, presses, result appears) across the card's pass through the viewport; reversible.

**When not.** Features with nothing visible (compliance, uptime). Never draw an interface the product doesn't have.

**Starting values (s18):** the picture takes 68–75% of the card's height and the caption the rest, with every title on one baseline measured from the card's bottom: under two-thirds the fragment's labels fall below reading size on a three-card row, over three-quarters there is no room for a title and two lines. A card's fragment holds three to five text elements (a heading, two or three rows and a state mark), enough to read as real work and few enough to read in about two seconds. Each fragment has a line in `plan.md` naming the real artefact it is drawn from and the `facts.json` entry for every value in it; a value with no entry is not drawn.

### Spec-sheet rows

**What it is.** One panel, one row per service: a short title, one line of what it is, separated by hairlines. No icons. It reads like a specification sheet or a fee schedule, which for many professional buyers is more credible than illustrated cards.

**Suits.** Consultancies, legal and financial services, agencies, trades. Any client whose buyers read carefully.

**Desktop.** A single column or a two-column grid of rows, 20px vertical padding per row, a 1px rule between rows (not after the last). An index number only if the services really are an ordered sequence (`README.md` principle 4); otherwise none. A small chevron that moves 2–4px right on hover tells the row is a link.

**Phone.** Already a list. Make each row a full-width tap target at least 44px tall, with the whole row clickable, not just the chevron.

**Motion.** *None:* hover and press only. *Subtle:* the rules draw in from the left as the panel enters, each row's text already present (one entrance per container, `MOTION.md` choreography 1). *Animated:* rows slide in column by column as the section scrolls, which explains grouping; or a clip wipe lays the list out top to bottom tied to scroll.

**When not.** When the service can only be understood by seeing it.

### Toy cards

**What it is.** Each card holds a small interactive metaphor for its feature, a thing the visitor can push and feel. Linked discs that spring back together when pulled apart (coordination). A chain of steps where touching one sends a pulse down the line (approval passing on). A curve with a dot that rides under the pointer and updates a readout (growth). The toy is the argument.

**Suits.** Products whose value is a behaviour rather than a screen; playful brands; also services (a moving company: boxes that stack when tapped; a tutor: a sentence that corrects itself when dragged).

**Desktop.** Two rows: two unequal cards (the wider one for the toy that needs room), then one full-width card. Three toys is the ceiling on a page; more compete. Each toy has an idle state that already explains it: the pulse repeats every second or two, the dot rests at a typical value, so the card makes its point before anyone touches it.

**Phone.** The pointer version doesn't exist. Each toy needs a touch version (`TOUCH.md` §2): drag works through pointer events; hover-only toys either respond to tap or are driven by scroll progress through the card. The idle state must still explain the idea.

**Motion.** Fits *animated* only. On *subtle*, keep the idle loop and drop the interaction; on *none*, show the toy's most explanatory frame as a still.

**When not.** Serious subjects where play undercuts trust; features that need words.

**Starting values (s18):** where a caption cites a real figure, the idle state rests on that figure, replacing the "typical value" default above. A quiet repeat runs at most three times, 1.2–1.6 s apart, after the card enters view and then stops, which keeps it under the five seconds that would need a pause control. The ceiling of three toys stays: in a set of four cards, the fourth acts on scroll or stays still.

### Windows onto one photo

**What it is.** Several cards share one large photograph, each showing its own part of the image at its true position, so the gaps between cards cut the picture like panes in a window. The visitor sees one scene and a structured layout at once.

**Suits.** A place-based service with one great photograph: a clinic's treatment room, a workshop, a hotel terrace, a vineyard.

**Desktop.** Give every card the same photo, sized to the whole section, and shift each card's copy of it by the card's own position inside the section, so the pieces line up. Measure those positions and remeasure whenever the layout changes. The photo is usually wider than the section, so keep one focal value (0 to 1) that decides which part of the overflow sits in view, with its own setting for phone and desktop. Keep the gaps narrow (a few pixels) so the eye joins the panes into one picture.

**Phone.** Cards stack, so the "one picture" reading is lost. Either set a second focal value so each stacked card still shows a sensible crop, or let a 2×2 grid of service tiles sit over the single photo, the selected tile near-opaque white, the rest translucent.

**Motion.** *Subtle:* the photo drifts a few pixels against scroll inside all windows at once (parallax as one image, kept small). *Animated:* windows open from slits to full size tied to scroll, so the photograph assembles as you arrive.

**When not.** Photographs with faces or a subject that the gaps would slice. A selected-tile state on tiles that aren't interactive is a lie.

### Gesture objects

**What it is.** Each capability gets a small object illustration, and each object performs one gesture that acts out the capability's verb: bars grow upward for growth, rings emit outward for signals, sheets slide and stack for reports. Different gestures also stop a row of equal cards reading as one stamp repeated.

**Suits.** Abstract services: data, insurance cover, compliance, legal protection (a shield closing), accounting (columns settling into a total).

**Desktop.** Draw the objects in the brand's line or light style, not as stock 3D. On dark grounds, light-on-black art composited with a screen blend and a soft radial mask lets only the glow show. One gesture per object, one timing family per card.

**Phone.** One column; the gesture is the same, run when the card is in view or scrubbed by scroll.

**Motion.** *Subtle:* each gesture runs once on entry, then holds the end state. *Animated:* the gesture is scroll-scrubbed and reversible, starting as the card crosses the lower third of the viewport. *None:* the end state of each gesture is the still.

**When not.** Subjects where the literal object matters more than a metaphor (food, property). Glowing objects read as technology; for a bakery or a law firm, draw warm line pictures instead.

### Stepped tabs with a progress line

**What it is.** A strip of tabs, one per feature, controlling a single media panel. The active tab carries a thin progress line that fills while it is shown; when it fills, the next tab takes over. Heading, sentence and image swap together.

**Suits.** Products with five to eight features of similar weight; also a service menu (a salon's treatments, a school's courses).

**Desktop.** One row of tabs with hairline dividers. The panel keeps one shared background and swaps only the content over it, which is cheap and coherent. Advance every 4–6s.

**Phone.** A 2×2 grid of tabs or a horizontal strip that scrolls, with the active tab kept in view.

**Motion.** Auto-advance counts as motion lasting more than 5 seconds, so it needs a visible pause control (`MOTION.md` principle 11). It stops on hover, on focus and for good after any manual choice. Under reduced motion, no auto-advance; tabs still work.

**Starting values (s23):** when the words and the stage change together, dwell 4–6 s measured from the marker's landing, high in the range because each step gives the eye two things to take in. Never under 3 s, and never under one and a half times the stage change, so the stage rests for longer than it moves. The fill is a thin line in or under the active item at a constant rate; it starts when the marker has landed, so it never runs during the change, stops where it is on a hold and continues from there, and starts from empty on any change.

**When not.** Content that must be read in order; that is how-it-works, not features.

### Pain and fix columns

**What it is.** Two parallel checklists flank a central picture: the left lists the visitor's current pains, the right lists what changes. The section names the problem before the feature.

**Suits.** Buyers who know their problem better than your vocabulary: a small business owner looking at bookkeeping, a landlord looking at property management.

**Desktop.** Three columns: pains, picture, outcomes. Each pain row lines up with its outcome row.

**Phone.** Interleave: pain, then its fix, as pairs, so the visitor never has to scroll back to match them.

**Motion.** *Animated:* as the section scrolls, each pain's cross turns into the matching tick on the other side, one row at a time. Under reduced motion, show both columns complete.

**When not.** When the pains would have to be invented. They must be the client's buyers' real complaints.

### Short intro beside a long list

**What it is.** A split section: a short text-only intro on the left (heading, one sentence), and the list of use cases on the right as plain rows or small cards. The intro stays put while the list scrolls past it.

**Suits.** Many uses or audiences (an events venue: weddings, conferences, wakes; a translation agency: languages and document types).

**Desktop.** The intro column sticky at around 30% of the width; the list column scrolls.

**Phone.** Intro on top, list below. No stickiness.

**Motion.** *None and subtle:* all rows at full ink. *Animated:* the row nearest the intro's baseline is at full ink, rows above and below dimmed to 40%, so the list reads like a reader's finger moving down it. Keep dimmed rows at 3:1 contrast or better.

**When not.** Three items. A split layout for three rows is empty.

### Film into a service strip

**What it is.** A pinned scene scrubs footage of the core job being done; the last frame leaves a calm band (a dark ground, an open sky) that becomes the stage for a horizontal strip of service cards. The visitor sees the work before reading the list.

**Suits.** Physical services with footage: logistics, building, farming, a brewery, a removals firm.

**Build.** A sticky full-screen scene on a tall track: two to three screens for the clip, plus as much as the strip needs to travel across. Scrub with the method in `MOTION.md` recipe E. Find where the calm band starts in the clip's last frame and turn that into one measured value that places everything else, so the cards always sit on the band. Each card's heading fills from transparent to ink as its left edge crosses the same point on screen, so every card reveals at one spot and the rhythm is steady.

**Phone.** Shorten the pin (`TOUCH.md` §3). Recrop the clip wider than the screen (around 150vw) so the subject stays centred, and move the band up to about a third of the screen height. The strip becomes a native horizontal scroll with `scroll-snap`, not a pinned pan.

**Motion.** *Animated* only. Reduced motion: the clip's final frame as a still, with the cards in a normal row.

**When not.** Nothing physical to film. Never fake footage.

### One question per tile

**What it is.** A bento grid where each tile answers exactly one question a new client asks: who you are, what you have done, which tools you use, how to reach you. The grid is a first meeting, not a feature list.

**Suits.** Freelancers, small studios, solo practitioners.

**Build.** Cells equal to the number of real answers; no empty cell. Vary at least two or three tiles visually (a photograph, a timeline, a map) so the grid isn't six text boxes. The first and last tiles can run full width, mirrored, to keep a four-tile bento from feeling like a grid of equals.

**Phone.** One column in the order of the questions.

**Motion.** *None:* the tiles as they are. *Subtle:* one entrance for the whole grid. *Animated:* each tile's content moves once in a way that fits its answer (the timeline draws, the map pans to the studio). Never a uniform fade per tile.

**When not.** Firms with more than a handful of people or services; the grid turns into a brochure. Use spec-sheet rows.

### Instrument cards

**What it is.** Three cards, each with a key figure set like a readout from a machine and a visual matched to what it measures: a gauge for speed, a filled window for capacity, a network of lit routes for reach.

**Suits.** Only when the figures are real, current and from `facts.json`: a hosting provider's measured uptime, a lab's turnaround time, a delivery firm's on-time rate.

**Build.** Treat each card as a rigid object designed at one reference size and scaled uniformly (one unit = card width ÷ reference width); only the number of cards per row changes. The figure can be drawn in dot-matrix glyphs (small circles from a 7-row bitmap, filled with `currentColor`) where the client's world is technical. Use `tabular-nums` for plain figures.

**Starting values (s15):** cap the unit at 1, so the card is never enlarged past its drawn size and its hairlines stay hairlines, and bound the card by the available height as well as by its share of the row, so a short window shrinks the cards instead of cutting them. A caption that would fall under 12px is the signal to put fewer cards in a row. Dot digits stand 28px tall or more, dots at 75–90% of the pitch.

**Phone.** Single column; cards keep their internal layout.

**Motion.** See "Resolving instrument" below. **When not:** warm human brands; any figure that isn't sourced. Without real numbers, this layout doesn't exist.

## Moves and moments

On an animated website this section gets a scroll-linked moment. The best ones make each item *do* what it says.

### The frozen moment, scrubbed

- **Move:** each feature is shown one beat before its result; scrolling through the card plays that beat and holds the result.
- **Why it works:** a frozen "about to happen" invites the visitor to finish the action; letting scroll finish it gives the satisfaction of cause and effect, under their control.
- **How to build it:** card progress from `MOTION.md` recipe B, mapped to a short window (0.25–0.65 of the card's pass) so the action finishes while the card is still fully in view. Animate only transforms and opacity inside the vignette: the pointer translates, the button takes a pressed scale of .97, the result fades and settles 8px. Hold the finished state for the rest of the pass.
- **Phone:** works unchanged; scroll is the input.
- **Motion level:** animated. Subtle plays it once on entry; none shows the finished frame.
- **When not to use it:** if the result has to be invented (a figure, a name). Show texture and placeholder lines instead (`LESSONS.md` #6).
- **Starting values (s18):** one hot spot per fragment, at the full accent, with sibling shapes in a tint of the same hue at 55–70%: paler and they stop reading as the same kind of thing, stronger and the hot spot is no longer found first. Text siblings still pass 4.5:1, quietened by weight and muted ink, never by opacity alone. In a first-screen entrance the hot spot lights in the last fifth of the card's move (`MOTION.md` choreography 9), a change of colour, not a second entrance; below the first screen it goes from sibling strength to full as the card travels from the lower third of the screen to the middle, and back on the way up.

### One gesture per item

- **Move:** each item's picture moves with a verb that matches the item's meaning (grow, emit, stack, close, connect), and no two items share a verb.
- **Why it works:** the motion is the explanation, and varied gestures keep a row of equal cards from looking stamped.
- **How to build it:** pop from about 70–80% scale (never from 0, `MOTION.md`), grow with `scaleY` from the base, slide-and-stack with 8–16px offsets, wipe with `clip-path: inset()`. One gesture per card, 500–800ms if timed, or scrubbed across 0.3 of the card's pass.
- **Phone:** the same, scroll-driven.
- **Motion level:** subtle (once) or animated (scrubbed).
- **When not to use it:** when the items have no verbs that differ.
- **Starting values (s18):** whatever moves, the gesture finishes at the card's own hot spot or leads the eye to it, so emphasis and explanation are one place. A timed gesture starts only once the card is at rest: on a card still arriving or being scrolled into place it reads as part of the entrance and explains nothing. A scrubbed gesture is exempt, since the scroll is its clock.

### Same shape, separate identities

- **Move:** every card shares size, structure and a neutral lower half; each gets its own colour at the top, taken from one ramp of the brand's hue or from a small set of real product colours.
- **Why it works:** the shared bottom keeps titles consistent and scannable; the different tops make each card memorable.
- **How to build it:** a radial glow anchored at the top centre of each card, strongest at the top edge and gone by a little past the middle, where the shared surface takes over. With a single-accent brand, vary lightness of that one hue (OKLCH L ±0.08) rather than adding hues. Alternatively vary the *internal* placement: one card's picture left, the next centred, the next right.
- **Phone:** unchanged.
- **Motion level:** any. On animated, the glow brightens from 40% to full as each card reaches the middle of the screen.
- **When not to use it:** strict single-accent brands that forbid tints; then vary placement instead.

### Resolving instrument

- **Move:** each card resolves like a display warming up: the card starts half-visible, the title unclips, the picture opens out of a partial clip, the figure sharpens from a slight blur, the caption and button settle last.
- **Why it works:** starting at about 50% opacity means the composition is never empty; blur-to-sharp on a number reads as an instrument locking on.
- **How to build it:** each card starts at about half opacity. Inside it, run the parts in this order, roughly 0.15s apart: title, picture (its clip opening in a way that suits it: upward for a gauge, outward from the edges for a panel, out from a centre line for a network), figure (a blur of 2–3px clearing to sharp), caption, button. On an animated website, map the same order to scroll progress instead of time. Hide the start state with a class set before first paint and remove it when the sequence ends, with a failsafe of about 3s, so nothing stays hidden if script fails.
- **Phone:** give all cards one shared start so later cards don't wait.
- **Motion level:** subtle or animated.
- **When not to use it:** below-the-fold content on a timed version; invented figures, always.

### The heading that fills at one spot

- **Move:** in a horizontal strip of services, each card's heading fills with ink as its left edge crosses the same point on screen.
- **Why it works:** the reveal is tied to position, not a timer, so every card lands at the same place and the rhythm is steady whatever the scroll speed.
- **How to build it:** a gradient-clipped text fill (transparent → accent → ink) whose position follows the card's left edge as a fraction of the viewport width, allowed to run a little past both ends so the fill starts before the card enters and finishes after the reveal point. Short headings only; mid-sweep gradient text is hard to read.
- **Phone:** in a native horizontal scroll, the same maths works against the scroller's width.
- **Motion level:** animated.
- **When not to use it:** body text.

### A title the subject passes behind

- **Move:** a huge pale word sits over footage shot on a near-white background, and the filmed subject appears to pass in front of it.
- **Why it works:** darken blending keeps whichever pixel is darker, so the pale letters show only on the white and the darker subject always wins. Depth with no masking work.
- **How to build it:** set the letters just lighter than the subject's lightest area; move them horizontally at a different rate from the cards for parallax.
- **Phone:** reduce the word size so at least the first letters stay readable.
- **Motion level:** subtle or animated.
- **When not to use it:** footage without a flat, near-white ground, or with very light areas in the subject.

### Pain crosses to fix

- **Move:** in pain and fix columns, each pain's cross becomes the matching tick as the row reaches the middle of the screen.
- **Why it works:** the change is the promise, shown one item at a time.
- **How to build it:** one progress window per row (row index ÷ row count, width 0.2); the cross rotates 45° and recolours from muted ink to accent; a line draws from pain to fix across the centre picture.
- **Phone:** interleaved pairs; the line becomes a short down-arrow between them.
- **Motion level:** animated; subtle shows ticks only.
- **When not to use it:** when the fixes are claims the client can't back; a tick promises an outcome.

### Rows by column, lists by wipe

- **Move:** for spec-sheet rows and long lists, the content arrives in groups that match its real structure: by column for a grid of services, by clip wipe for a list.
- **Why it works:** the motion says "these belong together" (`MOTION.md` 6b).
- **How to build it:** one entrance for the panel; inside, row groups take scroll windows of 0.15 with gaps that shrink down the list (`MOTION.md` choreography 2).
- **Phone:** one column, so group by row.
- **Motion level:** subtle or animated.
- **When not to use it:** short lists of three or four; one entrance for the panel is enough.

### Service chips at the edge

- **Move:** a small, slow, edge-faded ticker of service names above or beside a heading, for a firm with too many services to list in full on the home page.
- **Why it works:** peripheral motion suggests range while the centre stays calm.
- **How to build it:** two copies of the row translating 0 to −100% over 24–40s, linear; 6rem fades at both ends in the ground colour. Pause control and reduced-motion stop (`MOTION.md` principle 11).
- **Phone:** the same, slower.
- **Motion level:** subtle.
- **When not to use it:** if the chips are links people need to click; moving targets are hard to hit. It is a supplement to a real services list, not a replacement.

## Content rules

- **Count:** as many items as the client offers. Three is a coincidence, not a rule. More than eight, group them and show the groups.
- **Each item:** a name in the client's words (`LESSONS.md` #5), one claim, and a body of 25 words or fewer. One section may run longer if one service needs it.
- **Headings name the thing.** "Implants in one visit" beats "Advanced solutions".
- **Interface vignettes** use the product's real vocabulary (its real labels, its real flow). Text inside them is placeholder lines or the product's genuine copy; no invented figures, file names or customers.
- **Figures** only from `facts.json`, with their units and dates.
- **Leave out:** icons in rounded tiles above headings; a feature that the client can't name a buyer for; adjectives standing in for facts (`COPY.md` §2); "and more" cards.
- **Every feature has a route on:** a link to its detail, a booking, or the one action.
- **Starting values (s18):** a fragment is the client's real output. Third-party names, addresses and amounts the client may not publish become placeholder lines of the same length; removing is allowed, replacing with a made-up value is not. If that texture would cover the hot spot, choose another fragment.

## How it turns into slop

The stock version: an eyebrow in tracked capitals, a heading like "Everything you need", three equal cards each with an icon in a soft-tinted rounded square, a bold two-word title and a sentence of "seamless, powerful, intuitive", fading up one after another as they scroll into view. Sometimes a fourth card says "And more".

Checks:
- **Could a competitor's logo go on it?** If the cards would work for any firm in the category, they say nothing.
- **Count the icon tiles.** An icon in a rounded tile above every heading is the tell. Replace with a demonstration, a gesture or nothing.
- **Equal everything.** Same height, same word count, same icon size, same fade: perfect evenness reads as generated (`COPY.md` §1).
- **Fade-up stagger on scroll entry** is the stock reveal (`MOTION.md` principle 6). The motion must say what the item does.
- **Bento with an empty cell, or six text-only cells.** Cells equal items; at least two or three cells carry a real picture.
- **Gradient text** on titles or a gradient-filled "key word" in every card: legibility drops and it is a default.
- **Invented metrics in instrument cards or vignettes.** If the number isn't in `facts.json`, it isn't on the page.
- **Auto-advancing tabs with no pause.** Fails WCAG 2.2.2 and fights the reader.
- **Toys everywhere.** More than three interactive cards on a page compete; one or two is usually the right number.
