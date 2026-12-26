// The drawn object check: the pure warnings from a probe reading, and the check itself on the drawn-* fixtures.
// Kept out of check.test.mjs, which checks its 21 fixtures at load.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, drawnObjectWarnings, kitMarker, BROWSER_CHECKS, ONLY_NAMES } from '../tools/check.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';

const FIXTURES = fileURLToPath(new URL('./fixtures/check/', import.meta.url));
const noChrome = !findChrome() && 'Chrome not installed';
const scratch = mkdtempSync(join(tmpdir(), 'tailor-drawn-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

const drawn = r => r.warnings.filter(w => w.startsWith('drawn object: '));
const run = name => check(join(FIXTURES, name), { outDir: join(scratch, name), chrome: findChrome(), only: ['drawn object'] });

// A probe reading of a page that passes, and the page folder its still is read from.
const pageDir = join(FIXTURES, 'drawn-good');
const ok = { applies: true, stills: ['still.svg'], marker: true, hero: true, ground: true, label: true, repeats: true, last: 1, mid: 0.5, pause: false, changes: false };

test('drawn object: is a browser check and an --only name', () => {
  assert.ok(BROWSER_CHECKS.includes('drawn object'));
  assert.ok(ONLY_NAMES.includes('drawn object'));
});

test('drawn object: no warnings without a canvas in the signature, or for a page that passes', () => {
  assert.deepEqual(drawnObjectWarnings({ applies: false }, { pageDir }), []);
  assert.deepEqual(drawnObjectWarnings(null, { pageDir }), []);
  assert.deepEqual(drawnObjectWarnings(ok, { pageDir }), []);
});

test('drawn object: 1, no still on disk', () => {
  for (const stills of [[], ['missing.svg'], ['data:image/svg+xml,%3Csvg%3E'], ['https://example.com/still.png']]) {
    const w = drawnObjectWarnings({ ...ok, stills }, { pageDir });
    assert.equal(w.length, 1, JSON.stringify(stills));
    assert.match(w[0], /^drawn object: no still/);
  }
  assert.deepEqual(drawnObjectWarnings({ ...ok, stills: ['missing.svg', './still.svg?v=2'] }, { pageDir }), []);
});

test('drawn object: 2, no kit marker or no window.__hero', () => {
  for (const change of [{ marker: false }, { hero: false, repeats: null }, { marker: false, hero: false, repeats: null }]) {
    const w = drawnObjectWarnings({ ...ok, ...change }, { pageDir });
    assert.equal(w.length, 1, JSON.stringify(change));
    assert.match(w[0], /^drawn object: .*kit/);
  }
});

test('drawn object: 3, a canvas neither hidden nor a labelled image', () => {
  const w = drawnObjectWarnings({ ...ok, label: false }, { pageDir });
  assert.equal(w.length, 1);
  assert.match(w[0], /^drawn object: the canvas has neither aria-hidden="true" nor role="img"/);
  assert.match(w[0], /add aria-hidden="true" \(the words beside it say the same\) or role="img" with an aria-label$/);
});

test('drawn object: a scene with no sky and ground', () => {
  assert.deepEqual(drawnObjectWarnings({ ...ok, ground: false }, { pageDir }),
    ['drawn object: the scene has no ground: give the scene sky and ground, or sky and flat: true (drawn-object.md "Build it with the kit")']);
  assert.deepEqual(drawnObjectWarnings({ ...ok, ground: null }, { pageDir }), [], 'an older kit without the flag');
});

test('drawn object: a drawing that throws is one warning', () => {
  const w = drawnObjectWarnings({ ...ok, repeats: null, error: 'boom' }, { pageDir });
  assert.deepEqual(w, ["drawn object: the drawing threw (boom): fix the scene's draw"]);
});

test('drawn object: 4, the drawing does not repeat', () => {
  const w = drawnObjectWarnings({ ...ok, repeats: false }, { pageDir });
  assert.equal(w.length, 1);
  assert.match(w[0], /^drawn object: draw\(1\) .* different pixels/);
});

test('drawn object: 5, it keeps moving with no input and no pause button', () => {
  const w = drawnObjectWarnings({ ...ok, changes: true }, { pageDir });
  assert.equal(w.length, 1);
  assert.match(w[0], /^drawn object: .*no input for 6 s.*pause/);
  assert.deepEqual(drawnObjectWarnings({ ...ok, changes: null, pause: true }, { pageDir }), []);
});

test('drawn object: the kit marker is read from the page and its local scripts', () => {
  assert.equal(kitMarker('<script>/* tailor-kit stops v1 */</script>', pageDir), true);
  assert.equal(kitMarker('<script src="../../../../kit/stops.js"></script>', pageDir), true);
  assert.equal(kitMarker('<script src="../../../../kit/draw.js"></script>', pageDir), false);
  assert.equal(kitMarker('<p>no script</p>', pageDir), false);
});

const slow = { skip: noChrome, timeout: 120000 };

test('drawn object: drawn-good gives no warning', slow, async () => {
  const r = await run('drawn-good');
  assert.deepEqual(drawn(r), []);
  assert.deepEqual(r.problems.filter(p => p.startsWith('script error')), []);
});

for (const [name, pattern] of [['drawn-still', /no still/], ['drawn-kit', /kit/], ['drawn-label', /aria-hidden/],
  ['drawn-repeat', /different pixels/], ['drawn-motion', /pause/], ['drawn-ground', /^drawn object: the scene has no ground: give the scene sky and ground/]]) {
  test(`drawn object: ${name} gives its one warning`, slow, async () => {
    const w = drawn(await run(name));
    assert.equal(w.length, 1, w.join('\n'));
    assert.match(w[0], pattern);
  });
}

test('drawn object: drawn-throws gives one warning and the other checks go on', slow, async () => {
  const r = await check(join(FIXTURES, 'drawn-throws'), { outDir: join(scratch, 'drawn-throws'), chrome: findChrome(),
    only: ['drawn object', 'contrast over imagery'] });
  assert.deepEqual(drawn(r), ["drawn object: the drawing threw (no glaze for this loaf): fix the scene's draw"]);
  assert.ok(!r.problems.some(p => p.startsWith('browser checks stopped')), r.problems.join('\n'));
  assert.ok(r.notes.some(n => n.startsWith('contrast over imagery: ')), r.notes.join('\n'));
});

test('drawn object: good (no canvas) is unaffected', slow, async () => {
  const r = await run('good');
  assert.deepEqual(drawn(r), []);
});
