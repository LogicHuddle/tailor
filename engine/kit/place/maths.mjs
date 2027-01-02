// Small sums the other modules share. No library, no page.
//
// One way of pointing, everywhere in this kit: `turn` is a compass heading in degrees, 0 looking towards -z and
// 90 towards +x. `tilt` is degrees up from level. Distances are metres.
export const TAU = Math.PI * 2;
export const RAD = Math.PI / 180;

export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export const mix = (a, b, t) => a + (b - a) * t;

// 0 before a, 1 after b, still at both ends.
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// Softer at both ends than ss: for a move that must start and stop unnoticed.
export const ease = t => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };

// How much of the gap to close this frame, the same at any frame rate. Calm closes all of it at once.
export const follow = (rate, dt, calm = false) => calm ? 1 : 1 - Math.exp(-rate * dt);

// The same heading as `turn`, written within half a turn of `from`, so a blend goes the short way round.
export const near180 = (turn, from) => from + (((turn - from) % 360) + 540) % 360 - 180;

// The heading and tilt that look from one point at another.
export function aim([x, y, z], [X, Y, Z]) {
  return { turn: Math.atan2(X - x, -(Z - z)) / RAD, tilt: Math.atan2(Y - y, Math.hypot(X - x, Z - z)) / RAD };
}

// A seeded random number, so the same scene is built every time.
export function rng(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Do a shape's corners carry normals of their own, as leaves lit like one round crown do, or the ones its faces have? Plain
// lists of numbers; no index: three corners a face.
export function ownNormals(position, normal, index = null) {
  const count = index ? index.length : position.length / 3, at = i => (index ? index[i] : i) * 3; let sum = 0, n = 0;
  for (let i = 0; i + 2 < count; i += 3) {
    const [a, b, c] = [at(i), at(i + 1), at(i + 2)], e = [0, 1, 2].map(k => position[b + k] - position[a + k]), f = [0, 1, 2].map(k => position[c + k] - position[a + k]);
    const g = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], size = Math.hypot(...g); if (!(size > 0)) continue;
    for (const p of [a, b, c]) { const l = Math.hypot(normal[p], normal[p + 1], normal[p + 2]); if (l > 0) { sum += Math.abs(g[0] * normal[p] + g[1] * normal[p + 1] + g[2] * normal[p + 2]) / size / l; n++; } }
  }
  return n > 0 && sum / n < .8;
}
