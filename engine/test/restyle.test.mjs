// Restyle: a copy of a finished site in another style, with its motion locked. The original is never written to.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { startRestyle, compareMotion, lockProblems, compareRestyle } from '../tools/restyle.mjs';
import { nextStep, readState } from '../tools/state.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';

const CLI = fileURLToPath(new URL('../tools/restyle.mjs', import.meta.url));
const FLOW = fileURLToPath(new URL('./fixtures/check/flow-designed/', import.meta.url));
const noChrome = !findChrome(process.env.CHROME_PATH) && 'Chrome not installed';
const DESIGN = { id: 'fast', name: 'The tray', slug: 'shop', kind: 'business', family: 'motion-led', axes: { skeleton: 'split', motion_idea: 'scroll-scrubbed', colour_use: 'photo-led' },
  starts_from: ['a'], motion_from: 'a', dials: { variance: 6, motion: 8, density: 5 }, studies: ['s17'], hero: { pattern: 'p', signature: 's' }, styles: ['cinematic-photo-video-led'],
  photo_use: 'full-bleed', motion_files: ['motion/scroll-scrubbed.md'], block_moves: { moves: ['rise', 'cover', 'widen'] }, motion: 'cinematic', colors: { ground: '#000000' }, type: { display: 'X' } };
const LOCK = `# Motion lock

| id | section | trigger | what changes on screen | scroll range | touch | reduced motion | 1440 | 390 |
|---|---|---|---|---|---|---|---|---|
| M1 | top | load, then drag | parts fall in trays | 0-1 | drag | parked | yes | yes |
| M2 | prices | scroll | bars grow | 0.2-0.8 | same | full height | yes | yes |
`;
const PAGE = '<!DOCTYPE html><html lang="en"><body><section data-section="top" data-signature>a</section><section data-section="prices">b</section></body></html>';

function original(t) {
  const root = mkdtempSync(join(tmpdir(), 'tailor-restyle-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'sites', 'shop'), put = (p, s) => { mkdirSync(join(dir, p, '..'), { recursive: true }); writeFileSync(join(dir, p), s); };
  put('index.html', PAGE);
  put('design.json', JSON.stringify(DESIGN));
  put('facts.json', JSON.stringify({ facts: [], contrast_pairs: [['--a', '--b']] }));
  put('brief.md', '# Brief\n\n## Motion map\n\n| x |\n');
  put('plan.md', '# Plan\n');
  put('holds.json', JSON.stringify({ signature: 'top', moving_share_min: 20, h1_px: { 1440: 90 } }));
  put('PHOTO-CREDITS.md', 'credits');
  put('PROMPT.md', 'not needed');
  put('assets/tap.jpg', 'jpg');
  put('check/result.json', '{}');
  put('state.json', JSON.stringify({ version: 1, mode: 'fast', steps: {} }));
  return dir;
}
const digest = dir => readdirSync(dir, { recursive: true }).sort().filter(p => statSync(join(dir, p)).isFile())
  .map(p => `${p} ${createHash('sha256').update(readFileSync(join(dir, p))).digest('hex')} ${statSync(join(dir, p)).mtimeMs}`).join('\n');
const read = (d, p) => JSON.parse(readFileSync(join(d, p), 'utf8'));

test('start makes a copy with the motion kept and the look taken out; the original is untouched', t => {
  const from = original(t), before = digest(from);
  const to = startRestyle(from, 'styles/neo-brutalism.md');
  assert.equal(to, join(from, '..', 'shop-neo-brutalism'));
  assert.equal(digest(from), before);
  const d = read(to, 'design.json');
  assert.equal(d.slug, 'shop-neo-brutalism');
  assert.equal(d.restyle_of, 'shop');
  assert.deepEqual(d.styles, ['styles/neo-brutalism.md']);
  assert.match(d.style_reason, /"\/tailor:design --restyle shop --style neo-brutalism"/);
  for (const k of ['hero', 'motion', 'motion_files', 'block_moves', 'studies', 'motion_from', 'dials']) assert.deepEqual(d[k], DESIGN[k], k);
  for (const k of ['colors', 'type', 'photo_use']) assert.ok(!(k in d), k);
  assert.deepEqual(d.axes, { motion_idea: 'scroll-scrubbed' });
  assert.deepEqual(read(to, 'holds.json'), { signature: 'top', moving_share_min: 20 });
  assert.ok(!('contrast_pairs' in read(to, 'facts.json')));
  assert.match(readFileSync(join(to, 'brief.md'), 'utf8'), /Motion map/);
  for (const p of ['assets/tap.jpg', 'PHOTO-CREDITS.md', 'original/index.html', 'original/design.json', 'original/plan.md']) assert.ok(existsSync(join(to, p)), p);
  for (const p of ['index.html', 'PROMPT.md', 'check', 'plan.md']) assert.ok(!existsSync(join(to, p)), p);
  assert.equal(readState(to).mode, 'fast');
  assert.equal(nextStep(to).step, 'concept');
});

test('a linked asset is copied, not linked back to the original', t => {
  const from = original(t);
  symlinkSync(join(from, 'assets', 'tap.jpg'), join(from, 'assets', 'link.jpg'));
  const to = startRestyle(from, 'bento');
  writeFileSync(join(to, 'assets', 'link.jpg'), 'changed');
  assert.equal(readFileSync(join(from, 'assets', 'tap.jpg'), 'utf8'), 'jpg');
});

test('start stops when the folder exists, the style is unknown or already the lead, or the site is not finished', t => {
  const from = original(t), sites = join(from, '..');
  mkdirSync(join(sites, 'shop-bento'));
  assert.throws(() => startRestyle(from, 'bento'), /already exists/);
  assert.deepEqual(readdirSync(join(sites, 'shop-bento')), []);
  assert.throws(() => startRestyle(from, 'bento', 'shop'), /already exists/);
  assert.throws(() => startRestyle(from, 'bento', '../elsewhere'), /slug/);
  assert.throws(() => startRestyle(from, 'nope'), /unknown style.*bauhaus/s);
  assert.throws(() => startRestyle(from, 'cinematic-photo-video-led'), /already/);
  assert.throws(() => startRestyle(join(sites, 'none'), 'bento'), /no .*index\.html/);
  assert.equal(startRestyle(from, 'bento', 'shop-two'), join(sites, 'shop-two'));
  assert.deepEqual(readdirSync(sites).sort(), ['shop', 'shop-bento', 'shop-two']);
});

test('CLI: start prints the new folder; bad arguments exit 2, a refusal 1', t => {
  const from = original(t);
  const run = (...a) => spawnSync(process.execPath, [CLI, ...a], { encoding: 'utf8' });
  const r = run('start', from, '--style', 'bauhaus');
  assert.equal(r.status, 0, r.stderr);
  assert.ok(r.stdout.includes('shop-bauhaus'));
  assert.equal(run('start', from, '--style', 'bauhaus').status, 1);
  assert.equal(run('start', from).status, 2);
  assert.equal(run().status, 2);
});

test('the lock needs every animation described in full and seen at both widths', () => {
  assert.deepEqual(lockProblems(LOCK), []);
  assert.match(lockProblems('# Motion lock\n').join(), /no animations/);
  assert.match(lockProblems(LOCK.replace('| yes | yes |\n| M2', '| yes | no |\n| M2')).join(), /M1.*390/);
  assert.match(lockProblems(LOCK.replace('| drag | parked |', '| | parked |')).join(), /M1.*touch/);
});

const flow = (pct, dead = 'none', extra = '', warnings = []) => ({ problems: [], warnings, skipped: [],
  notes: [`flow (1440x900): ${pct}% of scroll with added motion (${extra}33 of 33 steps measured, residual ≥ 2); dead scroll: ${dead}; joins: none; glide: 0`] });
const dead = (px, over) => `flow: dead scroll ${px}px (100–${100 + px}) over ${over}: nothing moves beyond the scroll itself`;

test('compareMotion: a lower share, a new still stretch, or an unmeasured page fails', () => {
  assert.deepEqual(compareMotion(flow(56), flow(56)), []);
  assert.deepEqual(compareMotion(flow(56), flow(70)), []);
  assert.match(compareMotion(flow(56), flow(55)).join(), /55%.*56%/);
  assert.match(compareMotion(flow(56, 'none', '50% without the thread; '), flow(60, 'none', '40% without the thread; ')).join(), /40%.*50%/);
  assert.match(compareMotion(flow(56), flow(56, '900px at 100–1000', '', [dead(900, 'prices')])).join(), /still stretch/);
  const was = flow(56, '900px at 100–1000', '', [dead(900, 'prices')]);
  assert.deepEqual(compareMotion(was, was), []);
  assert.match(compareMotion(was, flow(56, '900px at 100–1000', '', [dead(900, 'area')])).join(), /area/);
  assert.match(compareMotion(was, flow(56, '1800px at 100–1900', '', [dead(1800, 'prices')])).join(), /still stretch/);
  assert.match(compareMotion(flow(56), { ...flow(56), notes: [] }).join(), /not measured/);
  assert.match(compareMotion(flow(56), { ...flow(56), problems: ['script error (x): boom'] }).join(), /script error/);
});

test('compare: a flattened copy fails on its measured motion, and the original is never written to', { skip: noChrome, timeout: 240000 }, async t => {
  const from = original(t);
  cpSync(join(FLOW, 'index.html'), join(from, 'index.html'));
  const to = startRestyle(from, 'bauhaus'), before = digest(from);
  writeFileSync(join(to, 'motion-lock.md'), LOCK);
  writeFileSync(join(to, 'index.html'), readFileSync(join(from, 'index.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/g, ''));
  const d = read(to, 'design.json');
  writeFileSync(join(to, 'design.json'), JSON.stringify({ ...d, dials: { ...d.dials, motion: 6 } }));
  const r = await compareRestyle(from, to);
  assert.equal(r.pass, false);
  assert.ok(r.failures.some(f => /^moving share \d+%, the original has \d+%/.test(f)), r.failures.join('\n'));
  assert.ok(r.failures.some(f => /dials\.motion/.test(f)), r.failures.join('\n'));
  assert.ok(!r.failures.some(f => /section order|locked animation|not measured/.test(f)), r.failures.join('\n'));
  assert.equal(digest(from), before);
  assert.equal(read(to, 'check/restyle/result.json').pass, false);
});
