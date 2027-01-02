// Fly to a place and look round it: the bird's-eye view, the pool, the hall.
//
//   const places = {
//     above: { at: [0, 0, 0], distance: 190, turn: 20, rise: 42, lens: 34 },
//     pool:  { at: [30, 1, -12], distance: 24, turn: -40, rise: 20, lens: 46, swing: 60 },
//   };
//   const orbit = makeOrbit(places, { solids });
//
// `at` is the point looked at. `turn` is the way the camera faces when it arrives and `rise` how high it looks down
// from. `swing` is how far a drag may turn it to each side; left out, it turns all the way round. `near`, `far`, `low`
// and `high` limit the distance and the rise. With `solids`, each swing is cut back until no view it allows is inside
// one of them, and a place that starts inside something is an error. `{ closer: true }` tries nearer views first, down to
// 40% of the distance, for places made from data rather than set by hand.
// A phone is tall and narrow, so the same distance cuts a wide thing off. Give the place `phone: { distance: 34, rise: 30 }`
// (any of its numbers) and pass `{ phone }`.
import { RAD, clamp, follow } from './maths.mjs';
import { insideOf } from './solids.mjs';

const limits = p => ({ swing: Infinity, near: p.distance * .6, far: p.distance * 1.5, low: Math.min(8, p.rise), high: Math.max(70, p.rise), lens: 46, ...p });

export function eyeAt(place, { turn, rise, distance }) {
  const a = turn * RAD, e = rise * RAD, [x, y, z] = place.at;
  return { x: x - Math.sin(a) * Math.cos(e) * distance, y: y + Math.sin(e) * distance, z: z + Math.cos(a) * Math.cos(e) * distance, turn, tilt: -rise, lens: place.lens };
}

// Every view a place allows at one turn, near to far and low to high, as eye positions.
const shell = (p, turn) => [p.near, p.distance, p.far].flatMap(distance => [p.low, p.rise, p.high].map(rise => eyeAt(p, { turn, rise, distance })));

// Every eye position a place allows, in steps of a few degrees: what tour.mjs checks.
export function sweep(place, step = 6) {
  const p = limits(place), most = Math.min(180, p.swing), out = [];
  for (let d = -most; d < most; d += step) out.push(...shell(p, p.turn + d));
  return [...out, ...shell(p, p.turn + most)];
}

// The widest swing, up to the one asked for, that keeps every allowed view out of the solids.
export function safeSwing(place, solids, room = .6) {
  const p = limits(place), clear = d => shell(p, p.turn + d).every(eye => !insideOf(solids, eye, room));
  if (!clear(0)) return -1;
  const most = Math.min(180, p.swing);
  for (let d = 2; d <= most; d += 2) if (!clear(d) || !clear(-d)) return d - 2;
  return p.swing;
}

export function makeOrbit(list, { solids = [], room = .6, phone = false, closer = false } = {}) {
  const places = Object.fromEntries(Object.entries(list).map(([id, { phone: small, ...set }]) => {
    const asked = { ...set, ...(phone ? small : {}) };
    let place = asked, swing = safeSwing(place, solids, room);
    for (let k = .95; closer && swing < 0 && k > .39; k -= .05) { const { near, far } = limits(asked); place = { ...asked, distance: asked.distance * k, near: near * k, far: far * k }; swing = safeSwing(place, solids, room); }
    if (swing < 0) throw new Error(`place "${id}": the camera starts inside or too near ${insideOf(solids, eyeAt(limits(place), limits(place)), room) ?? 'something, at its nearest, furthest, lowest or highest view'}`);
    return [id, { ...limits(place), swing }];
  }));
  let id = null, now = null, goal = null, way = 1;
  return {
    places, get id() { return id; }, get view() { return id && { id, ...now }; },
    go(next) { const p = places[next]; if (!p) throw new Error(`no place called "${next}"`); id = next; goal = { turn: p.turn, rise: p.rise, distance: p.distance }; now = { ...goal }; way = 1; },
    leave() { id = null; },
    // Pixels dragged: the place turns under the hand, so the camera goes the other way.
    drag(dx, dy) { if (!id) return; const p = places[id]; goal.turn = clamp(goal.turn + dx * .28, p.turn - p.swing, p.turn + p.swing); goal.rise = clamp(goal.rise + dy * .18, p.low, p.high); },
    zoom(k) { if (id) goal.distance = clamp(goal.distance * k, places[id].near, places[id].far); },
    // idle: degrees a second it drifts on its own. Give the visitor a way to stop it, and pass 0 when they have.
    step(dt, { calm = false, idle = 0 } = {}) {
      if (!id) return null;
      const p = places[id], k = follow(5, dt, calm);
      if (idle && !calm) {
        goal.turn = clamp(goal.turn + idle * way * dt, p.turn - p.swing, p.turn + p.swing);
        if (Math.abs(goal.turn - p.turn) >= p.swing * .8) way = -Math.sign(goal.turn - p.turn);
      }
      for (const n of ['turn', 'rise', 'distance']) now[n] += (goal[n] - now[n]) * k;
      return eyeAt(p, now);
    },
  };
}
