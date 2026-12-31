# How the Raigad Fort demo was built

A 3D website about Raigad, the hill fort where Chhatrapati Shivaji Maharaj was crowned in 1674. It is here for learning: open the page, then read the code. **It is not a template.** Tailor designs each site for its own subject, so take the methods and leave this hill, route and look behind.

To see it, open `index.html` in a browser. The ride starts by itself after a few seconds, and you can scroll or use the buttons at any time.

## Build it again

You need Node 22. Only this demo's source uses packages; Tailor's own tools use none.

```sh
cd docs/demos/raigad-fort/source
npm ci
node build.mjs
```

This writes `assets/scene.js`. The page's words and layout are in `index.html`.

## Where things are

| File in `source/` | What it does |
|---|---|
| `terrain.mjs` | Turned open height and map data into `near.bin`, `far.bin` and `map.json`. It has already been run. The ministers' houses and four places were added to `map.json` afterwards, so running it again loses them. |
| `land.js`, `hill.js` | The ground, the cliffs, and level ground for the buildings |
| `model.js`, `kit.js` | The buildings, trees, ropeway and lost buildings |
| `statue.js`, `statue.webp` | The throne statue: a photograph on a shallow relief |
| `ride.js` | The line of the ride and its twelve stops |
| `main.js` | The sun through one day, the camera, and what gives way when frames are slow |
| `materials.js`, `view.js` | Stone, bronze, leaves; the sky, haze and lens blur |
| `life.js` | Flags, cloud and smoke |
| `page.js` | Joins the scene to scrolling, the text cards and the buttons |
| `mode.js` | `WHOLE = true` sets the hill in its valley. `false` cuts it out like a slice of land. |

## How it got here

1. **A cut-out hill that turned as you scrolled.** It looked like a toy, and little moved.
2. **One long ride.** A ropeway cabin climbs the cliff, then the camera flies over the fort. It fills the screen and plays by itself.
3. **More places, and lost ones.** Twelve stops. The third tower, the palace, the ministers' houses and the market roofs rise as you arrive, each marked as lost and imagined.
4. **People and birds taken out.** They looked mechanical.
5. **Landmarks made again from photographs.** The throne, gateway and temple were too small, and some faced the wrong way.
6. **The statue.** The throne was empty, because an early rule said never to draw Shivaji Maharaj. The rule now says to show the real statue. The page uses a credited photograph of it, so the face is not modelled.

## What we learned

- Use the subject's real data first. The hill's shape comes from height data and the walls from a map.
- Something should travel through the model and carry the visitor.
- Build landmarks from photographs, large enough to matter, and say they are enlarged. Here it is about three times.
- Never model a real person's face.
- Ask early what people will look for first, and check that nothing covers it at any point of the ride.
- Little blur, quiet colours, and many small trees.

The general version is in `playbook/motion/realistic-3d-model.md` and `playbook/LESSONS.md` #40 to #43.

## What we learned after this version

The site kept improving after this copy was made. **The code here is the earlier version and doesn't have these changes.**

- **The court was the wrong shape.** Scaling it up evenly made it too tall. It was rebuilt longer and wider from measured proportions.
- **Photographs beat code for stone, grass, rock and sky.** Free ones from Poly Haven took the place of the drawn ones, and the page says they were not taken at Raigad.
- **Corner shade, sunbeams and a lake that mirrors the towers** add depth when they are kept light.
- **The shadows flickered.** Shadows popped in at the edge of the area they were drawn in, still shadows lay under swaying trees, and the rock sparkled. No screenshot showed it; comparing frames in a row did.

## What still falls short

- The statue is right from the front and would look flat from the side.
- Trees close to the camera show flat leaf cards, and the stone pattern repeats.
- The lost buildings are imagined; we found no drawing of them. Someone who knows Raigad should check them.
- It has been tested at phone size on a computer, not on a real phone.
- With 3D off, two stretches of the page scroll with nothing moving.

## Sources and licences

Tailor's licence covers the code. These keep their own:

| What | From | Licence |
|---|---|---|
| Heights (`near.bin`, `far.bin`) | [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) | See the credits its page asks for |
| Walls, paths, lakes, outlines (`map.json`) | [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) | ODbL |
| `statue.webp`, background removed | [Rajalakshendra](https://commons.wikimedia.org/wiki/File:Chatrapati_Shivaji.jpg) | CC BY-SA 4.0 |
| `maha-darwaja.webp` | [Nitin Darekar](https://commons.wikimedia.org/wiki/File:MahaDarwaja_Raigad_Fort.JPG) | CC BY-SA 3.0 |
| `market.webp` | [Rajalakshendra](https://commons.wikimedia.org/wiki/File:Bazarpeth.jpg) | CC BY-SA 4.0 |
| `temple.webp` | [Rajalakshendra](https://commons.wikimedia.org/wiki/File:Outer_view_of_shiv_temple.jpg) | CC BY-SA 4.0 |
| `towers-lake.webp` | [Shivani](https://commons.wikimedia.org/wiki/File:Gangasagar_Lake.jpg) | CC BY-SA 4.0 |
| three.js, in `scene.js` | [three.js](https://threejs.org/) | MIT |
| Eczar and Mukta, the fonts | [Fontsource](https://fontsource.org/) | SIL Open Font License |

The facts on the page and their sources are in `facts.json`.
