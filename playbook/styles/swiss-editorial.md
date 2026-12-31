# Swiss editorial

Swiss editorial puts information on a visible grid so that the arrangement itself carries authority. Photograph, type and hairline do all the work: one strong image, a headline set with care, small text placed exactly, and the white space between them measured. It reads like a well-made magazine or a field guide. The visitor trusts it because it looks edited: someone decided what goes where and left the rest out. Its danger is that the broadsheet look (hairlines, an italic display serif, small tracked mono labels) is one of the looks generated pages fall into whatever the subject (`DIRECTIONS.md` §1). So the grid, the type and the photograph must come from the client's world, and every label must carry something real.

## Suits, and why

- **Publishers, journals and newsletters.** The page is their product's format.
- **Architects, galleries and designers.** Their work is about proportion; a measured page shows they care about it.
- **Consultancies, private banks and research firms.** A schematic layer over a photograph turns a soft service into something measured.
- **Travel and nature operators with documentary photography.** A field-guide or magazine format gives authority to place and fact.
- **Fashion labels and personal portfolios.** Photograph-led pages where the palette steps aside for the images (`COLOR.md`, "Where the accent goes").
- **Courses, memberships and paid newsletters sold by letter.** A single narrow column reads like a personal message.

## Avoid when

- The client's world is loud, playful or child-facing; a restrained grid will feel like someone else's voice.
- There is no strong photography and no real information. The style lives on content; without it, it is empty.
- The brief leaves the look open and the client isn't print, editorial or measured in any way: then hairlines and mono labels are the generated default.
- The audience needs heavy interaction (tools, dashboards). Editorial pacing slows them down.

## Ranges

| Dial | Range in this style |
|---|---|
| **Colour** | Ink on paper (off-white, warm or cool) or paper on ink. Often zero accents when the photography is the brand, or one accent in three or fewer places. Hairlines at about 16% ink. |
| **Type** | A grotesque carried by weight, or a grotesque plus a serif (a high-contrast Didone for display, a text serif for long reading). Extreme scale contrast: very large display beside small captions, with little in between. Monospace only for real data: coordinates, dates, specs. |
| **Layout** | A visible or implied column grid; one shared gutter for every edge element; fractional columns of slightly unequal width (for example `1.1fr 1.1fr 0.9fr`); corner placement of small text; single narrow columns for letters. |
| **Imagery** | Documentary or studio photography, full-bleed or framed; cut-outs registered to the photograph; images used inline as glyphs. Grain only where the world is printed. |
| **Depth** | Mostly flat. Depth from type set between a photograph and a cut-out of its subject, and from photos melting into the paper. |
| **Motion level** | None to animated. What moves: rules drawing, lines rising out of masks, photographs settling or melting into the page, schematic layers building, statements filling as they are read. |

## Keeping the client's brand in this style

- **Their typeface is the grotesque or the serif.** Find its role: a brand sans becomes the display and UI face; add a text serif for long reading only if they have none.
- **Their colour takes one or two jobs.** The action and one marker (a full stop, a "+" sign, the active nav item). Everything else is ink and paper tinted toward their hue (`COLOR.md` step 3).
- **Their photography sets the palette's temperature.** Sample the dominant tone of their best photograph for the paper, so the page and the image feel of one piece.
- **If they have a strong brand colour and no photography,** let the colour be a flat ground in one section, not a tint everywhere.

## Signature moves

### The schematic layer

- **Move:** Lay a faint grid over a full-bleed photograph, mark its crossings with small plus signs, and annotate the image with technical callouts: small empty squares on the picture, each joined by an elbow line to a short bracketed label.
- **Why it works:** It borrows the language of blueprints, so a soft image suddenly reads as something measured. The visitor looks at the photograph as a diagram of the service.
- **How to build it:** Four vertical and two horizontal 1px lines at about 4% white (or ink), at fixed percentages; 10px plus marks at every crossing. Callout squares 80–100px with near-solid borders, positioned by their top-left corner in percentages (no centring transform), so connector ends land on the corner. Each connector is a full-viewport SVG with a non-scaling 1px stroke at about 25%; horizontal runs stop a little short of the label. On entrance, build the structure in order: grid lines wipe down and across (about 1.2s), plus marks pop in 80ms apart, then each annotation arrives label first, line next, square last. The label before its target asks a small question the square then answers.
- **Phone:** Drop the callouts around 768px and keep the grid as texture, or turn the callouts into a numbered key under the photograph with the numbers marked on the image.
- **Motion level:** Subtle to animated. Keep the whole build under about 1.5s if the visitor must act on the screen. Reduced motion: the finished diagram.
- **When not to use it:** Warm human services (care, hospitality, bakeries); the schematic reads cold. Never with invented readings.

### Type registered to the photograph

- **Move:** The headline sits between the photograph and a cut-out of the photograph's subject, so the subject overlaps the lower part of the letters, and the type stays locked to the picture at every size.
- **Why it works:** Figure-ground overlap gives instant depth with no 3D, and makes the subject the hero of the type.
- **How to build it:** A stage that keeps the photograph's exact ratio and covers the viewport (width = the larger of 100vw and 100svh × ratio). Make the stage a size container and set the title and cut-out in `cqw`, so they stay registered to the photograph whatever the viewport does. Position the cut-out with percentages of the photo frame.
- **Phone:** Raise the title so it clears the subject, or set it above the photograph with only the bottom of the letters overlapped. Check the readable letters at 360px.
- **Motion level:** Any. On load, the photograph settles from 1.06 to 1 over about 2s and the title letters rise out of a light blur.
- **When not to use it:** When the subject would hide letters needed to read the word; without a clean cut-out.

### The photograph that melts into the paper

- **Move:** As the visitor scrolls, a paper-coloured gradient rises over the hero until the photograph has dissolved into the page, while the photograph blurs and drifts slower than the scroll.
- **Why it works:** There is no hard section edge, so the page feels like one sheet. It hands off from a full-bleed image to editorial reading without a cut.
- **How to build it:** The stage translates at about 0.3× scroll. The gradient grows from about a third of the hero's height to all of it, reaching full opacity by about 60% of a viewport scrolled. Blur up to 6px. Anything at the bottom of the hero (a scroll cue, a secondary link) sits under the gradient and goes with the photograph.
- **Phone:** Same, over a shorter distance; skip the blur if the phone struggles.
- **Motion level:** Subtle to animated. Reduced motion: a static gradient at the bottom of the hero.
- **When not to use it:** Dark, high-contrast brands where dissolving to paper isn't the identity.

### Extreme scale contrast

- **Move:** A column of small supporting text beside a huge stacked headline, aligned on their bottom edges, with nothing of middling size between them.
- **Why it works:** The contrast makes the headline monumental and the small text editorial, like a magazine caption. Restraint reads as confidence.
- **How to build it:** A row aligned to the end. The caption column has a fixed width set by its measure (a short line of about 18–28 characters at the caption's size, stepped up with the breakpoints) and doesn't shrink. The headline uses a fluid size up to the limits in `TYPE.md`, line-height about 0.88–0.95, each line in its own mask rising from just below it (timings in `motion/text-reveals.md`). The caption must still be 12px or more and must hold nothing essential.
- **Phone:** Caption moves below the headline and switches to left alignment.
- **Motion level:** Any.
- **When not to use it:** Clients who need to explain a lot in the first screen.

### The hero as an argument in three bands

- **Move:** Split the first screen top to bottom: navigation, then a band of real proof, then the claim and the action pinned to the bottom. The eye meets the evidence before the promise.
- **Why it works:** The screen becomes a complete argument: proof, claim, action.
- **How to build it:** A column at full height with the middle band growing to fill the space; proof right-aligned so the left and centre stay free for the photograph. A "+" or unit set at half size in the accent so it reads as a mark, not a digit. One accent used in three places at most (the logo's dot, the marks, the action), so the action owns the colour.
- **Phone:** Proof drops to a row under the claim, or to one line of the strongest fact.
- **Motion level:** Subtle: navigation settles down, content rises up, so the page closes toward the middle.
- **When not to use it:** When the proof isn't real. Invented counts here are the first thing a visitor reads.

### Pictures used as words

- **Move:** A short statement set large, with small round photographs placed inline between its words as if they were words.
- **Why it works:** The sentence becomes illustrated, and the images slow reading to the right pace.
- **How to build it:** Inline pills a little shorter than the text's own size (under 1em), so they sit in the line as a word would and never push the lines apart. On an animated website, letters rise a little with a slight tilt, a frame or two apart, and the pills spring in from small while their photograph settles from a larger crop to its resting one inside them.
- **Phone:** Same, with fewer pills (one per line at most) so the sentence still reads.
- **Motion level:** Any.
- **When not to use it:** Long statements; letter staggers get slow.

### The field-guide facts

- **Move:** A three-column section under a hairline: a stacked title, a paragraph with a two-column ruled table of real facts (labels in ink, values in the accent, right-aligned), and a tall portrait photograph.
- **Why it works:** The field-guide format says "reference data", which persuades more than adjectives.
- **How to build it:** Three columns inside a comfortable max width, the title and the facts about equal and the portrait a little narrower, since a tall photograph needs less width to hold its own. Uncover the portrait from its bottom edge upwards with a `clip-path` inset, over roughly 1–1.4 s, while the photograph inside eases down from a modest over-scale (1.15–1.3) to its true size: the two together read as a print being slid into its frame. Then a gentle parallax of a few percent inside the frame.
- **Phone:** Stack: title, portrait, table, paragraph. Table rows keep their rule.
- **Motion level:** Subtle to animated: on an animated website, table rows can draw their rules one by one as the section scrolls, showing the facts as a list being laid out.
- **When not to use it:** Without real facts.

### The letter

- **Move:** The whole page is one narrow column, the width of an email, floating on a slightly darker ground. One module repeats (heading, image, short steps or paragraph, one button, a short rule), with button styles alternating between strong and quiet.
- **Why it works:** The format says "a letter for you", and a single column removes choice. Alternating button weight avoids fatigue while every block still ends in an action.
- **How to build it:** Column about 640px; the ground one step darker than the column. Dividers 96×1px at low contrast between modules. The accent appears in small hits and then once as a full card for the final ask. When a partner's name is used, add a plain-language line saying what the partnership does not claim.
- **Phone:** It already is a phone layout; reduce the inner padding to 20–24px.
- **Motion level:** None or subtle. On an animated website, each module's rule can draw as it arrives, marking the rhythm.
- **When not to use it:** Products that need comparison tables or side-by-side detail.

### One shared gutter

- **Move:** One gutter value for every edge element: the logo, the first letter of the headline and the left edge of the action all sit on one vertical line.
- **Why it works:** In a sparse layout, alignment is the only structure the eye has.
- **How to build it:** One custom property holds the gutter, smaller on phones and larger on desktop (or one fluid `clamp()`), and every edge element reads it. Reset default margins so every gap is declared. Nav padding and bottom offset can differ on purpose; the vertical line may not.
- **Phone:** Same rule at the smaller value, plus safe-area insets.
- **Motion level:** None.
- **When not to use it:** Never wrong.

### Annotations that are true only in one pose

- **Move:** On a product that turns, feature pins appear only when it faces the pose they describe and has come to rest; connector lines from side notes draw in at the same moment.
- **Why it works:** Annotations stay truthful, and the visitor is rewarded for turning the product back to the front.
- **How to build it:** Show pins when the angle is within about ±3.5% of a turn, nothing is being dragged, and speed is under a small threshold. Pins pop with a slight overshoot about 80ms apart; connectors draw over 0.7s and retract in 0.35s. A sampled backdrop colour from the product's own photograph can become the page ground so the product floats with no visible rectangle.
- **Phone:** Pins open on tap, one at a time; connectors become numbered labels below.
- **Motion level:** Subtle to animated.
- **When not to use it:** Products with more than four or five notable points.

### One in full, the rest in reach

- **Move:** a range is shown with one item given real size and the others kept in sight, set out on the page's own grid. How the others wait is the design decision:
  - **On one baseline, at true scale:** every item stands on the same rule, drawn to one scale, and the chosen one is told apart by ink, not size. For things whose size is part of the choice (tools, bottles, bags).
  - **As an index:** a column of names and numbers beside one large picture; moving down the list changes the picture. For ranges people know by name, and the most editorial of the four.
  - **In fixed places:** a main position and two or three lesser ones; choosing an item sends it to the main place and the old one takes the place it left. For three to five items.
  - **In depth:** the others stand behind, smaller and softer (`sections/09`, "The queue"; `motion/carousels-and-sliders.md`). For whole things with a floor to stand on: furniture, outfits, vehicles.
- **Why it works:** a grid of equal cards asks the visitor to do the choosing before they have seen anything properly. One item in full gives them somewhere to start, and the rest say how much more there is.
- **How to build it:** choose from the trade: how would someone in that shop put these in front of a customer? Hold one number, the chosen item, and draw everything from it, so clicks, keys, swipes and the back button agree. The facts of the chosen item (name, size, price) sit in a fixed column on the grid and change in place, with room kept for the longest. Every other item is a real button with its name.
- **Phone:** the chosen item takes the width; the others become a row of names or small pictures under it, cut at the edge. Swiping changes the item, and the page still scrolls (`TOUCH.md` §2).
- **Motion level:** any. None: the choice swaps in place. Subtle: a short crossfade, or the marker sliding along its rule. Animated: the items travel between their places. Reduced motion: the swap.
- **When not to use it:** ranges people compare fact by fact (`sections/23`), or more than about a dozen items (`sections/24`).

### The visitor scrubs the film

- **Move:** The hero video does not autoplay. Moving the pointer across the screen moves the footage forward and back in time.
- **Why it works:** The visitor animates the scene with their hand and discovers it with no instruction, which makes a quiet editorial hero memorable.
- **How to build it:** Convert the change in pointer x into time (a full screen width moving through most of the clip), clamp it to the clip, and seek; queue the next seek only after the previous one finishes, or the video stutters. Encode with frequent keyframes so seeks are fast; keep the clip short. Frame the subject with an object position that holds on narrow screens.
- **Phone:** A horizontal drag scrubs (with `touch-action: pan-y`), or the clip scrubs with scroll progress through the hero (`MOTION.md` recipe E). Never a frozen first frame with no way in.
- **Motion level:** Subtle to animated. Reduced motion: the most telling still frame, no scrubbing.
- **When not to use it:** Long or heavy footage; footage where moving backwards looks wrong (people talking).

### The mark as a window onto the work

- **Move:** Beside a section of facts, the client's logo mark becomes a mask with real footage of their work playing inside it.
- **Why it works:** The mark stops being a stamp and carries proof; it fills the empty half of a facts layout with identity and evidence at once.
- **How to build it:** A square container with the mark as an SVG mask (centred, contained) over a short, muted, looping clip. As it enters, it grows once from about 0.9 to a little over full size, and may bleed slightly past its column on large screens.
- **Phone:** The mask sits above the facts at about 60% of the width; the clip is a smaller file, with a still poster.
- **Motion level:** Subtle to animated. Reduced motion: a still frame inside the mask, and a visible pause control if the clip runs longer than five seconds.
- **When not to use it:** Thin or detailed marks (wordmarks, line logos); the shape must be bold enough for footage to read through it.

### Navigation as a sentence

- **Move:** Links written as a sentence, separated by commas, with the action as an underlined word; or a short greeting followed by reply chips written as the visitor's intents ("pitch an idea", "ask about a job").
- **Why it works:** It reads as editorial rather than an app bar, and intents are clearer than menu labels.
- **How to build it:** Large text (around 22–24px), commas in the text colour, the action underlined. Chips as small pills that invert on hover in about 200ms, wrapping like words. A "copy email" chip must confirm with a visible "Copied".
- **Phone:** The sentence wraps naturally; chips stay at 44px tap height.
- **Motion level:** None or subtle.
- **When not to use it:** Formal subjects where a conversational persona is glib; more than five destinations.

## How it turns into slop

The stock version: broadsheet hairlines everywhere, an italic display serif with one word in a different style, small tracked mono caps over every heading, "01 / 02 / 03" numbering on things that aren't a sequence, "A · B · C" metadata strings, a crosshair grid laid on for atmosphere, and captions in 9px grey. It reads as "editorial" for any client and says nothing about this one.

Checks:

- **Every label carries something real:** a date, a place, a measurement, a reference. If not, sentence case at body weight, or remove it (`TYPE.md`).
- **The grid comes from the content.** Name what each column holds. A grid drawn only as texture is decoration.
- **Numbers only for real sequences.**
- **Small text floor.** Captions and labels at 12px or more; reduced tones still pass 4.5:1 (a 40% grey on white does not).
- **One emphasis device.** No reflexive italic word.
- **The photographs are the client's.** Stock photography in an editorial layout is the fastest way to look generic.
- **The subject test.** Swap the client's copy for a bakery's. If the page still works, the grid and labels came from the style.

## Phone

- The grid collapses to one column, but the shared gutter, the rules between items and the scale contrast survive.
- Small corner text moves into the flow (below the headline, above the footer); never keep it at 9px in a corner.
- Registered type uses container units, so it stays locked to the photograph; check the readable letters at 360px.
- Schematic layers turn into numbered keys; turntable pins open on tap.
- Check at 360, 390 and 430 wide and in landscape, where a full-height three-band hero has the least room.
