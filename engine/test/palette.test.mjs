import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { contrast, oklch, grade, checkPalette } from '../tools/palette.mjs';

const CLI = fileURLToPath(new URL('../tools/palette.mjs', import.meta.url));

test('black on white is 21:1', () => {
  assert.equal(contrast('#000000', '#FFFFFF'), 21);
});

test('#777 on white rounds to 4.48', () => {
  assert.equal(Math.round(contrast('#777777', '#FFFFFF') * 100) / 100, 4.48);
});

test('contrast is symmetric and accepts lower case', () => {
  assert.equal(contrast('#ffffff', '#777777'), contrast('#777777', '#FFFFFF'));
});

test('oklch of white has lightness about 1 and no chroma', () => {
  const w = oklch('#FFFFFF');
  assert.ok(Math.abs(w.l - 1) < 1e-3);
  assert.ok(w.c < 1e-3);
});

test('grades follow the thresholds', () => {
  assert.equal(grade(7), 'AAA');
  assert.equal(grade(4.5), 'AA');
  assert.equal(grade(3), 'large/UI');
  assert.equal(grade(2.99), 'decoration');
});

test('without pairs, every text or UI role is paired with every ground role', () => {
  const r = checkPalette({ ground: '#F4F5F1', 'surface-2': '#FFFFFF', ink: '#151A3A', accent: '#2D3FE0', mute: '#888888' });
  const names = r.pairs.map(p => `${p.fg}/${p.bg}`);
  assert.deepEqual(names, ['ink/ground', 'ink/surface-2', 'accent/ground', 'accent/surface-2']);
  assert.equal(r.colours.length, 5);
  assert.ok(r.pairs.every(p => typeof p.ratio === 'number' && p.grade));
});

test('explicit pairs are used as given', () => {
  const r = checkPalette({ ground: '#FFFFFF', ink: '#000000' }, [['ink', 'ground']]);
  assert.deepEqual(r.pairs.map(p => [p.fg, p.bg, p.ratio, p.grade]), [['ink', 'ground', 21, 'AAA']]);
});

test('an unknown role in a pair throws', () => {
  assert.throws(() => checkPalette({ ground: '#FFFFFF' }, [['ink', 'ground']]), /ink/);
});

test('a colour that is not #rrggbb throws', () => {
  assert.throws(() => checkPalette({ ground: 'white' }), /ground/);
});

test('the CLI prints the colours and the contrast table', () => {
  const out = execFileSync(process.execPath, [CLI, '--pairs', 'ink/ground', 'ground=#F4F5F1', 'ink=#151A3A']).toString();
  assert.match(out, /ground\s+#F4F5F1/);
  assert.match(out, /ink on ground\s+\d+\.\d\d\s+AAA/);
});

const run = args => spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });

test('--help and -h print usage and exit 0', () => {
  for (const f of ['--help', '-h']) {
    const r = run([f]);
    assert.equal(r.status, 0);
    assert.match(r.stdout, /usage/i);
  }
});

test('the CLI exits 0 when every pair reaches its target', () => {
  assert.equal(run(['ground=#FFFFFF', 'ink=#000000', 'accent=#2D3FE0']).status, 0);
});

test('the CLI exits 1 when a text pair is under 4.5 or a UI pair under 3', () => {
  const text = run(['ground=#FFFFFF', 'ink=#777777']);
  assert.equal(text.status, 1);
  assert.match(text.stdout, /ink on ground/);
  assert.equal(run(['ground=#FFFFFF', 'accent=#BBBBBB']).status, 1);
  assert.equal(run(['ground=#FFFFFF', 'accent=#777777']).status, 0);
});

test('checkPalette marks each pair ok or not', () => {
  const r = checkPalette({ ground: '#FFFFFF', ink: '#777777', accent: '#777777' });
  assert.deepEqual(r.pairs.map(p => [p.fg, p.ok]), [['ink', false], ['accent', true]]);
});

test('pencil and *-text roles are held to 4.5, rules to nothing', () => {
  assert.equal(run(['--pairs', 'pencil/ground', 'ground=#FFFFFF', 'pencil=#8A8A8A']).status, 1);
  assert.equal(run(['--pairs', 'mark-text/ground', 'ground=#FFFFFF', 'mark-text=#8A8A8A']).status, 1);
  assert.equal(run(['--pairs', 'rule/ground', 'ground=#FFFFFF', 'rule=#DDDDDD']).status, 0);
});

test('without --pairs, pencil is checked against ground', () => {
  const r = checkPalette({ ground: '#FFFFFF', pencil: '#5C5B55' });
  assert.deepEqual(r.pairs.map(p => `${p.fg}/${p.bg}`), ['pencil/ground']);
});

test('--pairs with no value is a usage error, and --help wins', () => {
  assert.equal(run(['--pairs']).status, 2);
  assert.equal(run(['--pairs', '--help']).status, 0);
});

test('a decorative mark has no target, mark-text keeps 4.5 (the COLOR.md step 6 example passes)', () => {
  assert.equal(run(['--pairs', 'mark/ground', 'ground=#F5F4F0', 'mark=#F7931E']).status, 0);
  assert.equal(run(['--pairs', 'mark-text/ground', 'ground=#F5F4F0', 'mark-text=#F7931E']).status, 1);
  const ex = run(['--pairs', 'ink/ground,pencil/ground,mark/ground,mark-text/ground,ink/mark',
    'ground=#F5F4F0', 'ink=#121210', 'pencil=#5C5B55', 'mark=#F7931E', 'mark-text=#A85400']);
  assert.equal(ex.status, 0);
  assert.doesNotMatch(ex.stdout, /FAIL/);
});

test('without pairs, on-X is checked on its surface X, not on the grounds', () => {
  const r = checkPalette({ ground: '#FFFFFF', ink: '#151A3A', accent: '#2D3FE0', 'on-accent': '#FFFFFF' });
  assert.deepEqual(r.pairs.map(p => `${p.fg}/${p.bg}`), ['ink/ground', 'accent/ground', 'on-accent/accent']);
  assert.ok(r.pairs.every(p => p.ok));
  // A correct white-on-accent palette passes the default command.
  assert.equal(run(['ground=#FFFFFF', 'ink=#151A3A', 'accent=#2D3FE0', 'on-accent=#FFFFFF']).status, 0);
  // A bad on-accent fails on the accent it sits on.
  const bad = run(['ground=#FFFFFF', 'accent=#2D3FE0', 'on-accent=#3A4AE8']);
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /on-accent on accent\s+[\d.]+\s+\S+\s+FAIL/);
});

test('without pairs, on-X with no role X falls back to the grounds', () => {
  const r = checkPalette({ ground: '#FFFFFF', surface: '#F4F5F1', 'on-dark': '#111111' });
  assert.deepEqual(r.pairs.map(p => `${p.fg}/${p.bg}`), ['on-dark/ground', 'on-dark/surface']);
});
