# Page structure: the visitor's questions, in order

The hero gets someone to stay. The rest of the page decides whether they act. A visitor arrives with a short list of questions and leaves at the first one the page doesn't answer. **Plan the sections as answers to those questions, in the order people ask them.** Then the motion map decides how each answer moves.

> Hero examples are everywhere; good whole pages are rare, so page order can't be learned by example. This file fills that gap.

---

## 1. The question sequence

| # | Visitor's question | Section that answers it | What counts as an answer | Good form |
|---|---|---|---|---|
| 1 | **What is this?** | Hero | The product acted out, one plain sentence, the one action | The product acted out (`README.md` step 2) |
| 2 | **Is it for me?** | Problems / who it's for | The client's own problem statements, grouped as they really group. Picking one should *do* something (fill the form, filter the page) | LogicHuddle's problem picker (the reference build) |
| 3 | **How does it work?** | Process / stages | A real sequence, drawn so the layout itself says "sequence" (steps, staircase, timeline to scale) | Stages drawn as steps or a timeline to scale |
| 4 | **Why should I believe it?** | Proof | The strongest *real* proof on the proof ladder (section 3) | Real case studies that open in place; real quotes, never invented |
| 5 | **What does it involve?** | Pricing, commitment or timeline | Cost, duration, what the client does and what they get, as the client states it | One option clearly recommended |
| 6 | **What could go wrong?** | FAQ / objections | The real objections a buyer has, answered in the client's words. Not filler questions | A short FAQ next to the closing action |
| 7 | **What do I do now?** | Closing action + contact | The same one action as the hero, made as easy as possible (section 5) | A contact block with the one action and a real fallback (see 5) |
| – | *Where is everything?* | Footer | Real contact details, the sections again, legal. | Study footers on their own; there are many good ones |

**Rules**

- **Leave a question out only on purpose.** A brand with no prices can skip 5, but say so in the brief. Don't cover it with vague copy.
- **Order can change, and the reason goes in the brief.** A product that is hard to believe puts proof (4) straight after the hero. A familiar service puts process (3) first.
- **One section, one question.** If a section answers none of them, cut it. If it answers two, split it or choose one.
- **For one object told step by step** (`DIRECTIONS.md` §3), the sections are the steps of using it, in the order a buyer uses it (unfold, fit, switch on, use, choose a colour), not one block per question. The questions are still answered, inside the steps: "how does it fit?" is the fit step, "does it work?" is the use step, with the buyers' own words as proof, and "what does it cost?" is the buy card after the last step. Write in the plan which step answers which question; a question no step answers gets its own short section or is left out on purpose.
- **5–8 sections is the usual range** for a single motion page. Longer pages need a reason, such as a long-form story.
- **Headings state the answer, not a label.** "Two weeks from problem to deployed fix" instead of "How it works". Use the client's own sentence where one exists (`LESSONS.md` #5).

## 1b. Design the order: two or three page structures, then choose

The question sequence is a default, not an answer. Copying the client's current section order is the easy way to skip this step, and it is the rut for structure (`LESSONS.md` #18).

Before the page plan, write **two or three structures**, each a list of sections with one line on who it serves best. Make them really different:

- **The default:** the question sequence above, adapted.
- **Lead with the strongest proof or the most unusual answer:** for example, a person's honest "what I'd change" before their projects, or a client's results before their process.
- **The shortest path for the visitor in a hurry:** a recruiter, a buyer comparing three suppliers. What would they need in 30 seconds, and in what order?

Choose one and write in the brief **why it won and what the others would have done better**. Use the persona walks in `SCORECARD.md` to decide. If the chosen order matches the client's existing site, say why that order is right, not just familiar.

## 2. The page plan (goes in the brief)

Write this table before building. It merges with the motion map: one row per section.

| # | Visitor question | Section | Answer (client's words) | Proof (`facts.json` key) | Motion: what moves and what it explains | Touch version | Technique |
|---|---|---|---|---|---|---|---|

Every cell must be filled. An empty "Proof" cell means the section makes a claim the client hasn't backed; an empty "Touch version" cell means the phone version hasn't been designed (`TOUCH.md`).

## 2b. Sketch before building: three ideas for the sections that matter

The first idea for a section is usually the obvious one. For **the signature section and at least two others** (the ones carrying the most weight in the plan), sketch **three ideas** before writing code:

- each sketch is rough: ASCII, a short paragraph, or a 30-minute HTML/canvas test; a sketch of the moment, not the finished section;
- the three differ in idea (what the section shows and what moves), not just in layout;
- each says what it explains about the subject, and how it works on a phone.

**Where the three ideas come from: the section and motion files.** Each file in `sections/` opens with a decision table ("Choosing a layout") and lists layouts and scroll-linked moments for each motion level. For each sketched section:

1. open its file in `sections/` (for example `08-how-it-works.md` for process), read the decision table against this client's content and take the **two or three rows that fit** as the starting ideas;
2. open the `motion/` file for the moment each idea needs, and take its technique, reduced-motion version and phone version;
3. read the file's slop tells and content rules, and strike any idea that hits one.

At least one of the three ideas must come from a different row of the table from the obvious one. In the brief, each sketch names its file and row, for example "`sections/08-how-it-works.md` → Staircase of stages".

Write the three in the brief, pick one, and record **why it won and why the others lost**.

Sections that aren't sketched still name their `sections/` file and the row chosen, in the page plan's "Technique" column. A section planned without opening its file is the default, not a decision.

## 2c. Critique the plan before the build

A separate critic (`LESSONS.md` #11) reads the brief, the chosen structure, the page plan and the section sketches, and answers in `check/plan-critique.md`:

0. The critic opens the `sections/` files the plan names, and checks each section against that file's content rules and slop tells.
1. Does each section answer exactly one visitor question, in an order that suits *this* audience?
2. Would a visitor in a hurry find the one action and the key proof in 30 seconds?
3. For each sketched section: is the chosen idea the strongest of the three? Does its motion explain something, or decorate?
4. What is the weakest section, and what would replace it?

Fix what the critique finds before building. Problems found on paper cost minutes; found after the build, they cost a polish round.

## 3. The proof ladder: what to use when proof is thin

Use the highest rung that is **real**. Never climb by inventing.

1. **Named results with permission:** a client, a number, what changed.
2. **Real work:** case studies, screenshots, demos of the real product, sample outputs the client really produced.
3. **Quotes with permission,** attributed to a real person and role.
4. **The method made visible:** the process, the rules the client works by, guarantees, what happens in week one. LogicHuddle's three build rules sat here.
5. **The people:** founder's own words, real credentials, years in the field (only from `facts.json`).
6. **Specificity:** exact deliverables, timelines and limits. "One problem, one fix, two weeks" persuades more than "end-to-end solutions".

**Never:** made-up logos, stats, testimonials or team members. That includes "trusted by" marquees: a common default, and without real logos a lie. If proof is thin, say less and show the method.

**Proof devices have conditions:**
- a count is current, verified and dated; "live" only with a real feed and an update time;
- a logo wall: real logos only, no labels under them, under the hero, not in it. A partner without a logo file is set in the site's type, never a look-alike wordmark;
- leaning on a partner's name needs one plain sentence on what the partnership is and isn't;
- a founder's statement is labelled as the founder's, never client proof; a struck-through price only if it was charged.

## 4. Navigation

- **Few links,** in the same order as the sections. Anchor links to sections are fine for a single page.
- **One primary button** in the nav, and it is the one action. The same label everywhere on the page.
- **Accessible menus:** `<nav aria-label>`, `aria-expanded` on triggers, Escape closes, focus returns to the trigger, `:focus-visible` styles. The best nav designs do all of this; study one that does before building a menu.
- **Mobile menu:** a real sheet or overlay (fullscreen menus are common in good designs), with the primary action visible without opening it.
- **Don't hide the nav on scroll** on long pages unless it comes back the moment the visitor scrolls up.
- **One line at desktop,** no taller than 80px; labels never wrap.
- **Anchored sections** get `scroll-margin-top` equal to the header's height; the in-view section's link gets `aria-current`.
- **Dropdowns** open on hover for fine pointers only; close 120–150ms after the pointer leaves, at once when focus leaves. The trigger stays above its overlay; the page behind doesn't scroll.
- **An urgent route** (an emergency line) is plain text in the header. No popups, newsletter modals or chat bubbles.
- **After a pinned scene over about three screens,** add a skip link past it.

## 5. The one action, and forms

Choose the shortest **honest** route to the action:

| Route | Use when |
|---|---|
| `mailto:` with subject and body pre-written from the visitor's choices | No backend. LogicHuddle uses this: choosing a problem writes the email |
| Booking link (the client's real calendar) | The action is a call |
| A form posting to a real endpoint | The client has one and has confirmed it |

**An `sms:` or `tel:` action needs a desktop route beside it.** On most desktops those links do nothing useful. Give a button that copies the number or the message to the clipboard, with a visible "Copied" status, and a fallback that selects the text when the clipboard is refused.

**Carry the visitor's choice down the page.** What someone picks early (a course, a colour, a size) is still picked in the prices, the timetable and the message they send. A choice that is forgotten at the action was decoration. It can always be changed there.

**Never fake a submission** (waiting a second, then showing "sent" without sending anything). A form that pretends to send loses the lead and the visitor's trust.

**A real form has all its states designed:**

- **Empty:** labels that stay visible (not placeholders standing in for labels); inputs at least 16px so iOS doesn't zoom.
- **Invalid:** `aria-invalid="true"` and a message linked with `aria-describedby`, shown after the field loses focus, not while the visitor is typing.
- **Sending:** button disabled, label changes ("Sending…").
- **Success:** a message in a `role="status"` / `aria-live="polite"` region (a toast works well) that says what happens next and when.
- **Failure:** says so plainly, keeps everything typed, and gives the fallback, the email address in full.

**Also:** six fields at most. Submit is never pre-disabled, and its width doesn't change with the label. On submit, focus the first error, or on a form longer than one phone screen the list of problems (`sections/16`, "The list of problems"); errors clear once fixed, in a reserved line. Never block paste. The confirmation stays (no reset on a timer). Patterns: `sections/16-contact-forms-and-signup.md`.

## 6. The other screens

- **404:** keep the brand and the voice, and offer the way back. A playful scene is fine if the way back is obvious. Keep the full nav and footer so it doubles as a directory, and return a real 404 status (`sections/20-error-404.md`).
- **After the action:** what happens next, and when. A thank-you state is part of the page.
- **Loading screens:** almost never. A loader delays the answer to question 1. If the concept truly needs one: skippable by any key or tap, once per session, skipped entirely under reduced motion. Progress comes from real loading, never a timer; no loader for waits under about 300ms; every stall has a failsafe that starts the page (`sections/21-loader-and-preloader.md`).
- **On paper:** a recipe, a menu, directions, a price list, a programme or a quote will be printed or saved as a PDF. Give those pages an `@media print` block: hide the nav, the forms and moving parts; dark ink on white; every pinned or hidden part laid out in order at its finished state; `break-inside: avoid` on cards and table rows; the address written after the links that matter. Check it in the print preview. Other pages need only be readable there.
- **Playful browsing has a plain twin.** A 3D gallery, a scene used as navigation or a build-your-own flow always offers a flat list or a plain form with the same result, reachable by keyboard and screen reader.

## 7. Test it on someone

**Five-second test:** show the page (desktop and phone) to someone who doesn't know the client for five seconds. Ask:
- What does this company do?
- What would you click?

If either answer is wrong, the hero or the one action isn't clear yet. Fix that before polishing anything else. Record the answers in `report.md`.

## 8. Layout rhythm: keeping the page from reading as a template

A page looks generated before anyone reads it: the same layout again and again, a crowded hero, half-empty sections. Write each section's **layout family** beside its name in the page plan: centred statement, split (text and visual), zigzag (image and text alternating), card row or grid, bento, full-bleed media, list or table, pinned scene, quote, form.

- **No two neighbouring sections share a layout family.** A card layout (row, grid or bento) appears at most twice a page. Use at least half as many families as there are sections.
- **Zigzags: at most two image-and-text pairs in a row.** Three equal cards only for exactly three equal things. The split header (headline left, small paragraph right) is not a default.
- **The hero stands alone.** At 1440×900 and 390×844 nothing of the next section shows at load, and the one action is visible. At most four text items (a short line, the headline, the sub-line, the actions; `COPY.md` §6); no trust strip, pricing teaser, bullet list or avatar row in it.
- **No half-empty section.** Content fills at least about half of its screen. A lone quote, logo row or stat merges into a neighbour, without its own heading. Pinned scenes are exempt.
- **Bento cells equal items:** no empty cell, no filler cell, and at least two or three cells with a real picture, not text alone (`styles/bento.md`).
- **Two boxes deep at most;** group by spacing before adding a container.
- **One subject never carries the page.** The product, or one piece of work, appears whole in the hero and at most two more sections; elsewhere show it in use, in parts, with people or in its place. Never build two sections around the same picture. Every promise in a headline is shown in a picture.
- **No two sections without a picture side by side.** Only a price list, FAQ, form or statement may go without one.
- **Sections are separated by a change of ground or by space,** not a rule under every section.
- **Edges:** in a direction with low layout variance (5 or under, `DIRECTIONS.md` §3), one content column with equal left and right edges and two text start lines. Higher variance breaks it on purpose.

**The screen test:** take screenshots at 0, 1, 2… times the viewport height. Each should read as one whole section; two halves or a bare stretch mark a section to merge or split.
