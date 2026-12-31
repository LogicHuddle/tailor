// The land: measured heights, plus ledges and roughness the 30 m source is too coarse to hold.
// Units: 1 = 100 m. x is east, z is south, y is height above the sea.
import nearB from './near.bin';
import farB from './far.bin';
import map from './map.json';

export { map };
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const TAB = new Float32Array(65536); { const r = rng(7); for (let i = 0; i < 65536; i++) TAB[i] = r(); }
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = (j & 255) << 8, b = (j + 1 & 255) << 8, c = i & 255, d = i + 1 & 255; return mix(mix(TAB[a | c], TAB[a | d], u), mix(TAB[b | c], TAB[b | d], u), v); };
export const fbm = (x, y, o = 4) => { let s = 0, a = .5, n = 0; for (let k = 0; k < o; k++) { s += a * noise(x, y); n += a; a *= .5; x = x * 2.03 + 17; y = y * 2.03 + 31; } return s / n; };

const open = (u8, w, h) => { const d = new Int16Array(u8.slice().buffer), o = new Float32Array(w * h); for (let j = 0; j < h; j++) { let s = 0; for (let i = 0; i < w; i++) { s += d[j * w + i]; o[j * w + i] = s / 1000; } } return o; };
const near = { g: open(nearB, 321, 273), w: 321, h: 273, x0: -18, y0: -17, s: .125 }, far = { g: open(farB, 201, 201), w: 201, h: 201, x0: -120, y0: -120, s: 1.2 };
const cub = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
const read = (G, e, n) => { const x = clamp((e - G.x0) / G.s, 0, G.w - 1.001), y = clamp((n - G.y0) / G.s, 0, G.h - 1.001), i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j;
  const g = (a, b) => G.g[clamp(j + b, 0, G.h - 1) * G.w + clamp(i + a, 0, G.w - 1)], r = b => cub(g(-1, b), g(0, b), g(1, b), g(2, b), u); return cub(r(-1), r(0), r(1), r(2), v); };
export const BOX = { x0: -17.6, x1: 21.6, z0: -16.6, z1: 16.6 };
// The radar heights hold a false 35 m spike on the lip of Takmak Tok; photographs show a level nose, so it is held down.
const raw = (x, z) => { const h = read(near, x, -z), d = Math.hypot((x + .62) / 1.05, (z + 4.75) / .75); return d < 1 ? mix(Math.min(h, 8.08 + (h - 8.08) * .12), h, ss(.7, 1, d)) : h; };
export { raw };
export const rawFar = (x, z) => read(far, x, -z);

// Lines from the map, in scene units.
export const line = pts => pts.map(([e, n]) => [e / 100, -n / 100]);
export const inside = (poly, x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if (b > z !== e > z && x < (d - a) * (z - b) / (e - b) + a) c = !c; } return c; };
export const toLine = (l, x, z) => { let m = 1e9; for (let i = 1; i < l.length; i++) { const [a, b] = l[i - 1], [c, d] = l[i], u = c - a, v = d - b, t = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v || 1)); m = Math.min(m, Math.hypot(x - a - u * t, z - b - v * t)); } return m; };
const centre = p => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, r: Math.hypot(x1 - x0, z1 - z0) / 2 }; };

export const trail = (() => { const [a, b, c, d, e] = map.trail; return line([...a, ...b.slice(1), ...[...c].reverse().slice(1), ...[...d].reverse().slice(1), ...[...e].reverse().slice(1)]); })();
export const paths = map.path.map(line), roads = map.road.map(line), wall = line(map.wall);
export const ponds = Object.values(map.ponds).map(line).map(poly => ({ poly, ...centre(poly) })).map(p => ({ ...p, y: raw(p.x, p.z) - .02 }));
// Ground the masons levelled: the court, the street, the temple platform.
export const pads = Object.fromEntries([...Object.entries(map.ruins), ['market', map.market], ['temple', map.temple]].map(([k, v]) => { const poly = line(v), c = centre(poly); return [k, { poly, ...c, y: raw(c.x, c.z) }]; }));
{ const y = Math.max(pads.queens.y, pads.rajmahal.y, pads.darbar.y); pads.queens.y = pads.rajmahal.y = pads.darbar.y = y; }
const flats = Object.entries(pads).filter(([k]) => k !== 'market').map(([, p]) => p);

export const shaped = (x, z) => {
  const e = .14, h0 = raw(x, z), gx = (raw(x + e, z) - raw(x - e, z)) / (2 * e), gz = (raw(x, z + e) - raw(x, z - e)) / (2 * e), s = Math.hypot(gx, gz), steep = ss(.62, 1.15, s);
  // Gullies: shift the sample along the contour by noise, more where it is steep.
  const w = .05 + .3 * steep, dx = (fbm(x * 1.7 + 9, z * 1.7, 3) - .5) * w, dz = (fbm(x * 1.7, z * 1.7 + 40, 3) - .5) * w;
  let h = raw(x + dx, z + dz);
  if (steep > .01) { // Lava lies in beds here, so cliffs climb in steps.
    const L = .34, o = (fbm(x * .5, z * .5 + 9, 2) - .5) * .5, t = (h + o) / L, f = t - Math.floor(t), k = (Math.floor(t) + ss(.3, .72, f) * .86 + f * .14) * L - o;
    h = mix(h, k, steep * .85); h += (fbm(x * 9, z * 9, 2) - .5) * .1 * steep;
  }
  h += (fbm(x * 3.1 + 5, z * 3.1, 3) - .5) * .07 + (noise(x * 16, z * 16) - .5) * .014;
  for (const p of flats) { const d = Math.hypot(x - p.x, z - p.z); if (d < p.r + .5) h = mix(p.y, h, ss(p.r * .86, p.r + .42, d)); }
  for (const p of ponds) { const d = Math.hypot(x - p.x, z - p.z); if (d < p.r + .4) h = d < p.r * 1.3 && inside(p.poly, x, z) ? p.y - .12 : mix(p.y + .03, h, ss(p.r, p.r + .4, d)); }
  return h;
};

