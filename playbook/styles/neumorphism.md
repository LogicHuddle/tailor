# Neumorphism

Everything is made of one material. Buttons, cards, fields and even the wordmark look pressed out of the page or sunk into it, lit by a single soft light, so depth replaces lines, boxes and colour as the way to tell things apart. The idea is calm control: a device with no labels you need, where the thing you can press stands up and the thing you have pressed goes down. It works when the page has few objects and each one matters. It fails the moment it is asked to carry a lot, because soft relief is a quiet signal and quiet signals run out.

Treat it as a surface treatment for a small number of important objects, not as a skin for the whole page. The strongest versions are mostly flat, with relief saved for the controls, the one living centrepiece and the closing mark.

## Suits, and why

- **Consumer control products** (a smart thermostat, a speaker, a home-lighting app, a bike computer). The relief echoes moulded plastic and soft-touch buttons, so the page feels like the device.
- **Calm personal tools** (a sleep tracker, a breathing app, a budgeting app for people who dread money). Low contrast and no hard lines lower the temperature of the page; the promise is "this will not shout at you".
- **Small agencies and studios with a soft, product-like identity**, where the footer, the contact card and a few controls carry the style and the rest is plain.
- **Hardware and accessory makers** whose products are matte, rounded and single-colour (earbuds cases, ceramic kitchen tools, a desk lamp). The page can be cut from the same material as the product.

## Avoid when

- **Contrast carries meaning.** Pharmacies, government services, anything read by older visitors or in sunlight. Raised and sunken surfaces on the same ground are under 1.5:1 against each other; the style cannot be the only signal.
- **Dense content:** dashboards with many numbers, pricing tables, documentation. Relief on every cell turns into noise.
- **Dark themes.** Dark relief needs a light highlight that reads as glow and a shadow that disappears into the ground; it almost always turns muddy.
- **The brand colour is saturated and must dominate.** The style wants a quiet, near-neutral ground; a bright red ground with red relief looks like a rubber toy, not a brand.
- **The subject has no physical or tactile side** to it, such as a law firm or a news site. The softness then reads as decoration.

## Ranges

| Element | Range |
|---|---|
| **Colour** | Ground OKLCH L 0.90–0.96, chroma 0.005–0.03, hue taken from the brand so the grey is never neutral. Shadow tone: same hue, L about 0.12–0.18 lower, chroma slightly raised. Highlight: same hue at L 0.98–1.0. The brand colour appears only on state (the pressed control, the active toggle, the one action) and in small fills. Text ink at L 0.20–0.35 in the ground's hue, never pure black. |
| **Type** | Soft geometric or humanist sans at regular and medium weights: Manrope, Nunito Sans, Figtree, Outfit, DM Sans. Avoid hairline weights; the page is already low in contrast. Display can take a vertical gradient fill from the ink to a lighter tone of it, once, on the largest heading. |
| **Layout** | Few, large objects with generous space. Radii 16–48px. Nested surfaces keep concentric corners: the outer radius equals the inner radius plus the gap between them. Groups are separated by depth (a raised card inside a sunken frame), not by rules. |
| **Imagery** | Product renders or photographs on the same ground colour, so the object sits in the material; one moving image at most, set into a round or rounded well. No busy photography behind relief. |
| **Depth** | Raised: two shadows of equal offset and blur in opposite directions, dark below-right and light above-left (offset 6–12px, blur 14–30px on desktop). Sunken: the same pair as inset shadows. Surfaces may carry a vertical gradient of 2–4% lightness to suggest curvature. Light always comes from the same corner on the whole page. |
| **Motion level** | None or subtle fits best; animated works if the motion is the material reacting (pressing, settling, a slow living centrepiece). *What moves:* controls going down and up, a well that fills, a centrepiece that breathes, a closing mark that eases into place. Nothing spins or flies. |

## Keeping the client's brand in this style

- **The brand hue tints the ground, the shadow and the highlight.** Take the brand colour's hue, drop its chroma to 0.01–0.03 and raise L to the ground range. A blue brand gets a cool pale ground and blue-grey shadows; an orange brand gets a warm one. This is what makes the page theirs before any logo appears.
- **The brand colour itself is the "on" state.** A pressed toggle fills with it, the active tab sinks and its label turns to it, the one action is a raised button in solid brand colour with white or ink text that passes contrast. Keep it off the passive surfaces.
- **A dark brand colour becomes the ink.** Navy, forest green, plum: use it for text and icons at L 0.25–0.35. It reads as the brand and keeps text contrast high.
- **Brand fonts survive if they have a regular weight that holds at low contrast.** If the brand face is a thin display face, use it only for the largest heading and set everything else in its sturdier companion or a neutral sans.
- **The logo is never embossed alone.** A tone-on-tone moulded logo is a lovely texture, but the readable logo must also appear in ink somewhere on the screen.

## Signature moves

### Raised for "can press", sunken for "is pressed"

- **Move:** one rule for every control on the page. Anything you can act on stands up from the ground; its active, selected or pressed state sinks into it. Fields are always sunken (a well to put something in).
- **Why it works:** the visitor learns the rule once and reads every control after that without labels. Pressing a raised button and seeing it go down is a press you can feel.
- **How to build it:** the raised pair of shadows on the resting state; on `:active` (and the selected state), swap to the inset pair. Animating `box-shadow` repaints every frame, so draw both states as two pseudo-elements and crossfade their opacity over 100–160ms on `cubic-bezier(.23,1,.32,1)`, plus a `scale(.98)`. Every state also changes something that passes 3:1: the label colour, an icon fill, or a 1.5px ring in the ink. Focus gets a visible ring outside the relief, 2px in the brand colour at 3px offset.
- **Phone:** the press is the main feedback on touch, so make it fast (100ms) and fire it on pointer-down. Shadow offsets shrink to 3–6px and blur to 8–16px so neighbouring controls don't merge.
- **Motion level:** all levels; at "none" the state still swaps instantly.
- **When not to use it:** if the brand wants flat, coloured buttons, keep relief for surfaces and let the buttons be solid colour.

### The bevelled pill

- **Move:** the primary button is a pill with a lit top edge and a shaded bottom edge, so it looks moulded rather than printed.
- **Why it works:** an inner highlight along the top and an inner shade along the bottom are the two cues the eye uses for a convex surface. The button reads as the most physical object on the screen, which is where the eye should land.
- **How to build it:** a vertical gradient of 4–8% lightness across the fill; an inset 1px highlight at the top (white at 50–70%); an inset shade at the bottom (the shadow tone at 20–30%); a soft drop shadow; and a faint outline ring drawn inside the edge (an outline with negative offset of about 3px) so the bevel has a rim. Hover (fine pointer only) lifts the highlight slightly; press drops the outer shadow and darkens the gradient. Label in the ink or white, checked against the darkest part of the gradient.
- **Phone:** identical; the pressed state is the feedback.
- **Motion level:** all levels.
- **When not to use it:** on every button. Give the bevel to the one action; secondary actions are flat text or a plain outline.

### A card inside a frame instead of a divider

- **Move:** separate primary content from secondary content by nesting, not by lines. The important part (links, the form, the main figures) sits on a raised inner card; the secondary part (legal text, small print, meta) sits in the sunken or flat frame around it.
- **Why it works:** depth says "this is the main thing" without a rule, a heading or a colour change, and the frame gives the small print a home that is clearly lesser.
- **How to build it:** outer radius = inner radius + gap (a large outer radius in the 32–56px range with a gap of 6–12px). The inner card is one step lighter than the frame. Column headers inside it are small and muted, the links larger and darker: headers label, links act.
- **Phone:** keep the nesting but drop the gap to 4–6px and the outer radius to 28–32px; the inner card becomes a single column.
- **Motion level:** none needed; a subtle version lets the inner card settle from 8px lower as the section scrolls in, once.
- **When not to use it:** dense editorial or dark sites, where nested cards read as app chrome.

### The well with the action inside

- **Move:** an input is a sunken well, and its submit button sits raised inside the same well, at its right end.
- **Why it works:** the well says "put something here"; the raised button inside it says "then press this", and both read as one object, so the form looks finished with one field and one button.
- **How to build it:** a pill well with the inset pair; the button inset by 4–6px on all sides, with the raised pair and the brand fill. Hover lifts it 1px. Field text at 16px minimum. The label stays visible above the well (never a placeholder standing in for it). Error state: the well's inner shade tints toward the error colour and a message appears below it.
- **Phone:** if the well can't hold field and button at 360px wide, stack them: the well full width, the raised button under it, full width.
- **Motion level:** all levels.
- **When not to use it:** long forms. One or two fields only.

### One living centrepiece set into the surface

- **Move:** on an otherwise still, soft page, one round or rounded window holds slow moving imagery (a render, a loop of the product, an abstract form that means something), set into the ground like a dial on a device.
- **Why it works:** a single moving thing in a calm field draws the eye to the centre, and setting it into a sunken well makes it part of the material instead of a video pasted on top.
- **How to build it:** a circle sized with a fluid clamp so it never dominates the copy; the video overscaled (one and a half times or more) and centred inside the clipped circle so its edges and any letterbox never show; the well's inset pair around the rim. A still image shows first and the video fades in once it has frames. If the centrepiece sits between two lists (before and after, problem and answer), the lists flank it and it reads as the turning point.
- **Phone:** the centrepiece moves to the top of the stack, before the lists, so the story order (hook, problem, answer) survives.
- **Motion level:** subtle or animated. On an animated website, its playback can follow the section's scroll progress instead of looping.
- **When not to use it:** when there is nothing meaningful to put in it. A glowing decorative orb is filler. Under reduced motion, show the still and stop the loop.

### The closing mark moulded from the ground

- **Move:** the brand name, very large, at the foot of the page, white on near-white, given an inner highlight and an inner shadow so it looks pressed up from the surface rather than printed on it.
- **Why it works:** relief is presence without volume. The name is there as texture and memory, and it doesn't compete with the links above it.
- **How to build it:** an SVG filter that merges a soft drop shadow, an inner light edge (the text's alpha offset up-left and blurred) and an inner dark edge (offset down-right). Size it in viewport units with a pixel cap, or fit it to the container's width by measuring the glyph box after fonts load so it sits flush edge to edge. It eases in from almost full size and transparent over a slow second or two on a strong ease-out when it first enters view. Hidden from screen readers; the readable logo lives elsewhere.
- **Phone:** fit it to the screen width and keep it; it is cheap. Shadow offsets shrink proportionally.
- **Motion level:** subtle or animated; at "none" it is simply there.
- **When not to use it:** as the only brand signal. It is nearly invisible to low-vision visitors.

### Pairs of soft tiles, one side muted

- **Move:** two columns of small raised tiles that pair up row by row: the left one states a problem in muted ink with a cross, the right one its answer in full ink with a tick. Same tile on both sides; only text strength and icon differ.
- **Why it works:** each row is a direct answer to a pain the visitor recognises, and the muted column lets the eye land on the outcome. The tiles' sameness proves the comparison is fair.
- **How to build it:** a three-column grid on desktop (two equal side columns, each about a quarter of the width, and a flexible centre) with the centrepiece in the middle; tiles at a medium radius with a tight and a wide shadow in the ground's hue at low opacity. The muted ink must still pass 4.5:1; dim it by weight and hue, not by dropping lightness too far. Icons hidden from assistive technology; the text says it.
- **Phone:** single column: centrepiece, then pains, then answers, so the pairing becomes a sequence.
- **Motion level:** none or subtle. On an animated website the answers can light up row by row as the section scrolls, each one a step after its pain.
- **When not to use it:** when the pains aren't ones real customers have said, or when naming them would talk down to the buyer. Skip it for happy occasions (a florist, a party venue), where opening with problems spoils the mood.

## How it turns into slop

The stock version: a grey page where every card, icon tile, button and avatar is extruded with the same shadow, text is grey on grey, nothing has a colour, and you cannot tell what is clickable. Often dark, often with a glowing ring around a progress dial that means nothing.

Checks that catch it:
- **Count the raised objects.** More than about six on one screen and the relief has stopped meaning "press me". Flatten the passive ones.
- **Squint test for actions.** With the page blurred, can you still find the one action? If not, it needs the brand colour.
- **Every state passes 3:1 on something besides the shadow.** Label colour, icon fill or ring. Relief alone fails.
- **Body text passes 4.5:1.** The style tempts mid-grey text; set ink at L 0.20–0.35.
- **Shadows are tinted, never neutral grey.** Neutral grey on a tinted ground looks dirty.
- **One light direction for the whole page.** Mixed directions read as wrong instantly.
- **No glass, no glow, no gradient mesh on top.** Neumorphism plus glassmorphism plus aurora is the generated cocktail.
- **No relief on dark grounds** unless a designer has tested it at real size on a real screen.
- **No decorative dials, rings or meters** standing in for content. A gauge has to show a real value.

## Phone

- **Smaller shadows.** Offsets 3–6px, blur 8–16px. Desktop shadows on a 390px screen fuse neighbouring tiles into one blob.
- **Pressed state is the primary feedback** (no hover). It fires on pointer-down, 100ms, and the release springs back without overshoot.
- **Tap targets 44×44px minimum** for the action and fields; relief makes small targets look bigger than their hit area, so check the real box.
- **Don't animate `box-shadow` on scroll.** Many soft shadows repainting every frame stutter on mid-range phones. Crossfade pre-drawn shadow layers, or keep relief still while scrolling.
- **Check at 360, 390 and 430 wide and in landscape.** In landscape the centrepiece shrinks to fit beside the copy rather than above it.
- **Outdoor light** washes out low-contrast relief. Look at the page on a real phone near a window before shipping.
- **`prefers-contrast: more`** swaps relief for a 1.5px ink border on every control and raises text contrast. **`prefers-reduced-transparency`** has nothing to remove here, which is one of the style's advantages over glass.
