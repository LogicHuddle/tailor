// The loader and the pinned section, in a real browser: over http with compression, from a file, with a scene that never
// comes, and where no 3D can be drawn. Then what a sticky header, a press and a hold do to the ride.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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
    window.__asked = []; window.ride = pin({ section, last: 2, wait: q.has('auto') ? .1 : 1e9, pace: .6, hold: +(q.get('hold') || 0), join: p => parts.push(p), onStop: (i, s) => window.__asked.push([i, !!s]),
      create: async (canvas, { progress }) => { canvas.getContext('webgl2'); await progress(.25, 'Setting out the rooms'); await new Promise(r => setTimeout(r, 200)); await progress(.75); if (q.has('broken')) throw new Error('no such wall'); return { set() {}, frame() {}, resize() {} }; } });
    let was = performance.now(); const loop = now => { const dt = Math.min(.05, (now - was) / 1000); was = now; for (const p of parts) p.read(); for (const p of parts) p.write(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  }
})();`;
const page = (attrs = `data-scene="scene.js" data-scene-bytes="${Buffer.byteLength(SCENE)}"`, extra = '') => `<!doctype html><html lang="en"><meta charset="utf-8"><title>t</title><style>
body{margin:0} header{position:sticky;top:0;height:60px;background:#eee;z-index:2} .stage{height:600px} .live{height:3000px} .live .stage{position:sticky;top:60px;height:540px;overflow:hidden}
.live [data-stop]{position:absolute;top:100px;visibility:hidden} .live .on{visibility:visible} canvas{display:none} .live canvas{display:block;position:absolute;inset:0} [data-load][hidden]{display:none} [data-load]{position:absolute;bottom:0} #end{height:2000px}</style>
<header><a href="#end" id="nav">End</a></header><section data-signature ${attrs}><div class="stage"><canvas></canvas><ol><li data-stop><div data-words><p>One</p></div><button id="own">Choose</button></li><li data-stop><p>Two</p></li><li data-stop><p>Three</p></li></ol><button data-play>Play</button><button id="other">Other</button>
<div data-load hidden><p id="lt" data-load-text data-build="Building">Bringing in the 3D view</p><div role="progressbar" aria-labelledby="lt" aria-valuemin="0" aria-valuemax="100"></div><span data-load-number></span></div></div></section><p id="end">${extra}<input></p><script>${readFileSync(join(KIT, 'load.js'), 'utf8')}</script></html>`;
// Every state the loader went through, one line a change.
const WATCH = `() => { const log = window.__log = []; const look = () => { const b = document.querySelector('[role=progressbar]'); if (b) { const s = JSON.stringify([!!b.checkVisibility() && b.closest('[data-load]').getBoundingClientRect().height > 0, b.getAttribute('aria-valuenow'), document.querySelector('[data-load-text]').textContent, document.querySelector('section').className, document.querySelector('.on')?.textContent.trim().slice(0, 3) ?? null]); if (log.at(-1) !== s) log.push(s); } requestAnimationFrame(look); }; look(); }`;
const asked = []; let server, base, browser, flat;
before(async () => {
  if (slow.skip) return;
  server = createServer(async (q, s) => {
    const path = new URL(q.url, 'http://x').pathname; asked.push(path);
    if (path.startsWith('/kit/')) return s.writeHead(200, { 'content-type': 'text/javascript' }).end(readFileSync(join(KIT, path.slice(5))));
    if (path === '/scene.js') { const b = gzipSync(SCENE, { level: 6 }); s.writeHead(200, { 'content-type': 'text/javascript', 'content-encoding': 'gzip' }); for (let i = 0; i < 8; i++) { s.write(b.subarray(b.length * i / 8 | 0, b.length * (i + 1) / 8 | 0)); await sleep(60); } return s.end(); }
    const made = { '/': page(), '/always': page('data-scene="scene.js" data-scene-always'), '/nosize': page('data-scene="scene.js"'), '/gone': page('data-scene="gone.js" data-scene-bytes="9"') }[path];
    if (made) s.writeHead(200, { 'content-type': 'text/html' }).end(made); else s.writeHead(404).end('no');
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); base = `http://127.0.0.1:${server.address().port}`;
  [browser, flat] = await Promise.all([launch(findChrome(), { webgl: true }), launch(findChrome())]);
});
after(async () => { await browser?.close(); await flat?.close(); server?.closeAllConnections(); server?.close(); rmSync(dir, { recursive: true, force: true }); });

async function open(url, { b = browser, reduced = false, until } = {}) {
  const p = await openPage(b, url, { width: 800, height: 600, reduced, settle: 0, errors: new Map(), label: 'x', before: WATCH });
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
