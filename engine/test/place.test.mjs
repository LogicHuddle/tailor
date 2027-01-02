// The place kit's own sums: the path, the fly-to views, the plan, the walk, the choice. No browser and no three.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { aim, ease, follow, near180, rng, ss } from '../kit/place/maths.mjs';
import { makeFlight, makePath } from '../kit/place/path.mjs';
import { eyeAt, makeOrbit, safeSwing, sweep } from '../kit/place/orbit.mjs';
import { holds, insideOf } from '../kit/place/solids.mjs';
import { checkPlan, crossed, drawPlan, free, mirror, pieces, route } from '../kit/place/plan.mjs';
import { makeWalk } from '../kit/place/walk.mjs';
import { makeChoice } from '../kit/place/choice.mjs';
import { stamp } from '../kit/place/stamp.mjs';

const KIT = fileURLToPath(new URL('../kit/place/', import.meta.url));
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} is not ${b}`);
const plan = () => ({
  start: 'hall', rooms: { hall: [0, 0, 4, 4], store: [4, 0, 7, 4] },
  walls: [[0, 0, 7, 0, [[1, 2, 'window']]], [7, 0, 7, 4], [7, 4, 0, 4], [0, 4, 0, 0], [4, 0, 4, 4, [[1.5, 2.5, 'door']]]],
  stops: { hall: { name: 'Hall', x: 2, z: 3, turn: 20 }, door: { x: 2, z: 2, from: 'hall' }, store: { name: 'Store', x: 5.5, z: 2, turn: 90, from: 'door' } },
});

test('every module parses, and only the drawing ones need three.js', () => {
  const needs = [];
  for (const f of readdirSync(KIT).filter(f => /\.m?js$/.test(f))) {
    const r = spawnSync(process.execPath, ['--check', join(KIT, f)], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    if (/from 'three/.test(readFileSync(join(KIT, f), 'utf8'))) needs.push(f);
  }
  assert.deepEqual(needs.sort(), ['far.mjs', 'makers.mjs', 'shell.mjs', 'sky.mjs', 'view.mjs']);
});

test('the kit carries machinery only: no colour but white, and no words from a site', () => {
  for (const f of readdirSync(KIT).filter(f => /\.m?js$/.test(f))) {
    const code = readFileSync(join(KIT, f), 'utf8').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
    const colours = [...code.matchAll(/['"](#[0-9a-f]{3,8})['"]/gi)].map(m => m[1].toLowerCase()).filter(c => !['#fff', '#ffffff'].includes(c));
    assert.deepEqual(colours, f === 'sky.mjs' ? ['#4d483b'] : [], f);      // the dark under the horizon, which a site can set
  }
});

test('sums: ends are still, turns go the short way, a seed repeats, calm arrives at once', () => {
  assert.deepEqual([ss(0, 1, -1), ss(0, 1, .5), ss(0, 1, 2), ease(0), ease(1)], [0, .5, 1, 0, 1]);
  assert.equal(near180(350, 10), -10); assert.equal(near180(-170, 170), 190);
  const a = rng(4), b = rng(4); assert.equal(a(), b());
  assert.equal(follow(5, .016, true), 1);
  const ahead = aim([0, 0, 0], [0, 0, -5]), right = aim([0, 0, 0], [5, 5, 0]); near(ahead.turn, 0); near(right.turn, 90); near(right.tilt, 45);
});

test('the path passes through every key, never overshoots, and carries other numbers', () => {
  const p = makePath([{ at: 0, eye: [0, 10, 50], turn: 350, tilt: 0, lens: 40, hour: 0 }, { at: 1, eye: [0, 2, 20], turn: 10, tilt: 0, lens: 50, hour: .5 }, { at: 2, eye: [0, 2, 10], turn: 10, tilt: 0, lens: 50, hour: 1 }]);
  near(p.at(1).z, 20); near(p.at(1).hour, .5); near(p.at(0).turn, 350); near(p.at(1).turn, 370);
  for (let t = 0; t <= 2; t += .01) { const v = p.at(t); assert.ok(v.y >= 2 - 1e-9 && v.y <= 10 + 1e-9); assert.ok(v.turn >= 350 - 1e-9 && v.turn <= 370 + 1e-9); }
  assert.deepEqual(p.at(9), p.at(2));
  assert.throws(() => makePath([{ at: 0, eye: [0, 0, 0], turn: 0, tilt: 0, lens: 1 }, { at: 1, eye: [0, 0, 0], turn: 0, tilt: 0 }]), /at 1: lens is missing/);
  assert.throws(() => makePath([{ at: 1, eye: [0, 0, 0], turn: 0, tilt: 0 }, { at: 1, eye: [0, 0, 0], turn: 0, tilt: 0 }]), /in order/);
});

test('a flight starts where the camera was, rises over what is between, and lands exactly', () => {
  const f = makeFlight(), from = { x: 0, y: 2, z: 0, turn: 0, tilt: 0, lens: 40 }, to = { x: 100, y: 2, z: 0, turn: 90, tilt: 0, lens: 40 };
  f.start(from, { seconds: 1, over: 30 }); near(f.step(to, 0).x, 0);
  let top = 0; for (let i = 0; i < 49; i++) top = Math.max(top, f.step(to, .02).y);
  assert.ok(top > 29, `rose to ${top}`);
  assert.deepEqual(f.step(to, 1), to); assert.equal(f.flying, false);
  f.start(from, { seconds: 1 }); assert.deepEqual(f.step(to, .01, true), to, 'calm: no travel');
});

test('a solid may be turned', () => {
  const b = { name: 'barn', x: 0, z: 0, w: 10, d: 2, y0: 0, y1: 4, turn: 90 };
  assert.ok(holds(b, 0, 1, 4)); assert.ok(!holds(b, 4, 1, 0)); assert.ok(!holds(b, 0, 9, 4));
  assert.equal(insideOf([b], { x: 0, y: 1, z: 0 }), 'barn'); assert.equal(insideOf([b], { x: 20, y: 1, z: 0 }), null);
});

test('a place looks at its point, and its swing stops before a building', () => {
  const p = { at: [0, 0, 0], distance: 20, turn: 0, rise: 20, lens: 40, near: 15, far: 25, low: 10, high: 40 }, e = eyeAt(p, { turn: 0, rise: 0, distance: 20 });
  near(e.x, 0); near(e.z, 20);
  const east = eyeAt(p, { turn: 90, rise: 0, distance: 20 }); near(east.x, -20); near(aim([east.x, east.y, east.z], p.at).turn, 90);
  const shed = [{ name: 'shed', x: -20, z: 0, w: 8, d: 8, y0: 0, y1: 12 }], swing = safeSwing(p, shed);
  assert.ok(swing > 30 && swing < 80, `swing ${swing}`);
  assert.ok(sweep(p).some(v => insideOf(shed, v, 0)), 'with no limit a drag goes into it');
  assert.ok(!sweep({ ...p, swing }).some(v => insideOf(shed, v, 0)), 'with the limit it never does');
  assert.equal(safeSwing(p, []), Infinity);
  assert.throws(() => makeOrbit({ yard: p }, { solids: [{ name: 'barn', x: 0, z: 20, w: 9, d: 9, y0: 0, y1: 20 }] }), /"yard": the camera starts inside or too near barn/);
});

test('dragging a place follows the hand and stops at its limit', () => {
  const o = makeOrbit({ yard: { at: [0, 0, 0], distance: 20, turn: 0, rise: 20, swing: 30 } });
  o.go('yard'); const x0 = o.step(0, { calm: true }).x;
  o.drag(50, 0); assert.ok(o.step(0, { calm: true }).x < x0, 'drag right, camera goes left');
  o.drag(9999, 0); near(o.step(0, { calm: true }).turn, 30);
  o.zoom(.01); o.step(0, { calm: true }); near(o.view.distance, 12);
  for (let i = 0; i < 4000; i++) { const v = o.step(.05, { idle: 3 }); assert.ok(Math.abs(v.turn) <= 30.01); }
  assert.throws(() => o.go('attic'), /no place called "attic"/);
});

test('a wall is cut at its gaps, on a slant too', () => {
  const p = pieces([0, 0, 6, 8, [[4, 5, 'door']]]);
  assert.deepEqual(p.map(x => x.kind), ['wall', 'door', 'wall']); near(p[1].a[0], 2.4); near(p[1].b[1], 4);
  assert.throws(() => pieces([0, 0, 2, 0, [[1, 3]]]), /off the wall/);
});

test('a good plan has nothing wrong with it; each fault is named', () => {
  assert.deepEqual(checkPlan(plan()), []);
  const bad = (f, re) => { const p = plan(); f(p); const out = checkPlan(p); assert.ok(out.some(x => re.test(x)), `${re} not in ${JSON.stringify(out)}`); };
  bad(p => { p.stops.store.from = 'hall'; }, /^hall to store: walks through wall 4,0,4,4 at /);       // misses the door
  bad(p => { p.walls[4][4][0][2] = 'shut'; }, /door to store: walks through shut in the wall/);
  bad(p => { p.furniture = [[2.6, 1.5, 3.4, 2.5, 'table']]; }, /door to store: walks through table/);
  bad(p => { p.furniture = [[5, 1.5, 6, 2.5, 'crate']]; }, /store: stands in crate/);
  bad(p => { p.stops.hall.from = 'store'; }, /circle/);
  bad(p => { delete p.stops.store.from; }, /no way from "hall" to "store"/);
  bad(p => { p.rooms.loft = [0, 0, 1, 1]; }, /room "loft" has no stop/);
  bad(p => { p.start = 'attic'; }, /start "attic"/);
});

test('the way between rooms goes back to the shared stop and on; the mirrored plan is as good', () => {
  const p = plan(); assert.deepEqual(route(p, 'hall', 'store'), ['door', 'store']); assert.deepEqual(route(p, 'store', 'hall'), ['door', 'hall']); assert.deepEqual(route(p, 'hall', 'hall'), []);
  const m = mirror(p); assert.deepEqual(checkPlan(m), []); assert.equal(m.stops.store.x, -5.5); assert.equal(m.stops.store.turn, -90); assert.deepEqual(checkPlan(mirror(m)), []);
});

test('the drawn plan comes from the same numbers', () => {
  const d = drawPlan(plan()); assert.deepEqual(d.box, [-.4, -.4, 7.8, 4.8]); assert.match(d.walls, /M0 0L1 0/); assert.match(d.glass, /^M1 0L2 0$/); assert.match(d.doors, /^M4 1.5L4 2.5$/); assert.deepEqual(d.rooms[1], { id: 'store', x: 4, y: 0, width: 3, height: 4 });
});

const walkTo = (w, id, touch = () => {}) => { w.go(id); for (let i = 0; i < 3000 && w.moving; i++) { w.step(1 / 60); touch(w.view); } return w; };
test('walking to a room touches no wall on any frame, and arrives facing the right way', () => {
  const p = plan(), arrived = [], w = makeWalk(p, { onArrive: id => arrived.push(id) });
  for (const id of ['store', 'hall', 'store']) { walkTo(w, id, v => assert.ok(!crossed(p, v, v).length, `${id}: ${JSON.stringify(v)}`)); assert.equal(w.at, id); }
  assert.deepEqual(arrived, ['store', 'hall', 'store']); near(near180(w.view.turn, 90), 90, 1);
  w.go('hall'); w.step(.016, { calm: true }); assert.equal(w.moving, false); near(w.view.x, 2);
});
test('keys never walk through a wall, and a tap afterwards still goes by the door', () => {
  const p = plan(), w = makeWalk(p); walkTo(w, 'store'); w.key('up', true);
  for (let i = 0; i < 600; i++) w.step(1 / 60);
  assert.ok(free(p, w.view.x, w.view.z) && w.view.x < 7, JSON.stringify(w.view)); w.key('up', false);
  w.key('left', true); for (let i = 0; i < 60; i++) w.step(1 / 60); w.key('left', false); w.key('up', true); for (let i = 0; i < 90; i++) w.step(1 / 60); w.release();
  walkTo(w, 'hall', v => assert.ok(!crossed(p, v, v, .1).length, JSON.stringify(v))); assert.equal(w.at, 'hall');
});

test('a choice reaches every listener and the form, and a form change comes back', () => {
  const c = makeChoice({ room: 'garden', nights: 2, tea: false }), seen = []; c.on((now, changed) => seen.push([now.nights, changed.length]));
  const fields = { room: { value: '' }, nights: { value: '' }, tea: { type: 'checkbox', checked: true } }; let heard;
  c.fill({ elements: fields, addEventListener: (_, f) => { heard = f; } });
  assert.equal(fields.nights.value, '2'); assert.equal(fields.tea.checked, false);
  c.set({ nights: 3 }); c.set({ nights: 3 }); assert.equal(fields.nights.value, '3'); assert.deepEqual(seen, [[2, 3], [3, 1]]);
  heard({ target: { name: 'nights', value: '5' } }); assert.equal(c.now.nights, 5);
  assert.throws(() => c.set({ view: 'sea' }), /not something the visitor can choose/);
});

test('an open edge stops a walk and the keys, and is flipped with the plan', () => {
  const p = plan(); p.stops.edge = { name: 'Edge', x: 6.5, z: 2, from: 'store' }; assert.deepEqual(checkPlan(p), []);
  p.rails = [[6, 0, 6, 4, 'the deck rail']];
  assert.match(checkPlan(p)[0], /^store to edge: walks through the deck rail/); assert.match(checkPlan(mirror(p))[0], /^store to edge: walks through the deck rail/);
  const w = makeWalk(p); walkTo(w, 'store'); w.key('up', true); for (let i = 0; i < 300; i++) w.step(1 / 60);
  assert.ok(w.view.x < 6, `${w.view.x}`); assert.equal(drawPlan(p).rails, 'M6 0L6 4');
});
test('a walk says where it is going before it arrives', () => {
  const w = makeWalk(plan()); w.go('store'); w.step(1 / 60); assert.deepEqual([w.at, w.to], ['hall', 'store']); walkTo(w, 'store'); assert.equal(w.to, 'store');
});
test('a place has its own numbers on a phone, and can come closer where the first view does not fit', () => {
  const yard = { at: [0, 0, 0], distance: 20, turn: 0, rise: 20, phone: { distance: 34, rise: 30 } };
  assert.equal(makeOrbit({ yard }).places.yard.distance, 20); const small = makeOrbit({ yard }, { phone: true }).places.yard; assert.deepEqual([small.distance, small.rise, small.far], [34, 30, 51]);
  const barn = [{ name: 'barn', x: 0, z: 26, w: 20, d: 8, y0: 0, y1: 30 }], p = { at: [0, 0, 0], distance: 20, turn: 0, rise: 20, high: 30 };
  assert.throws(() => makeOrbit({ p }, { solids: barn }), /inside or too near something/);
  const near = makeOrbit({ p }, { solids: barn, closer: true }).places.p; assert.ok(near.distance < 20 && near.distance >= 8); assert.ok(!sweep(near).some(v => insideOf(barn, v, 0)));
  assert.throws(() => makeOrbit({ p }, { solids: [{ name: 'hill', x: 0, z: 0, w: 90, d: 90, y0: 0, y1: 90 }], closer: true }), /hill/);
});
test('the loader can be put in a page whole: nothing in it ends the script', () => { assert.ok(!/<\/script/i.test(readFileSync(join(KIT, 'load.js'), 'utf8'))); });
test('the page carries the size of its scene, written again after every build', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-stamp-')), page = join(dir, 'index.html');
  try {
    writeFileSync(join(dir, 'scene.js'), 'x'.repeat(1234)); writeFileSync(page, '<p>a</p>\n<section class="a" data-scene="scene.js" id="t">\n<b>b</b>');
    assert.equal(stamp(page), 1234); assert.match(readFileSync(page, 'utf8'), /<section class="a" data-scene="scene.js" data-scene-bytes="1234" id="t">\n<b>b<\/b>/);
    writeFileSync(join(dir, 'scene.js'), 'xy'); stamp(page); assert.match(readFileSync(page, 'utf8'), /data-scene-bytes="2" id="t"/);
    writeFileSync(page, '<p>none</p>'); assert.throws(() => stamp(page), /no element with data-scene/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
