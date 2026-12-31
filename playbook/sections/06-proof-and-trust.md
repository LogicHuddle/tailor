# Proof and trust

Proof answers the visitor's fourth question, **"Why should I believe it?"** (`STRUCTURE.md` §1), using the highest *real* rung of the proof ladder (§3). Trust is the quieter partner: the small reassurances that remove fear at the moment of acting. The section's jobs, which can be spread across the page rather than living in one block:

1. **Show the strongest real proof** the client has: named results, real work, permitted quotes, the method, the people, specifics.
2. **Put proof where the claim is.** A number under the action it supports; a partner beside the feature it powers.
3. **Reassure at the point of action:** what happens next, what it costs to try, who is behind it.
4. **Never fake it.** No made-up logos, figures, names or "trusted by" rows. A "trusted by" logo marquee is a common default and, without real logos, a lie.

**Starting values (s15), job 2:** a figure and its basis sit within about one figure-height of each other in one card or table, with no heading between, because checking happens by glancing back and forth. Any figure the visitor is asked to check is body text: start at 16px, never under 14px; labels and method lines never under 12px.

Related files: Study: `studies/s15-claim-beside-basis.md` (a claim beside its basis: the distance rule, the bracket and schematics). Study: `studies/s20-place-as-the-menu.md` (when the real map is also the menu: labels, the highlight patch and steering).

## Choosing a layout

| If the client has… | Use |
|---|---|
| A few strong, real figures (customers served, time saved, years in practice) | **The proof strip at the hero's foot** |
| Real backers, partners, clients or stockists who agreed to be named | **Names set as type** |
| Personal services where the buyer has first-meeting questions (freelancer, consultant, tutor) | **One question per tile** |
| A product a technical buyer can judge by its output | **The working artefact** |
| A claim about places or reach (a delivery network, branches, a field programme) | **The real map** |
| A young company with no customers yet | **Who's behind it** |
| A premium or considered offer where selling devices would cheapen it | **Restraint as proof** |
| A product people use with their hands (food, tools, cosmetics) | **The calm close** |

## Layouts

### The proof strip at the hero's foot

**What it is.** A row of two to four short proof statements pinned to the bottom of the first screen, spread edge to edge, each with a small glyph drawn for it. It closes the hero like a caption, so claim and evidence are read together.

**Suits.** Clients with real, checkable figures: a courier with a stated delivery area and turnaround, a clinic with a waiting time its own records show, a software tool with a published uptime record. Every figure comes from the client and `facts.json`; never write one in as an example and leave it.

**Desktop.**
- The hero is a three-row grid (header, flexible middle, strip). Copy sits low, near the strip, so the claim and the evidence are close.
- Each statement is a sentence fragment with its number inside it, not a bare figure over a one-word label (`COPY.md`, "the strip of figures").
- Add height breakpoints, not only width ones: on short laptop windows (one or two steps below a typical laptop height) shrink the headline and gaps so the strip stays on the first screen.
- Pad the strip by the bottom safe-area inset.
- **Starting values (s15):** with two kinds of proof, bracket the claim: who trusts it in one compact line above the claim, at label or small-body size and no taller than one line of the claim, and the figures in the strip at the foot, so doubt is met from each side. Each kind needs its own entry in `facts.json`; if one is missing, the claim keeps the other and is not padded.

**Phone.** A stacked column after the headline and button, centred or left; the statements may wrap.

**Motion options.**
- *None:* still.
- *Subtle:* the strip arrives last in the entrance, after the action.
- *Animated:* "Scroll moment: proof steps forward".

**When not.** Figures that aren't real, current and sourced. An invented metric on the first screen damages trust more than no metric.

### Names set as type

**What it is.** Real backers, partners, clients or stockists shown as their names set in type, after a small plain label ("Stocked by", "Backed by"), instead of a grid of logo files.

**Suits.** Clients with real names to show but no logo files, or a brand that wants the row to stay quiet: a wine importer's restaurants, a furniture maker's stockists, a seed-funded startup's investors.

**Desktop.**
- Names in one colour at reduced emphasis (still passing 4.5:1), wrapping freely, with gaps that grow with the screen.
- Vary weight, case and spacing *within the site's own type families* so the row has rhythm. Don't imitate the companies' own wordmarks with look-alike fonts: that misrepresents their marks. With their real marks and permission, use the marks themselves, unaltered.
- Static by default. A slow scrolling row only when the list is long and it isn't a decision factor, and then with a pause control (`MOTION.md` 11), pausing on hover and focus, edges faded with a mask.
- If the row is interactive, each name can sit in a pill that matches the nav button, and hover can fill it with the partner's own colour behind the name.

**Phone.** Wraps into two or three lines; a scrolling row becomes a static wrapped list.

**Motion options.** *None:* still. *Subtle:* names settle once. *Animated:* names light up as the page's copy mentions what each one does (see the scroll moments).

**When not.** Names the client can't use. Partners must have agreed to appear; a borrowed name needs a plain disclaimer of what the relationship is (and isn't), placed in the footer or beside the row.

### One question per tile

**What it is.** A grid where each tile answers exactly one first-meeting question: background and timeline, a client's quote, the one figure that matters, the tools used, how to reach me. An intro line and one action above.

**Suits.** Freelancers, consultants, tutors, small studios: anyone sold person to person.

**Desktop.** Three columns, two on tablets, one on phones; the middle and right columns as stacked pairs. Tiles alternate materials (some with a slow moving background, some flat with grain) so the grid has rhythm without new colours. Each tile carries the same small label. Full viewport height only on large screens. The bento method is in `styles/bento.md`.

**Phone.** One column, in the order a buyer asks: who, proof, how, contact.

**Motion options.** *None:* still. *Subtle:* one tile loops (the moving background). *Animated:* tiles light in question order as the section scrolls.

**When not.** Without real proof for each tile. An empty or invented tile makes the whole grid feel hollow.

### The working artefact

**What it is.** Proof by output: the product's real output shown working. For a technical buyer, a real code sample typed out live, set bare (no window chrome), framed only by a filename above and a status line below. For other products, a real report, a real plan, a real before and after.

**Suits.** Developer tools, data services, translation and editing firms (a real paragraph before and after), surveyors (a real page of a report, with permission).

**Starting values (s15):** with no artefact to show, a schematic of how each capability behaves is the honest alternative: one drawing per capability, each from a different family of shape; one stroke weight (1–1.5px at the reference size) and two inks at most; no values or axis numbers inside it; the drawing at 45–60% of its card (less is an icon, more leaves no room for its sentence).

**Desktop.** The artefact at true size or close to it, beside one sentence that says what it is. A typed sample runs quickly enough to finish within a few seconds, with a short pause at line ends, starts once a good part of it is visible, and has a fixed height so the layout never shifts.

**Phone.** The artefact scrolls inside its own box horizontally if it must; or show a cropped excerpt with "See the full sample" as a real link.

**Motion options.** *None:* shown complete. *Subtle:* typed once. *Animated:* typed as it scrolls into view, then restarts after a pause, with a pause control if it loops.

**When not.** Non-technical audiences, for whom code is noise. And any artefact the client didn't really produce.

### The real map

**What it is.** A slowly turning globe or a flat map built from true geography, with only a few real places pinned and arcs drawn between them.

**Suits.** Clients whose reach is the claim: a seed merchant shipping to growers abroad, a charity with field sites, a firm with three offices.

**Desktop.** Land as dots from real data; three to five named pins; arcs that rise higher for longer routes and draw after the pins land. Labels fade before they pass behind the globe. The slow spin is a full turn in two minutes or more.

**Starting values (s20):** a spot and its label are full while within 60–70° of the centre of the disc and gone by 80–90°: at 60° a label's width is already halved by the curve and at 70° it is a third, so the low end suits small type and the high end large. A spot that is not visible is also not pressable and not announced. When the globe is also the menu, the highlight patch round the active spot is sized on screen, usually a quarter to a third of the globe's diameter, wide enough to hold the label with a margin and narrow enough that two neighbouring choices never share a patch. Selecting a spot steers the globe to it the short way, in longitude and tilt together, with a time constant of 0.25–0.35 s (most of the way in half a second, settled in about one; the short end for a small globe). As a menu, the idle turn stops on any selection or drag and holds for 2–4 s before it ramps back, the long end, because the visitor has just been shown a preview and a spot that drifts off while being read undoes the selection.

**Phone.** A smaller globe, or a flat map crop around the pinned places. Pause when off screen.

**Motion options.** *None:* a still map with the pins. *Subtle:* the slow spin. *Animated:* "Scroll moment: the route draws".

**When not.** Clients with no real places to pin. A generic globe reads as decoration.

### Who's behind it

**What it is.** For a young company: one quiet line under the buttons stating who built it (the founders' professional backgrounds, in facts), and a link to a transparency page if one exists.

**Suits.** Startups, new practices, new shops.

**Desktop.** Small text at full secondary ink, under the hero actions or under the closing action.

**Phone.** The same line, wrapping under the button.

**Motion options.** Any; it simply arrives with the actions.

**When not.** When the backgrounds can't be stated plainly and truthfully.

### Restraint as proof

**What it is.** The design itself makes the case: one typeface at one weight, hierarchy from size and space only, a single accent kept for the interactive points, and no selling devices at all (no prices, testimonials, badges or forms on the explainer).

**Suits.** Concept studies, considered products, firms whose buyers distrust marketing: an architect, a conservator, a luxury maker.

**Desktop.** A slim footer of four aligned fact groups; everything else is the work.

**Phone.** The same restraint; two-column fact footer.

**Motion options.** None or subtle. Animated only where the work itself moves.

**When not.** Buyers who need reassurance quickly (emergency services, first-time buyers).

### The calm close

**What it is.** The last state of a product page: a loop of the product in use on one side, and on the other an editorial column with a short headline about origin, one paragraph, a rule, three plain facts the buyer can check (what it is made of, where, how much) and one button.

**Suits.** Food, cosmetics, tools: things used by hand.

**Desktop.** Two columns; the facts as small figures with units in sentences.

**Phone.** The loop as a short band above the column.

**Motion options.** *None:* a still. *Subtle:* the loop plays while visible, pauses on exit. *Animated:* the column's elements arrive top to bottom as the section settles.

**When not.** Products with no real origin or facts to state.

## Moves and moments

### Reassurance beside the button

- **Move:** under or inside the main action, one line that removes the fear of clicking: what happens next, what it costs to try, how to leave.
- **Why it works:** the fear peaks at the click; an answer there converts better than one three sections away.
- **How to build it:** small text at secondary ink, directly under the button or in the same pill bar as it. Write two versions: a full line for desktop and a clipped one for phones, swapped by breakpoint, so the bar stays on one line.
- **Phone:** the short version; never let it push the button onto its own line.
- **Motion level:** any.
- **When not to use it:** when the line would be a promise the client can't keep.

### Say what you are not

- **Move:** answer the obvious mistrust directly: a small label stating what the company is not ("Not a bank"), a short paragraph on what it is instead, and a link to the evidence.
- **Why it works:** naming the objection handles distrust before it forms, and the link turns a claim into something checkable.
- **How to build it:** a label above a side card in the hero or the proof section; the card's one link goes to a real report, register entry or licence.
- **Phone:** after the headline, before the actions.
- **Motion level:** any.
- **When not to use it:** without real evidence to link.

### A person, not a form

- **Move:** make the "talk to us" action look like meeting someone: a real person's photo, a short label naming the action and its time limit (a short call of a stated length), and an availability dot.
- **Why it works:** a face and a stated time cap turn a sales call into a short meeting with a named person; the cap limits the commitment.
- **How to build it:** a pill with the round photo on one end and two lines of text, beside the plain primary button. The dot appears only when someone really is available, fed by the client's real calendar or removed.
- **Phone:** both actions stack full width.
- **Motion level:** any; on subtle and animated, the dot's ring grows slowly and fades, the dot itself stays still.
- **When not to use it:** when nobody is actually available, or the person shown won't be the one on the call.

### A calm start for a heavy page

- **Move:** when the proof is an experience that takes time to load (a 3D story, a large archive), start honestly: a progress ring that fills with real loading progress, then fades as the first scene arrives.
- **Why it works:** the visitor never sees half-loaded content, and an honest wait reads as care rather than delay.
- **How to build it:** the ring reports real progress; it fades and the scene eases in over a second or two; a scroll hint arrives only if the visitor hasn't already scrolled. Never lock scrolling for long; any key or tap skips (`STRUCTURE.md` §6).
- **Phone:** a lighter scene, so the wait is shorter.
- **Motion level:** animated. Reduced motion: no ring animation, the first scene as a still.
- **When not to use it:** any page that could show its content without a wait.

### The limits of a borrowed name

- **Move:** when the page leans on a partner's name, state in plain words what the partnership is and is not.
- **Why it works:** an honest limit makes the rest of the claims believable, and protects the client.
- **How to build it:** one sentence in the footer or under the partner row, in the client's words, reviewed by them.
- **Phone:** the same sentence.
- **Motion level:** none.
- **When not to use it:** when no partner name is used.

### Specifics in place of adjectives

- **Move:** each proof line names a thing a buyer can check: a postcode area, a turnaround, a licence number, a named client.
- **Why it works:** specificity is the lowest real rung of the ladder and still persuades more than any adjective.
- **How to build it:** every specific from `facts.json`; numbers inside the sentence they prove, with units.
- **Phone:** the same words.
- **Motion level:** any.
- **When not to use it:** never.

### Scroll moment: proof steps forward

- **Move:** as the visitor starts to scroll, the headline lifts away and the proof strip rises to take its place, so the first thing seen after the claim is its evidence.
- **Why it works:** the hand-off from claim to proof is the order a sceptic reads in.
- **How to build it:** over the first part of the hero's scroll, the headline rises and fades while the strip rises a little faster and its statements brighten one by one (`MOTION.md` recipe B). Figures are in the markup; only position and tone move.
- **Phone:** the strip is already in flow below the headline; each statement brightens as it passes the lower third.
- **Motion level:** animated. Reduced motion: both shown, still.
- **When not to use it:** a hero with no real proof to hand to.

### Scroll moment: names light as they are mentioned

- **Move:** as a section's copy mentions what a partner does ("Payments by…", "Sourced from…"), that partner's name in the row lights to full ink.
- **Why it works:** it ties each name to a role, so the row is evidence of specific relationships, not a crowd.
- **How to build it:** each name is mapped to a paragraph; the paragraph's scroll progress sets the name's ink from dim to full. Dim still passes contrast.
- **Phone:** the row sits above the paragraphs; the same mapping on native scroll.
- **Motion level:** animated. Reduced motion: all names at full ink.
- **When not to use it:** names with no role to explain.

### Scroll moment: the route draws

- **Move:** on the real map, pins land in the order the story mentions them and each arc draws between them as the section scrolls.
- **Why it works:** reach is shown as a sequence of real places, not a vague glow.
- **How to build it:** each pin and arc owns a window of the section's progress; the arc's stroke offset runs from its full length to zero. The globe's slow spin pauses while arcs draw, then resumes.
- **Phone:** the flat map crop, same order.
- **Motion level:** animated. Reduced motion: all pins and arcs drawn.
- **When not to use it:** a single place.

## Content rules

- **The highest real rung** of the proof ladder, every time (`STRUCTURE.md` §3).
- **Every figure, name and quote in `facts.json`,** with a date for anything that changes. Counts only when current and verified; "live" only with a real live source and a stale state.
- **Real marks only, with permission,** unaltered; otherwise names in the site's own type.
- **Availability signals** (a green dot, "booking March") only if the client keeps them current.
- **Leave out:** logo walls of companies who never agreed, "10,000+ happy customers", security shields, award badges without the award, "as seen in" without a source.

## How it turns into slop

The stock version: "Trusted by industry leaders" over a greyscale marquee of well-known logos, a strip of "10K+ users · 99.9% uptime · 24/7 support · 150+ countries", a row of shields, and five gold stars with no source.

Checks:
- **Could the client show a source for every item** in this section today?
- **Is any proof placed where it backs a specific claim,** or is it all in one block?
- **Does anything imitate a real company's mark** without permission?
- **Does every moving row have a pause control,** and stop on hover and focus?
- **Does the first screen survive a short laptop window** with its proof still visible?
