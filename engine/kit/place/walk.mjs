// Walking inside: tap a room and go there by its doors, or use the keys. Positions are in the plan's own metres; the
// scene adds where the building stands.
//
//   const walk = makeWalk(plan);
//   walk.go('bath');  walk.key('up', true);  walk.step(dt);  walk.view   // { x, z, turn, tilt }
import { RAD, clamp, follow, near180 } from './maths.mjs';
import { crossed, free, hits, roomAt, route } from './plan.mjs';

export function makeWalk(plan, { pace = 1.9, onArrive = () => {} } = {}) {
  let x, z, turn, at, tilt = 0, look = 0, speed = 0, path = [], held = new Set();
  const stops = plan.stops;
  const put = id => { const s = stops[id]; if (!s) throw new Error(`no stop called "${id}"`); ({ x, z } = s); turn = s.turn ?? turn ?? 0; tilt = s.tilt ?? -4; at = id; path = []; look = 0; };
  // After walking by keys: the nearest stop that can be reached in a straight line, never the one behind a wall.
  const nearest = () => Object.entries(stops).map(([id, s]) => [id, Math.hypot(s.x - x, s.z - z), s]).sort((a, b) => a[1] - b[1]).find(([, , s]) => !crossed(plan, { x, z }, s, .1).length)?.[0] ?? at;
  put(plan.start);
  return {
    get view() { return { x, z, turn, tilt: tilt + look }; },
    // at: the last stop reached. to: where the walk is going, for marking the button at once.
    get at() { return at; }, get to() { return path.at(-1) ?? at; }, get moving() { return path.length > 0 || held.size > 0; },
    enter(id = plan.start) { put(id); held.clear(); speed = 0; },
    go(id) {
      if (!stops[id]) throw new Error(`no stop called "${id}"`);
      held.clear(); look = 0;
      const here = stops[at], off = Math.hypot(here.x - x, here.z - z) > .05;
      // Off a stop: start from the nearest one in reach. Already on the way there, this is the next one passed.
      if (off) at = nearest();
      path = [...(off ? [at] : []), ...route(plan, at, id)];
      if (!path.length) path = [id];
    },
    // k: up, down, left, right
    key(k, on) { on ? held.add(k) : held.delete(k); if (on) path = []; },
    release() { held.clear(); },
    drag(dx, dy) { turn -= dx * .16; look = clamp(look + dy * .1, -35, 35); path = []; },
    // calm: no travel, the visitor is simply there.
    step(dt, { calm = false } = {}) {
      if (calm && path.length) { const id = path.at(-1); put(id); onArrive(id); return; }
      if (path.length) {
        const s = stops[path[0]], dx = s.x - x, dz = s.z - z, far = Math.hypot(dx, dz), end = path.length === 1;
        speed += ((end ? Math.min(pace, .35 + far * 1.6) : pace) - speed) * follow(5, dt);
        const face = end && far < 1.1 ? s.turn ?? turn : Math.atan2(dx, -dz) / RAD, off = near180(face, turn) - turn;
        turn += off * follow(far < .05 ? 5 : 3.2, dt);
        tilt += ((end ? s.tilt ?? -4 : -4) - tilt) * follow(3, dt);
        const go = Math.min(speed * dt, far);
        if (far > 1e-6) { x += dx / far * go; z += dz / far * go; }
        // Corners are turned at the waypoint itself: cutting one would clip the door frame.
        if (far - go < .02 && (!end || Math.abs(off) < .6)) { x = s.x; z = s.z; at = path.shift(); if (!path.length) onArrive(at); }
      } else if (held.size) {
        const ahead = held.has('up') - held.has('down'), side = held.has('right') - held.has('left');
        turn += side * 85 * dt;
        const step = ahead * pace * .9 * dt, X = x + Math.sin(turn * RAD) * step, Z = z - Math.cos(turn * RAD) * step;
        // Against a wall, slide along it. Standing somewhere tight already, allow any step that isn't worse.
        const ok = (a, b) => free(plan, a, b) || hits(plan, x, z).length > 0 && hits(plan, a, b).length < hits(plan, x, z).length;
        if (ok(X, Z)) { x = X; z = Z; } else if (ok(X, z)) x = X; else if (ok(x, Z)) z = Z;
        const room = roomAt(plan, x, z);
        if (room && stops[room]) at = room;
      } else speed = 0;
    },
  };
}
