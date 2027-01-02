# Lessons

Each lesson is a mistake that can happen on any site, and the rule that prevents it. Read this before every new build.

**Keep them generic.**
- A lesson names the kind of mistake and the rule, never a particular client, page or design.
- What happened on a particular site goes in that site's `report.md`.
- When a new review produces a lesson, write it so it would make sense to someone building a completely different site.

The numbers are fixed: other files cite them (`LESSONS.md` #8). New lessons sit in the section they fit, so the numbers are not in order.

## Understanding the client

### 1. Never pick a template and swap the content in

- **The mistake:** taking one ready-made design and replacing its copy with the client's. It reads as the generic default and says nothing about the client.
- **Rule:** no templates. Write a brief and design an original page. The process is in `README.md`.

### 2. The client's brand comes before any palette you invent

- **The mistake:** choosing colours and fonts from a clever idea about the client's world without checking that they already have a brand. However well reasoned, the result feels foreign to the client.
- **Rule:**
  - Run `engine/tools/brand.mjs` before any colour or font decision (`COLOR.md`, step 0).
  - Ideas from the subject's world shape *how* the brand colours are used, not which colours they are.
  - If the brand sits near a cliché, the brand still wins. Make the page distinctive through how the colours are used and through the hero idea, not by swapping colours.

### 3. Summaries lie; read the source

- **The mistake:** taking facts from a helper's summary of a page. Summaries garble numbers and details, and the errors reach the page unnoticed.
- **Rule:** facts come from the source page into `facts.json`, never from a summary of it. Quote, don't paraphrase.

### 4. Read every page, not just the homepage

- **The mistake:** writing the brief from the homepage alone. Timelines, terms and the strongest trust content often live on inner pages.
- **Rule:** intake reads the whole site (open every internal link) before the brief.

### 5. Use the client's exact words

- **The mistake:** paraphrasing copy the client has already written well. A paraphrase is a fact change and usually a weaker sentence.
- **Rule:**
  - Reuse the client's own copy wherever it exists, including their headings.
  - A separate reviewer holding `facts.json` checks every quoted line against the source (#11).

### 6. Sample artefacts need texture, not numbers

- **The mistake:** filling demo cards and mock-ups with made-up amounts, IDs and dates so they look real. Each one is an invented claim.
- **Rule:**
  - Every number, name and date inside an artefact comes from `facts.json`.
  - Where there is no fact, draw texture (placeholder lines, blank or error cells), or show the figure as a sample reading, labelled as one on the page (`README.md`, principle 5).

### 7. Run the check tool, and look as well

- **The mistake:** trusting either the tool or your eyes alone. The checker catches unrecorded facts and invented numbers but can't see overlaps; screenshots show overlaps but not untraceable facts.
- **Rule:** always run `check.mjs` *and* review the screenshots yourself. Mark dynamic text with `data-check-skip`.

### 28. Idea mode: samples are labelled, gaps are shown, nothing is invented

- **The mistake:** building for an idea with no real client, and leaving the rules for stand-ins to chance. The page needs a name, some content, and places for contact details, prices and hours that nobody has. Without one rule for each, a made-up number slips in and fails the fact check, or a stand-in name is never listed for the owner to replace.
- **Rule** (`skills/studio/steps/01-collect.md`, steps 8 and 9; `skills/studio/SKILL.md`, "Facts"; `agents/builder.md`, "Building a section" item 2; `agents/reviewer.md`, "Missing shown"; #5, #6):
  - Every sample is a `sample` fact, labelled as a sample on the page where it shows. A stand-in name is a sample too.
  - Check that a stand-in name is not a real business before using it: search for it alone, and with the trade and the region. Say in the report how far it was checked. A web search is not a trademark check.
  - A missing fact is never filled with a made-up value. A missing fact is left out, except where the page can't work without it: there it shows as a labelled gap that states nothing, for example "Phone number goes here". The four files above carry this sentence word for word (#21).
  - Inside artefacts, #6 still holds: texture, not numbers.
  - The report lists every sample to replace, stand-ins included (`skills/studio/report-template.md`, "Sample content to replace").

## Motion

### 8. An animated site moves in every section, in two layers

- **The mistake:** following a generic "use motion sparingly" rule on a brief that asks for an animated site, and reviewing motion only from reduced-motion screenshots, so nobody sees how little moves.
- **Rule:** motion on an animated website has two layers, and each rule below belongs to one of them.
  - **The shared layer: block moves.** Every block enters and leaves with a move from the site's set (`MOTION.md`, "Block moves"): three to five moves, one easing, one direction, all scroll-linked and reversible. This layer makes the page flow, and every join between sections is built from it (#32).
  - **The explaining layer: one moment per section.** Inside its block, every section gets a **scroll-linked moment** that shows what the section means, written in a **motion map** in the brief before building: section, what moves, what it explains.
  - Keep one *signature* motion in the explaining layer; the others support it. It stays the boldest motion on the page, block moves included.
  - Text barely moves. Headings ride with their block or scale as one piece; per-heading letter reveals are not a default (`MOTION.md` 6b).
  - Restraint means motion that explains something, not an absence of motion.
  - Never judge motion from reduced-motion screenshots. Review it scrolling in a real browser. The `flow` notes from `check.mjs` show where to look; the browser is still the verdict.

### 32. Each section had a good moment, and the page still read as separate blocks

- **The mistake:**
  - Giving every section its own moment in its own move, easing and heading reveal, and ending each section on a hard edge.
  - Each moment passed review on its own, and the page still read as a stack of separate blocks: motion stopped and started at every boundary, and the scroll between moments moved nothing.
- **Rule** (`MOTION.md`, "Block moves" and recipe J):
  - Every block shares the site's block moves. No block enters or leaves with a move outside the set, and all of them use the set's one easing and direction.
  - Every join is designed. It keeps a still join, finished at rest and complete with no script, and adds a moving join made from the block moves: the lower block covers, widens or rises over the upper one, or the ground changes while the two overlap. At most one join explains something. At least two are seen joins (#33); the rest are quiet and alike, which is what makes the page read as one place.
  - `cover` is a hold: every `cover` join and pinned scene together, three a page at most, and at most one pinned scene when there are two covers (`MOTION.md` principle 16).
  - While the visitor scrolls, something tied to the scroll is on screen; when they stop, the block moves stop with them. Idle motion a scene already has (`MOTION.md` principle 13, #9) stays; drift or autoplay added only to fill the gaps doesn't count as flow.
  - On desktop with a fine pointer, on a site that isn't quiet, the page scroll glides; on touch and under reduced motion it is the browser's own.
  - Read the `flow` notes from `check.mjs` (dead scroll, hard joins, joins with no moving join, too few seen joins, glide) and fix or explain each, then watch the page scroll in a real browser.

### 33. Every join moved, and the page still had no transitions

- **The mistake:**
  - A choice whose block moves were `type-scale`, `wash`, `rise` and `rows`, built with a rise of 8% of a screen over a 0.45 span, no pins and one ground. Six of eight joins were only a rise: the block ran about 18% faster than the page for a moment, which reads as ordinary scrolling.
  - Every check passed it. The rise was above the old floor, the flow check counted any 2px change as motion, and the critic's wheel test confirmed the joins moved, in pixels rather than in what a person sees.
- **Rule** (`MOTION.md`, "Block moves"):
  - `rise`, `rows`, `wash`, `type-scale` and `drift` are quiet joins on their own, however well they are built. A set includes a seen move, `widen`, `grow`, `cover` or `swap`, and at least two joins a page are seen joins (one on a page of three joins or fewer): a widen, grow, cover, swap or ground change.
  - A rise starts 12–16% of a screen low (phones 10–12%), at least a quarter of the span.
  - `check.mjs` reads each join's geometry and ends its note `seen (<what>)` or `quiet`; it warns `flow: too few seen joins` and `flow: rise too small`. Judge the page in a real browser too: a seen join that is too slight still reads as scrolling.

### 36. An owner's standing taste for how pages move is a house default, not a per-run fix

- **The mistake:**
  - The owner liked how one trial moved between sections (whole sections rising, the next section covering the last, one line running down the page to the action) and asked for it on a later site. It was added after the run, by hand, as a fix.
  - Added late, it missed what the design steps would have caught: the line started below the signature instead of from it, and a cover between two blocks of one tone had no edge, so it read as text dimming.
  - Each new run chose its block moves from scratch again, so the taste the owner had already stated had to be asked for again.
- **Rule** (`MOTION.md`, "Block moves"; `studies/s16-one-continuous-place.md`, "The thread"):
  - When the owner states how they want pages to move "mostly or always", it becomes a house default in the playbook and the tools, chosen at the cards, not patched in after the build.
  - The house joins are `rise` and `cover` in every set that isn't quiet; the card's own one to three moves still come from its idea, and they are what makes the cards differ.
  - The line down the page is not part of the default. It came with the same taste, but it was a design choice on one site. Made compulsory, it would have put the same line on every site, a dentist's included. A card uses it only when the subject has a route the line follows; then it starts at the signature's last lit point and ends at the one action.
  - Covers and pinned scenes together stay within three a page, and a cover between blocks of one tone has a visible edge.

### 9. Motion is cinematic by default, written in code and shown live before the build

- **The mistake:**
  - Showing the design choices as plain screenshots of a first frame, so animated choices look frozen, and never making the picked one move before the build.
  - Making the recommended choice the quietest one. It is far easier to calm a cinematic page after the pick than to bring a still one to life.
- **Rule:**
  - **The pick is made from stills; the picked design is made live straight after.** In a full run each preview is a still that draws the signature in its most explanatory frame (`MOTION.md` recipe G), and the picking page says the chosen one is built live next. Then `prove` builds the picked design live, playing on its own with one join, and measures it before the plan. Three live previews before the pick cost the run most of its time to the pick, for two designs that are never built.
  - **To judge motion before choosing, use the `think` level:** every preview live and measured, embedded as a running iframe at desktop and phone size.
  - **The recommended choice is cinematic:** motion 8 or more, a full-viewport scene that moves on load with no input, then carries on as you scroll and move the pointer.
    - The other choices are at least 7.
    - Lower only when the brief says so in the client's own words (`quiet_reason` in `choices.json`). `choices.mjs validate` enforces this.
  - **Each live preview plays on its own** (the `think` level's, and the picked design's in `prove`), with an intro on load and an idle loop. A preview that only moves on scroll looks dead inside the picking page.
  - **Striking motion is written in code.** Fades and slide-ups are the interaction layer, not the motion. The signature is a coded scene, for example:
    - a WebGL shader;
    - a canvas simulation;
    - a 3D camera, through CSS or WebGL;
    - a scroll-driven story on a pinned stage.
    
    It runs from one rAF loop and is tuned by watching it run in a real browser.
  - **Footage is the client's to supply.** Without it, use the cheaper rungs of `motion/3d-and-webgl.md`: depth parallax on the client's own photo, canvas scenes, CSS 3D. Never use stock or generated footage. What the client's images can do when they move is audited in the brief (`motion/from-the-images.md`, #30).
  - **It still has to say something about the client.** A pretty moving scene a competitor could reuse is a fail (`DIRECTIONS.md`).

### 23. Budget phone scenes at the visible height

- **The mistake:**
  - Planning a pinned scene against the phone's device height. With the browser bars showing, the small viewport height (`svh`) is much shorter, so the scene never pins on real phones. Headless tests hide this, because there `svh` equals the window.
  - Setting the phone breakpoint by width alone, which misses short landscape screens.
- **Rule** (`TOUCH.md` §4, §6, §9):
  - Budget phone stages at about 640px of `svh`, not the device height.
  - Breakpoints use height as well as width; short landscape is its own tier.
  - Test at a short window too, for example 390×640.

### 25. The still version of a motion scene is designed too, and fixes move problems

- **The mistake:**
  - With motion off, or a scene that doesn't pin, the stage keeps its pinned size and leaves a screen half empty.
  - Fixing it moves the emptiness to the screen before. A later fix brings an old flaw back.
- **Rule** (`motion/pinned-scenes-and-scroll-stories.md`, "Reduced motion"; `skills/studio/steps/07-polish.md`, step 3):
  - When a scene doesn't run, its stage takes its content height, not the pinned height. For a 3D scene, real stills of it take its place, with every word and link, under reduced motion and with no 3D.
  - After fixing one section's static version, look again at its neighbours and at the first screen.
  - The next round's critic marks every earlier finding resolved, partial or unresolved, so a fix that undoes an old one is caught.

## Design thinking

### 10. Choices must differ in kind, not just in style

- **The mistake:** drawing every candidate from objects in the subject's work. The choices then differ in colour, type and dials but share one underlying idea ("show an artefact of their work"), and the owner can see it. A validator that measures only theme, face, imagery and dials passes them.
- **Rule:**
  - Tag every candidate and choice with a **family**: `artifact`, `visual-language`, `motion-led`, `spatial`, `illustrated` (`DIRECTIONS.md` §2b).
  - At least one choice comes from a different family from the others. `choices.mjs` requires at least two families.
  - Every choice still has to say something true about the subject.
  - Before the owner can ask, explain on the picking page why these choices and not others (`why_these`).

### 18. Design, don't just plan: alternatives and a critique at every design step

- **The mistake:**
  - Going with the first idea at each step:
    - the client's existing section order, re-staged;
    - one motion idea per section;
    - directions shown to the owner without anyone critiquing them.
  - Critique that starts only after the build, when every problem costs a polish round.
- **Rule** (`DIRECTIONS.md` §2b, §3b, §4; `STRUCTURE.md` §1b, §2b, §2c):
  - Collect references from outside the subject's field before choosing directions.
  - A separate critic reviews the directions before any preview is built (`choices/critique.md`).
  - Write two or three page structures that answer the visitor's questions in different orders; choose one and say why.
  - For the signature section and at least two others, sketch three ideas, pick one, and record why the others lost.
  - A separate critic reviews the plan and the sketches before the build (`check/plan-critique.md`).

### 19. Use the libraries file by file, not from their indexes

- **The mistake:** reading only `styles/INDEX.md`, `sections/INDEX.md` and `motion/INDEX.md`, taking a style *name* and the first layout that comes to mind. The decision tables, ranges, phone versions and warning signs in the individual files are the material for choosing between alternatives, and they never reach the design.
- **Rule:**
  - Directions open at least one style file per family on offer, and name the style and motion files in `choices.json` (`styles`, `motion_files`). `choices.mjs` checks that they exist.
  - Each sketched section draws its ideas from its `sections/` file's decision table and names the row.
  - Every critic opens the same files:
    - the directions critic;
    - the plan critic;
    - the build critic, which scores `SCORECARD.md` lines 18–19 with a table of library files.
  - The indexes are only for choosing which files to open.

### 40. Study a visual reference frame by frame before building

- **The mistake:** the owner gave a visual reference, it was looked at once and small, and the build began from the impression. The first version had the subject and none of the qualities that made the reference look real, so it was built again from nothing.
- **Rule:**
  - Before building, open the reference at full size. Step through a clip frame by frame; zoom into a still.
  - Write five things in `brief.md`: its scale (how large things are against each other), its surfaces, its light, its lens (what is sharp, what is blurred and by how much), and which parts look live and which look filmed or rendered beforehand.
  - Say which of the five the build can reach and which need an asset from the owner, and ask for it then.
  - Put the first version beside the reference at the same size before showing it.
  - Take the qualities, never the look (#31).

### 41. The one thing people came for is never missing in silence

- **The mistake:** a run wrote itself a careful rule about a revered person, "never draw them". The rule was right about a drawing, but it was read as "leave them out". The page showed an empty seat at the place's most important spot, no note said so, and the owner found it.
- **Rule:**
  - In `brief.md`, name the one thing a person who loves this subject would look for first. Check that it is there, large, clear and uncovered before showing any version.
  - A rule that forbids one way of showing something also says how to show it: a real, credited photograph in place of a drawing.
  - If it can't be shown well, say so in the first message to the owner and ask for what is missing. Never leave a silent gap.

### 42. "Bigger" has a direction

- **The mistake:** the owner said a part should be bigger. It was scaled up evenly in every direction, and the result was too tall and crowded everything round it. The owner had meant longer and wider, and had sent pictures that showed it. It took two more versions to get there.
- **Rule:**
  - Before resizing, say which of width, length, height or place on screen is meant. The owner's own pictures and measurements usually answer it; if they don't, ask one question.
  - Take the proportions from a measurement, a plan or a photograph, and keep them.
  - Change it modestly, and put before and after side by side before showing it.

### 24. Every action works on every device

- **The mistake:** making the one action an `sms:` or `tel:` link. On most desktops it does nothing useful, and the visitor at a desk has no way to act.
- **Rule** (`STRUCTURE.md` §5; `sections/16-contact-forms-and-signup.md`, "A desktop route for phone actions"):
  - Give a desktop route beside it: a button that copies the number or the message, with a visible "Copied" status.
  - When the clipboard is refused, fall back to selecting the text.

### 29. Avoid the category's clichés, not its conventions

- **The mistake:** naming the page a category always ships as the rut, conventions included. For one product sold in colours, the rut was written as "the product floating on a stage under its huge name", so every direction avoided the product view itself. The strongest hero for that subject was never offered, and the owner had to ask for it.
- **Rule** (`DIRECTIONS.md` §1, "Conventions are not the rut"; §3, "One product in variants"):
  - The rut is looks only: colours, light, type, stock imagery the category repeats.
  - What visitors rely on to act (the product view and buy box, the menu and booking, credentials and contact) is a convention. Write it on a "Keep" line beside the rut; every choice keeps it, and the critic checks it.
  - The brief records the subject's shape. For one product in variants, one choice is a stage built to a written spec (`sections/09-product-showcase-and-commerce.md`, "The stage"), or the brief gives the reason it doesn't fit. `choices.mjs validate` warns when neither is there.

### 30. Motion is planned from the images, and one choice moves the subject

- **The mistake:**
  - Three choices at high motion, but all the movement is type, colour and page re-tints, while the client's own photos (poses, a cut-out, a set of variants) sit still. The owner asked for a motion website and saw slides.
  - A stage shrunk to the weakest image, or a design whose motion needs images nobody checked for.
  - A strong stage idea weakened to a layout of its own at the preview, so the owner never saw the composition the stage depends on.
- **Rule** (`motion/from-the-images.md`; `DIRECTIONS.md` §3, "A motion website first" and "One product in variants"; §3b item 7):
  - The brief audits the images: what each can do when it moves, the best motion it supports, what would make it better. One line names the strongest motion they support today.
  - At least one choice is `motion-led` at 8+, built from that line: where the images can move, it moves the subject itself. `choices.mjs validate` enforces it, lifted only by `quiet_reason`.
  - Nothing moves above its source size. Removing a plain ground from the client's own photo is allowed and noted; generating the subject never is.
  - A stage choice keeps the stage composition from its preview on: product centred and large, name behind or around it, selector under it, price and buy in the frame.

### 34. The audit saw whole images, not parts; multiply blocked layering; the plain use story beat the clever hero

- **The mistake:** a single product built twice from the same photos. The weaker build:
  - audited each photo as a whole image ("a pose", "a variant"), so nobody saw that one photo held parts that really move (a slider that extends, cups that swivel);
  - placed the white-ground photos with multiply, because that was the default, so nothing could pass behind them, nothing could be layered over them and no part could move;
  - planned one block per visitor question, so the product was shown again in every block instead of being used;
  - led with an inventive hero idea and left out the plain story of using the thing.
  The stronger build cut the photos out to real transparency, cut one into parts and moved the real mechanisms, told one object's story as the steps of using it with the buy card at the end, and named each step with a handwritten note and an arrow. Same photos, a much better page.
- **Rule** (`motion/from-the-images.md` §1, §1b, §2; `motion/product-in-motion.md` §13, §14; `DIRECTIONS.md` §3, "One object, step by step"; `STRUCTURE.md` §1):
  - The image audit sorts parts inside each photo, not only whole photos: what really moves, along which path, and the review or spec that says so.
  - Every white-ground photo of the subject is cut out to alpha first (`engine/tools/cutout.mjs`). Multiply only what can't be cut cleanly, and write what the page loses.
  - Only real mechanisms move, along their real paths, no further than they go. Moving the client's own photo the way the product moves is allowed; inventing a part or a movement is a fake.
  - For a single product, one choice is the plain story of using it: one object, a step per section, a handwritten note with an arrow per step, buyer-review facts as the beats, the buy card at the end. `choices.mjs validate` warns when it is missing without a reason.
  - Being clever is not the test. A page that shows what owning the thing is like beats a hero idea the visitor has to decode.

### 31. Learn the move, its why and its numbers; never the look

- **The mistake:**
  - Learning from good designs by summary: "a big product on a coloured stage". The summary kept the look and lost the craft (the timings, the order of the switch, the layout, the phone version), so the build looked like the idea and felt nothing like it.
  - Taking a number from a design without its reason, so nobody could say when to change it.
  - Learning from one design, so the build copied that site instead of the move.
- **Rule** (`studies/README.md`; `studies/INDEX.md`):
  - A study keeps what a summary loses: the idea, how the parts fit, each decision with why it works, and the craft as starting values, with the phone and reduced-motion versions.
  - Every value carries its reason. Start at the starting value; move along the range only for the reason the range names, and write the value used in `plan.md`.
  - A study is drawn from several designs that use the same move for different subjects, so it teaches a move, not a site. Its "Don't take" is a rule for the build: no product, palette, font, interface theme, layout or wording comes across.
  - Concept shortlists the studies that suit the subject before drafting, and each card leads with a different move, a studied one where the subject can carry it honestly; the card names its studies (`studies:`, lead first). Options builds the preview from them; the plan names a study per section in its Study column, or `none fits`; the critic checks they were followed. A build that looks like a copy of a known site rather than the study's move is a P1.

### 35. A check that compares free text passes everything

- **The mistake:** checking that the choices differ, and that they don't repeat earlier sites, by comparing words the run wrote itself (a theme, a face, a hero pattern). Any wording passes. In a trial of 36 sites, the validator passed all 36 with no warnings, while 22 offered two cards that were the same page with a different lead fact, and 50 of 107 cards would have worked unchanged for a competitor.
- **Rule** (`DIRECTIONS.md` §3, §3b, §5; `DECISIONS.md`, "How the choices must differ"):
  - A check reads fixed values or fact ids, never free text. Each card records its six axes from fixed lists, and names the facts it starts from and the fact its motion comes from (`starts_from`, `motion_from`).
  - Difference is counted on those axes; repeats across sites are matched by skeleton and lead study.
  - What a tool can't judge (the rut, the name swap) the critic records in fixed lines a tool can read.

### 38. A style chosen after the idea is a label, and every site gets the same one

- **The mistake:** in a trial of 50 fast drafts, 34 led with the same photo-led style. The idea came first, was built round a big photo, and the style was written down afterwards to match. The log had no style column, the check compared other things, and the drafts were only told to check. The word "cinematic", asked for as a motion level, was read as a look.
- **Rule** (`DIRECTIONS.md` §2, "Style before idea", and §5):
  - The order is the subject's world, the style, the hero idea, the motion. The style is chosen from those `choices.mjs styles` allows.
  - The lead style shows in the type, layout, shapes, imagery and depth, not only in colour and font.
  - The log records each site's lead style and photo use, counted by site. A tool refuses a repeat before the build; an instruction to check is not a check.
  - A refused design changes its look, never its motion. Any style can carry cinematic motion.

### 39. Different styles, all of them loud

- **The mistake:** once a tool made each draft take another style, the next 14 differed and nearly all shouted. Most sat on a strong or mid-tone ground, with a new colour for every section, and 13 of 14 opened with no photo, so flat colour filled the space. The colour guide already asked for a quiet ground and one accent. Nothing measured it, and the critic was told to compare the pages with their colours removed.
- **Rule** (`COLOR.md`, "Calm by default"):
  - Colour is calm unless the subject's own thing is colour. The design names its strategy before the build, and a bold one gives its reason.
  - A tool reads the palette before the build and the page after it. The critic judges the colour as well as the shapes.
  - A limit on one habit pushes work into the next one. When a rule blocks a look, check what the designs do instead.
  - A photograph that is framed, cut out or treated comes before flat colour, wherever there is something real to show.

### 44. Polish can't rescue the wrong kind of picture

- **The mistake:** a subject whose whole point was opening a machine was given a small flat line drawing. The list of allowed imagery had no entry for a modelled object, the 3D guides spoke only of places, and the cost ladder said to stay on the lowest rung. Every critic then judged how well the drawing was drawn. Nearly two hours went into it, and the owner preferred a page made in under half an hour round one real 3D object.
- **Rule** (`motion/modelled-object.md`; `DIRECTIONS.md` §3, "A physical object", and §3b item 15):
  - For a card led by a physical object, 3D or flat is decided first, before the style.
  - A drawn one gives its reason in `flat_reason`, a field a tool can check.
  - The critic asks "would this be better as a real 3D object?" before any preview is built, not after the page is.
  - A list of allowed values is also a list of what no design can be. When a strong idea fits none of them, add the value.

### 45. An object that opens starts whole

- **The mistake:** the first screen showed the object already half apart, small, beside a full column of text, with the camera fixed. The main event was over before the visitor touched anything, and the later frames looked nearly the same.
- **Rule** (`motion/modelled-object.md` techniques 2, 4, 5 and 7):
  - The first frame is the object whole and about half the screen or more, with few words beside it.
  - The scroll opens it: small parts first, each part on its own time, and the camera moves with them.
  - The page ends by finishing it: whole again, working, by the visitor's own hand.
  - A preview may show the best frame; the built page starts at the first one.

### 46. Show the whole place, not one building

- **The mistake:** a tour of a place for sale was first built as its one main building on an empty plot. It was modelled with care, and it answered none of the questions buyers ask: where the gate is, where the children play, what is next door. The second version, with the whole site, was a new build.
- **Rule** (`motion/place-tour.md` technique 1; `DIRECTIONS.md` §3):
  - Before modelling, list everything a visitor would ask about. Each is in the scene, or is left out on purpose with the reason in the plan.
  - Build the whole site rough first, then add detail where the visitor goes.
  - The surroundings reach the horizon. Made-up ones are labelled, and on a real project the real ones replace them.

## Building and checking

### 11. The builder never reviews its own work

- **The mistake:** letting the builder judge the build. Its own tests share its blind spots; separate reviewers catch paraphrased facts, content screen readers can't reach, and focus landing on things that can't be seen.
- **Rule:**
  - Facts are checked by a separate reviewer holding `facts.json`.
  - Each polish round gets a fresh critic that hasn't seen the builder's reasoning.
  - The builder's account of a fix is not evidence.

### 12. Tests check what the visitor gets, not a stand-in for it

- **The mistake:** testing the setting that should cause a result instead of the result itself. For example, a focus test that checks an outline style is set, and passes on a link that is clipped, off screen or visually hidden.
- **Rule:**
  - Measure the result: geometry, pixels, frames.
  - A focus test checks that the focused element is on screen, at least 8px in size, not inside a visually hidden or `aria-hidden` container, and has a visible ring.

### 13. Content is in the HTML; script only enhances it

- **The mistake:** building sections from JavaScript arrays. With scripts off, for search engines and for some assistive tech the page is empty, and moving the content into the HTML later costs a round.
- **Rule:**
  - Every section's content is written in the HTML from the first build.
  - Scenes copy what is already on the page; for example, a scene's cards are cloned from a readable list.
  - With motion on, the readable version stays reachable by screen readers: visually hidden, never `display:none`.
  - The plain version, with no script and reduced motion, is the base the scenes are built on.

### 14. Contrast over imagery is measured on pixels

- **The mistake:** proving contrast only between colour tokens. Text over a photo, a canvas or a moving scene can fail even when every token pair passes.
- **Rule:** for any text that can sit over imagery, measure it on the rendered screen:
  - hide the text, take a screenshot, and compare the text colour with every pixel behind it;
  - do it on several frames of any motion, at desktop and phone sizes;
  - fix failures with a scrim or a solid backing, then measure again.

### 15. Measure a slow phone at the preview, not at the end

- **The mistake:** finding out at the end of the build that the signature scene can't hold a frame rate on a slow phone, when the cause is hard to find and the design is already fixed.
- **Rule:**
  - Measure the picked design's live preview (`prove`, before the plan), or every live preview at the `think` level, at phone size with 4× CPU throttle and real wheel or touch input, not `scrollTo` called inside the measuring loop.
  - Compare it with the same page with motion off, so you know what the scene itself costs.
  - If it can't hold about 30 fps, write how it will degrade (`prove.md` in a full run, the card's risk at the `think` level) before the plan is made, and the plan carries it.
  - From the first loop:
    - read geometry outside the loop;
    - write a style only when it changes;
    - cap the device pixel ratio on touch screens;
    - use Performance metrics (script, style recalc, layout) to find where frame time goes.
  - Headless software rendering is pessimistic. Confirm on a real device before calling it slow or fast.
  - Test on a real mid-range phone before showing a client. If that was not done, say so in the report.

### 43. A fault that shows only in motion is tested in motion

- **The mistake:** a moving scene passed every check and every screenshot, and the owner saw flickering within minutes. Each picture was fine; the fault was between them. The first three fixes were guesses, and measuring showed they changed almost nothing.
- **Rule** (`motion/realistic-3d-model.md`, technique 16):
  - Before showing a scene that moves by itself, compare frames in a row at its real speed and look at where they jump.
  - Turn one part off at a time until the fault goes away. Fix that part, measure again, and take out any fix that didn't help.
  - Say in the report what still moves and why.

### 47. A walk is checked against the walls, by a tool

- **The mistake:** the 3D walls, the path the visitor walks and the drawn plan were each typed by hand. Straight lines between rooms went through walls and beds, and one view could be dragged until the camera was inside a building. Screenshots of each room looked fine: the faults were on the way between them.
- **Rule** (`motion/place-tour.md` techniques 1, 3 and 4; `engine/tools/tour.mjs`):
  - Walls and furniture in the 3D, the walk and the drawn plan come from one file.
  - Check every walking path against walls and furniture, along its whole length. Add waypoints at doors.
  - Limit how far each fly-to camera can turn, so that it never enters a building at any distance or height it allows.
  - Press every button for real, and check that the camera arrives.

### 48. A picture of the scene goes stale

- **The mistake:** the pictures that stand in for a 3D scene were taken once. Then a sign, a name and a building changed. Visitors with no 3D, and everyone during the first seconds, saw the old place, and nothing said so.
- **Rule** (`motion/place-tour.md`, "Reduced motion, and no 3D"; `engine/tools/tour.mjs --stills`):
  - A tool takes the stills from the scene itself, all at once, so that taking them again costs nothing.
  - Retake them after any change to signs, names or buildings. The tool records which scene they show, and warns when it has changed.

### 49. A heavy scene says that it is coming, and the page works while it does

- **The mistake:** a page with a large 3D scene showed a still picture for several seconds with no sign that more was on its way. Visitors took it for a flat page and scrolled past the best part. The opposite fault is a curtain that hides words that were ready.
- **Rule:**
  - Every page with a 3D scene shows a loader from the first paint until the scene is ready, over the still. Its progress is real, or it gives a stage in words and no number.
  - Words, links, the form and the price work the whole time. Controls that need the 3D wait until it is there.
  - With reduced motion, no WebGL or a failed download there is no loader, and the stills stay.
  - The machinery is `engine/kit/place/load.js`; the look is the site's own. `tour.mjs` fails a page with no loader.

### 50. The 3D gets the screen

- **The mistake:** a 3D place squeezed above a wide strip of words, plans and buttons. Each part was useful and each check passed, but the strip took a third of the screen or more, and the place people came to see was a slot above it.
- **Rule** (`motion/place-tour.md`, "The 3D gets the screen"; `engine/tools/tour.mjs`, `screen`):
  - The 3D runs from under the menu to the bottom edge. Over it, one slim bar and one small card; the rest waits behind a button.
  - A narrow panel at the side is fine when there are many controls to use together.
  - After a panel goes, aim the camera again, so that empty ground doesn't take its place.
  - `tour.mjs` measures the cover in every view.

### 51. A model is compared with photographs before it is called done

- **The mistake:** a well-known building that was right in size and passed every check, and looked like a cartoon: one bright colour, clean edges, plain steps where there should be carving, round trees. The builder had looked at it many times, but never beside a photograph.
- **Rule** (`motion/realistic-3d-model.md`, technique 17 and "The look step"):
  - Put the first view and the two closest beside photographs from the same angle, and name what gives them away.
  - Fix colour and wear first, then the detail that breaks the outline, then light, then the surroundings. Or keep it out of the picture.
  - A tool can't judge this. Write down what was compared and what is left.

### 16. Scripted edits get a syntax gate

- **The mistake:** applying a bulk find-and-replace to the page's script and measuring straight away. A broken script means every measurement afterwards is of a page with no motion running.
- **Rule:**
  - After any scripted edit, extract the script and run `node --check` (or the equivalent) before measuring anything.
  - A measurement taken with script errors on the page doesn't count.

### 17. The polish loop has a budget

- **The mistake:** chasing every new finding into another investigation until the owner calls a stop.
- **Rule:**
  - At most three rounds, each with a time box.
  - In each round, fix the must-fix items in the order the critic gave them.
  - When the budget runs out, stop and write what is left into `report.md` as known gaps, with the evidence.

### 20. Retries need memory

- **The mistake:** giving each retry a fresh reviewer that knows nothing of the last try. Each one finds new issues, and two reviewers with different rules pull the same line back and forth. Reviews of the same unchanged text disagree, and sections hit the retry cap for issues nobody raised before.
- **Rule** (`skills/studio/steps/07-polish.md`, "Each review round"; `agents/reviewer.md`, "Rounds 2 and 3"):
  - From round 2, each reviewer gets the previous round's answer in its mode, with its findings and rulings.
  - It checks those findings first, marks each resolved, partial or unresolved, and keeps the earlier rulings unless it can show they are wrong.

### 21. One rule, one wording, in every agent that applies it

- **The mistake:** describing one rule differently in two agent files. Every builder follows its own file, and every reviewer fails the result.
- **Rule:**
  - When two agents apply one rule, both files carry the same sentence, word for word (for example, the missing-fact sentence in `agents/builder.md`, "Building a section" item 2, and `agents/reviewer.md`, "Missing shown").
  - A disagreement between agent files is a bug in the files, not in the work. Fix the files, then the work.

### 22. Fact-check the plan before the build

- **The mistake:** writing copy into the plan that paraphrases facts and adds small invented details. The plan critic accepts them, and they are caught only during the build, where each one costs a try.
- **Rule** (`skills/studio/steps/05b-plan-critique.md`, step 5):
  - Before the build, a fact reviewer checks every quoted line in the plan against `facts.json`, and the plan is fixed.
  - When the build departs from the plan, record the change and why (#27).

### 26. A hard gate must not fail correct work, and its docs say exactly what it measures

- **The mistake:**
  - A quality gate that fails a common accessible pattern (a focus ring drawn on the label of a hidden input), warns on hidden skip links, or treats any CSS gradient as imagery. Every round works around the tool instead of the page.
  - Step files that describe output the tool never writes. Critics flag the gap every round.
- **Rule:**
  - When a gate fails correct work, fix the gate, with a test (`engine/test/`), before working around it in the page.
  - A step file describes a tool from its code, not from memory: what it measures, what it writes, and how it exits (for example, `skills/studio/steps/07-polish.md`, step 2).

### 27. Nothing found is dropped between steps

- **The mistake:**
  - Findings from sections flagged at the build cap never reach polish.
  - Build changes against the plan and the design are kept only in a side file, so the report misses them.
  - Notes one section needs from another (ids, breakpoints, shared constants) have no home, so someone carries them in memory.
- **Rule:**
  - Every finding of a polish round's three answers (the critic's, the facts reviewer's and the site reviewer's) goes into that round's one fix list (`skills/studio/steps/07-polish.md`, step 8).
  - Cross-section notes and changes to the plan live in one file in the site folder, `check/build/notes.md`. The builder reads it before each block and adds what later blocks need (`skills/studio/steps/06-build.md`).
  - The report's "Build changes" part comes from that file (`skills/studio/report-template.md`).

### 37. Each repeated fault lives once, with one home

- **The mistake:** the critic kept finding the same faults in run after run (a link not in the facts, dead scroll, a slow signature, no main action on the phone's first screen) because nothing moved them earlier than the finished page. Each time, a lesson was added or a rule was reworded, and the next run raised the fault again.
- **Rule** (`playbook/REPEATS.md`):
  - Each repeat is recorded once there, with how to recognise it and the one place it is caught (a check, a builder rule or a plan item).
  - Before adding a lesson, search `REPEATS.md` and this file. If the fault is there, fix where it is caught.
  - A finding that matches an entry again is a hole in that entry's "caught by", not normal.
  - Tailor never edits `REPEATS.md` itself; the owner approves each entry.
