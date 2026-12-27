#!/usr/bin/env node
// still.mjs: a drawn object's stills, a sheet of its stops, and proof that its draw repeats.
//
//   node engine/tools/still.mjs <site | file.html> --section <id> [--out <site>/assets]
//
// The page must expose window.__hero = { stops, draw(t, live = 0), hold(on) } (engine/kit/stops.js does).
// It opens 1440x900 and 390x844 with motion allowed, scrolls to [data-section="<id>"] and holds the driver. At each
// width it draws the last stop, then the first stop (or t = 0) at live 1.5, then the last stop again: if the two
// last-stop drawings differ, draw keeps state between frames and it prints `draw is not repeatable at <w>x<h>` and
// writes nothing. When every width repeats it saves the section's first <canvas> at the last stop as <id>-wide.png /
// <id>-phone.png in --out (default: <site>/assets, or the file's folder + /assets) and writes
// <out>/../check/still/<id>-stops.png: every stop at both widths on one sheet.
// It then measures the object at each stop: the box of the pixels that differ from the empty stage (__hero.bare, the
// stage with no object), printed as fractions of the canvas, and warns, still exit 0, when the object at its widest
// stop is under FILL.height of the canvas height, or on wide under FILL.width of its width (drawn-object.md §7).
// Prints the paths written. Exit 0 ok; 1 draw is not repeatable (or a width failed); 2 no __hero, or bad arguments.
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isMain } from './lib/cli.mjs';
import { findChrome, NO_BROWSER, launch } from './lib/chrome.mjs';
import { call, openPage } from './check.mjs';

export const SIZES = [{ name: 'wide', width: 1440, height: 900, mobile: false }, { name: 'phone', width: 390, height: 844, mobile: true }];

// The object's box at its widest stop as a share of the canvas: at least `height` of its height at both widths and
// `width` of its width on wide. A pixel is the object's when a channel differs from the empty stage by over `diff`.
export const FILL = { height: 0.45, width: 0.35, diff: 24 };

export class UsageError extends Error {}
export class NoHero extends Error {}

// --out when none is given: <site>/assets for a site folder, the file's folder + /assets for a file.
export function defaultOut(target) {
  const path = resolve(target);
  return existsSync(path) && statSync(path).isDirectory() ? join(path, 'assets') : join(dirname(path), 'assets');
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const twoFrames = 'new Promise(r => { const t = setTimeout(r, 500); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); r(); })); })';
const settle = page => page.evaluate(`document.fonts.ready.then(() => ${twoFrames})`, 10000);

// In the page: find the section and its canvas, check __hero, scroll to the section's top.
const prepare = id => {
  const sec = document.querySelector(`[data-section="${CSS.escape(id)}"]`);
  if (!sec) return { error: 'section' };
  if (!sec.querySelector('canvas')) return { error: 'canvas' };
  const h = window.__hero;
  if (!h || typeof h.draw !== 'function' || typeof h.hold !== 'function' || !Array.isArray(h.stops) || !h.stops.length) return { error: 'hero' };
  scrollTo({ top: sec.getBoundingClientRect().top + scrollY, behavior: 'instant' });
  return { stops: h.stops.slice() };
};
// In the page: draw t at live (held) and return the canvas as a PNG data URL with its size.
const drawAt = (id, t, live = 0) => {
  window.__hero.hold(true);
  window.__hero.draw(t, live);
  const cv = document.querySelector(`[data-section="${CSS.escape(id)}"] canvas`);
  return { url: cv.toDataURL('image/png'), w: cv.width, h: cv.height };
};
// In the page: the box of the pixels at t that differ from the empty stage at t, as fractions of the canvas (null
// when nothing differs); then t is drawn again. Null for a kit without __hero.bare.
const boxAt = (id, t, diff) => {
  const h = window.__hero;
  if (typeof h.bare !== 'function') return { none: true };
  const cv = document.querySelector(`[data-section="${CSS.escape(id)}"] canvas`), g = cv.getContext('2d'), W = cv.width, H = cv.height;
  h.hold(true); h.bare(t, 0); const a = g.getImageData(0, 0, W, H).data; h.draw(t, 0); const b = g.getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    if (Math.abs(a[i] - b[i]) > diff || Math.abs(a[i + 1] - b[i + 1]) > diff || Math.abs(a[i + 2] - b[i + 2]) > diff) {
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  const r = v => Math.round(v * 100) / 100;
  return x1 < 0 ? { box: null } : { box: { x: r(x0 / W), y: r(y0 / H), w: r((x1 - x0 + 1) / W), h: r((y1 - y0 + 1) / H) } };
};
// The fill warnings from each width's boxes: the widest stop's box against FILL.
export function fillWarnings(boxes) {
  const out = [];
  for (const size of [...new Set(boxes.map(b => b.size))]) {
    const at = boxes.filter(b => b.size === size && b.box), wide = size === `${SIZES[0].width}x${SIZES[0].height}`;
    if (!at.length) { out.push(`object too small at ${size}: nothing drawn differs from the empty stage`); continue; }
    const top = at.reduce((m, b) => b.box.w > m.box.w || (b.box.w === m.box.w && b.box.h > m.box.h) ? b : m);     // widest, then tallest
    const low = [top.box.h < FILL.height && `${top.box.h} of the height (want ${FILL.height}+)`, wide && top.box.w < FILL.width && `${top.box.w} of the width (want ${FILL.width}+)`].filter(Boolean);
    if (low.length) out.push(`object too small at ${size}: at its widest stop (t ${top.t}) it fills ${low.join(' and ')}; let the stage size it and move or crop labels and arrows rather than shrinking it (drawn-object.md §7)`);
  }
  return out;
}
const pngOf = url => Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');

export async function still(target, { section, out, chrome, timeout = 20000 } = {}) {
  if (!section) throw new UsageError('--section <id> is required');
  const path = resolve(target);
  if (!existsSync(path)) throw new UsageError(`${target} not found`);
  const file = statSync(path).isDirectory() ? join(path, 'index.html') : path;
  if (!existsSync(file)) throw new UsageError(`${file} not found`);
  const bin = findChrome(chrome);
  if (!bin) throw new UsageError(NO_BROWSER);
  out = resolve(out ?? defaultOut(target));
  const url = pathToFileURL(file).href;
  const written = [], unrepeatable = [], shots = [], stills = [], boxes = [];   // shots: { size, t, url }; stills: { file, png }; boxes: { size, t, box }
  let bare = true;

  const browser = await launch(bin);
  try {
    for (const spec of SIZES) {
      const size = `${spec.width}x${spec.height}`;
      const page = await openPage(browser, url, { width: spec.width, height: spec.height, mobile: spec.mobile, reduced: false,
        settleWith: settle, loadMs: timeout, label: size, errors: new Map() });
      try {
        const p = await page.evaluate(call(prepare, section));
        if (p.error === 'section') throw new UsageError(`section "${section}" not found: no [data-section="${section}"] on the page`);
        if (p.error === 'canvas') throw new UsageError(`section "${section}" has no <canvas>`);
        if (p.error === 'hero') throw new NoHero('the page has no window.__hero ({ stops, draw(t, live), hold(on) }): build the hero with engine/kit/stops.js');
        await page.evaluate(twoFrames, 10000);         // the scroll lands and the driver sees the canvas on screen
        // Last, other, last: the other draw is t = 0 (or the first stop when it differs from the last) at live 1.5,
        // so a draw that keeps state between frames shows it when the last stop is drawn again at live 0.
        const T = p.stops, last = T[T.length - 1], other = T[0] !== last ? T[0] : 0;
        const first = await page.evaluate(call(drawAt, section, last, 0));
        await page.evaluate(call(drawAt, section, other === last ? (last ? 0 : 1) : other, 1.5));
        const again = await page.evaluate(call(drawAt, section, last, 0));
        if (again.url !== first.url) { unrepeatable.push(size); continue; }
        // The still is written only once every width repeats (below), so a leaky draw leaves --out untouched.
        stills.push({ file: join(out, `${section}-${spec.name}.png`), png: pngOf(first.url) });
        for (const t of T) {
          const m = await page.evaluate(call(boxAt, section, t, FILL.diff), 30000);
          if (m.none) bare = false; else boxes.push({ size, t, box: m.box });
          shots.push({ size, t, ...(await page.evaluate(call(drawAt, section, t))) });
        }
        // No hold(false): the page closes next, and the driver with it.
      } finally { await page.close(); }
    }

    let sheet = null;
    if (!unrepeatable.length) {
      mkdirSync(out, { recursive: true });
      for (const s of stills) { writeFileSync(s.file, s.png); written.push(s.file); }
      // One row per width, one picture per stop, laid out in a page and screenshotted (as look.mjs does).
      const tmp = mkdtempSync(join(tmpdir(), 'tailor-still-'));
      try {
        const gap = 24, H = { '1440x900': 300, '390x844': 360 };
        const rows = SIZES.map(s => `${s.width}x${s.height}`).map(size => ({ size, shots: shots.filter(s => s.size === size) }));
        // Each picture keeps its canvas's own shape, at a fixed height per row.
        const dims = r => { const s = r.shots[0]; return { w: Math.max(40, Math.round(s.w * H[r.size] / Math.max(1, s.h))), h: H[r.size] }; };
        const total = Math.max(...rows.map(r => r.shots.length * (dims(r).w + gap) + gap));
        const height = rows.reduce((a, r) => a + dims(r).h + 30 + gap, gap);
        const html = `<!doctype html><meta charset=utf-8><body style="margin:0;background:#e8e8e8;font:14px system-ui;padding:${gap}px 0 0 ${gap}px;width:${total - gap}px">` +
          rows.map(r => `<div style="display:flex;gap:${gap}px;align-items:flex-start;margin-bottom:${gap}px">` + r.shots.map((s, i) =>
            `<figure style="margin:0"><figcaption style="margin-bottom:6px;color:#222;height:18px">${esc(section)} ${esc(r.size)} stop ${i + 1} t ${esc(s.t)}</figcaption>` +
            `<img src="${s.url}" style="display:block;width:${dims(r).w}px;height:${dims(r).h}px;background:#fff"></figure>`).join('') + '</div>').join('') + '</body>';
        const sheetHtml = join(tmp, 'sheet.html');
        writeFileSync(sheetHtml, html);
        const page = await browser.newPage();
        try {
          await page.send('Emulation.setDeviceMetricsOverride', { width: total, height, deviceScaleFactor: 1, mobile: false });
          const loaded = page.once('Page.loadEventFired', 30000);
          await page.send('Page.enable');
          await page.send('Page.navigate', { url: pathToFileURL(sheetHtml).href });
          await loaded;
          await page.evaluate('Promise.all([...document.images].map(i => i.decode().catch(() => {})))', 15000);
          await page.send('Page.bringToFront');
          const { data } = await page.send('Page.captureScreenshot', { format: 'png' }, 30000);
          const dir = join(out, '..', 'check', 'still');
          mkdirSync(dir, { recursive: true });
          sheet = join(dir, `${section}-stops.png`);
          writeFileSync(sheet, Buffer.from(data, 'base64'));
          written.push(sheet);
        } finally { await page.close(); }
      } finally { rmSync(tmp, { recursive: true, force: true }); }
    }
    const small = unrepeatable.length || !bare ? [] : fillWarnings(boxes);
    return { written, unrepeatable, sheet, out, boxes, bare, small };
  } finally { await browser.close(); }
}

async function cli(args) {
  const usage = () => { console.error('usage: node engine/tools/still.mjs <site|file.html> --section <id> [--out <site>/assets]'); process.exit(2); };
  let bad = false;
  const value = name => { const i = args.indexOf(name); if (i < 0) return undefined; if (i === args.length - 1) { bad = true; return undefined; } return args.splice(i, 2)[1]; };
  const section = value('--section'), out = value('--out');
  const [target, ...extra] = args;
  if (bad || !target || !section || extra.length) usage();
  let r;
  try { r = await still(target, { section, out }); }
  catch (e) {
    if (e instanceof UsageError || e instanceof NoHero) { console.error(e.message); process.exit(2); }
    throw e;
  }
  for (const f of r.written) console.log(f);
  for (const size of r.unrepeatable) console.log(`draw is not repeatable at ${size}`);
  if (!r.unrepeatable.length) {
    if (!r.bare) console.log('object size not measured: the kit has no __hero.bare (copy engine/kit/stops.js again)');
    for (const b of r.boxes) console.log(`object at ${b.size} t ${b.t}: ${b.box ? `x ${b.box.x} y ${b.box.y} w ${b.box.w} h ${b.box.h} of the canvas` : 'nothing drawn'}`);
    for (const w of r.small) console.log(`warn: ${w}`);
  }
  process.exit(r.unrepeatable.length ? 1 : 0);
}

if (isMain(import.meta.url, process.argv[1])) {
  cli(process.argv.slice(2)).catch(e => { console.error(e.message); process.exit(1); });
}
