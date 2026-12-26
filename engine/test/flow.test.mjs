import { test } from 'node:test';
import assert from 'node:assert/strict';
import { residual, stepMoves, movingShare, tipTravel, insetBottom, deadStretches, findBoundaries, joinKind, joinLabel, joinSeen, atJoin, settleFrames, flowSvg, FLOW } from '../tools/lib/flow.mjs';

// A synthetic RGBA image, one grey value per row.
function img(rowValues, width = 4, channels = 4) {
  const data = new Uint8Array(width * rowValues.length * channels);
  rowValues.forEach((v, y) => { for (let x = 0; x < width; x++) for (let c = 0; c < channels; c++) data[(y * width + x) * channels + c] = c === 3 ? 255 : v; });
  return { width, height: rowValues.length, channels, data };
}

test('residual is 0 for a still image shifted by exactly the scroll', () => {
  const prev = img([10, 20, 30, 40, 50, 60, 70, 80]);
  const cur = img([30, 40, 50, 60, 70, 80, 90, 100]);
  assert.equal(residual(prev, cur, 2, []), 0);
});

test('residual is large when content moves beyond the scroll', () => {
  const prev = img([10, 20, 30, 40, 50, 60, 70, 80]);
  const cur = img([30, 40, 50, 200, 70, 80, 90, 100]);
  assert.ok(residual(prev, cur, 2, []) > 10);
});

test('ignored rows do not count', () => {
  const prev = img([10, 20, 30, 40, 50, 60, 70, 80]);
  const cur = img([30, 40, 50, 200, 70, 80, 90, 100]);
  assert.equal(residual(prev, cur, 2, [[3, 4]]), 0);
});

test('residual is 0 for rows held still while the page scrolls (a sticky nav, a held pin)', () => {
  // Rows 0-1 are a sticky nav and stay put; rows 2-7 are content that scrolled by 2.
  const prev = img([200, 200, 30, 40, 50, 60, 70, 80]);
  const cur = img([200, 200, 50, 60, 70, 80, 90, 100]);
  assert.equal(residual(prev, cur, 2, []), 0);
  // A whole frame held (a pinned stage) reads 0 too.
  const pin = img([5, 9, 13, 17, 21, 25, 29, 33]);
  assert.equal(residual(pin, pin, 2, []), 0);
});

test('residual still sees a change that is neither the scroll nor held', () => {
  const prev = img([200, 200, 30, 40, 50, 60, 70, 80]);
  const cur = img([200, 120, 50, 60, 70, 80, 90, 100]);    // the nav's second row changed
  assert.ok(residual(prev, cur, 2, []) > 5);
});

test('residual reads RGB images too', () => {
  const prev = img([10, 20, 30, 40], 2, 3), cur = img([20, 30, 40, 50], 2, 3);
  assert.equal(residual(prev, cur, 1, []), 0);
});

test('tipTravel: how far any redrawn thread tip moved on the page since the last step', () => {
  assert.equal(FLOW.THREAD_MIN, 8);
  const t = (tip, state, key = '0:DIV') => ({ key, tip, state });
  // the line was redrawn (its state changed) and its tip moved
  assert.equal(tipTravel([t(1000, 'a')], [t(1040, 'b')]), 40);
  assert.equal(tipTravel([t(1000, 'a')], [t(1003, 'b')]), 3);
  assert.equal(tipTravel([t(1000, 'a'), t(500, 'x', '1:path')], [t(1001, 'b'), t(470, 'y', '1:path')]), 30);
  // the tip moved but the line was not redrawn (a fixed or sticky line carried by the scroll): no travel
  assert.equal(tipTravel([t(1000, 'a')], [t(1040, 'a')]), 0);
  assert.equal(tipTravel([t(1000, 'a'), t(500, 'x', '1:path')], [t(1224, 'a'), t(540, 'y', '1:path')]), 40);
  // no threads, or none on screen at either step: nothing to read
  assert.equal(tipTravel([], []), null);
  assert.equal(tipTravel(undefined, undefined), null);
  assert.equal(tipTravel([null], [t(1040, 'b')]), null);
  // the threads changed between steps (counts differ, or a key differs): 0 for the step
  assert.equal(tipTravel([t(1000, 'a')], [t(1040, 'b'), t(300, 'c', '1:path')]), 0);
  assert.equal(tipTravel([t(1000, 'a', '0:DIV')], [t(1040, 'b', '0:path')]), null);
});

test('stepMoves: the residual, or a thread tip moving THREAD_MIN or more', () => {
  assert.equal(stepMoves({ residual: 2 }), true);
  assert.equal(stepMoves({ residual: 0.1 }), false);
  assert.equal(stepMoves({ residual: 0.1, thread: 40 }), true);
  assert.equal(stepMoves({ residual: 0.1, thread: 3 }), false);
  assert.equal(stepMoves({ residual: 0.1, thread: null }), false);
  assert.equal(stepMoves({ residual: 3, thread: null }, 4), false);
  const s = [0, 100, 200, 300, 400, 500].map((y) => ({ y, residual: 0.1, thread: 40 }));
  assert.deepEqual(deadStretches(s, { threshold: 2, minPx: 300 }), []);
});

test('movingShare: the share of scroll that moves, with and without the thread', () => {
  // a page whose only motion is a thread: all of it moves with the thread, none without
  const line = [0, 1, 2, 3].map(() => ({ dy: 225, residual: 0.1, thread: 225 }));
  assert.deepEqual(movingShare(line), { pct: 100, frame: 0, threaded: true });
  // the residual counts in both; a thread step counts only in pct
  const mixed = [{ dy: 100, residual: 3, thread: 0 }, { dy: 100, residual: 0.1, thread: 40 }, { dy: 200, residual: 0.1, thread: 0 }];
  assert.deepEqual(movingShare(mixed), { pct: 50, frame: 25, threaded: true });
  // no thread on the page: the two shares are one number
  const plain = [{ dy: 100, residual: 3, thread: null }, { dy: 300, residual: 0.1, thread: null }];
  assert.deepEqual(movingShare(plain), { pct: 25, frame: 25, threaded: false });
  assert.deepEqual(movingShare([]), { pct: 0, frame: 0, threaded: false });
});

test('insetBottom: the bottom inset of a computed clip-path in px, 0 for none', () => {
  assert.equal(insetBottom('none', 400), 0);
  assert.equal(insetBottom('inset(0px 0px 40% 0px)', 400), 160);
  assert.equal(insetBottom('inset(0px 0px 25px)', 400), 25);
  assert.equal(insetBottom('inset(10px 5px)', 400), 10);
  assert.equal(insetBottom('inset(12%)', 400), 48);
  assert.equal(insetBottom('inset(0px 0px 10% 0px round 4px)', 400), 40);
  assert.equal(insetBottom('circle(50%)', 400), 0);
});

const run = (ys, r) => ys.map((y) => ({ y, residual: r }));
test('deadStretches finds a run of low samples longer than minPx', () => {
  const s = [...run([0, 100], 5), ...run([200, 300, 400, 500, 600], 0.1), ...run([700], 5)];
  assert.deepEqual(deadStretches(s, { threshold: 2, minPx: 300 }), [{ from: 200, to: 600 }]);
});
test('deadStretches ignores a run shorter than minPx', () => {
  const s = [...run([0, 100], 5), ...run([200, 300], 0.1), ...run([400, 500], 5)];
  assert.deepEqual(deadStretches(s, { threshold: 2, minPx: 300 }), []);
});
test('deadStretches returns [] for a page shorter than one viewport', () => {
  assert.deepEqual(deadStretches(run([0, 100, 200], 0), { threshold: 2, minPx: 600 }), []);
  assert.deepEqual(deadStretches([], { threshold: 2, minPx: 600 }), []);
  assert.deepEqual(deadStretches(run([0], 0), { threshold: 2, minPx: 600 }), []);
});

test('findBoundaries returns one join per neighbouring pair and [] for zero or one section', () => {
  const a = { id: 'a', top: 0, bottom: 100, ground: '#fff' }, b = { id: 'b', top: 100, bottom: 200, ground: '#fff' }, c = { id: 'c', top: 200, bottom: 300, ground: '#000' };
  assert.deepEqual(findBoundaries([]), []);
  assert.deepEqual(findBoundaries([a]), []);
  const j = findBoundaries([a, b, c]);
  assert.equal(j.length, 2);
  assert.deepEqual(j[0], { above: a, below: b, y: 100, sameGround: true });
  assert.equal(j[1].sameGround, false);
  assert.equal(j[1].y, 200);
});

test('joinKind reports the still part and the moving part separately', () => {
  assert.deepEqual(joinKind({ sameGround: true, straddles: true, residualAt: 9 }, 2), { still: 'overlap', moving: 'moving' });
  assert.deepEqual(joinKind({ sameGround: true, straddles: false, residualAt: 9 }, 2), { still: 'shared ground', moving: 'moving' });
  assert.deepEqual(joinKind({ sameGround: true, straddles: false, residualAt: 1 }, 2), { still: 'shared ground', moving: 'still' });
  assert.deepEqual(joinKind({ sameGround: false, straddles: true, residualAt: 0 }, 2), { still: 'overlap', moving: 'still' });
  assert.deepEqual(joinKind({ sameGround: false, straddles: false, residualAt: 9 }, 2), { still: 'none', moving: 'moving' });
  assert.deepEqual(joinKind({ sameGround: false, straddles: false, residualAt: 1 }, 2), { still: 'none', moving: 'still' });
  assert.deepEqual(joinKind({ sameGround: true, straddles: false, residualAt: null }, 2), { still: 'shared ground', moving: 'not measured' });
});

test('joinKind with a probe: residual alone, a seen change or travel of RISE_MIN alone each read moving', () => {
  const q = (o) => ({ seen: [], travel: 0, edge: null, ...o });
  // residual alone
  assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: 3, probe: q(), vh: 900 }, 2).moving, 'moving');
  // geometry travel of 10% of vh alone
  assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: 0.2, probe: q({ travel: 90 }), vh: 900 }, 2).moving, 'moving');
  // a seen scale, clip or held alone
  for (const what of ['scale', 'clip', 'held'])
    assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: 0.2, probe: q({ seen: [what] }), vh: 900 }, 2).moving, 'moving');
  // travel under 10%, nothing seen, residual low: still
  assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: 0.2, probe: q({ travel: 72 }), vh: 900 }, 2).moving, 'still');
  // a ground that differs at rest is the still part of the join, not motion: a hard join stays still
  assert.equal(joinKind({ sameGround: false, straddles: false, residualAt: 0, probe: q({ seen: ['ground'] }), vh: 900 }, 2).moving, 'still');
  // no residual measured and no probe: not measured (unchanged)
  assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: null, probe: null, vh: 900 }, 2).moving, 'not measured');
  assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: null }, 2).moving, 'not measured');
  // no residual measured, but the probe sees a change: moving
  assert.equal(joinKind({ sameGround: true, straddles: false, residualAt: null, probe: q({ seen: ['scale'] }), vh: 900 }, 2).moving, 'moving');
});

test('joinLabel writes "<still>, <moving>", and "not measured" for a join with no still part and no measure', () => {
  assert.equal(joinLabel({ still: 'shared ground', moving: 'still' }), 'shared ground, still');
  assert.equal(joinLabel({ still: 'none', moving: 'moving' }), 'none, moving');
  assert.equal(joinLabel({ still: 'overlap', moving: 'not measured' }), 'overlap, not measured');
  assert.equal(joinLabel({ still: 'none', moving: 'not measured' }), 'not measured');
  assert.equal(joinLabel(undefined), '');
});

test('atJoin: the edge is between 30% and 100% of the viewport height', () => {
  assert.equal(atJoin(1000, 1000 - 270, 900), true);     // 30%
  assert.equal(atJoin(1000, 1000 - 720, 900), true);     // 80%
  assert.equal(atJoin(1000, 1000 - 800, 900), true);     // 89%
  assert.equal(atJoin(1000, 1000 - 200, 900), false);    // 22%: too near the top
  assert.equal(atJoin(1000, 1000 - 910, 900), false);    // 101%: below the screen
  assert.equal(atJoin(1000, 1200, 900), false);          // above the screen
});

test('atJoin covers the foot of the screen to 30%', () => {
  assert.equal(atJoin(950, 0, 1000), true);              // 95%: a quiet join finishing at 40-50% is read while it moves
  assert.equal(atJoin(1000, 0, 1000), true);             // the foot itself
});

test('settleFrames counts frames until the position is at rest', () => {
  assert.equal(settleFrames([0, 50, 75, 88, 94, 97, 99, 100, 100]), 7);
  assert.equal(settleFrames([100, 100, 100]), 0);
  assert.equal(settleFrames([]), 0);
});

test('flowSvg returns an <svg> with one tick per boundary', () => {
  const samples = run([0, 100, 200, 300], 3);
  const b = [{ above: {}, below: { id: 'x<y' }, y: 100, sameGround: false, kind: { still: 'none', moving: 'still' } },
    { above: {}, below: {}, y: 250, sameGround: true, kind: { still: 'shared ground', moving: 'moving' } }];
  const svg = flowSvg(samples, [{ from: 100, to: 200 }], b, 300);
  assert.match(svg, /^<svg[\s\S]*<\/svg>$/);
  assert.equal((svg.match(/class="tick"/g) || []).length, 2);
  assert.ok(!svg.includes('x<y'));
  assert.ok(svg.includes('none, still'));
  assert.ok(svg.includes('shared ground, moving'));
});

test('FLOW constants', () => {
  assert.equal(FLOW.DEAD_MIN_VIEWPORTS, 0.75);
  assert.equal(FLOW.GLIDE_MIN_FRAMES, 6);
  assert.equal(FLOW.RESIDUAL_MIN, 2);
  assert.equal(FLOW.JOIN_FROM, 0.3);
  assert.equal(FLOW.JOIN_TO, 1);
  assert.equal(FLOW.RISE_MIN, 0.1);
  assert.equal(FLOW.SEEN_SCALE, 0.03);
  assert.equal(FLOW.HELD, 0.25);
  assert.equal(FLOW.SEEN_MIN, 2);
});

// flowJoinState readings: y is scrollY; above and below list large blocks (k, dy, top, ratio, w, clip).
const block = (o = {}) => ({ k: 1, dy: 0, top: 0, ratio: 1, w: 1000, clip: 'none', ...o });
const state = (y, o = {}) => ({ y, aboveTop: -y, ground: 'rgb(1, 2, 3)', above: [block({ top: -y })], below: [block({ top: 2000 - y })], ...o });
const shared = { sameGround: true };

test('joinSeen: a block that only rises is quiet, with its travel', () => {
  const s = state(0, { below: [block({ dy: 72, top: 2072 })] }), m = state(400), e = state(700);
  assert.deepEqual(joinSeen(shared, s, m, e, 900), { seen: [], travel: 72, edge: null });
});

test('joinSeen: a ground change, a scale, a clip and a held block are each seen', () => {
  const s = state(0), m = state(400), e = state(700);
  assert.deepEqual(joinSeen({ sameGround: false }, s, m, e, 900).seen, ['ground']);
  assert.deepEqual(joinSeen(shared, s, m, { ...e, ground: 'rgb(9, 9, 9)' }, 900).seen, ['ground']);
  assert.deepEqual(joinSeen(shared, { ...s, below: [block({ ratio: 0.94 })] }, m, e, 900).seen, ['scale']);
  assert.deepEqual(joinSeen(shared, { ...s, below: [block({ w: 880 })] }, m, e, 900).seen, ['scale']);
  assert.deepEqual(joinSeen(shared, { ...s, below: [block({ clip: 'inset(40px round 24px)' })] }, m, e, 900).seen, ['clip']);
  assert.deepEqual(joinSeen(shared, s, { ...m, aboveTop: 0 }, { ...e, aboveTop: 0 }, 900).seen, ['held']);
  assert.deepEqual(joinSeen(shared, s, { ...m, below: [block({ top: 300 })] }, { ...e, below: [block({ top: 300 })] }, 900).seen, ['held']);
});

test('joinSeen: edge is read only for a held join: false for a same-ground cover with no edge, true with one or a ground change', () => {
  const s = state(0), m = state(400, { aboveTop: 0 }), e = state(700, { aboveTop: 0 });
  assert.equal(joinSeen(shared, s, m, e, 900).edge, false);
  assert.equal(joinSeen(shared, s, { ...m, edge: false }, e, 900).edge, false);
  assert.equal(joinSeen(shared, s, { ...m, edge: true }, e, 900).edge, true);
  assert.equal(joinSeen({ sameGround: false }, s, m, e, 900).edge, true);
  assert.equal(joinSeen(shared, s, { ...m, edge: true }, { ...e, aboveTop: -700 }, 900).edge, null);   // not held
});

test('joinSeen: a small scale change is not seen, and blocks are matched by k', () => {
  const s = state(0, { below: [block({ ratio: 0.99 }), block({ k: 2, ratio: 0.5 })] }), m = state(400), e = state(700);
  assert.deepEqual(joinSeen(shared, s, m, e, 900).seen, []);
});
