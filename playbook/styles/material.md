# Material

The interface as a set of real sheets stacked at known heights. Every surface has an elevation, and the elevation says what it is: the page at the bottom, cards above it, menus and sheets above those, the button you are pressing moving physically down. States are never a surprise: hover, focus, pressed, selected, disabled and loading each look the same everywhere on the page. The idea is trust through consistency. A visitor who presses one button knows how every other one will behave, and the page feels like a well-made app rather than a brochure.

It is a system style. Its beauty is in the rules being kept, so it needs a small set of tokens decided up front (elevations, state layers, radii, one press behaviour) and applied without exceptions.

## Suits, and why

- **Apps marketed on the web** (a planner, a booking app, a learning app, a banking app). The page behaves like the product, so the visitor gets a preview of how it will feel to use.
- **Consumer services with many small actions** (a clinic's booking flow, a gym's class picker, a library's catalogue). Clear, repeated states lower the effort of every choice.
- **Playful, game-like brands** (language learning, kids' education, a habit tracker). Chunky, pressable buttons with real travel turn every tap into a small reward.
- **Design-system and documentation sites** for a company's own components, where the page itself is the proof that the system holds.
- **Calm tools for overwhelmed people.** Predictability is the calm: nothing behaves in a way you didn't expect.

## Avoid when

- **Luxury, heritage, fashion or art.** System-like states read as software, not as taste.
- **Editorial or long-form reading,** where cards and elevations interrupt the text.
- **A brand whose identity is a look, not a behaviour** (a gallery, a perfumer). The style's strength is invisible in a still screenshot.
- **One-screen poster heroes** where there is nothing to press. The style needs controls to show itself.

## Ranges

| Element | Range |
|---|---|
| **Colour** | A neutral or lightly tinted ground (light L 0.96–0.99; dark L 0.16–0.22), surfaces one step lighter per elevation in dark mode. One primary brand colour for actions, one or two semantic colours (success, warning, error) at matched lightness. Tags and badges are the semantic colour as text on a 10–15% tint of itself, which reads on both light and dark. State layers are the content colour over the surface at fixed opacities (hover about 8%, focus and press about 12%). |
| **Type** | A sturdy sans with clear numerals and several weights: Roboto Flex, Inter Tight, Figtree, Nunito, Public Sans, Lexend. Rounded faces suit playful brands. A strict scale of five or six sizes, each with a named role. Labels in sentence case. |
| **Layout** | An 8px grid (4px for fine detail). Cards at 12–16px radius; pills for small controls; sheets with 24–28px top corners. Clear columns; bottom-anchored primary actions on phones. |
| **Imagery** | Product screens built in HTML, illustrations in one consistent hand, real photographs in cards. Icons from one family at one stroke weight. |
| **Depth** | Five or so elevation levels, each a two-layer shadow (a tight one for the edge, a wide one for the lift), tinted toward the ground's hue. In dark mode, elevation is surface lightness first and shadow second. Elevation is declared once per surface: border *or* shadow, not both. |
| **Motion level** | Subtle is home. Animated works when the motion is the system moving (sheets rising, cards lifting into detail views, progress filling). *What moves:* pressed controls, sheets and menus growing from their trigger, progress bars, toggles, items lifting a level on pick-up. Consistent short durations everywhere. |

## Keeping the client's brand in this style

- **The brand colour is the action colour.** It fills the primary button and the selected state; it is never used on passive surfaces. If it is too light to carry white text, carry ink text on it, or use a darker tone of the same hue for the fill and keep the brand tone for icons and highlights.
- **Derive the state layers from the brand,** not from grey: hover is the brand at 8% over the surface, pressed at 12%. The system then looks like theirs in every state.
- **The brand face is the system face** if it has at least regular, medium and bold and clear numerals. If it is a display face only, it takes the top two sizes and a neutral sans takes the rest.
- **Brand illustrations and icons slot into the system's grid** rather than being redrawn. Match radius and stroke to them, not the other way round.
- **Dark mode is designed, not inverted.** Check the brand colour against the dark surface separately; it usually needs a lighter tone there.

## Signature moves

### The key with real travel

- **Move:** solid buttons sit on a darker edge below them, like a key. Pressing drops the button by exactly the depth of that edge, and the edge disappears.
- **Why it works:** the travel equals the visible depth, so the press reads as a real key going down. It is the most satisfying press on the web and makes playful brands feel like a game.
- **How to build it:** a hard, unblurred shadow 3–6px straight down in a darker tone of the button colour (a pixel or two less on small buttons). `:active` sets the shadow to 0 and translates the button down by the same amount, 80–120ms. Secondary buttons are outlined, with a neutral edge of the same depth. Disabled: roughly half opacity, no edge, no pointer events, and a reason shown nearby. Keyboard focus draws a ring outside the edge so it doesn't fight the travel.
- **Phone:** the same; fire on pointer-down. Stack hero buttons into one column on narrow screens (full width or a comfortable fixed width).
- **Motion level:** all levels. At "none" it still travels; it is feedback, not decoration.
- **When not to use it:** serious or luxury brands. A hard edge is cheerful by nature. Use a plain press (`scale(.97)`) there.

### Tinted tags that work in both themes

- **Move:** every status, category or badge is its colour as text on a pale tint of the same colour, never white text on a saturated chip.
- **Why it works:** the tint carries the meaning at a glance, and the text stays readable on light and dark surfaces without a second set of colours.
- **How to build it:** background at 10–15% of the colour over the surface; text in the colour at a lightness that passes 4.5:1 on that tint (darker on light themes, lighter on dark). Radius small (4–6px) for information, full pill only if it is also a control.
- **Phone:** same; keep tags on one line by trimming words, not by shrinking type below 12px.
- **Motion level:** none.
- **When not to use it:** as decoration. A tag must name a real state or category.

### Shape says kind

- **Move:** decide once which shapes mean what. Round for things you press (pills, circular icon buttons); square-ish corners for things you read (badges, labels, data). Keep it everywhere.
- **Why it works:** the visitor learns to scan by shape. A square-cornered "featured" tag next to round buttons is clearly information, not an action.
- **How to build it:** two radius tokens: one full (999px) for controls, one small (4–8px) for information. Cards take a third, middle radius. Never mix inside one kind.
- **Phone:** same.
- **Motion level:** none.
- **When not to use it:** never; the rule just has to be consistent.

### The icon disc inside the pill

- **Move:** the primary button is a pill with a small circle inside one end holding the icon or arrow, in a contrasting colour.
- **Why it works:** a plain text pill on a soft, low-contrast palette can look like a label. The disc says "this is a control" and gives the eye a point to land on. If the disc is the only saturated colour on a dark screen, it becomes the page's focal point.
- **How to build it:** pill padding about 24px on the label side and 6–8px on the disc side; disc 32–40px. Hover (fine pointer): the gap between label and disc widens a few pixels, or the arrow turns from −45° to 0°, 200–250ms. Press: `scale(.97)`. The disc is decoration for assistive technology; the label names the action.
- **Phone:** same, full width on narrow screens with the disc staying at the end.
- **Motion level:** subtle or animated.
- **When not to use it:** on every button. Give the disc to the one action; secondary actions are a text link whose arrow nudges 4px on hover.

### Sheets that rise from where the thumb is

- **Move:** on a phone, menus and choices come up as sheets from the bottom edge or drop as a rounded sheet under the header, over a dimmed and slightly blurred page.
- **Why it works:** a sheet is a surface at a higher elevation, so it reads as "on top for now" and invites a swipe down or a tap outside to put it away. The bottom of the screen is where the thumb already is.
- **How to build it:** bottom sheet: 20–32px top radius, rises over 350–500ms on a steep ease-out that settles softly; a header sheet: the same radius, drops under the bar. The backdrop fades to 30–50% dark with a light blur. The menu button changes state visibly (its icon becomes a close mark, its fill may invert). Closes on backdrop tap, Escape, a link tap, and resize. Focus moves into the sheet and returns to the trigger. Links inside stagger by 30–50ms, the group done within about 300ms.
- **Phone:** this is the phone version. On desktop the same content is a dropdown growing from its trigger in 150–250ms.
- **Motion level:** subtle and animated; at "none" it appears and disappears with a short fade.
- **When not to use it:** for a menu of two links. Put them in the bar.
- **Variation, on scroll:** the same sheet idea works for the page itself. The section after the hero slides up over it by a small amount with rounded top corners, as if pulled over the picture; on an animated website the overlap grows with scroll. Skip it for formal brands, where it reads as a consumer app.

### Light and dark side by side

- **Move:** when the page presents a system (components, a theme, an app with both modes), show each family twice, in a light panel and a dark panel next to each other, in a grid that shares its borders.
- **Why it works:** pairs prove the system holds in both themes and make any inconsistency obvious. Shared borders make the grid read as one sheet.
- **How to build it:** a two-column grid whose panels share single hairlines (collapse borders so no line doubles); each panel opens with a small label. Type samples carry a meta column with their size and weight, aligned to the sample's baseline.
- **Phone:** one column, light panel then its dark twin; meta columns drop on narrow screens.
- **Motion level:** none or subtle.
- **When not to use it:** marketing pages that are not about the system.

### Controls with honest anatomy

- **Move:** small controls are built to fixed proportions so they look engineered: a toggle's track is a little under twice as wide as it is tall, its thumb inset by the same few pixels on every side; a progress bar fills to its value over about half a second; a tooltip is a dark bubble with a small arrow.
- **Why it works:** consistency at this scale is what reads as "made", and fixed proportions mean the controls survive any brand colour.
- **How to build it:** the thumb travels with `transform`, 150–200ms on the UI curve; the track colour changes with it. Toggles are real switches (`role="switch"` with `aria-checked`). Progress bars show a real value and have a text equivalent.
- **Phone:** the hit area around a toggle is at least 44px tall even though the track is much smaller.
- **Motion level:** all levels.
- **When not to use it:** never invent a control the page doesn't need to show off the system.

## How it turns into slop

The stock version: a generic app-template look with a purple primary, identical white cards each with an icon in a coloured rounded square above a heading, the same soft shadow under all of them, a floating action button that does nothing, and a ripple on every click whether or not it helps.

Checks that catch it:
- **Is every elevation earned?** A card is raised because it can be picked up or opened. Passive content sits flat on the page.
- **Border or shadow, not both.** A hairline under a wide soft shadow across a row of cards is the template.
- **No icon tiles above headings** by reflex. An icon earns its place if it helps scanning, not to fill the top of a card.
- **States are complete.** Hover, focus, pressed, selected, disabled, loading and error on every control. The style promises consistency; a missing state breaks the promise.
- **The brand colour is on the action only.** If it also fills headers, cards and icons, the action stops standing out.
- **No ripple for the sake of it.** If used, it starts from the pointer, lasts under 300ms and is skipped for keyboard-triggered actions.
- **No invented app proof** (fake user counts, stock portraits as "learners"). Real screens and real numbers or none.

## Phone

- **This style is at home on a phone;** design phone first and let desktop spread out.
- **Primary actions bottom-anchored** where they make sense (a booking flow, a sign-up), with `env(safe-area-inset-bottom)` padding.
- **Sheets, not dropdowns,** for menus and pickers. Swipe down or tap the backdrop to close.
- **Press feedback on pointer-down,** with `touch-action: manipulation` on controls so there is no tap delay.
- **Tap targets 44×44px** for anything primary, 8px apart; small visual controls get an invisible larger hit area.
- **Inputs 16px or more** so iOS doesn't zoom.
- **Check at 360, 390 and 430 wide and in landscape.** In landscape, bottom sheets cap their height at about 85% of the screen and scroll inside.
- **Reduced motion:** sheets and menus fade instead of sliding; presses keep their colour and shadow change but lose the travel; progress jumps to its value.
