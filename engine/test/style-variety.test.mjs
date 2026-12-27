// Style variety across sites: the log's lead style and photo use, the limits on repeats, `styles` and `backfill-styles`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validate, pick, logOffered, logDraft, styleName, styleNames, styleReport, backfillStyles, readLog, countedSites, STYLE_LIMITS } from '../tools/choices.mjs';

const FIXTURE = fileURLToPath(new URL('./fixtures/choices/', import.meta.url));
const CLI = fileURLToPath(new URL('../tools/choices.mjs', import.meta.url));
const HEAD11 = '| date | slug | kind | card | slot | status | skeleton | lead study | motion_idea | display face | dials V/M/D |\n|---|---|---|---|---|---|---|---|---|---|---|\n';
const HEAD8 = '| date | slug | kind | world | hero pattern | dials V/M/D | display face | colour carrying the page |\n|---|---|---|---|---|---|---|---|\n';
const OLD8 = '| 2026-12-01 | old-shop | business | tickets | pinned ticket | 4 / 8 / 5 | Work Sans | light, accent #1F5C3A |';

function sites(t) {
  const root = mkdtempSync(join(tmpdir(), 'tailor-style-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'sites');
  mkdirSync(dir);
  return dir;
}
const logOf = dir => join(dir, 'DIRECTIONS-LOG.md');
const readRaw = dir => readFileSync(logOf(dir), 'utf8');
let n = 0;     // every row its own skeleton and study, so only the style rules can fire
const row11 = (slug, status = 'draft', card = 'fast') => `| 2026-12-02 | ${slug} | business | ${card} | draft | ${status} | sk${++n} | s${n} | scroll-scrubbed | Work Sans | 4/8/5 |`;
const row = (slug, style, photo = 'none', status = 'draft', card = 'fast') => `${row11(slug, status, card)} ${style} | ${photo} |`;
const writeLog = (dir, rows, head = HEAD11) => writeFileSync(logOf(dir), head + rows.join('\n') + '\n');
// 30 other sites; `at` maps an index (0 the oldest) to [style, photo]
const thirty = (at = {}) => Array.from({ length: 30 }, (_, i) => row(`shop-${i}`, ...(at[i] ?? ['material', 'none'])));

const DESIGN = { kind: 'business', type: { display: 'Work Sans' }, dials: { variance: 4, motion: 8, density: 5 },
  axes: { skeleton: 'board', motion_idea: 'scroll-scrubbed', colour_use: 'blocks' }, styles: ['styles/bauhaus.md'], photo_use: 'framed',
  colour_strategy: 'restrained', colors: { ground: '#F4F2EC', ink: '#14171A', accent: '#1F5C3A' } };
function draft(dir, slug, edit = {}) {
  mkdirSync(join(dir, slug), { recursive: true });
  writeFileSync(join(dir, slug, 'design.json'), JSON.stringify({ ...DESIGN, ...edit }));
  return join(dir, slug);
}
function full(dir, edit) {
  const s = join(dir, 'fernhill-cycle-works');
  cpSync(FIXTURE, s, { recursive: true });
  if (edit) {
    const d = JSON.parse(readFileSync(join(s, 'choices.json'), 'utf8'));
    edit(d);
    writeFileSync(join(s, 'choices.json'), JSON.stringify(d, null, 2));
  }
  return s;
}
const cli = (...a) => spawnSync(process.execPath, [CLI, ...a], { encoding: 'utf8' });

test('a style has one name, whatever path it is written with', () => {
  for (const s of ['bauhaus', 'styles/bauhaus.md', 'playbook/styles/bauhaus.md', ' Bauhaus ']) assert.equal(styleName(s), 'bauhaus');
  assert.equal(styleName(undefined), 'unknown');
  assert.ok(styleNames().includes('bauhaus') && !styleNames().includes('INDEX'));
});

test('8-, 11- and 13-column rows parse, and unknown is null', t => {
  const dir = sites(t);
  writeLog(dir, [OLD8, row11('mid'), row('new', 'bauhaus', 'framed'), row('blank', 'unknown', 'unknown')]);
  const rows = readLog(logOf(dir));
  assert.deepEqual(rows.map(r => [r.slug, r.style, r.photo]), [['old-shop', null, null], ['mid', null, null], ['new', 'bauhaus', 'framed'], ['blank', null, null]]);
  assert.equal(rows[0].skeleton, null);
  assert.match(rows[1].skeleton, /^sk\d+$/);
});

for (const [name, head, rows] of [['8', HEAD8, [OLD8, row11('mid')]], ['11', HEAD11, [OLD8, row11('mid'), row11('mid-2')]]])
  test(`rewriting a log with an ${name}-column header loses no rows and moves no cells`, t => {
    const dir = sites(t);
    writeLog(dir, rows, head);
    logDraft(draft(dir, 'mine'));
    const lines = readRaw(dir).split('\n');
    for (const r of rows) assert.ok(lines.includes(r), r);
    assert.equal(lines.filter(l => l.startsWith('| date |')).length, 1);
    assert.match(lines.find(l => l.startsWith('| date |')), /\| dials V\/M\/D \| lead style \| photo use \| colour strategy \|$/);
    assert.match(lines.find(l => l.includes('| mine |')), /\| 4\/8\/5 \| bauhaus \| framed \| restrained \|$/);
  });

test('one design counts per site: picked, else recommended, else draft; offered and benched never', t => {
  const dir = sites(t);
  writeLog(dir, [row('x', 'bento', 'none', 'draft'), row('x', 'bauhaus', 'none', 'picked', 'c'), row('x', 'material', 'none', 'recommended', 'c'),
    row('y', 'bento', 'none', 'offered', 'a'), row('y', 'bento', 'none', 'benched', 'd'), row('y', 'aurora', 'none', 'recommended', 'c'), row('y', 'bento', 'none', 'offered', 'b'),
    row('z', 'bento', 'none', 'offered', 'a')]);
  assert.deepEqual(countedSites(readLog(logOf(dir))).map(r => [r.slug, r.style]), [['x', 'bauhaus'], ['y', 'aurora']]);
});

test('five cards from one site are one site', t => {
  const dir = sites(t);
  // shop-a used bauhaus; two sites follow it, each with five cards: bauhaus is still 3 sites back
  const five = s => ['a', 'b', 'c', 'd', 'e'].map((c, i) => row(s, 'material', 'none', ['offered', 'offered', 'recommended', 'benched', 'benched'][i], c));
  writeLog(dir, [row('shop-a', 'bauhaus'), ...five('shop-b'), ...five('shop-c')]);
  assert.throws(() => logDraft(draft(dir, 'mine')), /bauhaus.*last 3 sites/s);
  writeLog(dir, [row('shop-a', 'bauhaus'), ...five('shop-b'), ...five('shop-c'), ...five('shop-d')]);
  logDraft(draft(dir, 'mine'));
  // five bauhaus cards of one site are one use, not five
  const same = ['a', 'b', 'c', 'd', 'e'].map((c, i) => row('shop-a', 'bauhaus', 'none', ['offered', 'offered', 'recommended', 'benched', 'benched'][i], c));
  writeLog(dir, [...same, row('p', 'bento'), row('q', 'bento'), row('r', 'bento')]);
  assert.equal(styleReport(join(dir, 'mine')).styles.find(s => s.name === 'bauhaus').count, 1);
});

test('log-draft refuses a style used by any of the last 3 sites, exits 1 and leaves the log unchanged', t => {
  const dir = sites(t);
  for (const at of [27, 28, 29]) {
    writeLog(dir, thirty({ [at]: ['bauhaus', 'none'] }));
    const before = readRaw(dir), r = cli('log-draft', draft(dir, 'mine'));
    assert.equal(r.status, 1, r.stdout);
    assert.match(r.stderr, /bauhaus.*last 3 sites/s);
    assert.equal(readRaw(dir), before);
  }
  writeLog(dir, thirty({ 26: ['bauhaus', 'none'] }));
  assert.equal(cli('log-draft', join(dir, 'mine')).status, 0);
});

test('a refused first draft makes no log file', t => {
  const dir = sites(t);
  assert.throws(() => logDraft(draft(dir, 'mine', { photo_use: undefined })), /photo_use/);
  assert.ok(!existsSync(logOf(dir)));
});

test('a fifth use of a style in 30 sites is refused; a fourth is allowed, and older sites are out of the window', t => {
  const dir = sites(t), b = ['bauhaus', 'none'];
  writeLog(dir, thirty({ 0: b, 5: b, 10: b }));
  logDraft(draft(dir, 'mine'));
  writeLog(dir, thirty({ 0: b, 5: b, 10: b, 15: b }));
  assert.throws(() => logDraft(draft(dir, 'mine')), /4 of the last 30 sites/);
  writeLog(dir, [...thirty({ 0: b, 5: b, 10: b, 15: b }), row('one-more', 'material')]);
  logDraft(draft(dir, 'mine'));
});

test("a site's own rows are ignored, and re-logging the same look keeps its place", t => {
  const dir = sites(t);
  writeLog(dir, [row('a', 'bento'), row('mine', 'bauhaus', 'framed'), row('b', 'bento'), row('c', 'bento')]);
  logDraft(draft(dir, 'mine'));
  // a later site took the style when it was free again; the site that had it first is not blocked by it
  writeLog(dir, [row('mine', 'bauhaus', 'framed'), row('a', 'bento'), row('b', 'bento'), row('c', 'bento'), row('later', 'bauhaus')]);
  logDraft(draft(dir, 'mine'));
  assert.deepEqual(readLog(logOf(dir)).map(r => r.slug), ['mine', 'a', 'b', 'c', 'later']);
  // changing to a style someone used since is a new use
  writeLog(dir, [row('mine', 'material', 'framed'), row('a', 'bento'), row('later', 'bauhaus')]);
  assert.throws(() => logDraft(draft(dir, 'mine')), /last 3 sites/);
});

test('a full-bleed photo first screen is refused at 10 of 30; other uses and unknown values do not count', t => {
  const dir = sites(t), names = styleNames().filter(s => s !== 'bauhaus');
  const log = (k, photo) => writeLog(dir, Array.from({ length: 30 }, (_, i) => row(`s-${i}`, names[i % names.length], i < k ? photo : 'none')));
  const site = draft(dir, 'mine', { photo_use: 'full-bleed' });
  log(10, 'full-bleed');
  assert.throws(() => logDraft(site), /full-bleed.*10 of the last 30/s);
  logDraft(draft(dir, 'other', { photo_use: 'framed' }));
  log(9, 'full-bleed');
  logDraft(site);
  log(30, 'unknown');
  logDraft(site);
  log(30, 'framed');
  logDraft(site);
  writeLog(dir, Array.from({ length: 30 }, (_, i) => row(`s-${i}`, 'unknown', 'none')));
  logDraft(draft(dir, 'mine'));
});

test('log-draft needs a lead style from the library and a known photo_use', t => {
  const dir = sites(t);
  assert.throws(() => logDraft(draft(dir, 'mine', { styles: [] })), /lead style/);
  assert.throws(() => logDraft(draft(dir, 'mine', { styles: ['styles/no-such.md'] })), /no-such/);
  assert.throws(() => logDraft(draft(dir, 'mine', { photo_use: 'huge' })), /photo_use must be one of full-bleed, framed, cut-out, treated, none/);
});

test("log-draft refuses another site's skeleton and lead study", t => {
  const dir = sites(t);
  writeLog(dir, ['| 2026-12-02 | twin | business | c | pick | picked | board | none | scroll-scrubbed | Work Sans | 4/8/5 | bento | none |']);
  assert.throws(() => logDraft(draft(dir, 'mine')), /repeats twin's picked card/);
});

test("style_reason lifts the block only with the owner's words, naming the style", t => {
  const dir = sites(t);
  writeLog(dir, thirty({ 29: ['bauhaus', 'none'] }));
  const before = readRaw(dir);
  for (const bad of ['', '   ', 'It suits the subject best.', 'The owner said: ""', 'The owner said: "I love the photos"', 'bauhaus "is right" here', true])
    assert.throws(() => logDraft(draft(dir, 'mine', { style_reason: bad })), /last 3 sites/, String(bad));
  assert.equal(readRaw(dir), before);
  for (const good of ['The owner said: "make it Bauhaus"', 'Owner: “a bauhaus look, please”', 'The owner ran "/tailor:design --restyle x --style bauhaus"'])
    logDraft(draft(dir, 'mine', { style_reason: good }));
});

test('validate: a blocked recommended card is a problem, any other card a warning; style_reason lifts it', t => {
  const dir = sites(t);
  writeLog(dir, [row('other', 'storybook-illustrated'), row('other-2', 'kinetic-type-poster')]);
  const s = full(dir), r = validate(s);
  assert.ok(r.problems.some(p => /^c: .*storybook-illustrated.*last 3 sites/.test(p)), JSON.stringify(r));
  assert.ok(!r.problems.some(p => /^[ab]:/.test(p)));
  assert.ok(r.warnings.some(w => /^b: .*kinetic-type-poster.*last 3 sites/.test(w)));
  assert.throws(() => logOffered(s), /last 3 sites/);
  const ok = full(dir, d => { d.choices[2].style_reason = 'The owner said: "like a storybook"'; });
  assert.deepEqual(validate(ok).problems, []);
  assert.ok(validate(ok).warnings.some(w => /^c: .*style_reason/.test(w)));
  assert.match(pick(ok, 'c', { say() {} }).style_reason, /storybook/);
});

test('validate: photo_use is required on every card, and pick carries it', t => {
  const dir = sites(t);
  const r = validate(full(dir, d => { delete d.choices[0].photo_use; d.choices[1].photo_use = 'big'; }));
  for (const id of ['a', 'b']) assert.ok(r.problems.some(p => p.startsWith(`${id}: photo_use must be one of`)), JSON.stringify(r.problems));
  const s = full(dir, d => { d.choices[0].photo_use = 'treated'; });
  assert.equal(pick(s, 'a', { say() {} }).photo_use, 'treated');
  assert.match(readRaw(dir), /\| skeuomorphism-tactile \| treated \| restrained \|\n$/);
});

test('a bare style name passes like its path', t => {
  const dir = sites(t);
  assert.deepEqual(validate(full(dir, d => { d.choices[2].styles = ['storybook-illustrated']; })).problems, []);
});

test('a restyle does not count its original as another site', t => {
  const dir = sites(t);
  writeLog(dir, ['| 2026-12-02 | orig | business | fast | draft | draft | board | none | scroll-scrubbed | Work Sans | 4/8/5 | bauhaus | none |']);
  assert.throws(() => logDraft(draft(dir, 'mine')), /last 3 sites/);
  logDraft(draft(dir, 'mine', { restyle_of: 'orig' }));
  assert.deepEqual(readLog(logOf(dir)).map(r => r.slug), ['orig', 'mine']);
  assert.throws(() => logDraft(draft(dir, 'third')), /last 3 sites/);
});

test('styles lists every style with its count and why it is blocked', t => {
  const dir = sites(t), b = ['bauhaus', 'full-bleed'], m = ['bento', 'full-bleed'];
  writeLog(dir, thirty({ 0: b, 1: b, 2: b, 3: b, 4: m, 5: m, 6: m, 7: ['collage-cutout', 'full-bleed'], 8: ['flat-minimal', 'full-bleed'], 9: ['swiss-editorial', 'full-bleed'] }));
  mkdirSync(join(dir, 'shop-29', 'check'), { recursive: true });
  writeFileSync(join(dir, 'shop-29', 'check', 'desktop.png'), '');
  const r = cli('styles', join(dir, 'not-made-yet'));
  assert.equal(r.status, 0, r.stderr);
  for (const s of styleNames()) assert.match(r.stdout, new RegExp(`^\\s*(allowed|blocked)\\s+\\d+\\s+${s}\\b`, 'm'));
  assert.match(r.stdout, /blocked\s+4\s+bauhaus.*4 of the last 30/);
  assert.match(r.stdout, /blocked\s+20\s+material.*last 3 sites/);
  assert.match(r.stdout, /allowed\s+3\s+bento/);
  assert.match(r.stdout, /blocked\s+10\s+full-bleed.*10 of the last 30/);
  assert.ok(r.stdout.includes(join(dir, 'shop-29', 'check', 'desktop.png')));
  assert.ok(!existsSync(join(dir, 'not-made-yet')));
});

test('styles with no log allows everything', t => {
  assert.ok(styleReport(join(sites(t), 'x')).styles.every(s => s.count === 0 && !s.why));
});

test('backfill fills missing values from design.json, keeps the known ones, and is safe to run twice', t => {
  const dir = sites(t);
  draft(dir, 'lead', { styles: ['cinematic-photo-video-led'], photo_use: undefined, axes: { colour_use: 'photo-led' } });
  draft(dir, 'plain', { photo_use: undefined });
  draft(dir, 'known', { styles: ['bento'] });
  draft(dir, 'old-shop');
  draft(dir, 'bad');
  writeFileSync(join(dir, 'bad', 'design.json'), '{');
  const offered = row11('known', 'offered', 'a');
  writeLog(dir, [OLD8, row11('lead'), row11('plain'), row('known', 'material', 'none'), row11('gone'), row11('bad'), offered]);
  const r = cli('backfill-styles', dir);
  assert.equal(r.status, 0, r.stderr);
  const once = readRaw(dir);
  assert.deepEqual(readLog(logOf(dir)).map(x => [x.slug, x.style, x.photo]), [['old-shop', 'bauhaus', 'framed'], ['lead', 'cinematic-photo-video-led', 'full-bleed'],
    ['plain', 'bauhaus', null], ['known', 'material', 'none'], ['gone', null, null], ['bad', null, null], ['known', null, null]]);
  assert.ok(once.includes(offered), "an offered card is not the site's design");
  assert.equal(cli('backfill-styles', dir).status, 0);
  assert.equal(readRaw(dir), once);
  assert.throws(() => backfillStyles(join(dir, 'lead')), /no .*DIRECTIONS-LOG/);
});

test('the limits', () => { assert.deepEqual(STYLE_LIMITS, { window: 30, gap: 3, uses: 4, fullBleed: 10 }); });

test('one rule, one wording: every file that asks for the house style look carries the same sentence', () => {
  const rule = 'With logo, words and colours removed, would these look like one house style? If yes, change layout, shapes and imagery, not the motion.';
  for (const f of ['playbook/DIRECTIONS.md', 'agents/critic.md', 'skills/studio/steps/fast.md', 'skills/studio/steps/03b-directions-critique.md']) {
    const text = readFileSync(fileURLToPath(new URL(`../../${f}`, import.meta.url)), 'utf8');
    assert.ok(text.includes(rule), f);
    assert.equal(text.split('one house style?').length, text.split(rule).length, `${f} words it another way`);
  }
});
