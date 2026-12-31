# FAQ and objections

The FAQ answers the visitor's sixth question, **"What could go wrong?"** (`STRUCTURE.md` §1). By now the visitor likes the offer and is looking for a reason not to act. The section's jobs:

1. **Answer the real objections,** the ones the client hears on calls and in emails, in the client's words. Not filler questions written to fill a section.
2. **Sit where the doubt happens.** Usually right beside the closing action, so the answer and the button are in one glance.
3. **Be scannable.** A visitor should find their question by reading the questions alone.
4. **Give every kind of searcher a path** when there are many answers: the one with a specific question, the browser, and the skimmer.

Sometimes the best FAQ is no FAQ: the two biggest objections answered on the first screen, next to the thing they doubt.

## Choosing a layout

| If the client or content is… | Use |
|---|---|
| Four to six real objections, and a single closing action | **Beside the ask** |
| Three to five short questions where every answer matters | **Open answers** |
| Six to ten questions, some with long answers | **The single-open list** |
| A product with a help centre, many topics, returning customers | **Search, topics, top questions** |
| One or two objections that block the first click (cost, skill, "is this a bank?") | **Objections on the first screen** |

## Layouts

### Beside the ask

**What it is.** The closing action and the FAQ side by side: a wider action card and a narrower column of questions, so doubts are handled in the same glance as the button.

**Suits.** Most single-page sites with one action: a course, a clinic booking, a software trial, a joinery commission.

**Desktop.**
- Two columns, the action clearly wider (around three to two). Stretch both to the same height.
- The action card carries the brand's strongest colour and the one button; the FAQ sits on the plain ground, calm.
- Four to six questions, first one open. The open item gets a slightly darker border or a deeper shadow so the column has one focus.

**Phone.** The action card first, the questions under it, then the button repeated after the last question (the visitor who read the answers shouldn't have to scroll back up).

**Motion options.**
- *None:* hover and press; the answer opens instantly.
- *Subtle:* answers open with a short height transition.
- *Animated:* the action card pins while the questions scroll past it (see "Scroll moment: answers pass the ask").

**When not.** More than about six questions: the FAQ outweighs the action. Move the rest to a help page.

### Open answers

**What it is.** No accordion. Each question is a small heading with its answer under it, in two columns on wide screens.

**Suits.** Short lists where each answer is one or two sentences: a bakery's ordering rules, a solicitor's first-meeting terms, a course's refund policy.

**Desktop.** Two columns of question-and-answer pairs, aligned to a grid; questions in the heading face at body size or one step up, answers in body text.

**Phone.** One column. Nothing hidden, so nothing to tap.

**Motion options.** *None* or *subtle:* the pairs are already there. *Animated:* a rule draws under each question as the section scrolls, in reading order.

**When not.** Long answers; a wall of open text loses the scan.

### The single-open list

**What it is.** An accordion where one item is open at a time and the first is open on arrival.

**Suits.** Six to ten questions, some with paragraph answers: software trials, membership terms, product care.

**Desktop.**
- Each question is a full-width real button with `aria-expanded` and `aria-controls`, at least 56–64px tall, with a chevron or plus that turns when open.
- Height animates without measuring: the answer wrapper is a grid whose row goes from `0fr` to `1fr` over 0.3–0.4s (UI curve, `MOTION.md` 8); the inner element has `overflow: hidden`.
- A thin rule under each answer. Opening one closes the other.
- The first item open shows what an answer looks like and invites the next click.

**Phone.** The same; question text wraps freely; tap targets stay full width.

**Motion options.** *None:* opens instantly. *Subtle:* height and chevron transition. *Animated:* plus a scroll-linked moment (below).

**When not.** If every answer is needed to decide, use open answers. Some argue for never hiding answers; when the list is short, that is right.

### Search, topics, top questions

**What it is.** Three layers, top to bottom: a large search field, then four to six topic cards, then a single-open list of the most asked questions.

**Suits.** Help centres and support pages: a booking platform, an insurer, a software product with many customers.

**Desktop.**
- The search filters live across both question and answer text. An explicit empty state ("No questions match 'invoice'. Email us at…") with the real address.
- Topic cards each carry a large icon, a title and a count of articles, only if the count is real.
- The search field can use a separate, lighter face so it reads as an input, not a heading.

**Phone.** Search full width with a 16px input; topics as a two-column grid or a list; questions below.

**Motion options.** *None:* still. *Subtle:* a short entrance that ends by settling the search field and topics in reading order. *Animated:* the topic cards lay themselves out with a clip wipe as the visitor scrolls to them.

**When not.** A marketing page with five questions: the search is theatre.

### Objections on the first screen

**What it is.** No FAQ section. The two objections that stop the first click are answered in the hero, next to what they doubt.

**Suits.** Offers where one doubt kills the click: a free workshop for beginners ("is it really free?", "do I need experience?"), a financial product ("is this a bank?"), a service that sounds expensive.

**Desktop.** Two ways:
- **Marked like a page:** short handwritten-style notes on rough highlighter strokes, with drawn arrows pointing at the proof and at the button ("starts from zero", "free, no card"). Placing the notes and computing their arrows: `motion/product-in-motion.md` §14.
- **What we are not:** a small label above a side card that states what the company is not, a short paragraph, and a link to the evidence (a report, a licence, a register entry).

**Phone.** One annotation per object, placed above or below it rather than beside; the "what we are not" card follows the headline.

**Motion options.** *None:* marks drawn in place. *Subtle:* each highlight wipes in left to right, then its word lands. *Animated:* the marks arrive as the hero scrolls, pointing in turn at the proof and then the button.

**When not.** Premium or grave subjects, where scribbles undercut the tone (use the "what we are not" version). And only when the linked evidence really exists.

## Moves and moments

### Questions in the buyer's words

- **Move:** write each question as the buyer would ask it, and start each answer with the answer: "Yes", "No", a number, a date.
- **Why it works:** the visitor recognises their own worry and gets the verdict in the first word; the rest is detail they can skip.
- **How to build it:** take questions from the client's inbox, call notes and reviews. Answers under about 60 words, one link to evidence where it helps. Admit limits plainly ("We don't work weekends").
- **Phone:** the first sentence carries the answer, so a phone reader can stop there.
- **Motion level:** any.
- **When not to use it:** never skip it.

### Objections grouped by kind

- **Move:** cover the four kinds of doubt in order: does it fit me, how does it decide or work, can I trust it, and what does it cost to try or leave.
- **Why it works:** a short list that touches each kind of doubt once feels complete; ten questions about one kind feel evasive.
- **How to build it:** label each question in the brief with its kind; aim for one or two per kind, four to six in all. Put price and exit terms last, next to the button.
- **Phone:** same order.
- **Motion level:** any.
- **When not to use it:** a help centre, which is organised by topic instead.

### The first answer open

- **Move:** open the first item by default.
- **Why it works:** the section never looks like a closed list of buttons; it shows the answer format and gives one answer for free.
- **How to build it:** render the first item expanded in the markup, `aria-expanded="true"`. Choose the question most visitors have.
- **Phone:** the same; keep the open answer short so the next questions are on screen.
- **Motion level:** any.
- **When not to use it:** open-answer layouts, where everything is open.

### A highlight stroke, not a box

- **Move:** for first-screen annotations, put labels on rough, hand-made highlighter strokes, tilted a few degrees, with drawn arrows.
- **Why it works:** marginalia reads as a person's voice, and the arrow joins each claim to its evidence. Clean rectangles read as UI and lose that.
- **How to build it:** the strokes are drawn shapes with ragged edges stretched behind the text, with a soft same-colour shadow for bleed. Tilt labels a few degrees. Each arrow points at a real thing: the proof, the button. The words are real text, the strokes decoration.
- **Phone:** fewer marks; one per object.
- **Motion level:** subtle or animated: the stroke wipes in left to right with a clip, then the word lands. Reduced motion: drawn.
- **When not to use it:** grave or luxury subjects.

### Scroll moment: answers pass the ask

- **Move:** on an animated website, the action card pins while the questions scroll beside it; as each question reaches the card's top line, it opens and the previous one closes.
- **Why it works:** the visitor reads answers without ever losing sight of the button, and the opening follows their reading point.
- **How to build it:** the action card is `position: sticky` inside the two-column block. Each question's position relative to the card top drives which item is "current". Opening is a state change (not scrubbed height), so it never jitters; a click overrides the scroll choice until the visitor scrolls past it.
- **Phone:** no pin. The questions open on tap; the action follows the list.
- **Motion level:** animated. Subtle: first item open, the rest on click.
- **When not to use it:** short lists where nothing would scroll past.

### Scroll moment: the list draws its rules

- **Move:** the hairline under each question draws from left to right as the section scrolls, top to bottom, and each question's text settles as its rule completes.
- **Why it works:** the list is laid out like options being set down in order, which explains "here is everything", and it is finished before the visitor reaches the end.
- **How to build it:** each rule owns a short window of the section's progress (`MOTION.md` recipe B) and scales from 0 to 1 on the x-axis from its left edge. Text only fades a few percent and settles a few pixels. Reversible.
- **Phone:** the same, driven by native scroll.
- **Motion level:** animated. Reduced motion: rules drawn.
- **When not to use it:** layouts with no rules.

### A living ground under the last screen

- **Move:** behind the FAQ and footer, a field of small dots that is sparse at the top and dense at the bottom, each dot breathing at its own pace.
- **Why it works:** the density rising toward the floor gives the end of the page a sense of arrival, and the uneven breathing reads as quiet life without asking for attention.
- **How to build it:** see `motion/ambient-and-loops.md` ("Fields of small things"). Keep contrast under the text measured against the densest point; stop the loop when off screen.
- **Phone:** fewer, larger dots, or a still frame of the field.
- **Motion level:** subtle or animated. Reduced motion: the still field.
- **When not to use it:** footers that must be quiet; low-power audiences; a page that already has an ambient signature.

## Content rules

- **Real objections only,** from the client. No "Why choose us?" and no questions that are really ads.
- **Four to six** on a marketing page, ten at most on a help section.
- **Answer first,** then detail; under about 60 words each.
- **Facts in answers come from `facts.json`:** prices, times, guarantees, limits.
- **Name the evidence:** link the report, the licence, the policy.
- **Third-party tools named in answers** (integrations, payment providers) only if they are true today.
- **Leave out:** jokes, "Great question!", answers that say "it depends" with nothing after.

## How it turns into slop

The stock version: twelve closed rows of "What is X?", "Why choose us?", "Is it secure?" answered with "Absolutely! We take security very seriously", built from clickable divs that a keyboard can't open, with chevrons that spin and a fade-up on each row.

Checks:
- **Would the client recognise each question** from their inbox?
- **Can a keyboard open every item,** and does a screen reader hear "expanded" and "collapsed"?
- **Is the first answer visible** without a click?
- **Is the button within one glance** of the last answer, on desktop and on a phone?
- **Does every answer start with the answer?**
