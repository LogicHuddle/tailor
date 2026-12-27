import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRepeats, findings, group } from '../tools/repeats.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const fx = join(here, 'fixtures/repeats');
const fxMd = join(fx, 'REPEATS.md');
const tool = join(here, '../tools/repeats.mjs');
const md = readFileSync(join(fx, 'REPEATS.md'), 'utf8');

test('readRepeats parses entries and skips a bad regex', () => {
  const skipped = [];
  const r = readRepeats(md, skipped);
  assert.deepEqual(r.map(x => x.id), ['R1', 'R2']);
  assert.equal(r[0].title, 'A link not in facts.json');
  assert.ok(r[0].match.test('FACTS.JSON'));
  assert.equal(skipped.length, 1);
});

test('findings reads both line shapes at any depth; run is the site folder', () => {
  const f = findings(fx);
  assert.equal(f.length, 9);
  assert.ok(f.every(x => /runA|runB|runC/.test(x.run) && !/check|choices/.test(x.run.split('/').pop())));
  assert.ok(f.some(x => x.text.startsWith('2. | P2')));
  assert.ok(!f.some(x => x.text.startsWith('Not a finding')));
});

test('group: matched under its repeat only; candidates need 2 runs', () => {
  const g = group(findings(fx), readRepeats(md));
  assert.equal(g.matched.get('R1').size, 2);
  assert.equal(g.matched.get('R2').size, 2);
  const keys = g.candidates.map(c => c.key);
  assert.deepEqual(keys, ['TOUCH.md']);
  assert.ok(!keys.includes('sections/08') && !keys.includes('other') && !keys.includes('s26'));
});

test('CLI: empty folder, bad arguments, real output', () => {
  const empty = mkdtempSync(join(tmpdir(), 'rep-'));
  assert.equal(execFileSync('node', [tool, empty, '--repeats', fxMd], { encoding: 'utf8' }).trim(), 'no critique files found');
  assert.equal(spawnSync('node', [tool]).status, 2);
  assert.equal(spawnSync('node', [tool, '--bogus']).status, 2);
  assert.equal(spawnSync('node', [tool, fx, '--repeats']).status, 2);
  const out = execFileSync('node', [tool, fx, '--repeats', fxMd], { encoding: 'utf8' });
  assert.match(out, /Candidates/);
  assert.match(out, /R2 Dead scroll: 2 runs/);
  assert.match(out, /TOUCH\.md: 2 runs/);
  const site = execFileSync('node', [tool, '--site', join(fx, 'runA'), '--repeats', fxMd], { encoding: 'utf8' });
  assert.match(site, /^a hole: R1 A link not in facts\.json \(1 finding\), caught by check\.mjs `links`/m);
  assert.match(site, /^a hole: R2 Dead scroll \(1 finding\), caught by check\.mjs `flow`/m);
  // runC's only finding is a plan critique that names dead scroll: the catch worked, so it is no hole
  const none = execFileSync('node', [tool, '--site', join(fx, 'runC'), '--repeats', fxMd], { encoding: 'utf8' });
  assert.equal(none.trim(), 'no recorded repeats found');
  // the real playbook file is the default
  assert.match(execFileSync('node', [tool, '--site', join(fx, 'runA')], { encoding: 'utf8' }), /^a hole: R1 A link, fact or figure not in facts\.json/m);
});

test('card critiques give no candidates unless --cards; uncited are counted, not listed', () => {
  const f = findings(fx), reps = readRepeats(md);
  assert.ok(f.some(x => x.card));
  f.push({ run: 'x', text: '1. P2 card: a card thing | no | TOUCH.md', card: true });
  const plain = group(f, reps);
  assert.equal(plain.candidates[0].runs.size, 2);
  const withCards = group(f, reps, { cards: true });
  assert.equal(withCards.candidates[0].runs.size, 3);
  assert.ok(!withCards.candidates.some(c => c.key === 'other'));
  assert.equal(plain.uncited, 0);
  const out = execFileSync('node', [tool, fx, '--repeats', fxMd], { encoding: 'utf8' });
  assert.match(out, /\d+ unmatched findings cite no playbook file/);
  assert.equal(execFileSync('node', [tool, fx, '--cards', '--repeats', fxMd], { encoding: 'utf8' }).includes('unmatched findings'), true);
});
