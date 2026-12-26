# Repeats

Faults that past critiques raised in two or more runs. Each is recorded once, with the one place it is now caught. Counts are from 9 full builds and 74 card sets, measured 2026-12-24.

**Rule:** before adding a lesson, search this file and `LESSONS.md`. If the fault is here, fix where it is caught instead of adding it again. A finding that matches an entry is a hole in that entry's "caught by", not a new lesson.

Tailor never edits this file itself. The owner approves each entry. `engine/tools/repeats.mjs` lists the candidates: findings in run folders that match no entry here and recur in two or more runs.

Each entry has one `match:` (a case-insensitive JavaScript regex in backticks, tried on a critique finding line), one `seen:` and one `caught by:`. `repeats.mjs` parses this form. Keep it exact, and record the kind of fault only: no client names, URLs or copy.

### R1. A link, fact or figure not in facts.json
- match: `facts\.json|untraceable|invented|made[- ]up|not in the facts`
- seen: 7 of 9 builds, 63 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: check.mjs `links`; 03-concept card rule; 05b plan item

### R2. A join the plan names but the build doesn't make
- match: `hard join|never held|nothing crosses|join[^|]{0,60}(not built|never|missing|isn.t built)|the plan.s (joins )?row is|build the row as`
- seen: 3 of 9 builds, 4 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in"

### R3. Half an empty phone screen, or one part over another
- match: `half[- ](empty|blank)|empty (half|stage|screen)|dead (space|stage)|overlap|sits (over|on top of)|covers the`
- seen: 5 of 9 builds, 13 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in"

### R4. Dead scroll
- match: `dead[- ](scroll|stretch)|nothing moves|goes still|screen of (nothing|blank|empty)|scrolls? (past|through) (nothing|empty)|\d+\s?px of (nothing|empty|blank)`
- seen: 7 of 9 builds (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in" (its check); check.mjs `flow`

### R5. The signature under 24 fps on a slow phone
- match: `\d+(\.\d+)?\s?fps|frame ?rate|slow[- ]phone|janky|jank|drops? frames`
- seen: 6 of 9 builds (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in" (prove's fallback wired in)

### R6. Reduced-motion version not designed
- match: `reduced[- ]motion|prefers-reduced|motion[- ]off|no-?motion version`
- seen: 6 of 9 builds, 10 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in"

### R7. No main action on the phone's first screen
- match: `not on the first screen|first (screen|viewport)[^|]{0,120}(no |without |isn.t |missing|lacks)[^|]{0,60}(button|action|cta|price)|(button|action|cta)[^|]{0,80}(about|is) \d+px down`
- seen: 3 of 9 builds, 3 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: check.mjs `first screen`; 05-plan main action marked `data-action="primary"`; the card's "First viewport" bullet (`DIRECTIONS.md`)

### R8. The same line twice
- match: `word for word|same (line|sentence|copy|phrase|claim)|(line|sentence|copy|phrase|warning|quote)[^|]{0,40}(repeated|twice|appears twice|again)|repeated sentence`
- seen: 6 of 9 builds, 14 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: 05b plan item; check.mjs `copy` repeated-sentence warning

### R9. Notes or arrows left behind when their part moves on
- match: `(note|label|arrow|caption|annotation|callout)s?[^.]{0,50}(left behind|stays?|remains?|still (show|visible)|lingers?|orphan|stale)`
- seen: 4 of 9 builds (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in"

### R10. Short landscape (844×390) not designed
- match: `844\s?[x×]\s?390|short landscape|landscape (phone|view|height)|390\s?px (tall|high)`
- seen: 5 of 9 builds (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in"

### R11. Tap targets under 44px; contrast on secondary colours
- match: `tap targets?|touch targets?|under 44|below 44|<\s?44|44\s?px|contrast[^.]{0,40}(secondary|muted|caption|small|low|fails?|ratio)`
- seen: 5 of 9 builds, 8 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: builder.md "Before you hand in" (its check); check.mjs contrast checks

### R12. Contact is mail links only, no form
- match: `mailto|(no|without|missing)[^.]{0,30}(contact |enquiry |inquiry )?\bform\b|contact[^.]{0,40}(only|just)[^.]{0,30}(mail|email|link)`
- seen: 4 of 9 builds, 8 of 74 card sets (counted with the match pattern, to 2026-12-24)
- caught by: check.mjs `contact form`; 05-plan contact row; 05b plan item

### R13. The menu scrolls away with the hero, or the phone has no menu
- match: `(nav|menu|top ?bar|header)[^|.]{0,60}(scrolls? (away|off)|not (sticky|fixed)|isn.t (sticky|fixed)|leaves the screen)|no (phone |mobile )?menu button|(phone|mobile) has no menu|no (phone|mobile) menu|menu.s links are hidden|not on screen after scrolling`
- seen: 0 of 9 builds, 0 of 74 card sets (counted with the match pattern, to 2026-12-24: no critique looked for it); 10 of 10 fast drafts (owner, 2026-12-24; check.mjs `nav` warns on all 10)
- caught by: check.mjs `nav`; 05-plan item 8; builder.md "The shell"; fast.md build

## How to find new repeats

Run `node engine/tools/repeats.mjs <your runs folder>` from the repo. It reads the critique files in those run folders (`check/round-*/*.md`, `check/plan-critique.md`, `choices/critique.md`) and prints the recorded repeats that came back, then the candidates: findings that match no entry here, grouped by the first playbook file they cite (else `other`), seen in two or more runs. It edits nothing. When a candidate is a real fault and you approve it, add an entry by hand in the form above, with one `match:`, the count and the one place it is caught. A run's own report lists the holes with `--site <site>`.
