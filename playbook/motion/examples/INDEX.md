# Drawn objects: examples by camera and material

**Rule.** Open at most two, picked by camera and material, never by trade. Read them for how a thing is drawn. Never take the object, palette, words or layout: an example's object, palette or words in a build is a name-swap fault (`playbook/LESSONS.md` #1, #31). All words, names and numbers in them are samples.

**In a build** the scene destructures the kit instead of using free names (the examples are in the gallery's older form with `SCENES.push` and are not edited). First line of `draw`, every frame:

```js
draw({ left, right }, K) { const { g, t, live, s, land, P, El, soft, glow, steam, box, I } = K; /* … */ }
```

Take only the helpers the scene uses. See `playbook/motion/drawn-object.md`, "Build it with the kit".

Files: `scenes-a.js`, `scenes-b.js` (one entry per id), `chai-glass.html` (one hero in a single file).

| id | camera | material | read it for |
|---|---|---|---|
| `bakery` | front | food | a loaf that rises, browns and splits along its cuts; steam from the top |
| `restaurant` | top-down | food | bowls dropping onto a plate one after another, each with its own landing |
| `jewellery` | front | metal parts, light | a rough stone cut to facets; sparkles on a beat, only at the end |
| `tailor` | flat | cloth | pieces that fly in and turn into place, then stitches draw along the seams |
| `perfume` | front | liquid | a bottle that fills with a wobbling surface and rising bubbles; the cap lands last |
| `real-estate` | isometric | stone, light | a plan traced as a line, walls rising by floor, windows lighting at the end |
| `interiors` | isometric | cloth, light | paint rolling up the walls, then furniture landing in turn |
| `solar` | front | light | a sun crossing the sky while the sky and the house change with it |
| `homestay` | front | light | dusk falling: sky, windows and string lights follow one number |
| `logistics` | front | metal parts | arrival along the ground with a hop; wheel spokes turn from x |
| `accounting` | front-above | paper | loose sheets sliding into a box, the cover swinging shut |
| `dental` | front | stone | scattered teeth settling into one arch, one step number counting up |
| `gym` | front | metal parts | plates added to a bar one by one, the total counting with them |
| `tuition` | flat | paper | handwriting that draws as a pen moves, then a curve plotted from the working |
| `wedding` | front | paper | an envelope opening and the card sliding up out of it |
| `photography` | flat | paper, light | a print developing from blank to full colour, with a slow drift |
| `software` | isometric | metal parts | cubes assembling into one block, then a line traced across it |
| `manufacturing` | front | metal parts | an exploded view closing up, then spokes spinning |
| `smart-buildings` | isometric | light | floors stacking, windows switching on, labels landing on the floors |
| `chai-glass` | front | liquid | a stream that fills a glass; the surface, froth and steam run on the clock |

Pick by what you must draw. A liquid that fills: `perfume`, `chai-glass`. Paper that slides or folds: `accounting`, `wedding`. A building or room in isometric: `real-estate`, `interiors`, `smart-buildings`. Parts that assemble: `manufacturing`, `software`, `gym`.
