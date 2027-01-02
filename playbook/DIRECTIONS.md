# Directions: three design choices, one pick

The engine is asked for *a website*, but the person asking wants to choose. This step turns the brief into five cards (three with roles, two free), has a critic choose the **three design choices** the owner sees, which differ in substance, recommends one, and shows a preview of each. The person picks one, and **everything else is built in the picked design** (`design.json`). `DECISIONS.md` lists what a choice decides.

It runs after the brief (facts, brand audit, page plan) and before the build. It is for any website: a choice can be still and typographic or a full motion piece, and the choices may differ on exactly that. It replaces "find the hero idea" in `README.md` step 2: the hero idea is now chosen *inside* a direction.

Output, in `sites/<slug>/`:
- `directions.md`: the rut, the seven candidates, the cards (for people to read);
- `choices/a.html`, `b.html` and `c.html`: previews of the first viewport, still in a full run (live with one join at the `think` level);
- `choices.json`: the same choices as data (§4b), validated by `engine/tools/choices.mjs`;
- `choices/index.html`: the picking page, rendered from `choices.json`.

Then the person picks:
- **Attended run:** show the picking page and wait. The host that runs the agent passes the pick back (the page's buttons post it, §4c), and `choices.mjs pick` records it.
- **Unattended run:** pick the recommended choice and put the others in `report.md`.

Where the world-candidates method, the direction contract, the three dials and the memory against sameness came from: `SOURCES.md`.

---

## 1. Name the rut before looking for ideas

**Read the industry map first.** Open `industries/INDEX.md`, then the file for the client's site type. When no type fits, write `industry.md` in the site folder in the same format, from what you know and at most three live sites; the report lists it as a candidate for the playbook.

Then write four lines at the top of `directions.md`:
- **Rut:** the looks the directions must not have: the three below, plus the map's rut looks.
- **Keep:** the map's conventions this site keeps (sections, order, proof, the action).
- **Familiar motion:** how motion-led sites in this field move today, from the map. The familiar card moves this way (§3).
- **Thin profile:** yes or no. Yes when fewer than three distinct found facts can start a card (§3, "The idea from the person").

The Rut line covers three things. They are what the directions must not be.

1. **The page this category always ships.** A dentist: blue and white, a smiling stock photo, three service cards, "Book now". A developer portfolio: dark, monospace, a terminal, a grid of project cards.
2. **Its predictable opposite.** The "luxury" dentist in black and gold. The "playful" portfolio in pastel blobs. Equally out.
3. **The generated looks.** Pages made by models cluster round four looks whatever the subject:
   - warm cream ground, high-contrast serif display, terracotta or signal-red accent;
   - near-black with one neon accent and glowing edges;
   - broadsheet-editorial hairlines, italic display serif, small tracked mono labels;
   - flat saturated ink, black boxes, hard offset shadows, heavy condensed display type.

   Each is fine when the brief asks for it. When the brief leaves the look open and a direction lands in one, it has failed. **Claude's own prior:** warm, bookish, family or child-facing subjects come out cream, serif-italic and lamplit even when nothing asked for it. Treat that palette as already spent.

Also out: the common defaults (`README.md`, "Common defaults").

**Conventions are not the rut.** A rut is a *look* the category repeats: its colours, light, type and stock imagery. A convention is what visitors rely on to act: the product view and buy box on a product page, the menu and booking on a restaurant's, credentials and contact on a firm's. Name the rut as looks only. A direction may keep every convention and still break the rut; for one product, keep the product large with its name, variants, price and buy beside it, and break the black stage, rim light and glow. Writing a convention into the rut threw out the strongest hero for a single product (`LESSONS.md` #29). The section files' decision tables (`sections/INDEX.md`) list the conventions for each kind of section.

**The brand is not the rut.** If the client has colours and fonts (`engine/tools/brand.mjs`), every card keeps them (`LESSONS.md` #2). Directions then differ in *how* the brand is used: which role carries the page, layout, hero mechanic, density, motion (the `type_voice` and `colour_use` axes, §3). "The same page in another colour" is never a second direction.

## 2. Seven candidates from the subject's world

List seven concrete things the audience knows by heart: artefacts, places, rituals, and the graphic and screen traditions of that world (its notation, its publications, its forms, its signage). For each, write two lines:

- **why it can carry what the subject does** (the mechanism, not the mood);
- **how it looks**: its ground and main colours, its type voice, the one signature that makes it recognisable.

Rules:
- At most **one** candidate may be the literal reading of the name or an obvious metaphor (a bakery called "Crumb" as crumbs). Find the others elsewhere in the world.
- Order by resonance: how quickly this audience would recognise it.
- A candidate that would need invented facts to work (fake stats, fake clients) is dropped now.
- To widen or test the list, read `styles/INDEX.md`: a style that suits this kind of client can suggest a candidate's look, never replace its world.

### Style before idea

Work in this order: **the subject's world, then the style, then the hero idea, then the motion.** A style named after the idea is only a label: an idea already built round a big photo gets the photo style, site after site.

1. Run `node engine/tools/choices.mjs styles sites/<slug>`. It lists every style with its recent count, and whether it is allowed or blocked and why (§5).
2. Shortlist **three allowed styles** that suit the subject and its world, and read their files, not only the index.
3. Pick one, and design the hero idea inside its ranges. In a full run each card picks its own, so the shortlist grows with the cards.

The first entry in `styles` is the **lead style**. It must be visible in the type, layout, shapes, imagery and depth, not only in the colour and the font. Any other entry only lends something.

**Cinematic motion is not the cinematic style.** `"motion": "cinematic"` is a motion level: a continuous scene at motion 8 or more. `cinematic-photo-video-led` is one look among many. Any style can carry cinematic motion, and a page never needs that look, or a full-bleed photo, to reach it.

For a **person** (a profile or portfolio), the world is their medium and their outputs: a photographer's contact sheet, an engineer's diff and commit log, a teacher's marked-up page, an architect's section drawing, a chef's ticket rail.

## 2b. Look outside the subject's world too

Seven candidates from the subject's world give seven *ideas*, but often one *kind* of design: "show an artefact of their work" (`LESSONS.md` #10). Before choosing, widen the field in two ways.

**Families.** Every candidate belongs to one family. Write it beside the candidate.

| Family | What leads the page | Example | Styles to start from (`styles/`) | Motion files (`motion/`) |
|---|---|---|---|---|
| `artifact` | An object from the subject's work, staged | Decision records, a contact sheet, a ticket rail | `skeuomorphism-tactile`, `warm-minimal-paper`, `cyberpunk-terminal`, `bento` | `pinned-scenes-and-scroll-stories`, `transitions-between-states` |
| `visual-language` | A graphic tradition used for its own sake: magazine, poster, broadsheet, catalogue | A career set as a magazine feature, with pull quotes and a cover | `swiss-editorial`, `bauhaus`, `vintage-print-heritage`, `neo-brutalism`, `anti-design-acid` | `text-reveals`, `page-load-and-intro` |
| `motion-led` | The movement itself is the idea: kinetic type, one continuous camera move | The person's one sentence built letter by letter in 3D as you scroll | `kinetic-type-poster`, `cinematic-photo-video-led`, `aurora-atmospheric-gradient` | `text-reveals`, `scroll-scrubbed`, `pinned-scenes-and-scroll-stories`, `modelled-object` |
| `spatial` | A place to move through: a 3D room, a map, a depth stack | Walking a corridor of the systems they built, one room each | `immersive-3d-scene`, `glassmorphism-liquid-glass`, `claymorphism-soft-3d` | `place-tour`, `3d-and-webgl`, `pointer-reactive` |
| `illustrated` | A drawn world: hand drawing, collage, characters | Each problem drawn as a small scene that resolves as you read | `storybook-illustrated`, `collage-cutout`, `pastel-playful`, `retro-futurism-y2k` | `drawn-object`, `ambient-and-loops`, `transitions-between-states` |

**The style lists are starting points: any family may use any style.** A motion-led card can be Swiss, bento or neo-brutalist. Take a style because it suits the subject and is allowed (§5), not because it is in the row.

**Open the files, don't just read the index.** For each family on offer, open at least one style file, from its row or not, read its "Suits / Avoid when" against the brief, and take its ranges (colour, type, layout, imagery, depth, motion) as the range the card designs within. Its slop tells go on the card's "Honest risk" line. Each card names the style files it used (`styles` in `choices.json`); the files must exist. Choosing from the index alone tends to produce three choices from one family (`LESSONS.md` #19).

Add at least **two candidates from families other than `artifact`**, so the seven are not all one move. They still have to say something true about the subject; a family is a way of saying it, not a theme.

**Outside references.** Collect 6–10 references from *outside* the subject's category: magazines, posters, museum and exhibition sites, film titles, product launches, games. For each, one line: what it does that this subject could use. Write them in `directions.md`. They feed the families above and the critique in §3b. Never copy a reference's look; take the move, not the surface.

**Before writing the cards, read each candidate's family. If all of the best ones are `artifact`, go back and find a stronger candidate in another family.**

## 3. Turn the candidates into five cards, three shown

Every set has five cards: three with roles and two free. The critic shows the owner three of them (§3b, "The shortlist"). The ids are fixed by slot:

| id | `slot` | The card |
|---|---|---|
| `a` | `familiar` | The industry's structure and conventions (the Keep line), done for this person. It moves the way motion-led sites in the field do (the Familiar motion line). It never uses a look on the Rut line. |
| `b` | `different` | The far option, still true to the person. It differs from `a` on at least 4 of the six axes, including `skeleton` and `motion_idea`. |
| `c` | `pick` | Tailor's own answer: the card that best carries the strongest fact about the person. It differs from each of the others on at least 3 axes. Usually the recommended card. |
| `d`, `e` | `free` | The idea the model would make if nobody had given it roles. No slot rule, no required family, no motion floor (unless recommended). Each states its **bet**, one sentence in the model's own words on what it bets about this subject. |

### Five cards, three shown

Roles keep the set honest: a safe card, a far card, a best card. They also decide, before the subject is read, what kind of idea each card must be. The two free cards are where the model's own judgement goes. They aren't extras: they compete with `b` and `c` for a place, and the critic shows the three strongest. **`a` is always shown**, so the owner always has a safe choice, and the recommended card is always shown. Only the three shown get previews, so the two extra cards cost writing, not building. The directions log records each benched card, so over time it shows how often a free card wins its place; if free cards keep winning, the roles are too tight.

A free card is still honest: it starts from found facts, passes the name swap, doesn't repeat the log, and has its own skeleton. A free card that is a role card in other clothes gets benched.

All five start from a fact about the person. A familiar card in the rut fails, and so does a very different card that is a gimmick unrelated to the person. The picking page still shows the recommended card first.

The three shown cards are **materially different**, checked on the six axes below (`DECISIONS.md`, "How the choices must differ"), and all five have their own skeleton. **At least one shown card comes from a different family** from the others (§2b); three choices from one family are one idea in three styles. Give each choice its style range from `styles/INDEX.md` and its motion level and signature from `motion/INDEX.md`; open only the files the choices use.

**A motion website first.** At least one shown card is family `motion-led`, at motion 8 or more: the movement is the idea. It starts from the brief's "Motion from the images" line (`motion/from-the-images.md`): where the client's images can move (a cut-out, poses, a turntable, footage), the motion-led choice moves **the subject itself**, not only type and colour. It may be the recommended choice and it may be the stage. Only `quiet_reason` lifts this rule; `choices.mjs validate` enforces it.

**One product in variants.** When the brief's shape is `one-product-variants`, one choice is a stage (`sections/09-product-showcase-and-commerce.md`, "The stage"; its `hero.pattern` contains "stage"), designed in this subject's own world, not the category's look. Its composition is the stage's, from the preview on: the product centred and large, its name behind or around it, the selector under it, price and buy in the same frame (`sections/09`, "Build it to spec"). The card changes the look, not that layout. Leave it out only for a reason from the brief (variants that differ in size or spec rather than colour, more than seven variants, a covered part that matters), written in `directions.md` and as `no_stage_reason` in `choices.json`. `choices.mjs validate` warns when neither is there.

**One object, step by step.** When the brief is about a single product (shape `one-product-variants`), one choice tells the plain story of using it: one object, carried down the page, and each section is one step of using it (fold, fit, switch on, use, choose a colour). A short handwritten note with an arrow names each step on the product itself (`motion/product-in-motion.md` §14). The story beats are buyer-review facts in the buyers' own words (how they set it up, what they noticed first), not feature headings, and the buy card comes at the end, after the last step, with price and colours. Where the image audit found real moving parts, the steps move them (a parts rig, `motion/product-in-motion.md` §13). Its `hero.pattern` contains "step by step"; its lead study is `studies/s26-one-object-step-by-step.md`. It is not the clever hero: it wins because the visitor sees what owning the thing is like (`LESSONS.md` #34). It may be the motion-led choice. It may also be the stage choice: then the stage rule wins for the first viewport (product, price and buy in the first frame) and the story starts below it, with the full buy card again after the last step. **Recommend it** for a single product, unless `directions.md` says why another card serves the buyer better; an unattended run builds the recommended card. Leave it out only for a reason from the brief (the product has no steps of use worth showing, or no photos that show them), written in `directions.md` and as `no_steps_reason` in `choices.json`. `choices.mjs validate` warns when neither is there.

**What can the visitor do or watch here that only this subject has?** Every card answers this in one sentence before its style is chosen, and the fact behind that sentence is its `motion_from`. An animated website is a real thing happening: a place is crossed, a thing is built or taken apart, a choice changes the picture and the price. Text that fades in and pictures that slide up are manners, not the animation, and a card whose answer is only that goes back. Look down this list first; each line is a kind of thing to do, never a layout (`LESSONS.md` #1):

| The visitor… | Suits | Guide |
|---|---|---|
| **rides through a place**, then goes where they like | hotels, resorts, campuses, venues, homes for sale, shared offices, a house an architect has designed | `motion/place-tour.md` |
| **watches it being built**, stage by stage | builders, architects, interior fitters, makers of big things, a dish or a garment from its parts | `motion/changeable-object.md` technique 2; drawn, `motion/pinned-scenes-and-scroll-stories.md` |
| **takes it apart** and sees what is inside | products, machines, repairers, medical devices, teachers of a craft | `motion/modelled-object.md` |
| **changes it, and the price follows** | kitchens, furniture, jewellery, tiles, packages, anything made to order | `motion/changeable-object.md` |
| **follows one thing through a process** | food producers, factories, laundries, logistics, clinics, software that handles a case | `motion/product-in-motion.md`, `motion/pinned-scenes-and-scroll-stories.md` |
| **crosses the land along a route** | travel and trekking firms, transport, rivers, railways, estates | `motion/realistic-3d-model.md`, with the path from `motion/place-tour.md`; flat, a line that draws across a map (`MOTION.md`, "The technique vocabulary") |

**When not:** the brief asks for calm (`quiet_reason`), and the subtle and none levels stay what they are. People come for one quick task. Real footage or good photographs already show it: then move those (`motion/from-the-images.md`), they come first. The subject has no place, object, process or choice worth watching: then a strong typographic idea is honest, and a 3D scene would be decoration. Or the time or the phones of its visitors don't allow it. Say which in `directions.md`.

**A physical object: 3D is decided first.** When a card is led by a physical object whose inside, parts or mechanism matter, decide between 3D and flat before any styling (`motion/modelled-object.md`, "Modelled or drawn?"). In 3D: `axes.imagery` is `3d-object` and `motion_files` lists `motion/modelled-object.md`. (A place, a route or a city in 3D is also `3d-object`, with `motion/realistic-3d-model.md`.) An object the visitor builds up or changes, with the price following, lists `motion/changeable-object.md`. The object must be what the subject sells, fixes, makes or teaches: a firm that plans lift repairs is about who goes where, not about a lift motor. Drawn: the card carries `flat_reason`, one sentence on why flat serves this subject better; "faster" or "lighter" alone is not a reason in a full run. `choices.mjs validate` fails a recommended card without one and warns on the others (`LESSONS.md` #44).

**A place someone sells, rents or books: a tour is considered first.** When the visitor's first question is what the place is like, and there is no good footage or photography of it, consider a 3D tour before styling the card (`motion/place-tour.md`, "When to use / when not"). Then `axes.imagery` is `3d-object`, `motion_files` lists `motion/place-tour.md` and `motion/realistic-3d-model.md`, and the card names the stops of the ride, the places to fly to, the rooms to walk and what the visitor's choice changes in the price and the form. It shows the whole place, not one building (`LESSONS.md` #46). With real photographs of the real place, they come first. A fast draft with a tour takes about 50 minutes, not 15: say so early, and give the real time in the report.

**Lead with a studied move.** A study is for how to build a move, not for what the move is. Before drafting, shortlist the studies that suit this subject (`studies/INDEX.md`; drop any whose "not when" the brief hits). A card's lead move is its `motion_from` idea (below); the study supplies the craft values for building it (timings, touch rules, the pause key). "s23" alone is not an idea; "each reconciled line pins the next chapter" is. Each card leads with one move: its `motion_from` idea built with a shortlisted study, or with a library move when no study fits that card's idea. No two cards share a lead move, so the choices differ in how the visitor meets the subject, not only in colour and type. A study never leads on its own: the card still owns an idea a competitor couldn't use unchanged. Some studies are picked by layout, not by idea: their `studies/INDEX.md` line says "picked by layout" and gives the condition. A card that meets the condition names that study too.

### Philosophy and six axes

Each card writes `philosophy`: one sentence on how the page thinks, for example "the page is a working ledger the visitor reads down". The critic judges it; no tool does.

Each card also writes six `axes`, each from a fixed list. `choices.mjs validate` checks the values, so the difference between cards is checked from fields, never from wording.

| Axis | Values |
|---|---|
| `skeleton` | `rail-stage`, `board`, `route`, `split`, `scene`, `object-stage`, `index`, `document`, `gallery`, `statement`, `canvas`, `other` |
| `type_voice` | `editorial`, `plain`, `display`, `technical`, `hand` |
| `colour_use` | `light-ground`, `dark-ground`, `brand-ground`, `blocks`, `photo-led` |
| `density` | `gallery`, `normal`, `packed` |
| `motion_idea` | the basename of the `motion/` file that carries the lead move, for example `product-in-motion`, `pinned-scenes-and-scroll-stories` or `pointer-reactive`; any file in `motion/` except `INDEX` |
| `imagery` | `type-led`, `photo`, `cut-out`, `footage`, `illustration`, `diagram`, `artefacts`, `3d-object` |

- `skeleton: "other"` needs a `skeleton_note` that says what the skeleton is.
- `density` matches the density dial: 1–3 is `gallery`, 4–7 `normal`, 8–10 `packed`.
- With a brand, `type_voice` and `colour_use` say **how** the brand is used, so a branded site can still differ on them.
- Every card has its own `skeleton`. Every pair differs on at least 3 axes; `b` differs from `a` on at least 4, including `skeleton` and `motion_idea`.

### The idea from the person

- `starts_from`: one or more fact ids from `facts.json`, each with status `found` (or `sample` in idea mode). It names the facts the card's idea is built on. When all the cards start from the same single fact, `validate` warns.
- `motion_from`: one fact id. It names what in the person's world moves, and why: coffee poured and settling, a ledger reconciling line by line, water travelling through a house. This is what makes the motion theirs.
- **Thin profile.** When fewer than three distinct found facts can start a card, set `frame.thin_profile` in `choices.json` to a short line on what is missing. The run still finishes; the board marks the row and the report asks the owner for more.

### The three dials

Adapted to this playbook (`SOURCES.md`). Each runs 1–10. Write all three on every card.

| Dial | 1–3 | 4–7 | 8–10 |
|---|---|---|---|
| **Layout variance** | Centred, symmetric, equal padding on a strict grid | Offset: overlaps, mixed aspect ratios (4:3 beside 16:9), left-aligned heads over centred content | Asymmetric: fractional grids (`2fr 1fr 1fr`), large empty zones, masonry |
| **Motion intensity** | Still: hover and press only; the design carries itself in layout and type | 4–6: supporting motion that explains something. 7: pinned scenes, scrubbed media, a signature you can touch. **If the brief asks for an animated website, at least 5** (`LESSONS.md` #8) | Cinematic: the page is one continuous scene (canvas, WebGL, depth on the client's own photo). **The default for the recommended choice; the other role cards at least 7, a free card its own (unless recommended).** Lower only with a `quiet_reason` from the brief in the client's own words (`LESSONS.md` #9); check phone performance (`TOUCH.md` §7) |
| **Visual density** | Gallery: one idea a screen, large gaps, few words | Normal page rhythm | Packed: rules and lines instead of cards, small type, monospace only for real data |

- Variance 4 and above **collapses to one column below 768px**: asymmetry is a desktop composition, never a phone layout.
- Starting points, not rules: luxury, craft and personal profiles sit low on density (2–4); services and clinics mid (4–6); tools, data and documentation high (6–8).

### The direction card

Every card has these fields. **If any field reads like a mood** ("clean, modern, premium, bold"), the direction isn't decided yet: rewrite it until it names things.

```markdown
## Direction <id>: <plain name>   (recommended, if it is)

- **Slot:** familiar (A), different (B) or pick (C).
- **Philosophy:** one sentence on how this page thinks.
- **Axes:** skeleton _ / type voice _ / colour use _ / density _ / motion idea _ / imagery _
- **Starts from:** the fact ids the idea is built on. **Motion from:** the one fact id its motion comes from, and why it moves.
- **Thesis:** the one idea this page owns, and the category default it refuses.
- **World:** which candidate from §2; what is taken from it (material, layout, type voice, one signature).
  The brand's colours in their roles (`COLOR.md`). Recognisable with the words removed.
- **Dials:** variance _ / motion _ / density _
- **First viewport:** the exact composition at 1440 and at 390: what is where, how big, where the one action sits.
- **Signature element:** the one thing the page is remembered by (a layout, an image, an interaction or a motion), and what it shows about the subject.
- **Lead move:** the `motion_from` idea this card is built around, the study (`sNN`) or library move (`motion/<file>.md`, technique) that supplies its craft, and what it lets the visitor do with this subject. Different on every card.
- **Motion map (sketch):** one line per section: what moves and what it explains. At motion intensity 1–3, write "still" and say what carries the section instead.
- **Block moves:** how every block of this page enters and leaves, from `MOTION.md` "Block moves": three to five moves, one easing, one direction (for example `rise, cover, wash; cubic-bezier(.16,1,.3,1); up`). The house joins, `rise` and `cover`, are in every set unless the page is quiet. The card's own one to three moves are chosen from the subject and this card's idea, and differ on every card, so the choices differ in how the page flows, not only in the hero.
- **Thread (only if this card has a line):** a line drawn from the signature's last lit point to the one action, for a subject with a real route (`MOTION.md` "Block moves", s16 "The thread"): what it carries and where it ends. Most cards have none and leave this line out.
- **Story:** what the visitor understands, believes and does, in that order.
- **Techniques:** the 3–5 techniques this choice relies on, by their names in `MOTION.md` (recipes and "The technique vocabulary"); engineering only, never another site's look.
- **Family:** artifact, visual-language, motion-led, spatial or illustrated (§2b).
- **Styles and motion read:** the `styles/` and `motion/` files this card was designed from, the lead style first, and what was taken from each. For the lead style, say where it shows: type, layout, shapes, imagery and depth.
- **Photo use:** how the first screen uses photographs: full-bleed, framed, cut-out, treated or none.
- **studies:** the lead study first, marked `(lead)`, then any other study the card uses (plus any study picked by layout whose condition the card meets), or `none fits`.
- **Honest risk:** where this direction could go wrong for this client.
```

**The memory test:** if a visitor left after the first viewport, what would they describe an hour later? If the honest answer is a mood, not a thing, the direction has not committed. Then finish the sentence "it's the site where I ___". The best answer is something that happened to the visitor ("took a toaster apart"), not a name for an effect ("has a 3D toaster").

## 3b. Critique the directions before the owner sees them

The builder never judges their own directions (`LESSONS.md` #11, #18). Before any preview is built, a **separate critic** (a fresh agent, with the brief, `facts.json`, the seven candidates and the cards, but not the builder's reasoning) answers in writing, in `choices/critique.md`:

0. **Open the same files.** The critic reads the style and motion files each card names and checks the card against their "Avoid when" and slop tells. It uses the fresh-reviewer format in `SCORECARD.md` (verdict first, fixes in order, severities).
1. **The one idea.** For each card, the idea in one sentence. If the critic can't state it, the card hasn't committed.
2. **The competitor test.** Could a competitor use this card unchanged? Name one.
3. **The same move.** Are any two cards the same idea in different styles? Which family is each really in?
4. **The rut.** Does any card land in the rut or the generated looks (§1)? And the other way: does the rut list a convention visitors rely on (§1, "Conventions are not the rut"), or does a card drop one of the "Keep" line? For a `one-product-variants` subject, is one card a stage, or is the reason it isn't one true to the brief (§3)? Is one card the plain story of using it, one object step by step, or is the `no_steps_reason` true to the brief (§3)? A missing step-by-step card with no true reason is a P1 finding.
5. **The missed candidate.** Which candidate, or which reference from §2b, would have made a stronger card, and why?
6. **The recommendation.** Does the critic agree with the recommended card? If not, why not? For a single product, is the step-by-step card recommended, or does `directions.md` say why another serves the buyer better?
7. **Motion from the images.** Read the brief's "Motion from the images". Does the motion-led card move the subject's own images where they can move, at or below source size? Where the audit found real moving parts, does a card move them along their real paths (a parts rig, `motion/product-in-motion.md` §13)? Name any stronger motion the images support that no card uses. A miss is a P1 finding: the builder changes the motion-led card.
8. **Lead moves.** Does any card share its lead move with another? Does any card lead with a study whose "not when" the brief hits, or whose move the subject can't carry honestly (for example a turntable without views of its sides)? Was a shortlisted study that suits this subject better left unused? Does every card that meets a layout study's condition name it? A shared lead move fails item 3; an unsuited study is a P1 finding.
9. **Block moves** (`MOTION.md`, "Block moves"; `LESSONS.md` #32). Does every set that isn't quiet have the house joins, `rise` and `cover`? Do the cards' own moves differ (the set without `rise` and `cover`), so the choices move differently between sections, not the same moves in another order? Does any set lack a seen move (`widen`, `grow`, `cover` or `swap`), so every join would read as ordinary scrolling? Does each set follow from the card's idea and the subject (a `cover` for things that replace each other in order, a `widen` for a part that opens into the whole, a `wash` for photographs)? Does a card's `cover`, with its pinned scenes, stay within the hold budget: three a page at most, and at most one pinned scene when there are two covers (`MOTION.md` principle 16)? Where a card has a `thread`, does it follow a real route in the subject, start at the signature's last lit point and end at the one action? A set with no seen move is a P1 finding; a missing house move, a `cover` past the hold budget, two cards with the same own moves, or a thread that starts elsewhere or carries nothing real, is a P2. A card with no thread is not a finding.
10. **Slots** (§3). Is the familiar card in the rut, or does it drop the Keep line or the Familiar motion? Is the very different card really far from the familiar one, and still about the person? Is the pick the strongest card about the person? Is each free card's bet a real idea about this subject, or a role card in other clothes?
11. **Name swap.** For each card: could a competitor use it with only the name changed? If yes, it fails.
12. **Is `motion_from` real?** Does the card's motion follow from that fact, or is the fact a label on a move any site could use?
13. **House style** (§5). Is each card's lead style visible in its type, layout, shapes, imagery and depth, or only a label? Does `photo_use` say what the first viewport describes? Compare the shown cards' first viewports with up to 10 recent sites' `check/desktop.png`. With logo, words and colours removed, would these look like one house style? If yes, change layout, shapes and imagery, not the motion. A yes is a P1 finding.
14. **Colour** (`COLOR.md`, "Calm by default"). Is the page louder than this subject needs? If yes, quieten the grounds and keep one strong colour, not the motion. A bold card's `colour_reason` must name something in the subject; a mood or the style is not a reason. A yes is a P1 finding.
15. **3D or flat** (§3, "A physical object"). Is any card led by a physical object? Would it be better as a real 3D object that opens, and if it is drawn, does `flat_reason` hold for this subject? Does its first viewport show the object whole and large, with the change still to come? A flat drawing where depth is the point, or an object already open on the first screen, is a P1 finding on a shown card.

Each card's section in `critique.md` is headed `### <id>: <name>` and ends with two fixed lines, so a tool can read them:

```
Name swap: pass | fail — <one line>
Verdict: keep | replace
```

**The shortlist.** Last, the critic chooses the three cards the owner sees: `a`, plus the two strongest of `b`, `c`, `d` and `e` for this brief. A free card is judged exactly as a role card, never benched for having no slot. The three hold the rules between cards (at least two families, one `motion-led` unless quiet, each pair apart on 3 axes, `b` apart from `a` on 4 when both are shown), and a card marked `replace` isn't shown. It writes one fixed line, `Shortlist: a, <id>, <id>`, and one line per benched card on why. The builder copies it into `choices.json` as `shortlist`; `choices.mjs validate` fails a shortlist that differs from the critic's last `Shortlist:` line, or that leaves out `a` or the recommended card.

The builder replaces any shown card that fails 1–4 or the name swap, or that the critic marks `replace` (or promotes a benched card that passed), answers 5 and 6 in writing, and only then builds previews. A benched card that fails stays benched. A disagreement about the recommendation is kept and shown to the owner, not hidden.

**Re-check the replaced cards.** A fresh critic checks only the replaced cards, once, given the other cards' `slot`, `philosophy` and `axes` and the ids meant to be shown, and ends with a new `Shortlist:` line, which counts. It adds a `### <id>: <name> (re-check)` section in the same format; the last section for an id counts. A card that fails again is replaced by the best remaining candidate and marked `"unchecked": true` in `choices.json`, which the board shows. `choices.mjs validate` fails a card without `Name swap: pass` and `Verdict: keep` in its last section, unless it is marked unchecked.

## 4. Recommend, then preview

- **Recommend one**, in one sentence tied to the brief (the audience, the one action, the proof the client actually has). Put it first. This is `recommend_reason` in `choices.json`: why this card beats the others for this person's visitors and action. Usually it is `c`, or a free card that beats it; any other recommendation says why. It must be one of the shown three.
- **Say why these and not others**, in one paragraph the owner reads before choosing (`why_these` in `choices.json`): the rut refused, the families on offer, and the strongest candidates dropped and why. The owner should never have to ask "why not other ways of design?" (`LESSONS.md` #10).
- **Preview the first viewport** of each shown card as a still (benched cards get none): nav and hero, real copy from `facts.json`, real tokens, the signature drawn in its most explanatory frame (`MOTION.md` recipe G). Save each as `choices/<id>.html`. Three stills cost far less than three live scenes, so the owner reaches the pick sooner. The picked design is then made live with one join into a second block, built with the card's block moves and marked `data-join`, and measured on a slow phone, before the plan (`prove`). At the `think` level every preview is built that way before the pick, for judging motion while choosing.
- **The familiar card is the category standard, done well.** It keeps the industry's conventions and structure and moves the way the field does, without irony, and never in the rut's looks (§3). If the person asks for "something safer" or "like the others in my field", ask for two or three sites it should sit alongside and make their level of craft the bar for the familiar card.

## 4b. The choice as data: `choices.json`

Each choice locks the decisions in `DECISIONS.md` §1. Writing them as data means the build after the pick can't drift from what the person chose.

```json
{
  "slug": "asha-rao",
  "brand": false,
  "shape": "person",
  "recommended": "c",
  "recommend_reason": "Her release history is the proof recruiters ask for, and C lets them read it in her own commit messages.",
  "why_these": "The rut is the dark terminal portfolio with a grid of project cards. A keeps the field's project write-ups (artifact); B sets her career as one kinetic sentence (motion-led); C stages her commit history (artifact). Dropped: the conference badge (needs facts she hasn't published) …",
  "critique": "choices/critique.md",
  "picked": null,
  "choices": [
    {
      "id": "c",
      "slot": "pick",
      "name": "The commit log",
      "philosophy": "The page is a release history the visitor reads down; each tagged release opens what changed.",
      "axes": { "skeleton": "document", "type_voice": "technical", "colour_use": "light-ground",
                "density": "normal", "motion_idea": "scroll-scrubbed", "imagery": "type-led" },
      "starts_from": ["release-notes", "open-source-parser"],
      "motion_from": "release-notes",
      "studies": ["s18"],
      "thesis": "A career told as a history of shipped changes, not a CV.",
      "refuses": "The dark terminal portfolio with a grid of project cards.",
      "world": "Version history: diffs, commit messages, tags for releases.",
      "family": "artifact",
      "styles": ["styles/swiss-editorial.md"],
      "photo_use": "none",
      "colour_strategy": "restrained",
      "motion_files": ["motion/scroll-scrubbed.md"],
      "hero": { "pattern": "release document", "signature": "Each role is a tagged release; scrolling applies its diff line by line.", "explains": "What changed because this person was there." },
      "theme": "light",
      "colors": { "ground": "#F4F3EF", "ink": "#16181D", "accent": "#1F6F4A", "carrier": "ground" },
      "type": { "display": "Schibsted Grotesk", "body": "Source Serif 4", "mono": "JetBrains Mono" },
      "dials": { "variance": 4, "motion": 8, "density": 6 },
      "motion": "cinematic",
      "imagery": "type-led",
      "interaction": "crisp",
      "nav": "side index of releases",
      "first_viewport": { "desktop": "…", "phone": "…" },
      "block_moves": { "moves": ["rise", "cover", "rows"], "easing": "cubic-bezier(.16,1,.3,1)", "direction": "up" },
      "thread": { "carries": "the diff gutter, from the last line applied down each release", "ends_at": "Email Asha" },
      "risk": "Reads as for engineers only; recruiters from outside tech may not follow it.",
      "preview": "choices/c.html"
    },
    {
      "id": "a",
      "slot": "familiar",
      "name": "The project write-ups",
      "philosophy": "The page is a shelf of projects; each one opens into the decisions behind it.",
      "axes": { "skeleton": "index", "type_voice": "plain", "colour_use": "light-ground",
                "density": "normal", "motion_idea": "transitions-between-states", "imagery": "diagram" },
      "starts_from": ["open-source-parser"],
      "motion_from": "parser-architecture",
      "studies": ["s04"],
      "dials": { "variance": 3, "motion": 7, "density": 5 },
      "family": "artifact",
      "…": "the other fields, as in c"
    },
    {
      "id": "b",
      "slot": "different",
      "name": "One sentence, built",
      "philosophy": "The page is one sentence of hers that builds as the visitor scrolls.",
      "axes": { "skeleton": "statement", "type_voice": "display", "colour_use": "blocks",
                "density": "gallery", "motion_idea": "text-reveals", "imagery": "type-led" },
      "starts_from": ["talk-on-migrations"],
      "motion_from": "talk-on-migrations",
      "studies": [],
      "dials": { "variance": 7, "motion": 9, "density": 2 },
      "family": "motion-led",
      "…": "the other fields, as in c"
    }
  ]
}
```

- `choices` has five cards, `a` to `e`. `slot` matches the id: `a` is `familiar`, `b` `different`, `c` `pick`, `d` and `e` `free` (§3). A free card has `bet`, one sentence of at least six words; its `family` may be left out. The example lists the recommended card first and shortens the others. (A three-card file, `a` to `c` with no `shortlist`, is the older format and still validates.)
- `shortlist` is the critic's three ids, `a` and the recommended card among them (§3b, "The shortlist"). `render` previews only these, `pick` refuses any other, and the rules between cards (families, motion, axes, block moves) apply to these three. A benched card needs no `preview`; its critique lines may fail.
- `recommended` is a shown id, usually `c`. `recommend_reason` is one sentence, at least eight words, on why that card beats the others for this person's visitors and action (§4).
- `philosophy` is one sentence; `axes` holds the six axes with the values in §3, plus `skeleton_note` when `skeleton` is `other`.
- `starts_from` is a list of fact ids and `motion_from` one fact id, from `facts.json`, each `found` (or `sample` in idea mode) (§3, "The idea from the person").
- `studies` lists the card's studies, lead first, or `[]` when none fits. The lead study and the `skeleton` are what the directions log compares across sites (§5).
- `unchecked: true` marks a card the critic's re-check failed and that was replaced without another check (§3b). `frame.thin_profile`, set only when the profile is thin, is a short line on what is missing (§1).
- `colors` needs at least `ground`, `ink` and `accent` as hex, and names which one carries the page. With a brand, these are the brand's colours.
- `interaction` is `crisp`, `soft` or `playful` (`MOTION.md`, "The interaction layer").
- `family` is one of `artifact`, `visual-language`, `motion-led`, `spatial`, `illustrated`; the shown three span at least two (§2b).
- `styles` and `motion_files` list the library files each card was designed from (at least one of each); every path must exist. The first entry in `styles` is the lead style (§2, "Style before idea"); `bauhaus` and `styles/bauhaus.md` are the same style.
- `photo_use` describes the first screen: `full-bleed` (a photo fills it), `framed` (a photo in a box or a part of the layout), `cut-out` (the subject without its background), `treated` (duotone, halftone, torn, drawn over) or `none`. Say what the visitor will see, not what the limit allows. When the subject has something real to show, prefer `framed`, `cut-out` or `treated` to `none`: a photograph brings quiet, true colour that a flat ground can't. `no_photo_reason` says in one sentence why there is nothing real to show; it is needed when 3 of the last 5 sites had no photo (§5).
- `colour_strategy` is `restrained`, `committed`, `full` or `drenched` (`COLOR.md` step 2). The first two are calm, and the default. `full` and `drenched` are bold and need `colour_reason`, one sentence on what in this subject needs it, or the owner's words in double quotes (`COLOR.md`, "Calm by default").
- `style_reason` is only for a style the owner asked for by name. It quotes their words in double quotes, for example `The owner said: "make it Bauhaus"`. Never write a reason of your own (§5).
- `flat_reason` is needed on a card led by a physical object that is drawn flat: `axes.imagery` is `illustration` or `diagram`, and the skeleton is `object-stage` or the motion idea is `product-in-motion` or `drawn-object` (§3, "A physical object").
- `shape` is the brief's shape: `one-product-variants`, `range`, `service`, `person` or `place`. `no_stage_reason` is needed only when the shape is `one-product-variants` and no choice is a stage (§3); `no_steps_reason` only when it is `one-product-variants` and no choice's `hero.pattern` contains "step by step" (§3).
- `block_moves` is the card's **Block moves** line (`MOTION.md`, "Block moves"): `moves`, three to five ids from that list: the house joins `rise` and `cover`, plus one to three of the card's own (so at least one seen move, `widen`, `grow`, `cover` or `swap`); `easing`, one curve from `MOTION.md` principle 8; `direction`, `up`, `down`, `left` or `right`. With `quiet_reason`, one to five moves, or `["still"]`, and the house joins may be left out. `choices.mjs validate` fails a set that breaks these ("block_moves: the house joins need rise and cover…") and warns when two choices share the same set with the house moves removed; `pick` carries it into `design.json`.
- `thread` is optional, only on a card that has a line (**Thread**, `MOTION.md` "Block moves", s16 "The thread"): `{ "carries": "<what the line follows>", "ends_at": "<the one action>" }`, each a non-empty string. Leave it out for no line. `validate` fails a malformed one; `pick` copies it into `design.json`.
- `why_these` is the paragraph from §4, shown at the top of the picking page. `critique` names the critic's file from §3b, which must exist.

## 4c. Validate, render, pick

```bash
node engine/tools/choices.mjs styles   sites/<slug>   # before the cards: every style, its recent count, allowed or blocked
node engine/tools/choices.mjs validate sites/<slug>   # fields, contrast, slots and axes, the critic's lines, repeats in the directions log
node engine/tools/choices.mjs render   sites/<slug>   # screenshots every preview at 1440 and 390, writes choices/preview-check.json and choices/index.html
node engine/tools/choices.mjs log      sites/<slug>   # adds one row per offered card to sites/DIRECTIONS-LOG.md
node engine/tools/choices.mjs pick     sites/<slug> c # records the pick, writes design.json, replaces the site's rows with one picked row
```

`render` also loads each preview on a 390px phone and writes `choices/preview-check.json`. A fault is: a page wider than the screen, a missing or empty h1, placeholder text (`lorem`, `goes here`, `placeholder`, `TBD`, `xxx`), or a number not in `facts.json`. `validate` turns each fault into a problem: fix the preview and render again. Without Chrome there is no file and no problem. Invented words that aren't numbers are not caught by a tool; the critic and the owner check those.

The picking page shows each choice's preview and screenshots, thesis, dials, colours and faces, and its honest risk, with the recommended one first. Each "Choose" button posts `{type: "design-choice", slug, choice}` to the page that embeds it (`window.parent.postMessage`) and shows the matching `pick` command, so any host (a web app, a chat, this terminal) can collect the answer.

**After the pick, `design.json` is the contract.** The build reads it for every locked decision. What it doesn't lock (`DECISIONS.md` §3: motion map, micro-interactions in full, the phone version, copy polish, page details) is worked out inside it. A change of mind is a new pick, not an edit during the build.

## 5. Don't converge across sites

An engine that makes many sites drifts towards one house style. Every offered card is recorded in the directions log, `DIRECTIONS-LOG.md` beside the site folder (`sites/DIRECTIONS-LOG.md`), one row per card:

```markdown
| date | slug | kind | card | slot | status | skeleton | lead study | motion_idea | display face | dials V/M/D | lead style | photo use |
```

- `status` is `offered`, `recommended`, `benched` (written, not shortlisted) or `picked`. A free card's row says `free` in `slot`.
- At the end of the directions critique (§3b), in every mode, `node engine/tools/choices.mjs log sites/<slug>` writes one row per card; the recommended card's row says `recommended`, the two not shortlisted `benched`. A re-run replaces the site's earlier offered, recommended and benched rows.
- `pick` replaces the site's rows with one `picked` row, the card it builds.
- Old rows with eight or eleven columns still parse. What they lack is unknown, and unknown never counts as a repeat. `choices.mjs backfill-styles <sites folder>` fills their lead style and photo use from each site's `design.json`.

Before proposing, read the log. Repeats are checked by structure, not by wording. `choices.mjs validate` reads the last 30 rows from other sites:
- **Problem:** the recommended card has the same `skeleton` **and** lead study as a `recommended` or `picked` row.
- **Warning:** any card has the same `skeleton` and lead study as any row.
- **Warning:** one study leads more than a third of the rows.

**Styles are limited by site.** One design counts for each site (picked, else recommended, else draft), over the last 30 other sites:
- a lead style is blocked when any of the last 3 sites used it, or when 4 of the last 30 did;
- a full-bleed photo first screen is blocked when 10 of the last 30 have one;
- a first screen with no photo is blocked when 3 of the last 5 have none, unless `no_photo_reason` says why;
- bold colour (`full` or `drenched`) is blocked when any of the last 4 was bold, unless `colour_reason` quotes the owner asking for colour.

A block is a problem for the recommended card (`validate`, `log`) and for a fast draft (`log-draft`, which writes nothing and exits 1), and a warning for the other cards. A blocked card changes its style, layout, colour or use of photos. **It never lowers its motion.** A blocked style or full-bleed photo has one exception, `style_reason`: the owner's own words asking for that style. A site that has logged its look keeps its place, so a later site never blocks it. `log-draft` also refuses another site's skeleton and lead study.

**Then look.** Compare the first screen with up to 10 recent sites' `check/desktop.png` (`choices.mjs styles` lists them). With logo, words and colours removed, would these look like one house style? If yes, change layout, shapes and imagery, not the motion. Then look at the colour. Is the page louder than this subject needs? If yes, quieten the grounds and keep one strong colour, not the motion. In a full run the critic does this, on the cards and on the built page; in a fast draft the builder does it once. An approved draft and a restyle are left out: the owner chose that look.

Parallel runs in a batch reach this step within minutes of each other, so a batch sees only part of itself. The board's tally shows the whole batch.

---

## Example (fictional subject)

A ceramicist who sells by commission. No brand. Proof: photographs of their own work, a studio address, a commission process in their own words.

**Rut:** cream ground, serif italic, terracotta (all three: the category page, the generated look *and* the Claude prior); opposite: black gallery minimalism; from the map, the white-box template.
**Keep:** the work in context, bodies of work, the commission route, the studio address.
**Familiar motion:** works that lift off a wall into a detail view (`industries/creative.md`, "Artist or illustrator").
**Thin profile:** no. Three found facts can start a card: the photographs, the commission process, the studio address.

**Recommended: C.** The commission process is the proof buyers lack, and C is the only card that shows it happening.

**Direction A: the commission wall** (familiar)
- **Slot:** familiar.
- **Philosophy:** the page is a studio wall the visitor walks along; each piece opens into how it was commissioned.
- **Axes:** skeleton index / type voice plain / colour use photo-led / density normal / motion idea transitions-between-states / imagery photo.
- **Starts from:** `work-photos`, `studio-address`. **Motion from:** `work-photos`: a piece lifts off the wall as a buyer would pick it up.
- **Dials:** variance 3 / motion 7 / density 5.
- **Signature element:** each piece lifts off the wall into a detail view with its size, glaze and commission note.

**Direction B: the shelf** (different)
- **Slot:** different.
- **Philosophy:** the page is the studio shelf at true scale; the visitor handles the work before reading about it.
- **Axes:** skeleton object-stage / type voice display / colour use blocks / density gallery / motion idea pointer-reactive / imagery cut-out.
- **Starts from:** `work-photos`. **Motion from:** `work-photos`: a pot turns in the hand to show its glaze.
- **Family:** motion-led.
- **Dials:** variance 8 / motion 8 / density 2.
- **Signature element:** a horizontal shelf the visitor drags; pieces turn slightly towards the pointer, and the scale rule under the shelf shows each one's real height.

**Direction C: the kiln log** (pick, recommended)
- **Slot:** pick.
- **Philosophy:** the page is the firing log the visitor reads down; each line written moves one piece a stage further.
- **Axes:** skeleton document / type voice hand / colour use light-ground / density normal / motion idea scroll-scrubbed / imagery photo.
- **Starts from:** `commission-process`. **Motion from:** `commission-process`: a piece goes from raw to bisque to glazed.
- **Thesis:** shows how a commission is made, step by step, instead of a gallery of finished pots.
- **World:** the firing log the potter keeps: ruled columns, times, cone numbers, glaze codes in their handwriting. Ground is the grey of bisque clay; the glaze colours of the photographed work are the accents.
- **Dials:** variance 4 / motion 8 / density 5. Motion cinematic.
- **First viewport:** a pinned log page on the left with today's firing being written line by line; the largest photograph on the right; "Start a commission" at the foot of the log.
- **Signature element:** scrolling advances the firing log, and each row's photograph moves from raw to bisque to glazed. It explains the process and how long it takes.
- **Honest risk:** needs a photograph of the same piece at three stages. If the client doesn't have one, choose A.
