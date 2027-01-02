#!/usr/bin/env node
// tour.mjs: goes round a 3D tour as a visitor would, and takes its still pictures.
//
//   node engine/tools/tour.mjs <site> [--stills] [--only loader,walks,camera,buttons,screen,rest,still] [--sizes 1440x900,390x844] [--out dir]
//
// The page must expose window.__tour when it is opened with ?tour (exposeTour in engine/kit/place/hook.mjs).
//   --stills   first takes every picture in the tour's `stills` list into <site>/assets/<name>.webp, the 3D alone with
//              no words or buttons, and records which scene they show. Run it after any change to the scene. A still may
//              ask for a stop, a place, a room, an hour and a choice. The canvas fills the picture, however small it is
//              on the page. `phone: true` opens the page as a phone does, so the picture has the phone's camera: width and
//              height are then the canvas's own on a phone (390 x 844 if left out), drawn at `scale` times that (2).
// Checks, each a problem when it fails:
//   loader     something with role="progressbar" and a name shows before the 3D is ready, and is gone once it is
//              (engine/kit/place/load.js)
//   walks      every leg between two stops of every plan, against its walls and furniture, and every room has a stop
//   camera     is never inside a solid: along the ride (eighths of a stop), at each place over the whole turn, distance and
//              height a visitor may drag it to, and where it ends up after each click
//   buttons    at each stop, no control in the scene is covered; the button of each place ([data-fly="<id>"]) and room
//              (button[data-room="<id>"]) is clicked for real, and the camera gets there; in a strip that scrolls
//              sideways, the item marked as the current one is in view
//   screen     how much of the stage, from under the menu to its lower edge, the page's own cards and bars cover at each
//              stop, place and room. Full-width strips at the bottom over a quarter of its height, on a wide screen, are
//              a problem; over the targets in COVER is a warning. It measures page elements only: a large plain ground
//              drawn in the 3D, or a card in front of the subject, is for you to see
//   rest       once each stop, place and room has settled, how often it is still drawn with nobody touching it. A warning
//              when that goes on and the scene hasn't said that something moves (engine/kit/place/rest.mjs)
//   still      with no WebGL, and under reduced motion: no pinned height is left, a real picture shows, and every
//              stop's words are on the page, and no loader is left showing
// A warning: stills older than the scene, a flight that passes through a solid on its way, more triangles in one picture
// than the budget (1.5 million, 600,000 on a phone), a data-scene-bytes that isn't the scene file's size.
// A scene that draws nothing but one flat colour is a problem too. The sizes are visited side by side, each in its own
// Chrome, and so are the two versions with no moving 3D.
// Saves a picture of each stop, place and room to <out> (default <site>/check/tour) with one sheet per size: look at it.
// result.json there also has the screen numbers of every view, under "cover", and the draws a
// second under "rest". No tool can say whether a place looks real.
// Exit 0 no problems; 1 problems; 2 bad arguments, no page or no browser.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkPlan } from '../kit/place/plan.mjs';
import { insideOf } from '../kit/place/solids.mjs';
import { call, localFile, openPage } from './check.mjs';
import { isMain } from './lib/cli.mjs';
import { findChrome, launch, NO_BROWSER, sleep } from './lib/chrome.mjs';
import { webglSpy, webglState } from './lib/webgl.mjs';

export const PARTS = ['loader', 'walks', 'camera', 'buttons', 'screen', 'rest', 'still'];
const SIZES = ['1440x900', '390x844'];
const EACH = 8;              // points looked at along the ride, per stop
const BUDGET = { wide: 1.5e6, phone: 6e5 };      // triangles in one picture, shadows and mirrors counted
// Shares of the stage. `warn` leaves some room over the guide's targets (20% and 35%, a bar of 64 and 60px, a quarter of the height). One panel
// down a side, up to `side` of the width, is a layout of its own: the rest of the stage is then what is judged.
const COVER = { wide: { warn: .26, bar: 72 }, phone: { warn: .4, bar: 68 }, side: .34, strip: .27 };
const ARRIVE = 40000;        // ms to walk to a room or fly to a place, before it counts as never getting there
const HOOK = 'the page has no window.__tour when opened with ?tour: call exposeTour (engine/kit/place/hook.mjs) once the scene is made';

class UsageError extends Error {}
const r1 = v => Math.round(v * 10) / 10;
const where = e => `${r1(e.x)}, ${r1(e.y)}, ${r1(e.z)}`;

// --- Judged from the tour's own numbers, with no browser -------------------------------------------------------------

export function walkProblems(plans) {
  return Object.entries(plans ?? {}).flatMap(([id, plan]) => checkPlan(plan).map(p => `walks: ${id}: ${p}`));
}
// Every view a place allows, against the solids: one line per place and thing.
export function placeProblems(places, solids) {
  const out = [];
  for (const [id, p] of Object.entries(places ?? {})) {
    const seen = new Map();
    for (const eye of p.eyes) { const what = insideOf(solids, eye, .1); if (what && !seen.has(what)) seen.set(what, eye); }
    for (const [what, eye] of seen) out.push(`camera: at "${id}" a visitor can drag the camera into ${what} (${where(eye)}): limit its swing, distance or height`);
  }
  return out;
}
// Draws a second in each settled view: { 'stop-0': { draws, frames, moving, turning } }, over the frames the browser had.
const restless = v => !v.moving && !v.turning && v.draws > v.frames * .4;
export function restProblems(views, size) {
  const all = Object.entries(views), busy = all.filter(([, v]) => restless(v)), turning = all.filter(([, v]) => v.turning), warnings = [], notes = [];
  if (!all.length) return { warnings, notes };
  if (busy.length) warnings.push(`rest (${size}): ${busy.length} of ${all.length} views are drawn ${Math.max(...busy.map(([, v]) => v.draws))} times a second with nothing changing (${busy.slice(0, 4).map(([n]) => n).join(', ')}${busy.length > 4 ? ', …' : ''}), which heats the visitor's machine: turn on \`rest\` in makeView, and say what moves by itself with view.moves(true)`);
  const list = all.map(([, v]) => v.draws); notes.push(`rest (${size}): ${Math.min(...list)} to ${Math.max(...list)} draws a second in a settled view${turning.length ? `; the camera keeps turning by itself in ${turning.length}` : ''}${all.some(([, v]) => v.moving) ? '; something is declared as moving' : ''}`);
  return { warnings, notes };
}
// The scene's own script files, as one short fingerprint: the stills must be of this scene.
export function sceneMark(html, pageDir) {
  const files = [...html.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(?:script\b[^>]*?\ssrc|[a-z]+\b[^>]*?\sdata-scene)\s*=\s*["']([^"']+)["']/gi)].map(m => localFile(m[1], pageDir)).filter(f => f && existsSync(f));
  if (!files.length) return null;
  const h = createHash('sha256'); for (const f of files) h.update(readFileSync(f)); return h.digest('hex').slice(0, 16);
}
// The size the page gives for its scene, against the file: the loader's number is worked out from it.
export function bytesWarning(html, pageDir) {
  const tag = html.replace(/<!--[\s\S]*?-->/g, '').match(/<[a-z]+\b[^>]*\sdata-scene\s*=\s*["']([^"']+)["'][^>]*>/i); if (!tag) return null;
  const f = localFile(tag[1], pageDir), said = tag[0].match(/\sdata-scene-bytes\s*=\s*["']?(\d+)/i)?.[1]; if (!f || !existsSync(f)) return null;
  const size = statSync(f).size;
  if (!said) return 'loader: the page doesn\'t give its scene\'s size (data-scene-bytes), so on a host that compresses files the loader has no number: run stamp.mjs in the build';
  return Number(said) === size ? null : `loader: data-scene-bytes says ${said}, and the scene is ${size} bytes: run stamp.mjs after every build`;
}
export function weightWarning(triangles, size, phone) {
  const most = phone ? BUDGET.phone : BUDGET.wide; if (!(triangles > most)) return null;
  return `weight (${size}): ${(Math.round(triangles / 1000) * 1000).toLocaleString('en')} triangles in one picture, over ${most.toLocaleString('en')}: lighter models, pictures for far trees, small things left out at a distance (engine/kit/place/far.mjs)`;
}
// What the loader watch saw: nothing at all, one nobody can name, one still there after the 3D came.
export function loaderProblems({ seen, named, left }) {
  if (!seen) return ['loader: nothing shows that the 3D is on its way: put the loader over the still (engine/kit/place/load.js)'];
  return [...(named ? [] : ['loader: the progress bar has no name: give it aria-labelledby or aria-label']), ...(left ? ['loader: it still shows after the 3D is ready: hide it then'] : [])];
}
// The screen numbers of every view at one size: { view: { covered, side, strip, height } }, shares from 0 to 1, strip and
// height in px. `covered` is of what a side panel leaves.
export function coverProblems(views, size, phone) {
  const problems = [], warnings = [], limit = phone ? COVER.phone : COVER.wide, pc = v => `${Math.round(v * 100)}%`, all = Object.entries(views ?? {});
  const worst = (list, of) => [...list].sort((a, b) => of(b[1]) - of(a[1])), named = list => `${list.slice(0, 4).map(([n]) => n).join(', ')}${list.length > 4 ? ` and ${list.length - 4} more` : ''}`;
  const slab = phone ? [] : worst(all.filter(([, v]) => v.strip > v.height * COVER.strip), v => v.strip);
  if (slab.length) problems.push(`screen (${size}): full-width strips at the bottom take ${pc(slab[0][1].strip / slab[0][1].height)} of the stage's height (${named(slab)}): run the 3D to the bottom of the screen, with one slim bar and a small card over it`);
  const much = worst(all.filter(([, v]) => v.covered > limit.warn), v => v.covered);
  if (much.length) warnings.push(`screen (${size}): cards and bars cover up to ${pc(much[0][1].covered)} of the 3D (${named(much)}); aim for about ${phone ? 35 : 20}%: a smaller card, and the rest behind a button`);
  const thick = worst(all.filter(e => e[1].strip > limit.bar && !slab.includes(e)), v => v.strip);
  if (thick.length) warnings.push(`screen (${size}): the bar at the bottom is ${thick[0][1].strip}px high (${named(thick)}): one slim bar, ${phone ? 60 : 64}px at most`);
  const aside = worst(all.filter(([, v]) => v.side > COVER.side), v => v.side);
  if (aside.length) warnings.push(`screen (${size}): the panel at the side takes ${pc(aside[0][1].side)} of the width (${named(aside)}): a third at most`);
  return { problems, warnings };
}
export function stillList(stills) {
  return (Array.isArray(stills) ? stills : []).map(s => {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(s?.name ?? '')) throw new UsageError(`a still's name must be small letters, numbers and dashes: ${JSON.stringify(s?.name)}`);
    const made = { ...(s.phone ? { width: 390, height: 844, scale: 2 } : { width: 1600, height: 900, scale: 1 }), quality: 82, stop: 0, ...s };
    // pin.mjs takes a window of 1000 or more for a wide screen, whatever holds it.
    if (s.phone && !(made.width < 1000)) throw new UsageError(`still ${s.name}: a phone's picture is under 1000 wide: give the canvas's width on a phone, and \`scale\` for a sharper file`);
    return made;
  });
}

// --- In the page -----------------------------------------------------------------------------------------------------

const tourFacts = () => { const t = window.__tour; return t && { ready: t.ready, places: t.places, plans: t.plans, solids: t.solids, stills: t.stills, stops: document.querySelectorAll('[data-signature] [data-stop]').length, last: document.querySelectorAll('[data-signature] [data-stop]').length - 1 }; };
// Runs before the page's own scripts: on every frame, is a progress bar showing, and is the 3D ready yet?
const loaderWatch = () => {
  const was = window.__tailorLoader = { seen: false, named: false, left: false };
  const look = () => {
    const ready = !!window.__tour?.ready;
    if (ready) return;
    const sec = document.querySelector('[data-signature]')?.getBoundingClientRect(), off = sec && (sec.bottom < 0 || sec.top > innerHeight);
    for (const e of document.querySelectorAll('[role="progressbar"]')) {
      // The bar itself may be a 1px line that starts empty, so what holds it is what must show.
      const r = (e.closest('[data-load]') ?? e.parentElement).getBoundingClientRect();
      if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || r.width < 8 || r.height < 1 || !off && (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth)) continue;
      was.seen = true;
      if (e.getAttribute('aria-label')?.trim() || (e.getAttribute('aria-labelledby') ?? '').split(/\s+/).some(id => id && document.getElementById(id)?.textContent.trim())) was.named = true;
    }
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
};
const loaderLeft = () => { const was = window.__tailorLoader, e = [...document.querySelectorAll('[role="progressbar"]')].find(x => x.closest('[data-load], [data-signature]') && x.checkVisibility({ opacityProperty: true, visibilityProperty: true })); return { ...was, left: !!e }; };
// In each strip that scrolls sideways: the item marked as the current one, when its middle is out of sight.
const lostCurrent = () => {
  const out = [], sec = document.querySelector('[data-signature]');
  for (const e of sec.querySelectorAll('[aria-current]:not([aria-current="false"]), [aria-pressed="true"], [aria-selected="true"]')) {
    if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    for (let p = e.parentElement; p && p !== sec; p = p.parentElement) {
      if (!(p.scrollWidth > p.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(p).overflowX))) continue;
      const a = e.getBoundingClientRect(), b = p.getBoundingClientRect(), x = a.x + a.width / 2;
      if (x < Math.max(0, b.left) || x > Math.min(innerWidth, b.right)) out.push((e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 40));
      break;
    }
  }
  return out;
};
// For a still: the 3D alone, filling the window, however small its place on the page. Moving a canvas keeps its drawing.
const onlyCanvas = () => {
  const c = document.querySelector('[data-signature] .stage canvas') ?? document.querySelector('[data-signature] canvas'), e = document.createElement('style');
  c.dataset.tourStill = ''; document.body.append(c);
  e.textContent = 'body *{visibility:hidden!important} body>canvas[data-tour-still]{all:unset!important;display:block!important;visibility:visible!important;position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;z-index:2147483647!important}';
  document.head.append(e); window.__tour.resize?.(); return window.__tour.version;
};
// Controls in the scene that show but can't be pressed: something else is on top of their middle.
const coveredControls = () => {
  const out = [], sec = document.querySelector('[data-signature]'), moved = new Map();
  for (const e of sec.querySelectorAll('button, a[href], input, select')) {
    if (e.closest('[inert]') || e.disabled || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    let r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 1 || r.top > innerHeight - 1) continue;
    for (let p = e.parentElement; p && p !== sec; p = p.parentElement) if (p.scrollWidth > p.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(p).overflowX)) { if (!moved.has(p)) moved.set(p, p.scrollLeft); p.scrollTo({ left: p.scrollLeft + e.getBoundingClientRect().left - p.getBoundingClientRect().left - 40, behavior: 'instant' }); break; }
    r = e.getBoundingClientRect();
    const x = r.x + r.width / 2, y = r.y + r.height / 2, top = document.elementFromPoint(x, y);
    if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) { out.push(`${name(e)} is off the screen`); continue; }
    if (top && (e.contains(top) || e.labels && [...e.labels].some(l => l.contains(top)))) continue;
    out.push(`${name(e)} is covered by ${top ? name(top) : 'nothing'}`);
  }
  for (const [p, left] of moved) p.scrollTo({ left, behavior: 'instant' });      // as the visitor would have it
  return out;
  function name(n) { const t = (n.getAttribute('aria-label') || n.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40); return `<${n.tagName.toLowerCase()}${n.className && typeof n.className === 'string' ? `.${n.className.trim().split(/\s+/)[0]}` : ''}>${t ? ` "${t}"` : ''}`; }
};
// How much of the stage the page covers. Points are looked at one by one, down through everything painted there until the
// canvas: a ground that hides the 3D counts once however many elements are stacked, and so does a part the canvas leaves out.
const coverFacts = () => {
  const sec = document.querySelector('[data-signature]'), shown = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const canvas = [...sec.querySelectorAll('canvas')].filter(shown).sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight)[0]; if (!canvas) return null;
  let stage = canvas.closest('.stage');
  if (!stage) for (stage = canvas; stage.parentElement && stage.parentElement !== sec && stage.parentElement.offsetHeight <= innerHeight + 1; ) stage = stage.parentElement;
  const every = document.createElement('style'); every.textContent = '*{pointer-events:auto!important}'; document.head.append(every);      // or what can't be clicked is not found
  const alpha = c => { const m = c.match(/^rgba?\(([^)]+)\)|\/\s*([\d.]+%?)\s*\)$/); if (c === 'transparent') return 0; if (!m) return 1; if (m[2]) return parseFloat(m[2]) / (m[2].endsWith('%') ? 100 : 1); const p = m[1].split(/[\s,/]+/).filter(Boolean); return p.length > 3 ? parseFloat(p[3]) : 1; };
  const hides = new Map(), ground = e => {
    if (hides.has(e)) return hides.get(e);
    const c = getComputedStyle(e); let o = 1; for (let p = e; p && p !== sec; p = p.parentElement) o *= +getComputedStyle(p).opacity;
    let a = c.backgroundClip === 'text' ? 0 : alpha(c.backgroundColor);
    if (/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)) a = 1;
    else if (c.backgroundClip !== 'text' && c.backgroundImage !== 'none') a = Math.max(a, /url\(/.test(c.backgroundImage) && /^(auto|cover|contain|100%)/.test(c.backgroundSize) ? 1 : Math.min(1, ...(c.backgroundImage.match(/rgba?\([^)]*\)/g) ?? ['transparent']).map(alpha)) * (c.backgroundRepeat === 'no-repeat' && c.backgroundSize !== 'auto' ? 0 : 1));
    if (/blur/.test(c.backdropFilter) && a > .2) a = 1;
    const is = a * o >= .5; hides.set(e, is); return is;
  };
  const menu = e => !sec.contains(e) && !e.contains(sec) && e.getBoundingClientRect().top <= 1 || !!e.closest('[data-nav], header');
  // null: under the menu, so not part of the stage. Otherwise, is the 3D hidden here?
  const at = (x, y) => { for (const e of document.elementsFromPoint(x, y)) { if (e === canvas) return false; if (ground(e)) return menu(e) ? null : true; } return true; };
  try {
    const r = stage.getBoundingClientRect(), x0 = Math.max(0, r.left), x1 = Math.min(innerWidth, r.right);
    // A stage that ends halfway down, with the section going on below it, has given that part of the screen away.
    const y1 = Math.min(innerHeight, Math.max(r.bottom, sec.getBoundingClientRect().bottom)); let y0 = Math.max(0, r.top);
    if (x1 - x0 < 50 || y1 - y0 < 50) return null;
    for (const mid = (x0 + x1) / 2; y0 < y1 - 50 && at(mid, y0 + 1) === null; ) y0 += 2;
    const step = Math.max(4, Math.sqrt((x1 - x0) * (y1 - y0) / 9000)), nx = Math.round((x1 - x0) / step), ny = Math.round((y1 - y0) / step), X = i => x0 + (i + .5) * (x1 - x0) / nx;
    const cols = Array.from({ length: nx }, (_, i) => Array.from({ length: ny }, (_, j) => at(X(i), y0 + (j + .5) * (y1 - y0) / ny)));
    const share = list => { const on = list.flat().filter(v => v !== null); return on.length ? on.filter(Boolean).length / on.length : 0; };
    // A panel down one side: whole columns, from an edge inwards.
    let a = 0, b = nx; while (a < b && share(cols[a]) > .97) a++; while (b > a && share(cols[b - 1]) > .97) b--;
    const side = (a + nx - b) / nx; if (b - a < 2) return { covered: 1, side: 0, strip: Math.round(y1 - y0), height: Math.round(y1 - y0) };
    // Strips across the bottom of what is left: whole rows, from the edge up.
    const line = Array.from({ length: 24 }, (_, i) => X(a) + (i + .5) * (X(b - 1) - X(a)) / 24); let top = y1; while (top - 2 > y0 && line.filter(x => at(x, top - 1)).length >= 23) top -= 2;
    return { covered: Math.round(share(cols.slice(a, b)) * 1000) / 1000, side: Math.round(side * 1000) / 1000, strip: Math.round(y1 - top), height: Math.round(y1 - y0) };
  } finally { every.remove(); }
};
const middleOf = selector => {
  const all = [...document.querySelectorAll(selector)], e = all.find(b => b.closest('[data-signature]') && !b.closest('[inert]') && b.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
  if (!e) return { missing: all.length ? 'hidden' : 'none' };
  e.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });
  const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, top = document.elementFromPoint(x, y);
  return { x, y, hit: !!top && e.contains(top), by: top && `<${top.tagName.toLowerCase()}${typeof top.className === 'string' && top.className ? `.${top.className.split(' ')[0]}` : ''}>` };
};
// The version with no moving 3D: is a pinned stretch left, does a picture show, is every stop's text there?
const stillFacts = () => {
  const sec = document.querySelector('[data-signature]'); if (!sec) return null;
  const pinned = [];
  for (const e of [sec, ...sec.querySelectorAll('*')]) if (getComputedStyle(e).position === 'sticky' && e.offsetHeight > innerHeight * .5) { const spare = e.parentElement.getBoundingClientRect().height - e.offsetHeight; if (spare > innerHeight * .5) pinned.push(Math.round(spare)); }
  const shown = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && !e.closest('[inert]') && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }); };
  const stops = [...sec.querySelectorAll('[data-stop]')];
  const text = e => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40);
  const over = stops.filter(shown).some((a, i, L) => i && a.getBoundingClientRect().top < L[i - 1].getBoundingClientRect().top + 8 && Math.abs(a.getBoundingClientRect().left - L[i - 1].getBoundingClientRect().left) < 8);
  return { pinned, pictures: [...sec.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth > 0 && shown(i)).length, stops: stops.length, hidden: stops.filter(s => !shown(s)).map(text), over, loader: [...document.querySelectorAll('[data-load], [data-signature] [role="progressbar"]')].some(shown) };
};

export function stillProblems(f, label) {
  if (!f) return [`still (${label}): no [data-signature] section`];
  const out = [], P = s => out.push(`still (${label}): ${s}`);
  if (f.pinned.length) P(`${Math.max(...f.pinned)}px of pinned height is left with nothing moving in it: give the section its height only while the 3D is live`);
  if (!f.pictures) P('no picture shows in place of the 3D: put real stills of the scene in the page (tour.mjs --stills)');
  if (!f.stops) P('no [data-stop] in the section: the words of each stop belong in the HTML');
  if (f.hidden.length) P(`${f.hidden.length} of ${f.stops} stops can't be read: ${f.hidden.slice(0, 3).map(t => `"${t}"`).join(', ')}`);
  if (f.loader) P('the loader shows, and nothing is on its way');
  if (f.over) P('two stops lie on top of each other: without the 3D they go one under another');
  return out;
}

// --- The visit -------------------------------------------------------------------------------------------------------

const state = page => page.evaluate('window.__tour.state()', 30000);
// Wait until the camera has arrived. A place may drift slowly for ever, so after it stops being busy it gets a short while.
// Draws and frames a second with no input, until three views have failed: the rest would tell nothing new. A press keeps a scene awake for a second, so it is given time to stop.
async function countDraws(page) {
  let found = null;
  for (let i = 0; i < 4; i++) {
    const c = await page.evaluate(`new Promise(ok => { const a = __tour.state(), t = performance.now(); let n = 0; if (typeof a.draws !== 'number') return ok(null); const next = () => { n++; const ms = performance.now() - t; if (ms < 400) return requestAnimationFrame(next); const b = __tour.state(), rate = v => Math.round(v * 1000 / ms); ok({ draws: rate(b.draws - a.draws), frames: rate(n), moving: b.moving, turning: Math.hypot(b.eye.x - a.eye.x, b.eye.y - a.eye.y, b.eye.z - a.eye.z) > 1e-3 }); }; requestAnimationFrame(next); })`, 30000);
    if (!c) return null;
    found = c; if (!c.turning && c.draws <= c.frames * (c.moving ? .6 : .1)) break;
  }
  return found;
}
async function rest(page, { limit = ARRIVE, until = () => true, each, still = 3 } = {}) {
  const start = Date.now(); let was = null, calm = 0, free = 0;
  while (Date.now() - start < limit) {
    await sleep(100);
    const s = await state(page); each?.(s);
    if (s.busy || !until(s)) { calm = 0; free = 0; was = s; continue; }
    free ||= Date.now();
    calm = was && Math.hypot(s.eye.x - was.eye.x, s.eye.y - was.eye.y, s.eye.z - was.eye.z) < .01 ? calm + 1 : 0;
    was = s;
    if (calm >= still || Date.now() - free > 2500) return s;
  }
  return null;
}
async function press(page, selector) {
  const m = await page.evaluate(call(middleOf, selector));
  if (m.missing || !m.hit) return m;
  for (const type of ['mousePressed', 'mouseReleased']) await page.send('Input.dispatchMouseEvent', { type, x: m.x, y: m.y, button: 'left', clickCount: 1 });
  return m;
}
const snap = async (page, file, quality = 80) => { const { data } = await page.send('Page.captureScreenshot', { format: 'webp', quality }, 60000); writeFileSync(file, Buffer.from(data, 'base64')); return file; };
// The tour's facts once the 3D is ready, or null. A large scene may take a minute and a half to build in software. But
// once a picture has been drawn for 4 seconds with still no hook, there is none, and waiting longer finds nothing.
async function waitReady(page) {
  let drawn = 0;
  for (const start = Date.now(); Date.now() - start < 90000; await sleep(150)) {
    const f = await page.evaluate(`(${tourFacts})()`).catch(() => null);
    if (f?.ready) return f;
    if (!f && !drawn && await page.evaluate(`(${webglState})()`).then(x => x.drew, () => false)) drawn = Date.now();
    if (!f && drawn && Date.now() - drawn > 4000) return null;
  }
  return null;
}
const phoneSize = (w, h) => Math.min(w, h) < 600;

export async function tour(target, { stills = false, only = PARTS, sizes = SIZES, out, chrome } = {}) {
  const site = resolve(target), file = join(site, 'index.html');
  if (!existsSync(site) || !statSync(site).isDirectory() || !existsSync(file)) throw new UsageError(`${target}: no site folder with an index.html`);
  for (const p of only) if (!PARTS.includes(p)) throw new UsageError(`unknown part "${p}" (${PARTS.join(', ')})`);
  const specs = sizes.map(s => { const m = String(s).match(/^(\d+)x(\d+)$/); if (!m) throw new UsageError(`bad size "${s}" (use 1440x900)`); return { width: +m[1], height: +m[2], size: s }; });
  const bin = findChrome(chrome); if (!bin) throw new UsageError(NO_BROWSER);
  out ??= join(site, 'check', 'tour'); mkdirSync(out, { recursive: true });
  const url = pathToFileURL(file).href, problems = [], warnings = [], notes = [], shots = {}, cover = {}, draws = {}, errors = new Map();
  const P = s => { if (!problems.includes(s)) problems.push(s); }, W = s => { if (!warnings.includes(s)) warnings.push(s); };
  const open = (browser, { width, height, size }, o = {}) => openPage(browser, url + (o.plain ? '' : '?tour'), { width, height, mobile: phoneSize(width, height), reduced: false, settle: 300, label: size, errors, ...o });
  const markFile = join(out, 'stills.json'), mark = sceneMark(readFileSync(file, 'utf8'), site);

  const withChrome = async (webgl, fn) => { const b = await launch(bin, { webgl }); try { return await fn(b); } finally { await b.close(); } };
  const facts = await withChrome(true, async browser => {
    const first = await open(browser, specs[0], { before: `() => { (${webglSpy})(); (${loaderWatch})(); }` }), got = await waitReady(first);
    if (!got) P(await first.evaluate('!!window.__tour') ? 'the 3D never got ready: open the page with ?tour and read its console' : HOOK);
    else if (only.includes('loader')) {
      for (let i = 0; i < 20; i++) { if (!(await first.evaluate(`(${loaderLeft})()`)).left) break; await sleep(150); }      // it may fade
      loaderProblems(await first.evaluate(`(${loaderLeft})()`)).forEach(P);
    }
    return got;
  });
  if (!facts) return finish();
  {
    const { places, plans, solids } = facts, kind = [`${facts.stops} stops`, `${Object.keys(places).length} places`, `${Object.keys(plans).length} plans`].join(', ');
    notes.push(`tour: ${kind}`);
    if (stills) await takeStills(stillList(facts.stills));
    else if (facts.stills?.length) {
      const old = existsSync(markFile) ? JSON.parse(readFileSync(markFile, 'utf8')) : null;
      const gone = facts.stills.filter(s => !existsSync(join(site, 'assets', `${s.name}.webp`))).map(s => s.name);
      if (gone.length) W(`stills: not taken yet: ${gone.join(', ')} (run --stills)`);
      else if (!old) W('stills: no record of which scene they show (run --stills)');
      else if (old.scene !== mark) W('stills: the scene has changed since they were taken (run --stills)');
    } else W('stills: the tour lists none, so the page has no pictures of its own scene to fall back on');

    if (only.includes('loader')) { const w = bytesWarning(readFileSync(file, 'utf8'), site); if (w) W(w); }
    if (only.includes('walks')) { if (Object.keys(plans).length) walkProblems(plans).forEach(P); else notes.push('walks: no plans, nothing to walk'); }
    if (only.includes('camera')) {
      if (!solids.length) P('camera: the tour gives no solids, so nothing can say whether the camera is inside something');
      else placeProblems(places, solids).forEach(P);
    }
    if (['camera', 'buttons', 'screen', 'rest'].some(p => only.includes(p))) await Promise.all(specs.map(spec => withChrome(true, b => visit(b, spec, facts))));
  }
  if (only.includes('still')) await noMotion();
  return finish();

  async function takeStills(list) {
    if (!list.length) { P('stills: the tour lists none (the `stills` of exposeTour)'); return; }
    mkdirSync(join(site, 'assets'), { recursive: true });
    const left = [...list], take = browser => async s => {
      const page = await open(browser, { width: s.width, height: s.height, size: `still ${s.name}` }, { mobile: !!s.phone || phoneSize(s.width, s.height), scale: s.scale });
      try {
        if (!await waitReady(page)) { P(`stills: ${s.name}: the 3D never got ready`); return; }
        await page.evaluate(`(${onlyCanvas})()`);
        if (s.choice) { if (!await page.evaluate('!!window.__tour.choose')) { P(`stills: ${s.name}: it asks for a choice, and the tour has no \`choose\``); return; } await page.evaluate(`window.__tour.choose(${JSON.stringify(s.choice)})`); }
        if (s.hour !== undefined) await page.evaluate(`window.__tour.hour(${Number(s.hour)})`);
        if (s.place) await page.evaluate(`window.__tour.fly(${JSON.stringify(s.place)})`);
        else if (s.plan) { await page.evaluate(`window.__tour.enter(${JSON.stringify(s.plan)})`); await rest(page); if (s.room) await page.evaluate(`window.__tour.walk(${JSON.stringify(s.plan)}, ${JSON.stringify(s.room)})`); }
        else await page.evaluate(`window.__tour.go(${Number(s.stop)})`);
        if (!await rest(page, { until: x => !s.place || x.place === s.place })) { P(`stills: ${s.name}: the camera never got there`); return; }
        await page.evaluate('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))');
        await sleep(200);
        await snap(page, join(site, 'assets', `${s.name}.webp`), s.quality);
      } finally { await page.close(); }
    };
    // Three Chromes at most: each draws the whole scene.
    await Promise.all(Array.from({ length: Math.min(3, list.length) }, () => withChrome(true, async b => { while (left.length) await take(b)(left.shift()); })));
    writeFileSync(markFile, JSON.stringify({ scene: mark, stills: list.map(s => s.name) }, null, 1) + '\n');
    notes.push(`stills: ${list.length} asked for, in assets/`);
  }

  async function visit(browser, spec, { places, plans, solids, stops }) {
    const page = await open(browser, spec, { before: webglSpy }), mine = shots[spec.size] = [], views = cover[spec.size] = {}, still = draws[spec.size] = {};
    const look = async name => { if (only.includes('screen')) { const c = await page.evaluate(`(${coverFacts})()`, 30000); if (c) views[name] = c; } mine.push([name, await snap(page, join(out, `${spec.size}-${name}.webp`))]); if (only.includes('rest') && Object.values(still).filter(restless).length < 3) { const c = await countDraws(page); if (c) still[name] = c; } };
    const camera = only.includes('camera'), buttons = only.includes('buttons');
    const safe = (eye, when, room = .1) => { const what = camera && insideOf(solids, eye, room); if (what) P(`camera (${spec.size}): ${when} the camera is inside ${what} (${where(eye)})`); };
    let heavy = 0;
    const weigh = s => { heavy = Math.max(heavy, s?.triangles ?? 0); return s; };
    // The page may slide its strip to the current item, so it gets a moment.
    const strips = async when => { if (!buttons) return; let lost = []; for (let i = 0; i < 6; i++) { lost = await page.evaluate(`(${lostCurrent})()`); if (!lost.length) return; await sleep(200); } for (const t of lost) P(`buttons (${spec.size}): ${when}, the current item "${t}" is scrolled out of sight in its strip: bring it into view when it changes`); };
    try {
      if (!await waitReady(page)) { P(`${spec.size}: the 3D never got ready`); return; }
      const last = Math.max(0, stops - 1);
      for (let i = 0; i <= last * EACH; i++) {
        const p = i / EACH, whole = i % EACH === 0;
        if (!whole && !camera) continue;
        await page.evaluate(`window.__tour.go(${p})`);
        const s = await rest(page, whole ? { limit: 15000 } : { limit: 3000, still: 1 }) ?? await state(page);
        weigh(s); safe(s.eye, `at ${p} on the ride`);
        if (!whole) continue;
        if (i === 0 && !(await page.evaluate(`(${webglState})()`)).drew) P(`${spec.size}: the scene draws nothing but one flat colour`);
        await strips(`at stop ${p}`);
        if (buttons) for (const c of await page.evaluate(`(${coveredControls})()`)) P(`buttons (${spec.size}): at stop ${p}, ${c}`);
        await look(`stop-${p}`);
      }
      const passing = new Map(), watch = to => s => { const what = camera && insideOf(solids, s.eye, 0); if (what) passing.set(`${to}|${what}`, [to, what]); };
      if (Object.keys(places).length) { await page.evaluate('window.__tour.go(0)'); await rest(page); }
      for (const id of Object.keys(places)) {
        if (buttons) {
          const m = await press(page, `[data-fly="${id}"]`);
          if (m.missing) { P(`buttons (${spec.size}): place "${id}" ${m.missing === 'none' ? `has no button ([data-fly="${id}"])` : 'has a button that does not show from the first stop'}`); await page.evaluate(`window.__tour.fly(${JSON.stringify(id)})`); }
          else if (!m.hit) { P(`buttons (${spec.size}): the button for place "${id}" is covered by ${m.by}`); await page.evaluate(`window.__tour.fly(${JSON.stringify(id)})`); }
        } else await page.evaluate(`window.__tour.fly(${JSON.stringify(id)})`);
        const s = await rest(page, { until: x => x.place === id, each: watch(id) });
        if (!s) { P(`buttons (${spec.size}): pressing "${id}" never got there`); continue; }
        weigh(s); safe(s.eye, `at place "${id}"`); await strips(`at place "${id}"`);
        if (buttons) for (const c of await page.evaluate(`(${coveredControls})()`)) P(`buttons (${spec.size}): at place "${id}", ${c}`);
        await look(`place-${id}`);
      }
      for (const [to, what] of passing.values()) W(`camera (${spec.size}): on the way to "${to}" the camera passes through ${what}: give the flight more height`);
      if (Object.keys(places).length) await page.evaluate('window.__tour.fly(null)');
      for (const [id, plan] of Object.entries(plans)) {
        await page.evaluate(`window.__tour.enter(${JSON.stringify(id)})`);
        if (!await rest(page)) { P(`buttons (${spec.size}): plan "${id}" can't be entered`); continue; }
        // The first room last, so its button is pressed too, from somewhere else.
        const rooms = Object.entries(plan.stops).filter(([, s]) => s.name).map(([k]) => k).sort((a, b) => (a === plan.start) - (b === plan.start));
        for (const room of rooms) {
          const go = () => page.evaluate(`window.__tour.walk(${JSON.stringify(id)}, ${JSON.stringify(room)})`);
          if (buttons) { const m = await press(page, `button[data-room="${room}"]`); if (m.missing || !m.hit) { P(`buttons (${spec.size}): in "${id}", the button for "${room}" ${m.missing ? (m.missing === 'none' ? 'is missing' : 'is hidden') : `is covered by ${m.by}`}`); await go(); } } else await go();
          const s = await rest(page, { until: x => x.room[id] === room });
          if (!s) { P(`buttons (${spec.size}): in "${id}", "${room}" is never reached`); continue; }
          weigh(s); safe(s.eye, `in "${id}", at "${room}"`, 0); await strips(`in "${id}", at "${room}"`);
          await look(`room-${id}-${room}`);
        }
      }
      const w = weightWarning(heavy, spec.size, phoneSize(spec.width, spec.height)); if (w) W(w);
      notes.push(heavy ? `weight (${spec.size}): ${heavy.toLocaleString('en')} triangles at most in one picture` : `weight (${spec.size}): the page doesn't say how many triangles it draws (the \`weight\` of exposeTour)`);
      if (only.includes('rest')) { const c = restProblems(still, spec.size); c.warnings.forEach(W); notes.push(...(c.notes.length ? c.notes : [`rest (${spec.size}): the page doesn't say how often it draws (the \`view\` of exposeTour)`])); }
      const seen = Object.entries(views);
      if (seen.length) {
        const c = coverProblems(views, spec.size, phoneSize(spec.width, spec.height)); c.problems.forEach(P); c.warnings.forEach(W);
        const pc = v => Math.round(v * 100), list = seen.map(([, v]) => v.covered), side = Math.max(...seen.map(([, v]) => v.side));
        notes.push(`screen (${spec.size}): cards and bars cover ${pc(Math.min(...list))} to ${pc(Math.max(...list))}% of the 3D, the strip at the bottom is ${Math.max(...seen.map(([, v]) => v.strip))}px at most${side > .02 ? `, and a panel takes ${pc(side)}% of the width at the side` : ''}`);
      }
      await sheet(browser, spec, mine);
    } finally { await page.close(); }
  }

  async function sheet(browser, { width, height, size }, list) {
    if (!list.length) return;
    const cols = width > height ? 4 : 8, w = width > height ? 400 : 200, h = Math.round(w * height / width), rows = Math.ceil(list.length / cols), page = await browser.newPage();
    try {
      await page.send('Emulation.setDeviceMetricsOverride', { width: cols * (w + 8) + 8, height: rows * (h + 30) + 8, deviceScaleFactor: 1, mobile: false });
      const html = join(out, `sheet-${size}.html`);
      writeFileSync(html, `<!doctype html><meta charset=utf-8><body style="margin:8px;display:grid;gap:8px;grid-template-columns:repeat(${cols},${w}px);font:13px system-ui">${list.map(([n, f]) => `<figure style="margin:0"><img src="${pathToFileURL(f).href}" width=${w} height=${h} style="display:block"><figcaption>${n}</figcaption></figure>`).join('')}`);
      await page.send('Page.enable'); const loaded = page.once('Page.loadEventFired'); await page.send('Page.navigate', { url: pathToFileURL(html).href }); await loaded;
      await page.evaluate('Promise.all([...document.images].map(i => i.decode().catch(() => {})))', 30000);
      const { data } = await page.send('Page.captureScreenshot', { format: 'png' }, 60000); writeFileSync(join(out, `sheet-${size}.png`), Buffer.from(data, 'base64'));
      notes.push(`look at every stop, place and room: ${join(out, `sheet-${size}.png`)}`);
    } finally { await page.close(); }
  }

  async function noMotion() {
    await Promise.all([['no WebGL', false, false], ['reduced motion', true, true]].map(([label, webgl, reduced]) => withChrome(webgl, async b => {
      for (const spec of specs) {
        const page = await open(b, spec, { reduced, plain: true, settle: 1000 });
        // Pictures further down load when they are near the screen: pass them all once.
        await page.evaluate(`(async () => { const s = document.querySelector('[data-signature]'); if (!s) return; const a = s.getBoundingClientRect().top + scrollY; for (let y = 0; y < s.offsetHeight; y += innerHeight * .8) { scrollTo({ top: a + y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); await new Promise(r => setTimeout(r, 200)); })()`, 60000);
        stillProblems(await page.evaluate(`(${stillFacts})()`), `${label}, ${spec.size}`).forEach(P);
        await page.close();
      }
    })));
  }

  function finish() {
    for (const [msg, at] of errors) P(`script error (${[...at].join('; ')}): ${msg}`);
    notes.push('no speed is measured here: time the page on a real mid-range phone');
    const r = { pass: !problems.length, problems, warnings, notes, cover, rest: draws, out };
    writeFileSync(join(out, 'result.json'), JSON.stringify(r, null, 1) + '\n');
    return r;
  }
}

async function cli(args) {
  const usage = () => { console.error('usage: node engine/tools/tour.mjs <site> [--stills] [--only loader,walks,camera,buttons,screen,rest,still] [--sizes 1440x900,390x844] [--out dir]'); process.exit(2); };
  let bad = false;
  const value = n => { const i = args.indexOf(n); if (i < 0) return undefined; if (i === args.length - 1) { bad = true; return undefined; } return args.splice(i, 2)[1]; };
  const list = s => s?.split(',').map(x => x.trim()).filter(Boolean);
  const i = args.indexOf('--stills'); if (i >= 0) args.splice(i, 1);
  const only = list(value('--only')), sizes = list(value('--sizes')), out = value('--out');
  if (bad || args.length !== 1 || args[0].startsWith('--')) usage();
  let r;
  try { r = await tour(args[0], { stills: i >= 0, ...(only && { only }), ...(sizes && { sizes }), ...(out && { out: resolve(out) }) }); }
  catch (e) { if (e instanceof UsageError) { console.error(e.message); process.exit(2); } throw e; }
  console.log(r.pass ? 'PASS' : 'FAIL');
  for (const x of r.problems) console.log(`x ${x}`);
  for (const x of r.warnings) console.log(`! ${x}`);
  for (const x of r.notes) console.log(`- ${x}`);
  process.exit(r.pass ? 0 : 1);
}

if (isMain(import.meta.url, process.argv[1])) cli(process.argv.slice(2)).catch(e => { console.error(e.message); process.exit(1); });
