// tour.mjs: what it judges from numbers, then a real visit to a good tour and to one with a fault of every kind.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findChrome } from '../tools/lib/chrome.mjs';
import { bytesWarning, coverProblems, loaderProblems, placeProblems, sceneMark, stillList, stillProblems, tour, walkProblems, weightWarning } from '../tools/tour.mjs';

const FIX = fileURLToPath(new URL('./fixtures/tour/', import.meta.url)), KIT = new URL('../kit/place', import.meta.url).href, TOOL = fileURLToPath(new URL('../tools/tour.mjs', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'tailor-tour-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
const slow = { skip: !findChrome() && 'Chrome not installed', timeout: 300000 };
function site(name, edit = s => s) {
  const dir = join(scratch, name); cpSync(FIX, dir, { recursive: true });
  const html = readFileSync(join(dir, 'index.html'), 'utf8').replaceAll('KIT/', `${KIT}/`), out = edit(html);
  writeFileSync(join(dir, 'index.html'), out); return dir;
}
const swap = (s, a, b) => { assert.ok(s.includes(a), `not in the fixture: ${a}`); return s.replace(a, () => b); };
const has = (list, re) => assert.ok(list.some(x => re.test(x)), `${re} not in ${JSON.stringify(list, null, 1)}`);

test('the numbers: a leg through a wall, and a place whose drag goes into a building', () => {
  const plan = { start: 'a', rooms: { a: [0, 0, 2, 2], b: [2, 0, 4, 2] }, walls: [[2, 0, 2, 2]], stops: { a: { name: 'A', x: 1, z: 1 }, b: { name: 'B', x: 3, z: 1, from: 'a' } } };
  assert.match(walkProblems({ flat: plan })[0], /^walks: flat: a to b: walks through wall 2,0,2,2/);
  assert.deepEqual(walkProblems({}), []);
  const box = [{ name: 'mill', x: 0, z: 0, w: 4, d: 4, y0: 0, y1: 4 }];
  const out = placeProblems({ yard: { eyes: [{ x: 9, y: 1, z: 0 }, { x: 1, y: 1, z: 0 }, { x: 0, y: 1, z: 1 }] } }, box);
  assert.equal(out.length, 1); assert.match(out[0], /"yard".*into mill/);
});
test('the version with no 3D: each fault is named, a good one passes', () => {
  const good = { pinned: [], pictures: 2, stops: 2, hidden: [], over: false, loader: false };
  assert.deepEqual(stillProblems(good, 'x'), []);
  for (const [k, v, re] of [['pinned', [2400], /2400px of pinned height/], ['pictures', 0, /no picture/], ['hidden', ['At the door'], /1 of 2 stops can't be read/], ['over', true, /on top of each other/], ['loader', true, /the loader shows, and nothing is on its way/]]) assert.match(stillProblems({ ...good, [k]: v }, 'x')[0], re);
});
test('still names are safe file names; the scene mark follows its file', () => {
  assert.equal(stillList([{ name: 'hero-wide' }])[0].width, 1600);
  const [p] = stillList([{ name: 'hero-phone', phone: true }]); assert.deepEqual([p.width, p.height, p.scale], [390, 844, 2]); assert.throws(() => stillList([{ name: 'p', phone: true, width: 1170 }]), /under 1000 wide/);
  assert.throws(() => stillList([{ name: '../x' }]), /small letters/);
  const dir = mkdtempSync(join(scratch, 'mark-')), html = '<script src="scene.js"></script>';
  writeFileSync(join(dir, 'scene.js'), 'a'); const a = sceneMark(html, dir); writeFileSync(join(dir, 'scene.js'), 'b');
  assert.notEqual(a, sceneMark(html, dir)); assert.equal(sceneMark('<p>none</p>', dir), null);
  const late = '<section data-scene="scene.js">'; assert.ok(sceneMark(late, dir), 'a scene the loader brings is found too');
  assert.match(bytesWarning(late, dir), /doesn't give its scene's size/); assert.match(bytesWarning('<section data-scene="scene.js" data-scene-bytes="9">', dir), /says 9, and the scene is 1 bytes/);
  assert.equal(bytesWarning('<section data-scene="scene.js" data-scene-bytes="1">', dir), null); assert.equal(bytesWarning(html, dir), null);
});
test('the loader and the weight: what is judged', () => {
  assert.match(loaderProblems({ seen: false, named: false, left: false })[0], /nothing shows that the 3D is on its way/);
  assert.deepEqual(loaderProblems({ seen: true, named: true, left: false }), []); assert.equal(loaderProblems({ seen: true, named: false, left: true }).length, 2);
  assert.equal(weightWarning(1.4e6, '1440x900', false), null); assert.equal(weightWarning(null, 'x', true), null); assert.match(weightWarning(7e5, '390x844', true), /700,000 triangles in one picture, over 600,000/);
});
test('the screen: a slab across the bottom is a problem, a large card or a thick bar a warning, one side panel neither', () => {
  const v = (covered, strip = 50, side = 0, height = 840) => ({ covered, side, strip, height }), none = { problems: [], warnings: [] };
  assert.deepEqual(coverProblems({ 'stop-0': v(.17), 'place-pool': v(.25, 64) }, '1440x900', false), none); assert.deepEqual(coverProblems({ a: v(.38, 60) }, '390x844', true), none);
  assert.deepEqual(coverProblems({ a: v(.1, 0, .3) }, '1440x900', false), none, 'a narrow side panel is a layout'); assert.deepEqual(coverProblems({}, 'x', false), none);
  const slab = coverProblems({ a: v(.5, 300), b: v(.1) }, '1440x900', false); assert.equal(slab.problems.length, 1); assert.match(slab.problems[0], /take 36% of the stage's height \(a\)/); assert.match(slab.warnings[0], /cover up to 50%.*about 20%/);
  assert.deepEqual(coverProblems({ a: v(.5, 300) }, '390x844', true).problems, [], 'on a phone it is a warning'); assert.equal(coverProblems({ a: v(.5, 300) }, '390x844', true).warnings.length, 2);
  assert.match(coverProblems({ a: v(.2, 110) }, '1440x900', false).warnings[0], /bar at the bottom is 110px/); assert.match(coverProblems({ a: v(.1, 0, .45) }, '1440x900', false).warnings[0], /panel at the side takes 45%/);
});
test('bad arguments exit 2', () => {
  for (const args of [[], ['/nonexistent'], [FIX, '--only', 'speed'], [FIX, '--sizes', 'big']]) assert.equal(spawnSync(process.execPath, [TOOL, ...args], { encoding: 'utf8' }).status, 2, args.join(' '));
});

test('a real visit: a good tour passes with its stills taken; one fault of each kind is found', slow, async () => {
  const good = site('good');
  const bad = site('bad', s => {
    s = swap(s, "[[1.5, 2.5, 'door']]", "[[.2, .9, 'door']]");                                                     // the walk misses the door
    s = swap(s, "const solids = [", "const solids = [{ name: 'boat', x: 0, z: 21, w: 6, d: 6, y0: 0, y1: 9 }, ");      // the ride goes through a boat
    s = swap(s, '<!--EXTRA-HTML-->', '<div class="slab"></div><div class="veil"></div>');
    s = swap(s, 'triangles = 1200', 'triangles = 2e6'); s = swap(s, 'if (!still.due(', 'if (false && !still.due(');      // heavy, and drawn all the time
    s = swap(s, '[data-load][hidden] { display: none; }', '[data-load] { display: none; }');
    s = swap(s, '<button data-room="store">', '<button data-room="store" aria-current="true" style="margin-left:2000px">');
    return swap(s, '/*EXTRA-CSS*/', '.live .slab { position: absolute; left: 0; right: 0; bottom: 0; height: 200px; background: #123; pointer-events: none; } .live .veil { position: absolute; left: 0; bottom: 0; width: 110px; height: 90px; } section { height: 400vh; } .stage { position: sticky; top: 0; height: 100vh; } [data-stop] + [data-stop] { display: none; }');
  });
  // With the hook as older sites have it, which counts no draws.
  const blank = site('blank', s => swap(swap(swap(s, 'view: s.view', 'weight: () => ({ triangles: 1200 })'), 'gl.enable(gl.SCISSOR_TEST);', 'return;'), '/*EXTRA-CSS*/', '.live .stage { height: 50vh; }'));
  const none = site('none', s => swap(s, 'exposeTour({', '(() => {})({'));
  const one = { sizes: ['800x600'] };
  const [g, b] = await Promise.all([tour(good, { stills: true }), tour(bad, one)]);
  const [k, n] = await Promise.all([tour(blank, { ...one, only: ['buttons', 'screen', 'rest'] }), tour(none, one)]);
  assert.deepEqual(g.problems, []); assert.deepEqual(g.warnings, []); assert.equal(g.pass, true);
  assert.ok(existsSync(join(good, 'assets/hero-wide.webp'))); assert.ok(existsSync(join(good, 'check/tour/sheet-390x844.png'))); assert.ok(existsSync(join(good, 'check/tour/1440x900-room-hut-store.webp')));
  has(b.problems, /^walks: hut: hall to store: walks through wall 4,0,4,4/);
  has(b.problems, /^camera \(800x600\): at .* on the ride the camera is inside boat/);
  has(b.problems, /^buttons \(800x600\): at stop 0, <button> "From above" is covered by <div\.veil>/);
  has(b.problems, /^buttons \(800x600\): the button for place "above" is covered/);
  for (const how of ['no WebGL', 'reduced motion']) { has(b.problems, new RegExp(`^still \\(${how}, 800x600\\): \\d+px of pinned height`)); has(b.problems, new RegExp(`^still \\(${how}, 800x600\\): 1 of 2 stops can't be read`)); }
  has(b.warnings, /stills: not taken yet: hero-wide/);
  for (const views of Object.values(g.rest)) { assert.equal(Object.keys(views).length, 6); for (const v of Object.values(views)) assert.ok(v.frames > 0 && v.moving === false, JSON.stringify(v)); } has(g.notes, /^rest \(1440x900\): \d+ to \d+ draws a second/);
  has(b.warnings, /^rest \(800x600\): \d of \d views are drawn \d+ times a second with nothing changing/);
  assert.deepEqual([...k.problems, ...k.warnings].filter(x => /^rest/.test(x)), []); has(k.notes, /^rest \(800x600\): the page doesn't say/);
  has(b.problems, /^loader: nothing shows/); has(b.warnings, /^weight \(800x600\): 2,000,000 triangles/);
  has(b.problems, /^buttons \(800x600\): at stop 0, the current item "Store" is scrolled out of sight/);
  const red = readFileSync(join(good, 'assets/red.webp')); assert.ok(red.length > 50);
  // A lossy webp: its size stands in the first frame's header. The fixture refuses this still without the phone's camera.
  const small = readFileSync(join(good, 'assets/small.webp')), at = small.indexOf(Buffer.from([0x9d, 1, 0x2a])); assert.deepEqual([small.readUInt16LE(at + 3) & 0x3fff, small.readUInt16LE(at + 5) & 0x3fff], [600, 800]);
  // The cards here have no ground of their own, so only the buttons cover anything; the slab has one, and can't be clicked.
  for (const [size, views] of Object.entries(g.cover)) for (const [view, c] of Object.entries(views)) assert.ok(c.covered > 0 && c.covered < .2 && c.strip === 0 && c.side === 0, `${size} ${view}: ${JSON.stringify(c)}`);
  assert.equal(Object.keys(g.cover['1440x900']).length, 6); const s0 = b.cover['800x600']['stop-0']; assert.ok(s0.strip >= 198 && s0.strip <= 202 && s0.height === 600 && Math.abs(s0.covered - 1 / 3) < .03, JSON.stringify(s0));
  has(b.problems, /^screen \(800x600\): full-width strips at the bottom take 33%/);
  has(k.problems, /^screen \(800x600\): full-width strips at the bottom take 50%/);      // the 3D stops halfway down
  has(k.problems, /draws nothing but one flat colour/);
  has(n.problems, /no window\.__tour/); assert.equal(n.pass, false);
});
