import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isMain } from '../tools/lib/cli.mjs';

const TOOLS = fileURLToPath(new URL('../tools/', import.meta.url));
const run = (file, args, env) => spawnSync(process.execPath, [file, ...args], {
  encoding: 'utf8', env: { PATH: process.env.PATH, ...env },
});

// Every tool reached through a symlinked folder (a plugin dir link, npm link, macOS /var) must still run.
test('each tool runs when reached through a symlinked folder', () => {
  const d = mkdtempSync(join(tmpdir(), 'cli-link-'));
  const link = join(d, 'tools');
  symlinkSync(TOOLS, link, 'dir');
  try {
    const state = run(join(link, 'state.mjs'), []);
    assert.equal(state.status, 1);
    assert.match(state.stderr, /usage/);

    const site = mkdtempSync(join(tmpdir(), 'cli-site-'));
    const next = run(join(link, 'state.mjs'), ['next', site]);
    assert.equal(next.status, 0);
    assert.deepEqual(JSON.parse(next.stdout), { step: 'collect' });

    const palette = run(join(link, 'palette.mjs'), ['ground=#FFFFFF', 'ink=#777777']);
    assert.equal(palette.status, 1);
    assert.match(palette.stdout, /ink on ground/);

    const scrub = run(join(link, 'scrub.mjs'), []);
    assert.equal(scrub.status, 2);
    assert.match(scrub.stderr, /scrub: FAILED/);

    for (const t of ['check.mjs', 'choices.mjs', 'brand.mjs']) {
      const r = run(join(link, t), ['--help']);
      assert.ok(r.stdout.trim() || r.stderr.trim(), `${t} printed nothing through a symlink`);
    }
    rmSync(site, { recursive: true });
  } finally { rmSync(d, { recursive: true }); }
});

test('isMain compares real paths and is false with no argv[1] or a missing file', () => {
  const self = fileURLToPath(import.meta.url);
  assert.equal(isMain(import.meta.url, self), true);
  assert.equal(isMain(import.meta.url, undefined), false);
  assert.equal(isMain(import.meta.url, '/nonexistent/x.mjs'), false);
  const d = mkdtempSync(join(tmpdir(), 'cli-self-'));
  symlinkSync(self, join(d, 'self.mjs'));
  assert.equal(isMain(import.meta.url, join(d, 'self.mjs')), true);
  rmSync(d, { recursive: true });
});

test('state.mjs CLI: done then next moves on; an unknown command exits 1', () => {
  const site = mkdtempSync(join(tmpdir(), 'cli-state-'));
  const S = join(TOOLS, 'state.mjs');
  assert.equal(run(S, ['done', site, 'collect']).status, 0);
  assert.equal(JSON.parse(run(S, ['next', site]).stdout).step, 'why');
  for (const st of ['why', 'concept', 'directions-critique', 'tokens', 'options', 'pick']) assert.equal(run(S, ['done', site, st]).status, 0, st);
  assert.equal(JSON.parse(run(S, ['next', site]).stdout).step, 'prove');
  const early = run(S, ['done', site, 'plan', '{"sections":3}']);
  assert.equal(early.status, 1);
  assert.match(early.stderr, /prove is not done/);
  const bad = run(S, ['nope', site]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /unknown command/);
  rmSync(site, { recursive: true });
});

test('state.mjs CLI: format sets the run format and show reports it', () => {
  const site = mkdtempSync(join(tmpdir(), 'cli-format-'));
  const S = join(TOOLS, 'state.mjs');
  const r = run(S, ['format', site, 'astro']);
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), '{"ok":true}');
  assert.equal(JSON.parse(run(S, ['show', site]).stdout).format, 'astro');
  const bad = run(S, ['format', site, 'pdf']);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /unknown format: pdf/);
  rmSync(site, { recursive: true });
});
