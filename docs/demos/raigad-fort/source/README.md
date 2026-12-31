# The 3D hill

`page.js` joins the scene to the page. `main.js` holds the light and camera; `ride.js` the line of the ride and its stops; `land.js` and `hill.js` the ground; `model.js` and `kit.js` the buildings, trees, ropeway and lost buildings; `life.js` the flags, cloud and smoke; `materials.js` the surfaces; `view.js` the sky, haze and lens. `mode.js` says whether the hill is cut out or stands in its valley.

- Build: `npm install`, then `node build.mjs`. It writes `../assets/scene.js`.
- Data: `near.bin`, `far.bin` and `map.json` were made by `terrain.mjs` from Terrain Tiles (AWS Open Data) and OpenStreetMap (ODbL). Outlines of the ministers' houses and four places were added to `map.json` from the same OpenStreetMap download.
