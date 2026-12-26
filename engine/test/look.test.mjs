import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { look, parseAt } from '../tools/look.mjs';
import { decodePng } from '../tools/lib/png.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';

const FIXTURES = fileURLToPath(new URL('./fixtures/check/', import.meta.url));
const TOOL = fileURLToPath(new URL('../tools/look.mjs', import.meta.url));
const noChrome = !findChrome() && 'Chrome not installed';
const slow = { skip: noChrome, timeout: 120000 };
const scratch = mkdtempSync(join(tmpdir(), 'tailor-look-test-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

let good;
const goodRun = () => (good ??= (async () => {
  const t = performance.now();
  const r = await look(join(FIXTURES, 'good'), { out: join(scratch, 'good') });
  return { r, ms: performance.now() - t };
})());

test('one sheet for the page at four widths', slow, async () => {
  const { r } = await goodRun();
  assert.equal(r.sheets.length, 1);
  assert.equal(r.shots.length, 4);
  for (const f of [...r.sheets, ...r.shots]) assert.ok(existsSync(f), f);
  assert.equal(r.widths.length, 4);
});

test('it is quick', slow, async () => {
  const { ms } = await goodRun();
  assert.ok(ms < 20000, `took ${Math.round(ms)}ms`);
});

test('overflow names the element', slow, async () => {
  const r = await look(join(FIXTURES, 'overflow-360'), { out: join(scratch, 'of') });
  const w = r.widths.find(x => x.size === '360x780');
  assert.ok(w.overflow.length > 0);
});

test('a section sheet per id', slow, async () => {
  const r = await look(join(FIXTURES, 'flow-designed'), { sections: ['intro', 'work'], widths: ['1440', '390'], out: join(scratch, 'sec') });
  assert.equal(r.sheets.length, 2);
  assert.equal(r.shots.length, 4);
});

test('a missing section fails', slow, () => {
  const r = spawnSync('node', [TOOL, join(FIXTURES, 'flow-designed'), '--section', 'nope', '--widths', '390', '--out', join(scratch, 'miss')], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /nope/);
  assert.match(r.stderr, /not found/);
});

test('a page with no sections says so and exits 1', slow, () => {
  const r = spawnSync('node', [TOOL, join(FIXTURES, 'good'), '--section', 'x', '--widths', '390', '--out', join(scratch, 'nosec')], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /not found/);
});

test('no Chrome exits 2', () => {
  const r = spawnSync('node', [TOOL, join(FIXTURES, 'good')], { encoding: 'utf8', env: { ...process.env, CHROME_PATH: '/nope' } });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Chrome not found/);
});

test('a width that never loads times out and the rest still finish', slow, async () => {
  // The page's image never answers, so load never fires at any width: every width reports the timeout, none hangs.
  const sockets = new Set();
  const server = createServer((req, res) => {
    if (req.url === '/') { res.writeHead(200, { 'content-type': 'text/html' }); res.end('<!doctype html><title>t</title><h1>Hi</h1><img src="/never.png" width=10 height=10>'); }
    else res.writeHead(200, { 'content-type': 'image/png' });   // headers only, never ends
  });
  server.on('connection', s => { sockets.add(s); s.on('close', () => sockets.delete(s)); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const file = join(scratch, 'hang.html');
  writeFileSync(file, `<!doctype html><title>t</title><h1>Hi</h1><img src="http://127.0.0.1:${server.address().port}/never.png" width=10 height=10>`);
  try {
    const t = performance.now();
    const r = await look(file, { widths: ['390', '1440'], timeout: 3000, out: join(scratch, 'hang') });
    assert.ok(performance.now() - t < 15000);
    assert.equal(r.widths.length, 2);
    for (const w of r.widths) assert.match(w.errors.join(' '), /timed out after 3s/);
    assert.equal(r.shots.length, 0);
  } finally { for (const s of sockets) s.destroy(); server.close(); }
});

test('a width that fails (not a timeout) is reported and exits 1', slow, () => {
  // Chrome refuses a screen this wide, so the width fails at setup; the other width still gets its shot.
  const r = spawnSync('node', [TOOL, join(FIXTURES, 'good'), '--widths', '99999999x10,390', '--out', join(scratch, 'fail')], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /99999999x10 failed: \S/);
  assert.match(r.stdout, /390x844: overflow none/);
});

// A short block (200px, shorter than the screen) between a red stretch and a green one.
const SHORT = '<!doctype html><meta charset=utf-8><style>body{margin:0}div{height:1500px;background:#f00}' +
  'section{height:200px;background:#00f}</style><div></div><section data-section="short"></section><div style="background:#0f0"></div>';
const pixel = (f, x, y) => { const p = decodePng(readFileSync(f)); const i = (y * p.width + x) * p.channels; return [...p.data.subarray(i, i + 3)]; };

test('--at is progress through the screen: a short block gives different shots at 0 and 1', slow, async () => {
  const file = join(scratch, 'short.html');
  writeFileSync(file, SHORT);
  const r = await look(file, { sections: ['short'], widths: ['1440'], at: [0, 1], out: join(scratch, 'at') });
  assert.equal(r.shots.length, 2);
  const [a, b] = r.shots.map(f => readFileSync(f));
  assert.ok(!a.equals(b), 'the shots at 0 and 1 are the same');
  // At 0 the block's top is at the screen's bottom: the screen is the red stretch above it.
  assert.deepEqual(pixel(r.shots[0], 10, 10), [255, 0, 0]);
  assert.deepEqual(pixel(r.shots[0], 10, 890), [255, 0, 0]);
  // At 1 the block's top is at the screen's top.
  assert.deepEqual(pixel(r.shots[1], 10, 10), [0, 0, 255]);
  assert.deepEqual(pixel(r.shots[1], 10, 400), [0, 255, 0]);
  assert.equal(r.sheets.length, 1);
});

test('a list of points gives one shot per point per width, in one run', slow, async () => {
  const file = join(scratch, 'short2.html');
  writeFileSync(file, SHORT);
  const r = await look(file, { sections: ['short'], widths: ['1440', '390'], at: [0, 0.25, 0.5, 0.75, 1], out: join(scratch, 'list') });
  assert.equal(r.shots.length, 10);
  assert.equal(new Set(r.shots).size, 10);
  assert.equal(r.sheets.length, 1);
});

test('parseAt reads progress, pixels and lists; bad values are refused', () => {
  assert.deepEqual(parseAt('0,0.25,1'), [{ p: 0 }, { p: 0.25 }, { p: 1 }]);
  assert.deepEqual(parseAt('400px'), [{ px: 400 }]);
  assert.deepEqual(parseAt('400'), [{ px: 400 }]);
  for (const bad of ['', 'x', '-0.5', '0,,1', '1e9999', '-3px']) assert.throws(() => parseAt(bad), bad);
});

test('a bad --at exits 2', () => {
  for (const bad of ['nope', '-1', '0,x']) {
    const r = spawnSync('node', [TOOL, join(FIXTURES, 'good'), '--section', 'x', '--at', bad], { encoding: 'utf8' });
    assert.equal(r.status, 2, bad);
    assert.match(r.stderr, /--at/);
  }
});

// A pinned track: a block of three screens (2700px at 1440x900) starting at 500px, with a sticky stage,
// on a ground of 100px bands whose red channel is the band number times 8.
const bands = n => Array.from({ length: n }, (_, i) => `rgb(${i * 8},0,0) ${i * 100}px ${(i + 1) * 100}px`).join(',');
const PINNED = `<!doctype html><meta charset=utf-8><style>body{margin:0;background:linear-gradient(${['to bottom', bands(40)].join(',')})}` +
  '.pre{height:500px}.track{height:300vh}.stage{position:sticky;top:0;height:100vh}.post{height:1500px}</style>' +
  '<div class="pre"></div><div class="track" data-section="track"><div class="stage"></div></div><div class="post"></div>';

test('--at pin: steps through the pinned stretch: block top, middle, end', slow, async () => {
  const file = join(scratch, 'pinned.html');
  writeFileSync(file, PINNED);
  const r = await look(file, { sections: ['track'], widths: ['1440'], at: parseAt('pin:0,0.5,1'), out: join(scratch, 'pin') });
  assert.equal(r.shots.length, 3);
  // The screen is 900px; the pinned stretch is 2700 - 900 = 1800px from the block's top at 500px.
  assert.deepEqual(r.shots.map(f => pixel(f, 10, 10)[0]), [5 * 8, 14 * 8, 23 * 8]);
});

test('--at pin: on a block no taller than the screen notes it and takes --at 1', slow, async () => {
  const file = join(scratch, 'short3.html');
  writeFileSync(file, SHORT);
  const r = await look(file, { sections: ['short'], widths: ['1440'], at: parseAt('pin:0,0.5,1'), out: join(scratch, 'pinshort') });
  assert.equal(r.shots.length, 1);
  assert.match(r.notes.join('\n'), /1440.*short.*no pinned stretch/);
  assert.deepEqual(pixel(r.shots[0], 10, 10), [0, 0, 255]);
});

test('parseAt reads pin: lists and refuses a mix', () => {
  assert.deepEqual(parseAt('pin:0,0.5,1'), [{ pin: 0 }, { pin: 0.5 }, { pin: 1 }]);
  for (const bad of ['0.5,pin:1', 'pin:0,400px', 'pin:0,pin:1', 'pin:2', 'pin:']) assert.throws(() => parseAt(bad), bad);
});

test('a mixed --at list exits 2', () => {
  const r = spawnSync('node', [TOOL, join(FIXTURES, 'good'), '--section', 'x', '--at', '0.5,pin:1'], { encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /pin:/);
});
