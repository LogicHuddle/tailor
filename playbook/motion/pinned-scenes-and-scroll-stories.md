# Pinned scenes and scroll stories

A pinned scene holds one stage still on screen while the visitor scrolls, and spends that scroll on change inside the stage: chapters arriving and leaving, a camera moving through a place, objects regrouping, a list taking over a corner. A scroll story is a sequence of these beats with a beginning, a turn and an end. It is how an animated website tells something in order: a process, a journey, a before and after, a short argument with a punchline.

It belongs to the **animated** level. A **subtle** site can pin one short section (a heading that stays while three items pass), and a site at the **none** level shows the same beats as an ordinary sequence of sections with their best stills.

This file covers the structure: how long to pin, how to divide the scroll into beats, how to keep order at any scroll speed, how to step instead of scrub, and how to leave without a seam. The media inside a scene (scrubbed footage, frame caches) is in `motion/scroll-scrubbed.md`.

Related files: Study: `studies/s03-scroll-camera-move.md` (a pinned, scrubbed camera move and its budget in depth). Study: `studies/s07-product-scroll-story.md` (one product re-posed through a story, scrolled or stepped). Study: `studies/s16-one-continuous-place.md` (joins for a first screen that scrolls away, and their depths). Study: `studies/s23-chapter-rail-one-stage.md` (a rail that is also the control, with settings that last a chapter). Study: `studies/s19-wander-a-large-body.md` (the ribbon's geometry, from far run to landing).

## When to use / when not

**Use it when:**
- the content really is a sequence that must be read in order (steps of a method, stages of a build, stops on a route);
- the story has a turn: a reframing, a reveal, a payoff that calls back the opening;
- one stage can hold everything the beats need (one place, one object, one set of things);
- visitors browse rather than hunt (a destination, a launch, a studio's work).

**Don't use it when:**
- visitors need to scan, search or jump (a menu of 40 dishes, a list of services with prices, opening hours). They must find those elsewhere on the page without sitting through the story;
- there is more than one pin competing for the signature. One or two pins a page is plenty; every section gets a scroll-linked moment (`LESSONS.md` #8), but few need a pin;
- the beats are paragraphs. A pin holds a sentence or two per beat;
- the important action or information sits at the end of a long pin. Put it before the scene, or give it its own section after.

## Techniques

### 1. The pin and its length budget

**Move:** A tall track with a sticky, full-height stage inside it. The track's height is the scene's budget of scroll, spent deliberately beat by beat.

**Why it works:** Native sticky positioning keeps real scroll (scrollbar, keyboard, screen reader, touch momentum) while the stage holds still. Measuring every beat in screens of scroll makes the pacing a design decision, not an accident.

**How to build it:**
- The beats add up to the pinned scroll (the distance the stage stays pinned). The track is the pinned scroll plus one screen, because the stage fills the last screen. Motion beats (something travelling, a camera move) take about 1.5–2.5 screens each; rest beats (a still composition to read or act on) take about 0.3–1.5 screens.
- A hero scene of 3–5 screens is normal. Anything over about 8 needs a reason the visitor would accept, and a way to skip.
- Progress inside the scene = how far the track has scrolled ÷ (track height − viewport height), which is the pinned scroll (`MOTION.md` recipe B), eased as in `motion/scroll-scrubbed.md` technique 1.
- **Pin the outer element, animate an inner wrapper.** Scaling or transforming the pinned element itself breaks measurement. Never combine CSS sticky and a script pin on the same element.
- Never put `overflow: hidden` on the body or any ancestor of the track: it silently breaks sticky. Clip on `html` if needed.
- Recompute track lengths and beat positions on resize, and after fonts load if any beat is measured from text.
- Let a scene's pin start while the previous section is still leaving (pull it up with a negative top margin of a quarter to a third of a screen), so there is no dead band between them.

**Starting values (s03):** for a scrubbed camera move, S = 3–5.5 screens past the first, about one screen per message: departure 8–15% (under 8% the headline is still there when the camera travels; over 15% the first scroll seems to do nothing), travel with beats 50–65%, arrival 15–30% (the long end when it carries reading), with the exit overlap counted inside the arrival. Past five and a half screens, visitors who came for a fact start flinging.

**Phone:** Cut the budget by roughly 35–45% (`TOUCH.md` §3): a 5-screen desktop scene becomes about 3. Rest beats shrink less than motion beats; people still need time to read.

**Motion level:** Animated; one short pin at subtle.

**When not to use it:** Content longer than the stage can show. A pin that needs inner scrolling is two sections pretending to be one.

### 2. Chapters as enter, active and exit ranges

**Move:** Divide the scene into chapters. Each chapter has an entry range and an exit range on the scene's progress; its visibility is the product of the two. Each chapter carries exactly one headline.

**Why it works:** One continuous stage feels like a guided walk, not a stack of slides. Writing each chapter as ranges on one value means scrolling back reverses exactly, with nothing stuck half-open.

**How to build it:**
- A helper gives `enter = smoothstep(a, b)` and `exit = smoothstep(c, d)`, and `active = enter × (1 − exit)`. Every property of the chapter (opacity, offset, blur of the background, saturation of the layer it is "about") is a function of these three.
- Leave gaps between chapters where only the stage is visible.
- **Asymmetric travel:** a chapter's panel comes in from a short distance and leaves by a longer one (about one and a half to two times as far) in the same direction. It reads as passing it, not bouncing.
- **Opposite exits:** when a title leaves, move it one way and the copy under it the other (title up and slightly smaller, intro copy down). The exit reads as a parting.
- **Focus pull instead of a scrim:** while a chapter is active, blur the background layers a little, dim them noticeably and raise a soft tint in a colour taken from the scene itself behind the text. It reads as a camera focusing on the words. Animated blur on large images is expensive; crossfade a pre-blurred copy on weak devices.
- Write every value into CSS custom properties from the loop and let CSS do the transforms; keep DOM order the same as paint order.

**Starting values (s03):** ramps of 0.3–0.4 of a screen, holds of half to three-quarters (shorter is gone in one wheel flick), gaps of 0.2–0.5 (under a fifth reads as a cross-fade). Timed parts inside a block trigger between a quarter and a half of its opacity: lower fires on a scroll that only brushes the cue, higher looks late. A block that has fully gone leaves the tab order and the accessibility tree.

**Starting values (s16):** a journey of scenes on one stage has three or four scenes: two is a single join, and a fifth passes about fifteen screens, where a patient visitor stops reading: keep to three screens a scene for four scenes. This journey is the reason that earns a length past the 8 above, since each join and chapter link is a way through. Each join takes its form from the step: onward (a new time or place), an opening from the centre or the focal point with a wide soft edge; along the travel, an edge entering from the side the camera is heading for, starting tilted 10–15° and levelling as it completes; closer in, a lens over the detail. Never the same form twice running, and only one join in flight. A join straddles its boundary, half in each scene's range; it is at least one screen long, since a wheel flick covers about a screen, and at most a third of the shorter neighbouring scene's range, or that scene spends more scroll mixing than being seen; where the limits cross, the one-screen floor wins. The soft edge is a fifth to a third of the screen, narrower where the old picture is bright: under a fifth a ring is seen travelling, past a third it is a cross-fade. A lens join holds something to read, so it takes about two screens: it opens to a stop about a third of the screen's short side over the real detail across its first third, holds while a label names what is shown, then opens to full on an ease-in. The frame's grade (edge darkening, grain, any shade behind text) is one value per scene, mixed by the join's own progress. Draw two scenes only while a join is in flight.

**Phone:** The same ranges, scaled to the phone's shorter track. Panels sit in a band (usually the bottom third) that never covers the scene's subject.

**Motion level:** Animated.

**When not to use it:** For content that must be readable without script; ranges hide everything outside its window. Provide the stacked fallback (see "Reduced motion").

### 3. Beats and rests: sell at the rests

**Move:** Alternate motion beats and rest beats. What the visitor must read or act on (a price, an "add" button, a choice) sits only at rests. A good short story runs: set-up, an invitation to the visitor, the offer, a small extra, and a payoff that calls back the opening line.

**Why it works:** Motion rewards scrolling; rests give the eye a still frame to read and the hand a stable target to click. A callback at the end closes the loop and makes the story feel written, not assembled.

**How to build it:**
- Each rest uses a still that is pixel-aligned with the end of the clip before it and the start of the clip after it, so the switch between still and motion is invisible.
- Beats are state toggles with overlap margins, so scrolling up replays everything in reverse with no stuck text.
- Controls inside a rest work while it is on screen and reset when the story moves on.
- A small "next" control both signals that the scene continues and jumps to the next rest.

**Phone:** Rests can be longer; motion beats shorter. Controls at rests meet the 44px target and sit in the thumb zone.

**Motion level:** Animated.

**When not to use it:** When the visitor needs the facts quickly; a dental practice's address and hours do not belong at the end of a twelve-screen story.

### 4. Words from raw scroll, pictures from smoothed scroll

**Move:** Two progress values drive the scene. The raw scroll target decides which text beat is on; the smoothed value decides what the picture shows.

**Why it works:** Text never lags behind the hand, so the scene feels responsive; the picture glides, so it feels filmed.

**How to build it:** Smooth with a time constant of about 0.1–0.2s (`motion/scroll-scrubbed.md` technique 1). Under reduced motion, smoothing is instant so both values match.

**Phone:** Identical.

**Motion level:** Animated.

**When not to use it:** Scenes with no text in them.

### 5. Each scene waits for the last one to settle

**Move:** A scene may not start until the previous one has visibly finished. If the visitor scrolls fast, the later scene waits, then catches up smoothly.

**Why it works:** Choreography stays in order at any scroll speed. The visitor never sees two half-finished scenes overlapping, which is how fast scrolling turns a story into noise.

**How to build it:**
- Each scene has a "settled" flag (its progress has reached its end and its objects are within a few pixels of their targets). The next scene's progress is held at 0 until then, then eased toward its real progress over a short catch-up.
- **Free stagger from weight:** give each object in a group slightly different smoothing (a little more lag for each one further back). They then arrive one after another without any table of delays.

**Starting values (s07):** for a proof beat, 0.8–1 viewport per fact, enough to read a headline and two lines, each fact held for about two thirds of its step so most positions show a still frame. A handover between scenes takes half to three quarters of a viewport: nothing is read in it, but one wheel notch must not jump a third of the move.

**Phone:** The same; it matters more, because flicks are fast.

**Motion level:** Animated.

**When not to use it:** A single-beat scene has nothing to wait for.

### 6. One set of objects, re-posed

**Move:** Use one set of objects (cards, the product's parts, a set of tools) through the whole story, re-arranging them into a new formation per chapter: a fan for "the range", a scattered field for "the mess before", a neat pile for "gathered", a wheel for "the process".

**Why it works:** The eye tracks the same things from chapter to chapter, so the story feels continuous. Each formation is itself a statement, so the layout says something before the caption does.

**How to build it:**
- Define each formation as a target pose per object (position, rotation, scale, depth). Blend between consecutive formations by the chapter's progress, and give each object its own slight lag (technique 5) so they move as a flock, not a block.
- Formations should be read at rest: design each as a still composition first.
- A related use: one 3D or illustrated guide object lives in a fixed layer behind the page and takes a planned pose for each section, moving a little faster while the visitor scrolls. It gives long pages continuity.

**Starting values (s16):** a guide or carried object crossing a join is layered under text and its path keeps clear of the nav and the headline at every resting pose, tested again at a short landscape height. A continuous line is fully opaque where it crosses the join, starting a little above it, so the upper section's clipped edge falls behind it.

**Phone:** Fewer objects, formations redesigned for a portrait stage.

**Motion level:** Animated.

**When not to use it:** When the objects are not the client's own things.

### 7. Move through the place: doorways and windows

**Move:** Use the grammar of walking to change chapters. **Push through:** the foreground splits in two and swings out past the screen edges while scaling up, and a closer view fades in behind, as if walking through a gap. **Pull back:** the scene starts on a far view and the camera pulls back through a window into a room, so "the view" becomes "the view from here". **Open the front:** a closed object (a shopfront, gates, a box lid) parts at its seam to reveal the scene behind.

**Why it works:** Everyone knows what walking through a doorway means. A pull-back through a window reframes the opening view as something you could have, so the products, rooms or offers that arrive "inside" land at the right moment. A closed front creates a question, and opening it is a literal "come in".

**How to build it:**
- **Push through:** cut the foreground into a left and a right half (one image used twice, each clipped to its half). Move them outward until they clear the screen edges on an accelerating curve, lifting and scaling them up, each pivoting from near its own outer edge. The far layer widens, then lifts away on exit.
- **Pull back through a window:** the room plate has its window glass as a flat colour that is keyed out (or a mask). Each frame, scale the far view to cover the visible glass rectangle, so it shrinks more slowly than the room: parallax for free. Keyframe the zoom on a logarithmic scale with a curve that can't overshoot. A slight push in first is good anticipation. Copy leaves before the camera moves, and never travels with it.
- **Open the front:** hold briefly, then slide the halves apart on a slow-start curve, clipping the revealed scene to the gap. If the scene behind is cut into vertical strips that start packed toward the centre and spread to their places on one shared curve, the recognisable outer details are seen first.
- **Never swap at the end:** the moving pieces are the final picture. Size every plate for the worst frame of the move and extend edges with sampled colour or mirrored overrun, so no pan shows an edge.

**Starting values (s03):** where cut-out plates of one picture carry a whole camera move, every layer reads the one progress on one curve and differs only in distance, never in when; a layer that starts late or settles early is seen as an object animating. At rest the plates add up to one composed picture, each drawn at the full frame in one covering box, with travel in frame heights and widths. The nearest layer goes eight to twelve times as far as the farthest (far ground near a tenth of a frame, middle layers a half to three-quarters, nearest just past one frame so it has left the view by the end): under about five to one the picture slides as one card, and depth order is travel order with no exceptions. A cut edge fades by its travel, from nothing at rest to full depth within about the first fifth of a frame, roughly 10–30% of the layer's height; a figure is never cut and travels whole with the band under its feet. Depth bands inside one plate go a few per cent of a frame further than the one behind, with a 1–2% feather on a line the picture already has. The way in is the nearest layer; the scene inside shows only through its opening, behind a soft mask worked out each frame from the piece's position and scale, starting near 8–12% of the frame height times that scale, while the inner scene rises about 0.15 of a frame and grows from about 0.85 of full size. Parts the camera passes fade in over 5–10% of the travel, smallest first. On wide windows the frame pans up by half to two-thirds of its spare height, arriving by the through-point. Count plates as cost, start from the fewest that hold the depth, and reveal only when every plate has decoded.

**Phone:** The same moves with shorter travel; key layers can be wider than the viewport so they stay the hero in portrait.

**Motion level:** Animated. A subtle site can use the opening front as a once-only entrance (`motion/page-load-and-intro.md`).

**When not to use it:** Without plates made for it (clean cut-outs, a room with a measured window). A loose crop looks like a cheap trick.

### 8. Spectacle that lands item by item

**Move:** When a scene shows a collection as spectacle (a ribbon of work spiralling past, cards orbiting, a wheel of variants), let each item fly from the spectacle into a calm, browsable layout the moment it leaves the spectacle, not all at once at the end.

**Why it works:** Spectacle gives scale; the grid gives a place to look closely. Landing items one by one means the screen is never empty between the two phases, and the visitor sees exactly where each piece went.

**How to build it:**
- Give each item its own short landing window on the scene's progress, on an ease-out, starting from wherever it is on the spectacle path.
- Each item lands from its own side (top row from above, bottom row from below, outer columns from the sides), with a small tilt and a slight bow that flattens on landing.
- Items travelling along a curve need even speed: sample the curve and re-read it by arc length, or items bunch on bends.
- Media on a two-sided surface seen from behind must be flipped, never shown mirrored.
- Hover details (a name pill following the cursor) switch on only after the grid has formed.

**Starting values (s07):** for one product re-posed per beat, begin with a dead zone of about 3% of the beat (more than the error of a resting scroll position, less than a felt delay), finish the move by two thirds, and hold still while the copy arrives, since nobody tracks a moving thing and reads at once.

**Starting values (s19):** for a ribbon of previews, the pose is one distance along a curve drawn once and never animated. Far runs sit three to five times the near distance: under three the pass is a flat band with no approach, past five a piece is a speck. Across the near pass depth changes by less than about a third of the near distance, so the piece is seen nearly square-on when largest. Pieces sit a gap of 1–2% of their width apart (wider is a row of cards, none and they cannot be told apart), each bent with the path in 20–30 strips and kept upright, banking without rolling. Each landing takes 10–15% of the scene's progress, so two or three are always in flight; the grid takes 70–80% of the width on a wide screen and 85–90% in two columns on a tall one. Below the shape the path was drawn for, hold the horizontal view and let the vertical one grow. The ribbon carries exactly the set the grid and list hold; once a piece lands, the list's own link sits over its cell.

**Phone:** The grid becomes two columns; the spectacle phase shortens or becomes a simple scroll-linked drift.

**Motion level:** Animated.

**When not to use it:** Fewer than about six pieces; work that isn't visual.

### 9. Stepped scenes: one gesture, one scene

**Move:** Scroll position stops being a scrubber. A single gesture (a notch of the wheel, a swipe, a key) is read as "next" or "back", and the page answers by playing the whole change to the neighbouring scene on its own clock. Two still views of one place can be joined by a short scrubbed or played camera move between them.

**Why it works:** Every resting frame is a designed composition, the visitor can't stop between two states, and the long settle feels luxurious. Joining two sharp stills with a camera move makes a section change feel like moving through space while the page spends motion only during the move.

**How to build it:**
- **Read the gesture:** sum wheel deltas (lines converted to pixels) past a threshold of a few dozen pixels, then step by sign. A new gesture starts after a short quiet gap (a couple of hundred milliseconds) or when the delta jumps well above the last, which catches a fresh push during trackpad momentum. Swipes count past a few dozen pixels. Keys: arrows, Page Up and Down, Space, Home and End.
- **Lock or queue:** for a story, ignore input during a transition (one strong swipe must not fire three scenes). For a carousel the visitor is browsing, queue the latest request instead, so deliberate fast input still registers.
- **Curves:** fast start, long settle, about 1–1.8s for the camera or object, about half that for panels.
- **Content arriving in a stepped state** can mimic momentum scroll: a steady glide, then an exponential settle, lower blocks trailing slightly. On the way back, mirror the curve and reverse the lags so lower blocks lead.
- **Interruptions:** before every transition, commit running animations to their current pose and cancel them, so a reversal mid-flight never jumps.
- **Release at the ends:** at the first and last scene, let the wheel and swipe go back to the page.
- **A visible next control** and a visible position (dots, a counter, a named chapter list) are required; gesture-only navigation is invisible to many visitors.
- **Starting values (s07):** for a product story, beats are unequal: under 1 s for a plain change, about 3 s in all for the payoff as a chain of sub-events. A travelling beat takes 1–2 s; the study's 2 s sits past the 1.8 s above, with its reason that under a second a screen-wide move blurs and past two the next gesture is already waiting. Step after about 30 px of summed wheel (one notch always steps) and allow about 1 s between beat starts, since trackpad inertia runs most of a second. Where a story queues instead of ignoring (the study's choice, because a page that swallows input feels frozen), a queued gesture expires after about 1.5 s. Never hold input past 5 s.
- **Starting values (s16):** a played take between two scenes of one fixed view runs 1.8–2.2s, past the camera's 1.8 s above and `MOTION.md` principle 9's 600–1200ms for a scene, because its shortest slice needs about a third of a second to be seen as its own move; scrubbed, it is one screen of scroll. A named control in each scene plays it to the other, and scrolling during it completes it. On a phone the take keeps its length, redrawn for a portrait frame, with a visible control.

**Phone:** Prefer native scroll with a settle (`sections/08-how-it-works.md`, "Settle on release") over a hijacked swipe. If the scene is the whole page and steps are the concept, a short vertical swipe steps, and a visible button does the same.

**Motion level:** Animated.

**When not to use it:** On any page that should scroll normally around the scene. Taking over the wheel and touch blocks normal scrolling and assistive patterns; that is the cost, and it must be worth it. Never for content people need to deep-link to.

### 10. Leave without a hard edge

**Move:** End every pinned scene so that the next section seems to grow out of it, never cut in.

**Why it works:** The release is where scroll stories feel cheap: a pinned film stops and a white section slides over it with a hard line. A designed exit keeps the visitor in the same world.

**How to build it (pick one per scene):**
- **End on a plain frame:** finish the footage or the composition on a near-plain field (fog, sky, a wall, a dark room). Pull the next section up over the stage by a quarter to a third of a screen, its top a gradient from transparent into a page colour matched to that frame.
- **Sheet over scene:** a rounded panel in the page colour slides up over the bottom of the stage with a soft upward shadow. It signals a change of mode, from story to plain information.
- **The background becomes the next ground:** a soft colour shape hanging from the top of the page grows with scroll until it floods the screen, and that colour is the next section's background. Drawn into a tiny canvas and stretched by CSS, the gradient is smooth and nearly free.
- **A horizon rises:** a curved glow rises from the bottom like the edge of a planet, slows near the top, and the next section starts exactly where it turns opaque.
- **The scene becomes a window:** the whole stage scales down into a small framed window floating over the page (less shrink on phones), revealing the world around it, and the next section begins beside it.
- **Match speed at every hand-off.** Wherever one motion hands over to another (an entrance into an idle drift, a scrub into a loop, a settle into a slow pan), end the first at the cruising speed of the second. An intro that eases to a dead stop and then restarts reads as a hiccup.

**Starting values (s03):** choose from the last frame. Near-plain: pull the next section up under a gradient. Busy, followed by plain information: a sheet. A last frame the next section is about: shrink the stage to a window, stopping at 35–45% of the stage on desktop and 50–65% on phones, while it is still a picture and not a thumbnail. A sheet over a pinned, held frame overlaps by a quarter to a third of a screen (as a study value, 15–20% on phones, below the sixth above, because arrival content sits in the bottom third and a deeper sheet would cover it), only while the stage is pinned; without script or under reduced motion it meets the last still with its lip only. Keep the foot of the held frame clear, fit the sheet's label and heading inside the overlap so it names itself while the picture holds, and let nothing on the sheet follow progress.

**Starting values (s16):** a sheet's lip overlaps by its own corner radius, 20–32px from the site's shape tokens, so the notches beside the corners show the picture, not another ground; where it needs grounding, the upward shadow is in the picture's shadow colour, blurred 40–80px and under 0.2 strength. The pull-up stays a quarter to a third of a screen; a study value lets it go as low as a sixth when the pulled-up section opens with a heading or control within that distance of its top, because whatever rises above the join sits on the picture. A cover's hold is its solid depth plus its stopping distance, normally 0.4–0.8 of a screen: under 0.4 one flick passes it unseen, past 0.8 the visitor scrolls through nothing. Hold the next ground for at least one screen past the join before it drifts, so two colour changes are never on screen at once.

**Phone:** Overlaps and gradient heights in svh; the window shrink is gentler.

**Motion level:** Animated; the end-on-a-plain-frame join also serves subtle sites.

**When not to use it:** The plain-frame join needs control of the last frame. If you can't control it, use the sheet.

### 11. Wayfinding inside a long scene

**Move:** Tell the visitor that the scene has an end, where they are in it, and how to get out.

**Why it works:** Endless scroll with no landmarks makes people anxious and impatient. A visible position turns patience into progress, and a skip respects visitors who came for something else.

**How to build it:**
- **Position:** a numbered chapter index (current at full strength, the rest dimmed), a thin rail with a thumb, or a short dash under the caption filling across its window. On phones, keep the rail and hide the index if it competes.
- **Chapters:** a menu listing the chapters by name, jumping straight to each (smooth scroll over about 1–1.5s, instant under reduced motion).
- **A key to step:** an on-screen key hint that steps through named stops. Ignore the key when focus is on a control, and fade the hint once the last chapter passes.
- **Two modes:** a small two-option switch in the nav (watch the story, or browse the content) that both navigates and shows where you are, flipping automatically as the scene passes its midpoint.
- **Skip:** a link to the first section after the scene, early in the tab order.

**Starting values (s03):** a numbered step list in a corner can be both copy and position: all steps dimmed, the current one open to its sentence, thresholds placed at landmarks in the footage rather than even divisions. Four or five rows at most, or the open row pushes the list over the subject.

**Starting values (s07):** a mark scrolls to the middle of its beat, where the state is fully on.

**Starting values (s23):** where the rail is also the control and a tour sets options for itself (a layer shown, a detail opened), a setting made by hand lasts to the end of the chapter it was made in; at the next chapter the tour's own settings apply again, so the visitor gets what they asked for and the next chapter is still shown as designed. The lit item is read from the position, never from the last press.

**Starting values (s16):** on a journey of scenes, the marker has one stop per scene and the nav uses the same names; wayfinding names scenes, not beats. A chapter link lands on that scene's first rest: the stage changes to it within 0.6–1.2s (`MOTION.md` principle 9) by a shortened play of the join that leads into that scene (the join's own length does not apply), and the scroll position is set to match, rather than scrolling through every join on the way. The action stays in the nav the whole way and is repeated at the last arrival, so a visitor who leaves half-way has still been asked. A scroll cue appears 0.3–0.7s after the entrance's last beat, and not at all if the visitor has already moved; the opening never locks the scroll.

**Phone:** Rail and skip stay; key hints go.

**Motion level:** Animated.

**When not to use it:** Short scenes (under about three screens) need only the rail, or nothing.

### 12. Decks and stacks

**Move:** Present a few items (cases, steps, offers) as a pinned stack: each scroll step deals the front card away (dropping off the bottom or tipping back and shrinking) while the rest step forward one place.

**Why it works:** A deck says "one at a time, and this many remain". The visible stack is its own progress indicator, and each step is a small reward.

**How to build it:**
- Cards sit at increasing depth and height offsets. Per step, the front card leaves on an ease-in over most of a screen and fades late in its step; the others advance linearly.
- Pin length around one screen per card after the first. Keep it to about six cards.
- A variation: each full-screen step pins, tips backward in 3D, shrinks, twists slightly and fades while the next slides up over it, so each step "falls away" once done.
- A gentle tilt toward the pointer (a few degrees, desktop only) makes the stack feel handled.
- **As a join between sections** (the block move `cover`, `MOTION.md`, "Block moves"): the upper block holds while the lower one slides over it, and the covered block darkens and slips back in step with the cover's progress. It is a hold and counts toward principle 16's budget: `cover` joins and pinned scenes together, three a page at most, and at most one pinned scene when there are two covers.

**Starting values (the covered card darkens):** progress runs from 0 as the covering block's top enters the bottom of the viewport to 1 as it reaches the top, linear, since the scroll is the easing. In step with it, the covered block darkens to about 0.3–0.5 at full cover and scales back to about 0.92–0.96. Under about 0.3 the darkening doesn't read as depth; past about 0.5 a block that is still half in view reads as switched off before the visitor has left it. Darken with an overlay (a pseudo-element in the darkest ink of the palette) whose opacity follows the progress, not a `filter: brightness()` on the whole block: the overlay is cheap and stays inside the block's corners. On a light page, where dimming toward black looks like a modal opening, fade toward the page ground or desaturate to about 0.3 instead.

**Starting values (s16, `cover` as a join):** the upper block holds by its foot, and a block taller than the screen scrolls normally until its foot reaches the foot of the screen, so none of it is skipped. The hold lasts exactly the lower block's travel, one screen. The covered block darkens to the light end (0.3) when it is copy still being read, so it does not look switched off while it can be read, and to the deep end (0.5) over media, which survives it; scale about the centre of the held edge. On a light page fade toward the page ground, since dimming toward black reads as a dialog opening. An upward shadow on the covering block only while the two tones are close, fading as the darkening takes over, because a shadow on a block that already stands out is a line. Between two blocks of the same tone the cover needs an edge: a 1px edge with a radius, or that upward shadow on its leading edge, fading as the darkening takes over. Without one, a trial's cover read only as the text above it dimming. Every `cover` join and pinned scene counts together toward the three a page.

**Phone:** No pin below tablet width: a plain vertical list of the same cards. It is clearer, not lesser. A `cover` join falls back to its still join: no hold, no darkening.

**Motion level:** Animated. Under reduced motion, a `cover` join is its still join: no hold, no darkening.

**When not to use it:** More than about six items; items to compare side by side. As a join, more `cover` joins than principle 16 leaves room for: every `cover` join and pinned scene together, three a page at most, and at most one pinned scene when there are two covers.

### 13. A pinned title with things passing

**Move:** Pin a short title in the centre while photographs or items rise past it on both sides at different speeds, some sliding over the title. The page can shift to a darker ground for the chapter.

**Why it works:** Different speeds give depth and a sense of many people or much activity; the title stays as the context. The ground change marks a new chapter.

**How to build it:**
- Section roughly three screens tall; title sticky at full height. Each item travels from below to above across the section at its own speed (some well slower than scroll, some faster).
- Switch the ground when the section's centre crosses the viewport centre, over well under a second.
- Label items honestly (names on portraits, captions on behind-the-scenes shots), from the client's facts.

**Starting values (s16):** where the ground tone changes at a join between sections rather than by the timed switch above, give it distance or an object, never a line: a gradient over about a full screen with a held start on the upper tone; a band of the brand's own pattern 15–30% of a screen deep, sparse at its top and solid at its foot; or an object with more than half its height (up to about four fifths) above the join.

**Phone:** Much shorter travel; items alternate left and right so only one is at any height.

**Motion level:** Animated; at subtle, items drift with small parallax only.

**When not to use it:** Without about ten real photographs; primary work that needs careful viewing.

### 14. Degrade in tiers

**Move:** Build the scene so it survives every failure: a full version, a lighter version, and plain plates, each telling the same story.

**Why it works:** A story that only works on a fast GPU fails a large share of visitors silently. Tiers keep the meaning when the machinery fails.

**How to build it:**
- Tier 1: the full scene (WebGL, frame cache, shaders). Tier 2: the same choreography in the DOM with plain images. Tier 3: if nothing is ready after a few seconds, two or three still plates with a simple fade, and all copy visible.
- Force the scene to open at its start (manual scroll restoration), so a reload mid-scene doesn't land on a broken state.
- The frame loop runs only while there is something to draw. Once the intro has finished and every eased value has reached its target, end it, and start it again on the next scroll or resize.
- Test across many sizes, from the smallest phone to a large desktop, at both ends of the story: no overlap, no off-screen controls, no sideways scroll, no text under 11px.

**Phone:** Phones often get tier 2 or 3 by design.

**Motion level:** All levels.

**When not to use it:** Always do it.

## Reduced motion

- **Show settled states, not travel.** Each chapter becomes its best still with its caption, switched instantly at the same scroll positions, or stacked as a plain sequence.
- **Turn pins into lists.** A deck becomes a vertical list; a tall parallax chapter becomes a normal grid; a horizontal pinned track becomes a horizontally scrollable, snapping row so every panel stays reachable.
- **Stepped scenes switch instantly,** with no intro and no hover zoom.
- **Keep the meaning, drop the inertia.** A day-to-night scene still goes from day to night with scroll; only the spring and the drift go.
- **Keep what the visitor drives,** remove what moves by itself: idle loops, autoplay steps, ambient parallax, smooth scrolling.
- **Design the static version too.** When a scene doesn't pin (reduced motion, scripts off, or unpinned on a short screen), its stage takes its content height, not the pinned height, so no screen is left half empty. The critic checks the first screen and the neighbours of any section whose static version changed.
- Re-check the preference live.

## Phone and performance

- Shorter tracks (technique 1). Long pins are where phone visitors give up.
- Never hijack touch scrolling. Stepped scenes on phones use visible buttons or a settle on native scroll.
- Use `svh` for the stage height so the toolbar showing and hiding doesn't resize the scene; `dvh` only for full-screen overlays.
- One loop for every scene; scenes off screen stop updating.
- Heavy blur and large scaled images are the usual phone stutter. Swap animated blur for pre-blurred layers, and cap image sizes at what the phone shows (twice the CSS width at most).
- Desktop rubber-banding at the top or bottom of the page jolts a pinned scene; suppress overscroll on the root only for fine pointers, and leave touch defaults alone.
- Test the scene with 4× CPU slowdown and on a real phone, scrolling fast in both directions, in portrait and landscape.

## How it turns into slop

The stock version: every section pinned, each fading a heading in and out over a stock video, a "scroll to explore" chevron, a dozen screens before anything useful, the real content hidden at the end, a hard white edge where the pin lets go, and a phone that gets the same dozen screens.

Checks that catch it:

- **The sequence test:** is the content really a sequence, with a turn or a payoff? If the beats could be shuffled, it should not be a pin.
- **The count:** how many pins on the page? More than two needs a reason.
- **The budget:** screens of scroll per scene, on desktop and phone. Can the visitor see the end coming (a rail, an index)?
- **The skip test:** can someone who only wants the price or the address get past the scene in one action?
- **The fast-scroll test:** fling through the scene. Do two scenes ever overlap half-finished? Does anything stick half-open when scrolling back?
- **The seam test:** watch the release. Is there a hard edge, a jump or a blank band?
- **The rest test:** is every button and price on a still frame, or does the visitor have to click a moving target?
- **The phone test:** is the phone track shorter, are decks plain lists, and does native scroll work everywhere?
- **The reduced-motion test:** do the settled states tell the same story in the same order, with nothing unreachable?
