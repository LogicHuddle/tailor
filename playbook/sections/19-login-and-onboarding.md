# Log-in, sign-up and onboarding

These screens come after the visitor's last question, **"What do I do now?"** (`STRUCTURE.md` §1). The answer is now being carried out. Someone is signing in, joining, or telling the product about themselves. The jobs:

1. **Let returning people in fast.** For them it's a doorway. Nothing may slow it: no entrance longer than a second, no video before the form is usable.
2. **Give newcomers a reason to finish.** One image or one line can carry what the product makes possible. The form stays the calmest thing on screen.
3. **Make the effort look finite.** Sign-up feels short when its steps are visible and few.
4. **Be accessible and forgiving.** Labels that stay visible, the right input types, errors that say what to do, and every state designed (`STRUCTURE.md` §5).

Build these only when the client really has accounts or a waitlist. A brochure site with a fake "log in" button is invented functionality.

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| A tool people use daily; the log-in should be instant and quiet | **The quiet card** |
| A product with an aspiration to sell (creative tools, travel, property) | **Form over the scene** |
| A product whose brand trait fits one image (speed, care, precision, warmth) | **The metaphor split** |
| Sign-up with two or three real steps | **The visible steps** |
| Onboarding that needs preferences (topics, services, goals) | **Choices as tiles** |
| A pre-launch product or a newsletter, where joining *is* the page | **The field is the hero** |
| Several ways to sign in, one of them safer | **Recommended method first** (combine with any) |

## Layouts

### The quiet card

**What it is.** A centred card on the brand's ground: logo, a one-line greeting, the fields, the button, one link for a forgotten password, one for creating an account. No picture.

**Suits.** Dashboards, accounting software, booking back-offices, anything opened many times a day.

**Desktop.** Card 360–440px wide. A thin brand detail (a rule in the accent colour, the logo mark large and faint in a corner) is enough character.

**Phone.** The card loses its border and fills the width with 20–24px margins. Inputs at 16px or larger; the button full-width and at least 48px tall; safe-area padding at the bottom.

**Motion options.** *None:* nothing moves. *Subtle:* the card settles from about 0.99 scale and a few pixels lower over half a second. *Animated:* the same, plus a field-level "draw" of the focus line. Restraint is the point.

**When not.** First-time sign-up for a product that needs to sell itself.

### Form over the scene

**What it is.** A full-bleed, slow scene from the client's world behind everything (a still with a registered loop), the pitch in one corner and the form as a floating card on the other side. The returning user gets a mood beat; the newcomer sees what the product makes possible.

**Suits.** Creative software, travel, property, hospitality, any product where the outcome is visual.

**Desktop.** Card about 40–45% of the frame's width with an even margin to every edge. Shade only where the pitch sits (`sections/03-hero-media-and-legibility.md`, "Shade where the words are"), so the centre of the scene stays vivid. Tie the accent to the action: the one accent colour marks the button label, the links and any active state.

**Phone.** A portrait composition: the scene becomes a band at the top with the pitch on it, and the form below on solid ground. Drop the subline on short screens. Landscape phones get their own frame with the form beside a narrow band.

**Motion options.** *None:* the still. *Subtle:* the loop fades up over the still as soon as it has a frame to show; the card rises. *Animated:* headline lines wipe up out of a clip, then form parts rise in reading order (see "Entrance in reading order").

**When not.** Tools used many times a day.

### The metaphor split

**What it is.** One image whose subject carries the brand trait fills one column; a short promise sits at its foot; the form card is on the other side. "Speed and focus" can be a kingfisher mid-dive. "Care" can be hands mending a net. "Precision" can be a watchmaker's loupe.

**Suits.** Monitoring tools, security, health, any product whose value is a quality rather than an object.

**Desktop.** The image column gives width back gradually as the window narrows (`sections/05-hero-composition-and-scaling.md`, "The ramped split"), so the form never jumps. Use a looping clip with a poster still of the same subject so the first paint is the photo. Scale the promise text with the image's own cover scale, capped well short of its column's full width.

**Phone.** The image becomes a band (about a third of the small viewport height); the card overlaps it by 20–32px with rounded top corners and an upward shadow. A dark scrim and white headline appear only here, where the headline sits on the band.

**Motion options.** *None:* still. *Subtle:* the loop plays; the image itself never animates in code. *Animated:* entrance in reading order.

**When not.** When the image's mood fights the subject: a hunting animal for a nursery, a storm for a counselling service.

### The visible steps

**What it is.** The picture column carries a short checklist of the sign-up's real steps ("Your details", "Your workspace", "Invite your team"), with the current one highlighted, so the form beside it reads as "step 1 of 3".

**Suits.** Any sign-up with two to four real steps: a clinic's patient registration, a workspace set-up, a supplier application.

**Desktop.** The visual column is an inset rounded card with a small page margin, content pinned to its bottom. Steps are full-width rows: the active row inverted (light fill, dark number disc), the rest dim.

**Phone.** The checklist collapses to a "Step 1 of 3" line with a thin progress bar above the form.

**Motion options.** *None:* steps change state instantly. *Subtle:* steps stagger in after the form is ready (100–150ms apart). *Animated:* on each step, the highlight slides down to the next row and the form content changes with a short horizontal slide in the direction of progress.

**When not.** A single-step form. Don't invent steps to fill the column.

### Choices as tiles

**What it is.** Onboarding questions answered by tapping large tiles (icon, name, one line), not by typing: a grid of services, interests or goals, with a small "choose all that apply" above the question.

**Suits.** Content products, marketplaces, clinics triaging a visit, studios qualifying an enquiry.

**Desktop.** A 2×2 or 2×3 grid of real buttons with `aria-pressed`. The selected state is visibly different in more than colour: a filled check, a stronger border, a deeper fill. Offer an easier way when it helps (a voice button for people who'd rather talk), and a clear "Continue".

**Phone.** Two columns of tiles at least 88px tall; the Continue button sticks to the bottom with safe-area padding.

**Motion options.** *None:* state changes only. *Subtle:* a tile presses to 0.97 and its check draws in. *Animated:* chosen tiles send a small copy of their icon to a summary row at the bottom.

**When not.** Questions with more than about eight answers; use a searchable list.

### The field is the hero

**What it is.** A short identity headline and, directly under it, the email field as the dominant control, with the submit button nested inside the field's right end. The explanation comes *below* the field. The same action is the only button in the nav.

**Suits.** Pre-launch products, newsletters, waitlists, events.

**Desktop.** A pill-shaped field with a visible label (it can sit above the field, small), the submit as a round or pill button inset a few pixels from the right edge. Below, two or three short reasons to join and what happens next.

**Phone.** Field and button stay together if the button label fits; otherwise the button drops under the field at full width.

**Motion options.** *None:* still. *Subtle:* the field draws its outline once on load. *Animated:* as the page scrolls, the field docks into the nav, so the action is always one tap away.

**When not.** Products that need explaining before anyone would leave an address.

## Moves and moments

A log-in screen usually doesn't scroll. On an animated website its moment is the entrance and the response to each action. When the phone version does scroll, the picture band gives way to the form as the visitor scrolls, compressing from its full height to a slim header.

### Entrance in reading order, never in the way

- **Move:** the screen assembles in the order it's read (surface, promise, form fields top to bottom, button, secondary actions, fine print), and it is usable at once.
- **Why it works:** the eye is led to the form; nothing is ever waiting to be clicked.
- **How to build it:**
  - The card settles first (a short rise of around 8–16px and a hair of scale, well under a second). Headline lines rise out of a clip a beat apart, then the fields, the button and the alternatives, with gaps that shrink as the sequence goes on (`MOTION.md`, choreography).
  - One strong ease-out for the main beats, a softer one for small parts. Smaller distances on phones.
  - Hide the pre-entrance state only behind a class that script adds before first paint, so a page without script is simply visible; a safety timer of a few seconds removes the class whatever happens.
  - Start when fonts are ready or after a short timeout, whichever comes first. After the last beat, remove the entrance's animations and inline values altogether, leaving the stylesheet in sole charge of the finished page; a left-over transform or fill would otherwise fight later hover, focus and resize states. Run once, never again on resize.
- **Phone:** the same order, shorter distances.
- **Motion level:** subtle or animated. Under reduced motion: everything visible, no entrance.
- **When not to use it:** a tool opened many times a day. Keep its entrance under 400ms, or none.

### Recommended method first

- **Move:** put the strongest sign-in option first, as the one solid, full-width button with a small tag ("most secure", "fastest"), then a divider, then the password form, then third-party options.
- **Why it works:** it steers people to the best option without hiding the others.
- **How to build it:** the recommended button is the tallest control (44–48px), with its icon, label and tag. The password submit is a smaller solid button; third-party providers use light outline buttons with their standard marks. One solid control per group.
- **Phone:** all full-width, in the same order.
- **Motion level:** any.
- **When not to use it:** when the client offers only one method.

### Forms that forgive

- **Move:** small details that remove every moment where the visitor is punished without explanation.
- **Why it works:** a log-in that fights you reads as a product that will.
- **How to build it:**
  - Labels always visible.
  - The right `type` and `autocomplete` (`username`, `current-password`, `new-password`, `one-time-code`).
  - Paste never blocked.
  - "Forgot password?" beside the password *label*, not below the field.
  - A reveal toggle that draws a slash through the eye icon when the text is shown, with an accessible name that changes too.
  - Password rules shown as a short hint before typing, not as an error after.
  - The submit button stays enabled. Validate on submit or after a field is left, focus the first error, and disable the button only while the request is in flight, with a "Signing in…" label.
- **Phone:** inputs at 16px or more, `enterkeyhint` set, tap targets at least 44px including the reveal toggle and checkbox.
- **Motion level:** any. Error messages appear with a short fade, never a shake on reduced motion.
- **When not to use it:** never; this is the floor.

### A still that breathes

- **Move:** make a still picture feel alive with light alone. Lay two soft glows over the photograph where its own light already is, a warmer one that swells and dims at the source and a cooler one that slides slowly through whatever the light falls on, and give each its own tempo.
- **Why it works:** life without video weight, and nothing that could distract from the form.
- **How to build it:** two radial gradients in screen blend over the photo. One breathes opacity between about a third and full while scaling 10–20%. The other drifts a few percent sideways. Use periods of several seconds that don't divide evenly, so they never sync, on a symmetric in-out ease.
- **Phone:** off. It saves battery and keeps the form calm.
- **Motion level:** subtle or animated; off under reduced motion.
- **When not to use it:** photos without a visible light source.

### A character on a stage

- **Move:** give a playful product one mascot or object on a plinth, with a ring (an orbit, a ribbon, a hoop) passing round it: the far half of the ring behind the object, the near half in front.
- **Why it works:** one object passing through another reads as real depth even when every layer is flat; the plinth presents the object like an exhibit.
- **How to build it:** three flat layers in one scene: the far arc, the cut-out object, the near arc. A small moving accent on the near arc (a dot, a spark) shows the ring's direction. Keep any backdrop shape faint so the object stays the only focus.
- **Phone:** the showcase hides and the form fills the screen, or the object shrinks into a band above the form.
- **Motion level:** subtle (the dot orbits) or animated (the object turns on scroll of the phone layout).
- **When not to use it:** serious subjects where a mascot undermines trust.

### One grid for the phone

- **Move:** on phones, the two panels of a split dissolve into one sequence: a picture band with the logo and headline, then the form, then a second picture band with any real testimonials and the fine print.
- **Why it works:** a real phone layout from the same markup, with the form in the middle where the thumb is.
- **How to build it:** at the width where the split stops fitting (usually somewhere around 700–800px), panel wrappers become `display: contents` so their children are rows of one grid. The two picture bands can be the grid's own pseudo-elements, each positioned to show a different, useful part of the image. Light layers off. Inputs at 16px, taller buttons, larger hit areas, safe-area padding top and bottom.
- **Phone:** this is the phone version.
- **Motion level:** any.
- **When not to use it:** a single-column design already.

### Join the outcome, not the form

- **Move:** on a sign-up form, show the person the form is for: a real member, client or student, at work, with their own words on the photo card.
- **Why it works:** a form becomes a step toward someone else's real result.
- **How to build it:** a large photo card beside a short form that asks one friendly question first. The quote sits on a band at the bottom of the card, with a blurred, tinted gradient masked up from the edge. Only with a real, permitted person and quote (`STRUCTURE.md` §3).
- **Phone:** the card shrinks to a band with the quote in two lines, or moves below the form.
- **Motion level:** any; subtle adds a slow, forward-then-reversed camera orbit loop on the photo.
- **When not to use it:** when there is no real person who agreed to be shown.

## Content rules

- **Words:** a greeting of up to five words, an optional promise of up to twelve, labels of one or two words, and button labels that say what happens ("Sign in", "Create account", "Join the waitlist").
- **Proof beside the form is real or absent.** Usage numbers, customer marks and testimonials only from `facts.json`. A "join 10,000 makers" line with no source is invented proof.
- **Never pre-select choices** in onboarding tiles or consent boxes to steer people. Show an example in the hint text instead.
- **Response promises are real.** "We'll email you within a day" only if the client does.
- **Fine print:** links to terms and privacy in full contrast, not at 40% opacity.
- **Leave out:** fake "secure" badges, a disabled submit with no reason, captcha unless the client really needs it, a password-strength meter that blocks without explaining.

## How it turns into slop

The stock version: a split screen with a gradient blob on the left, "Welcome back" and a two-field form on the right, placeholders instead of labels, a disabled grey button, a social proof line nobody can verify, and a 2-second entrance every single visit.

Checks:
- **Time to first keystroke** for a returning user: the field must accept typing within 300ms of the form appearing.
- **Labels visible** with all fields filled.
- **Submit enabled** until the request is sent.
- **Every state written and shown:** empty, invalid, sending, failed (with the fallback), succeeded.
- **Password managers fill it** (correct `autocomplete` and `name`).
- **Phone at 360, 390, 430 and landscape:** form visible above the keyboard, no zoom on focus, button reachable.
- **Every claim beside the form** traces to `facts.json`.
