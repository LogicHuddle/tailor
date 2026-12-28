// Colour: calm by default, bold by reason and rarely (playbook/COLOR.md "Calm by default"); photos before flat colour.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CALM, COLOUR_STRATEGIES, colouredShare, paletteProblems } from '../tools/lib/colour.mjs';
import { LOOK_LIMITS, backfillStyles, logDraft, readLog, styleReport, validate } from '../tools/choices.mjs';
import { check } from '../tools/check.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';

const FIXTURE = fileURLToPath(new URL('./fixtures/choices/', import.meta.url));
const HEAD = '| date | slug | kind | card | slot | status | skeleton | lead study | motion_idea | display face | dials V/M/D | lead style | photo use | colour strategy |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n';
const CALM_COLOURS = { ground: '#F3F7F6', ink: '#12303A', accent: '#F4B942' }, LOUD_COLOURS = { ground: '#F2553D', ink: '#1D0F0A', accent: '#FFC94D', green: '#17603C' };
const DESIGN = { kind: 'business', type: { display: 'Work Sans' }, dials: { variance: 4, motion: 8, density: 5 }, axes: { skeleton: 'board', motion_idea: 'scroll-scrubbed' },
  styles: ['bauhaus'], photo_use: 'framed', colour_strategy: 'restrained', colors: CALM_COLOURS };
const BOLD = { colour_strategy: 'full', colors: LOUD_COLOURS, colour_reason: 'Six tacos, each sold by the colour of its own salsa.' };
const STYLES = ['bento', 'material', 'collage-cutout', 'swiss-editorial', 'flat-minimal', 'neumorphism'];
let n = 0;
const row = (slug, colour = 'restrained', photo = 'framed', style = STYLES[n % 6]) =>
  `| 2026-12-02 | ${slug} | business | fast | draft | draft | sk${++n} | s${n} | scroll-scrubbed | Work Sans | 4/8/5 | ${style} | ${photo} |${colour ? ` ${colour} |` : ''}`;

function sites(t) {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-colour-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
const logOf = dir => join(dir, 'DIRECTIONS-LOG.md');
const writeLog = (dir, rows) => writeFileSync(logOf(dir), HEAD + rows.join('\n') + '\n');
function draft(dir, slug, edit = {}) {
  mkdirSync(join(dir, slug), { recursive: true });
  writeFileSync(join(dir, slug, 'design.json'), JSON.stringify({ ...DESIGN, ...edit }));
  return join(dir, slug);
}

test('a calm palette has a quiet ground and one strong colour', () => {
  assert.deepEqual(paletteProblems(CALM_COLOURS), []);
  assert.deepEqual(paletteProblems({ ground: '#0B1512', ink: '#EAECE0', accent: '#C9B6F2' }), []);
  assert.deepEqual(paletteProblems({ ground: '#0F3D2B', ink: '#F4EED9', accent: '#F2C230' }), [], 'a deep tinted ground is quiet');
  for (const ground of ['#F2553D', '#AEE6CB', '#FF5CA8', '#E4FA0C', '#C7DC9B', '#8CD0F7'])
    assert.match(paletteProblems({ ...CALM_COLOURS, ground }).join(), /ground .* is not quiet/, ground);
  assert.match(paletteProblems({ ...CALM_COLOURS, tomato: '#D93A24' }).join(), /2 strong colours \(accent #F4B942, tomato #D93A24\)/);
  assert.deepEqual(paletteProblems({ ...CALM_COLOURS, 'accent-2': '#E0A52F' }), [], 'two shades of one hue are one colour');
  assert.deepEqual(paletteProblems({ ...CALM_COLOURS, done: '#1A8F45', danger: '#D93A24' }), [], "a product's states are not the palette");
  assert.deepEqual(paletteProblems({ ...CALM_COLOURS, second: '#D93A24' }, { brand: true }), [], "a brand's own colours are kept");
  assert.match(paletteProblems(undefined).join(), /colors\.ground/);
});

test('log-draft needs a colour strategy, and refuses a loud palette under a calm one', t => {
  const dir = sites(t);
  assert.throws(() => logDraft(draft(dir, 'mine', { colour_strategy: undefined })), /colour_strategy must be one of restrained, committed, full, drenched/);
  for (const colour_strategy of ['restrained', 'committed'])
    assert.throws(() => logDraft(draft(dir, 'mine', { ...BOLD, colour_strategy })), /is not quiet.*not the motion/s);
  assert.ok(!existsSync(logOf(dir)));
  logDraft(draft(dir, 'mine'));
  assert.equal(readLog(logOf(dir))[0].colour, 'restrained');
});

test('bold colour needs a reason, and is refused when one of the last 4 sites was bold', t => {
  const dir = sites(t);
  for (const colour_reason of [undefined, '', 'Bold and fun'])
    assert.throws(() => logDraft(draft(dir, 'mine', { ...BOLD, colour_reason })), /colour_reason/);
  logDraft(draft(dir, 'mine', BOLD));
  for (const back of [1, 2, 3, 4]) {
    writeLog(dir, [0, 1, 2, 3, 4].map(i => row(`s-${i}`, i === 5 - back ? 'drenched' : 'restrained')));
    const before = readFileSync(logOf(dir), 'utf8');
    assert.throws(() => logDraft(draft(dir, 'mine', BOLD)), /bold colour is blocked: one of the last 4 sites/);
    assert.equal(readFileSync(logOf(dir), 'utf8'), before);
    logDraft(draft(dir, 'calm'));
  }
  writeLog(dir, [0, 1, 2, 3, 4].map(i => row(`s-${i}`, i === 0 ? 'full' : 'restrained')));
  logDraft(draft(dir, 'mine', BOLD));
  writeLog(dir, [0, 1, 2, 3, 4].map(i => row(`s-${i}`, '')));
  logDraft(draft(dir, 'mine', BOLD));
});

test("the owner's own words about colour lift the bold limit; other quotes do not", t => {
  const dir = sites(t);
  writeLog(dir, [row('s', 'full')]);
  assert.throws(() => logDraft(draft(dir, 'mine', { ...BOLD, colour_reason: 'The owner said: "make it move a lot please"' })), /bold colour is blocked/);
  logDraft(draft(dir, 'mine', { ...BOLD, colour_reason: 'The owner said: "I want it really colourful"' }));
});

test('a site that logged a bold look keeps its place', t => {
  const dir = sites(t);
  logDraft(draft(dir, 'mine', BOLD));
  writeFileSync(logOf(dir), readFileSync(logOf(dir), 'utf8') + row('later', 'full', 'framed', 'bento') + '\n');
  logDraft(draft(dir, 'mine', BOLD));
  assert.deepEqual(readLog(logOf(dir)).map(r => r.slug), ['mine', 'later']);
});

test('no photo is refused when 3 of the last 5 sites had none, unless the reason is given', t => {
  const dir = sites(t), log = k => writeLog(dir, [0, 1, 2, 3, 4].map(i => row(`s-${i}`, 'restrained', i < k ? 'none' : 'cut-out')));
  log(2);
  logDraft(draft(dir, 'mine', { photo_use: 'none' }));
  log(3);
  assert.throws(() => logDraft(draft(dir, 'mine', { photo_use: 'none' })), /3 of the last 5 sites.*frame, cut out or treat/s);
  assert.throws(() => logDraft(draft(dir, 'mine', { photo_use: 'none', no_photo_reason: 'looks better' })), /last 5 sites/);
  logDraft(draft(dir, 'mine', { photo_use: 'framed' }));
  logDraft(draft(dir, 'mine', { photo_use: 'none', no_photo_reason: 'The homes are not built yet, so there is nothing real to show.' }));
  assert.equal(styleReport(join(dir, 'other')).noPhoto.count, 3);
});

test('13-column rows stay as they are under the 14-column header, and backfill fills what design.json knows', t => {
  const dir = sites(t), old = row('old', ''), eight = '| 2026-12-01 | shop | business | tickets | pinned | 4 / 8 / 5 | Work Sans | light |';
  writeFileSync(logOf(dir), HEAD.replace(' colour strategy |', '').replace('---|\n', '\n') + [eight, old].join('\n') + '\n');
  logDraft(draft(dir, 'mine'));
  const text = readFileSync(logOf(dir), 'utf8');
  assert.ok(text.includes(old) && text.includes(eight));
  assert.equal(text.split('| date |').length, 2);
  assert.match(text, /\| photo use \| colour strategy \|/);
  draft(dir, 'old'); draft(dir, 'shop');
  backfillStyles(dir);
  const rows = readLog(logOf(dir));
  assert.deepEqual(rows.map(r => [r.slug, r.skeleton === null, r.colour]), [['shop', true, null], ['old', false, 'restrained'], ['mine', false, 'restrained']]);
  assert.equal(rows[0].style, 'bauhaus');
  assert.equal(backfillStyles(dir).filled, 0);
});

test('validate: every card says its colour strategy; a loud calm card is a problem; the bold limit binds the recommended card', t => {
  const dir = sites(t), s = join(dir, 'fernhill-cycle-works');
  const full = edit => {
    cpSync(FIXTURE, s, { recursive: true });
    const d = JSON.parse(readFileSync(join(s, 'choices.json'), 'utf8'));
    edit(d.choices); writeFileSync(join(s, 'choices.json'), JSON.stringify(d));
    return validate(s);
  };
  const has = (list, re) => assert.ok(list.some(x => re.test(x)), JSON.stringify(list));
  has(full(c => { delete c[0].colour_strategy; }).problems, /^a: colour_strategy must be one of/);
  has(full(c => { c[0].colour_strategy = 'restrained'; c[0].colors.ground = '#FF5CA8'; }).problems, /^a: .*is not quiet/);
  writeLog(dir, [row('s', 'full', 'framed', 'bento')]);
  const r = full(c => { for (const i of [0, 2]) Object.assign(c[i], { colour_strategy: 'full', colour_reason: BOLD.colour_reason }); });
  has(r.problems, /^c: bold colour is blocked/);
  has(r.warnings, /^a: bold colour is blocked/);
});

test('the styles report says whether bold colour is open', t => {
  const dir = sites(t);
  assert.equal(styleReport(join(dir, 'x')).bold.why, '');
  writeLog(dir, [row('s', 'full')]);
  const { bold } = styleReport(join(dir, 'x'));
  assert.deepEqual([bold.count, /last 4 sites \(s\)|\(s\)/.test(bold.why)], [1, true]);
});

const image = bands => {
  const width = 96, height = bands.length * 40, data = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const band = bands[Math.floor(y / 40)], c = band === 'photo' ? [(x * 37) % 256, (y * 91) % 256, (x * y) % 256] : band;
    c.forEach((v, k) => { data[(y * width + x) * 3 + k] = v; });
  }
  return { width, height, channels: 3, data };
};
test('colouredShare counts flat coloured grounds, not neutrals, dark tints or photos', () => {
  const white = [255, 255, 255], red = [242, 85, 61], plum = [42, 26, 56];
  assert.equal(colouredShare(image([white, plum, 'photo', white])), 0);
  assert.equal(colouredShare(image([white, red, white, white])), 25);
  assert.equal(colouredShare(image([red, red])), 100);
});

test('the limits', () => {
  assert.deepEqual([CALM.share, LOOK_LIMITS], [25, { boldGap: 4, noPhoto: 3, noPhotoOf: 5 }]);
  assert.deepEqual(COLOUR_STRATEGIES, ['restrained', 'committed', 'full', 'drenched']);
});

test('one rule, one wording: every file that judges colour carries the same sentence', () => {
  const rule = 'Is the page louder than this subject needs? If yes, quieten the grounds and keep one strong colour, not the motion.';
  for (const f of ['playbook/COLOR.md', 'playbook/DIRECTIONS.md', 'agents/critic.md', 'skills/studio/steps/fast.md', 'skills/studio/steps/03b-directions-critique.md']) {
    const text = readFileSync(fileURLToPath(new URL(`../../${f}`, import.meta.url)), 'utf8');
    assert.ok(text.includes(rule), f);
    assert.equal(text.split('louder than this subject needs?').length, text.split(rule).length, `${f} words it another way`);
  }
});

const noBrowser = !findChrome();
test('check: a calm page with too much coloured ground fails; a bold one and a page with no strategy do not', { skip: noBrowser && 'no browser' }, async t => {
  const dir = sites(t), s = join(dir, 'x');
  mkdirSync(s);
  const page = coloured => `<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>x</title><body style="margin:0"><h1>x</h1>${
    [0, 1, 2, 3, 4].map(i => `<section style="height:900px;background:${i < coloured ? '#F2553D' : '#fff'}">x</section>`).join('')}`;
  const run = async (coloured, design) => {
    writeFileSync(join(s, 'index.html'), page(coloured));
    if (design) writeFileSync(join(s, 'design.json'), JSON.stringify(design)); else rmSync(join(s, 'design.json'), { force: true });
    return (await check(s, { only: ['colour'] })).problems.filter(p => p.startsWith('colour:'));
  };
  assert.match((await run(2, { colour_strategy: 'restrained' })).join(), /^colour: \d\d% of the page sits on coloured grounds.*25%/);
  assert.deepEqual(await run(1, { colour_strategy: 'committed' }), []);
  assert.deepEqual(await run(5, { colour_strategy: 'full' }), []);
  assert.deepEqual(await run(5, null), []);
});
