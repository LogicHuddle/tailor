// What tour.mjs drives. It exists only when the page is opened with ?tour, so a visitor's page carries nothing extra.
// Call it from pin's onReady, where `ride` and the scene both exist.
//
//   exposeTour({
//     ride,                                   // from pin()
//     orbit, fly: id => …,                    // the page's own way to fly to a place; null goes back to the ride
//     plans: { garden: planA }, walks: id => walk, enter: id => …,   // the page's own way to step into a plan
//     solids,                                 // every building and big thing the camera must stay out of (solids.mjs)
//     eye: () => camera.position,             // where the camera is now, in the scene's metres
//     busy: () => flight.flying,              // true while the camera is still on its way
//     hour: v => …,                           // optional: set the hour for a still; null gives it back
//     choose: c => choice.set(c),             // optional: make a choice for a still
//     weight: () => view.info,                // { triangles } drawn in the last frame, for the budget
//     stills: [{ name: 'hero-wide', width: 1600, height: 900, stop: 0 }, { name: 'hero-phone', phone: true, width: 390, height: 520, stop: 0 }, { name: 'pool', place: 'pool' }, { name: 'bath', plan: 'garden', room: 'bath', hour: .4 }, { name: 'oak', choice: { wood: 'oak' } }],
//   });
//
// The first still must be framed exactly as the first 3D frame, wide and phone, or the picture jumps when the 3D comes.
// So give each the shape of the canvas at that size. `phone: true` takes it with the phone's camera, `scale` (2) times as sharp.
// An object with no places or plans gives only ride, eye, solids and stills.
import { sweep } from './orbit.mjs';

export function exposeTour({ ride, orbit = null, fly = null, plans = {}, walks = null, enter = null, solids = [], eye, busy = () => false, hour = null, choose = null, weight = null, stills = [] }) {
  if (!/[?&]tour\b/.test(location.search)) return;
  const spot = () => { const { x, y, z } = eye(); return { x, y, z }; };
  window.__tour = {
    version: 2, stills,
    // Read when asked for, not now: a scene may still be adding to its plans and solids.
    get solids() { return typeof solids === 'function' ? solids() : solids; }, get plans() { return plans; },
    get places() { return orbit ? Object.fromEntries(Object.entries(orbit.places).map(([id, p]) => [id, { swing: Math.min(180, p.swing), eyes: sweep(p).map(({ x, y, z }) => ({ x, y, z })) }])) : {}; },
    get ready() { return !!ride.scene; },
    go: p => ride.go(p), fly: id => fly?.(id), enter: id => enter?.(id), walk: (plan, room) => walks(plan).go(room), hour: v => hour?.(v), choose: choose && (c => { choose(c); }), resize: () => ride.scene?.resize?.(),
    state() { const s = spot(); return { at: ride.pos, place: orbit?.id ?? null, room: walks ? Object.fromEntries(Object.keys(plans).map(k => [k, walks(k)?.at ?? null])) : {}, busy: !!busy(), eye: s, triangles: weight?.()?.triangles ?? null }; },
  };
}
