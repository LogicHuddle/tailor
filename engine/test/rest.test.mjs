// When a 3D scene draws (rest.mjs, pin.mjs): the sums, with a clock of their own. In a real browser: load.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCadence, makeRest } from '../kit/place/rest.mjs';
import { ownNormals } from '../kit/place/maths.mjs';
import { restProblems } from '../tools/tour.mjs';

// Frames pass at once, on a made-up clock.
function run(rest, state, seconds, { hz = 60, numbers = () => [0], each = () => {} } = {}) {
  let n = 0; const end = state.t + seconds * 1000;
  while (state.t < end - 1e-6) { state.t += 1000 / hz; each(state.t); if (rest.due(numbers(state.t))) { rest.drew(); n++; } }
  return n;
}
const fresh = (o = {}) => { const s = { t: 0 }, rest = makeRest({ now: () => s.t, page: undefined, ...o }); run(rest, s, 2); return [rest, s]; };

test('at rest: no draw at all, and one for each thing asked for', () => {
  const [rest, s] = fresh(); assert.equal(run(rest, s, 10), 0);
  rest.ask(); rest.ask(); assert.equal(run(rest, s, 1), 1);
  rest.ask(.5); const n = run(rest, s, 2); assert.ok(n >= 29 && n <= 32, `${n}`);
  let x = 0; assert.equal(run(rest, s, 1, { numbers: () => [x = 1] }), 1, 'a camera that jumped is drawn once');
  assert.equal(run(rest, s, 1, { numbers: () => [1, 2] }), 1, 'as is another list of numbers'); assert.equal(x, 1);
});
test('easing is drawn to its end, however slow it gets', () => {
  const [rest, s] = fresh(); let x = 0, shown = 0;
  while (s.t < 12000) { s.t += 1000 / 60; x += (1 - x) * .05; if (rest.due([x])) { shown = x; rest.drew(); } }
  assert.ok(Math.abs(shown - 1) < 1e-4, `${shown}`); assert.equal(run(rest, s, 2, { numbers: () => [x] }), 0);
});
test('what moves by itself: about 30 a second, until nobody has touched the page for a while', () => {
  const [rest, s] = fresh({ tires: 20 }); rest.moves(true); assert.equal(rest.moving, true);
  const a = run(rest, s, 10); assert.ok(a >= 280 && a <= 310, `${a}`); const b = run(rest, s, 5, { hz: 120 }); assert.ok(b >= 140 && b <= 155, `${b}`);
  run(rest, s, 5); assert.equal(rest.asleep, true); assert.equal(rest.moving, false); assert.equal(run(rest, s, 10), 0);
  s.t += 4000; assert.ok(run(rest, s, 1) >= 28, 'back from another tab, it moves again');
  const [never, t] = fresh({ tires: 0 }); never.moves(true); run(never, t, 100); assert.equal(never.asleep, false); never.moves(false); run(never, t, .1); assert.equal(run(never, t, 1), 0);
});
test('frames that stopped coming, as off the screen: one draw on the way back', () => {
  const [rest, s] = fresh(); s.t += 3000; assert.equal(run(rest, s, 1), 1); assert.equal(run(rest, s, 1), 0);
});
test('only a frame that follows a drawn one says how fast the device is', () => {
  const [rest, s] = fresh(), frame = (ask, ms = 40) => { s.t += ms; if (ask) rest.ask(); const first = rest.worked, due = rest.due([0]), then = rest.worked; if (due) rest.drew(); assert.equal(first, then, 'the same before and after due()'); return first; };
  assert.equal(frame(false), false); assert.equal(frame(true), false, 'the long gap before it was rest'); assert.equal(frame(true), true); assert.equal(frame(false), true); assert.equal(frame(false), false);
});
test('the cap: an even step on a fast screen, every frame on an ordinary or a slow one', () => {
  const at = hz => { const c = makeCadence(), steps = []; let last = null; for (let i = 0; i < hz * 3; i++) if (c.due(i * 1000 / hz) && i > hz) { if (last !== null) steps.push(i - last); last = i; } assert.equal(new Set(steps).size, 1, `${hz}: even`); return hz / steps[0]; };
  assert.deepEqual([24, 30, 60, 75, 120, 144, 165, 240].map(hz => Math.round(at(hz))), [24, 30, 60, 75, 60, 72, 55, 60]);
  const c = makeCadence(); let t = 0; for (let i = 0; i < 60; i++) c.due(t += i % 9 ? 1000 / 60 : 60); assert.equal(c.due(t += 16.7), true, 'late frames change nothing');
});
test('leaves: normals of their own are told from a shape\'s own, whichever way the faces are wound', () => {
  const quad = [0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0], index = [0, 1, 2, 0, 2, 3], all = n => [n, n, n, n].flat();
  assert.equal(ownNormals(quad, all([0, 0, 1]), index), false); assert.equal(ownNormals(quad, all([0, 0, -1]), index), false);
  assert.equal(ownNormals(quad, all([.3, 0, .95]), index), false, 'a little rounded is still the shape\'s own');
  assert.equal(ownNormals(quad, all([.6, .8, 0]), index), true); assert.equal(ownNormals(index.flatMap(i => quad.slice(i * 3, i * 3 + 3)), index.flatMap(() => [0, 1, 0])), true, 'with no index');
  assert.equal(ownNormals([0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1]), false, 'no size, no answer');
});
test('the tour tool: a view drawn all the time is a warning, unless it moves or the camera turns', () => {
  const v = (draws, o = {}) => ({ draws, frames: 60, moving: false, turning: false, ...o });
  assert.deepEqual(restProblems({}, 'x'), { warnings: [], notes: [] }); assert.deepEqual(restProblems({ a: v(0), b: v(2) }, 'x').warnings, []);
  assert.deepEqual(restProblems({ a: v(30, { moving: true }), b: v(60, { turning: true }) }, 'x').warnings, []);
  const r = restProblems({ a: v(60), b: v(0) }, '800x600'); assert.match(r.warnings[0], /^rest \(800x600\): 1 of 2 views are drawn 60 times a second with nothing changing \(a\)/); assert.match(r.notes[0], /0 to 60 draws a second/);
  assert.equal(restProblems({ a: { ...v(9), frames: 10 } }, 'x').warnings.length, 1, 'on a slow machine too');
});
