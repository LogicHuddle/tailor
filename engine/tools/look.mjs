#!/usr/bin/env node
// look.mjs: the one way to look at a page. Screenshots of the page, or of one section, at every width at once.
//
//   node engine/tools/look.mjs <site | file.html> [--section a,b] [--widths 1440,390] [--motion] [--webgl] [--at 0,0.5,1] [--out dir]
//
// Prints each sheet (the widths side by side, labelled), then one line per width:
//   390x844: overflow none | errors none | h1 52px | small: none
// A width is 1440 (1440x900), 390 (390x844) or 844x390. Below 600 a bare width gets height 844.
// Every width loads at once; the shots are taken one at a time, each from the front tab.
// With --section the shot is clipped to [data-section="<id>"]. --at <p> takes the screen instead, with the
// block at a point of its pass: p is the block's progress through the screen, 0 = its top edge at the
// screen's bottom edge (about to enter), 1 = its top edge at the screen's top edge; a number above 1, or
// 400px, is pixels below the block's top at the screen's top. --at pin:0,0.25,0.5,0.75,1 steps through a
// pinned scene instead: 0 is the block's top at the screen's top, 1 the end of its pinned stretch (its height
// minus the screen). A block no taller than the screen has none: it is noted and taken at 1. One meaning per run. The scroll is clamped to the page. --at takes
// a list (--at 0,0.25,0.5,0.75,1): every point in one run and one Chrome, one shot per point per width per
// section, and one sheet per section with a row per point. After each scroll the shot waits two frames and
// the settle, so moving blocks have painted. --motion leaves motion on (default: reduced motion).
// --webgl turns WebGL on (off otherwise, so a WebGL page shows its fallback, and a note says so). It may be drawn in
// software, which is slow: the widths load one at a time, and each shot waits for the scene to settle. It shows the look, never the speed.
// Exit 0 ok; 1 a named section is missing or a width failed; 2 bad arguments or no Chrome.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { isMain } from './lib/cli.mjs';
import { findChrome, NO_BROWSER, launch, sleep } from './lib/chrome.mjs';
import { usesWebgl } from './lib/webgl.mjs';
import { call, frontQueue, localFile, openPage, pageProbe } from './check.mjs';

export const WIDTHS = ['1440x900', '390x844', '360x780', '844x390'];
const WEBGL_REST = 4000;       // ms a 3D scene gets to settle before a shot
const SECTION_CAP = 4000;      // tallest section shot, in px

class UsageError extends Error {}

export function parseWidth(w) {
  const m = String(w).trim().match(/^(\d+)(?:x(\d+))?$/);
  if (!m) throw new UsageError(`bad width "${w}" (use 1440, 390 or 844x390)`);
  const width = +m[1], height = m[2] ? +m[2] : width < 600 ? 844 : 900;
  return { width, height, size: `${width}x${height}`, mobile: Math.min(width, height) < 600 };
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Load, fonts, two frames. A hidden tab may not tick, so the frames wait at most half a second.
const settle = async page => {
  await page.evaluate(`document.fonts.ready.then(() => new Promise(r => { const t = setTimeout(r, 500);
    requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); r(); })); }))`, 10000);
};

// --at: "0,0.5,1" -> [{ p: 0 }, { p: 0.5 }, { p: 1 }]; "400px" or a number above 1 -> { px }.
// "pin:0,0.5,1" -> [{ pin: 0 }, { pin: 0.5 }, { pin: 1 }]: the block's pinned stretch (its height minus the screen),
// 0 at its start, 1 at its end. The prefix comes once, at the start; a list does not mix pin: with plain points.
export function parseAt(arg) {
  const str = String(arg).trim();
  if (str.startsWith('pin:')) {
    return str.slice(4).split(',').map(x => {
      const t = x.trim(), n = /^\d+(?:\.\d+)?$/.test(t) ? Number(t) : NaN;
      if (!(n >= 0 && n <= 1)) throw new UsageError(`bad --at "pin:${t}" (pin: takes points from 0 to 1, like pin:0,0.5,1, with no plain points in the list)`);
      return { pin: n };
    });
  }
  if (/(^|,)\s*pin:/.test(str)) throw new UsageError('bad --at: pin: goes once, at the start of the list (--at pin:0,0.5,1), and a list does not mix it with plain points');
  return str.split(',').map(x => {
    const t = x.trim(), m = t.match(/^(\d+(?:\.\d+)?)(px)?$/);
    const n = m ? Number(m[1]) : NaN;
    if (!m || !Number.isFinite(n)) throw new UsageError(`bad --at "${t}" (use 0..1, a list like 0,0.5,1, or 400px)`);
    return m[2] || n > 1 ? { px: n } : { p: n };
  });
}
const atLabel = a => a.pin !== undefined ? `pin${a.pin}` : a.px !== undefined ? `${a.px}px` : String(a.p);

// In the page: scroll for a point (or to the block's top with none), then the box in page coordinates.
const sectionBox = (id, at) => {
  const e = document.querySelector(`[data-section="${CSS.escape(id)}"]`);
  if (!e) return null;
  const top = e.getBoundingClientRect().top + scrollY, vh = innerHeight;
  const max = Math.max(0, document.documentElement.scrollHeight - vh);
  const h = e.getBoundingClientRect().height;
  // A pinned point on a block no taller than the screen has no stretch: take the block at 1 instead.
  const flat = !!at && at.pin !== undefined && h <= vh;
  const want = !at ? top : flat ? top : at.pin !== undefined ? top + at.pin * (h - vh) : at.px !== undefined ? top + at.px : top - vh * (1 - at.p);
  scrollTo({ top: Math.min(max, Math.max(0, want)), behavior: 'instant' });
  const r = e.getBoundingClientRect();
  return { x: 0, y: Math.max(0, r.top + scrollY), w: document.documentElement.clientWidth, h: r.height, vh, sy: scrollY, scrolled: !!at, flat };
};
const twoFrames = 'new Promise(r => { const t = setTimeout(r, 500); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); r(); })); })';
const hasSection = id => !!document.querySelector(`[data-section="${CSS.escape(id)}"]`);

export async function look(target, { sections = [], widths = WIDTHS, motion = false, webgl = false, at, out, chrome, timeout = webgl ? 60000 : 20000 } = {}) {
  const path = resolve(target);
  if (!existsSync(path)) throw new UsageError(`${target} not found`);
  const file = statSync(path).isDirectory() ? join(path, 'index.html') : path;
  if (!existsSync(file)) throw new UsageError(`${file} not found`);
  const specs = widths.map(parseWidth);
  const bin = findChrome(chrome);
  if (!bin) throw new UsageError(NO_BROWSER);
  out ??= mkdtempSync(join(tmpdir(), 'tailor-look-'));
  mkdirSync(out, { recursive: true });
  const url = pathToFileURL(file).href;
  const ids = sections.length ? sections : [null];     // null: the page's first viewport
  const points = at === undefined || at === null ? [null] : (Array.isArray(at) ? at : [at]).map(a => typeof a === 'object' ? a : a > 1 ? { px: a } : { p: a });
  const notes = [];
  if (webgl) notes.push('WebGL is on: judge the look, not the speed. With no graphics chip it is drawn in software, and a scene that lowers its own quality when slow looks plainer');
  else if (usesWebgl(readFileSync(file, 'utf8'), x => localFile(x, dirname(file)))) notes.push('this page uses WebGL, which is off here, so these shots show its fallback; add --webgl to see the 3D');
  const rest = async page => { await settle(page); if (webgl) await sleep(WEBGL_REST); };

  const browser = await launch(bin, { webgl });
  try {
    const front = frontQueue();
    const shots = [];          // { id, size, file, w, h }
    const missing = new Set();
    let turn = Promise.resolve();     // with --webgl, each width waits for the one before it
    const results = await Promise.all(specs.map(async spec => {
      const before = turn;
      let release;
      if (webgl) { turn = new Promise(res => { release = res; }); await before; }
      const res = { size: spec.size, overflow: [], errors: [], h1px: null, small: [], failed: null };
      let timer, timedOut = false;
      const tabs = [];     // every tab this width opened, so one that fails part-way is still closed
      const tracked = { newPage: async () => { const t = await browser.newPage(); tabs.push(t); return t; } };
      const work = async () => {
        const errors = new Map();
        const page = await openPage(tracked, url, { width: spec.width, height: spec.height, mobile: spec.mobile, reduced: !motion,
          settleWith: rest, loadMs: timeout, label: spec.size, errors });
        const p = await page.evaluate(call(pageProbe, true));
        res.overflow = p.overflow.length ? p.overflow : p.scrollW > p.W ? [`page ${p.scrollW}px > ${p.W}px`] : [];
        res.small = p.smallTargets;
        res.h1px = p.h1px;
        res.errors = [...errors.keys()];
        for (const id of ids) {
          if (id && !(await page.evaluate(call(hasSection, id)))) { missing.add(id); continue; }
          let flatDone = false;
          for (let pt of id ? points : [null]) {
          if (flatDone && pt.pin !== undefined) continue;
          let name = `${id ?? 'page'}-${spec.size}${pt ? `-at${atLabel(pt)}` : ''}.png`;
          await front(page, async () => {
            let clip;
            if (id) {
              let b = await page.evaluate(call(sectionBox, id, pt));
              if (b.flat) {
                notes.push(`${spec.size}: ${id} has no pinned stretch (not taller than the screen): taken at --at 1`);
                flatDone = true;
                pt = { p: 1 };
                name = `${id}-${spec.size}-at1.png`;
                b = await page.evaluate(call(sectionBox, id, pt));
              }
              if (b.scrolled) {
                // Two frames, then the settle, so a moving block has painted at this scroll.
                await page.evaluate(twoFrames, 10000);
                await rest(page);
                b = await page.evaluate(`(() => ({ ...${JSON.stringify(b)}, sy: scrollY }))()`);
              }
              // A scrolled shot is the screen at that scroll; otherwise the whole block, capped.
              clip = b.scrolled ? { x: 0, y: b.sy, width: b.w, height: Math.min(b.vh, SECTION_CAP) }
                : { x: 0, y: b.y, width: b.w, height: Math.max(1, Math.min(b.h, SECTION_CAP)) };
            }
            const params = { format: 'png' };
            if (clip) Object.assign(params, { captureBeyondViewport: true, clip: { ...clip, scale: 1 } });
            const { data } = await page.send('Page.captureScreenshot', params, timeout);
            const f = join(out, name);
            writeFileSync(f, Buffer.from(data, 'base64'));
            shots.push({ id, size: spec.size, at: pt ? atLabel(pt) : null, file: f, w: clip ? clip.width : spec.width, h: clip ? clip.height : spec.height });
          });
          }
        }
      };
      try {
        await Promise.race([work(), new Promise((_, rej) => { timer = setTimeout(() => { timedOut = true; rej(new Error(`timed out after ${timeout / 1000}s`)); }, timeout * 3); })]);
      } catch (e) {
        // The load wait ends with its own message; every other failure is named as it is.
        res.failed = timedOut || /did not happen/.test(e.message) ? `timed out after ${timeout / 1000}s` : e.message;
        res.errors.push(res.failed);
      } finally {
        clearTimeout(timer);
        await Promise.all(tabs.map(t => t.close().catch(() => {})));
        release?.();
      }
      return res;
    }));

    // One sheet per section (or for the page): the widths side by side with a size label, a row per --at point.
    const sheets = [];
    const order = specs.map(s => s.size);
    const atOrder = [...new Set([...points.map(p => p && atLabel(p)), ...shots.map(s => s.at)])];
    for (const id of ids) {
      const mine = shots.filter(s => s.id === id);
      if (!mine.length) continue;
      const H = 700, gap = 24;
      const rows = atOrder.map(a => mine.filter(s => s.at === a).sort((x, y) => order.indexOf(x.size) - order.indexOf(y.size))).filter(r => r.length);
      const px = s => Math.max(60, Math.round(s.w * Math.min(H, s.h) / s.h));
      const rowH = r => Math.max(...r.map(s => Math.round(px(s) * s.h / s.w))) + 40;
      const total = Math.max(...rows.map(r => r.reduce((a, s) => a + px(s), 0) + gap * (r.length + 1)));
      const html = `<!doctype html><meta charset=utf-8><body style="margin:0;background:#e8e8e8;font:14px system-ui;padding:${gap}px 0 ${gap}px ${gap}px;width:${total - gap}px">` +
        rows.map(r => `<div style="display:flex;gap:${gap}px;align-items:flex-start;margin-bottom:${gap}px">` +
          r.map(s => `<figure style="margin:0"><figcaption style="margin-bottom:6px;color:#222">${esc(id ?? 'page')} ${esc(s.size)}${s.at !== null ? ` at ${esc(s.at)}` : ''}</figcaption>` +
            `<img src="${pathToFileURL(s.file).href}" style="display:block;width:${px(s)}px;height:${Math.round(px(s) * s.h / s.w)}px;background:#fff"></figure>`).join('') + '</div>').join('') + '</body>';
      const sheetHtml = join(out, `sheet-${id ?? 'page'}.html`);
      writeFileSync(sheetHtml, html);
      const sheetH = rows.reduce((a, r) => a + rowH(r) + gap, 0) + gap;
      const page = await browser.newPage();
      try {
        await page.send('Emulation.setDeviceMetricsOverride', { width: total, height: sheetH, deviceScaleFactor: 1, mobile: false });
        const loaded = page.once('Page.loadEventFired', 30000);
        await page.send('Page.enable');
        await page.send('Page.navigate', { url: pathToFileURL(sheetHtml).href });
        await loaded;
        await page.evaluate('Promise.all([...document.images].map(i => i.decode().catch(() => {})))', 15000);
        await page.send('Page.bringToFront');
        const { data } = await page.send('Page.captureScreenshot', { format: 'png' }, 30000);
        const f = join(out, `sheet-${id ?? 'page'}.png`);
        writeFileSync(f, Buffer.from(data, 'base64'));
        sheets.push(f);
      } finally { await page.close(); }
    }
    return { sheets, shots: shots.map(s => s.file), widths: results, missing: [...missing], notes, out };
  } finally { await browser.close(); }
}

async function cli(args) {
  const usage = () => { console.error('usage: node engine/tools/look.mjs <site|file.html> [--section a,b] [--widths 1440,390] [--motion] [--webgl] [--at 0,0.5,1 | --at pin:0,0.5,1] [--out dir]'); process.exit(2); };
  let bad = false;
  const value = name => { const i = args.indexOf(name); if (i < 0) return undefined; if (i === args.length - 1) { bad = true; return undefined; } return args.splice(i, 2)[1]; };
  const flag = name => { const i = args.indexOf(name); if (i >= 0) args.splice(i, 1); return i >= 0; };
  const motion = flag('--motion'), webgl = flag('--webgl');
  const sec = value('--section'), w = value('--widths'), atArg = value('--at'), out = value('--out');
  const [target, ...extra] = args;
  if (bad || !target || extra.length) usage();
  let at;
  try { at = atArg === undefined ? undefined : parseAt(atArg); } catch (e) { console.error(e.message); process.exit(2); }
  const sections = sec ? sec.split(',').map(x => x.trim()).filter(Boolean) : [];
  let r;
  try {
    r = await look(target, { sections, widths: w ? w.split(',').map(x => x.trim()).filter(Boolean) : WIDTHS, motion, webgl, at, out });
  } catch (e) {
    if (e instanceof UsageError) { console.error(e.message); process.exit(2); }
    throw e;
  }
  for (const s of r.sheets) console.log(s);
  for (const x of r.widths) {
    const none = a => a.length ? a.slice(0, 4).join('; ') : 'none';
    console.log(`${x.size}: overflow ${none(x.overflow)} | errors ${none(x.errors)} | h1 ${x.h1px === null ? 'none' : Math.round(x.h1px) + 'px'} | small: ${none(x.small)}`);
  }
  for (const n of r.notes) console.log(`note: ${n}`);
  for (const id of r.missing) console.error(`section "${id}" not found: no [data-section="${id}"] on the page`);
  for (const x of r.widths) if (x.failed) console.error(`${x.size} failed: ${x.failed}`);
  process.exit(r.missing.length || r.widths.some(x => x.failed) ? 1 : 0);
}

if (isMain(import.meta.url, process.argv[1])) {
  cli(process.argv.slice(2)).catch(e => { console.error(e.message); process.exit(1); });
}
