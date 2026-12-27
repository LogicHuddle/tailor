#!/usr/bin/env node
// Restyle: the same site in another style, with its motion locked (/tailor:design --restyle).
//
//   node engine/tools/restyle.mjs start   sites/<slug> --style <style> [--slug <new>]
//   node engine/tools/restyle.mjs compare sites/<slug> sites/<new>
//
//   start    makes sites/<slug>-<style> (or --slug): the facts (without the old colour pairs), the brief with its motion
//            map, the assets, the motion holds, and a design.json that keeps the idea and the motion and has no look yet:
//            the style is its lead style, restyle_of names the original, style_reason quotes the command. The original's
//            page, design and plan are in <new>/original/, to read. The run starts at concept, mode fast. Stops when the
//            folder exists. Never writes to the original.
//   compare  measures both pages the same way (check.mjs flow and script errors) and writes <new>/check/restyle/.
//            Fails when: the copy's moving share is lower (without the thread), it has a still stretch the original has not, its
//            motion can't be measured, a script fails, the section order or the signature's section changed, design.json
//            or holds.json lowered or changed the motion, or motion-lock.md has an animation that is not described in
//            full or not marked "yes" at 1440 and at 390. Those two marks come from look.mjs frames of both pages: no tool can
//            tell that a drawn object is the same animation in another style. Prints PASS or FAIL; exit 0 or 1.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { isMain } from './lib/cli.mjs';
import { styleName, styleNames } from './choices.mjs';
import { check } from './check.mjs';
import { markDone, setMode } from './state.mjs';

// The parts of a design that are its idea and motion. The rest is the look, and a restyle makes it again.
const KEPT = ['id', 'name', 'kind', 'brand', 'shape', 'family', 'philosophy', 'starts_from', 'motion_from', 'dials', 'studies', 'hero',
  'motion_files', 'block_moves', 'motion', 'thread', 'quiet_reason'];
// Folders a run makes, never the site's own material.
const RUN_FOLDERS = ['check', 'fast', 'export', 'choices', 'build', 'original', 'node_modules'];
const TO_READ = ['index.html', 'design.json', 'plan.md', 'directions.md'];
export const LOCK_COLUMNS = ['id', 'section', 'trigger', 'what changes on screen', 'scroll range', 'touch', 'reduced motion', '1440', '390'];

const readJson = p => JSON.parse(readFileSync(p, 'utf8'));
const writeJson = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n');

// Copies a file or a folder, following links, so nothing in the copy points back into the original (cpSync keeps the
// links inside a folder). A link to nothing is left out.
function copyReal(from, to) {
  const s = statSync(from, { throwIfNoEntry: false });
  if (s?.isDirectory()) {
    mkdirSync(to, { recursive: true });
    for (const n of readdirSync(from)) copyReal(join(from, n), join(to, n));
  } else if (s?.isFile()) copyFileSync(from, to);
}

export function startRestyle(siteDir, styleArg, newSlug) {
  const from = resolve(siteDir), slug = basename(from), style = styleName(styleArg);
  if (!styleNames().includes(style)) throw new Error(`unknown style "${style}"; have ${styleNames().join(', ')}`);
  for (const f of ['index.html', 'design.json', 'facts.json', 'brief.md'])
    if (!existsSync(join(from, f))) throw new Error(`no ${join(from, f)}: a restyle needs a finished site`);
  const design = readJson(join(from, 'design.json'));
  if (styleName(design.styles?.[0]) === style) throw new Error(`${slug} already leads with ${style}: name another style`);
  const name = newSlug ?? `${slug}-${style}`;
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) throw new Error(`bad slug "${name}": a-z, 0-9 and hyphens only`);
  const to = join(dirname(from), name);
  if (existsSync(to)) throw new Error(`${to} already exists; nothing was changed. Name another folder with --slug`);

  mkdirSync(join(to, 'original'), { recursive: true });
  const page = readFileSync(join(from, 'index.html'), 'utf8');
  const copy = (p, as = p) => copyReal(join(from, p), join(to, as));
  for (const e of readdirSync(from, { withFileTypes: true })) {
    if (e.name.startsWith('.') || RUN_FOLDERS.includes(e.name)) continue;
    if (TO_READ.includes(e.name)) copy(e.name, join('original', e.name));
    else if (!e.isFile() || e.name === 'brief.md' || /credit/i.test(e.name) || (!/\.(md|json|txt)$/.test(e.name) && page.includes(e.name))) copy(e.name);
  }
  const { contrast_pairs, ...facts } = readJson(join(from, 'facts.json'));
  writeJson(join(to, 'facts.json'), facts);
  if (existsSync(join(from, 'holds.json'))) {
    const { h1_px, ...holds } = readJson(join(from, 'holds.json'));     // the headline's size is look, the rest is motion
    writeJson(join(to, 'holds.json'), holds);
  }
  writeJson(join(to, 'design.json'), {
    ...Object.fromEntries(KEPT.filter(k => k in design).map(k => [k, design[k]])),
    slug: name, restyle_of: slug, styles: [`styles/${style}.md`], axes: { motion_idea: design.axes?.motion_idea },
    style_reason: `The owner ran "/tailor:design --restyle ${slug} --style ${style}"`,
  });
  setMode(to, 'fast');
  markDone(to, 'collect');
  markDone(to, 'why');
  return to;
}

// What is wrong with a motion lock: no rows, an empty cell, or an animation not seen in the copy at a width.
export function lockProblems(markdown) {
  const rows = String(markdown).split('\n').filter(l => /^\s*\|/.test(l)).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  const h = rows.findIndex(c => c[0].toLowerCase() === 'id');
  const list = h < 0 ? [] : rows.slice(h + 1).filter(c => !/^:?-+:?$/.test(c[0]));
  if (!list.length) return [`motion-lock.md lists no animations: a table with the columns ${LOCK_COLUMNS.join(', ')}`];
  const at = LOCK_COLUMNS.map(k => rows[h].findIndex(c => c.toLowerCase() === k));
  const missing = LOCK_COLUMNS.filter((_, i) => at[i] < 0);
  if (missing.length) return [`motion-lock.md has no column ${missing.join(', ')}`];
  return list.flatMap(c => LOCK_COLUMNS.flatMap((k, i) => {
    const v = c[at[i]] ?? '';
    if (k === '1440' || k === '390') return /^yes\b/i.test(v) ? [] : [`locked animation ${c[at[0]]} is not present at ${k} (${v || 'not checked'})`];
    return v ? [] : [`locked animation ${c[at[0]] || '?'} has no "${k}"`];
  }));
}

// The flow measurement of a check result: the share that moves (without the thread line, as the card's hold reads
// it), the still stretches in px, and the sections they lie over. Null when the page was not measured.
function motionOf(r) {
  const note = r.notes.find(n => /^flow \(\d+x\d+\): \d+% of scroll with added motion/.test(n));
  const deadText = note?.match(/; dead scroll: (.*?); joins:/)?.[1];
  if (!note || !deadText || deadText === 'not measured') return null;
  return {
    share: Number((note.match(/(\d+)% without the thread/) ?? note.match(/: (\d+)% of scroll/))[1]),
    dead: deadText === 'none' ? [] : [...deadText.matchAll(/(\d+)px at/g)].map(m => Number(m[1])),
    over: new Set(r.warnings.flatMap(w => w.match(/^flow: dead scroll .*? over (.*?): nothing/)?.[1].split(', ') ?? [])),
  };
}
const STEP = 225;     // px: a quarter of the 900px screen, the flow check's step, so a still stretch is no finer than this

export function compareMotion(original, copy) {
  const out = copy.problems.filter(p => p.startsWith('script error') || p.startsWith('browser checks stopped') || p.startsWith('flow:')
    && !original.problems.some(o => o.slice(0, 40) === p.slice(0, 40)));
  const a = motionOf(original), b = motionOf(copy);
  if (!a || !b) return [...out, `the ${a ? 'copy' : 'original'}'s motion was not measured: compare it by eye in a real browser`];
  if (b.share < a.share) out.push(`moving share ${b.share}%, the original has ${a.share}%`);
  const sum = l => l.reduce((x, y) => x + y, 0), fresh = [...b.over].filter(s => !a.over.has(s));
  if (fresh.length || b.dead.length > a.dead.length || sum(b.dead) > sum(a.dead) + STEP)
    out.push(`new still stretch${fresh.length ? ` over ${fresh.join(', ')}` : ''}: ${sum(b.dead)}px still in ${b.dead.length}, the original has ${sum(a.dead)}px in ${a.dead.length}`);
  return out;
}

const sectionsOf = html => [...html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '').matchAll(/<[^>]*\sdata-section=["']([^"']+)["'][^>]*>/g)].map(m => m[1]);

// The motion fields of design.json and holds.json: none may change, and the dial and the held share never go down.
function designProblems(from, to) {
  const a = readJson(join(from, 'design.json')), b = readJson(join(to, 'design.json')), out = [];
  if (!(b.dials?.motion >= a.dials?.motion)) out.push(`dials.motion is ${b.dials?.motion}, the original has ${a.dials?.motion}`);
  for (const k of ['motion', 'motion_files', 'motion_from', 'block_moves', 'hero', 'thread', 'quiet_reason'])
    if (!isDeepStrictEqual(a[k], b[k])) out.push(`design.json ${k} changed: the motion and the idea are locked`);
  if (a.axes?.motion_idea !== b.axes?.motion_idea) out.push('design.json axes.motion_idea changed: the motion is locked');
  if (existsSync(join(from, 'holds.json'))) {
    const x = readJson(join(from, 'holds.json')), y = existsSync(join(to, 'holds.json')) ? readJson(join(to, 'holds.json')) : {};
    if (x.signature !== y.signature) out.push(`holds.json signature is ${y.signature}, the original has ${x.signature}`);
    if ((x.moving_share_min ?? 0) > (y.moving_share_min ?? 0)) out.push(`holds.json moving_share_min is ${y.moving_share_min}, the original has ${x.moving_share_min}`);
  }
  return out;
}

export async function compareRestyle(fromDir, toDir, { chrome } = {}) {
  const from = resolve(fromDir), to = resolve(toDir), out = join(to, 'check', 'restyle');
  if (from === to) throw new Error('compare needs two sites: the original and its copy');
  const failures = designProblems(from, to);
  const a = sectionsOf(readFileSync(join(from, 'index.html'), 'utf8')), b = sectionsOf(readFileSync(join(to, 'index.html'), 'utf8'));
  if (a.join() !== b.join()) failures.push(`section order ${b.join(', ') || 'none'}, the original has ${a.join(', ') || 'none'}`);
  const lock = join(to, 'motion-lock.md');
  failures.push(...(existsSync(lock) ? lockProblems(readFileSync(lock, 'utf8')) : ['no motion-lock.md: write it before the redesign']));
  const only = ['script errors', 'flow'];     // one after the other: both count frames
  const original = await check(from, { outDir: join(out, 'original'), only, chrome });
  const copy = await check(to, { outDir: join(out, 'copy'), only, chrome });
  failures.push(...compareMotion(original, copy));
  const flow = r => r.notes.find(n => n.startsWith('flow (')) ?? 'not measured';
  const result = { pass: !failures.length, failures, original: flow(original), copy: flow(copy) };
  writeJson(join(out, 'result.json'), result);
  return result;
}

async function cli(args) {
  const [cmd, site, ...rest] = args;
  const value = name => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : undefined; };
  const usage = () => { console.error('usage: node engine/tools/restyle.mjs start sites/<slug> --style <style> [--slug <new>]\n' +
    '       node engine/tools/restyle.mjs compare sites/<slug> sites/<new>'); process.exit(2); };
  if (cmd === 'start' && site) {
    if (!value('--style') || (rest.includes('--slug') && !value('--slug'))) usage();
    return console.log(startRestyle(site, value('--style'), value('--slug')));
  }
  if (cmd !== 'compare' || !site || !rest[0]) usage();
  const r = await compareRestyle(site, rest[0]);
  console.log(r.pass ? 'PASS' : 'FAIL');
  for (const f of r.failures) console.log(`  x ${f}`);
  console.log(`  original: ${r.original}\n  copy:     ${r.copy}`);
  process.exit(r.pass ? 0 : 1);
}

if (isMain(import.meta.url, process.argv[1])) {
  try { await cli(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); }
}
