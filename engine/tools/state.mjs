#!/usr/bin/env node
// Run state for a Tailor run (/tailor:studio, /tailor:design, /tailor:choices, /tailor:export): where a site build stopped, and what to do next.
//
//   node engine/tools/state.mjs next <site>                 print the next step as JSON
//   node engine/tools/state.mjs done <site> <step> [json]   mark a step done (plan needs {"sections":N})
//   node engine/tools/state.mjs sections <site> <N>         change the section count only (before build starts)
//   node engine/tools/state.mjs built <site> <n>            sections 1..n are built (the build is one pass)
//   node engine/tools/state.mjs round <site> <r> <json>     {"score":0-12,"passed":bool?,"blocking":n?} for polish round r
//                                                           (blocking: P0+P1 count in the round's facts.md and site.md;
//                                                           a round gains when the score rises or blocking falls)
//   node engine/tools/state.mjs mode <site> <mode>          set the run mode (think-paper|think-quick|think|fast|full), up only
//   node engine/tools/state.mjs carry <site> keep|fresh     carry a quick draft on to a full run: copy it to <site>/fast/, then
//                                                           keep its design (finished drafts only) or set it aside
//   node engine/tools/state.mjs improved <site> <part>      a kept draft's build: "shell" or a section id is improved
//   node engine/tools/state.mjs format <site> <format>      set the run's format (single|html|astro|next)
//   node engine/tools/state.mjs mark <site> <label>         record a moment (e.g. "builder back") with the time
//   node engine/tools/state.mjs times <site>                print minutes per step, the marks, and the total without the pick (or a fast draft's steps)
//   node engine/tools/state.mjs show <site>                 print state.json
//
// State lives in <site>/state.json, written atomically. `next` prints
// {step, section?, sections?, round?, room?, overTime?}; overTime means the step began longer ago
// than its time box (BOXES, minutes) and the skill should decide what to do. For polish, room says
// whether the box still has ROUND_MINUTES left, enough for one more round.
// A run has a mode (state.mode, default full). The think modes stop after LAST_STEP[mode]: `next` then
// prints {step:'done', stoppedAt, mode} and `done` refuses later steps. Modes only go up.
// fast is a one-design draft in about 15 minutes (about 50 with a 3D place, which is then over time): only FAST_STEPS run (collect, why, concept, tokens, plan,
// build, review), every other step counts as done, and it stops after review. It starts only on a new folder
// and cannot go to a think mode. Going fast -> full keeps collect and why, clears every other step, build and
// polish, keeps marks and format, and sets fastDraft; the full run starts at concept. `next` adds runOverTime when the run is more than FAST_TOTAL minutes old.
// `carry` is how /tailor:studio takes over a draft, and state.draft records which way: "fresh" (as above; an older
// state with only fastDraft counts as fresh) or "kept". A kept draft keeps its design: every step but KEPT_SKIPS
// runs again to add what the draft left out, the draft's own steps and marks move to draftSteps and draftMarks, and
// `next` adds draft:"kept". Its plan also records the section ids ({"sections":N,"ids":[...]}), because its build
// improves a page that already exists: build.improved lists the parts done, and `next` gives the rest as todo.
// carry never overwrites a file in <site>/fast/, changes the state last, and can be run again after a stop.
// Full and think-quick pick from still previews (options {"measured":false}); only think builds live,
// measured previews before the pick. `prove` builds and measures the picked design only, after the pick.
// Going from think-quick to think clears options (think rebuilds them live); to full keeps them.
// A run has a format (state.format, default single). The export step sits between review and present and
// only counts when the format isn't single. Changing the format clears export so it runs again.
// A fast draft can export too: once its review is done and it has a format, `next` gives export; then done, as before.
// A run that finished plan before `prove` existed counts prove as done.
// The build is one pass: state.build.built is the last section built, and `next` gives the first unbuilt one.
// An older state with build.sections derives built as the highest n with every section 1..n passed or flagged.
// Polish ends after round 3, when a round does not beat the one before, or when it passed.
import { isMain } from './lib/cli.mjs';
import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync, readdirSync, copyFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

export const STEPS = ['collect', 'why', 'concept', 'directions-critique', 'tokens', 'options', 'pick',
  'prove', 'plan', 'plan-critique', 'build', 'polish', 'review', 'export', 'present'];
export const FORMATS = ['single', 'html', 'astro', 'next'];
// Minutes per step. pick waits for the owner, so it has none. options is the live, measured box (think
// mode); full and think-quick build still previews and use STILL_OPTIONS_BOX instead (boxOf).
export const BOXES = { collect: 20, why: 15, concept: 30, 'directions-critique': 8, tokens: 30, options: 40,
  prove: 8, plan: 10, 'plan-critique': 8, build: 20, polish: 35, review: 10, export: 30, present: 15 };
export const ROUND_MINUTES = 11;
export const STILL_OPTIONS_BOX = 15;
export const MODES = ['think-paper', 'think-quick', 'think', 'fast', 'full'];
export const LAST_STEP = { 'think-paper': 'directions-critique', 'think-quick': 'options', think: 'options', fast: 'review', full: 'present' };
// The fast mode: the steps it runs, minutes per step, and the run's total.
export const FAST_STEPS = ['collect', 'why', 'concept', 'tokens', 'plan', 'build', 'review'];
export const FAST_BOXES = { collect: 2, why: 1, concept: 3, tokens: 1, plan: 1, build: 4, review: 3 };
export const FAST_TOTAL = 15;

// A kept draft: the steps its design has already settled, and the boxes that differ from a full run's.
export const KEPT_SKIPS = ['directions-critique', 'tokens', 'options', 'pick'];
export const KEPT_BOXES = { collect: 10, why: 8, concept: 8, prove: 20 };
// How a full run took over a quick draft: 'kept', 'fresh', or undefined when there was no draft.
export const draftOf = s => s.draft ?? (s.fastDraft ? 'fresh' : undefined);
const isKept = s => draftOf(s) === 'kept';

// The time box for a step in a mode.
export function boxOf(step, mode = 'full', draft) {
  if (draft === 'kept' && KEPT_BOXES[step]) return KEPT_BOXES[step];
  if (mode === 'fast' && step !== 'export') return FAST_BOXES[step];
  if (step === 'options' && mode !== 'think') return STILL_OPTIONS_BOX;
  return BOXES[step];
}

// prove came in after runs had already passed it: a run whose plan is done counts prove as done.
// export has nothing to do for a single-file site.
export const isDone = (s, step) => !!s.steps[step]?.done || (s.mode === 'fast' && !FAST_STEPS.includes(step)) || (isKept(s) && KEPT_SKIPS.includes(step)) || (step === 'prove' && !!s.steps.plan?.done)
  || (step === 'export' && (s.format ?? 'single') === 'single');
// A finished fast draft with a format: the only case where a fast run has an export step.
const draftExports = s => s.mode === 'fast' && !!s.steps.review?.done && (s.format ?? 'single') !== 'single';
export const MAX_ROUNDS = 3;

const file = d => join(d, 'state.json');
const empty = () => ({ version: 1, steps: {}, build: { sections: [] }, polish: { rounds: [] } });

export function readState(siteDir) {
  if (!existsSync(file(siteDir))) return empty();
  try {
    return { ...empty(), ...JSON.parse(readFileSync(file(siteDir), 'utf8')) };
  } catch (e) {
    throw new Error(`${file(siteDir)} is unreadable (${e.message}); fix or remove it, do not restart silently`);
  }
}

function save(siteDir, state) {
  mkdirSync(siteDir, { recursive: true });
  const tmp = file(siteDir) + '.tmp';
  writeFileSync(tmp, JSON.stringify(state, null, 2) + '\n');
  renameSync(tmp, file(siteDir));
}

function modeIn(s) {
  const m = s.mode ?? 'full';
  if (!MODES.includes(m)) throw new Error(`unknown mode in state.json: ${m}`);
  return m;
}

export function modeOf(siteDir) {
  return modeIn(readState(siteDir));
}

export function setMode(siteDir, mode) {
  if (!MODES.includes(mode)) throw new Error(`unknown mode: ${mode}`);
  const s = readState(siteDir);
  // A run with no mode but a step done is a full run; only an untouched folder may take any mode first.
  const started = Object.keys(s.steps).length > 0;
  const from = s.mode === undefined ? (started ? 'full' : undefined) : modeIn(s);
  if (mode === 'fast' && from && from !== 'fast') {
    throw new Error(`fast starts only on a new folder; this run is ${from}; use /tailor:studio`);
  }
  if (from && MODES.indexOf(mode) < MODES.indexOf(from)) throw new Error(`modes go up only: ${from} -> ${mode}`);
  // think judges motion before the pick, so quick's stills are rebuilt live; full picks from the stills.
  if (from === 'think-quick' && mode === 'think') delete s.steps.options;
  // fast carries on into full at concept: keep the facts and the brief (collect, why), start the rest over.
  if (from === 'fast' && mode === 'full') {
    for (const k of Object.keys(s.steps)) if (k !== 'collect' && k !== 'why') delete s.steps[k];
    s.build = { sections: [] };
    s.polish = { rounds: [] };
    s.fastDraft = true;
    s.draft = 'fresh';
  }
  s.mode = mode;
  save(siteDir, s);
}

// Every file of the draft, as paths from the site folder. Left out: the copy itself, an export (made from the
// draft, and made again), the state, half-written files and node_modules.
function draftFiles(dir, base = '') {
  const out = [];
  for (const e of readdirSync(join(dir, base), { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.endsWith('.tmp')) continue;
    if (!base && ['fast', 'export', 'state.json'].includes(e.name)) continue;
    const p = base ? join(base, e.name) : e.name;
    if (e.isDirectory()) out.push(...draftFiles(dir, p));
    else if (e.isFile()) out.push(p);
  }
  return out;
}

function putFile(path, write) {
  mkdirSync(dirname(path), { recursive: true });
  write(path + '.tmp');
  renameSync(path + '.tmp', path);
}

// The brief without its motion map, and the facts without the draft's contrast pairs: a fresh design has its own.
const withoutMotionMap = text => text.replace(/^(#{1,6})\s+Motion map\b[^\n]*\n[\s\S]*?(?=^#{1,6}\s|(?![\s\S]))/mi, '');
const FRESH_EDITS = {
  'brief.md': withoutMotionMap,
  'facts.json': text => { const j = JSON.parse(text); delete j.contrast_pairs; return JSON.stringify(j, null, 2) + '\n'; },
};
const FRESH_MOVES = ['design.json', 'plan.md', 'index.html', 'check', 'report.md', 'holds.json', 'directions.md', 'palette.txt'];

// Take over a quick draft: 'keep' its design, or start 'fresh'. See the header.
export function carryDraft(siteDir, how) {
  if (how !== 'keep' && how !== 'fresh') throw new Error('carry needs keep or fresh');
  const want = how === 'keep' ? 'kept' : 'fresh';
  const s = readState(siteDir);
  const mode = modeIn(s);
  if (mode === 'full' && draftOf(s)) {
    if (draftOf(s) === want) return { draft: want, already: true };
    throw new Error(`this run already carries the draft on as ${draftOf(s)}; for the other way, copy the draft from fast/ into a new site folder`);
  }
  if (mode !== 'fast') throw new Error(`no quick draft here: this run is ${mode}`);
  const open = FAST_STEPS.find(p => !s.steps[p]?.done);
  if (how === 'keep' && open) throw new Error(`the draft is not finished (${open} is not done): finish it with /tailor:design first, or start fresh`);

  // 1. The copy: add what is missing, never overwrite. A file that differs from its copy stops the run, unless it is
  // one that an interrupted fresh start had already edited.
  const copy = join(siteDir, 'fast');
  const files = draftFiles(siteDir);
  const clash = files.filter(p => {
    const to = join(copy, p);
    if (!existsSync(to)) return false;
    const was = readFileSync(to), now = readFileSync(join(siteDir, p));
    return !was.equals(now) && !(how === 'fresh' && FRESH_EDITS[p] && FRESH_EDITS[p](String(was)) === String(now));
  });
  if (clash.length) throw new Error(`fast/ already holds a different copy of ${clash.join(', ')}; nothing was changed. Move that folder away first`);
  for (const p of files) if (!existsSync(join(copy, p))) putFile(join(copy, p), to => copyFileSync(join(siteDir, p), to));
  if (!existsSync(join(copy, 'state.json'))) putFile(join(copy, 'state.json'), to => copyFileSync(file(siteDir), to));

  // 2. Fresh: take the draft's design out of the site folder; the facts and the brief stay.
  if (how === 'fresh') {
    for (const [p, edit] of Object.entries(FRESH_EDITS)) {
      if (existsSync(join(copy, p))) putFile(join(siteDir, p), to => writeFileSync(to, edit(readFileSync(join(copy, p), 'utf8'))));
    }
    for (const p of FRESH_MOVES) rmSync(join(siteDir, p), { recursive: true, force: true });
    setMode(siteDir, 'full');
    return { draft: want };
  }

  // 3. Kept: the design stays, and the steps run again to add to it.
  s.draftSteps = s.steps;
  s.draftMarks = s.marks ?? [];
  s.steps = {};
  s.marks = [];
  s.build = { sections: [], improved: [] };
  s.polish = { rounds: [] };
  s.mode = 'full';
  s.draft = 'kept';
  save(siteDir, s);
  return { draft: want };
}

export function formatOf(siteDir) {
  const f = readState(siteDir).format ?? 'single';
  if (!FORMATS.includes(f)) throw new Error(`unknown format in state.json: ${f}`);
  return f;
}

export function setFormat(siteDir, format) {
  if (!FORMATS.includes(format)) throw new Error(`unknown format: ${format}`);
  const s = readState(siteDir);
  if ((s.format ?? 'single') !== format) delete s.steps.export;
  s.format = format;
  save(siteDir, s);
}

function check(step) {
  if (!STEPS.includes(step)) throw new Error(`unknown step: ${step}`);
}

export function markStarted(siteDir, step, now = new Date()) {
  check(step);
  const s = readState(siteDir);
  const rec = (s.steps[step] ??= {});
  if (!rec.started) {
    rec.started = now.toISOString();
    save(siteDir, s);
  }
}

function finish(s, step, detail, now) {
  const rec = (s.steps[step] ??= {});
  rec.started ??= now.toISOString();
  rec.done = now.toISOString();
  if (detail !== undefined) rec.detail = detail;
}

export function markDone(siteDir, step, detail, now = new Date()) {
  check(step);
  const s = readState(siteDir);
  const mode = modeIn(s);
  const draftExport = step === 'export' && draftExports(s);
  if (mode === 'fast' && !FAST_STEPS.includes(step) && !draftExport) throw new Error(`cannot finish ${step}: a fast run has no ${step} step`);
  if (!draftExport && STEPS.indexOf(step) > STEPS.indexOf(LAST_STEP[mode])) {
    throw new Error(`cannot finish ${step}: the run is ${mode} and stops after ${LAST_STEP[mode]}`);
  }
  if (isKept(s) && KEPT_SKIPS.includes(step)) throw new Error(`cannot finish ${step}: the draft's design is kept, so there is no ${step} step`);
  const missing = STEPS.slice(0, STEPS.indexOf(step)).find(p => !isDone(s, p));
  if (missing) throw new Error(`cannot finish ${step}: ${missing} is not done`);
  if (step === 'plan') {
    const n = detail?.sections;
    if (!Number.isInteger(n) || n < 1) throw new Error('plan needs detail {sections: N} with N >= 1');
    if (isKept(s)) checkIds(detail.ids, n);
  }
  finish(s, step, detail, now);
  save(siteDir, s);
}

// A kept draft's plan names its sections, so the build can say which are still to improve.
function checkIds(ids, n) {
  const ok = Array.isArray(ids) && ids.length === n && new Set(ids).size === n && ids.every(x => /^[\w-]+$/.test(x) && x !== 'shell');
  if (!ok) throw new Error(`a kept draft needs the ${n} section ids too: {"sections":${n},"ids":["hero", ...]}`);
}

// Change the section count after the plan step is done, keeping its timestamps.
// Refused once any section is built.
export function setSections(siteDir, n, ids) {
  const s = readState(siteDir);
  if (!s.steps.plan?.done) throw new Error('plan is not done; use done plan with {"sections":N}');
  if (!Number.isInteger(n) || n < 1) throw new Error('sections needs N >= 1');
  if (builtOf(s) > 0 || s.build.improved?.length || s.build.sections.some(x => x.tries > 0)) throw new Error('build has started; the section count is fixed');
  if (isKept(s)) checkIds(ids, n);
  s.steps.plan.detail = { ...s.steps.plan.detail, sections: n, ...(isKept(s) && { ids }) };
  save(siteDir, s);
}

// The last section built: build.built, or for an older state the highest n with 1..n all passed or flagged.
function builtOf(s) {
  if (Number.isInteger(s.build.built)) return s.build.built;
  let n = 0;
  while (s.build.sections.some(x => x.n === n + 1 && (x.passed || x.flagged))) n++;
  return n;
}

const partsOf = s => ['shell', ...(s.steps.plan?.detail?.ids ?? [])];

// A kept draft's build: one part (the shell or a section) is improved. The build is finished with `done build`,
// after the join.
export function markImproved(siteDir, part) {
  const s = readState(siteDir);
  if (!isKept(s)) throw new Error('improved is only for a kept draft; use built <n>');
  if (!s.steps.plan?.done) throw new Error('plan has not recorded its sections');
  if (!partsOf(s).includes(part)) throw new Error(`no part "${part}"; have ${partsOf(s).join(', ')}`);
  s.build.improved = [...new Set([...(s.build.improved ?? []), part])];
  save(siteDir, s);
}

// Sections 1..n are built. Never goes backwards; the last section finishes the build.
export function markBuilt(siteDir, n, now = new Date()) {
  const s = readState(siteDir);
  if (isKept(s)) throw new Error('a kept draft records each part with improved <part>, then done build');
  const total = s.steps.plan?.detail?.sections;
  if (!total) throw new Error('plan has not recorded a section count');
  if (!Number.isInteger(n) || n < 1 || n > total) throw new Error(`section ${n} is not in 1..${total}`);
  const was = builtOf(s);
  if (n < was) throw new Error(`already built to ${was}`);
  s.build.built = n;
  if (n === total && !s.steps.build?.done) finish(s, 'build', undefined, now);
  save(siteDir, s);
}

export function markRound(siteDir, round, { score, passed = false, blocking } = {}, now = new Date()) {
  if (typeof score !== 'number' || score < 0 || score > 12) throw new Error('round needs a score from 0 to 12');
  if (blocking !== undefined && !(Number.isInteger(blocking) && blocking >= 0)) {
    throw new Error('blocking must be a whole number, 0 or more');
  }
  const s = readState(siteDir);
  const rec = { round, score, passed: !!passed };
  if (blocking !== undefined) rec.blocking = blocking;
  s.polish.rounds = [...s.polish.rounds.filter(r => r.round !== round), rec]
    .sort((a, b) => a.round - b.round);
  const prev = s.polish.rounds.find(r => r.round === round - 1);
  // No gain: the critic's score didn't rise and the reviewers' P0+P1 count didn't fall.
  const noGain = prev && score <= prev.score && (blocking ?? 0) >= (prev.blocking ?? 0);
  if ((passed || round >= MAX_ROUNDS || noGain) && !s.steps.polish?.done) {
    finish(s, 'polish', undefined, now);
  }
  save(siteDir, s);
}

export function nextStep(siteDir, { now = new Date() } = {}) {
  const s = readState(siteDir);
  const mode = modeIn(s);
  const draftExport = draftExports(s) && !s.steps.export?.done;
  if (mode !== 'full' && s.steps[LAST_STEP[mode]]?.done && !draftExport) return { step: 'done', stoppedAt: LAST_STEP[mode], mode };
  const step = draftExport ? 'export' : STEPS.find(p => !isDone(s, p));
  if (!step) return { step: 'done' };
  if (existsSync(siteDir)) {
    markStarted(siteDir, step, now);
    s.steps[step] = { ...s.steps[step], started: readState(siteDir).steps[step].started };
  }
  const out = { step, ...(isKept(s) && { draft: 'kept' }) };
  if (step === 'build' && isKept(s)) {
    out.sections = s.steps.plan.detail.sections;
    out.todo = partsOf(s).filter(p => !s.build.improved?.includes(p));
  } else if (step === 'build') {
    const total = s.steps.plan.detail.sections;
    out.section = Math.min(builtOf(s) + 1, total);
    out.sections = total;
  }
  const started = s.steps[step]?.started;
  const box = boxOf(step, mode, draftOf(s));
  if (step === 'polish') {
    out.round = s.polish.rounds.length + 1;
    out.room = !!started && box * 60000 - (now - Date.parse(started)) >= ROUND_MINUTES * 60000;
  }
  if (started && box && now - Date.parse(started) > box * 60000) out.overTime = true;
  if (mode === 'fast' && !draftExport) {
    const first = Math.min(...Object.values(s.steps).map(x => Date.parse(x.started)).filter(Number.isFinite));
    if (now - first > FAST_TOTAL * 60000) out.runOverTime = true;
  }
  return out;
}

// Record a named moment in the run (state.marks), for the Time table.
export function markMoment(siteDir, label, now = new Date()) {
  if (!label) throw new Error('mark needs a label');
  const s = readState(siteDir);
  s.marks = [...(s.marks ?? []), { label, at: now.toISOString() }];
  save(siteDir, s);
}

// Minutes per step, from the previous step's done (the first from its own start) to its own done.
// total leaves out the pick step, which waits for the owner; pickWait is that wait.
// After a fast carry-on (fastDraft), collect and why are the draft's (from: 'fast', not in total)
// and the chain starts again at concept's own start, so the gap between the runs is not counted.
// After a kept draft, all the draft's steps come first (from: 'fast', not in total), then this run's.
export function timings(siteDir) {
  const s = readState(siteDir);
  const r1 = n => Math.round(n * 10) / 10;
  const steps = [];
  let prev;
  for (const step of STEPS) {
    const rec = isKept(s) && s.draftSteps?.[step];
    if (!rec?.done) continue;
    const done = Date.parse(rec.done);
    if (step === 'export') continue;
    steps.push({ step, minutes: r1((done - (prev ?? Date.parse(rec.started ?? rec.done))) / 60000), from: 'fast' });
    prev = done;
  }
  prev = undefined;
  for (const step of STEPS) {
    const rec = s.steps[step];
    if (!rec?.done) continue;
    const draft = draftOf(s) === 'fresh' && (step === 'collect' || step === 'why');
    if (draftOf(s) === 'fresh' && step === 'concept') prev = undefined;
    if (s.mode === 'fast' && step === 'export') prev = undefined;     // asked for later: the gap isn't work
    const from = prev ?? Date.parse(rec.started ?? rec.done);
    const done = Date.parse(rec.done);
    steps.push({ step, minutes: r1((done - from) / 60000), ...(draft && { from: 'fast' }) });
    prev = done;
  }
  const first = Math.min(...STEPS.map(p => Date.parse(s.steps[p]?.started)).filter(Number.isFinite));
  const marks = (s.marks ?? []).map(m => ({ label: m.label, minutes: r1((Date.parse(m.at) - first) / 60000) }));
  const pickWait = steps.find(x => x.step === 'pick')?.minutes;
  const total = r1(steps.filter(x => x.step !== 'pick' && !x.from).reduce((a, x) => a + x.minutes, 0));
  return { steps, marks, total, pickWait };
}

const json = a => (a === undefined ? undefined : JSON.parse(a));

if (isMain(import.meta.url, process.argv[1])) {
  const [cmd, site, a, b] = process.argv.slice(2);
  try {
    if (!cmd || !site) throw new Error('usage: state.mjs next|done|sections|built|improved|round|mode|carry|format|mark|times|show <site> [...]');
    let out = { ok: true };
    if (cmd === 'next') out = nextStep(site);
    else if (cmd === 'show') out = readState(site);
    else if (cmd === 'done') markDone(site, a, json(b));
    else if (cmd === 'sections') setSections(site, Number(a), json(b));
    else if (cmd === 'built') markBuilt(site, Number(a));
    else if (cmd === 'improved') markImproved(site, a);
    else if (cmd === 'mode') setMode(site, a);
    else if (cmd === 'carry') out = { ok: true, ...carryDraft(site, a) };
    else if (cmd === 'format') setFormat(site, a);
    else if (cmd === 'mark') markMoment(site, a);
    else if (cmd === 'times') {
      const t = timings(site);
      const w = Math.max(20, ...t.steps.map(x => x.step.length), ...t.marks.map(m => m.label.length)) + 2;
      const lines = t.steps.map(x => `${x.step.padEnd(w)}${Math.round(x.minutes)} min${x.from ? ' (fast draft)' : ''}`);
      if (t.marks.length) lines.push('', ...t.marks.map(m => `${m.label.padEnd(w)}at ${Math.round(m.minutes)} min`));
      lines.push('', `total (without the pick): ${Math.round(t.total)} min`);
      console.log(lines.join('\n'));
      process.exit(0);
    }
    else if (cmd === 'round') markRound(site, Number(a), json(b));
    else throw new Error(`unknown command: ${cmd}`);
    console.log(JSON.stringify(out));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
