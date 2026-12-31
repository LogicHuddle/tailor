// install.mjs is what `npx @logichuddle/tailor` runs. A stand-in `claude` records what it is asked to do.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { STEPS } from '../tools/install.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'tailor-install-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
let n = 0;
// Runs the package's command through a link, as npx does. `failOn`: a word that makes the stand-in fail.
function run(args = [], { claude = true, failOn = 'nothing' } = {}) {
  const dir = mkdtempSync(join(scratch, `r${n++}-`)), log = join(dir, 'log');
  if (claude) writeFileSync(join(dir, 'claude'), `#!/bin/sh\necho "$*" >> "${log}"\ncase "$*" in *"${failOn}"*) exit 1;; esac\n`, { mode: 0o755 });
  const bin = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).bin.tailor;
  symlinkSync(join(ROOT, bin), join(dir, 'tailor'));
  const r = spawnSync(process.execPath, [join(dir, 'tailor'), ...args], { encoding: 'utf8', env: { PATH: `${dir}:/usr/bin:/bin` } });
  return { ...r, asked: existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n') : [] };
}

test('it runs the plugin commands in order and says to restart', () => {
  const r = run();
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(r.asked, ['--version', ...STEPS.map(s => s.join(' '))]);
  assert.match(r.stdout, /Restart Claude Code/);
});

test('a failed command stops it, is named, and exits 1', () => {
  const r = run([], { failOn: 'plugin install' });
  assert.equal(r.status, 1);
  assert.equal(r.asked.at(-1), 'plugin install tailor@logichuddle');
  assert.match(r.stderr, /This command failed: claude plugin install/);
  assert.doesNotMatch(r.stdout, /ready/);
});

test('without Claude Code it says where to get it and exits 2', () => {
  const r = run([], { claude: false });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Claude Code was not found/);
});

test('--help and a wrong argument install nothing', () => {
  const help = run(['--help']), wrong = run(['--force']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /npx @logichuddle\/tailor/);
  assert.equal(wrong.status, 2);
  assert.deepEqual([...help.asked, ...wrong.asked], []);
});

test('the names it installs are the ones in the manifests', () => {
  const json = f => JSON.parse(readFileSync(join(ROOT, '.claude-plugin', f), 'utf8'));
  const id = `${json('plugin.json').name}@${json('marketplace.json').name}`;
  assert.equal(STEPS[2].at(-1), id);
  assert.equal(STEPS[3].at(-1), id);
  assert.equal(STEPS[1].at(-1), json('marketplace.json').name);
});
