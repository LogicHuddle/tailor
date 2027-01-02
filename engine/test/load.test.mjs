// The loader and the pinned section, in a real browser: over http with compression, from a file, with a scene that never
// comes, and where no 3D can be drawn. Then what a sticky header, a press and a hold do to the ride.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { findChrome, launch, sleep } from '../tools/lib/chrome.mjs';
import { openPage } from '../tools/check.mjs';

const KIT = fileURLToPath(new URL('../kit/place/', import.meta.url)), dir = mkdtempSync(join(tmpdir(), 'tailor-load-')), slow = { skip: !findChrome() && 'Chrome not installed', timeout: 120000 };
// A scene file as a site would build it: one classic script, here made large so that it arrives in parts.
const SCENE = `(() => {
  const pad = ${JSON.stringify(Array.from({ length: 40000 }, (_, i) => (i * 7919 % 9973).toString(36)).join(''))};
  import(location.origin + '/kit/pin.mjs').then(({ pin }) => { start(pin); });
  function start(pin) {
    const parts = [], q = new URLSearchParams(location.search), section = document.querySelector('section');
    window.__asked = []; window.ride = pin({ section, last: 2, wait: q.has('auto') ? .1 : 1e9, pace: .6, ...(q.has('hold') && { hold: +q.get('hold') }), onReady: () => { window.__ready = true; }, join: p => parts.push(p), onStop: (i, s) => window.__asked.push([i, !!s]),
      create: async (canvas, { progress }) => { canvas.getContext('webgl2'); await progress(.25, 'Setting out the rooms'); await new Promise(r => setTimeout(r, q.has('long') ? 1500 : 200)); await progress(.75); if (q.has('broken')) throw new Error('no such wall'); return { set() {}, frame() {}, resize() {} }; } });
    let was = performance.now(); const loop = now => { const dt = Math.min(.05, (now - was) / 1000); was = now; for (const p of parts) p.read(); for (const p of parts) p.write(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }
})();`;
// The line for the section's start, as load.js gives it.
const LINE = readFileSync(join(KIT, 'load.js'), 'utf8').match(/^\/\/ {3}(\(s => .*currentScript\.parentNode\);)$/m)[1], OFFER = '<button id="offer" data-load-offer hidden>Load the 3D view</button>';
const early = (attrs, src) => page(attrs).replace('<div class="stage">', `<script>${LINE}</script><div class="stage">`).replace('<li data-stop>', '<li data-stop class="on">').replace(/<script>[^]{0,9}\/\/ The loader[^]*?<\/script>/, () => `<script src="${src}"></script>`);
const page = (attrs = `data-scene="scene.js" data-scene-bytes="${Buffer.byteLength(SCENE)}"`, extra = '') => `<!doctype html><html lang="en"><meta charset="utf-8"><title>t</title><style>
body{margin:0} header{position:sticky;top:0;height:60px;background:#eee;z-index:2} .stage{height:600px} .live{height:3000px} .live .stage{position:sticky;top:60px;height:540px;overflow:hidden}
.live [data-stop]{position:absolute;top:100px;visibility:hidden} .live .on{visibility:visible} canvas{display:none} .live canvas{display:block;position:absolute;inset:0} [data-load][hidden]{display:none} [data-load]{position:absolute;bottom:0} #end{height:2000px}</style>
<header><a href="#end" id="nav">End</a></header><section data-signature ${attrs}><div class="stage"><canvas></canvas><ol><li data-stop><div data-words><p>One</p></div><button id="own">Choose</button></li><li data-stop><p>Two</p></li><li data-stop><p>Three</p></li></ol><button data-play>Play</button><button id="other">Other</button>
<div data-load hidden><p id="lt" data-load-text data-build="Building">Bringing in the 3D view</p><div role="progressbar" aria-labelledby="lt" aria-valuemin="0" aria-valuemax="100"></div><span data-load-number></span></div></div></section><p id="end">${extra}<input></p><script>${readFileSync(join(KIT, 'load.js'), 'utf8')}</script></html>`;
// Every state the loader went through, one line a change.
const WATCH = `() => { const log = window.__log = []; const look = () => { const b = document.querySelector('[role=progressbar]'); if (b) { const s = JSON.stringify([!!b.checkVisibility() && b.closest('[data-load]').getBoundingClientRect().height > 0, b.getAttribute('aria-valuenow'), document.querySelector('[data-load-text]').textContent, document.querySelector('section').className, document.querySelector('.on')?.textContent.trim().slice(0, 3) ?? null]); if (log.at(-1) !== s) log.push(s); } requestAnimationFrame(look); }; look(); }`;
const asked = [], cut = []; let server, base, browser, flat;
before(async () => {
  if (slow.skip) return;
  server = createServer(async (q, s) => {
    const path = new URL(q.url, 'http://x').pathname; asked.push(path);
    if (path.startsWith('/kit/')) return s.writeHead(200, { 'content-type': 'text/javascript' }).end(readFileSync(join(KIT, path.slice(5))));
    if (path === '/scene.js') { const b = gzipSync(SCENE, { level: 6 }); s.writeHead(200, { 'content-type': 'text/javascript', 'content-encoding': 'gzip' }); for (let i = 0; i < 8; i++) { s.write(b.subarray(b.length * i / 8 | 0, b.length * (i + 1) / 8 | 0)); await sleep(60); } return s.end(); }
    if (path === '/drip.js') { s.on('close', () => { if (!s.writableFinished) cut.push(path); }); s.writeHead(200, { 'content-type': 'text/javascript' }); while (!s.destroyed && !s.writableEnded) { s.write(' '.repeat(2000)); await sleep(50); } return; }
    if (path === '/late.js') { await sleep(500); return s.writeHead(404).end('no'); }
    if (path === '/load.js') { await sleep(600); return s.writeHead(200, { 'content-type': 'text/javascript' }).end(readFileSync(join(KIT, 'load.js'))); }
    const sized = `data-scene="scene.js" data-scene-bytes="${Buffer.byteLength(SCENE)}"`;
    const made = { '/drip': page('data-scene="drip.js" data-scene-bytes="9000000"'), '/late': page('data-scene="late.js"'), '/held': page(`${sized} data-hold="1"`), '/offer': page(sized, OFFER), '/early': early(sized, 'load.js'), '/early-gone': early(sized, 'gone.js'), '/early-always': early(`${sized} data-scene-always`, 'load.js'), '/': page(), '/always': page('data-scene="scene.js" data-scene-always'), '/nosize': page('data-scene="scene.js"'), '/gone': page('data-scene="gone.js" data-scene-bytes="9"') }[path];
    if (made) s.writeHead(200, { 'content-type': 'text/html' }).end(made); else s.writeHead(404).end('no');
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); base = `http://127.0.0.1:${server.address().port}`;
  [browser, flat] = await Promise.all([launch(findChrome(), { webgl: true }), launch(findChrome())]);
});
after(async () => { await browser?.close(); await flat?.close(); server?.closeAllConnections(); server?.close(); rmSync(dir, { recursive: true, force: true }); });

async function open(url, { b = browser, reduced = false, save = false, until } = {}) {
  const p = await openPage(b, url, { width: 800, height: 600, reduced, settle: 0, errors: new Map(), label: 'x', before: save ? `() => { Object.defineProperty(navigator, 'connection', { value: { saveData: true } }); (${WATCH})(); }` : WATCH });
  for (let i = 0; until && i < 200; i++) { if (await p.evaluate(until)) break; await sleep(50); }
  return p;
}
const READY = `document.querySelector('section').classList.contains('ready') && document.querySelector('[data-load]').hidden`;
const log = async p => (await p.evaluate('window.__log')).map(s => { const [shown, now, text, state, stop] = JSON.parse(s); return { shown, now: now === null ? null : +now, text, state, stop }; });

test('compressed over http: a real number that only rises, the words readable, then gone', slow, async () => {
  const p = await open(`${base}/`, { until: READY }), seen = (await log(p)).filter(x => x.shown), numbers = seen.map(x => x.now).filter(x => x !== null);
  assert.ok(await p.evaluate(READY)); assert.ok(seen.length, 'it showed');
  assert.deepEqual(numbers, [...numbers].sort((a, b) => a - b)); assert.ok(numbers.some(n => n > 0 && n < 60), `part of the download: ${numbers}`); assert.ok(numbers.includes(70) && numbers.includes(90), `then the build: ${numbers}`); assert.ok(Math.max(...numbers) <= 100);
  assert.equal(seen[0].text, 'Bringing in the 3D view'); assert.equal(seen.at(-1).text, 'Setting out the rooms'); assert.ok(seen.every(x => x.stop === 'One'), 'the first stop shows all along');
  assert.ok(!(await p.evaluate(`document.querySelector('section').className`)).includes('loading')); assert.deepEqual(await p.evaluate('window.__asked'), [[0, true]], 'the page is told of a stop only once there is a scene');
  await p.close();
});
test('no size known, or opened from a file: stages, and no number made up for the download', slow, async () => {
  const p = await open(`${base}/nosize`, { until: READY }), seen = (await log(p)).filter(x => x.shown && x.text === 'Bringing in the 3D view');
  assert.ok(seen.length && seen.every(x => x.now === null), JSON.stringify(seen)); await p.close();
  const at = join(dir, 'file'); mkdirSync(at); writeFileSync(join(at, 'index.html'), page());
  writeFileSync(join(at, 'scene.js'), `{ const s = document.querySelector('section'), say = (done, text) => s.dispatchEvent(new CustomEvent('scene:progress', { detail: { done, text } })); setTimeout(() => say(.5, 'Half'), 200); setTimeout(() => s.classList.add('ready'), 500); }`);
  const f = await open(pathToFileURL(join(at, 'index.html')).href, { until: READY }), L = (await log(f)).filter(x => x.shown);
  assert.ok(await f.evaluate(READY)); assert.deepEqual([...new Set(L.map(x => x.now))], [null, 50]); assert.ok(L.some(x => x.text === 'Building' && x.now === null)); await f.close();
});
test('a scene that never comes, or breaks: the stills come back with no empty height', slow, async () => {
  for (const url of ['/gone', '/?broken']) {
    const p = await open(`${base}${url}`, { until: `!document.querySelector('section').classList.contains('live')` });
    assert.deepEqual(await p.evaluate(`[document.querySelector('section').className, document.querySelector('[data-load]').hidden, document.querySelector('section').offsetHeight < 1000, [...document.querySelectorAll('[inert]')].length]`), ['', true, true, 0], url); await p.close();
  }
});
test('reduced motion or no WebGL: no loader and no download, unless the page needs the file for its controls', slow, async () => {
  for (const o of [{ reduced: true }, { b: flat }]) {
    asked.length = 0; const p = await open(`${base}/`, o); await sleep(400);
    assert.ok(!asked.includes('/scene.js')); assert.ok((await log(p)).every(x => !x.shown && !x.state)); await p.close();
    const q = await open(`${base}/always`, { ...o, until: '!!window.ride' }); assert.ok(asked.includes('/scene.js')); assert.ok((await log(q)).every(x => !x.shown && !x.state)); await q.close();
  }
});
test('a stage under a sticky header: each stop is where go() says, and the way there is the whole scroll', slow, async () => {
  const p = await open(`${base}/`, { until: READY });
  for (const i of [0, 1, 2]) { await p.evaluate(`ride.go(${i})`); await sleep(150); assert.ok(Math.abs(await p.evaluate('ride.pos') - i) < .02, `stop ${i}: ${await p.evaluate('ride.pos')}`); assert.ok(Math.abs(await p.evaluate(`document.querySelector('.stage').getBoundingClientRect().top`) - 60) < 2, 'still pinned'); }
  assert.deepEqual(await p.evaluate(`[document.querySelector('[data-words]').inert, document.querySelector('#own').closest('[inert]') === null]`), [true, true], 'only the words are shut');
  await p.close();
  const h = await open(`${base}/?hold=.5`, { until: READY }); await h.evaluate('ride.go(2)'); await sleep(100); const y = await h.evaluate('scrollY');
  await h.evaluate(`scrollBy({ top: 200, behavior: 'instant' })`); await sleep(100); assert.equal(await h.evaluate('ride.pos'), 2); assert.ok(await h.evaluate('scrollY') > y && Math.abs(await h.evaluate(`document.querySelector('.stage').getBoundingClientRect().top`) - 60) < 2, 'held at the last stop'); await h.close();
});
test('pressing a control stops a ride that plays by itself, and it never starts again', slow, async () => {
  const p = await open(`${base}/?auto`, { until: `window.ride?.playing && ride.pos > .1` }); assert.ok(await p.evaluate('ride.playing'));
  await p.evaluate(`document.querySelector('#other').click()`); assert.equal(await p.evaluate('ride.playing'), false); const at = await p.evaluate('ride.pos'); await sleep(600);
  assert.equal(await p.evaluate('ride.playing'), false); assert.ok(Math.abs(await p.evaluate('ride.pos') - at) < .05, 'it stays where it was');
  await p.evaluate(`document.querySelector('[data-play]').click()`); assert.ok(await p.evaluate('ride.playing'), 'its own button still works'); await p.evaluate(`document.querySelector('input').focus({ preventScroll: true })`); assert.equal(await p.evaluate('ride.playing'), false); await p.close();
});
const cls = `document.querySelector('section').className`, tall = `document.querySelector('section').offsetHeight`;
test('a failed download leaves a visitor at the first stop where they are, and takes one further down to their words', slow, async () => {
  for (const [y, stays] of [[80, true], [2300, false]]) {
    const p = await open(`${base}/late`); await p.evaluate(`scrollTo({ top: ${y}, behavior: 'instant' })`); assert.match(await p.evaluate(cls), /live/);
    for (let i = 0; i < 100 && /live/.test(await p.evaluate(cls)); i++) await sleep(50);
    assert.doesNotMatch(await p.evaluate(cls), /live/); await sleep(100);
    if (stays) assert.equal(await p.evaluate('scrollY'), y); else { const top = await p.evaluate(`document.querySelectorAll('[data-stop]')[2].getBoundingClientRect().top`); assert.ok(Math.abs(top) < 3, `the third stop is at ${top}`); }
    await p.close();
  }
});
test('when the scene goes off the download stops', slow, async () => {
  const p = await open(`${base}/drip`, { until: `document.querySelector('[role=progressbar]').hasAttribute('aria-valuenow')` }); assert.deepEqual(cut, []);
  await p.evaluate(`document.querySelector('section').classList.remove('live')`);
  for (let i = 0; i < 60 && !cut.length; i++) await sleep(50);
  assert.deepEqual(cut, ['/drip.js']); await sleep(200); assert.equal(asked.filter(x => x === '/drip.js').length, 1, 'and is not asked for again'); await p.close();
});
test('when live goes while the scene is made: no word stays shut, and the scene is dropped', slow, async () => {
  const p = await open(`${base}/?long`, { until: `document.querySelectorAll('[inert]').length > 0` }); assert.ok(await p.evaluate(`document.querySelectorAll('[inert]').length`) > 0);
  await p.evaluate(`document.querySelector('section').classList.remove('live')`); await sleep(100); assert.equal(await p.evaluate(`document.querySelectorAll('[inert]').length`), 0);
  await sleep(2000); assert.deepEqual(await p.evaluate(`[${cls}, ride.scene, !!window.__ready, document.querySelectorAll('[inert]').length]`), ['', null, false, 0]); await p.close();
});
test('the hold is counted while the scene comes, and pin reads the same one', slow, async () => {
  const p = await open(`${base}/held?long`); await p.evaluate(`scrollTo({ top: 1500, behavior: 'instant' })`); await sleep(100);
  assert.equal(await p.evaluate('window.ride?.scene ?? null'), null, 'still loading'); assert.equal(await p.evaluate(`document.querySelector('.on').textContent.trim()`), 'Three');
  for (let i = 0; i < 200 && !await p.evaluate(READY); i++) await sleep(50);
  await p.evaluate('ride.go(2)'); await sleep(100); const y = await p.evaluate('scrollY'); assert.ok(Math.abs(y - 1921) < 3, `the last stop is at ${y}`); await p.close();
});
test('a visitor who saves data: the stills, nothing fetched, and the 3D when they ask for it', slow, async () => {
  asked.length = 0; const p = await open(`${base}/offer`, { save: true }); await sleep(400);
  assert.ok(!asked.includes('/scene.js')); assert.deepEqual(await p.evaluate(`[${cls}, document.querySelector('#offer').hidden, document.querySelector('[data-load]').hidden]`), ['', false, true]);
  await p.evaluate(`document.querySelector('#offer').click()`); for (let i = 0; i < 200 && !await p.evaluate(READY); i++) await sleep(50);
  assert.ok(await p.evaluate(READY)); assert.ok(asked.includes('/scene.js')); assert.equal(await p.evaluate(`document.querySelector('#offer').hidden`), true); await p.close();
  const a = await open(`${base}/always`, { save: true, until: READY }); assert.ok(await a.evaluate(READY), 'a file that comes anyway is shown'); await a.close();
  for (const o of [{}, { save: true, reduced: true }, { save: true, b: flat }]) { const q = await open(`${base}/offer`, o); await sleep(200); assert.equal(await q.evaluate(`document.querySelector('#offer').hidden`), true); await q.close(); }
});
test('the line at the start of the section: tall from the first, and never tall where no 3D will run', slow, async () => {
  const p = await open(`${base}/early`, { until: READY }); assert.ok(await p.evaluate(READY)); assert.ok((await log(p)).every(x => /live/.test(x.state) && x.stop === 'One'), JSON.stringify(await log(p))); await p.close();
  const states = async (path, o) => { const q = await open(`${base}${path}`, o); await sleep(200); const out = [(await log(q)).some(x => /live/.test(x.state)), await q.evaluate(cls), await q.evaluate(tall) < 1000]; await q.close(); return out; };
  for (const o of [{ reduced: true }, { b: flat }, { save: true }]) assert.deepEqual(await states('/early', o), [false, '', true]);
  assert.deepEqual((await states('/early-gone', {})).slice(1), ['', true], 'the loader itself never came');
  const a = await open(`${base}/early-always`, { save: true, until: READY }); assert.ok(await a.evaluate(READY)); assert.ok((await log(a)).every(x => /live/.test(x.state))); await a.close();
});

test('a browser started with WebGL off has none, and one with it on has both kinds', slow, async () => {
  const kinds = async b => { const p = await openPage(b, 'about:blank', { width: 300, height: 200, settle: 0, errors: new Map(), label: 'x' }), got = await p.evaluate(`['webgl', 'webgl2'].map(k => !!document.createElement('canvas').getContext(k))`); await p.close(); return got; };
  assert.deepEqual(await Promise.all([flat, browser].map(kinds)), [[false, false], [true, true]]);
});

// When the scene draws (rest.mjs), on the tour fixture. Counted in the page's own frames, and waited for, never timed: a
// machine that draws in software has few frames a second.
const tourPage = (name, edit = s => s) => {
  const at = join(dir, name); cpSync(fileURLToPath(new URL('./fixtures/tour/', import.meta.url)), at, { recursive: true });
  writeFileSync(join(at, 'index.html'), edit(readFileSync(join(at, 'index.html'), 'utf8').replaceAll('KIT/', `${new URL('../kit/place', import.meta.url).href}/`))); return `${pathToFileURL(join(at, 'index.html')).href}?tour`;
};
// Draws over a number of frames, and the ms they took.
const count = (p, frames = 8) => p.evaluate(`new Promise(ok => { const a = __tour.state().draws, t = performance.now(); let n = 0; const next = () => { if (++n <= ${frames}) return requestAnimationFrame(next); ok({ draws: __tour.state().draws - a, ms: performance.now() - t }); }; requestAnimationFrame(next); })`, 60000);
const rests = async (p, what) => { for (let i = 0; i < 60; i++) if (!(await count(p)).draws) return; assert.fail(`${what}: it never rests`); };
const AWAY = `document.body.style.paddingBottom = '2000px'; scrollTo({ top: 9e5, behavior: 'instant' });`;

test('a scene rests, and wakes for a scroll, a press, a choice, a resize, a font, the tab and the way back', slow, async () => {
  const p = await open(tourPage('rest'), { until: '!!window.__tour?.ready' }), draws = () => p.evaluate('__tour.state().draws');
  await rests(p, 'at first'); assert.ok(await draws() > 0, 'the first picture');
  for (const [what, js, least] of [['a scroll', `scrollTo({ top: 400, behavior: 'instant' })`, 1], ['a press', `document.querySelector('[data-fly]').click()`, 3], ['a choice', '__tour.choose({ deep: .9 })', 1], ['a resize', '__tour.resize()', 1],
    ['a font', `document.fonts.dispatchEvent(new Event('loadingdone'))`, 1], ['the tab', `document.dispatchEvent(new Event('visibilitychange'))`, 1], ['the section back in view', `{ ${AWAY} setTimeout(() => scrollTo({ top: 400, behavior: 'instant' }), 600); }`, 1]]) {
    const a = await draws(); await p.evaluate(js); for (let i = 0; i < 200 && await draws() < a + least; i++) await sleep(50);
    assert.ok(await draws() >= a + least, `${what}: ${await draws() - a} draws`); await rests(p, what);
  }
  await p.close();
});
test('what is declared as moving: no more than half of 60 frames a second, and nothing off the screen', slow, async () => {
  const p = await open(tourPage('moves', s => { const t = s.replace('still.moves(false)', 'still.moves(true)'); assert.notEqual(t, s); return t; }), { until: '!!window.__tour?.ready' });
  let c; for (let i = 0; i < 10; i++) { c = await count(p, 30); if (c.draws * 1000 / c.ms < 36) break; }
  assert.ok(c.draws > 3 && c.draws * 1000 / c.ms < 36, JSON.stringify(c));
  await p.evaluate(AWAY); await rests(p, 'off the screen'); await p.close();
});
