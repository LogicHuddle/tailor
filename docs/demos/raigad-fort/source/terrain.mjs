// Turns open map data into the numbers the scene reads. Run once: node terrain.mjs <folder with dem/, far/, osm.json>
// Heights: Terrain Tiles (AWS Open Data; SRTM and others). Features: OpenStreetMap (ODbL).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const R = process.argv[2], here = new URL('.', import.meta.url).pathname;
const lat0 = 18.2355, lon0 = 73.4435, KX = 111320 * Math.cos(lat0 * Math.PI / 180), KY = 110600;
const cache = new Map();
const tile = (dir, x, y) => { const k = `${dir}/${x}-${y}`; if (!cache.has(k)) cache.set(k, execFileSync('ffmpeg', ['-loglevel', 'error', '-i', `${R}/${k}.png`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1e7 })); return cache.get(k); };
const px = (dir, X, Y) => { const t = tile(dir, X >> 8, Y >> 8), i = ((Y & 255) * 256 + (X & 255)) * 3; return t[i] * 256 + t[i + 1] + t[i + 2] / 256 - 32768; };
const cub = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
const at = (dir, z, e, n) => {
  const lat = (lat0 + n / KY) * Math.PI / 180, lon = lon0 + e / KX, N = 256 * 2 ** z;
  const X = (lon + 180) / 360 * N - .5, Y = (1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2 * N - .5, i = Math.floor(X), j = Math.floor(Y);
  return cub(...[-1, 0, 1, 2].map(b => cub(...[-1, 0, 1, 2].map(a => px(dir, i + a, j + b)), X - i)), Y - j);
};
const grid = (dir, z, x0, y0, step, w, h) => { const o = new Int16Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) o[j * w + i] = Math.round(at(dir, z, x0 + i * step, y0 + j * step) * 10); return o; };
const near = grid('dem', 14, -1800, -1700, 12.5, 321, 273), far = grid('far', 12, -12000, -12000, 120, 201, 201);
// Delta along each row, so the bundle compresses.
const pack = (g, w) => { const o = Int16Array.from(g); for (let i = g.length - 1; i >= 0; i--) if (i % w) o[i] = g[i] - g[i - 1]; return Buffer.from(o.buffer); };
writeFileSync(here + 'near.bin', pack(near, 321)); writeFileSync(here + 'far.bin', pack(far, 201));
const els = JSON.parse(readFileSync(R + '/osm.json')).elements, way = id => { const w = els.find(e => e.id === id); return w.geometry.map(g => [Math.round((g.lon - lon0) * KX * 10) / 10, Math.round((g.lat - lat0) * KY * 10) / 10]); };
const map = {
  wall: way(604528475), ropeway: way(601923674),
  trail: [way(1122477085), way(626407313), way(601923670), way(1122473932), way(601923668)], path: [way(601923673), way(1122477083), way(601923671), way(1122473933), way(601923669), way(1122477084)],
  road: [way(626407311), way(1151107121), way(266763534)],
  ponds: { gangasagar: way(1389889872), hatti: way(1389894807), kushawarth: way(1389894809), kolimb: way(1389894812), p1: way(1492685057), p2: way(1492685095) },
  ruins: { darbar: way(1492684864), queens: way(1492684865), rajmahal: way(1492684866), hattikhana: way(1492684868), a1: way(1492684869), a2: way(1492684870), a3: way(1389894808), a4: way(1389894811), kavi: way(1389894810) },
  market: way(265623002), temple: way(265623004),
};
writeFileSync(here + 'map.json', JSON.stringify(map));
const H = (e, n) => at('dem', 14, e, n).toFixed(0);
for (const [k, p] of Object.entries({ gate: [-530, 68], mena: [-338, -274], throne: [-237, -174], temple: [421, 156], takmak: [-144, 577], hirkaniwadi: [-835, -654], ropeB: map.ropeway[0], ropeT: map.ropeway[1], trail0: map.trail[0][0], statue: [-145, -102] })) console.log(k, p.map(Math.round), H(...p) + 'm');
let mx = -1e9, mn = 1e9; for (const v of near) { mx = Math.max(mx, v); mn = Math.min(mn, v); } console.log('near', mn / 10, mx / 10);
console.log('trail pieces', map.trail.map(t => [t[0], t.at(-1)].map(p => p.map(Math.round)).join(' > ')).join(' | ')); console.log('market', JSON.stringify(map.market), 'temple', JSON.stringify(map.temple));
console.log('wall ends', map.wall[0], map.wall.at(-1));
// hillshade with the wall, for a look
const W = 321, Hh = 273, S = 4, img = Buffer.alloc(W * S * Hh * S * 3);
const g = (i, j) => near[Math.max(0, Math.min(Hh - 1, j)) * W + Math.max(0, Math.min(W - 1, i))] / 10;
for (let y = 0; y < Hh * S; y++) for (let x = 0; x < W * S; x++) { const i = Math.floor(x / S), j = Hh - 1 - Math.floor(y / S), dx = (g(i + 1, j) - g(i - 1, j)) / 25, dy = (g(i, j + 1) - g(i, j - 1)) / 25, l = Math.max(0, (dx * .6 - dy * .5 + .75) / Math.hypot(dx, dy, 1)) , o = (y * W * S + x) * 3; img[o] = img[o + 1] = img[o + 2] = Math.min(255, l * 230); }
const dot = (p, c, r = 1) => { const x = Math.round((p[0] + 1800) / 12.5 * S), y = Math.round((Hh - 1 - (p[1] + 1700) / 12.5) * S); for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const o = ((y + a) * W * S + x + b) * 3; if (o >= 0 && o < img.length) c.forEach((v, k) => img[o + k] = v); } };
const line = (l, c) => l.slice(1).forEach((q, i) => { const p = l[i], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3); for (let t = 0; t <= n; t++) dot([p[0] + (q[0] - p[0]) * t / n, p[1] + (q[1] - p[1]) * t / n], c); });
line(map.wall, [255, 60, 40]); map.trail.forEach(l => line(l, [255, 200, 0])); map.path.forEach(l => line(l, [90, 220, 90])); line(map.ropeway, [60, 160, 255]); Object.values(map.ponds).forEach(l => line(l, [0, 90, 255])); Object.values(map.ruins).concat([map.market, map.temple]).forEach(l => line(l, [220, 0, 220]));
writeFileSync(R + '/shade.raw', img);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W * S}x${Hh * S}`, '-i', R + '/shade.raw', R + '/shade.png']);
