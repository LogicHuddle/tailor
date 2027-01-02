// WebGL pages: detection, the flags, the short pass in check.mjs and look.mjs --webgl.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, drawnObjectWarnings, slowToDraw } from '../tools/check.mjs';
import { look } from '../tools/look.mjs';
import { chromeFlags, findChrome } from '../tools/lib/chrome.mjs';
import { decodePng } from '../tools/lib/png.mjs';
import { usesWebgl } from '../tools/lib/webgl.mjs';

const fixture = name => fileURLToPath(new URL(`./fixtures/check/${name}/`, import.meta.url));
const slow = { skip: !findChrome() && 'Chrome not installed', timeout: 300000 };
const scratch = mkdtempSync(join(tmpdir(), 'tailor-webgl-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
const has = (list, re) => assert.ok(list.some(x => re.test(x)), `${re} not in ${JSON.stringify(list)}`);
const hasNo = (list, re) => assert.ok(!list.some(x => re.test(x)), `${re} in ${JSON.stringify(list)}`);

test('WebGL is off unless asked for; then software on Linux, the graphics chip first on a Mac and Windows', () => {
  for (const platform of ['linux', 'darwin', 'win32']) {
    const off = chromeFlags('/p', { platform }), on = chromeFlags('/p', { webgl: true, platform });
    assert.ok(off.includes('--disable-gpu') && !off.some(f => /angle|swiftshader/.test(f)));
    assert.ok(off.includes('--disable-3d-apis') && !on.includes('--disable-3d-apis'), 'off is off, even where Chrome would draw in software');
    assert.ok(!on.includes('--disable-gpu') && on.includes('--enable-unsafe-swiftshader'));
    assert.equal(on.includes('--use-angle=swiftshader'), platform === 'linux');
  }
});

test('usesWebgl reads the page and its own script files, not its words', () => {
  assert.equal(usesWebgl(`<script>cv.getContext("webgl2")</script>`), true);
  assert.equal(usesWebgl(`<script type="module">new THREE.WebGLRenderer({ canvas })</script>`), true);
  assert.equal(usesWebgl('<p>We teach WebGL to schools.</p><script>cv.getContext("2d")</script>'), false);
  assert.equal(usesWebgl('<!-- new WebGLRenderer() -->'), false);
  const file = join(fixture('webgl-draws'), 'assets/scene.js');
  assert.equal(usesWebgl('<script src="assets/scene.js"></script>', () => file), true);
  assert.equal(usesWebgl('<script src="https://cdn.example/scene.js"></script>', () => null), false);
});

test('a WebGL scene is not told to use the drawn-object kit; a 2D canvas still is', () => {
  const read = { applies: true, stills: [], marker: false, hero: false, label: true };
  has(drawnObjectWarnings(read, { pageDir: scratch }), /the stops kit is missing/);
  const gl = drawnObjectWarnings(read, { pageDir: scratch, webgl: true });
  hasNo(gl, /the stops kit is missing/); has(gl, /no still/);
});

test('slow 3D is a warning on a graphics chip only', () => {
  assert.match(slowToDraw(33000, false), /took 33\.0s to appear/);
  assert.equal(slowToDraw(1200, false), null);
  assert.equal(slowToDraw(33000, true), null);
  assert.equal(slowToDraw(33000, null), null);
});

test('a page with no WebGL gets no WebGL pass', slow, async () => {
  const r = await check(fixture('good'), { outDir: join(scratch, 'good'), only: ['webgl'] });
  has(r.notes, /^webgl: the page does not use WebGL$/);
  assert.equal(r.webgl, undefined);
  assert.deepEqual(r.skipped, []);
});

test('a page that draws: started, drew, two screenshots, and what was not repeated is listed', slow, async () => {
  const out = join(scratch, 'draws');
  const r = await check(fixture('webgl-draws'), { outDir: out, only: ['webgl'] });
  for (const at of ['1440x900', '390x844']) has(r.notes, new RegExp(`^webgl \\(${at}\\): WebGL started and its canvas drew \\(webgl-.*\\), \\d+\\.\\ds after the page was opened$`));
  hasNo(r.warnings, /^webgl/);
  assert.equal(typeof r.webgl.software, 'boolean');
  has(r.notes, /^webgl: drawn (in software|by this computer's graphics chip).*no frame rate is given/);
  assert.deepEqual(r.webgl.screenshots, ['webgl-desktop.png', 'webgl-phone.png']);
  has(r.skipped, /^with WebGL on: .*focus.*slow phone.*flow/);
  hasNo(r.notes, /\d ?fps/);
  const png = decodePng(readFileSync(join(out, 'webgl-desktop.png')));
  let green = 0;
  for (let i = 0; i < png.data.length; i += png.channels) if (Math.abs(png.data[i] - 51) < 6 && Math.abs(png.data[i + 1] - 128) < 6) green++;
  assert.ok(green > 10000, `the triangle is in the screenshot (${green} pixels)`);
});

test('a canvas that stays blank is a warning; a script error with WebGL on is a problem', slow, async () => {
  const [blank, error] = await Promise.all(['webgl-blank', 'webgl-error'].map(n => check(fixture(n), { outDir: join(scratch, n), only: ['webgl'], webglLimit: 15000 })));
  has(blank.warnings, /^webgl \(1440x900\): WebGL started but its canvas stayed blank/);
  has(error.problems, /^script error \(WebGL on, 1440x900; WebGL on, 390x844\): Error: the river model is missing/);
  assert.equal(error.pass, false);
});

test('beside the other checks: the fallback is measured, and its frame rate is labelled as the fallback', slow, async () => {
  const r = await check(fixture('webgl-draws'), { outDir: join(scratch, 'both'), only: ['slow phone', 'webgl'] });
  has(r.notes, /^slow phone: this page uses WebGL, which is off here: the frame rates below are the fallback's/);
  has(r.notes, /^webgl \(1440x900\): WebGL started/);
  has(r.skipped, /they ran on the fallback/);
});

test('look: the fallback with a note, and the 3D with --webgl', slow, async () => {
  const off = await look(fixture('webgl-draws'), { widths: ['390'], out: join(scratch, 'look-off') });
  has(off.notes, /shots show its fallback; add --webgl/);
  const on = await look(fixture('webgl-draws'), { widths: ['1440', '390'], webgl: true, out: join(scratch, 'look-on') });
  has(on.notes, /judge the look, not the speed/);
  assert.equal(on.shots.length, 2);
  assert.ok(on.shots.every(f => existsSync(f)) && on.widths.every(w => !w.failed));
});

test('words in a bar inside a big title\'s font box are not its background; faint words over a picture still fail', slow, async () => {
  const r = await check(fixture('title-under-bar'), { outDir: join(scratch, 'title'), only: ['contrast over imagery'] });
  hasNo(r.problems, /contrast over imagery.*h1/); has(r.problems, /contrast over imagery.*Hard to read/);
});
