# Step 2: Why

Time box: 15 minutes. State step: `why`.

`$T`, `$P` and `$S` are set in `SKILL.md`.

## Reads

- `$S/facts.json`.
- `$P/README.md` step 1 (understand the client) and "Principles" 6 (the "do not" list).
- `$P/STRUCTURE.md` §1 (the visitor's questions) and §3 (the proof ladder).
- `$P/COPY.md` §8 (the client's voice).
- `$P/motion/from-the-images.md` (the motion audit).

## Does

1. **Assumptions first.** Copy `assumptions` from `facts.json` to the top of the brief, under the heading "Assumptions". In idea mode the first line is the guess ("I assumed a dog groomer with one shop, booking by phone"). Add the mode in one line: real, thin or idea.
2. **What kind of site.** Name it plainly: a portfolio, a dental clinic, a groomer, a CA firm.
   - **Shape:** one of `one-product-variants` (one product sold in colours, flavours or finishes), `range` (several products), `service`, `person`, `place`. Step 3 copies it into `choices.json` as `shape`.
   - For `one-product-variants`, list the variants by their real names and what differs between them (colour, flavour, shape, size), with fact ids. Then list the product images that exist, per variant: cut-outs on transparency, photos on a plain background, photos in a scene, or none. Step 3 and the build decide the hero from this (`$P/sections/09-product-showcase-and-commerce.md`, "The stage" and "When there are no cut-outs").
3. **What they sell, in one sentence, and who buys it** (`README.md` step 1). Use their words where they exist.
4. **The visitors.** Two or three kinds of visitor, each with what they need to see before they act. One of them is "the real buyer" for the persona walks (`SCORECARD.md`).
5. **The one action** the page must cause, and its honest route (`STRUCTURE.md` §5): a `mailto:` with the subject written, their real booking link, or a form endpoint they have. Never a fake submission. Settle `goal` in `facts.json` to match.
6. **The visitor's questions**, in the order this audience asks them (`STRUCTURE.md` §1). For each: the answer in the client's words, and the fact ids that back it. A question with no answer is either left out on purpose (say why) or marked as a gap.
7. **The proof they really have**, placed on the proof ladder (`STRUCTURE.md` §3). Never climb by inventing.
8. **Things in their world:** materials, tools, documents, places, sounds, rituals (`README.md` step 1). Step 3 finds its candidates here, so list at least ten.
9. **Voice.** From `voice` in `facts.json`, or a register chosen from their real character (`COPY.md` §8).
9b. **Motion from the images** (`$P/motion/from-the-images.md`). Sort every image and video the client has, including the parts inside each photo that really move. Cut every white-ground photo of the subject out to alpha first (`node "$T/cutout.mjs" <photo> <name>.png`, §1b of that file); multiply only what can't be cut cleanly. Then write the audit table: what each can do when it moves, the best motion it supports, and what would make it better. End with one line: the strongest motion the images support today, and its technique file. Step 3's motion-led choice starts from that line.
10. **Motion.** Write whether anything in the client's own words asks for calm. If it does, quote it: it is the only reason a choice may go below cinematic (`quiet_reason`, `LESSONS.md` #9). If nothing does, write "no reason for calm found".
11. **Do not.** What this page must never do or show, from what you read ("no before/after photos", "no prices: they quote per job"). Principle 6.

Write the brief in plain English (`COPY.md`). It is for the next steps and the report, not for the visitor.

## Writes

`$S/brief.md`, with the assumptions listed at the top.

## Done when

- `brief.md` opens with the mode and the assumptions.
- It names the kind of site and its shape (with variants and images for `one-product-variants`), the one sentence, the visitors, the one action and its route, the questions in order with fact ids, the proof rung, ten or more things from their world, the voice, the motion-from-the-images audit with its strongest-motion line, the motion line and the "do not" list.
- Every claim in it points to a fact id in `facts.json`, or is marked as an assumption.
- Then: `node "$T/state.mjs" done "$S" why`.
