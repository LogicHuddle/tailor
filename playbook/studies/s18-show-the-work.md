# s18: Show the work, not a screenshot: fragments of real output as the argument, and cards that act out their claim

## 1. The idea

The visitor believes a claim because a readable piece of the client's real output is sitting beside it, with the eye sent to the one spot where the value shows, so the proof is seen before the sentence is read.

## 2. How the parts fit

There are six parts, and each does one job for that idea.

- **The fragment** is a small piece of something the client really produced: one result, one page, one state of a real screen, one finished item from a kit. It is cut out of the whole at a size where its words can be read.
- **The hot spot** is the single place inside the fragment that carries full colour. Everything else in the fragment is quieter, so the eye lands on the moment of value without being told.
- **The caption** is the claim: a short title and one line, in a fixed strip under the fragment. It names what the picture has already shown.
- **The cut** is where the frame (a card edge, a coloured ground, the bottom of the screen) slices the fragment. It says the fragment is part of something larger and real.
- **The act** is what a card does when it is pointed at, focused or scrolled into view: one short behaviour that performs the claim's verb and then returns to rest.
- **The record** is a line in the plan for every fragment: which real artefact it came from and which facts its values are. It is invisible on the page and holds the whole move up.

What breaks when a part is missing. Without a real fragment the card is an illustration, and one invented figure in it turns proof into a false claim. Without the hot spot the fragment is a small screenshot: the eye wanders and leaves. Without the fixed caption strip, a row of cards stops reading as a set and the titles jump. Without the cut the fragment reads as a finished ornament, not a piece of working output. Without the act a row of equal cards looks stamped; with an act that has nothing to do with the claim it looks decorated. Without the record nobody can say, a month later, whether the number in the card is true.

The move comes in two placements, and several choices below depend on which one a section is in:

- **Lead fragment:** one to three fragments in the first screen, standing where a product screenshot would have gone.
- **Card set:** two to four cards in a features or services section, each with its own fragment and its own act. At most three of those acts are driven by the pointer, the cap "Toy cards" sets in `sections/07-features-and-services.md`; a fourth card acts on scroll or stays still.

A lead fragment has two special forms, each with its own craft in section 4:

- **Paired fragment:** the request and what came back, in one frame. For a client whose value is how little has to be asked. Without the request the result is a picture with no cause; without one recorded run behind the two sides, the pairing claims a cause that never happened.
- **Result card:** one figure, its change and a small series, which may end in a projected part. Without the series the figure is an announcement; with a projected part that is not labelled, an estimate is passed off as a record.

## 3. Decisions

| Decision | Why it works |
|---|---|
| Every fragment is the client's real output, and where it came from is written down before it is drawn | Proof only works if it survives a question. A visitor, or the client's own customer, may recognise the artefact; a real one confirms the claim and an invented one cancels every other claim on the page. The record is what lets a later edit stay honest. |
| Show a fragment, never the whole thing shrunk | A whole screen or page scaled to fit a card puts its words under reading size, so it is seen as texture and trusted as nothing. A piece at reading size is read, and reading is what turns a picture into evidence. |
| The fragment shows a result, or the instant before one, not the tools around it | Menus, sidebars and toolbars say "there is software" or "there is a process". A finished result says what the visitor will have afterwards, which is the only thing they are buying. |
| One hot spot per fragment, in the accent at full strength, with its siblings pale | Attention goes to the largest difference in a field. One saturated element among tinted ones is found in a glance and tells the visitor which part of the fragment is the point. Two hot spots halve each other. |
| The picture takes most of the card and the caption takes a fixed strip at the bottom | Size is the hierarchy: the evidence is larger than the claim. A fixed split also puts every title on one line across the set, so the set scans as a list and the fragments are compared like with like. |
| The frame cuts the fragment through something that repeats | A cut through a third row of a list is read as "it goes on". A cut through a title, a figure or a button is read as a fault, and hides content. The cut is cheap depth and an honest sign of more. |
| The fragment is drawn in the page's own type and tokens, or cropped from the real image; never pasted in as a soft screenshot | A redrawn fragment stays sharp at every size and sits in the page's light, so it reads as part of the argument. Transcribing real content into the page's type changes the rendering, not the facts. |
| The accent means "look here"; state has its own colour roles; a projected value has its own form and the word for it | If the accent is also "done" or "up", the visitor can't tell emphasis from status. Separate roles keep one meaning per colour, and state also carries a shape (a tick, a query mark) so it doesn't depend on colour. A projection is a third meaning. Drawn like a measured value it is a false record; drawn only paler it reads as switched off. A change of form plus the word says "estimate" to every visitor, including one who can't separate the tones. |
| Where the value is how little was asked, the request stands beside what came back, with the result larger and in full colour | `studies/s24-working-surface-hero.md` gives why request beside result convinces. Here the difference in size and colour says which side is being sold, and one recorded run keeps the pairing a statement of fact. |
| Each card's act ends on, or points to, that card's own hot spot | `sections/07-features-and-services.md`, "One gesture per item", gives the reason for a different verb per card. This study adds where the verb lands: whatever moves, the act finishes at the hot spot or leads the eye to it. Emphasis and explanation are then one place, so the eye that was sent there is the eye that sees the act. |
| The rest state is the truth, and an act started by pointer or focus returns to it | The visitor who never hovers, the phone visitor and the reduced-motion visitor see only the rest state, so it must carry the full claim. An act that leaves a different value on screen has changed the evidence. The exception is the frozen moment in `sections/07-features-and-services.md` ("Demonstration cards", "The frozen moment, scrubbed"): played once or scrubbed, it holds its finished state, and that finished state is then the truth and must itself be real output. |
| In a first screen the fragment arrives last, and on a tall screen the proof grows before the empty ground does; in a first-screen set, the card that shows the core output settles first | Arriving last, a lead fragment is what the eye ends on after the headline. Extra height that goes into the fragment makes the evidence easier to read; extra height left as ground only moves the evidence further from the claim. Within a set, order states rank: the first card to settle is read as the centre of the offer, and the others as following from it. |

## 4. Craft

All values are starting points. Each carries what it does, so it can be moved with a reason.

### Choosing and recording the fragment

- **Where fragments come from.** A real result the client delivered (a page of a report, a marked-up drawing, a corrected paragraph, a finished plan), a real state of the client's product, a real item from a kit, photographed. Take it from material the client supplied or published. If the client has no output that can be shown, this move is not available: write `none fits` and use another.
- **One line in `plan.md` per fragment:** the artefact it is drawn from, the part used, and the `facts.json` entry for every number, name and date in it. A value with no entry is not drawn.
- **Private detail becomes texture.** Third-party names, addresses and amounts the client may not publish are replaced by placeholder lines of the same length (`LESSONS.md` #6). Removing is allowed; replacing with a made-up value is not. If texture would cover the hot spot itself, choose a different fragment.
- **How much to keep.** Five to nine text elements in a lead fragment, three to five in a card. That is a heading, two or three rows and a state mark for each: enough to be read as real work, few enough to be read in about two seconds. Past nine it turns back into a screenshot.
- **Context to keep.** At most one piece of surround that says where the fragment lives (a title strip, a tab row with the current tab marked, the edge of a page). It anchors the fragment in the real thing. Controls that don't work are drawn as part of the picture and cannot take focus.
- **Result or instant before.** Show the result when the output is the value (a summary, a sorted list, a plan). Show the instant before when the value is how little the visitor has to do: the request filled in and the one control about to be used. `sections/07-features-and-services.md` covers the frozen moment; this study adds only where the eye goes inside it.

### Frame and units

- **Card split: picture 68–75% of card height, caption 25–32%.** Under two-thirds the fragment's labels fall below reading size on a three-card row; over three-quarters there is no room for a title and two lines. Use the high end for a title plus one line.
- **Card shape: upright, about 3:4 to 4:5.** With the split above this leaves the picture panel close to square, which holds a list, a chart or a page corner equally well. Three such cards across a laptop screen, each about a quarter of its width, stand roughly half its height, which leaves room for a heading above them in one view.
- **The panel is a window in the card.** Inset it from the sides and top by 3–4% of the card's width, which is 8–14px on a card of common size: under about 8px the gap reads as a misalignment, not a frame. Give it a corner radius smaller than the card's by about the inset, so the corners stay concentric. A panel that runs to the card's edge reads as a background.
- **One scale per fragment.** The hot spot, the cut and the pointer only stay where they were placed if nothing inside the fragment reflows. So draw the fragment once at a reference width, work out one scale factor from the panel's current width, and size everything inside by that factor. The cost is that a fragment scaled as a picture ignores the visitor's text-size setting. Pay it back two ways: the caption states the claim in full as ordinary text, and the switch to the flowing phone drawing (section 5) is set in em, so raising the browser's text size brings in the real-text version on any screen.
- **A floor for words.** `sections/04-hero-interactive-and-try-it.md` sets interface text in a miniature at 11–13px; hold the same floor here. This study adds what to do at the floor: change the layout (fewer columns, or the phone drawing), never shrink further, and never squeeze letters sideways to make a line fit.
- **Shared bounds for the set.** Every card takes the same split, the same panel inset and the same title baseline, measured from the card's bottom edge. Titles sit on one line; body lines are written to the same count (one or two) so no card's caption pushes its picture.
- **Lead fragment size.** At the design size, 40–45% of the stage width. A window taller than the design has height that would otherwise be empty ground, and the fragment is the one thing on the screen that reads better larger: scale it up into that height until its planned cut is reached. Stop at about one and a half times its design size, where its 11–13px labels reach body size and it stops looking like a piece of something. What height remains is shared between the space above the headline and the space above the fragment, slightly more above, so the copy keeps its optical centre.
- **A group of fragments on one ground.** Two or three small fragments on one shared surface. Each shows one action or one result. A group suits a client whose work is several distinct things; a single fragment suits one clear result.
- **Between one column and three across** (roughly 600–900px wide): two across, with the lead card first on a full-width row of its own, picture beside caption. Three cards in two columns otherwise leave one stranded at half width, which reads as a leftover; giving the full row to the lead card turns the odd count into rank.
- **Fitting real images.** A photographed fragment (a page, a finished item) is cropped by position, not squashed: set a focal point on the hot spot and let the frame cover-crop around it, with separate focal values for wide and upright frames.
- **Redrawing on resize.** Anything drawn to a canvas is sized for the screen's pixel density and redrawn when its box changes, or the one sharp thing on the page goes soft after a rotate.

### A paired fragment: the request beside what came back

`sections/17-closing-cta.md` ("The product at the edge") says when to show guidance and result in one view. `studies/s24-working-surface-hero.md` covers a real tool the visitor can use. This is the still record between them.

- **One recorded run.** `plan.md` holds the request as it was made, the date, and what came back, as `studies/s24-working-surface-hero.md` asks of its example. For something taught, the guidance is real material and the result is a real piece made by following it. The pairing promises nothing about the visitor's own outcome.
- **A record, not a tool.** Nothing in it takes typing or focus. A field that accepts words and answers with a stored line is a fake control (`sections/04-hero-interactive-and-try-it.md`, "Content rules"). If the visitor should type, the hero is s24's and must be wired.
- **Size: 60–70% of the section's width** at the design size, the range `sections/04-hero-interactive-and-try-it.md` gives a working panel, not the 40–45% of a single fragment. The frame holds two panes, and at this width the result pane alone comes to about the single fragment's size, so its words stay readable.
- **The request column is sized as text: about 14–20em of the fragment's own type,** which gives lines of four to seven words. Narrower and each row breaks into a ladder of short lines; wider and it takes room from the result. The result has the rest, and never less than three-fifths of the frame, since size is rank.
- **Tone.** The request side is the quiet sibling, in muted ink that still passes 4.5:1. The result is in full colour and holds the one hot spot.
- **Two voices told apart by side and fill.** The asker's rows sit to one side on the stronger fill, replies to the other on a quieter one. Cap a row at about four-fifths of the column so the offset shows. Hue alone would fail a visitor who can't separate the two.
- **At most three request rows:** one request and one or two replies. They count toward the fragment's nine text elements; the result has the rest.
- **Frame shape.** Wide, about 3:2 to 16:9, where both panes show, so the result keeps the proportions of the real thing. The frame's shape is fixed in the layout, so nothing jumps when its picture loads.
- **A picture or clip inside the result.** Its ground is set to the picture's dominant tone, with a poster frame, so loading never shows a blank hole. Use a still, or one play that ends on the still. A loop would need the pause control of `MOTION.md` principle 11, and a fragment has no room for one.
- **At a section edge.** It may lose up to about a tenth of its width to the side edge, and a foreground layer may cross its base (the three planes in `sections/17-closing-cta.md`). Both are cuts and follow "The cut" below. If either layer travels with scroll, check the cut at both ends of the travel, and reserve space under the copy equal to the overlap so the action is never covered.

### A result card, and a projected part

The readout look (quiet decimals, paler future bars) is in `styles/dark-precision-saas.md`, "Numbers as readouts". This study adds what makes it honest and readable in any style.

- **Three parts:** one figure, its change, and a small series. The figure is the hot spot. Every value has its unit, period and date in `facts.json` (`sections/14-stats-and-numbers.md`, "Content rules").
- **Width about a quarter to a third of the stage** at the design size, narrower than other lead fragments. It holds three things; wider, its figure reaches headline size and competes with the headline.
- **The figure.** Whole units at full ink. Minor units that carry nothing are left out; those that matter are quieter but still pass 4.5:1, by muted ink and not by opacity, so the size of the amount registers before its precision.
- **The change sits on one line with what it is measured against:** the period and the earlier value, in words. A percentage with no base can't be checked (`studies/s15-claim-beside-basis.md`).
- **The series is a shape, with no values on its bars.** About 20–30 bars, each four to six times as wide as its gap, the gap at least one whole device pixel. Under about 12 the bars are few enough to need their values, so use s15's labelled five to seven; past about 30 the bars thin to stripes on a card this wide. The baseline follows `sections/14-stats-and-numbers.md` ("The chart that climbs"), and the shortest real value still stands 3px tall, or it reads as a missing reading; a true zero shows no bar, only the baseline.
- **Axis labels come from the series' own record:** four or five, each distinct, each under the item it names, at the 12px floor of `TOUCH.md` or above. Faint vertical rules at the labels tie each to its bars.
- **Bottom padding one step less than the side padding.** The labels' own line height already separates bars from edge; equal padding looks bottom-heavy.
- **A projected part is the client's own projection,** with its source, method and date in `plan.md` and its values in `facts.json`. With none, the series ends at the last measured value. Paling a few bars to suggest foresight is an invented figure.
- **Share: no more than the last fifth, and three items or more.** Fewer reads as a fault in one bar; more and the card is a forecast, not evidence.
- **Form and tone both change:** outlined or hatched against filled, at 3:1 or better against the card, the floor s15 sets for the part still to come. A bar that is only paler reads as disabled or still loading, and is lost on a poor screen.
- **The word.** "Projected", or the client's own term, is set at the join, and the labels under that stretch take the same quieter ink at 4.5:1. A gap of twice the normal one marks the join, since "now" is the line the visitor needs to find. The description for assistive technology says where measured ends and projected begins.
- **Measured values only** feed the figure and its change, and the hot spot never sits on a projected item. Emphasis on an estimate presents it as fact.
- **Growing once.** In a first screen the series rises after the card is at rest, as one sweep and not one delay per bar: a single progress value runs along the time axis, earliest first and the projected stretch last, and each bar rises as it passes. The sweep takes 0.6–1.0 s on the hero ease-out, inside the scene range of `MOTION.md` principle 9, whatever the count. It plays once and never repeats. Below the first screen the bars are there.

### The hot spot

- **Strength.** The hot element at the full accent; sibling shapes in a tint of the same hue at 55–70% opacity. Paler than that and they stop reading as the same kind of thing; stronger and the hot spot is no longer found first. Pale siblings still have to pass: 4.5:1 for any sibling that is text, 3:1 for a shape that carries meaning. Quieten text by weight and muted ink, never by opacity alone, and measure the result.
- **A ranking is the exception.** When the output is an ordered or sorted set, grade it: the first item hot, then three or four even steps down in brightness to the last, every step still passing the floors above. Order is then read without a legend, and no second hue is needed.
- **Size.** It may be 5–10% larger than its siblings, or carry its figure in a small label. Size and colour together are found faster than colour alone, and still hold for a visitor who can't separate the hues.
- **Place.** Off the centre line, in the middle or upper part of the panel, at least a tenth of the panel's height clear of the cut. Low hot spots compete with the title; cut ones are lost on short screens.
- **Light.** A soft glow in the accent, no wider than about a tenth of the element, at a quarter strength. It lifts the element off pale siblings without turning the fragment into a neon sign.
- **A drawn pointer, only where the real thing is used with one.** Its tip rests on the lower-right quarter of the control it is about to use, so the label stays readable. Width 4–6% of the panel. It has to read over the accent and over a white surface at once, so it needs a dark fill with a light edge all the way round; a short shadow under it says it floats above the picture and is not part of it. It is hidden from assistive technology.
- **State marks.** Done, open, waiting: each a filled circle with its own sign inside, 1.2–1.4 times the row's cap height, so state is read down the left edge as a column. Change is shown as the fact it is: a rise in the positive role, a fall in a neutral or the alert role. Never recolour a fall to look kinder.
- **Emphasis inside text.** If the output is prose, the hot spot is one phrase at heavier weight or on a tinted mark. Keep contrast at 4.5:1; a gradient through words fails that in its pale stretch.

### Ground and shadow

- **A card on a page.** Two shadows: a wide one (blur about 4% of card width, opacity near 0.1) and a tight one (a third of that blur, opacity 0.03–0.04), offset down. Tint them toward the page's temperature, warm on a warm ground, never neutral grey beside a coloured accent (`studies/s01-variant-stage-retint.md` gives the reason).
- **A fragment on a coloured ground or a picture.** A narrow light rim separates its edge, and a long soft shadow in a deep shade of the ground's hue at 8–12% seats it. The rim does the work on a busy ground, the shadow on a flat one.
- **The border.** A hairline in a pale tint of the accent, not grey: it ties the card to its own hot spot.
- **Family and identity.** The cards share the lower half and differ at the top; see "Same shape, separate identities" in `sections/07-features-and-services.md`.

### The cut

- **Lead fragment:** the bottom of its ground or of the screen removes 10–20% of its height. Less looks like a misfit; more starts to hide rows the visitor needs.
- **Card set:** cards may stand 8–12% taller than the row that clips them, when the caption sits above the picture or well clear of the bottom. Otherwise cut the fragment inside its own panel instead.
- **Where the line falls:** through the second or third repeat of a row, or through empty ground. Never through the hot spot, a title, a figure, a control or the caption.
- **Sides.** A chain longer than the card can be shown already under way: let a side edge take part of an end item, so the card is a view onto the chain and not a container for it. The item the edge takes is never the one the caption names.

### The act

`motion/micro-interactions.md` technique 14 gives three mechanisms (swell, ticking, spread). This study adds how to choose, start, stop and tell the truth.

- **Choose by the claim's verb, and end at the hot spot.** Whatever the mechanism, its last frame lights or points to the hot spot. Grows: something rises from its base. Keeps watch: values refresh. Adapts or covers: a strip opens to fill. Passes on: a pulse travels a line to the next step. Finds: a marker rides a series under the pointer. If two claims share a verb, one of them takes a still fragment; a repeated act is worse than none.
- **Values shown during an act are real.** A refreshing value steps through recorded readings from `facts.json`, in order, and rests on the one the caption cites. With no recorded series, use a mechanism without numbers. A marker riding a curve reads the real series at that point, and its range is the real range.
- **Start after a short rest.** Begin 60–100 ms after the pointer enters, so a pointer crossing the row on its way elsewhere doesn't fire every card. The card's border or lift answers in the first frame; only the act waits.
- **Arrive slowly, leave quickly.** The act takes 0.4–0.8 s on a strong ease-out, long enough to be seen as an event. Leaving restores the rest state in 150–250 ms. A visitor who has moved on should not watch a card finish.
- **Refresh rate and steady widths** are in `motion/micro-interactions.md` technique 14. This study adds one thing: the last value written is always the cited one, whatever interrupted the run.
- **A follower with lag.** A label that trails the pointer eases toward it with a time constant of 0.12–0.2 s and returns to a home position beside the hot spot when the pointer leaves. A marker on a series tracks the pointer's horizontal position directly and settles back to its resting value in 0.3–0.4 s.
- **One run at a time.** Each act takes a run number. Every timer and delayed step checks its number before it writes, so a late step from an abandoned hover cannot land on a card at rest. Leaving, losing focus and the tab being hidden each cancel the run and restore the rest state.
- **Idle.** The rest state explains the claim with nothing moving. A quiet repeat (a pulse along one line every 1.2–1.6 s) may run three times after the card enters view and then stops, which keeps it under the five seconds that would need a pause control (`MOTION.md` principle 11).
- **After the card settles.** A timed act (started by pointer, by focus, or played once in view) does not start while a card is still arriving or still being scrolled into place: on a moving card it reads as part of the entrance and explains nothing. A scrubbed act is exempt, since the scroll is its clock.
- **Keyboard.** A card takes focus only when it leads somewhere; the act then runs on focus as it does on hover. A card that leads nowhere is not made focusable for the sake of its act: it plays once, at rest in view.
- **Live marks** next to anything that is not live are left out (`motion/micro-interactions.md` technique 17).

### Entrance

- **Only a set in the first screen has an entrance.** One per card (`MOTION.md` choreography 1), on the hero timing of principle 6: 0.5–0.6 s on a strong ease-out, with a rise of 10–20px. Under 10px a card's move is not seen; over 20px a large surface reads as sliding in, not settling.
- **Below the first screen the cards are simply there** (`MOTION.md` principle 6). The scroll-linked moment is the hot spot: it goes from sibling strength to full as the card travels from the lower third of the screen to the middle, and back if the visitor scrolls back. Or it is the card's act, where the act can be scrubbed.
- **In the first screen the hot spot lights last,** in the final fifth of the card's move (choreography 9). The eye is drawn to the last thing to change, and that should be the point of the card.
- **Order in a row:** the lead card, then its neighbours one step later (100–150 ms, principle 6), nearest first. Take the order from where the cards actually sit when the entrance starts, since the row may have wrapped: in one row, lead then neighbours; wrapped or stacked, reading order. From the third card on, every remaining card starts with the third: a set is at most four cards, so the last one never waits a third step and the whole set has settled before the headline has been read.
- **A lead fragment** is the last step of the page-load sequence, after headline and action. Give it about twice the travel of the text. A large object moved the same few pixels as a line of type appears not to move at all, and the proof should be seen to arrive.
- **Never clip the shadowed surface.** A clip removes everything outside the card's box, and its shadow lies outside the box. Put entrance offsets on a different property from the one that scales or centres the fragment (`studies/s01-variant-stage-retint.md`, "Intro").
- **A compact card may settle by scale instead of a rise:** from about 0.94–0.96 to full size. Beside lines of text that rise, a small card rising the same way reads as one more line; a change of scale marks it as an object. Below about 0.9 it reads as zooming in.
- **A paired fragment arrives cause first.** Request rows land in reading order, one step apart (100–150 ms), each rising 10–14px, because they are small. The result comes last and may play its own real arrival once. Below the first screen the rows are simply there, and the scroll-linked moment is the result going from sibling strength to full.
- **Failsafe.** The hidden start state hangs on a marker the script sets before first paint. It is removed after about 3 s whatever happens, and at once if any step throws. An entrance written without script has no marker to remove, so its hidden start belongs to the animation itself, inside a query for motion being allowed, and is never a standing style: where the animation does not run, the content is simply there.

### Telling assistive technology what it is

- A redrawn fragment whose text is real and worth reading stays as text, under a label that says what it is ("Example: a page from a survey report").
- A fragment that is mostly texture, or a canvas, is one image with one description that states the claim it proves. Its inner labels are hidden, so a screen reader doesn't read out twenty loose words.
- Drawn controls inside a fragment are not focusable and not announced as buttons.

### Without script

The fragment, its hot spot, the caption and the card's link are in the markup and styled at rest. Canvas-drawn parts have a still image of the same drawing underneath. Nothing is hidden waiting for script, so the page with script off is the reduced-motion page.

## 5. Phone

Decide six things; don't scale the row down.

1. **One card per row, fragment at full card width,** as "Demonstration cards" in `sections/07-features-and-services.md` has it. This study adds: keep the same split and the upright shape, so the phone set is still one family.
2. **A phone drawing of each fragment.** Keep the hot spot, its two nearest siblings and the one piece of context. Drop secondary columns, side panels and third rows. Set the fragment's words at real phone sizes (12px or more) by raising the scale, not by shrinking the desktop drawing. Any fixed-size part of the desktop drawing gets a size tied to the card's width here, keeping its proportions, so it can never be wider than its card. For a wide fragment that can't be redrawn, see the phone note under "A working miniature of the product" in `sections/04-hero-interactive-and-try-it.md`.
3. **Lead fragment height.** Cap the fragment's row at about half the screen height, so headline, action and the top of the fragment share the first screen, and let the screen's bottom edge make the cut. Put flexible space above the headline and above the action so the composition fills any phone. Half of a phone held sideways is too little to read a fragment in: give up the one-screen rule there, and let the visitor scroll to the fragment at full size.
4. **The act without hover.** Each card plays its act once, when it has come to rest with its centre in the middle fifth of the screen, and returns to rest. A visitor who scrolls straight through sees no act: the rest state stands alone, which is enough, since it already carries the claim. A tap on a card that links follows the link; the act never costs a tap. A marker that rides a series becomes a thumb of 44px on the track with vertical movement left to the page, or simply rests at its cited value. Shorten a label rather than let it wrap inside a fragment.
5. **A paired fragment.** This narrows `sections/17-closing-cta.md`: stack only where the guidance is itself what is sold; otherwise the result stands alone, in an upright frame of about 4:5, with the request cut to one line above it as its piece of context, or left to the caption. Under about 600px the request column at its narrowest would leave the result less than half the frame.
6. **A result card takes the column's width, capped at about 360–420px and centred.** The figure steps down by about a third from its desktop size so it stays on one line with its unit. The change may wrap, badge first, base beneath. If the bars' pitch would fall under 6px, drop the oldest measured items; the projected stretch and its word stay.

## 6. Reduced motion

It becomes a set of captioned exhibits: each fragment finished, lit and still.

- No entrance. Cards and fragments are present at first paint, hot spot lit.
- A fragment drawn at the instant before a result may show the result instead, if that explains more; choose per card and write it in the plan.
- No act on hover, focus or scroll. Hover and focus keep a change of border or tone under 150 ms, so the card still answers.
- Values stay on the figure the caption cites. Nothing refreshes, pulses or drifts.
- A marker on a series still follows a deliberate drag, since the visitor causes that movement, and lands at once.
- A series stands at full height at first paint, its projected stretch already in its own form with its word.
- A paired fragment shows both panes at once, the result finished. A clip in it is its still.
- A fragment and any foreground layer sit at their rest positions, with no scroll travel; check the cut there.

The test: a printout of the section proves every claim on it.

## 7. Use it when / not when

**Use it when**

- **A service** whose work leaves a readable artefact: a report page, a plan, a schedule, a corrected text, a quote, a drawing. The native case.
- **A person** whose output can be excerpted: an editor's marked-up paragraph, a developer's change, a designer's specification, a tutor's worked answer.
- **A range sold as sets or kits,** where each card shows a real finished result of one kit, photographed, with the hot spot on the part that kit alone provides.
- **A client's own software or tool,** drawn from its real screens and real labels.
- **A tool, or something taught, whose value is that a plain request yields a finished thing:** the paired fragment.
- **A client who measures something over time and publishes it:** the result card, with a projected part only where the client also publishes the projection.

**Not when**

- **There is no real output to show,** or the client can't clear any for publication. Spec-sheet rows in `sections/07-features-and-services.md` say the same thing in words.
- **The output is the product's look** (one-product-variants). Show the product; `studies/s01-variant-stage-retint.md`.
- **A place.** A room is seen, not excerpted. Use the photograph.
- **The value is the whole flow,** not single results. A fragment shows one step; use a how-it-works section, or the working miniature in `sections/04-hero-interactive-and-try-it.md`.
- **The fragment needs real interaction to make sense.** A still piece of it will puzzle; let the visitor try it instead.
- **More than four cards, or more than three pointer-driven acts** ("Toy cards"). Acts compete and the set stops being read; group the offers, or use rows.
- **Everything in the output matters equally.** With no honest hot spot the fragment is a small document. Link to the full sample instead.
- **Redaction would leave only texture.** A card of grey lines proves nothing.
- **The output is sensitive** (health, legal or financial detail about real people), unless the client supplies a cleared example and says so on the page.
- **The visitor should be able to use it.** A real working tool as the first screen is `studies/s24-working-surface-hero.md`; this study is the recorded output.
- **The pairing would only work as a promise about the visitor's own result** (income, a grade, a recovery). Show what was made, not what will be earned.
- **The series would have to be smoothed, filled in or extended to look right.** Use the single figure in its sentence (`sections/14-stats-and-numbers.md`).

## 8. Don't take

- Don't carry a subject, a kind of product or a kind of output over from a fragment seen elsewhere. The fragment is this client's work or it is nothing.
- Don't bring any figure, name, label, sample sentence or status wording that isn't in this client's facts.
- Don't borrow an interface theme: the shapes of pills and chips, glass panels, glows, dotted grounds, mock window furniture. A fragment looks like the client's real artefact, in the site's own tokens.
- Don't reuse a palette, an accent or a pairing of accent and status colours; colour comes from `COLOR.md`.
- Don't reuse a typeface, weight or tracking; type comes from `TYPE.md`.
- Don't reuse a metaphor for an act because it worked for another claim. The act comes from this claim's verb.
- Don't lift proportions, positions and timings as a set. Take the ranges and reasons above and derive this site's numbers.
- Don't add live marks, pulsing dots or changing numbers to work that is not live.
- Don't take a kind of metric, a period, a count of bars or a share of projected items as given; each comes from this client's record.
- Don't dress the request side as a conversation unless the client's tool is one. It looks like the client's real way of asking.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/07-features-and-services.md`, "Demonstration cards" | Card proportions and what the fragment holds | Picture 68–75% of card height, caption the rest on a shared baseline; three to five text elements per fragment, each traced to a real artefact in `plan.md`. |
| Same file, "The frozen moment, scrubbed" | Where the eye is sent | One hot spot at full accent with sibling shapes at 55–70%, text siblings still at 4.5:1; it lights last, at the end of a first-screen entrance or as the card reaches mid-screen. |
| Same file, "One gesture per item" | Where the gesture lands | The act moves the card's own hot spot, and starts only once the card is at rest. |
| Same file, "Toy cards" | Idle and truthful readouts | A resting value that is the cited real figure; at most three idle repeats 1.2–1.6 s apart, then still. |
| Same file, "Content rules" | Sourcing | A fragment is real output with private detail turned to texture; if redaction covers the hot spot, choose another fragment. |
| `sections/04-hero-interactive-and-try-it.md`, "A working miniature of the product" | The still alternative for a first screen | A lead fragment at 40–45% of stage width, arriving last, growing into spare height up to about 1.5 times its design size, cut 10–20% by the frame through a repeating row. |
| `sections/22-app-screens-and-social-posts.md`, "True-size screens in frames" | When to show a piece instead of a framed screen | Five to nine text elements at reading size with one piece of surrounding context; no label under 12px (`TOUCH.md`). |
| `motion/micro-interactions.md`, technique 14 "A card that acts out its claim" | Starting, stopping and honesty of the act | Start 60–100 ms after entry, restore in 150–250 ms, one run number per act, values stepped only through recorded readings. |
| `TOUCH.md` §2 "Translate every hover" | The act without hover | Play once when the card rests with its centre in the middle fifth of the screen; a tap follows the link. |
| `sections/17-closing-cta.md`, "The product at the edge" | The paired view as a record | 60–70% of the section's width, request column about 14–20em of its own type, result never under three-fifths of the frame; both sides from one recorded run, nothing in it typeable; cuts checked at both ends of any scroll travel. |
| `styles/dark-precision-saas.md`, "Numbers as readouts" | A projected part, honestly | The client's own projection only: no more than the last fifth of the series and three items or more, outlined or hatched at 3:1 or better, with the word at the join; figure, change and hot spot use measured values only; replaces the 20% decimals and tenth-of-ink bars there. |
| `sections/14-stats-and-numbers.md`, "The chart that climbs" | The unlabelled series in a result card | About 20–30 bars four to six times their gap, shortest non-zero value 3px or more, a true zero drawn as baseline with no bar; rising once as one sweep of 0.6–1.0 s in time order, after the card is at rest. |
