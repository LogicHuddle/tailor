// The camera path: one unbroken ride through the place, read at any point, forwards or back.
//
//   const ride = makePath([
//     { at: 0, eye: [0, 30, 90], look: [0, 4, 0], lens: 38, hour: .2 },
//     { at: 1, eye: [2, 1.7, 40], turn: 0, tilt: 3, lens: 58, hour: .3 },
//   ]);
//   ride.at(.5)   // { x, y, z, turn, tilt, lens, hour }
//
// `at` is the place on the scroll: whole numbers are the stops that have words, and keys between them shape the way
// there. A key gives `look`, a point to look at, or `turn` and `tilt`. Any other number (the hour, how far a roof has
// lifted) travels along too, and must be on every key.
import { aim, clamp, near180 } from './maths.mjs';

export function makePath(list) {
  if (!Array.isArray(list) || list.length < 2) throw new Error('a path needs two keys or more');
  const keys = list.map(({ at, eye, look, ...rest }) => ({ at, x: eye[0], y: eye[1], z: eye[2], ...(look ? aim(eye, look) : {}), ...rest }));
  const names = Object.keys(keys[0]).filter(k => k !== 'at');
  keys.forEach((k, i) => {
    for (const n of new Set([...names, ...Object.keys(k)])) if (!Number.isFinite(k[n])) throw new Error(`path key at ${k.at}: ${n} is missing or not a number`);
    if (!i) return;
    if (!(k.at > keys[i - 1].at)) throw new Error(`path key at ${k.at}: keys go in order`);
    k.turn = near180(k.turn, keys[i - 1].turn);
  });
  const last = keys.length - 1;
  const slope = (i, n) => (keys[i + 1][n] - keys[i][n]) / (keys[i + 1].at - keys[i].at);
  // The speed through a key. It is 0 where the value turns back, so the camera never swings past a key.
  const speed = (i, n) => {
    if (i === 0 || i === last) return 0;
    const a = slope(i - 1, n), b = slope(i, n);
    return a * b <= 0 ? 0 : 2 * a * b / (a + b);
  };
  const speeds = keys.map((_, i) => Object.fromEntries(names.map(n => [n, speed(i, n)])));
  return {
    first: keys[0].at, last: keys[last].at, keys,
    at(p) {
      p = clamp(p, keys[0].at, keys[last].at);
      let i = 0;
      while (i < last - 1 && keys[i + 1].at <= p) i++;
      const A = keys[i], B = keys[i + 1], h = B.at - A.at, t = (p - A.at) / h, t2 = t * t, t3 = t2 * t;
      return Object.fromEntries(names.map(n => [n,
        A[n] * (2 * t3 - 3 * t2 + 1) + speeds[i][n] * h * (t3 - 2 * t2 + t) +
        B[n] * (3 * t2 - 2 * t3) + speeds[i + 1][n] * h * (t3 - t2)]));
    },
  };
}

// Going from one view to another when the visitor asks for it: a blend that rises on the way, so a flight between two
// places goes over the buildings between them. `over` is the height to clear; leave it out indoors.
export function makeFlight() {
  let from = null, t = 1, seconds = 1, over = -Infinity;
  return {
    get flying() { return t < 1; },
    start(view, { seconds: s = 2.4, over: o = -Infinity } = {}) { if (!view) return; from = { ...view }; t = 0; seconds = s; over = o; },
    stop() { t = 1; },
    // The view to draw: `to` is where the camera would be with no flight on.
    step(to, dt, calm = false) {
      if (t >= 1) return to;
      t = calm ? 1 : Math.min(1, t + dt / seconds);
      if (t >= 1) return to;
      const e = t * t * (3 - 2 * t), out = { ...to };
      for (const n of ['x', 'y', 'z', 'tilt', 'lens']) out[n] = from[n] + (to[n] - from[n]) * e;
      const turn = near180(from.turn, to.turn);
      out.turn = turn + (to.turn - turn) * e;
      out.y += Math.max(0, over - Math.max(from.y, to.y)) * Math.sin(Math.PI * e);
      return out;
    },
  };
}
