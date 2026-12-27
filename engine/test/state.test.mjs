import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { STEPS, FAST_STEPS, FAST_BOXES, FAST_TOTAL, BOXES, STILL_OPTIONS_BOX, boxOf, readState, markStarted, markDone, markBuilt, markRound, setSections, nextStep, modeOf, setMode, FORMATS, formatOf, setFormat, markMoment, timings, carryDraft, markImproved, draftOf, KEPT_SKIPS } from '../tools/state.mjs';

const site = () => mkdtempSync(join(tmpdir(), 'state-'));
const upTo = (dir, last) => {
  for (const s of STEPS) {
    if (s === last) break;
    markDone(dir, s, s === 'plan' ? { sections: 5 } : undefined);
  }
};

test('an empty or missing folder gives collect', () => {
  assert.deepEqual(nextStep(site()), { step: 'collect' });
  assert.deepEqual(nextStep(join(site(), 'nope')), { step: 'collect' });
});

test('steps resume in order', () => {
  const d = site();
  markDone(d, 'collect');
  markDone(d, 'why');
  assert.equal(nextStep(d).step, 'concept');
});

test('markDone out of order throws; plan needs a section count', () => {
  const d = site();
  assert.throws(() => markDone(d, 'concept'), /collect/);
  assert.throws(() => markDone(d, 'nonsense'), /unknown/i);
  upTo(d, 'plan');
  assert.throws(() => markDone(d, 'plan'), /sections/);
  assert.throws(() => markDone(d, 'plan', { sections: 0 }), /sections/);
});

test('plan then sections 1-2 of 5 built gives build section 3', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 5 });
  markDone(d, 'plan-critique');
  markBuilt(d, 2);
  assert.deepEqual(nextStep(d), { step: 'build', section: 3, sections: 5 });
});

test('build: next gives the first unbuilt section and the total, no tries', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 10 });
  markDone(d, 'plan-critique');
  assert.deepEqual(nextStep(d), { step: 'build', section: 1, sections: 10 });
  markBuilt(d, 4);
  assert.deepEqual(nextStep(d), { step: 'build', section: 5, sections: 10 });
});

test('built up to the last section finishes the build', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 10 });
  markDone(d, 'plan-critique');
  markBuilt(d, 10);
  assert.equal(nextStep(d).step, 'polish');
  assert.ok(readState(d).steps.build.done);
});

test('built refuses n outside 1..total and going backwards', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 10 });
  markDone(d, 'plan-critique');
  assert.throws(() => markBuilt(d, 0), /section 0 is not in 1\.\.10/);
  assert.throws(() => markBuilt(d, 11), /section 11 is not in 1\.\.10/);
  markBuilt(d, 6);
  assert.throws(() => markBuilt(d, 3), /already built to 6/);
});

test('an old state with passed and flagged sections resumes after them', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 5 });
  markDone(d, 'plan-critique');
  const s = readState(d);
  s.build.sections = [{ n: 1, passed: true, tries: 2 }, { n: 2, flagged: true, tries: 3 }];
  writeFileSync(join(d, 'state.json'), JSON.stringify(s));
  assert.deepEqual(nextStep(d), { step: 'build', section: 3, sections: 5 });
});

test('polish round 2 with no score gain goes to review', () => {
  const d = site();
  upTo(d, 'polish');
  assert.deepEqual(nextStep(d), { step: 'polish', round: 1, room: true });
  markRound(d, 1, { score: 8 });
  assert.deepEqual(nextStep(d), { step: 'polish', round: 2, room: true });
  markRound(d, 2, { score: 8 });
  assert.equal(nextStep(d).step, 'review');
});

test('polish continues on gain, stops after round 3 or when passed', () => {
  const d = site();
  upTo(d, 'polish');
  markRound(d, 1, { score: 6 });
  markRound(d, 2, { score: 8 });
  assert.deepEqual(nextStep(d), { step: 'polish', round: 3, room: true });
  markRound(d, 3, { score: 9 });
  assert.equal(nextStep(d).step, 'review');
  const e = site();
  upTo(e, 'polish');
  markRound(e, 1, { score: 11, passed: true });
  assert.equal(nextStep(e).step, 'review');
});

test('polish continues when the score is flat but reviewer blocking findings dropped', () => {
  const d = site();
  upTo(d, 'polish');
  markRound(d, 1, { score: 10, blocking: 2 });
  markRound(d, 2, { score: 10, blocking: 0 });
  assert.deepEqual(nextStep(d), { step: 'polish', round: 3, room: true });
  assert.equal(readState(d).polish.rounds[1].blocking, 0);
  markRound(d, 3, { score: 10, blocking: 0 });
  assert.equal(nextStep(d).step, 'review');
});

test('polish stops on no gain when score and blocking both fail to improve', () => {
  const d = site();
  upTo(d, 'polish');
  markRound(d, 1, { score: 9, blocking: 1 });
  markRound(d, 2, { score: 9, blocking: 1 });
  assert.equal(nextStep(d).step, 'review');
});

test('round refuses a negative blocking count', () => {
  const d = site();
  upTo(d, 'polish');
  assert.throws(() => markRound(d, 1, { score: 8, blocking: -1 }), /blocking/);
  assert.throws(() => markRound(d, 1, { score: 8, blocking: 1.5 }), /blocking/);
});

test('nextStep records started once; overTime when past the box', () => {
  const d = site();
  const t0 = new Date('2026-12-12T10:00:00Z');
  const gone = join(d, 'nope');
  nextStep(gone, { now: t0 });
  assert.equal(existsSync(gone), false, 'missing folder is not created');
  markDone(d, 'collect');
  const r = nextStep(d, { now: t0 });
  assert.equal(r.overTime, undefined);
  const started = readState(d).steps.why.started;
  nextStep(d, { now: new Date(t0.getTime() + 1000) });
  assert.equal(readState(d).steps.why.started, started);
  const late = new Date(Date.parse(started) + (BOXES.why + 1) * 60000);
  assert.equal(nextStep(d, { now: late }).overTime, true);
});

test('pick has no time box', () => {
  assert.equal(BOXES.pick, undefined);
});

test('state.json is written atomically and a corrupt one is an error', () => {
  const d = site();
  markStarted(d, 'collect');
  assert.deepEqual(readdirSync(d), ['state.json']);
  writeFileSync(join(d, 'state.json'), '{ not json');
  assert.throws(() => readState(d), /state\.json/);
  assert.throws(() => nextStep(d), /state\.json/);
});

test('setSections changes the count without touching the plan timestamps', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 5 });
  const before = readState(d).steps.plan;
  setSections(d, 7);
  const after = readState(d).steps.plan;
  assert.equal(after.detail.sections, 7);
  assert.equal(after.started, before.started);
  assert.equal(after.done, before.done);
  markDone(d, 'plan-critique');
  assert.equal(nextStep(d).step, 'build');
});

test('setSections refuses bad counts, a missing plan and a started build', () => {
  const d = site();
  assert.throws(() => setSections(d, 4), /plan/);
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 5 });
  assert.throws(() => setSections(d, 0), /N|section/i);
  assert.throws(() => setSections(d, 2.5), /N|section/i);
  markBuilt(d, 1);
  assert.throws(() => setSections(d, 6), /build/);
  assert.equal(readState(d).steps.plan.detail.sections, 5);
});

test('the CLI sections command sets the count and the usage lists it', () => {
  const d = site();
  upTo(d, 'plan');
  markDone(d, 'plan', { sections: 5 });
  const bin = new URL('../tools/state.mjs', import.meta.url).pathname;
  const r = spawnSync(process.execPath, [bin, 'sections', d, '6'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.equal(readState(d).steps.plan.detail.sections, 6);
  const u = spawnSync(process.execPath, [bin], { encoding: 'utf8' });
  assert.match(u.stderr, /sections/);
});

test('a site with no mode is full and finishes as before', () => {
  const d = site();
  upTo(d, 'present');
  markDone(d, 'present');
  assert.deepEqual(nextStep(d), { step: 'done' });
  assert.equal(modeOf(d), 'full');
});

test('think-paper stops after directions-critique', () => {
  const d = site();
  setMode(d, 'think-paper');
  upTo(d, 'tokens');
  assert.deepEqual(nextStep(d), { step: 'done', stoppedAt: 'directions-critique', mode: 'think-paper' });
  assert.equal(readState(d).steps.tokens, undefined);
});

test('think-quick and think stop after options', () => {
  for (const mode of ['think-quick', 'think']) {
    const d = site();
    setMode(d, mode);
    upTo(d, 'pick');
    assert.deepEqual(nextStep(d), { step: 'done', stoppedAt: 'options', mode });
  }
});

test('a think mode refuses steps past its stop', () => {
  const d = site();
  setMode(d, 'think-paper');
  upTo(d, 'tokens');
  assert.throws(() => markDone(d, 'tokens'), /think-paper/);
});

test('setMode on a new folder writes state.json', () => {
  const d = join(site(), 'fresh');
  setMode(d, 'think-quick');
  assert.equal(readState(d).mode, 'think-quick');
});

test('modes go up only', () => {
  const d = site();
  setMode(d, 'think');
  assert.throws(() => setMode(d, 'think-quick'), /up only/);
  assert.throws(() => setMode(d, 'nonsense'), /unknown mode/);
});

test('paper to quick carries on at tokens', () => {
  const d = site();
  setMode(d, 'think-paper');
  upTo(d, 'tokens');
  setMode(d, 'think-quick');
  assert.equal(nextStep(d).step, 'tokens');
});

test('quick to think clears options: think rebuilds them live and measured', () => {
  const d = site();
  setMode(d, 'think-quick');
  upTo(d, 'options');
  markDone(d, 'options', { measured: false });
  setMode(d, 'think');
  assert.equal(nextStep(d).step, 'options');
  assert.ok(readState(d).steps.tokens.done);
});

test('quick to full keeps the stills and goes straight to the pick', () => {
  const d = site();
  setMode(d, 'think-quick');
  upTo(d, 'options');
  markDone(d, 'options', { measured: false });
  setMode(d, 'full');
  assert.equal(nextStep(d).step, 'pick');
  assert.deepEqual(readState(d).steps.options.detail, { measured: false });
});

test('prove comes after pick and before plan', () => {
  assert.deepEqual(STEPS.slice(STEPS.indexOf('pick'), STEPS.indexOf('plan') + 1), ['pick', 'prove', 'plan']);
  const d = site();
  upTo(d, 'prove');
  assert.equal(nextStep(d).step, 'prove');
  assert.throws(() => markDone(d, 'plan', { sections: 5 }), /prove is not done/);
  markDone(d, 'prove');
  assert.equal(nextStep(d).step, 'plan');
});

test('a run that finished plan before prove existed does not go back to prove', () => {
  const d = site();
  const steps = {};
  for (const st of ['collect', 'why', 'concept', 'directions-critique', 'tokens', 'options', 'pick', 'plan'])
    steps[st] = { started: '2026-12-01T00:00:00.000Z', done: '2026-12-01T00:01:00.000Z', ...(st === 'plan' && { detail: { sections: 4 } }) };
  writeFileSync(join(d, 'state.json'), JSON.stringify({ version: 1, steps, build: { sections: [] }, polish: { rounds: [] } }));
  assert.equal(nextStep(d).step, 'plan-critique');
  markDone(d, 'plan-critique');
  assert.equal(nextStep(d).step, 'build');
});

test('time boxes: prove 8; options 15 for stills (full, think-quick), 40 live (think)', () => {
  assert.equal(BOXES.prove, 8);
  assert.equal(STILL_OPTIONS_BOX, 15);
  assert.equal(boxOf('options', 'full'), 15);
  assert.equal(boxOf('options', 'think-quick'), 15);
  assert.equal(boxOf('options', 'think'), 40);
  assert.equal(boxOf('prove', 'full'), 8);
  assert.equal(boxOf('pick', 'full'), undefined);
});

test('a full run is over time on options after 15 minutes, a think run after 40', () => {
  for (const [mode, box] of [['full', 15], ['think', 40]]) {
    const d = site();
    setMode(d, mode);
    upTo(d, 'options');
    const t0 = new Date('2026-12-16T10:00:00Z');
    nextStep(d, { now: t0 });
    assert.equal(nextStep(d, { now: new Date(t0.getTime() + (box - 1) * 60000) }).overTime, undefined, mode);
    assert.equal(nextStep(d, { now: new Date(t0.getTime() + (box + 1) * 60000) }).overTime, true, mode);
  }
});

test('think to full carries on at pick', () => {
  const d = site();
  setMode(d, 'think');
  upTo(d, 'pick');
  setMode(d, 'full');
  assert.equal(nextStep(d).step, 'pick');
});

test('the CLI mode command', () => {
  const d = site();
  const bin = new URL('../tools/state.mjs', import.meta.url).pathname;
  const r = spawnSync(process.execPath, [bin, 'mode', d, 'think-paper'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.equal(readState(d).mode, 'think-paper');
  const u = spawnSync(process.execPath, [bin], { encoding: 'utf8' });
  assert.match(u.stderr, /mode/);
});

test('a started run with no mode is full and cannot go down', () => {
  const d = site();
  markDone(d, 'collect');
  assert.throws(() => setMode(d, 'think-paper'), /up only/);
});

test('an unknown stored mode is a clear error', () => {
  const d = site();
  writeFileSync(join(d, 'state.json'), JSON.stringify({ mode: 'weird' }));
  assert.throws(() => modeOf(d), /unknown mode in state\.json: weird/);
});

test('a single run skips export', () => {
  const d = site();
  upTo(d, 'present');
  assert.equal(formatOf(d), 'single');
  assert.equal(nextStep(d).step, 'present');
});

test('an astro run does export before present', () => {
  const d = site();
  setFormat(d, 'astro');
  upTo(d, 'export');
  assert.equal(nextStep(d).step, 'export');
  assert.throws(() => markDone(d, 'present'), /export is not done/);
});

test('a finished run that takes a format goes to export', () => {
  const d = site();
  upTo(d, 'present');
  markDone(d, 'present');
  assert.equal(nextStep(d).step, 'done');
  setFormat(d, 'next');
  assert.equal(nextStep(d).step, 'export');
  markDone(d, 'export');
  assert.equal(nextStep(d).step, 'done');
});

test('changing the format runs the export again', () => {
  const d = site();
  setFormat(d, 'astro');
  upTo(d, 'export');
  markDone(d, 'export');
  assert.equal(nextStep(d).step, 'present');
  setFormat(d, 'html');
  assert.equal(nextStep(d).step, 'export');
});

test('unknown format throws', () => {
  assert.deepEqual(FORMATS, ['single', 'html', 'astro', 'next']);
  assert.throws(() => setFormat(site(), 'pdf'), /unknown format: pdf/);
});

test('export has a 30 minute box', () => {
  assert.equal(boxOf('export'), 30);
});

test('time boxes follow the speed budget', () => {
  assert.equal(BOXES.build, 20);
  assert.equal(BOXES.polish, 35);
  assert.equal(BOXES.prove, 8);
  assert.equal(BOXES.review, 10);
});

test('polish says whether a round still fits', () => {
  const d = site();
  upTo(d, 'polish');
  const t0 = new Date('2026-12-23T10:00:00Z');
  nextStep(d, { now: t0 });
  assert.equal(nextStep(d, { now: new Date(t0.getTime() + 20 * 60000) }).room, true);
  assert.equal(nextStep(d, { now: new Date(t0.getTime() + 25 * 60000) }).room, false);
  assert.equal(nextStep(d, { now: new Date(t0.getTime() + 40 * 60000) }).room, false);
});

const at = (t0, m) => new Date(t0.getTime() + m * 60000);

test('marks and times', () => {
  const d = site();
  const t0 = new Date('2026-12-23T10:00:00Z');
  markStarted(d, 'collect', t0);
  for (const st of ['collect', 'why', 'concept', 'directions-critique', 'tokens', 'options']) markDone(d, st, undefined, at(t0, 1));
  markDone(d, 'pick', undefined, at(t0, 10));
  markDone(d, 'prove', undefined, at(t0, 14));
  markMoment(d, 'builder back', at(t0, 12));
  const t = timings(d);
  assert.deepEqual(t.steps.find(x => x.step === 'prove'), { step: 'prove', minutes: 4 });
  assert.equal(t.pickWait, 9);
  assert.equal(t.total, 5);
  assert.equal(t.marks[0].label, 'builder back');
  assert.equal(t.marks[0].minutes, 12);
});

test('cli times prints the total', () => {
  const d = site();
  markDone(d, 'collect');
  const bin = new URL('../tools/state.mjs', import.meta.url).pathname;
  const m = spawnSync(process.execPath, [bin, 'mark', d, 'first look'], { encoding: 'utf8' });
  assert.equal(m.status, 0);
  const r = spawnSync(process.execPath, [bin, 'times', d], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /total \(without the pick\): \d+ min/);
  assert.match(r.stdout, /first look/);
});

test('cli times keeps a long label apart from its time', () => {
  const d = site();
  markDone(d, 'collect');
  const bin = new URL('../tools/state.mjs', import.meta.url).pathname;
  const label = 'a mark label that is far longer than twenty-two';
  assert.equal(spawnSync(process.execPath, [bin, 'mark', d, label], { encoding: 'utf8' }).status, 0);
  const out = spawnSync(process.execPath, [bin, 'times', d], { encoding: 'utf8' }).stdout;
  assert.match(out, new RegExp(`${label}  +at \\d+ min`));
  assert.match(out, /^collect {2,}\d+ min/m);
});

test('time boxes: prove and both critiques are 8 minutes', () => {
  for (const s of ['directions-critique', 'plan-critique', 'prove']) assert.equal(BOXES[s], 8, s);
});

const fastUpTo = (dir, last) => {
  for (const s of FAST_STEPS) {
    if (s === last) break;
    markDone(dir, s, s === 'plan' ? { sections: 4 } : undefined);
  }
};
const fastRun = () => { const d = site(); setMode(d, 'fast'); return d; };

test('fast: steps run collect, why, concept, tokens, plan, build, review', () => {
  const d = fastRun();
  const seen = [];
  for (let r = nextStep(d); r.step !== 'done'; r = nextStep(d)) {
    seen.push(r.step);
    if (r.step === 'build') markBuilt(d, 4);
    else markDone(d, r.step, r.step === 'plan' ? { sections: 4 } : undefined);
  }
  assert.deepEqual(seen, FAST_STEPS);
  assert.deepEqual(nextStep(d), { step: 'done', stoppedAt: 'review', mode: 'fast' });
});

test('fast: boxes', () => {
  assert.equal(boxOf('build', 'fast'), 4);
  assert.equal(boxOf('collect', 'fast'), 2);
  assert.equal(boxOf('review', 'fast'), 3);
  assert.equal(Object.values(FAST_BOXES).reduce((a, b) => a + b, 0), 15);
  assert.equal(FAST_TOTAL, 15);
  assert.equal(boxOf('build', 'full'), 20);
});

test('fast: a non-fast step is refused', () => {
  const d = fastRun();
  fastUpTo(d, 'plan');
  assert.throws(() => markDone(d, 'directions-critique'), /fast run has no directions-critique step/);
  markDone(d, 'plan', { sections: 4 });
  markBuilt(d, 4);
  markDone(d, 'review');
  assert.throws(() => markDone(d, 'polish'), /fast run has no polish step/);
});

const fastDone = () => { const d = fastRun(); fastUpTo(d, 'build'); markBuilt(d, 4); markDone(d, 'review'); return d; };

test('fast: a finished draft that takes a format goes to export, then is done', () => {
  const d = fastDone();
  assert.throws(() => markDone(d, 'export'), /fast run has no export step/);
  setFormat(d, 'html');
  const later = new Date(Date.now() + 3 * 3600000);
  assert.deepEqual(nextStep(d, { now: later }), { step: 'export' });
  markDone(d, 'export', undefined, new Date(+later + 60000));
  assert.deepEqual(nextStep(d), { step: 'done', stoppedAt: 'review', mode: 'fast' });
  assert.equal(timings(d).steps.at(-1).minutes, 1);
  setFormat(d, 'next');
  assert.equal(nextStep(d).step, 'export');
  assert.throws(() => markDone(d, 'present'), /fast run has no present step/);
});

test('fast: an unfinished draft with a format still can not export', () => {
  const d = fastRun();
  setFormat(d, 'html');
  fastUpTo(d, 'build');
  assert.equal(nextStep(d).step, 'build');
  assert.throws(() => markDone(d, 'export'), /fast run has no export step/);
});

test('fast: an exported draft that goes full starts at concept, with its export cleared', () => {
  const d = fastDone();
  setFormat(d, 'html');
  markDone(d, 'export');
  setMode(d, 'full');
  assert.equal(nextStep(d).step, 'concept');
  assert.equal(readState(d).steps.export, undefined);
});

test('fast: only on a new folder', () => {
  const a = site();
  markDone(a, 'collect');
  assert.throws(() => setMode(a, 'fast'), /fast starts only on a new folder/);
  const b = site();
  setMode(b, 'think-quick');
  assert.throws(() => setMode(b, 'fast'), /fast starts only on a new folder/);
  const c = site();
  setMode(c, 'fast');
  assert.equal(modeOf(c), 'fast');
  setMode(c, 'fast');
  assert.equal(modeOf(c), 'fast');
});

test('fast: cannot go to a think mode', () => {
  const d = fastRun();
  assert.throws(() => setMode(d, 'think'), /up only/);
});

test('fast: runOverTime after 15 minutes of the run', () => {
  const d = fastRun();
  const T = new Date('2026-12-24T10:00:00Z');
  const m = n => new Date(T.getTime() + n * 60000);
  nextStep(d, { now: T });
  markDone(d, 'collect', undefined, m(2));
  assert.equal(nextStep(d, { now: m(16) }).runOverTime, true);
  assert.equal(nextStep(d, { now: m(10) }).runOverTime, undefined);
  const f = site();
  nextStep(f, { now: T });
  assert.equal(nextStep(f, { now: m(60) }).runOverTime, undefined);
});

test('fast: overTime per step uses the fast box', () => {
  const d = fastRun();
  fastUpTo(d, 'build');
  const T = new Date('2026-12-24T10:00:00Z');
  nextStep(d, { now: T });
  assert.equal(nextStep(d, { now: new Date(T.getTime() + 6 * 60000) }).overTime, true);
});

test('fast to full keeps collect and why, and starts at concept', () => {
  const d = fastRun();
  markMoment(d, 'first look');
  for (let r = nextStep(d); r.step !== 'done'; r = nextStep(d)) {
    if (r.step === 'build') markBuilt(d, 4);
    else markDone(d, r.step, r.step === 'plan' ? { sections: 4 } : undefined);
  }
  const before = readState(d);
  setMode(d, 'full');
  assert.equal(nextStep(d).step, 'concept');
  const s = readState(d);
  assert.equal(s.steps.collect.done, before.steps.collect.done);
  assert.equal(s.steps.why.done, before.steps.why.done);
  assert.equal(s.steps.build, undefined);
  assert.equal(s.steps.review, undefined);
  assert.equal(s.build.built, undefined);
  assert.equal(s.fastDraft, true);
  assert.equal(s.marks.length, before.marks.length);
});

test('times after a carry-on: collect and why are the fast draft\'s, concept starts at its own start', () => {
  const d = fastRun();
  const t0 = new Date('2026-12-20T10:00:00Z');
  markStarted(d, 'collect', t0);
  markDone(d, 'collect', undefined, at(t0, 2));
  markDone(d, 'why', undefined, at(t0, 3));
  setMode(d, 'full');
  const t1 = at(t0, 3 * 24 * 60);
  markStarted(d, 'concept', t1);
  markDone(d, 'concept', undefined, at(t1, 30));
  const t = timings(d);
  assert.deepEqual(t.steps.find(x => x.step === 'collect'), { step: 'collect', minutes: 2, from: 'fast' });
  assert.deepEqual(t.steps.find(x => x.step === 'why'), { step: 'why', minutes: 1, from: 'fast' });
  assert.deepEqual(t.steps.find(x => x.step === 'concept'), { step: 'concept', minutes: 30 });
  assert.equal(t.total, 30);
  const bin = new URL('../tools/state.mjs', import.meta.url).pathname;
  const out = spawnSync(process.execPath, [bin, 'times', d], { encoding: 'utf8' }).stdout;
  assert.match(out, /^collect +2 min \(fast draft\)$/m);
  assert.match(out, /^concept +30 min$/m);
});

test('fast to full mid-run also starts at concept', () => {
  const d = fastRun();
  fastUpTo(d, 'plan');
  setMode(d, 'full');
  assert.equal(nextStep(d).step, 'concept');
});

test('a carry-on resumed again keeps the full run\'s progress', () => {
  const d = fastRun();
  fastUpTo(d, 'concept');
  setMode(d, 'full');
  for (const s of ['concept', 'directions-critique', 'tokens']) markDone(d, s);
  setMode(d, 'full');
  assert.equal(nextStep(d).step, 'options');
});

test('the carried-on run goes through prove', () => {
  const d = fastRun();
  fastUpTo(d, 'concept');
  setMode(d, 'full');
  for (const s of ['concept', 'directions-critique', 'tokens', 'options', 'pick']) markDone(d, s);
  assert.equal(nextStep(d).step, 'prove');
});

// --- carrying a quick draft on (state.mjs carry) ---

const DRAFT_FILES = {
  'index.html': '<p>draft</p>',
  'design.json': '{"id":"fast"}',
  'plan.md': 'plan',
  'report.md': 'report',
  'holds.json': '{}',
  'directions.md': 'card',
  'palette.txt': 'ok',
  'brief.md': '# Brief\n\nMode: real.\n\n## Motion map\n| a |\n\n## Do not\n- no\n',
  'facts.json': JSON.stringify({ mode: 'real', facts: [], contrast_pairs: [['--ink', '--ground']] }),
  'assets/p.webp': 'photo',
  'check/result.json': '{}',
};
const draftSite = (finished = true) => {
  const d = finished ? fastDone() : fastRun();
  if (!finished) fastUpTo(d, 'build');
  for (const [p, text] of Object.entries(DRAFT_FILES)) {
    mkdirSync(join(d, p, '..'), { recursive: true });
    writeFileSync(join(d, p), text);
  }
  return d;
};
const read = (d, p) => readFileSync(join(d, p), 'utf8');
const IDS = ['stage', 'proof', 'contact'];
const KEPT_ORDER = ['collect', 'why', 'concept', 'prove', 'plan', 'plan-critique', 'build', 'polish', 'review', 'present'];

test('carry keep: the design stays, the copy is whole, and only the settled steps are skipped', () => {
  const d = draftSite();
  markMoment(d, 'draft mark');
  assert.deepEqual(carryDraft(d, 'keep'), { draft: 'kept' });
  for (const [p, text] of Object.entries(DRAFT_FILES)) {
    assert.equal(read(d, p), text, p);
    assert.equal(read(d, join('fast', p)), text, `fast/${p}`);
  }
  assert.equal(JSON.parse(read(d, 'fast/state.json')).mode, 'fast');
  const s = readState(d);
  assert.equal(s.mode, 'full');
  assert.equal(s.draft, 'kept');
  assert.ok(s.draftSteps.review.done);
  assert.equal(s.draftMarks.length, 1);
  assert.deepEqual(s.marks, []);
  const seen = [];
  for (let r = nextStep(d); r.step !== 'done'; r = nextStep(d)) {
    seen.push(r.step);
    assert.equal(r.draft, 'kept');
    if (r.step === 'polish') markRound(d, 1, { score: 12, passed: true });
    else markDone(d, r.step, r.step === 'plan' ? { sections: 3, ids: IDS } : undefined);
  }
  assert.deepEqual(seen, KEPT_ORDER);
  assert.deepEqual(nextStep(d), { step: 'done' });
});

test('carry keep: a skipped step cannot be recorded', () => {
  const d = draftSite();
  carryDraft(d, 'keep');
  for (const s of ['collect', 'why', 'concept']) markDone(d, s);
  for (const s of KEPT_SKIPS) assert.throws(() => markDone(d, s), /design is kept/, s);
});

test('carry fresh: the draft is set aside, facts and brief stay, and the run starts at concept', () => {
  const d = draftSite();
  assert.deepEqual(carryDraft(d, 'fresh'), { draft: 'fresh' });
  assert.equal(nextStep(d).step, 'concept');
  for (const p of ['design.json', 'plan.md', 'index.html', 'check', 'report.md', 'holds.json', 'directions.md', 'palette.txt']) {
    assert.ok(!existsSync(join(d, p)), p);
    assert.ok(existsSync(join(d, 'fast', p)), `fast/${p}`);
  }
  assert.equal(read(d, 'brief.md'), '# Brief\n\nMode: real.\n\n## Do not\n- no\n');
  assert.equal(JSON.parse(read(d, 'facts.json')).contrast_pairs, undefined);
  assert.equal(read(d, 'fast/facts.json'), DRAFT_FILES['facts.json']);
  assert.equal(read(d, 'fast/brief.md'), DRAFT_FILES['brief.md']);
  assert.equal(read(d, 'assets/p.webp'), 'photo');
  const s = readState(d);
  assert.equal(s.draft, 'fresh');
  assert.equal(s.fastDraft, true);
});

test('carry: an unfinished draft cannot be kept, and nothing changes; it can start fresh', () => {
  const d = draftSite(false);
  const before = read(d, 'state.json');
  assert.throws(() => carryDraft(d, 'keep'), /not finished \(build is not done\)/);
  assert.equal(read(d, 'state.json'), before);
  assert.ok(!existsSync(join(d, 'fast')));
  carryDraft(d, 'fresh');
  assert.equal(nextStep(d).step, 'concept');
});

test('carry: the copy in fast/ is never overwritten', () => {
  const d = draftSite();
  mkdirSync(join(d, 'fast'));
  writeFileSync(join(d, 'fast', 'index.html'), 'another page');
  const before = read(d, 'state.json');
  for (const how of ['keep', 'fresh']) assert.throws(() => carryDraft(d, how), /different copy of index\.html/);
  assert.equal(read(d, 'fast/index.html'), 'another page');
  assert.equal(read(d, 'index.html'), DRAFT_FILES['index.html']);
  assert.equal(read(d, 'state.json'), before);
  assert.deepEqual(readdirSync(join(d, 'fast')), ['index.html']);
});

test('carry: run again after the page changed, it does nothing to the copy or the progress', () => {
  const d = draftSite();
  carryDraft(d, 'keep');
  markDone(d, 'collect');
  writeFileSync(join(d, 'index.html'), 'improved');
  assert.deepEqual(carryDraft(d, 'keep'), { draft: 'kept', already: true });
  assert.equal(read(d, 'fast/index.html'), DRAFT_FILES['index.html']);
  assert.equal(nextStep(d).step, 'why');
  assert.throws(() => carryDraft(d, 'fresh'), /already carries the draft on as kept/);
});

test('carry: a stop half way is finished by running it again', () => {
  // stopped while copying: some files are in fast/, the state is still the draft's
  const k = draftSite();
  mkdirSync(join(k, 'fast'));
  writeFileSync(join(k, 'fast', 'plan.md'), DRAFT_FILES['plan.md']);
  writeFileSync(join(k, 'fast', 'index.html.tmp'), 'half');
  carryDraft(k, 'keep');
  assert.equal(read(k, 'fast/index.html'), DRAFT_FILES['index.html']);
  // stopped while a fresh start was clearing the site folder
  const f = draftSite();
  const state = read(f, 'state.json');
  carryDraft(f, 'fresh');
  writeFileSync(join(f, 'state.json'), state);
  writeFileSync(join(f, 'plan.md'), DRAFT_FILES['plan.md']);
  carryDraft(f, 'fresh');
  assert.ok(!existsSync(join(f, 'plan.md')));
  assert.equal(read(f, 'fast/brief.md'), DRAFT_FILES['brief.md']);
  assert.equal(nextStep(f).step, 'concept');
});

test('carry: only a quick draft can be carried on', () => {
  assert.throws(() => carryDraft(site(), 'keep'), /no quick draft here/);
  const d = site();
  markDone(d, 'collect');
  assert.throws(() => carryDraft(d, 'fresh'), /no quick draft here: this run is full/);
  assert.throws(() => carryDraft(draftSite(), 'both'), /keep or fresh/);
});

const keptAtBuild = () => {
  const d = draftSite();
  carryDraft(d, 'keep');
  for (const s of ['collect', 'why', 'concept', 'prove']) markDone(d, s);
  assert.throws(() => markDone(d, 'plan', { sections: 3 }), /section ids/);
  assert.throws(() => markDone(d, 'plan', { sections: 3, ids: ['a', 'b'] }), /section ids/);
  markDone(d, 'plan', { sections: 2, ids: ['stage', 'proof'] });
  setSections(d, 3, IDS);
  markDone(d, 'plan-critique');
  return d;
};

test('kept build: a stopped build resumes with the parts still to improve', () => {
  const d = keptAtBuild();
  assert.deepEqual(nextStep(d), { step: 'build', draft: 'kept', sections: 3, todo: ['shell', ...IDS] });
  markImproved(d, 'shell');
  markImproved(d, 'proof');
  markImproved(d, 'proof');
  assert.deepEqual(nextStep(d).todo, ['stage', 'contact']);
  assert.throws(() => markImproved(d, 'nope'), /no part "nope"/);
  assert.throws(() => markBuilt(d, 3), /improved/);
  assert.throws(() => setSections(d, 3, IDS), /build has started/);
  markImproved(d, 'stage');
  markImproved(d, 'contact');
  assert.deepEqual(nextStep(d).todo, []);
  markDone(d, 'build');
  assert.equal(nextStep(d).step, 'polish');
});

test('improved is refused on a run with no kept draft', () => {
  const d = site();
  assert.throws(() => markImproved(d, 'shell'), /only for a kept draft/);
});

test('times: a kept draft\'s steps come first and stay out of the total', () => {
  const d = draftSite();
  carryDraft(d, 'keep');
  const t0 = new Date('2026-12-26T10:00:00Z');
  markStarted(d, 'collect', t0);
  markDone(d, 'collect', undefined, at(t0, 6));
  markDone(d, 'why', undefined, at(t0, 10));
  const t = timings(d);
  assert.deepEqual(t.steps.filter(x => x.from).map(x => x.step), FAST_STEPS);
  assert.deepEqual(t.steps.filter(x => !x.from), [{ step: 'collect', minutes: 6 }, { step: 'why', minutes: 4 }]);
  assert.equal(t.total, 10);
});

test('a kept run has its own boxes', () => {
  assert.equal(boxOf('prove', 'full', 'kept'), 20);
  assert.equal(boxOf('prove', 'full'), 8);
  assert.equal(boxOf('build', 'full', 'kept'), 20);
});

test('runs from before carry still resume: a fast draft, a full run, and a full run on a draft', () => {
  const write = s => { const d = site(); writeFileSync(join(d, 'state.json'), JSON.stringify({ version: 1, build: { sections: [] }, polish: { rounds: [] }, ...s })); return d; };
  const done = { started: '2026-12-20T10:00:00.000Z', done: '2026-12-20T10:01:00.000Z' };
  const first = { collect: done, why: done };
  assert.equal(nextStep(write({ mode: 'fast', steps: first })).step, 'concept');
  assert.equal(nextStep(write({ steps: { ...first, concept: done } })).step, 'directions-critique');
  const old = write({ mode: 'full', fastDraft: true, steps: { ...first, concept: done } });
  assert.equal(draftOf(readState(old)), 'fresh');
  assert.equal(nextStep(old).step, 'directions-critique');
  assert.deepEqual(carryDraft(old, 'fresh'), { draft: 'fresh', already: true });
  assert.throws(() => carryDraft(old, 'keep'), /as fresh/);
});

test('CLI: carry and improved', () => {
  const bin = new URL('../tools/state.mjs', import.meta.url).pathname;
  const run = (...a) => spawnSync(process.execPath, [bin, ...a], { encoding: 'utf8' });
  const d = draftSite();
  assert.deepEqual(JSON.parse(run('carry', d, 'keep').stdout), { ok: true, draft: 'kept' });
  assert.equal(JSON.parse(run('next', d).stdout).draft, 'kept');
  const bad = run('improved', d, 'shell');
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /plan has not recorded/);
  rmSync(d, { recursive: true });
});
