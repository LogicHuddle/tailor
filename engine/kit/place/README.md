# The place kit

Machinery for a 3D tour of a place, or for an object the visitor can change. It has no scene, colours, layout or words: those belong to the site. Read `playbook/motion/place-tour.md` or `playbook/motion/changeable-object.md` first.

Copy this folder into the site's `source/place/` and install three.js and esbuild in `source/`, never in Tailor.

| File | What it does | Needs |
|---|---|---|
| `maths.mjs` | Small sums, and the one way of pointing that every file uses | nothing |
| `path.mjs` | The camera ride on scroll, and flights between views | nothing |
| `solids.mjs` | What the camera must never be inside | nothing |
| `orbit.mjs` | Fly to a place and look round it, within limits that stay clear of the solids | nothing |
| `plan.mjs` | One floor plan for the 3D walls, the walk and the drawing, and the check of every path | nothing |
| `walk.mjs` | Room to room through the doors, or by keys | nothing |
| `choice.mjs` | What the visitor chose, for the scene, the price and the form | nothing |
| `load.js` | The loader: fetches the scene's file with real progress, over the still | a page |
| `stamp.mjs` | Writes the scene's size into the page at build time, for the loader | Node, at build |
| `pin.mjs` | The pinned section: scroll, play, drag, a card for each stop, and the way back to stills | a page |
| `hook.mjs` | What `engine/tools/tour.mjs` drives, when the page is opened with `?tour` | a page |
| `sky.mjs` | The sky, the sun and the hour, and steady shadows | three.js |
| `rest.mjs` | When to draw: only when something changed, and at most about 60 times a second | nothing |
| `view.mjs` | The last pass over the picture, drawing only when needed, and lower quality when frames run long | three.js |
| `makers.mjs` | Surfaces, models, cushions, cloth, many copies as one draw | three.js |
| `shell.mjs` | Walls, floors and ceilings from the plan | three.js |
| `far.mjs` | Far trees as pictures of themselves, and small things left out at a distance | three.js |

## The order to work in

1. Write the plans and the solids as data. Run `checkPlan` on each plan until it lists nothing.
2. Build the ground and the largest shapes. Look at the ride at every stop, wide and phone, before any detail.
3. Surfaces, light and the hour. Then the small things.
4. Places, rooms, the choice, the price and the form.
5. The loader, drawn in the site's own way (below).
6. `exposeTour`, then `node engine/tools/tour.mjs <site> --stills`.

## A frame

```js
frame(dt, calm) {
  if (!calm && !view.asleep) time.value += dt;              // leaves, water, cloth
  cur += (pos - cur) * follow(4.5, dt, calm);               // pos is set by the scroll
  walk.step(dt, { calm });
  const ahead = orbit.step(dt, { calm, idle: view.asleep ? 0 : idle }) ?? (inside ? eyeInRoom(walk.view) : ride.at(cur));
  const v = flight.step(ahead, dt, calm);                   // start a flight from the last v whenever one of these takes over
  camera.position.set(v.x, v.y, v.z);
  camera.rotation.set(v.tilt * RAD, -v.turn * RAD, 0);      // camera.rotation.order = 'YXZ'
  camera.fov = v.lens;                                      // then aspect, updateProjectionMatrix, updateMatrixWorld
  const light = sky.at(hour), moved = sky.follow(camera, middle, reach);
  const trees = wood.at(camera.position);                    // far.mjs, when there are trees
  if (light || moved || trees || somethingMoved) view.shadows();
  view.set({ exposure: sky.exposure });
  if (!calm) view.pace(dt * 1000);
  view.moves(!calm && swaying);                             // water, leaves or rain in this view
  if (!view.due(camera)) return;                            // nothing changed: no mirror, no shadow, no picture
  view.draw(scene, camera);
}
```

## At rest

A still scene drawn 60 times a second heats a laptop and empties a phone. `makeView(canvas, { phone, rest: true })` draws only when something changed. The sums above still run each frame, so easing always reaches its end.

- **It sees for itself:** the camera, `view.set`, `view.shadows`, a resize, a lower quality, pictures and fonts arriving, a press or a changed field (for a second), the tab or the section coming back.
- **Tell it the rest** with `view.ask()`, or `view.ask(.8)` for a change that takes .8 s: a door, a part that lands, a material, a lamp, a change of hour that moves no shadow. Forgetting it leaves an old picture on the screen, so look at each of these after turning rest on.
- **What moves by itself** is declared with `view.moves(true)` and draws about 30 times a second. After 45 s without a touch `view.asleep` is true and it stops (`tires: 0` never stops it). Say `false` where no water or leaf is in the picture.
- `pin` gives a scene every second or third frame on a screen faster than 75 a second, and the time since its last one.
- Pass `view` to `exposeTour`: `tour.mjs` counts the draws in each settled view and warns when they don't stop.

Without `rest: true` every frame is drawn, as before. A scene with its own renderer uses `makeRest` from `rest.mjs`.

## Loading

Every page with a 3D scene shows that it is coming. `load.js` is a plain script of its own, because the scene's file is the thing being waited for.

1. Mark the section with `data-scene="assets/scene.js"` and put a `[data-load]` box in the stage: a line of plain words and a `role="progressbar"` named by it (the markup is at the top of `load.js`). Write it `hidden`; the script shows it.
2. Copy `load.js` to `assets/`, load it with one script tag after the section, and leave out the script tag for the scene.
3. In `create(canvas, { phone, progress })`, call `await progress(.3, 'Setting out the rooms')` after each large part, from 0 to 1, and `await renderer.compileAsync(scene, camera)` before the first frame. Each call gives the page a turn, so the words and links answer.
4. At the end of the build script: `stamp('../index.html')`. It writes the file's real size, which is what makes the number true on a host that compresses files.
5. Draw it: the bar reads `--done` (0 to 1), and has the class `unknown` while there is no honest number, as on a page opened from a file. Then show that it is working and give no percentage.
6. Show controls that need the 3D with `.ready`, not `.live`.
7. `load.js` comes after the section, so a browser may draw the short layout first and then jump to the tall one. To avoid that, put the one line from the top of `load.js` in a script tag as the first thing inside the section, and write `class="on"` on the first stop. It sets `live` only when the 3D will run, and takes it back if `load.js` never comes.
8. List two first stills, one wide and one with `phone: true`, each in the shape of the canvas at that size. The first still must be framed exactly as the first 3D frame, wide and phone, or the picture jumps.
9. If `pin` has a `hold`, write it on the section as `data-hold=".5"` and leave it out of the call: both files read it there.

**Saving data.** When the browser says the visitor saves data, the scene's file isn't fetched and the stills stay. To offer it, put `<button type="button" data-load-offer hidden>Load the 3D view</button>` in the section, outside the `[data-load]` box, with the size of the file if you like. It shows only to those visitors. With `data-scene-always` the file comes anyway, so the 3D is shown as usual.

The classes `live`, `loading` and `ready` are on the section only. A page that styles from `<html>` copies them across.

With reduced motion or no WebGL 2 nothing is fetched and nothing shows. If the page's menu, price or form live in the scene's file, add `data-scene-always`, or better, give them a small script of their own. When anything fails, the box goes away, the height is given back and the stills stay. A scene that the page loads with its own script tag works too: leave out `data-scene`, put `load.js` before that tag, and there is no number for the download.

## Lighter

- `quality.light = true` (`makers.mjs`) before anything is made, on a phone. Boxes with a fine edge cost 44 triangles; a wide rounded edge costs 300.
- `melt(room, { small: .12 })` joins small things apart from the rest, with no shadow of their own; `hideSmall` then leaves them out when they are too small to see.
- `makeWood` draws the nearest few trees for real and the others as pictures that take the same light.
- Stay under 1.5 million triangles in one picture, 600,000 on a phone. Pass `view` to `exposeTour`, and `tour.mjs` counts them.
- Leaves and cloth in a `MeshLambertMaterial` get no light from the sky's surroundings: use `MeshStandardMaterial`, or brighten them.

Pictures for surfaces and skies, and scanned models: Poly Haven (CC0). Credit them on the page and in the site's `facts.json`.
