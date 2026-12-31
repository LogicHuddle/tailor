// The ground of the model: the measured hill with ledges on its cliffs, cut out like a slice of land, and a shelf for the path.
import { WHOLE } from './mode.js';
import { BOX, clamp, mix, pads, shaped, ss, trail } from './land.js';

export const CUT = { x: -.9, z: 0, rx: 13.4, rz: 10.2, base: 1.1 };
export const rim = a => 1 + Math.sin(a * 3 + .6) * .035 + Math.sin(a * 5 + 2) * .025 + Math.sin(a * 11) * .008;

// Level terraces for the court and the temple, wide enough for buildings drawn larger than life.
export const COURT = { x: -1.69, z: 1.8, hx: .99, hz: .62, y: pads.darbar.y }, YARD = { x: 4.36, z: -1.5, hx: 1, hz: .6, y: pads.temple.y };
const out = (r, x, z) => Math.hypot(Math.max(0, Math.abs(x - r.x) - r.hx), Math.max(0, Math.abs(z - r.z) - r.hz));
const step = (x, z) => { let h = shaped(x, z); for (const [r, m, w] of [[COURT, .12, .4], [YARD, .16, .5]]) { const q = out(r, x, z); if (q < m + w) h = mix(r.y, h, ss(m, m + w, q)); } return h; };

// The path, walked at an even pace, with its height smoothed so people climb it without jumps.
const N = 360, len = [0]; for (let i = 1; i < trail.length; i++) len.push(len[i - 1] + Math.hypot(trail[i][0] - trail[i - 1][0], trail[i][1] - trail[i - 1][1]));
export const LONG = len.at(-1);
let way = Array.from({ length: N + 1 }, (_, n) => { const d = n / N * LONG * .99999; let i = 1; while (len[i] < d) i++; const k = (d - len[i - 1]) / (len[i] - len[i - 1] || 1); return [mix(trail[i - 1][0], trail[i][0], k), mix(trail[i - 1][1], trail[i][1], k)]; });
const soft = (l, r) => l.map((_, i) => { let n = 0; const o = l[i].map(() => 0); for (let k = -r; k <= r; k++) { const q = l[clamp(i + k, 0, l.length - 1)]; n++; q.forEach((v, j) => { o[j] += v; }); } return o.map(v => v / n); });
way = soft(way, 3); way = soft(soft(way.map(([x, z]) => [x, z, step(x, z)]), 5), 4);
export const on = t => { const u = clamp(t) * N, i = Math.min(N - 1, Math.floor(u)), k = u - i, a = way[i], b = way[i + 1]; return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; };
export const heading = t => { const a = on(t - .006), b = on(t + .006); return Math.atan2(b[0] - a[0], b[1] - a[1]); };
export const nearWay = (x, z) => { let m = 1e9, w = 0; way.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < m) { m = d; w = i / N; } }); return [m, w]; };
export const wayPoints = way;

const cells = new Map(); way.forEach((p, i) => { for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = Math.floor(p[0]) + a + ',' + (Math.floor(p[1]) + b); (cells.get(k) || cells.set(k, new Set()).get(k)).add(i); } });
const shelf = (x, z, h) => { const c = cells.get(Math.floor(x) + ',' + Math.floor(z)); if (!c) return h; let m = 9, y = 0; for (const i of c) { const d = Math.hypot(way[i][0] - x, way[i][1] - z); if (d < m) { m = d; y = way[i][2]; } } return m > .34 ? h : mix(y, h, ss(.07, .32, m)); };
export const ground = (x, z) => shelf(x, z, step(x, z));

// A grid of heights, for quick reading.
const S = WHOLE ? .085 : .075, X0 = WHOLE ? BOX.x0 : -15.5, Z0 = WHOLE ? BOX.z0 : -11.5, W = WHOLE ? 463 : 395, H = WHOLE ? 392 : 308, G = new Float32Array(W * H);
export function* survey() { for (let j = 0; j < H; j++) { for (let i = 0; i < W; i++) G[j * W + i] = ground(X0 + i * S, Z0 + j * S); if (j % 12 === 0) yield; } }
export const at = (x, z) => { const u = clamp((x - X0) / S, 0, W - 1.01), v = clamp((z - Z0) / S, 0, H - 1.01), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * W + i; return mix(mix(G[k], G[k + 1], a), mix(G[k + W], G[k + W + 1], a), b); };
export const slope = (x, z) => Math.hypot(at(x + .15, z) - at(x - .15, z), at(x, z + .15) - at(x, z - .15)) / .3;
export const within = (x, z, m = 1) => { if (WHOLE) return x > BOX.x0 + .3 && x < BOX.x1 - .3 && z > BOX.z0 + .3 && z < BOX.z1 - .3; const a = (x - CUT.x) / CUT.rx, b = (z - CUT.z) / CUT.rz; return Math.hypot(a, b) < m * rim(Math.atan2(b, a)); };
