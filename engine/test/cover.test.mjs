// flow: a cover that never lets go. Kept out of check.test.mjs, which checks its fixtures at load.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check } from '../tools/check.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';

const FIXTURES = fileURLToPath(new URL('./fixtures/check/', import.meta.url));
const noChrome = !findChrome() && 'Chrome not installed';
const scratch = mkdtempSync(join(tmpdir(), 'tailor-cover-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
const slow = { skip: noChrome, timeout: 240000 };

const stuck = r => r.warnings.filter(w => w.startsWith('flow: cover never lets go'));
const run = dir => check(dir, { outDir: join(scratch, 'out-' + dir.split('/').pop()), chrome: findChrome(), only: ['flow'] });

test('flow: a sticky covered block with no wrapper never lets go and warns', slow, async () => {
  const w = stuck(await run(join(FIXTURES, 'flow-cover-stuck')));
  assert.equal(w.length, 1, w.join('\n'));
  assert.match(w[0], /^flow: cover never lets go: intro is still pinned at \d+px, after cover has passed/);
});

test('flow: the same page with the covered block and its cover in their own wrapper lets go: no warning', slow, async () => {
  const dir = join(scratch, 'flow-cover-wrapped');
  cpSync(join(FIXTURES, 'flow-cover-stuck'), dir, { recursive: true });
  const f = join(dir, 'index.html');
  writeFileSync(f, readFileSync(f, 'utf8').replace('<!-- pair -->', '<div class="pair">').replace('<!-- /pair -->', '</div>'));
  const r = await run(dir);
  assert.deepEqual(stuck(r), []);
  assert.ok(r.notes.some(n => n.startsWith('flow (')), r.notes.join('\n'));
});
