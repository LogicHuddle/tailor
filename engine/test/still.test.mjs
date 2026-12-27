import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodePng } from '../tools/lib/png.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';
import { defaultOut, fillWarnings, FILL } from '../tools/still.mjs';

const FIXTURES = fileURLToPath(new URL('./fixtures/still/', import.meta.url));
const TOOL = fileURLToPath(new URL('../tools/still.mjs', import.meta.url));
const noChrome = !findChrome() && 'Chrome not installed';
const slow = { skip: noChrome, timeout: 120000 };
const scratch = mkdtempSync(join(tmpdir(), 'tailor-still-test-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

const run = (fixture, out) => spawnSync(process.execPath, [TOOL, join(FIXTURES, fixture), '--section', 'hero', '--out', out], { encoding: 'utf8', timeout: 110000 });

test('the default out is <site>/assets, or the file\'s folder + /assets', () => {
  const site = join(FIXTURES, 'good');
  assert.equal(defaultOut(site), join(site, 'assets'));
  assert.equal(defaultOut(join(site, 'index.html')), join(site, 'assets'));
});

test('good writes both stills and the sheet, and exits 0', slow, () => {
  const out = join(scratch, 'good', 'assets');
  const r = run('good', out);
  assert.equal(r.status, 0, r.stderr + r.stdout);
  const wide = join(out, 'hero-wide.png'), phone = join(out, 'hero-phone.png');
  const sheet = join(scratch, 'good', 'check', 'still', 'hero-stops.png');
  for (const f of [wide, phone, sheet]) {
    assert.ok(existsSync(f), f);
    assert.ok(r.stdout.includes(f), `prints ${f}`);
  }
  const w = decodePng(readFileSync(wide)), p = decodePng(readFileSync(phone)), s = decodePng(readFileSync(sheet));
  assert.equal(w.width, 1440);
  assert.equal(p.width, 390);
  assert.ok(w.width > w.height && p.height > p.width, 'wide is landscape, phone portrait');
  assert.ok(s.width > 800 && s.height > 400, `sheet ${s.width}x${s.height}`);
  assert.match(r.stdout, /^object at 1440x900 t 1: x [\d.]+ y [\d.]+ w [\d.]+ h [\d.]+ of the canvas$/m, 'prints each stop\'s box');
  assert.doesNotMatch(r.stdout, /object too small/);
});

test('an object too small for its stage warns at both widths, and still exits 0', slow, () => {
  const r = run('tiny', join(scratch, 'tiny', 'assets'));
  assert.equal(r.status, 0, r.stderr + r.stdout);
  const w = r.stdout.split('\n').filter(l => l.startsWith('warn: object too small'));
  assert.equal(w.length, 2, r.stdout);
  assert.match(w[0], /^warn: object too small at 1440x900: at its widest stop \(t [\d.]+\) it fills [\d.]+ of the height \(want 0\.45\+\) and [\d.]+ of the width \(want 0\.35\+\)/);
  assert.match(w[1], /^warn: object too small at 390x844: .* of the height \(want 0\.45\+\)/);
});

test('fillWarnings: the widest stop against FILL', () => {
  assert.deepEqual(FILL, { height: 0.45, width: 0.35, diff: 24 });
  const b = (size, t, w, h) => ({ size, t, box: { x: 0.3, y: 0.2, w, h } });
  assert.deepEqual(fillWarnings([b('1440x900', 0, 0.2, 0.3), b('1440x900', 1, 0.4, 0.6), b('390x844', 1, 0.7, 0.5)]), []);
  assert.equal(fillWarnings([b('1440x900', 1, 0.3, 0.6)]).length, 1, 'too narrow on wide');
  assert.deepEqual(fillWarnings([b('390x844', 1, 0.3, 0.6)]), [], 'width is not read on phone');
  assert.match(fillWarnings([{ size: '390x844', t: 1, box: null }])[0], /nothing drawn/);
});

test('leaky exits 1 with the message', slow, () => {
  const r = run('leaky', join(scratch, 'leaky', 'assets'));
  assert.equal(r.status, 1, r.stderr + r.stdout);
  assert.match(r.stdout + r.stderr, /draw is not repeatable at 1440x900/);
  assert.ok(!existsSync(join(scratch, 'leaky', 'check', 'still', 'hero-stops.png')), 'no sheet for a draw that does not repeat');
  for (const f of ['hero-wide.png', 'hero-phone.png']) assert.ok(!existsSync(join(scratch, 'leaky', 'assets', f)), `no still ${f} for a draw that does not repeat`);
  assert.ok(!existsSync(join(scratch, 'leaky', 'assets')), 'nothing written to --out');
  assert.doesNotMatch(r.stdout, /\.png/, 'prints no paths');
});

test('a page with no __hero exits 2', slow, () => {
  const r = run('none', join(scratch, 'none', 'assets'));
  assert.equal(r.status, 2, r.stderr + r.stdout);
  assert.match(r.stderr, /__hero/);
});
