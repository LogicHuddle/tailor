# Contact forms and sign-up

A form is where the visitor's answer to question 7, **"What do I do now?"** (`STRUCTURE.md` §1), turns into an action. By the time they reach it they have decided they want something. The form's whole job is not to lose them. It must:

1. **Look short and finite.** The visitor should know at a glance how much is asked and when it ends.
2. **Feel safe.** Say what happens to the details and what happens next.
3. **Work for real.** It posts to a real endpoint, a real booking calendar, or opens a pre-written email (`STRUCTURE.md` §5). Never a faked "sent".
4. **Finish properly.** Every state designed: empty, invalid, sending, sent, failed (`STRUCTURE.md` §5).

Choose the shortest honest route first. Most small clients have no backend; a `mailto:` built from the visitor's choices, or a link to their real calendar, is better than a form that pretends. The mail-app route is still a form (name, email, message) that hands off to the mail app (`agents/builder.md` 7b), so `check.mjs` `contact form` sees it.

Related files: `CONTROLS.md` (dialogs, tabs, menus and suggestion lists a form may use). Study: `studies/s24-working-surface-hero.md` (for a real working tool only: a question capsule, ranked controls and the answer slot in a hero).

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| The goal is a list (newsletter, waitlist, launch notice) | **The field is the action** |
| A list sign-up that should not dominate the screen | **The button that becomes a field** |
| A general enquiry for a small business (a plumber, a florist, a solicitor) | **The short card** |
| Appointments (a salon, a clinic, a repair bench, a tutor) | **The booking with defaults** |
| An account or programme with a few real steps | **The steps beside the form** |
| Visitors who don't know what to ask for (a design studio, an IT firm, a renovation builder) | **The conversation** |
| Contact is the main action of the whole site | **The form on the first screen** |

## Layouts

### The field is the action

**What it is.** On a list-building page, the email field itself is the hero's call to action: a short headline, then one pill holding the field with a round submit button inside its right end, then a single line saying what they'll get and how often.

**Suits.** A bakery's weekly bread list, a local paper, a launch waitlist, an allotment society.

**Desktop.** Field width 320–480px, large left padding, small right padding around the round button. Sit the block in the upper-middle third of the screen. A visible label (it can be visually small but must be present and stay visible); the placeholder is an example address, not the label.

**Starting values (s24, for a real working tool only):** for a question capsule on a real working tool, widen the field beyond 320–480px, up to about 560px (a study value outside that range), until the whole sample question shows uncut, because a clipped example can't teach. Its height is the 44px target plus 4–6px of surface each side, so the control sits inside the field with a visible rim. The primary is drawn at 44–48px and 12–18px taller than any secondaries (under 12px the difference looks like a mistake, over 18px it no longer belongs to the row), rests on the band's bottom line rather than centred on them, and is inset from the end and bottom edges by the padding, since even space on two sides looks placed.

**Phone.** Full width minus gutters. The button inside the field needs at least 44px; if the field gets too narrow, the button drops below at full width.

**Motion options.** *None:* still. *Subtle:* the field opens from its centre after the headline. *Animated:* the line under the field (what they'll get) reveals with scroll as the section centres.

**When not.** When the real goal is a sale or booking.

### The button that becomes a field

**What it is.** One quiet button ("Join the list"). Clicking it changes it, in place, into a compact email field with the cursor already in it.

**Suits.** Pages where the list is a secondary action, or where a form on the first screen would feel pushy.

**Desktop.** Both states live in one slot of fixed height, so the layout never jumps. Crossfade between them quickly (150–250ms), each state scaling up slightly as it arrives. Focus moves to the field. Escape or blur with an empty field returns to the button.

**Phone.** Same, but don't autofocus on page load (it opens the keyboard); focus only after the tap, which is what this pattern does.

**Motion options.** *Subtle:* the morph itself. *Animated:* the same, plus the confirmation written into the same slot.

**When not.** When the email field is the main conversion and must be seen by people who scan; hiding it costs a click.

### The short card

**What it is.** Three fields (name, email or phone, message) and one bright button, with the contact details and opening hours underneath for people who would rather call.

**Suits.** Most small service businesses.

**Desktop.** A card of 420–560px. Fields as filled tiles slightly lighter (or darker) than the card, no borders; focus brightens the fill and adds a soft ring. Labels above each field. Contact details below a hairline, each a real `tel:` or `mailto:` link.

**Phone.** Full width. Inputs at 16px or more. The button full width, at least 48px tall.

**Motion options.** *Subtle:* focus and press states only. *Animated:* the card's fields arrive one by one with scroll, the button last.

**When not.** When the client needs structured information (dates, a budget, a service type). Then use the booking or the conversation.

### The booking with defaults

**What it is.** A booking form that starts filled with sensible choices: the earliest realistic date, the most common service, a free first option where the client offers one. It ends on a confirmation with a summary of what was booked.

**Suits.** Clinics, salons, repair shops, tutors, a piano tuner.

**Desktop.** Two columns: the form on one side, a live summary on the other that updates as choices change. Date defaults to the first day the client can really take (not today if they need notice). A select of session types that includes the free option if it exists. The summary is what the confirmation will show.

**Phone.** One column; the summary collapses into a sticky bar at the bottom that expands on tap.

**Motion options.** *Subtle:* the summary's values swap without width jumps (tabular figures). *Animated:* the confirmation's check draws itself, then the summary assembles from the visitor's own choices.

**When not.** Prefer the client's real booking system when they have one; link to it or embed it. A confirmation code is only shown if the booking system really issued one.

### The steps beside the form

**What it is.** A split screen: the form on one half, and on the other a short list of the real steps ("1 Your details, 2 Choose a plan, 3 Confirm") with the current one highlighted. The form is understood as "step 1 of 3".

**Suits.** Memberships, a gym sign-up, a school application, software accounts.

**Desktop.** The visual half about half the width, inset as a rounded card with a small page margin so both halves read as one product. Steps as full-width rows; the active row inverts (light fill, dark number), inactive rows are dim.

**Phone.** The step list collapses to one line above the form ("Step 1 of 3: your details") with a thin progress bar.

**Motion options.** *Subtle:* steps arrive in a short stagger. *Animated:* the highlight slides to the next step when the current one is done.

**When not.** If it is really one step, the list is invented friction.

### The conversation

**What it is.** The form asks like a person would. The first step is a set of multi-select chips ("What do you need? Website / Shop / Bookings / Not sure"), then a short message box, then contact details. The heading can type itself out like a message.

**Suits.** Clients whose visitors don't know the vocabulary: a joiner, a garden designer, an IT support firm, an architect.

**Desktop.** Start with the shortest route for people who already know what they want: the email address written out as a link, then an "or" divider, then the guided form. One question per step, each with a short heading. Where the choices have faces (kinds of project, rooms, services), the first question can be a grid of picture cards with round checkboxes rather than chips. Chips are real checkboxes styled as pills, with a visible checked state that doesn't rely on colour alone. A "back" link on every step. The answers are carried into the final message (and into a `mailto:` body if there is no backend).

**Phone.** Chips wrap; each at least 44px tall. The step heading stays visible above the keyboard.

**Motion options.** *Subtle:* steps slide in from the right. *Animated:* the chosen chips gather into the message box as a written summary ("I need a website and bookings."). Either way, a confirmation strip repeats the choices back before sending, so the form feels answered, and the sent state promises a response time.

**When not.** When three fields would do. Steps cost time.

### The form on the first screen

**What it is.** Contact is the main action, so the form sits on the hero itself: a solid card in one lower corner, opposite the headline, over a real photograph or footage of the client's work.

**Suits.** A builder, an emergency locksmith, an agency whose site exists to start conversations.

**Desktop.** The card is solid (not glass), so fields have stable contrast over any image. Three or four fields.

**Phone.** The headline and a single button first ("Get a quote"); the button scrolls to the form directly below. Never a full form over a photo on a phone.

**Motion options.** *Subtle:* the card rises once after the headline. *Animated:* the photo subtly settles as the card arrives.

**When not.** When visitors need to be persuaded first. The form then waits until the page has made its case.

### Sign-up beside a real member

**What it is.** A split screen with a large photograph of a real customer or member at work and the result they got, beside a short sign-up form that asks one friendly question. The proof sits right beside the commitment.

**Suits.** Co-working spaces, clubs, courses.

**Desktop and phone.** As "the steps beside the form", with the photo and quote in place of the steps; on a phone the photo becomes a short band above the form.

**Motion options.** *Subtle* only.

**When not.** Without a real person and permission. Never a stock face with an invented quote.

## Moves and moments

### Calm fields

- **Move:** fields are filled tiles without borders, a step lighter (on dark) or darker (on light) than their ground; focus adds a soft ring; any rule the visitor must follow (a password length, a date format) sits under the field before they type.
- **Why it works:** borderless fills reduce line noise; a hint shown early prevents the error instead of reporting it.
- **How to build it:** fields 44–52px tall, radius matching the buttons, a 2px focus ring at moderate contrast plus a visible `:focus-visible` outline. Placeholder and helper text must still pass contrast (4.5:1 for helper text). The primary button presses to 0.97–0.98.
- **Phone:** inputs at 16px or more; the right `type`, `inputmode` and `autocomplete` on every field so the phone offers the right keyboard and autofill.
- **Motion level:** none or subtle.
- **When not to use it:** never; this is the floor.

### Morph in place, never jump

- **Move:** any change of state (button to field, field to sending, sending to sent) happens in the same slot, with the same size.
- **Why it works:** the visitor's eye stays where they acted. A layout jump during submit makes people think it failed.
- **How to build it:** a fixed-height container; states stacked; crossfade with a slight scale-up over 150–250ms. The submit button keeps its label beside a spinner while sending ("Sending…"), and is disabled only while the request is in flight.
- **Starting values (s24, for a real working tool only):** when a hero surface sends to a real tool, the send control shows its busy state in the next frame, and if nothing has returned after 1 s a line of progress appears in the answer slot. The slot opens in 300–400 ms as an outcome reveal (the approved exception under `MOTION.md` principle 9), kept at 400 ms or under because it opens where the visitor reads next. Each submission takes a number and a response paints only if its number is still the latest, so fast repeat presses never leave an old answer under a new request. The field stays editable while send is disabled.
- **Phone:** same.
- **Motion level:** subtle.
- **When not to use it:** long forms, where errors must appear next to fields.

### The confirmation stays

- **Move:** after sending, the confirmation is written into the same place (the arrow turns into a check, the field's text becomes "Thanks, we'll reply by Friday") and it stays.
- **Why it works:** feedback where the visitor was looking. A confirmation that disappears after a few seconds leaves people unsure it worked.
- **How to build it:** a `role="status"` region that says what happens next and when. If you want the field back, add a small "Add another" link instead of resetting on a timer. Typing the message in letter by letter is fine on an animated page, at around 40–60ms a character, as long as the full text is in the live region at once.
- **Phone:** same; scroll the confirmation into view if the keyboard was covering it.
- **Motion level:** subtle or animated.
- **When not to use it:** never skip the confirmation; skip only the typing on calm pages.

### Errors that say what to do

- **Move:** an invalid field is marked after it loses focus, with a message under it that says how to fix it.
- **Why it works:** errors while typing feel like nagging; errors only on submit send people hunting.
- **How to build it:** `aria-invalid="true"`, message linked by `aria-describedby`; on submit, focus the first invalid field (a longer form uses "The list of problems" below). Each cause gets its own message, built from the label's own words: "Enter your phone number" when it is empty, "Phone number must have at least 10 digits" when it is short. Never "This field is required", "Invalid input" or "Oops". Keep what was typed, wrong answers included. Mark the field with words and a border, never colour alone. Never block paste or keystrokes. Enter submits a single field.
- **Phone:** the message sits under the field, not in a toast that the keyboard hides.
- **Motion level:** subtle: the message slides down 4–6px and fades in; no shake.
- **When not to use it:** never.

### The list of problems

- **Move:** when a longer form is sent with mistakes, a short box appears above its first field: a plain heading ("Two things to fix"), then one link per problem. Each link goes to its field.
- **Why it works:** on a long form the first mistake may be off screen, and marking only that one hides the rest. The list says how much is left, and each link is a way there.
- **How to build it:** a container with `tabindex="-1"` and a heading, filled on submit, then focused, so a screen reader reads it and the page scrolls to it. The link text is the same sentence as the message beside the field. A link moves focus to the field itself; for a group (a date, a set of radios) to the first part that is wrong, or the first part if you can't tell. Leave the list as it is while the visitor works through it; rebuild it on the next submit. Field messages still clear as each one is fixed.
- **Phone:** the same. Give the box a `scroll-margin-top` as tall as the sticky bar, or its heading lands underneath.
- **Motion level:** none. It appears at once; the visitor is waiting for it.
- **When not to use it:** a form that fits on one phone screen with its button. Focusing the first invalid field is quicker there.

### The check before sending

- **Move:** the last step of a form with real steps shows every answer in a plain list, each with its own "Change" link, above a button that names what sending does ("Send my booking request").
- **Why it works:** people catch their own mistakes when they see the answers together, and they can tell that nothing has been sent yet.
- **How to build it:** a `<dl>` with short labels, not the full questions. Leave out questions the visitor never saw; show a skipped optional one as "Not given". "Change" opens that step with its answer still filled in, and its button returns straight to this list, unless the new answer raises another question. Each link's accessible name says what it changes ("Change preferred date"). Say above the button that the request isn't sent until it is pressed.
- **Phone:** label above answer, "Change" at the row's end with a 44px target.
- **Motion level:** none or subtle: the row that was changed holds a tint for a moment on return.
- **When not to use it:** a single-screen form. The answers are already in view.

### Dates that match the question

- **Move:** choose the control by what the visitor knows. A date they know by heart (a birthday, a wedding) is typed. A date they must choose (an appointment, a delivery) is picked from what is really free.
- **Why it works:** paging a calendar back forty years is slow, and typing a date without seeing which days are free is a guess.
- **How to build it:**
  - *Known date:* three short text fields (day, month, year, in the order the client's country writes them) in a `<fieldset>` whose `<legend>` is the question. `inputmode="numeric"` on day and year. Accept a month as a number, a name or a short name, so leave the month's keyboard as text. Never jump the cursor to the next field: it breaks correcting and Shift+Tab. For a birthday, `autocomplete="bday-day"`, `bday-month` and `bday-year`.
  - *Chosen date:* a short list of the real free days as radio buttons when there are few; otherwise `<input type="date">` with `min` and `max`, which brings the phone's own picker. Build a custom calendar only when it must show availability by day.
  - *Rough date* ("some time in spring"): a few choices or a text field. Don't demand a day nobody has decided.
- **Errors:** name the part and the rule: "Wedding date must include a year", "Wedding date must be in the future". Report one problem per date: a missing part first, then an impossible one (month 13), then a broken rule.
- **Phone:** the three fields stay on one row, each as wide as its answer.
- **Motion level:** none.
- **When not to use it:** when the client's booking system already picks the date.

### Addresses that accept real addresses

- **Move:** ask only for the part of the address the job needs. A quote may need a postcode or a town; only a delivery needs all of it.
- **Why it works:** an address is the longest thing a form asks for, and strict formats turn away people whose address is fine.
- **How to build it:** separate fields when the countries served are known, each with its `autocomplete` token (`address-line1`, `address-line2`, `address-level2` for the town, `postal-code`) and a width that suggests the answer's length. One `<textarea autocomplete="street-address">` when addresses can come from anywhere. Accept postcodes in any case, with or without spaces and punctuation, and tidy them yourself. Require only what the job can't be done without. If the client has a real address look-up, always offer typing it in as well.
- **Phone:** one column; autofill does most of the work, so test that it fills every field.
- **Motion level:** none.
- **When not to use it:** a general enquiry. Leave the address out.

### Failure has a fallback

- **Move:** if sending fails, say so plainly and give the client's email address and phone in full, with the visitor's message kept in the field.
- **Why it works:** a lost message is a lost lead. A visible fallback keeps it.
- **How to build it:** keep the typed values; show the address as a `mailto:` link that carries the message as its body.
- **Phone:** the fallback phone number is a `tel:` link.
- **Motion level:** none.
- **When not to use it:** never.

### A desktop route for phone actions

- **Move:** an `sms:` or `tel:` link gets a second control beside it that copies the number or the message.
- **Why it works:** on most desktops those links do nothing useful, so the visitor at a desk is left with no way to act.
- **How to build it:** a button that writes the text to the clipboard and shows "Copied" in a `role="status"` region. If the clipboard is refused, select the text so the visitor can copy it by hand.
- **Phone:** the `sms:` or `tel:` link leads; the copy button can stay as the second choice.
- **Motion level:** none or subtle: the status fades in.
- **When not to use it:** never, when the action is an `sms:` or `tel:` link (`STRUCTURE.md` §5).

### A short form looks short

- **Move:** show the size of the ask: few fields, one obvious button, steps numbered only when there really are steps.
- **Why it works:** perceived effort decides whether people start.
- **How to build it:** three to five fields for an enquiry; optional fields marked "optional" (rather than starring required ones); related fields share a row on desktop (first and last name). Social sign-in, where real, in a two-column grid above an "or" divider.
- **Phone:** shared rows stack.
- **Motion level:** none.
- **When not to use it:** never.

### Scroll moment: the reassurance ticks in

- **Move:** beside the form, a short list of what happens next ("We read every message", "Reply within one working day", "No mailing list unless you ask") ticks in, item by item, as the form scrolls to the centre.
- **Why it works:** the reassurance arrives as the visitor reaches the decision, and the ticks say "checked".
- **How to build it:** each item's check path draws (stroke dash offset) over its own slice of section progress; the text fades with it. Items must be true.
- **Phone:** the list sits above the form, the same mapping.
- **Motion level:** animated. Reduced motion: all ticked.
- **When not to use it:** when there is nothing true to say.

### Scroll moment: the field opens as the section centres

- **Move:** the field grows from its centre to full width as the form section reaches the middle of the viewport, and the button settles inside it.
- **Why it works:** the motion points at the one place the visitor should act.
- **How to build it:** width mapped from about 20% to 100% across progress 0.25–0.5; the field is fully usable at any width (focusing it jumps it to full).
- **Phone:** the same, over a shorter stretch.
- **Motion level:** animated. Reduced motion: open.
- **When not to use it:** multi-field forms.

### Scroll moment: the steps light in order

- **Move:** in a multi-step form, the step list beside it lights one step at a time as the visitor scrolls past a short explanation of each.
- **Why it works:** the visitor understands the whole process before step one.
- **How to build it:** a pinned step list; each step's highlight mapped to a slice of progress; at the end the list stays on step 1 next to the form.
- **Phone:** no pin; the steps sit as a compact list above the form.
- **Motion level:** animated. Reduced motion: all steps shown, step 1 highlighted.
- **When not to use it:** one-step forms.

### Scroll moment: the route draws to the door

- **Move:** for clients whose service is getting something from A to B (a courier, a removals firm, a mobile mechanic), a simple map beside the form draws its routes as the section scrolls in: curved paths stroke themselves, small markers travel along them, stops pop in, and the last path ends at the visitor's side of the map.
- **Why it works:** the service becomes something you watch happen, and the drawing ends at the point where the visitor asks for it.
- **How to build it:** a few SVG paths, each drawn by stroke dash offset over its own slice of section progress; markers placed by length along the path; stop dots scale in as the line reaches them. Keep it to three or four routes and real places the client serves.
- **Phone:** one or two routes, above the form at full width; markers off if they crowd.
- **Motion level:** animated. Reduced motion: routes drawn, markers parked at their ends.
- **When not to use it:** services with no movement in them; maps of places the client doesn't really serve.

## Content rules

- **Labels stay visible.** Placeholders are examples, never the label.
- **The button names the result:** "Send message", "Book Tuesday 10:00", "Join the list". Not "Submit".
- **Say what happens next** and when, in the confirmation and once near the button.
- **Say what you do with the details** in one line next to email fields ("Only to reply. No list.").
- **Counts near the field** (subscribers, people waiting) only if current, real and dated.
- **No booking codes, order numbers or "we've emailed you" unless the system really did it.**
- **Field count:** enquiry 3–5; newsletter 1; booking as many as the client really needs.
- **Leave out:** CAPTCHAs unless spam is a real problem, "How did you hear about us?" as a required field, fake urgency ("Only 3 spots left").

## How it turns into slop

- **The stock version:** a glass card over a dark video, placeholder-only fields at low contrast, a gradient pill "Submit →" button, and a success message that appears for two seconds and resets, whether or not anything was sent.
- **Checks that catch it:**
  - Does pressing submit really deliver something? Test it. If not, use `mailto:` or a booking link.
  - Can you see every field's label while typing in it?
  - Is any text in the form under 4.5:1 (placeholders and helpers included)?
  - Is every input at least 16px on a phone?
  - Does the success state stay, and say what happens next?
  - Does failure show the fallback address?
  - Is there a count, rating or quote near the field that the client can't prove?
  - Tab through: is the focus always visible, and does Enter submit?
  - Send it empty: does each message say what to enter, in the label's words, and does focus land on the first problem or on the list?
  - Is everything still there after an error, wrong answers included?
