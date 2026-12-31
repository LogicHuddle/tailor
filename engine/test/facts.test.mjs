import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadFacts, numbersAllowed } from '../tools/lib/facts.mjs';
import { check, factCoverage } from '../tools/check.mjs';

const FIXTURE = fileURLToPath(new URL('./fixtures/check/good/', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'tailor-facts-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
let n = 0;
// A temp site: the page from the good fixture and the given facts.json.
function site(facts, html) {
  const dir = join(scratch, `s${n++}`);
  cpSync(FIXTURE, dir, { recursive: true });
  writeFileSync(join(dir, 'facts.json'), JSON.stringify(facts));
  if (html) writeFileSync(join(dir, 'index.html'), html);
  return dir;
}
const has = (list, re) => assert.ok(list.some(x => re.test(x)), `nothing matches ${re}: ${JSON.stringify(list)}`);

test('a found fact without a source is a problem', () => {
  const l = loadFacts(site({ mode: 'real', facts: [{ id: 'a', text: 'Open since 2011', status: 'found' }] }));
  has(l.problems, /found fact 'a' has no source/);
});

test('sample facts in real or thin mode are problems; in idea mode they are not', () => {
  const facts = [{ id: 's', text: 'From ₹800', status: 'sample' }];
  for (const mode of ['real', 'thin', undefined]) has(loadFacts(site({ mode, facts })).problems, /sample fact 's' in (real|thin) mode/);
  assert.deepEqual(loadFacts(site({ mode: 'idea', facts })).problems, []);
});

test('unknown status, missing id and missing text are problems', () => {
  const l = loadFacts(site({ mode: 'idea', facts: [{ id: 'a', text: 'x', status: 'maybe' }, { text: 'y', status: 'missing' }, { id: 'c', status: 'missing' }] }));
  has(l.problems, /unknown status 'maybe'/);
  has(l.problems, /no id/);
  has(l.problems, /fact 'c' has no text/);
});

test('missing mode means real; legacy statuses map to found with a warning, guessed is listed', () => {
  const l = loadFacts(site({ facts: [
    { id: 'a', text: 'A', status: 'verified', source: 'u' }, { id: 'b', text: 'B', status: 'client', source: 'client' },
    { id: 'c', text: 'C', status: 'guessed', source: 'u' }] }));
  assert.equal(l.mode, 'real');
  assert.deepEqual(l.facts.map(f => f.status), ['found', 'found', 'found']);
  assert.deepEqual(l.problems, []);
  has(l.warnings, /old status words/);
  assert.deepEqual(l.guessed, [{ id: 'c', text: 'C' }]);
});

test('numbersAllowed: found, sample (idea), the rest of the file and allowed_numbers; never missing', () => {
  const raw = { mode: 'idea', contact: { phone: '080 1234' }, allowed_numbers: ['9,000'], facts: [
    { id: 'a', text: 'Since 2011', status: 'found', source: 'u' }, { id: 's', text: 'From ₹1,800', status: 'sample' },
    { id: 'm', text: 'Rated 4.9', status: 'missing' }] };
  const set = numbersAllowed(loadFacts(site(raw)));
  for (const x of ['2011', '1800', '080', '1234', '9000']) assert.ok(set.has(x), x);
  assert.ok(!set.has('4.9'));
  assert.ok(!numbersAllowed(loadFacts(site({ ...raw, mode: 'real' }))).has('1800'));
});

const PAGE_NUMBERS = ['3', '4', '40', '1998']; // numbers the good fixture's own copy shows
const page = price => readFileSync(join(FIXTURE, 'index.html'), 'utf8').replace(/<\/main>/, `<p>Prices from ${price}</p></main>`);
test('factCoverage: the licence name CC0 is not a number; a bare 0 and a version still are', () => {
  const none = new Set();
  assert.deepEqual(factCoverage('Stone and sky photographs: Poly Haven, CC0', none), []);
  has(factCoverage('CC0 pictures, 0 fees', none), /number '0'/);
  has(factCoverage('CC BY 4.0', none), /number '4.0'/);
});

test('check: an idea-mode sample price on the page is not flagged; a number from no fact is', async () => {
  const facts = { mode: 'idea', allowed_numbers: PAGE_NUMBERS, facts: [{ id: 'p', text: 'Prices from ₹800', status: 'sample' }] };
  const ok = await check(site(facts, page('₹800')), { outDir: join(scratch, 'o1'), chrome: '/nowhere/chrome' });
  assert.ok(!ok.problems.some(p => /fact coverage/.test(p)), JSON.stringify(ok.problems));
  assert.deepEqual(ok.samples, [{ id: 'p', text: 'Prices from ₹800' }]);
  const bad = await check(site(facts, page('₹777')), { outDir: join(scratch, 'o2'), chrome: '/nowhere/chrome' });
  has(bad.problems, /number '777'/);
});

test('check: missing facts are listed as gaps, never problems, and their numbers are not allowed', async () => {
  const facts = { mode: 'real', allowed_numbers: PAGE_NUMBERS, facts: [{ id: 'r', text: 'Rated 4.9 by clients', status: 'missing' }] };
  const r = await check(site(facts, page('4.9')), { outDir: join(scratch, 'o3'), chrome: '/nowhere/chrome' });
  assert.deepEqual(r.gaps, [{ id: 'r', text: 'Rated 4.9 by clients' }]);
  assert.ok(!r.problems.some(p => /^facts:/.test(p)));
  has(r.problems, /number '4.9'/);
  assert.deepEqual(JSON.parse(readFileSync(join(scratch, 'o3', 'result.json'), 'utf8')).gaps, r.gaps);
});

test('check: validation problems fail the check; a sample fact in real mode fails', async () => {
  const facts = { mode: 'real', facts: [{ id: 's', text: 'x', status: 'sample' }, { id: 'f', text: 'y', status: 'found' }] };
  const r = await check(site(facts), { outDir: join(scratch, 'o4'), chrome: '/nowhere/chrome' });
  assert.equal(r.pass, false);
  has(r.problems, /sample fact 's' in real mode/);
  has(r.problems, /found fact 'f' has no source/);
});

test('check: legacy words warn and guessed facts are noted', async () => {
  const facts = { facts: [{ id: 'g', text: 'Guess', status: 'guessed', source: 'u' }] };
  const r = await check(site(facts), { outDir: join(scratch, 'o5'), chrome: '/nowhere/chrome' });
  has(r.warnings, /old status words/);
  has(r.notes, /guessed fact \(check by hand\): g: Guess/);
});
