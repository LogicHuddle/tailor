/* tailor-kit draw v1 */
// The drawing kit for a drawn object (playbook/motion/drawn-object.md). TailorDraw(ctx) returns K: the gallery's tuned
// helpers bound to one canvas context. A scene draws in its own units: 0,0 is where the object stands, up is minus.
// K.frame(t, live) sets the t that s(), land() and steam() read; K.stage(opts, draw) lays the scene out and runs draw.
// No fonts, no palette, no words: colours come from the design's tokens through the scene.
window.TailorDraw = function (ctx) {
  const g = ctx;
  let t = 0, live = 0;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2;
  const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const s = (a, b) => ss(a, b, t);
  const land = (a, b) => { const x = clamp((t - a) / (b - a)); return 1 - Math.pow(1 - x, 3); };          // quick start, gentle stop
  const rnd = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const n1 = x => { const i = Math.floor(x), f = x - i; return mix(rnd(i), rnd(i + 1), f * f * (3 - 2 * f)) * 2 - 1; };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mixc = (a, b, k) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
  const sh = (c, f) => f > 1 ? mixc(c, '#ffffff', f - 1) : mixc('#000000', c, f);
  const al = (c, a) => `rgba(${rgb(c)},${a})`;
  const L = (x0, y0, x1, y1, ...c) => { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((v, i) => Array.isArray(v) ? q.addColorStop(...v) : q.addColorStop(i / (c.length - 1), v)); return q; };
  const Rad = (x, y, r, ...c) => { const q = g.createRadialGradient(x, y, 0, x, y, r); c.forEach((v, i) => Array.isArray(v) ? q.addColorStop(...v) : q.addColorStop(i / (c.length - 1), v)); return q; };
  const paint = (f, st, lw = 1) => { if (f) { g.fillStyle = f; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = lw; g.stroke(); } };
  const P = (p, f, st, lw) => { g.beginPath(); p.forEach(q => g.lineTo(q[0], q[1])); g.closePath(); paint(f, st, lw); };
  const Ln = (p, st, lw = 2) => { g.beginPath(); p.forEach(q => g.lineTo(q[0], q[1])); g.strokeStyle = st; g.lineWidth = lw; g.stroke(); };
  const El = (x, y, rx, ry, f, st, lw, rot = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); paint(f, st, lw); };
  const RR = (x, y, w, h, r, f, st, lw) => { g.beginPath(); g.roundRect(x, y, w, h, r); paint(f, st, lw); };
  const D = (d, f, st, lw) => { const p = new Path2D(d); if (f) { g.fillStyle = f; g.fill(p); } if (st) { g.strokeStyle = st; g.lineWidth = lw || 1; g.stroke(p); } };
  const Tx = (str, x, y, font, f, align = 'center') => { g.font = font; g.textAlign = align; g.fillStyle = f; g.fillText(str, x, y); };
  const at = (x, y, rot, k, fn) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); fn(); g.restore(); };
  const fade = (a, fn) => { if (a <= .003) return; g.save(); g.globalAlpha *= clamp(a); fn(); g.restore(); };
  const soft = (x, y, rx, ry, a, c = '#000000') => { g.save(); g.translate(x, y); g.scale(1, ry / rx); El(0, 0, rx, rx, Rad(0, 0, rx, [0, al(c, a)], [.5, al(c, a * .65)], [1, al(c, 0)])); g.restore(); };
  const glow = (x, y, r, c, a) => { if (a > 0) El(x, y, r, r, Rad(x, y, r, [0, al(c, a)], [.4, al(c, a * .35)], [1, al(c, 0)])); };
  const steam = (x, y, a, hi = 220, c = '#ffffff') => { for (let j = 0; j < 9; j++) { const u = (live * .16 + j / 9) % 1; glow(x + (j % 3 - 1) * 42 + 46 * u * n1(live * .3 + j * 7), y - u * hi, 26 + 48 * u, c, a * .3 * Math.sin(u * Math.PI)); } };
  // isometric solids: x runs right-down, y runs left-down, z is up
  const I = (x, y, z = 0) => [(x - y) * .866, (x + y) * .5 - z];
  const box = (x, y, z, w, d, h, c, a) => { const [T, Lf, Rt] = Array.isArray(c) ? c : [sh(c, 1.25), c, sh(c, .72)];
    P([I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], Lf, Lf, .6);
    P([I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], Rt, Rt, .6);
    P([I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], T, T, .6); };
  const faceL = (x, y, z, w, h, f, st, lw) => P([I(x, y, z), I(x + w, y, z), I(x + w, y, z + h), I(x, y, z + h)], f, st, lw);   // faces left-down
  const faceR = (x, y, z, d, h, f, st, lw) => P([I(x, y, z), I(x, y + d, z), I(x, y + d, z + h), I(x, y, z + h)], f, st, lw);   // faces right-down
  const floor = (x, y, w, d, f, st, lw, z = 0) => P([I(x, y, z), I(x + w, y, z), I(x + w, y + d, z), I(x, y + d, z)], f, st, lw);

  // The start of every frame, as the gallery's drawScene began: t clamped, a clean transform, alpha and round joins.
  const frame = (time, clock = 0) => { t = clamp(time); live = clock; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.lineJoin = g.lineCap = 'round'; };

  // The gallery's drawScene layout, same numbers. sky and ground are colour lists (or functions that return one);
  // bg(w, h, cx, base, S, gy) paints behind in pixels; draw({ left, right }, K) runs in object units.
  // When sky and ground are lists (not functions of t), the wall, light and floor don't change with t: they are drawn
  // once per size and layout to two layers and copied in each frame, with bg still painted between them every frame.
  let held = null;
  const layer = (w, h, fn) => { const c = g.canvas.ownerDocument.createElement('canvas'); c.width = w; c.height = Math.max(1, h); fn(c.getContext('2d')); return c; };
  const stage = ({ w, h, phone, side = .72, flat, sky, ground, dark, bg }, draw) => {
    const cx = phone ? w / 2 : w * side, base = h * (flat ? (phone ? .95 : .9) : (phone ? .88 : .85)), S = Math.min(h * (phone ? .00136 : .00126), w * (phone ? .94 : .46) / 660), gy = base - 62 * S;
    const wall = (c, sk) => { c.fillStyle = L(0, 0, 0, ground ? gy : h, ...sk); c.fillRect(0, 0, w, h);
      if (!dark) { c.fillStyle = Rad(cx, base - 300 * S, 620 * S, [0, 'rgba(255,255,255,.26)'], [1, 'rgba(255,255,255,0)']); c.fillRect(0, 0, w, h); } };
    if (typeof sky !== 'function' && typeof ground !== 'function' && g.canvas?.ownerDocument) {
      const key = [w, h, phone, side, flat, dark, JSON.stringify(sky), JSON.stringify(ground ?? null)].join('|'), top = Math.floor(gy);
      if (!held || held.key !== key) held = { key, top, back: layer(w, h, c => wall(c, sky)),
        floor: ground && layer(w, h - top, c => { c.translate(0, -top); c.fillStyle = L(0, gy, 0, h, ...ground); c.fillRect(0, gy, w, h); }) };
      g.drawImage(held.back, 0, 0);
      if (bg) bg(w, h, cx, base, S, gy);
      if (held.floor) g.drawImage(held.floor, 0, held.top);
    } else {
      wall(g, typeof sky === 'function' ? sky() : sky);
      if (bg) bg(w, h, cx, base, S, gy);
      if (ground) { const gr = typeof ground === 'function' ? ground() : ground; g.fillStyle = L(0, gy, 0, h, ...gr); g.fillRect(0, gy, w, h); }
    }
    g.setTransform(S, 0, 0, S, cx, base); g.save(); draw({ left: -cx / S, right: (w - cx) / S }, K); g.restore();
  };

  const K = { g, clamp, mix, TAU, ss, s, land, rnd, n1, rgb, mixc, sh, al, L, Rad, paint, P, Ln, El, RR, D, Tx, at, fade, soft, glow, steam, I, box, faceL, faceR, floor, frame, stage,
    get t() { return t; }, get live() { return live; } };
  return K;
};
