import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { setMode, markDone } from '../tools/state.mjs';
import { validate, render, pick, findChrome, BLOCK_MOVES, BLOCK_EASINGS, SLOTS, AXES, axisDiff, flatObject, motionIdeas, critiqueCards, logOffered, logDraft, logKept, previewFaults, checkPreviews, leadOf } from '../tools/choices.mjs';

const FIXTURE = fileURLToPath(new URL('./fixtures/choices/', import.meta.url));
const CLI = fileURLToPath(new URL('../tools/choices.mjs', import.meta.url));

// Every test works on its own copy in a temp folder, so the fixture (and the repo's sites/) stay clean.
// The site sits in <tmp>/sites/<slug>, so the directions log is <tmp>/sites/DIRECTIONS-LOG.md.
function site(t, edit) {
  const root = mkdtempSync(join(tmpdir(), 'tailor-choices-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'sites', 'fernhill-cycle-works');
  cpSync(FIXTURE, dir, { recursive: true });
  if (edit) {
    const data = JSON.parse(readFileSync(join(dir, 'choices.json'), 'utf8'));
    edit(data);
    writeFileSync(join(dir, 'choices.json'), JSON.stringify(data, null, 2));
  }
  return dir;
}
const fails = (r, re) => {
  assert.equal(r.ok, false, 'expected validation to fail');
  assert.ok(r.problems.some(p => re.test(p)), `no problem matching ${re}: ${JSON.stringify(r.problems)}`);
};
const quiet = () => {};

test('the fixture validates: three choices, no problems, no warnings', t => {
  const r = validate(site(t));
  assert.deepEqual(r, { ok: true, problems: [], warnings: [] });
});

test('two choices fail: every set has three, or five', t => {
  fails(validate(site(t, d => d.choices.pop())), /want 3 choices, or 5 with a shortlist of 3, found 2/);
});

test('a slot that does not match its id fails', t => {
  fails(validate(site(t, d => { d.choices[0].slot = 'pick'; })), /a: slot must be "familiar"/);
});

test('a missing recommend_reason fails', t => {
  fails(validate(site(t, d => delete d.recommend_reason)), /recommend_reason missing/);
});

test('recommending a is allowed with a reason', t => {
  const r = validate(site(t, d => { d.recommended = 'a'; d.choices[0].dials.motion = 8; d.choices[0].motion = 'cinematic'; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
});

test('SLOTS fixes the three role slots and the two free ones', () => {
  assert.deepEqual(SLOTS, { a: 'familiar', b: 'different', c: 'pick', d: 'free', e: 'free' });
});

test('one choice fails', t => {
  fails(validate(site(t, d => d.choices.splice(1))), /want 3 choices, or 5 with a shortlist of 3, found 1/);
});

test('four choices fail', t => {
  fails(validate(site(t, d => d.choices.push({ ...d.choices[2], id: 'd', hero: { pattern: 'other', signature: 's' } }))),
    /want 3 choices, or 5 with a shortlist of 3, found 4/);
});

test('a missing choices.json is a problem, not a crash', t => {
  const dir = site(t);
  rmSync(join(dir, 'choices.json'));
  fails(validate(dir), /no .*choices\.json/);
});

test('missing styles fails', t => {
  fails(validate(site(t, d => delete d.choices[0].styles)), /a: styles missing/);
});

test('missing motion_files fails', t => {
  fails(validate(site(t, d => { d.choices[1].motion_files = []; })), /b: motion_files missing/);
});

test('a library path that does not exist fails', t => {
  fails(validate(site(t, d => d.choices[2].styles.push('styles/no-such-style.md'))),
    /c: styles: playbook\/styles\/no-such-style\.md not found/);
});

test('a bad motion value fails', t => {
  fails(validate(site(t, d => { d.choices[1].motion = 'wild'; })), /b: motion must be none, subtle, animated or cinematic/);
});

test('three choices from one family fail (Review focus 6)', t => {
  fails(validate(site(t, d => d.choices.forEach(c => { c.family = 'artifact'; }))), /every choice is family 'artifact'/);
});

test('an unknown family fails', t => {
  fails(validate(site(t, d => { d.choices[0].family = 'retro'; })), /a: family must be one of/);
});

test('missing why_these fails', t => {
  fails(validate(site(t, d => delete d.why_these)), /why_these missing or too short/);
});

test('a short why_these fails', t => {
  fails(validate(site(t, d => { d.why_these = 'Three different ideas for a bike shop.'; })), /why_these missing or too short/);
});

test('a missing critique file fails', t => {
  const dir = site(t);
  rmSync(join(dir, 'choices', 'critique.md'));
  fails(validate(dir), /critique missing/);
});

function critique(dir, edit) {
  const f = join(dir, 'choices', 'critique.md');
  writeFileSync(f, edit(readFileSync(f, 'utf8')));
  return dir;
}
const dropSection = id => md => md.replace(new RegExp(`### ${id}:[\\s\\S]*?(?=### |$)`), '');

test('critiqueCards reads the last section per card', () => {
  const m = critiqueCards('### a: X\nName swap: fail — any shop\nVerdict: replace\n### a: Y (re-check)\nName swap: pass — only here\nVerdict: keep\n');
  assert.deepEqual(m.get('a'), { swap: 'pass', verdict: 'keep' });
});

test('critiqueCards: a re-check without a line yields null, and other headings end a section', () => {
  const m = critiqueCards('### a: X\nName swap: pass: yes\nVerdict: keep\n### a: X (re-check)\nVerdict: keep\n## Notes\nName swap: fail - x\n');
  assert.deepEqual(m.get('a'), { swap: null, verdict: 'keep' });
});

test('a card with no critic section fails', t => {
  fails(validate(critique(site(t), dropSection('c'))), /c: not checked by the critic/);
});

test('a card the critic said to replace fails until re-checked', t => {
  const dir = critique(site(t), md => md.replace(/(### b:[\s\S]*?Verdict: )keep/, '$1replace'));
  fails(validate(dir), /b: the critic said replace/);
  const again = critique(dir, md => md + '\n### b: The truing stand (re-check)\nName swap: pass — changed.\nVerdict: keep\n');
  assert.equal(validate(again).ok, true);
});

test('a name-swap fail fails', t => {
  fails(validate(critique(site(t), md => md.replace(/(### a:[\s\S]*?Name swap: )pass/, '$1fail'))), /a: fails the name swap/);
});

test('a section missing its verdict line fails', t => {
  fails(validate(critique(site(t), md => md.replace(/(### a:[\s\S]*?)Verdict: keep\n/, '$1'))), /a: the critic's section has no "Verdict/);
});

test('unchecked: true lets a card through and warns', t => {
  const dir = critique(site(t, d => { d.choices[2].unchecked = true; }), dropSection('c'));
  const r = validate(dir);
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /c: shown unchecked/.test(w)), JSON.stringify(r.warnings));
});

test('a choice that drops a brand colour from facts.json gives a warning, not a failure (Review focus 4)', t => {
  const r = validate(site(t, d => { d.choices[2].colors.accent = '#D9A02E'; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.equal(r.warnings.length, 1, JSON.stringify(r.warnings));
  assert.match(r.warnings[0], /c: .*#E8B23A/);
});

test('brand colours match whatever the letter case', t => {
  const r = validate(site(t, d => { d.choices[0].colors.accent = '#1f5c3a'; }));
  assert.deepEqual(r.warnings, []);
});

test('ink on ground below 4.5:1 fails', t => {
  fails(validate(site(t, d => { d.choices[0].colors.ink = '#9A9890'; })), /a: ink on ground is \d\.\d\d:1, need 4\.5/);
});

test('a colour that is not #rrggbb fails', t => {
  fails(validate(site(t, d => { d.choices[0].colors.ground = 'beige'; })), /a: colors\.ground must be #rrggbb/);
});

test('a missing required field fails', t => {
  fails(validate(site(t, d => delete d.choices[1].risk)), /b: missing risk/);
});

test('a preview that does not exist fails', t => {
  fails(validate(site(t, d => { d.choices[0].preview = 'choices/zzz.html'; })), /a: preview choices\/zzz\.html not found/);
});

test('the recommended choice needs motion 8+ and "cinematic"', t => {
  fails(validate(site(t, d => { d.choices[2].dials.motion = 7; })), /c: motion 7, need 8\+/);
  fails(validate(site(t, d => { d.choices[2].motion = 'animated'; })), /c: the recommended choice is motion "cinematic"/);
});

test('the others need motion 7+', t => {
  fails(validate(site(t, d => { d.choices[0].dials.motion = 5; })), /a: motion 5, need 7\+/);
});

test('quiet_reason lifts the motion floors', t => {
  const r = validate(site(t, d => {
    d.quiet_reason = 'The owner said: "keep it still, my customers are on old phones."';
    d.choices[0].dials.motion = 3; d.choices[0].motion = 'subtle';
  }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
});

test('an unknown axis value fails', t => {
  fails(validate(site(t, d => { d.choices[0].axes.skeleton = 'carousel'; })), /a: axes.skeleton must be one of/);
});
test('motion_idea must name a motion/ file', t => {
  fails(validate(site(t, d => { d.choices[1].axes.motion_idea = 'parallax'; })), /b: axes.motion_idea/);
});
test('skeleton other needs a note', t => {
  fails(validate(site(t, d => { d.choices[2].axes.skeleton = 'other'; })), /c: skeleton_note/);
});
test('skeleton other with a note passes', t => {
  const r = validate(site(t, d => { d.choices[2].axes.skeleton = 'other'; d.choices[2].axes.skeleton_note = 'A spiral the page winds along.'; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
});
test('density must match the density dial', t => {
  fails(validate(site(t, d => { d.choices[0].dials.density = 9; d.choices[0].axes.density = 'gallery'; })), /a: axes.density/);
});
test('two cards with one skeleton fail', t => {
  fails(validate(site(t, d => { d.choices[2].axes.skeleton = d.choices[0].axes.skeleton; })), /same skeleton/);
});
test('a pair that differs on two axes fails', t => {
  fails(validate(site(t, d => {
    d.choices[2].axes = { ...d.choices[0].axes, skeleton: 'canvas', imagery: 'diagram' };
  })), /a\/c: differ on 2 axes \(skeleton, imagery\); need 3/);
});
test('b must differ from a on four axes including skeleton and motion_idea', t => {
  fails(validate(site(t, d => { d.choices[1].axes.motion_idea = d.choices[0].axes.motion_idea; })),
    /b\/a: the very different card must differ from the familiar one on 4 axes, including skeleton and motion_idea/);
});
// Review Focus #2: a brand site shares one face, so the pairs lean on type_voice and colour_use.
function brandSite(t, edit) {
  return site(t, d => {
    d.brand = true;
    for (const c of d.choices) c.type.display = 'Work Sans';
    const [a, b, c] = d.choices;
    b.dials.density = 5;
    Object.assign(a.axes, { imagery: 'artefacts', density: 'normal' });
    Object.assign(b.axes, { skeleton: 'scene', type_voice: 'display', colour_use: 'dark-ground', density: 'normal',
      motion_idea: 'scroll-scrubbed', imagery: 'artefacts' });
    // c shares a's motion_idea, density and imagery: a/c differ on exactly skeleton, type_voice, colour_use
    Object.assign(c.axes, { skeleton: 'canvas', type_voice: 'hand', colour_use: 'brand-ground', density: 'normal',
      motion_idea: a.axes.motion_idea, imagery: 'artefacts' });
    if (edit) edit(d);
  });
}
test('a brand site with one face passes when type_voice and colour_use carry the difference', t => {
  const dir = brandSite(t);
  const d = JSON.parse(readFileSync(join(dir, 'choices.json'), 'utf8'));
  assert.deepEqual(axisDiff(d.choices[0], d.choices[2]), ['skeleton', 'type_voice', 'colour_use']);
  assert.equal(new Set(d.choices.map(c => c.type.display)).size, 1);
  const r = validate(dir);
  assert.equal(r.ok, true, JSON.stringify(r.problems));
});
test('a brand site fails when one of those two axes is equal on a pair', t => {
  fails(validate(brandSite(t, d => { d.choices[2].axes.colour_use = d.choices[0].axes.colour_use; })), /a\/c: differ on 2 axes/);
});
test('missing philosophy fails', t => {
  fails(validate(site(t, d => delete d.choices[1].philosophy)), /b: philosophy missing/);
});
const flat = c => Object.assign(c.axes, { imagery: 'illustration', motion_idea: 'product-in-motion' });
test('flatObject: an object on a stage, or moved as one, that is drawn', () => {
  assert.equal(flatObject({ imagery: 'illustration', skeleton: 'object-stage', motion_idea: 'scroll-scrubbed' }), true);
  assert.equal(flatObject({ imagery: 'diagram', skeleton: 'split', motion_idea: 'drawn-object' }), true);
  assert.equal(flatObject({ imagery: 'illustration', skeleton: 'route', motion_idea: 'scroll-scrubbed' }), false);
  assert.equal(flatObject({ imagery: 'photo', skeleton: 'object-stage', motion_idea: 'product-in-motion' }), false);
  assert.equal(flatObject({ imagery: '3d-object', skeleton: 'object-stage', motion_idea: 'modelled-object' }), false);
});
test('a recommended card that draws an object flat fails without flat_reason; another card warns', t => {
  const rec = d => d.choices.find(c => c.id === d.recommended), other = d => d.choices.find(c => c.id !== d.recommended);
  fails(validate(site(t, d => flat(rec(d)))), /flat_reason/);
  fails(validate(site(t, d => { flat(rec(d)); rec(d).flat_reason = 'It is lighter.'; })), /flat_reason/);
  const ok = validate(site(t, d => { flat(rec(d)); rec(d).flat_reason = 'The change is a level rising, which has no depth to show.'; }));
  assert.ok(![...ok.problems, ...ok.warnings].some(p => /flat_reason/.test(p)));
  const warn = validate(site(t, d => flat(other(d))));
  assert.ok(warn.warnings.some(p => /flat_reason/.test(p)) && !warn.problems.some(p => /flat_reason/.test(p)));
});
test('imagery 3d-object needs a 3D guide in motion_files; an object and a place both pass', t => {
  const three = (d, files) => { const c = d.choices.find(x => x.id === d.recommended); c.axes.imagery = '3d-object'; c.motion_files = files; };
  fails(validate(site(t, d => three(d, ['motion/scroll-scrubbed.md']))), /3d-object needs a 3D guide/);
  for (const guide of ['motion/modelled-object.md', 'motion/changeable-object.md', 'motion/place-tour.md', 'motion/realistic-3d-model.md']) {
    const ok = validate(site(t, d => three(d, [guide])));
    assert.ok(!ok.problems.some(p => /3d-object/.test(p)), JSON.stringify(ok.problems));
  }
});
test('axisDiff lists the axes that differ', () => {
  assert.deepEqual(axisDiff({ axes: { skeleton: 'board', imagery: 'photo' } }, { axes: { skeleton: 'route', imagery: 'photo' } }), ['skeleton']);
});
test('motionIdeas reads the motion/ folder without INDEX; AXES has the fixed values', () => {
  const m = motionIdeas();
  assert.ok(m.includes('scroll-scrubbed') && !m.includes('INDEX'));
  assert.deepEqual(AXES.density, ['gallery', 'normal', 'packed']);
});

const HEAD = '| date | slug | kind | card | slot | status | skeleton | lead study | motion_idea | display face | dials V/M/D |\n|---|---|---|---|---|---|---|---|---|---|---|\n';
const logRows = (dir, rows) => writeFileSync(join(dir, '..', 'DIRECTIONS-LOG.md'), HEAD + rows.join('\n') + '\n');
const row = (slug, status, skeleton, lead, n = 0) => `| 2026-12-${String(1 + n % 28).padStart(2, '0')} | ${slug} | business | c | pick | ${status} | ${skeleton} | ${lead} | scroll-scrubbed | Work Sans | 4/8/5 |`;
const ownRows = dir => readFileSync(join(dir, '..', 'DIRECTIONS-LOG.md'), 'utf8').split('\n').filter(l => l.includes('| fernhill-cycle-works |'));

test('log writes three rows, the recommended one marked, and a re-run replaces them', t => {
  const dir = site(t);
  const rows = logOffered(dir);
  assert.equal(rows.length, 3);
  let own = ownRows(dir);
  assert.equal(own.length, 3);
  assert.match(own[0], /\| a \| familiar \| offered \| rail-stage \| none \| pinned-scenes-and-scroll-stories \| .* \| \d+\/\d+\/\d+ \| skeuomorphism-tactile \| framed \| restrained \|$/);
  assert.match(own[2], /\| c \| pick \| recommended \| canvas \|/);
  logOffered(dir);
  own = ownRows(dir);
  assert.equal(own.length, 3);
  assert.match(readFileSync(join(dir, '..', 'DIRECTIONS-LOG.md'), 'utf8'), /^# Directions log\n/);
});

test('log runs before the previews exist: a missing preview does not block it', t => {
  const dir = site(t);
  for (const id of ['a', 'b', 'c']) rmSync(join(dir, 'choices', `${id}.html`));
  fails(validate(dir), /^a: preview choices\/a\.html not found$/);
  const rows = logOffered(dir);
  assert.equal(rows.length, 3);
  assert.equal(ownRows(dir).length, 3);
});

test('log is still blocked by any other problem, even with the previews missing', t => {
  const dir = site(t, d => { d.choices[1].slot = 'pick'; });
  for (const id of ['a', 'b', 'c']) rmSync(join(dir, 'choices', `${id}.html`));
  assert.throws(() => logOffered(dir), err => /does not validate/.test(err.message) && !/preview .* not found/.test(err.message));
  assert.ok(!existsSync(join(dir, '..', 'DIRECTIONS-LOG.md')) || ownRows(dir).length === 0);
});

test('pick replaces the offered rows with one picked row', t => {
  const dir = site(t);
  logOffered(dir);
  pick(dir, 'b', { say: quiet });
  const own = ownRows(dir);
  assert.equal(own.length, 1);
  assert.match(own[0], /\| b \| different \| picked \| scene \|/);
});

test('the recommended card repeating a recommended skeleton and lead study fails', t => {
  const dir = site(t);
  logRows(dir, [row('other-shop', 'recommended', 'canvas', 'none')]);
  fails(validate(dir), /c: repeats other-shop's recommended card \(skeleton canvas and lead study none\)/);
});

test('an offered card repeating skeleton and lead study warns', t => {
  const dir = site(t);
  logRows(dir, [row('other-shop', 'offered', 'canvas', 'none')]);
  const r = validate(dir);
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /c: repeats other-shop's offered card/.test(w)), JSON.stringify(r.warnings));
  logRows(dir, [row('other-shop', 'picked', 'scene', 'none')]);   // a repeat by a card that is not recommended is a warning too
  const r2 = validate(dir);
  assert.equal(r2.ok, true);
  assert.ok(r2.warnings.some(w => /b: repeats other-shop's picked card/.test(w)));
});

test('one study on more than a third of the last 30 rows warns', t => {
  const dir = site(t);
  const rows = [];
  for (let i = 0; i < 30; i++) rows.push(row(`shop-${i}`, 'picked', 'document', i < 11 ? 's16' : `s${40 + i}`, i));
  logRows(dir, rows);
  const r = validate(dir);
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /s16 is on 11 of the last 30/.test(w)), JSON.stringify(r.warnings));
  logRows(dir, rows.map((x, i) => (i < 10 ? x : x.replace('s16', 's99'))));   // 10 of 30 is a third, not more
  assert.ok(!validate(dir).warnings.some(w => /is on/.test(w)));
});

test('old 8-column rows parse and do not trigger repeats', t => {
  const dir = site(t);
  writeFileSync(join(dir, '..', 'DIRECTIONS-LOG.md'), [
    '| date | slug | kind | world | hero pattern | dials V/M/D | display face | colour carrying the page |',
    '|---|---|---|---|---|---|---|---|',
    '| 2026-12-01 | old-shop | business | tickets | pinned ticket | 4 / 8 / 5 | Work Sans | light, accent #1F5C3A |',
    row('new-shop', 'picked', 'document', 'none'),
  ].join('\n') + '\n');
  const r = validate(dir);
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.deepEqual(r.warnings, []);
  logOffered(dir);                                   // the old row survives a log write
  assert.match(readFileSync(join(dir, '..', 'DIRECTIONS-LOG.md'), 'utf8'), /\| old-shop \| business \| tickets \|/);
});

test('rows from this slug are ignored', t => {
  const dir = site(t);
  logRows(dir, [row('fernhill-cycle-works', 'recommended', 'canvas', 'none')]);
  const r = validate(dir);
  assert.equal(r.ok, true);
  assert.deepEqual(r.warnings, []);
});

test('only the last 30 rows from other slugs count', t => {
  const dir = site(t);
  const rows = [row('old-shop', 'recommended', 'canvas', 'none')];
  for (let i = 0; i < 30; i++) rows.push(row(`shop-${i}`, 'picked', 'document', `s${i}`, i));
  rows.push(row('fernhill-cycle-works', 'offered', 'document', 'none'));   // own rows are not counted in the 30
  logRows(dir, rows);
  assert.equal(validate(dir).ok, true);
});

test('CLI: log prints what it wrote', t => {
  const dir = site(t);
  const r = spawnSync(process.execPath, [CLI, 'log', dir], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /logged 3 cards/);
  assert.equal(ownRows(dir).length, 3);
});

const draftOf = (skeleton = 'ledger', motion_idea = 'scroll-scrubbed') =>
  ({ kind: 'business', type: { display: 'Work Sans' }, dials: { variance: 4, motion: 8, density: 5 }, axes: { skeleton, motion_idea }, styles: ['styles/bauhaus.md'], photo_use: 'none', colour_strategy: 'restrained', colors: { ground: '#F4F2EC', ink: '#14171A', accent: '#1F5C3A' } });
const writeDraft = (dir, d = draftOf()) => writeFileSync(join(dir, 'design.json'), JSON.stringify(d));

test('log-draft writes one draft row from design.json, and a re-run replaces it', t => {
  const dir = site(t);
  writeDraft(dir);
  logDraft(dir);
  logDraft(dir);
  const own = ownRows(dir);
  assert.equal(own.length, 1);
  assert.match(own[0], /\| fast \| draft \| draft \| ledger \|/);
});

test('log-draft never writes undefined when the display face is not set yet', t => {
  const dir = site(t);
  for (const d of [{ ...draftOf(), type: undefined }, { ...draftOf(), type: {} }, { ...draftOf(), type: {}, brand: true }]) {
    writeDraft(dir, d);
    const row = logDraft(dir);
    assert.ok(!row.includes('undefined'), row);
  }
  assert.match(ownRows(dir)[0], /\|  \(brand\) \|/);
});

test('log-draft refuses a design.json with no axes', t => {
  const dir = site(t);
  writeDraft(dir, { kind: 'business' });
  assert.throws(() => logDraft(dir), /no axes\.skeleton/);
  assert.ok(!existsSync(join(dir, '..', 'DIRECTIONS-LOG.md')) || ownRows(dir).length === 0);
});

test('keep-draft makes the draft the one picked row, however often it runs', t => {
  const dir = site(t);
  writeDraft(dir);
  logDraft(dir);
  assert.throws(() => logKept(dir), /only for a run that keeps/);
  writeFileSync(join(dir, 'state.json'), JSON.stringify({ version: 1, mode: 'full', draft: 'kept', steps: {} }));
  logKept(dir);
  const r = spawnSync(process.execPath, [CLI, 'keep-draft', dir], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const own = ownRows(dir);
  assert.equal(own.length, 1);
  assert.match(own[0], /\| fast \| draft \| picked \| ledger \|/);
});

test('pick replaces the draft row', t => {
  const dir = site(t);
  writeDraft(dir);
  logDraft(dir);
  pick(dir, 'a', { say: quiet });
  const own = ownRows(dir);
  assert.equal(own.length, 1);
  assert.match(own[0], /\| picked \|/);
});

test("a card repeating the fast draft's skeleton and motion idea is a problem", t => {
  const dir = site(t);
  const a = JSON.parse(readFileSync(join(dir, 'choices.json'), 'utf8')).choices[0].axes;
  mkdirSync(join(dir, 'fast'));
  writeFileSync(join(dir, 'fast', 'design.json'), JSON.stringify(draftOf(a.skeleton, a.motion_idea)));
  fails(validate(dir), /a: repeats the fast draft/);
  writeFileSync(join(dir, 'fast', 'design.json'), JSON.stringify(draftOf(a.skeleton, 'no-such-idea')));
  const r = validate(dir);
  assert.ok(!r.problems.some(p => /repeats the fast draft/.test(p)), JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /a: .*fast draft/.test(w)), JSON.stringify(r.warnings));
});

test("another site's draft row blocks a recommended repeat", t => {
  const dir = site(t);
  logRows(dir, [row('other-shop', 'draft', 'canvas', 'none')]);
  fails(validate(dir), /c: repeats other-shop's draft card/);
});

test('CLI: log-draft prints the row', t => {
  const dir = site(t);
  writeDraft(dir);
  const r = spawnSync(process.execPath, [CLI, 'log-draft', dir], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /\| draft \|/);
});

test('pick with an unknown id throws', t => {
  assert.throws(() => pick(site(t), 'z', { say: quiet }), /no choice 'z'/);
});

test('pick refuses choices that do not validate', t => {
  assert.throws(() => pick(site(t, d => d.choices.splice(1)), 'a', { say: quiet }), /does not validate/);
});

test('pick writes design.json equal to the chosen entry, sets picked, and logs one row per site', t => {
  const dir = site(t);
  const chosen = JSON.parse(readFileSync(join(dir, 'choices.json'), 'utf8')).choices[1];
  pick(dir, 'b', { say: quiet });

  const design = JSON.parse(readFileSync(join(dir, 'design.json'), 'utf8'));
  const { slug, brand, picked_on, not_locked, ...entry } = design;
  assert.deepEqual(entry, chosen);
  assert.deepEqual(design.block_moves, chosen.block_moves);
  assert.equal(slug, 'fernhill-cycle-works');
  assert.equal(brand, true);
  assert.match(picked_on, /^\d{4}-\d\d-\d\d$/);
  assert.deepEqual(not_locked, ['motion map', 'micro-interactions in full', 'phone and touch version', 'copy polish', 'page details']);
  assert.equal(JSON.parse(readFileSync(join(dir, 'choices.json'), 'utf8')).picked, 'b');

  const logPath = join(dir, '..', 'DIRECTIONS-LOG.md');
  let log = readFileSync(logPath, 'utf8');
  assert.match(log, /^# Directions log\n/);
  assert.match(log, /\| date \| slug \| kind \| card \| slot \| status \| skeleton \| lead study \| motion_idea \| display face \| dials V\/M\/D \|/);
  assert.match(log, /\| fernhill-cycle-works \| business \| b \| different \| picked \| scene \| none \| scroll-scrubbed \| Work Sans \(brand\) \| 7\/9\/3 \| kinetic-type-poster \| none \| restrained \|\n$/);

  pick(dir, 'a', { say: quiet });                 // a re-pick replaces the row
  log = readFileSync(logPath, 'utf8');
  assert.equal(log.split('\n').filter(l => l.includes('| fernhill-cycle-works |')).length, 1);
  assert.match(log, /\| a \| familiar \| picked \| rail-stage \| none \|.* \| 4\/8\/5 \|/);
  // the logged site is skipped when the same site validates again
  assert.equal(validate(dir).ok, true);
});

test('pick carries quiet_reason into design.json when it is set, and leaves it out when it is not', t => {
  const reason = 'The owner said: "keep it still, my customers are on old phones."';
  const dir = site(t, d => { d.quiet_reason = reason; });
  pick(dir, 'a', { say: quiet });
  assert.equal(JSON.parse(readFileSync(join(dir, 'design.json'), 'utf8')).quiet_reason, reason);
  const plain = site(t, d => { d.quiet_reason = '  '; });
  pick(plain, 'a', { say: quiet });
  assert.ok(!('quiet_reason' in JSON.parse(readFileSync(join(plain, 'design.json'), 'utf8'))));
});

test('pick appends to a log given as an option, keeping rows already there', t => {
  const dir = site(t);
  const logPath = join(dir, '..', 'my-log.md');
  writeFileSync(logPath, '# Directions log\n\n| 2026-12-01 | other-shop | business | w | p | 1 / 2 / 3 | F | light |\n');
  pick(dir, 'a', { say: quiet, log: logPath });
  const rows = readFileSync(logPath, 'utf8').split('\n').filter(l => l.startsWith('| 2'));
  assert.equal(rows.length, 2);
  assert.ok(!existsSync(join(dir, '..', 'DIRECTIONS-LOG.md')));
});

test('render without Chrome still writes the page, with live previews and no stills', t => {
  const dir = site(t);
  const notes = [];
  const out = render(dir, { chrome: '/nonexistent/chrome', say: m => notes.push(m) });
  assert.equal(out, join(dir, 'choices', 'index.html'));
  const page = readFileSync(out, 'utf8');
  assert.ok(notes.some(n => /stills skipped/.test(n)), JSON.stringify(notes));
  assert.match(page, /The rut is the bike shop page/);                         // why_these on top
  assert.ok(page.indexOf('The rut is') < page.indexOf('<article'));
  assert.equal((page.match(/<iframe src="\.\.\/choices\/[abc]\.html"/g) || []).length, 6);  // desktop and phone each
  assert.match(page, /width="1440" height="900"/);
  assert.match(page, /width="390" height="844"/);
  assert.ok(!page.includes('<img'), 'no stills to show');
  assert.ok(page.indexOf('id="choice-a"') < page.indexOf('id="choice-b"'), 'recommended first');
  assert.match(page, /node engine\/tools\/choices\.mjs pick sites\//);
  assert.ok(!page.includes('python'));
});

test('render escapes HTML in the choices', t => {
  const dir = site(t, d => { d.choices[0].name = 'Ticket <script>alert(1)</script>'; });
  const page = readFileSync(render(dir, { chrome: '/nonexistent/chrome', say: quiet }), 'utf8');
  assert.ok(!page.includes('<script>alert(1)'));
  assert.ok(page.includes('Ticket &lt;script&gt;alert(1)&lt;/script&gt;'));
});

test('render with Chrome takes the reduced-motion stills', { skip: !findChrome() && 'Chrome not installed', timeout: 300000 }, t => {
  const dir = site(t);
  const notes = [];
  const page = readFileSync(render(dir, { say: m => notes.push(m) }), 'utf8');
  for (const id of ['a', 'b', 'c']) {
    for (const f of [`${id}-1440.png`, `${id}-390-raw.png`]) {
      const png = readFileSync(join(dir, 'choices', 'shots', f));
      assert.equal(png.subarray(1, 4).toString(), 'PNG', f);
    }
    assert.match(page, new RegExp(`<img src="shots/${id}-1440\\.png"`));
  }
  assert.ok(!existsSync(join(dir, 'choices', '.phone.html')), 'the phone wrapper is cleaned up');
  assert.ok(!notes.some(n => /skipped/.test(n)), JSON.stringify(notes));
});

test('CLI: validate prints PASS and exits 0, FAIL with x lines and exits 1', t => {
  const good = spawnSync(process.execPath, [CLI, 'validate', site(t)], { encoding: 'utf8' });
  assert.equal(good.status, 0, good.stderr);
  assert.match(good.stdout, /^PASS/);
  const bad = spawnSync(process.execPath, [CLI, 'validate', site(t, d => d.choices.splice(1))], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
  assert.match(bad.stdout, /^FAIL\n {2}x want 3 choices, or 5 with a shortlist of 3, found 1/);
  const warn = spawnSync(process.execPath, [CLI, 'validate', site(t, d => { d.choices[2].colors.accent = '#D9A02E'; })], { encoding: 'utf8' });
  assert.equal(warn.status, 0);
  assert.match(warn.stdout, / {2}! warn: c: /);
});

test('CLI: pick with an unknown id exits 1', t => {
  const r = spawnSync(process.execPath, [CLI, 'pick', site(t), 'z'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no choice 'z'/);
});

// Feedback 001: a single product sold in variants should be offered a stage (sections/09).
test('one-product-variants with no stage choice gives a warning, not a failure', t => {
  const r = validate(site(t, d => { d.shape = 'one-product-variants'; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /one-product-variants/.test(w) && /stage/.test(w)), JSON.stringify(r.warnings));
});

test('a stage hero, in any case, clears the single-product warning', t => {
  const r = validate(site(t, d => { d.shape = 'one-product-variants'; d.choices[1].hero.pattern = 'The Stage'; d.no_steps_reason = 'No steps of use.'; }));
  assert.deepEqual(r.warnings, []);
});

test('no_stage_reason clears the single-product warning; a blank one does not', t => {
  const withReason = validate(site(t, d => { d.shape = 'one-product-variants'; d.no_stage_reason = 'Variants differ in size, not colour.'; d.no_steps_reason = 'No steps of use.'; }));
  assert.deepEqual(withReason.warnings, []);
  const blank = validate(site(t, d => { d.shape = 'one-product-variants'; d.no_stage_reason = '  '; d.no_steps_reason = 'No steps of use.'; }));
  assert.equal(blank.warnings.length, 1, JSON.stringify(blank.warnings));
});

test('one product with no step-by-step choice gets a warning', t => {
  const r = validate(site(t, d => { d.shape = 'one-product-variants'; d.no_stage_reason = 'x'; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.equal(r.warnings.length, 1, JSON.stringify(r.warnings));
  assert.match(r.warnings[0], /step by step/);
});

test('a "step by step" hero (any case, hyphens) or a no_steps_reason clears it; a blank reason does not', t => {
  for (const pattern of ['One object, step by step', 'STEP-BY-STEP parts rig']) {
    const r = validate(site(t, d => { d.shape = 'one-product-variants'; d.no_stage_reason = 'x'; d.choices[0].hero.pattern = pattern; }));
    assert.deepEqual(r.warnings, [], pattern);
  }
  const reason = validate(site(t, d => { d.shape = 'one-product-variants'; d.no_stage_reason = 'x'; d.no_steps_reason = 'A gift card has no steps of use.'; }));
  assert.deepEqual(reason.warnings, []);
  const blank = validate(site(t, d => { d.shape = 'one-product-variants'; d.no_stage_reason = 'x'; d.no_steps_reason = ' '; }));
  assert.equal(blank.warnings.length, 1);
});

test('the step-by-step warning is only for one product', t => {
  const r = validate(site(t, d => { d.shape = 'range'; }));
  assert.ok(!r.warnings.some(w => /step by step/.test(w)), JSON.stringify(r.warnings));
});

test('an unknown shape gives a warning naming the allowed values', t => {
  const r = validate(site(t, d => { d.shape = 'one-product-variant'; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /shape/.test(w) && /one-product-variants/.test(w)), JSON.stringify(r.warnings));
});

test('another shape gives no stage warning', t => {
  assert.deepEqual(validate(site(t, d => { d.shape = 'service'; })).warnings, []);
});

// At least one choice is motion-led (DIRECTIONS.md 3, motion/from-the-images.md), unless quiet_reason is set.
test('no motion-led choice fails', t => {
  fails(validate(site(t, d => { d.choices[1].family = 'spatial'; })), /motion-led/);
});

test('quiet_reason lifts the motion-led rule', t => {
  const r = validate(site(t, d => { d.choices[1].family = 'spatial'; d.quiet_reason = 'The client asks for a calm page.'; }));
  assert.ok(!r.problems.some(p => /motion-led/.test(p)), JSON.stringify(r.problems));
});

// Block moves (MOTION.md "Block moves"): a per-choice set of scroll-linked moves.
const bm = (moves, extra = {}) => d => { d.choices[0].block_moves = { moves, easing: BLOCK_EASINGS[0], direction: 'up', ...extra }; };

test('missing block_moves fails', t => {
  fails(validate(site(t, d => { delete d.choices[0].block_moves; })), /a: block_moves missing/);
});

test('two or six moves fail', t => {
  fails(validate(site(t, bm(['widen', 'grow']))), /block_moves: 3 to 5 moves/);
  fails(validate(site(t, bm(['widen', 'grow', 'cover', 'wash', 'swap', 'rise']))), /block_moves: 3 to 5 moves/);
});

test('an unknown move fails', t => {
  fails(validate(site(t, bm(['widen', 'rise', 'slide']))), /block_moves: unknown move "slide"/);
});

test('only rise and rows (the stock reveal) fails', t => {
  fails(validate(site(t, bm(['rise', 'rows', 'drift']))), /block_moves: no move a visitor sees .*one of widen, grow, cover, swap/);
});

test('type-scale, wash, rise and rows with no widen, grow, cover or swap fails', t => {
  fails(validate(site(t, bm(['type-scale', 'wash', 'rise', 'rows']))), /block_moves: no move a visitor sees/);
});

test('an easing not in MOTION.md fails', t => {
  fails(validate(site(t, bm(['widen', 'rise', 'rows'], { easing: 'ease-in-out' }))), /block_moves: easing/);
});

test('a direction outside up, down, left, right fails', t => {
  fails(validate(site(t, bm(['widen', 'rise', 'rows'], { direction: 'sideways' }))), /block_moves: direction/);
});

test('quiet_reason allows one move or still', t => {
  for (const moves of [['still'], ['rise']]) {
    const r = validate(site(t, d => {
      d.quiet_reason = 'The owner said: "keep it still, my customers are on old phones."';
      d.choices[0].dials.motion = 3; d.choices[0].motion = 'subtle';
      bm(moves)(d);
    }));
    assert.equal(r.ok, true, JSON.stringify(r.problems));
  }
});

test('still is not allowed without quiet_reason', t => {
  fails(validate(site(t, bm(['still']))), /block_moves: unknown move "still"/);
});

test('two choices with the same set in another order warn', t => {
  const r = validate(site(t, d => { d.choices[1].block_moves.moves = ['rise', 'cover', 'rows', 'drift', 'grow']; d.choices[0].block_moves.moves = ['grow', 'cover', 'rise', 'rows', 'drift']; }));
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.ok(r.warnings.some(w => /a\/b: same block moves/.test(w)), JSON.stringify(r.warnings));
});

test('block_moves without rise and cover fails unless quiet_reason', t => {
  fails(validate(site(t, bm(['widen', 'grow', 'rows']))), /block_moves: the house joins need rise and cover/);
  fails(validate(site(t, bm(['widen', 'rise', 'rows']))), /block_moves: the house joins need rise and cover/);
});

test('a quiet_reason choice may leave out rise and cover', t => {
  const r = validate(site(t, d => {
    d.quiet_reason = 'The owner said: "keep it still, my customers are on old phones."';
    d.choices[0].dials.motion = 3; d.choices[0].motion = 'subtle';
    bm(['widen', 'grow', 'rows'])(d);
  }));
  assert.ok(!r.problems.some(p => /house joins/.test(p)), JSON.stringify(r.problems));
});

test('thread is optional: a card has no line unless it chooses one', t => {
  const none = validate(site(t, d => { for (const c of d.choices) delete c.thread; }));
  assert.equal(none.ok, true, JSON.stringify(none.problems));
  assert.ok(!none.warnings.some(w => /thread/.test(w)), JSON.stringify(none.warnings));
  // older choices files that wrote { none } still validate
  const old = validate(site(t, d => { d.choices[0].thread = { none: 'The page is a ledger; a line would cross the rows.' }; }));
  assert.equal(old.ok, true, JSON.stringify(old.problems));
});

test('a chosen thread names what it carries and where it ends', t => {
  fails(validate(site(t, d => { d.choices[0].thread = { none: '' }; })), /a: thread/);
  fails(validate(site(t, d => { d.choices[0].thread = { carries: 'x', ends_at: '' }; })), /a: thread/);
  fails(validate(site(t, d => { d.choices[0].thread = { carries: 'x', ends_at: 'y', none: 'z' }; })), /a: thread/);
  fails(validate(site(t, d => { d.choices[0].thread = 'a line'; })), /a: thread/);
  fails(validate(site(t, d => { d.choices[0].thread = null; })), /a: thread/);
});

test('pick copies thread into design.json', t => {
  const dir = site(t);
  const design = pick(dir, 'a', { say: quiet });
  const chosen = JSON.parse(readFileSync(join(dir, 'choices.json'), 'utf8')).choices.find(c => c.id === 'a');
  assert.ok(chosen.thread.carries);
  assert.deepEqual(design.thread, chosen.thread);
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'design.json'), 'utf8')).thread, chosen.thread);
});

test('pick writes no thread for a card without a line', t => {
  const dir = site(t);
  const design = pick(dir, 'b', { say: quiet });
  assert.equal('thread' in design, false);
  assert.equal('thread' in JSON.parse(readFileSync(join(dir, 'design.json'), 'utf8')), false);
});

test('two choices that share only the house moves do not warn same block moves', t => {
  const r = validate(site(t, d => { d.choices[0].block_moves.moves = ['rise', 'cover', 'widen']; d.choices[1].block_moves.moves = ['rise', 'cover', 'wash']; }));
  assert.ok(!r.warnings.some(w => /same block moves/.test(w)), JSON.stringify(r.warnings));
  const same = validate(site(t, d => { d.choices[0].block_moves.moves = ['rise', 'cover', 'widen']; d.choices[1].block_moves.moves = ['widen', 'cover', 'rise']; }));
  assert.ok(same.warnings.some(w => /a\/b: same block moves/.test(w)), JSON.stringify(same.warnings));
});

test('MOTION.md lists exactly BLOCK_MOVES', () => {
  const md = readFileSync(fileURLToPath(new URL('../../playbook/MOTION.md', import.meta.url)), 'utf8');
  const part = md.split(/^## Block moves$/m)[1].split(/^## /m)[0];
  const ids = [...part.matchAll(/^\|\s*`([a-z-]+)`\s*\|/gm)].map(m => m[1]);
  assert.deepEqual(ids, BLOCK_MOVES);
});

test('render shows each choice\'s block moves in words', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent/chrome', say: quiet }), 'utf8');
  const a = page.slice(page.indexOf('id="choice-a"'), page.indexOf('id="choice-b"'));
  for (const m of ['widen', 'rise', 'cover']) assert.ok(a.includes(m), m);
});

test('render names each choice\'s styles by title, and its family', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent/chrome', say: quiet }), 'utf8');
  const a = page.slice(page.indexOf('id="choice-a"'), page.indexOf('id="choice-b"'));
  assert.ok(a.includes('<dt>Style</dt><dd>Skeuomorphism and tactile objects + Warm minimal paper <small>(family: artifact)</small></dd>'), a);
  const b = page.slice(page.indexOf('id="choice-b"'), page.indexOf('</article>', page.indexOf('id="choice-b"')));
  assert.ok(b.includes('Kinetic type poster <small>(family: motion-led)</small>'));
  const paper = readFileSync(render(paperSite(t), { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.equal((paper.match(/<dt>Style<\/dt>/g) || []).length, 3);
});

test('render tells the visitor to scroll the preview', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent/chrome', say: quiet }), 'utf8');
  assert.ok(page.includes('Scroll inside the preview to see how it moves'));
});

test('preview iframes scroll and the wrapper lets wheel input through', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent/chrome', say: quiet }), 'utf8');
  assert.equal((page.match(/<iframe [^>]*>/g) || []).length, 6);
  assert.ok(!/<iframe [^>]*scrolling=/.test(page));
  assert.ok(!/scrolling="no"/.test(page));
  assert.ok(!/pointer-events:\s*none/.test(page));
});

// think-only runs: the mode and the frame
const stepsTo = (dir, upTo, detail) => {
  for (const s of ['collect', 'why', 'concept', 'directions-critique', 'tokens', 'options'].slice(0, upTo + 1))
    markDone(dir, s, s === 'options' ? detail : undefined);
};
const paperSite = (t, edit) => {
  const dir = site(t, edit);
  setMode(dir, 'think-paper');
  rmSync(join(dir, 'choices', 'a.html')); rmSync(join(dir, 'choices', 'b.html')); rmSync(join(dir, 'choices', 'c.html'));
  return dir;
};

test('no frame warns', t => {
  const r = validate(site(t, d => delete d.frame));
  assert.equal(r.ok, true);
  assert.equal(r.warnings.length, 1);
  assert.match(r.warnings[0], /frame missing/);
});

test('frame without site_type, goal or visitors warns for each', t => {
  const r = validate(site(t, d => { d.frame = { site_type: '', goal: ' ', visitors: [] }; }));
  assert.equal(r.ok, true);
  for (const re of [/frame\.site_type/, /frame\.goal/, /frame\.visitors/])
    assert.ok(r.warnings.some(w => re.test(w)), `${re}: ${JSON.stringify(r.warnings)}`);
});

test('a paper run validates with no preview files', t => {
  assert.equal(validate(paperSite(t)).ok, true);
});

test('a full run still needs its previews', t => {
  const dir = site(t);
  rmSync(join(dir, 'choices', 'b.html'));
  fails(validate(dir), /preview .* not found/);
});

test('paper render writes text cards', t => {
  const dir = paperSite(t);
  const page = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(!page.includes('<iframe'));
  assert.ok(!page.includes('<img'));
  assert.ok(page.includes('The repair ticket'));
  assert.match(page, /Paper run: no previews yet/);
  assert.match(page, /draft colours/);
  assert.match(page, /\.choice\.paper \{ grid-template-columns:1fr/);
  assert.ok(!existsSync(join(dir, 'choices', 'shots')), 'no shots folder');
});

test('quick render says not measured', t => {
  const dir = site(t);
  setMode(dir, 'think-quick');
  stepsTo(dir, 5, { measured: false });
  const page = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(!page.includes('Slow phone: not measured (quick run)'), 'no lede duplicate');
  assert.equal((page.match(/<dt>Slow phone<\/dt><dd>not measured \(quick run\)<\/dd>/g) || []).length, 3);
  assert.equal((page.match(/not measured/g) || []).length, 3);
  assert.ok(page.includes('Still preview'));
  assert.ok(!page.includes('it plays on its own'));
});

test('old run renders as before', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(page.includes('Live: it plays on its own.'));
  assert.ok(!page.includes('Slow phone'));
});

test('render shows the frame, escaped', t => {
  const dir = site(t, d => { d.frame.goal = 'book <b>x</b>'; });
  const page = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(page.includes('product site') && page.includes('will it fit my ride?'));
  assert.ok(page.includes('book &lt;b&gt;x&lt;/b&gt;'));
});

test('a full run picks from stills: they say the picked design is built live and measured next', t => {
  const dir = site(t);
  stepsTo(dir, 5, { measured: false });
  const page = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.equal((page.match(/<dt>Slow phone<\/dt><dd>measured after the pick, on the design you choose<\/dd>/g) || []).length, 3);
  assert.equal((page.match(/Still preview: the design you pick is built live next, moving and measured\./g) || []).length, 3);
  assert.ok(!page.includes('quick run'));
  assert.ok(page.includes('data-choice'), 'full runs keep the pick buttons');
  assert.ok(page.includes('<h1>Pick a design</h1>'));
});

test('a think-quick run moved up to full keeps its stills and its pick page says so', t => {
  const dir = site(t);
  setMode(dir, 'think-quick');
  stepsTo(dir, 5, { measured: false });
  setMode(dir, 'full');
  const page = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(page.includes('measured after the pick'));
  assert.ok(page.includes('data-choice'));
});

test('think pages have no choose buttons or pick script, and say so', t => {
  const paper = readFileSync(render(paperSite(t), { chrome: '/nonexistent', say: quiet }), 'utf8');
  const dir = site(t);
  setMode(dir, 'think-quick');
  stepsTo(dir, 5, { measured: false });
  const quickPage = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  for (const page of [paper, quickPage]) {
    assert.ok(!page.includes('data-choice'));
    assert.ok(!page.includes('design-choice'));
    assert.match(page, /Think run: nothing to pick yet\. Carry on with \/tailor:studio --slug [\w-]+ &lt;subject&gt; to pick and build\./);
    assert.ok(page.includes('<h1>Design choices (think run)</h1>'));
    assert.ok(!page.includes('Everything else will be built'));
  }
});

test('a full run keeps its heading and lede', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(page.includes('<h1>Pick a design</h1>'));
  assert.ok(page.includes('Everything else will be built in the one you pick.'));
});

test('the carry-on line escapes the slug', t => {
  const dir = paperSite(t, d => { d.slug = 'x<b>'; });
  const page = readFileSync(render(dir, { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.ok(page.includes('--slug x&lt;b&gt; &lt;subject&gt;'));
});

test('an old run still has the choose buttons', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent', say: quiet }), 'utf8');
  assert.equal((page.match(/<button type="button" data-choice=/g) || []).length, 3);
  assert.ok(!page.includes('Think run:'));
});

test('starts_from must name found facts', t => {
  fails(validate(site(t, d => { d.choices[0].starts_from = ['no-such-fact']; })), /a: starts_from: no found fact 'no-such-fact'/);
});
test('an empty starts_from fails', t => {
  fails(validate(site(t, d => { d.choices[0].starts_from = []; })), /a: starts_from missing/);
});
test('a missing motion_from fails', t => {
  fails(validate(site(t, d => { delete d.choices[1].motion_from; })), /b: motion_from missing/);
});
test('motion_from must name a found fact', t => {
  fails(validate(site(t, d => { d.choices[1].motion_from = 'nope'; })), /b: motion_from: no found fact 'nope'/);
});
test('a missing-status fact does not count', t => {
  fails(validate(site(t, d => { d.choices[0].starts_from = ['no-prices']; })), /a: starts_from: no found fact 'no-prices'/);
});
test('a missing facts.json fails', t => {
  const dir = site(t);
  rmSync(join(dir, 'facts.json'));
  fails(validate(dir), /facts\.json missing: starts_from and motion_from need it/);
});
test('all three cards starting from one single fact warns', t => {
  const r = validate(site(t, d => { for (const c of d.choices) c.starts_from = ['same-day']; }));
  assert.ok(r.warnings.some(w => /all start from the same fact/.test(w)), JSON.stringify(r.warnings));
});

// ---- preview check (Task 6) ----
const BROKEN = fileURLToPath(new URL('./fixtures/choices-broken/', import.meta.url));

test('previewFaults finds overflow, a missing h1, placeholder text and unknown numbers', () => {
  const f = previewFaults({ scrollWidth: 600, width: 390, h1: '', text: 'Headline goes here. 47 bikes.' }, new Set());
  assert.equal(f.length, 4, JSON.stringify(f));
  assert.ok(f.some(x => /600/.test(x) && /390/.test(x)));
  assert.ok(f.some(x => /h1/.test(x)));
  assert.ok(f.some(x => /goes here/i.test(x)));
  assert.ok(f.some(x => /47/.test(x)));
});
test('a clean preview has no faults', () => {
  assert.deepEqual(previewFaults({ scrollWidth: 390, width: 390, h1: 'Fernhill', text: 'Same-day repairs.' }, new Set()), []);
});
test('a number that facts.json allows is not a fault', () => {
  assert.deepEqual(previewFaults({ scrollWidth: 390, width: 390, h1: 'x', text: '47 bikes' }, new Set(['47'])), []);
});

test('validate turns preview-check faults into problems, and a missing file into none', t => {
  const dir = site(t);
  assert.equal(validate(dir).ok, true);
  const file = join(dir, 'choices', 'preview-check.json');
  writeFileSync(file, JSON.stringify({ a: ['overflow: 600px wide in a 390px viewport'], b: [] }));
  fails(validate(dir), /^a: preview: overflow: 600px/);
  assert.ok(!validate(dir).problems.some(p => /^b:/.test(p)));
  writeFileSync(file, '{ not json');
  fails(validate(dir), /preview-check\.json/);
  rmSync(file);
  assert.equal(validate(dir).ok, true);
});

test('with no Chrome, render writes the page, skips preview-check.json, and validate is fine', async t => {
  const dir = site(t);
  render(dir, { chrome: '/nonexistent', say: quiet });
  assert.equal(await checkPreviews(dir, { chrome: '/nonexistent' }), null);
  assert.ok(!existsSync(join(dir, 'choices', 'preview-check.json')));
  assert.equal(validate(dir).ok, true);
});

test('checkPreviews finds the faults in the broken fixture', { skip: !findChrome() && 'Chrome not installed', timeout: 120000 }, async t => {
  const root = mkdtempSync(join(tmpdir(), 'tailor-broken-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'sites', 'broken');
  cpSync(BROKEN, dir, { recursive: true });
  const r = await checkPreviews(dir);
  assert.equal(r.a.length, 4, JSON.stringify(r));
  assert.ok(r.a.some(x => /goes here/i.test(x)) && r.a.some(x => /h1/.test(x)) && r.a.some(x => /47/.test(x)));
  assert.deepEqual(JSON.parse(readFileSync(join(dir, 'choices', 'preview-check.json'), 'utf8')), r);
});

test('render runs while preview-check.json has faults; validate still fails on them', t => {
  const dir = site(t);
  const file = join(dir, 'choices', 'preview-check.json');
  writeFileSync(file, JSON.stringify({ a: ['overflow: the page is 600px wide in a 390px viewport'], b: [], c: [] }));
  fails(validate(dir), /^a: preview: overflow/);
  assert.throws(() => pick(dir, 'a', { say: quiet }), /does not validate/);
  render(dir, { chrome: '/nonexistent', say: quiet });
  assert.ok(existsSync(join(dir, 'choices', 'index.html')));
});

test('a preview check that cannot run deletes the stale preview-check.json', async t => {
  const dir = site(t);
  const file = join(dir, 'choices', 'preview-check.json');
  writeFileSync(file, JSON.stringify({ a: ['no <h1>, or an empty one'] }));
  assert.equal(await checkPreviews(dir, { chrome: '/nonexistent' }), null);
  assert.ok(!existsSync(file));
  assert.equal(validate(dir).ok, true);
});

test('CLI: render with a faulty preview-check.json and no Chrome renders and clears the stale file', t => {
  const dir = site(t);
  const file = join(dir, 'choices', 'preview-check.json');
  writeFileSync(file, JSON.stringify({ c: ['placeholder text: "lorem"'] }));
  const r = spawnSync(process.execPath, [CLI, 'render', dir], { encoding: 'utf8', env: { ...process.env, CHROME_PATH: '/nonexistent' } });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /preview check skipped/);
  assert.ok(!existsSync(file));
});

test('a log with the old 8-column header gets the new header and keeps its rows', t => {
  const dir = site(t);
  const logPath = join(dir, '..', 'DIRECTIONS-LOG.md');
  writeFileSync(logPath, [
    '# Directions log', '',
    'One row per site built, newest last. Read the last ten rows before proposing directions.', '',
    '| date | slug | kind | world | hero pattern | dials V/M/D | display face | colour carrying the page |',
    '|---|---|---|---|---|---|---|---|',
    '| 2026-12-01 | old-shop | business | tickets | pinned ticket | 4 / 8 / 5 | Work Sans | light, accent #1F5C3A |',
    row('new-shop', 'picked', 'document', 'none'),
  ].join('\n') + '\n');
  logOffered(dir);
  const text = readFileSync(logPath, 'utf8');
  assert.ok(!/colour carrying the page/.test(text), text);
  assert.ok(!/Read the last ten rows/.test(text), text);
  assert.equal(text.match(/^# Directions log$/gm).length, 1, text);
  assert.equal(text.match(/^\| date \| slug \| kind \| card \| slot \| status \| skeleton \| lead study \|/gm).length, 1, text);
  assert.match(text, /\| old-shop \| business \| tickets \|/);
  assert.match(text, /\| new-shop \| business \|/);
  assert.equal(ownRows(dir).length, 3);
  logOffered(dir);                                  // a second write leaves the new header alone
  assert.equal(readFileSync(logPath, 'utf8'), text);
});

test('a choices.json with no slug uses the folder name: it does not repeat itself', t => {
  const dir = site(t, d => { delete d.slug; });
  logOffered(dir);
  assert.equal(ownRows(dir).length, 3);
  const r = validate(dir);
  assert.equal(r.ok, true, JSON.stringify(r.problems));
  assert.deepEqual(r.warnings, []);
  pick(dir, 'b', { say: quiet });
  assert.equal(ownRows(dir).length, 1);
  assert.equal(JSON.parse(readFileSync(join(dir, 'design.json'), 'utf8')).slug, 'fernhill-cycle-works');
});

test('leadOf reads a study path, a name or an object', () => {
  assert.equal(leadOf({ studies: ['playbook/studies/s16-ticket.md'] }), 's16');
  assert.equal(leadOf({ studies: [{ file: 's07-stage.md' }] }), 's07');
  assert.equal(leadOf({ studies: [] }), 'none');
});

// ---------- five cards, three shown (write 5, preview 3) ----------

// The fixture plus two free cards: d (shown, motion-led, in place of b) and e (benched). Shortlist a, c, d.
function fiveSite(t, edit, { critique } = {}) {
  const dir = site(t, data => {
    const [, b, c] = data.choices;
    const d = { ...structuredClone(c), id: 'd', slot: 'free', name: 'The ride home', family: 'motion-led',
      bet: 'The ride home after a repair sells the shop better than the repair itself.',
      preview: 'choices/d.html', starts_from: ['drop-off'], motion_from: 'drop-off',
      axes: { skeleton: 'route', type_voice: 'editorial', colour_use: 'photo-led', density: 'normal', motion_idea: 'scroll-scrubbed', imagery: 'photo' },
      block_moves: { moves: ['grow', 'rows', 'rise', 'cover'], easing: 'cubic-bezier(.16,1,.3,1)', direction: 'up' } };
    const e = { ...structuredClone(b), id: 'e', slot: 'free', name: 'The spoke count',
      bet: 'Counting the spokes trued in a year says more than any claim of care.',
      axes: { ...b.axes, skeleton: 'document' } };
    delete e.preview;
    data.choices.push(d, e);
    data.shortlist = ['a', 'c', 'd'];
    if (edit) edit(data);
  });
  cpSync(join(dir, 'choices', 'c.html'), join(dir, 'choices', 'd.html'));
  rmSync(join(dir, 'choices', 'b.html'));
  const extra = critique ?? `
### d: The ride home
The ride home is this shop's own route out of the door.
Name swap: pass — the route is this shop's street.
Verdict: keep

### e: The spoke count
A count the shop does not publish yet.
Name swap: fail — any shop could count spokes.
Verdict: replace

Shortlist: a, c, d
`;
  writeFileSync(join(dir, 'choices', 'critique.md'), readFileSync(join(dir, 'choices', 'critique.md'), 'utf8') + extra);
  return dir;
}

test('five cards with a shortlist validate; a benched card may fail its critique and has no preview', t => {
  const r = validate(fiveSite(t));
  assert.deepEqual(r.problems, []);
  assert.equal(r.ok, true);
});

test('five cards need a shortlist of three that includes a', t => {
  fails(validate(fiveSite(t, d => { delete d.shortlist; })), /shortlist must name three of the five/);
  fails(validate(fiveSite(t, d => { d.shortlist = ['a', 'c']; })), /shortlist must name three of the five/);
  fails(validate(fiveSite(t, d => { d.shortlist = ['b', 'c', 'd']; }, { critique: '\nShortlist: b, c, d\n' })), /shortlist must include a/);
});

test('a three-card run may not carry a shortlist', t => {
  fails(validate(site(t, d => { d.shortlist = ['a', 'b', 'c']; })), /shortlist is only for a five-card run/);
});

test('the recommended card must be shown', t => {
  fails(validate(fiveSite(t, d => { d.recommended = 'e'; })), /recommended 'e' is benched/);
});

test('a free card needs a bet', t => {
  fails(validate(fiveSite(t, d => { delete d.choices[3].bet; })), /d: bet missing/);
});

test('the shortlist must be the critic\'s', t => {
  fails(validate(fiveSite(t, null, { critique: '\n### d: x\nName swap: pass\nVerdict: keep\n### e: y\nVerdict: keep\n' })),
    /no "Shortlist: a, x, y" line/);
  fails(validate(fiveSite(t, d => { d.shortlist = ['a', 'b', 'c']; })), /is not the critic's/);
});

test('a benched card needs its own skeleton', t => {
  fails(validate(fiveSite(t, d => { d.choices[4].axes.skeleton = 'route'; })), /benched card e has the same skeleton "route" as shown card d/);
});

test('the rules between cards apply to the shown three: one must be motion-led', t => {
  fails(validate(fiveSite(t, d => { d.choices[3].family = 'spatial'; })), /no choice is family motion-led/);
});

test('render shows the three shortlisted cards, with a free card\'s bet', t => {
  const page = readFileSync(render(fiveSite(t), { chrome: '/nonexistent', say: quiet }), 'utf8');
  for (const id of ['a', 'c', 'd']) assert.ok(page.includes(`id="choice-${id}"`), id);
  for (const id of ['b', 'e']) assert.ok(!page.includes(`id="choice-${id}"`), id);
  assert.ok(page.includes('<dt>Bet</dt><dd>The ride home after a repair'));
  assert.match(page, /3 designs for the same content/);
});

test('pick refuses a benched card and takes a shown free card', t => {
  const dir = fiveSite(t);
  assert.throws(() => pick(dir, 'b', { say: quiet }), /choice 'b' is benched/);
  assert.equal(pick(dir, 'd', { say: quiet }).slot, 'free');
});

test('log writes the benched cards as benched', t => {
  const dir = fiveSite(t);
  logOffered(dir);
  const rows = ownRows(dir);
  assert.equal(rows.length, 5);
  assert.match(rows.find(r => r.includes('| b | different |')), /\| benched \|/);
  assert.match(rows.find(r => r.includes('| e | free |')), /\| benched \|/);
  assert.match(rows.find(r => r.includes('| d | free |')), /\| offered \|/);
});

test('the choices page carries a small inline SVG favicon', t => {
  const page = readFileSync(render(site(t), { chrome: '/nonexistent/chrome', say: quiet }), 'utf8');
  const head = page.slice(0, page.indexOf('</head>'));
  assert.match(head, /<link rel="icon" href="data:image\/svg\+xml,[^"]+"/);
});
