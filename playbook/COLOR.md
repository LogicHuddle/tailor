# Picking a colour palette

A palette is a set of **jobs**, not a set of nice colours. Decide the jobs, find each colour in the subject's world, then prove it with numbers (`engine/tools/palette.mjs`). Never lift a palette from another site; make your own (see the pattern at the end).

---

## Step 0: Start from the client's existing brand

**Always check this first.** Most clients already have colours, so a "new" palette is usually the wrong answer.

Run Tailor's own reader on their address. It reads the page and its stylesheets, and lists the colours by how often they are used, the custom properties they sit in, the fonts and the logo's fills:

```bash
node engine/tools/brand.mjs https://client.com/
```

Also check the `theme-color` meta tags (light and dark), the logo SVG fills and the Google Fonts link.

- **If a brand exists:** keep its hues. Your job is *roles and usage*: which colour is ground, which is ink, and what the accent marks. Add only what is missing, such as a semantic state or a darker accent shade for text. Steps 1–3 then shape *how* the brand colours are used, not which colours they are.
- **If the brand palette sits in a cliché zone** (for example warm off-white + orange): that's still their brand, and the brief wins. Make it distinctive through *usage*: what the accent marks, how the grounds switch, and the one bold element.
- **Only with no brand, or when asked to rebrand:** pick fresh colours with steps 1–3.

> Lesson from the LogicHuddle build: I chose navy and yellow from "office objects" without checking their site, which already used orange `#F7931E` on warm off-white and near-black, with Geist. The client rejected it. Brand first.

## Step 1: Gather colours from the subject's world

Before opening a colour picker, write down 8–15 physical things from the client's world and the colour each one really is.

| Client | Things in their world | Colours they hand you |
|---|---|---|
| Back-office AI studio | carbon paper, ballpoint ink, highlighter, rubber stamp, invoice paper, Tally screen | carbon blue, ink navy, highlighter yellow, stamp green/red, cool white |
| Freight / port | container steel, harbour water, safety vest, rust, fog | container orange, steel blue, fog grey, safety yellow |
| Bakery | crust, flour, oven glow, butter paper | toasted brown, flour white, ember red, greaseproof beige |
| Cyber-security | server LEDs, terminal, warning tape, night | LED green/amber, terminal black, warning yellow |

Pick the 2–3 things that are **most specific** to this client and least likely to appear on a competitor's site. These become the ground and the accent. Colours that come from the subject read as intentional. Colours that come from "what looks techy" read as a template.

## Step 2: Assign jobs (roles), then fill them

Every palette needs these roles. Name your CSS variables by role, never by colour (`--mark`, not `--yellow`).

| Role | Job | Rule of thumb |
|---|---|---|
| **ground** | Page background; sets the mood | Usually very light (L > 0.94) or very dark (L < 0.25) in OKLCH. Mid-tones make every pairing fail. |
| **surface** | Cards, panels, inputs on the ground | 0.02–0.05 L away from ground. Barely different is enough. |
| **ink** | Headlines and body text | Never pure black on white for long reading. Tint it toward the brand hue at low chroma (C 0.02–0.07). |
| **ink-2 / pencil** | Secondary text, captions | Must still pass 4.5:1 on ground. This is where palettes fail most often. |
| **rule** | Hairlines, borders, dividers | Decorative (around 1.3–1.6:1). Interactive borders such as inputs need 3:1. |
| **accent / mark** | The one colour that means "this is the brand / act here" | Up to about 10% of any screen. Pick it for *meaning*. |
| **semantic** | done / warning / error | Only if the product has those states. Keep their chroma below the accent's so they don't compete. |

- **Secondary text on a coloured surface** is that surface's own ink at partial strength (a warm ink stays warm), never a neutral grey, and still passes 4.5:1. Muted text never out-contrasts the main ink.
- **Dimmed rows** (a quieter plan, an excluded feature) dim the icon, not the words; text at 40–60% opacity usually fails 4.5:1.
- **Semantic tags:** the colour as text on a 10–15% tint of itself reads on light and dark grounds without a second set. Status is never colour alone: add a word or icon.
- **Shadows** are tinted with the ground's hue (a wide layer at a few percent, a contact layer near 10%), never neutral black. Keep the shadow colour as its own token so it works at any alpha in both themes.
- **Cards** separate from the page by a surface one step lighter rather than a border; on pale grounds a 1px lighter inner hairline keeps the edge crisp.
- **Per-item colours** (products, rooms, flavours): each gets a ground and its own matched ink in the same hue (dark ink L 0.20–0.30 on a light item, near-white on a mid-tone), so contrast holds on every one. Pick ink or white from each colour's lightness.
- **Starting values (s24, `studies/s24-working-surface-hero.md`, for a real working tool only):** for a real working tool's field over a picture, the field's boundary reaches 3:1 against what is behind it, by edge or by fill, measured on the worst frame. Fill it solid, or translucent only as far as measured text contrast allows on the busiest part of the picture: start solid and lighten with proof. Under `prefers-reduced-transparency` the fill is solid.

### Proportion

Roughly 60% ground, 30% ink and surface, under 10% accent. When the accent covers a big area (a full section background), it stops being an accent. Then it is a ground, and you need a new accent.

**Choose a colour strategy on purpose,** within the client's brand:

| Strategy | What it means | Suits |
|---|---|---|
| Restrained | Neutral page; the accent only marks the action and the change | Trust, reading, finance, most services |
| Committed | One brand colour carries large surfaces (a band, the closing section) | A confident brand with one strong colour |
| Full | Several brand colours each own a section | Playful, retail, food, children |
| Drenched | The page *is* the colour; ground and accent are shades of one hue | A single-product page, an event, a bold launch |

### Calm by default

**Restrained and Committed are calm. Full and Drenched are bold.** Every design names one of the four in `colour_strategy`, before the build.

- **Calm is the default.** The ground is quiet: light (L 0.85 or more, C up to 0.05) or dark (L 0.35 or less, C up to 0.08). One strong colour (C over 0.12), in one hue. It may fill about one full section, usually the final ask; coloured grounds cover at most 25% of the page. The other sections change by layout, scale, surface, light to dark, and pictures, not by a new colour each.
- **Quiet is not empty or beige.** Tint the ground and the ink from the subject's world, let its photographs and drawings bring the other colours, and pick an accent worth waiting for. The clichés in step 5 still count.
- **Bold is for a subject whose own thing is colour**: food sold by flavour, children, play, an event, a product in many colours. Say in `colour_reason` what in the subject needs it. After a bold site, the next four are calm.
- **Law, health, money, property, care and places to stay are calm** unless the owner asks for colour in their own words.
- A style is not a reason. Bauhaus, neo-brutalism, pop collage and the rest all work on a neutral ground with one signal colour: the shapes, type and layout carry the style. Where a style file offers a saturated field or a colour per section, a calm design takes its neutral version.
- **A brand keeps its colours** (step 0). Its strong colours are not counted, but the ground still follows the strategy.
- Colour is separate from motion. Calm colour never lowers the motion.
- **Look at it:** Is the page louder than this subject needs? If yes, quieten the grounds and keep one strong colour, not the motion.

`choices.mjs validate` and `log-draft` read the palette, and `check.mjs` measures the page (`colour`).

All four keep the roles above; a drenched page still needs a ground, an ink and an action colour that pass. A useful rhythm for restrained pages: the accent as a few small hits, then once as a full surface for the final ask (checked with text on it).

## Step 3: Design in OKLCH, not HEX or HSL

OKLCH gives three honest sliders: **L** (perceived lightness), **C** (colourfulness) and **H** (hue). HSL lies about lightness: yellow at 50% is far brighter than blue at 50%.

- **One hue family for the neutrals.** Ground, surface, ink, pencil and rule share the brand hue at very low chroma (C ≤ 0.02 for grounds, ≤ 0.07 for ink). This is why good palettes feel "of one piece". Pure greys (C = 0) feel generic and sterile.
- **Contrast comes from L, not H.** If two colours need to be told apart, separate them by at least 0.4 in L. Hue alone fails for colour-blind users.
- **Chroma for emphasis.** The accent is usually the only colour with C > 0.12. A second high-chroma colour halves the accent's power.
- **Tint scales.** For hover and pressed states, move L by ±0.04–0.06 and keep H and C. Don't invent new colours for states.
- **State changes raise contrast:** hover, active and focus move L *away* from the ground, never toward it.
- **Dark-mode sibling.** Don't invert. Rebuild the roles: the ground becomes L ≈ 0.18–0.24 and tinted (not `#000`), ink becomes L ≈ 0.94, and the accent usually needs *less* chroma on dark grounds.

- **Both themes:** test borders, focus rings and states in each theme separately. Dark pages set `color-scheme: dark` (or scrollbars and form controls stay light), and each scheme gets its own `theme-color` matching the top of the page.

## Step 4: Decide light or dark from context, not fashion

- **Dark grounds:** cinematic and night-time; products seen in light such as glow, screens or film; short punchy pages. Cost: long text gets tiring, and photos dominate.
- **Light grounds:** reading, trust, paperwork, healthcare, finance, anything that has to look *calm and accountable*.
- **Mixing works when the switch means something.** For example, a dark scene for "the problem" and a light page for "the answer", or a dark hero for the live demo and paper for the reading.

## Step 5: Check it against the clichés

Hold the palette up against what every generator produces. If it matches, change one axis (L, C or H) on purpose.

- cream `#F4F1EA` with a terracotta or clay accent;
- near-black `#0B0B0B` / `#111` with one acid green, electric lime or vermilion;
- purple-to-blue gradient on dark;
- a glass panel tinted `rgba(255,255,255,.1)` over a video, with no other colour decisions;
- violet and purple as the "smart" colour (OKLCH hue about 270–330°) with no reason in the subject;
- the premium-consumer set: cream ground, espresso text, a brass, ochre or oxblood accent;
- `#0B0B0B` / `#111` standing in for black on any page, with or without the neon;
- gradient-filled headline text;
- rainbow foil or iridescence. Restricted to a narrow band around the brand hue it reads as the brand; full spectrum reads generic.

These aren't banned. They're defaults, and a default is not a decision. The client's own brand colours are exempt (step 0).

## Step 6: Prove it

```bash
node engine/tools/palette.mjs --pairs ink/ground,pencil/ground,mark/ground,mark-text/ground,ink/mark \
  ground=#F5F4F0 ink=#121210 pencil=#5C5B55 mark=#F7931E mark-text=#A85400
```

It exits 1 when any pair misses its target: 4.5 for text roles (ink, text, on-, pencil, -text), 3 for other roles such as accent and ui; decorative roles (rule, border, mark) have none. `--help` lists the options. So this example exits 0: `mark` on ground is decoration, and orange text is `mark-text`, held to 4.5. A brand colour used as a button or another UI part is named `accent` or `ui`, so it is held to 3.

Without `--pairs`, every text and UI role is checked on every ground (`ground`, `surface`, `bg`), and each `on-X` role is checked on `X`, the colour it sits on: `on-accent` on `accent`. An `on-X` with no `X` in the list is checked on the grounds.

This is LogicHuddle's brand palette, from the LogicHuddle reference build. It shows the usual result for a bright brand accent:

| Pair | Ratio | Meaning |
|---|---|---|
| ink on ground | 17.0 | body text |
| pencil on ground | 6.2 | captions pass |
| mark on ground | 2.1 | **decoration only:** the brand orange can't be text on paper |
| mark-text on ground | 4.9 | the darker shade added for orange text (same hue, lower L) |
| ink on mark | 8.2 | dark text *on* an orange fill is excellent |

So the brand orange is kept, but only as fills, strokes and marks; orange *text* uses `--mark-text`. That is "add only what is missing" from step 0.

- Every text pairing must reach **≥ 4.5** (body) or **≥ 3.0** (≥ 24px, or bold ≥ 18.5px).
- UI boundaries (inputs, focus rings, icon buttons) need **≥ 3.0** against what they sit on.
- Check the accent **as a background with text on it**, not just as text on the ground. Yellow fails as text on white but is excellent *under* dark ink.
- Check colours over motion: glows, gradients and video. Measure the text against the *lightest* frame it can sit over, at each crop (the phone crop often puts a brighter part of the footage under the copy).
- **Aim higher for reading:** body text at 7:1 where the brand allows; muted text only for labels and meta.
- Add an APCA readout beside the WCAG ratio as a second opinion for dark themes and thin type. WCAG 2 stays the gate.

## Step 7: Colour in motion

- Animate **opacity and L**, not hue. Hue animation looks like a bug unless it is the concept.
- Glows are the accent at low alpha (`accent / .3–.45`) with a large blur. Never introduce a new colour for a glow. Use one only where the world has a light source (a lamp, a screen, a sunset); a centred glow behind everything is decoration. A directional glow (the light mostly outside the card, clipped, so one rim catches it) reads as lit; a lit button pools light inside its own shape, never a halo outside it.
- **Re-tinting a page** (variants, chapters, day to night): register colour roles as typed custom properties (`@property`, syntax `<color>`) so they interpolate; derive shadows from a shadow role with `color-mix()` so they re-tint too; update the `theme-color` meta; set the first theme with transitions off. For a state change, one 0–1 value can drive every colour through `color-mix()` (`motion/transitions-between-states.md` technique 10).
- **Starting values (s01, `studies/s01-variant-stage-retint.md`):** across a set of variants, expect a minority to flip the ink from dark to light; mix colour transitions in a perceptual space and check the midpoint frames.
- **Banding:** large gradients to dark band. Add grain at about 10–20% (soft-light or multiply) or dither.
- A transition between grounds (e.g. white flooding to a colour) is one of the strongest scroll effects there is. Use it once, and make it mean a change of state.
- **Starting values (s16, `studies/s16-one-continuous-place.md`):** where the subject's own material becomes the next ground, a wait screen, the thing released in the first screen and that ground are one colour token, so the visitor sees one material three times. Give its leading edge a lit rim 1–2% of the screen deep, the ground lightened by 8–15%: it reads as the thickness of the material and keeps one flat colour meeting another from being a line; stronger, and it is a stripe. A second tone change on the page takes a quieter route.
- `prefers-color-scheme` and `prefers-contrast: more`: provide the dark sibling and a higher-contrast ink if the page is long-form. `prefers-reduced-transparency`: make glass and translucent layers solid.

### When the visitor's own colours take over

Some people set their system to a few high-contrast colours of their own (`forced-colors: active`). The browser then replaces text, background and border colours, and removes shadows and gradients. Don't design a second theme for it; mend what breaks:

- **Edges made of shadow or fill disappear.** Give buttons, cards and fields `border: 1px solid transparent`: unseen normally, and it takes a visible colour here.
- **A state shown only by a fill disappears** (the chosen tab, a ticked pill, a progress bar). Add a mark, an underline or a border, since colour is never the only sign.
- **Focus rings made with `box-shadow` disappear.** Use `outline`; a transparent outline on focus is enough where the design shows a shadow ring.
- **Icons** drawn in SVG with `currentColor` follow the text.
- **Leave real colours alone only where the colour is the information,** such as a paint swatch: `forced-color-adjust: none` on the swatch, with its name in text beside it.
- **Look at it once:** DevTools, Rendering, "Emulate CSS media feature forced-colors".

## Step 8: Colour over pictures and footage

The full set of legibility moves (aimed shade, halo, blend-mode logo, swaps) is in `sections/03-hero-media-and-legibility.md`. The rules that hold everywhere:

- **One ground, no seams.** Page, `html`, body and the media's own backdrop share one exact colour, so nothing shows behind fades. Sample a clip's or cut-out's backdrop pixel and use it as the ground, so the media has no rectangle. Set the page's fallback colour to the hero image's dominant colour so loading never flashes. Fade video edges into the page colour over 150–200px.
  - **Starting values (s13, `studies/s13-seat-the-picture.md`):** the read stays one pixel a few pixels in from a corner, from the picture as the visitor's browser decoded it. Then check it against the pixels round it: if they differ from it by more than a step or two, grain or a compression block has caught the read, so move a few pixels further in and read again. Keep the designer's typed reading in the stylesheet as the fallback, which the pixel read only refines, so a blocked read still leaves a near match.
- **Shade, aimed and tinted.** A scrim covers only where the words are, is re-aimed per breakpoint against the lightest frame under the text, and takes the scene's temperature (cool over snow, warm at dusk), never flat black. On light pages, fade footage to the page colour behind the copy instead of darkening it. White text over a bright sky gets a shadow tinted to the sky.
- **UI stays the brightest white:** desaturate background footage slightly (about 0.85–0.9).
- **Avoid chains of translucent layers:** contrast then depends on whatever is behind. Light glass on white needs a faint 1px outline and an inner top highlight to exist at all.
- **Blend modes** each have one job and one failure. `difference` keeps a white logo legible over anything but turns grey over mid-tones and strips brand colour, so never on coloured logos. `multiply` or `darken` lets footage shot on white sit on a coloured ground (fails if the ground is darker than the subject). A still photo on white is cut out to alpha instead (`engine/tools/cutout.mjs`, `motion/from-the-images.md` §1b); multiply only the ones that can't be cut cleanly. `screen` drops black-ground footage onto dark stages only.
- **Recolouring one photo for many variants:** a colour layer masked by the object's shape, the white original multiplied on top with its folds deepened by a gamma curve. Never a contrast filter (it washes out near-whites), and never a hue layer over skin.

---

## Where the accent goes

Pattern: **the accent sits on the single thing the page wants you to understand or do.** Find that thing first, then give it the colour.

- **The accent is the product's action.** If the product transforms something, colour the moment of transformation (the line it crosses, the mark that changes it, the button that starts it) and almost nothing else. The eye goes where the change happens.
- **When the imagery is the brand, the palette steps aside.** For people, taste and fashion, a monochrome page with strong photography beats any accent. Zero accent colours is a valid choice.
- **A moving ground lets the accent stay tiny.** If the background itself changes with scroll (a flood from one colour to another), the page already has its colour event; the accent can shrink to a dot on the button.
- **A gradient must carry meaning.** Use one only when it encodes something real, such as progress along stages, from start to finish. A gradient as decoration is a cliché.
- **Restraint signals seriousness.** For labs, research, finance and anything that must feel trustworthy, a dark or quiet ground with a soft highlight per element reads as care. Loud colour reads as marketing.
