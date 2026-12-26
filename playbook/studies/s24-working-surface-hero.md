# s24: The product's own working surface as the hero: an input, composer or player, already filled in, with its first answer handed on

## 1. The idea

The first screen is the client's real tool, at real size, holding one specific example and the start of what comes back, so the visitor understands the service by seeing its first step already taken and can take their own from the same spot.

## 2. How the parts fit

This study applies only to a real working tool. Tailor uses it only where the client has one (a finder, an enquiry or quote tool, a planner, a question box that somebody answers, a player with real audio) and never fakes one. A demonstration that is labelled as a demonstration is a different move, and it lives in `sections/04-hero-interactive-and-try-it.md` ("Content rules"); nothing here covers it. If nothing real stands behind the surface, choose that or another hero.

There are seven parts.

- **The surface** is the tool's own input or player, built as a real control, and the largest object on the first screen after the headline.
- **The example** is one specific request already in the field, or one real item already loaded in the player. It shows what to enter and how much detail is welcome.
- **The controls** are the tool's real ones, in two ranks: one primary action and a few quiet secondaries.
- **The line under the surface** removes the last reasons not to try: cost, commitment, time.
- **The handed-on answer** is what really comes back for the example, starting just below the surface, so request and result are seen together.
- **The one moving detail** sits on the primary action and nowhere else.
- **The entrance** switches the surface on. The surface is already there; only its accent arrives.

What breaks when a part is missing. Without a real surface the hero is a picture of a tool, and the visitor who clicks it learns the page misleads. Without the example the field is a blank page, and the visitor has to guess the format. Without ranked controls the eye finds no "go". Without the line underneath, a visitor who is ready still wonders what pressing will cost. Without the handed-on answer the hero shows a request and no evidence that anything comes back. Without a single moving detail, nothing points at the action, or several things compete with it. Without the entrance the surface is one more card on a page.

The surface comes in three forms. Most choices below depend on which one the tool is.

- **Capsule:** one line and a send control. For a tool whose request is a short question or a search.
- **Card:** a text band above a control band. For a request with several parts, or a tool with real options.
- **Player:** cover, title, date, progress and play. For a client whose product is heard.

## 3. Decisions

| Decision | Why it works |
|---|---|
| The hero's main object is the tool itself, not a screenshot or an illustration of it | A field with a send control is a pattern learned elsewhere, so it is recognised, not decoded. Recognition costs less attention than reading, which leaves the headline one job: the outcome. |
| Every control drawn on the surface does what it looks like it does; one that would do nothing is removed | A control makes a claim about what will happen. The first claim that fails is evidence about every other claim on the page, at the moment the visitor chose to test it. |
| One example, specific, shown where the visitor's own words will go | Imitation needs a pattern. A filled field is a pattern at the point of use, so format and permitted detail are learned without instruction. Several rotating examples divide attention and none is finished. |
| The example is set in a voice distinct from interface ink, and still passes contrast | Two voices on one surface need telling apart: what the tool says and what a person says. A change of hue or cut does that. Fading does it too, but takes legibility from the most instructive text on the screen. |
| The primary action is the one filled, accented control, taller than its neighbours, at the end of the control band | Rank is carried by difference: one fill among outlines, one larger shape among equal ones. The end of the band is where a reading pass over the surface stops, so the eye comes to rest on it. |
| Quick starts under the surface are whole requests named by their result, and they fill the field instead of sending | A visitor with no request ready needs a goal, not a feature name. Filling the field repeats the lesson of the example and keeps the decision to send with the visitor. |
| The line under the surface answers cost, commitment and time, with true facts only | Doubt peaks at the moment of pressing. An answer inside the same glance removes it without a detour; an answer elsewhere on the page arrives too late. An untrue one turns the same closeness against the page. |
| Limits and allowances shown on the surface are the tool's real ones | A stated limit is a term of use. Shown early it prevents an error; invented, it states terms the client does not offer. |
| What really comes back for the example starts just below the surface | A request next to its result is a complete demonstration: cause and effect in one view. A cut edge implies continuation, which is a reason to scroll. The output's own craft is in `studies/s18-show-the-work.md`. |
| After the entrance one thing moves once, on the primary action | Motion on a still screen captures the eye involuntarily. Spent on the action it is direction; spent anywhere else it is a competitor. |
| The surface is painted and usable from first paint; the entrance adds only its accent | A task control that is hidden or disabled makes a ready visitor wait for a show (`motion/page-load-and-intro.md` §1). Light arriving on a surface that is already there still says "switched on", and delays nobody. |

## 4. Craft

All values are starting points. Each says what it does, so it can be moved with a reason.

### What "real" means: the wiring

Choose one before any layout and write it in `plan.md`.

- **Live in the page.** The request goes to the client's tool and the answer appears under the surface. For answers that return within about 10 s, the usual limit for holding attention on one task; slower tools take the hand-off.
- **Hand-off.** Send carries the visitor's words to the client's real tool or results page, already filled in. A short line by the control and its accessible name say where it goes, because an unannounced jump feels like a trap.
- **Enquiry.** The request reaches a person, through the client's endpoint or a pre-written email. The surface says who replies and by when before the visitor types. A question box for a person uses this wiring.
- **Player.** A real audio file, with its true length, for a real published item.

**The test that makes it enforceable.** The example and every quick start are run end to end through the chosen wiring before the build, and `plan.md` records for each: the exact text, the date it was run, and what came back (the answer, the page it opened, the message received, or the file that played). A request that fails or answers badly is rewritten or dropped. If no wiring can be built and run, this study is not used.

### The surface

- **Card width 560–720px,** the library's range (`sections/04-hero-interactive-and-try-it.md`). Narrow end for a short example on a calm page; wide end when the control band holds several real options.
- **Card height from its contents:** three or four lines of request text, a gap of one line, the control band, and padding. Fewer than three lines and the example cannot show its detail; more than four and the card pushes its own answer off the screen.
- **Capsule width 320–480px** (`sections/16-contact-forms-and-signup.md`, "The field is the action"). *Study value:* widen it, up to the card's narrow end, until the whole sample question shows uncut, because a clipped example cannot teach.
- **Capsule height = the 44px target plus 4–6px of surface each side,** so the control sits inside the field with a visible rim.
- **A card keeps request text and controls apart:** text in the upper band, controls in the lower. In one band the request would wrap round the buttons.
- **Inner radius = outer radius minus padding.** Corners that share a centre look made together.
- **A real form with a real text field,** so it can be focused, typed in and announced as a field. Labels follow `sections/16-contact-forms-and-signup.md` ("Content rules"): the example is never the only label.
- **The field grows with the request to about twice its resting lines, then scrolls inside.** Growth shows detail is welcome; the cap keeps the action and the answer on screen.
- **The field's boundary reaches 3:1 against what is behind it** (`COLOR.md`, the rule role), by edge or by fill. Over a picture, measure on the worst frame.
- **Fill solid, or translucent only as far as measured text contrast allows** on the busiest part of the picture; start solid and lighten with proof. Under `prefers-reduced-transparency` the fill is solid. Media legibility is in `sections/03-hero-media-and-legibility.md`.
- **One soft shadow, falling straight down, wide and pale.** It seats the card as an object to use. A tight dark one makes it a sticker.
- **Focus ring 2px, 2–3px clear of the control,** at 3:1 against the surface. The gap lets the surface show between, so the ring reads as a second shape and not a thicker edge.

### The example

- **Format** is in `sections/04-hero-interactive-and-try-it.md` ("The product's own input, filled in"). This study adds its length: two to three lines at the card's width. One line cannot hold several particulars; four becomes copy to read.
- **Written from the client's real cases,** and recorded in `plan.md` as above.
- **Shown as the field's example, not as typed text.** Focus puts the caret at the start and the first keystroke clears it. Text that must be deleted first is a chore.
- **Live and hand-off wiring only: send on an empty field runs the example.** It is written into the field as a real value first, so what was sent is visible. With enquiry wiring an empty send does nothing but move focus to the field, since a sample message must never reach a person.
- **Contrast 4.5:1 or better** against the surface.

### Controls

- **Every control has a 44px hit area and 8px between hit areas** (`TOUCH.md` §5), whatever its drawn size.
- **Primary: round, drawn at 44–48px,** which makes the drawn shape the target. It is taller than the secondaries by 12–18px: under 12px the difference looks like a mistake, over 18px it no longer belongs to the row.
- **Its inset from the end and bottom edges equals the card's padding.** Even space on two sides looks placed.
- **Rest it on the band's bottom line; do not centre it on the secondaries.** A larger circle centred on smaller pills appears to float. Secondary labels align to each other's text.
- **Secondaries: drawn height = label size plus 16–20px,** quiet fill, no accent, 8px apart, padded out to the 44px area (`motion/micro-interactions.md` §21).
- **Only inputs the tool accepts.** If a control adds something to the request, the tool must use what it adds.
- **The primary's accessible name is the result** (`sections/16-contact-forms-and-signup.md`, "Content rules"). Press feedback: `motion/micro-interactions.md` §1.

### Under the surface

- **Quick starts: two to four, one line each,** close under the surface. Two is the fewest that shows range; past four they become a menu. Pressing one writes its request into the field and moves focus there.
- **Reassurance: up to three short facts on one line,** at small-text size and full contrast. Cost, then commitment, then time. Any that is not true is dropped.
- **A character count shows from the start when the limit is tight** (an example-length request uses half of it or more) and otherwise appears as the request nears it. A far-off limit is noise; a near one is a rule to know before typing.
- **Proof** follows `sections/04-hero-interactive-and-try-it.md` ("Content rules").

### The handed-on answer

What is shown under the surface depends on the wiring. In every case it is recorded from the run in `plan.md` and dated.

- **Live:** the real answer to the example, framed as output (`studies/s18-show-the-work.md`).
- **Hand-off:** a true crop of the page the example opens, with its first result readable, linked to that page.
- **Enquiry:** what the visitor will receive and when: the client's real reply time, who writes, and the shape of a reply (for a quote tool, a real quote with private detail turned to texture). Never a sample conversation that did not happen.
- **Player:** there is no separate answer. The loaded item is the handed-on result, and the next two or three real items follow as a plain list.

Layout and behaviour:

- **A strip of the answer shows above the bottom of the first screen,** tall enough for its heading and one line beneath. Less is a stray rule; more crowds the reassurance. Check at a short laptop window (`TOUCH.md` §6).
- **Flexible space above the copy and above the answer, each with a floor of the page's smallest section gap.** Tall windows share the spare height; short ones never let the parts touch.
- **Live wiring: the visitor's answer replaces the recorded one in the same slot.** The surface never moves.
- **The slot opens as an outcome reveal** (`MOTION.md` principle 9, the approved exception: seen once or twice a visit, confirming a result): 300–400 ms. It stays at 400 ms or under because it sits where the visitor will read next.
- **Acknowledge in the next frame** (`MOTION.md` principle 7): the send control shows its busy state in place. State handling is in `sections/16-contact-forms-and-signup.md` ("Morph in place, never jump", "Failure has a fallback"). If nothing has returned after 1 s, a line of progress appears in the slot.
- **Each submission takes a number, and a response paints only if its number is still the latest.** Otherwise fast repeat presses leave an old answer under a new request. Send is disabled while a request is in flight; the field stays editable.

### Player

- **Cover: a square as tall as the text column beside it,** image cropped to cover. A fixed square stops long titles moving the layout.
- **Title two lines at most, then date and true length.**
- **Progress is drawn from the real file:** a plain bar, or peaks computed from the audio. Bars are 2px or wider with an equal gap, so they survive a low-density screen. An invented wave is decoration posing as data.
- **Played part in the accent, the rest at roughly half its strength,** so position reads from contrast alone; the unplayed part still reaches 3:1.
- **Play at 44px, at the end of the progress row.** Times come from the media's own clock, never a timer, so pausing, seeking and buffering cannot drift.
- **Fetch only the item's metadata until play is pressed.** Starting one item stops any other.
- **Under the player, three facts of about a dozen words each:** the schedule, the running time and the subject. A listener chooses by fit to their time and interests.
- **Which item:** the client's latest real one by date at build time, with the date shown.

### Entrance

The gate is `motion/page-load-and-intro.md` §1. For a working surface this study replaces §5's rise and fill: nav and headline keep §5's order, and the surface does not start hidden.

- **Painted and operable at first paint: the surface, its field, the example, the primary, the secondaries and the quick starts.** None starts transparent, offset, disabled or out of the tab order.
- **Only three things arrive:** the accent (fill or glow on the primary and any accent edge), the ring, and a settle of the primary's scale by a few percent. They arrive in that order, after the headline, inside the budget of `MOTION.md` principle 6.
- **An accent edge opens from the centre outward,** so the last place it reaches is the corner holding the action.
- **Any key press, focus or pointer-down ends the entrance at once** and paints the finished state.
- **Reassurance, answer strip and proof may fade up after the accent,** since none is a task control.

### The one moving detail

- **A light travels once round the primary's rim: one turn of 3–4.5 s, then still.** Under 3 s it looks like a spinner and says "loading". One turn stays inside the five-second line of `MOTION.md` principle 11, so no pause control is needed. There is no repeat, and no loop to seam (principle 13).
- **Constant speed.** Easing gives a motion a beginning and an end, which reads as an event to watch; a steady pace reads as a condition of the control, noticed and then left.
- **Starts 0.3–0.7 s after the last entrance beat** (`motion/page-load-and-intro.md` §9).
- **Any input cancels a running turn** and leaves the ring still and whole.
- **Only the light travels; the button itself stays where it is.** A target that shifts is harder to press.
- **In a player nothing moves until play.** Then the progress moves, and it is information.

### No script

The form posts to the client's tool or results page with the request in the address, or opens the pre-written enquiry. Quick starts are plain links to the same destination with their request filled in. The recorded answer is in the HTML. The player is the browser's own audio control with a link to the file. Script only upgrades these.

## 5. Phone

The phone version is redrawn around the thumb and the keyboard. Type size and targets follow `TOUCH.md` §5 and `sections/04-hero-interactive-and-try-it.md` ("The product's own input, filled in").

- **The control band becomes two rows.** Options on the first. On the second, the primary at the end, under the thumb, with any other input beside it. It is never centred between options, where it loses its rank.
- **Quick starts become full-width rows, 44px tall, 8px apart.** A wrapped cluster is hard to scan and easy to mis-tap.
- **Reassurance goes to one fact per line, or to two facts.** It is never set smaller than the page's small text.
- **The hero has a minimum height in small-viewport units, never a fixed height.** When the keyboard opens, the field scrolls to sit above it with its label in view.
- **Short tier** (`TOUCH.md` §6, under about 500–550px tall): the hero takes its natural height so the surface is not cut, and the answer strip moves below the first view.
- **Keep the surface and its primary in the first view at 360×640.** The answer's heading follows directly.
- **Live wiring:** when the answer lands, scroll so the bottom of the surface and the top of the answer are seen together. The visitor must see which request this answers.
- **Player:** the card restacks into two rows: artwork and text first, then the progress line with play as its last element. Lock-screen and headset controls drive the same state.
- **A fixed one-screen stage** follows `studies/s05-phone-stage.md`.

## 6. Reduced motion

- **The page is complete at first paint,** accent included. The head script never sets the pending marker.
- **No ring travel.** The primary keeps its accent fill and a still, whole ring, ranked by colour and size alone.
- **An accent edge is drawn fully open.**
- **Answers arrive by replacement.** The slot takes its new height at once and a status region says the answer is ready. The busy state stays, since it is information.
- **The player's progress still advances,** in whole-second steps without easing. Position is content.
- **Press feedback** per `motion/micro-interactions.md` ("Reduced motion").

## 7. Use it when / not when

**Suits**

- **service:** a finder, an enquiry tool or a quote tool that really works. The native case.
- **place:** a planner or availability search that returns the place's real rooms, dates or routes.
- **range:** a finder that narrows the real stock.
- **person:** an ask-me box, only if it is answered, with who replies and by when stated on the surface. A player for someone whose work is heard.
- **one-product-variants:** rarely. The product is the surface there; use `studies/s01-variant-stage-retint.md`.

**Not when**

- **No real tool exists.** Tailor does not build a field that only looks alive, a player with invented times, or a "sent" that sends nothing. For a labelled demonstration see `sections/04-hero-interactive-and-try-it.md`; otherwise choose another hero.
- **The example or a quick start fails its recorded run** and cannot be rewritten to pass.
- **The first action is a call or a visit.** A field would invent a step.
- **The tool needs sign-in before any answer.** Use hand-off wiring and say so on the surface, or lead with something else.
- **More than three things must be entered before an answer.** That is a form (`sections/16-contact-forms-and-signup.md`), or `studies/s22-compose-it-yourself.md` when the visitor is building something.
- **First answers are often poor.** The hero would advertise the weakness. Show recorded output instead (`studies/s18-show-the-work.md`).
- **Answers touch health, law or money.** The example and its recorded answer must not read as advice. If they cannot avoid it, use enquiry wiring with a named person.
- **The audio cannot stand as a first impression,** or there is only a trailer.

## 8. Don't take

- No product, service category, request wording, option names, allowance figures or quick-start phrases from any existing design. The example and quick starts come from the client's cases.
- No palette, accent, gradient, font or surface treatment. Edge, glow and ring take the site's own tokens, or are left out when the tokens do not call for them.
- No background picture, footage or scene, and no decoration around the surface.
- No control set. The band holds what this client's tool accepts and nothing else.
- No measurements as a layout. The ranges above start a surface drawn in this site's frame.
- No proof row, counts, faces or badges.
- No cover art, item titles or audio profile.

## 9. Library links

| File and section | What this study deepens | Starting value it should gain |
|---|---|---|
| `sections/04-hero-interactive-and-try-it.md`, "The product's own input, filled in" | Real tools only, the wiring and the recorded run | For a real working tool only (Tailor never fakes one): name one of four wirings in `plan.md` (live, hand-off, enquiry, player) and record the example and every quick start run end to end, with date and result. |
| `sections/04-hero-interactive-and-try-it.md`, "The product's own input, filled in" | Card build and the empty send | Card height from three or four request lines, a one-line gap, the control band and padding; example two to three lines; on live and hand-off wiring, send on an empty field runs the example. |
| `sections/02-hero-statement-and-copy.md`, "The input under the headline" | The handed-on answer | A strip of what really came back for the example (heading and one line) shows above the bottom of the first screen; by wiring it is the answer, a crop of the opened page, the real reply terms, or the next items. |
| `sections/02-hero-statement-and-copy.md`, "One quiet motion that points at the action" | Length of the rim light on a working surface | One turn of 3–4.5 s at constant speed, no repeat; any input cancels it. Only the light travels; the button itself stays where it is. |
| `sections/16-contact-forms-and-signup.md`, "The field is the action" | A question capsule and ranked controls | Capsule widens from 320–480px until the sample question shows uncut; primary drawn at 44–48px, 12–18px taller than secondaries, resting on the band's bottom line, inset equal to the padding. |
| `sections/16-contact-forms-and-signup.md`, "Morph in place, never jump" | Answer timing and stale replies | Busy state in the next frame, progress line after 1 s, slot opens in 300–400 ms as an outcome reveal; a response paints only if its submission number is the latest. |
| `motion/page-load-and-intro.md` §5 "The product boots up" | What may start hidden | Surface, field, example, primary, secondaries and quick starts are painted and operable at first paint; only accent, ring and a few percent of the primary's scale arrive; any input ends the entrance. |
| `motion/micro-interactions.md` §17 "Signals that are actually live" | Player progress | Drawn from the real file, bars 2px or wider with an equal gap, timed by the media clock; nothing moves until play; metadata only until play. |
| `motion/micro-interactions.md` §21 "Hit areas that match what you see" | Small controls on a surface | Secondaries drawn at label size plus 16–20px, pressed at 44px, 8px between hit areas; focus ring 2px, 2–3px clear, at 3:1. |
| `TOUCH.md` §6 "Compositions on a phone" | The control band, keyboard and short tier | Two rows with the primary at the end of the second, never centred; hero at a minimum of the small viewport height so the field clears the keyboard; natural height in the short tier. |
| `COLOR.md`, "Step 2: Assign jobs (roles), then fill them" | A field over a picture | Field boundary at 3:1 on the worst frame; fill solid under reduced transparency. |
