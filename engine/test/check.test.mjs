import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { check, resultFresh, linkWarnings, contactFormWarnings, normalizeOnly, navWarnings } from '../tools/check.mjs';
import { findChrome, launch, sleep } from '../tools/lib/chrome.mjs';
import { FLOW } from '../tools/lib/flow.mjs';

const FIXTURES = fileURLToPath(new URL('./fixtures/check/', import.meta.url));
const BROWSER_CHECKS = ['script errors', 'horizontal overflow', 'screenshots', 'tap targets', 'interface audit',
  'focus', 'contrast over imagery', 'slow phone', 'no script', 'flow', 'first screen', 'nav', 'drawn object', 'colour'];
const noChrome = !findChrome() && 'Chrome not installed';
const slow = { skip: noChrome, timeout: 300000 };

// The checks each test page runs: only those its tests read. A page not named here runs everything:
// `good` (a clean page) and `script-errors` (a failing one) cover the whole check from start to end.
const ONLY = {
  'overflow-360': ['horizontal overflow'], 'no-viewport': ['horizontal overflow'],
  slop: ['interface audit'], 'copy-repeat': ['interface audit'],
  focus: ['focus'], 'focus-label': ['focus'],
  'contrast-image': ['contrast over imagery'], 'contrast-backed': ['contrast over imagery'],
  'gradient-skip': ['tap targets', 'contrast over imagery'],
  'slow-phone': ['slow phone'], 'no-script': ['no script'],
};
const onlyFor = name => ONLY[name] ?? (/^(flow|card)-/.test(name) ? ['script errors', 'flow'] : undefined);

// Results go to a temp folder, never into the fixtures. Each fixture is checked once and shared by its tests.
const scratch = mkdtempSync(join(tmpdir(), 'tailor-check-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
// The fixtures are checked four at a time, starting at load, so the suite takes about a quarter as long.
// Chrome is passed explicitly: a test below changes CHROME_PATH while these run.
// The lists of a page that ran only some checks, and the check that writes each kind of line (see hasNo).
const ranOnly = new Map();
const tag = r => { if (r.only) for (const list of [r.problems, r.warnings, r.notes]) ranOnly.set(list, r.only); return r; };
const WRITES = [['contrast over imagery', 'contrast over imagery'], ['horizontal overflow', 'horizontal overflow'], ['slow phone', 'slow phone'],
  ['first screen', 'first screen'], ['script error', 'script errors'], ['flow', 'flow'], ['card', 'flow'], ['focus', 'focus'], ['nav', 'nav']];
const runs = new Map(), queue = [];
let active = 0;
const next = () => { while (active < 4 && queue.length) { active++; queue.shift()().finally(() => { active--; next(); }); } };
function run(name, dir = join(FIXTURES, name), opts = {}) {
  if (!runs.has(name)) runs.set(name, new Promise((resolve, reject) => {
    queue.push(() => check(dir, { outDir: join(scratch, name), chrome: findChrome(), only: onlyFor(name), ...opts }).then(tag).then(resolve, reject));
    next();
  }));
  return runs.get(name);
}
// With --test-name-pattern only the pages the chosen tests ask for are checked, so one test by name is quick.
const all = !noChrome && !process.execArgv.some(a => a.startsWith('--test-name-pattern'));
if (all) for (const name of ['good', 'overflow-360', 'slop', 'focus', 'contrast-image', 'focus-label', 'gradient-skip', 'slow-phone', 'no-script', 'script-errors', 'no-viewport',
  'flow-hard-join', 'flow-designed', 'flow-glide', 'flow-ambient', 'flow-sticky', 'flow-quiet-joins', 'copy-repeat', 'card-holds', 'flow-pseudo', 'flow-thin-line']) run(name);
// A fixture copied to a temp folder and changed: `change(dir)` edits the copy.
function variant(name, from, change) {
  if (runs.has(name)) return runs.get(name);
  const dir = join(scratch, name + '-site');
  cpSync(join(FIXTURES, from), dir, { recursive: true });
  change(dir);
  return run(name, dir);
}
const edit = (dir, fn) => {
  const page = readFileSync(join(dir, 'index.html'), 'utf8'), changed = fn(page);
  assert.notEqual(changed, page);
  writeFileSync(join(dir, 'index.html'), changed);
};
// flow-glide with its smoothed scroll left on everywhere: on touch and under reduced motion too.
const everywhere = () => variant('flow-everywhere', 'flow-glide', dir => edit(dir, p => p.replace('glide.on = fine.matches && !reduce.matches && !QUIET;', 'glide.on = true;')));
// flow-sticky on a quiet site: choices.json has a quiet_reason.
const quiet = () => variant('flow-quiet', 'flow-sticky', dir =>
  writeFileSync(join(dir, 'choices.json'), JSON.stringify({ quiet_reason: 'The owner said: "keep it still."', choices: [] })));
// flow-hard-join under a painted full-viewport fixed layer (a grain overlay): every row is masked.
const masked = () => variant('flow-masked', 'flow-hard-join', dir => edit(dir, p => p.replace('</main>',
  '</main>\n<div aria-hidden="true" style="position: fixed; inset: 0; background: rgba(31, 27, 22, 0.04); pointer-events: none"></div>')));
// flow-quiet-joins with a rise of 14% of the screen and each block's panel growing from 0.94: every join is seen.
const seen = () => variant('flow-seen', 'flow-quiet-joins', dir => edit(dir, p => p.replace('const RISE = 0.08, SPAN = 0.45, GROW = 0;', 'const RISE = 0.14, SPAN = 0.45, GROW = 0.94;')));
// flow-cover-edge with a 1px top border on the covering block.
const edged = () => variant('flow-cover-edged', 'flow-cover-edge', dir => edit(dir, p => p.replace('#cover { position: relative;', '#cover { border-top: 1px solid #C9BFAE; position: relative;')));
// flow-cover-edge on a quiet site.
const quietCover = () => variant('flow-cover-quiet', 'flow-cover-edge', dir =>
  writeFileSync(join(dir, 'choices.json'), JSON.stringify({ quiet_reason: 'The owner said: "keep it still."', choices: [] })));
// contrast-image with the captions on a block of their own ground over the photo (a covering block, a card): not imagery.
const backed = () => variant('contrast-backed', 'contrast-image', dir => edit(dir, p => p.replace('.photo p { position: absolute;', '.photo p { background: #FFFFFF; position: absolute;')));
// flow-thin-line with its line not marked data-thread: measured over the whole frame only.
const unmarked = () => variant('flow-thin-unmarked', 'flow-thin-line', dir => edit(dir, p => p.replace('<div class="line" data-thread', '<div class="line"')));
// flow-thin-line with the thread's tip held at 60% of the screen while it grows down the page (a clip-path inset).
const fixedTip = () => variant('flow-thin-fixed', 'flow-thin-line', dir => edit(dir, p => p.replace('const TIP = null,', 'const TIP = 0.6,')));
// flow-thin-line drawn as an SVG <path data-thread pathLength="1"> whose stroke-dashoffset follows the scroll.
const svgThread = () => variant('flow-thin-svg', 'flow-thin-line', dir => edit(dir, p => p.replace('SVG = false;', 'SVG = true;')
  .replace('<div class="line" data-thread', '<div class="line"').replace('<path class="tpath"', '<path class="tpath" data-thread')));
// flow-thin-line whose only data-thread is a fully drawn position: fixed line: carried by the scroll, never redrawn.
const fixedThread = () => variant('flow-thin-fixed-line', 'flow-thin-line', dir => edit(dir, p => p.replace('<div class="line" data-thread', '<div class="line"')
  .replace('</main>', '</main>\n<div data-thread aria-hidden="true" style="position: fixed; left: 200px; top: 0; width: 2px; height: 40vh; background: #E8B04A"></div>')));
// flow-thin-line with a card that holds 20% of scroll moving: the thread alone does not meet the hold.
const threadHeld = () => variant('flow-thin-held', 'flow-thin-line', dir => writeFileSync(join(dir, 'holds.json'), JSON.stringify({ moving_share_min: 20 })));
// flow-cover-edge with the edge as s16 draws it: a blurred shadow on the block (blur only), an upward gradient on
// the block's own ::before layer, and a 1px rounded edge on the first full-width panel of a clear section.
const blurred = () => variant('flow-cover-blur', 'flow-cover-edge', dir => edit(dir, p => p.replace('#cover { position: relative;', '#cover { box-shadow: 0 0 60px rgba(31, 27, 22, 0.18); position: relative;')));
const before = () => variant('flow-cover-before', 'flow-cover-edge', dir => edit(dir, p => p.replace('</style>',
  '#cover::before { content: ""; position: absolute; left: 0; right: 0; top: -60px; height: 60px; background: linear-gradient(to top, rgba(31, 27, 22, 0.14), rgba(31, 27, 22, 0)); pointer-events: none; }\n</style>')));
const panel = () => variant('flow-cover-panel', 'flow-cover-edge', dir => edit(dir, p => p
  .replace('#cover { position: relative; z-index: 1; min-height: 1600px; background: var(--paper); }',
    '#cover { position: relative; z-index: 1; padding: 0; background: transparent; }\n.panel { min-height: 1600px; padding: 64px 20px; background: var(--paper); border-top: 1px solid #C9BFAE; border-radius: 24px 24px 0 0; }')
  .replace('<h2>The cover</h2>', '<div class="panel">\n    <h2>The cover</h2>').replace('<p><a href="#main">Back to the top</a></p>', '<p><a href="#main">Back to the top</a></p>\n    </div>')));
// card-holds with its h1 made an h2: the held size has no h1 to read.
const noH1 = () => variant('card-no-h1', 'card-holds', dir => edit(dir, p => p.replace('.hero h1 {', '.hero h2 {').replace('<h1>Book repair in Fenmouth</h1>', '<h2>Book repair in Fenmouth</h2>')));
// card-holds without holds.json.
const noHolds = () => variant('card-no-holds', 'card-holds', dir => rmSync(join(dir, 'holds.json')));
// first-screen with its main action moved or taken away, each checked with --only "first screen" (phone pages only).
function firstScreen(name, change) {
  if (runs.has(name)) return runs.get(name);
  const dir = join(scratch, name + '-site');
  cpSync(join(FIXTURES, 'first-screen'), dir, { recursive: true });
  if (change) edit(dir, change);
  return run(name, dir, { only: ['first screen'] });
}
const firstTop = () => firstScreen('first-top');
const firstDown = () => firstScreen('first-down', p => p.replace('<header class="top">', '<header class="top" style="margin-top: 1200px">'));
const firstBar = () => firstScreen('first-bar', p => p.replace(' data-action="primary">Plan a visit</a>', '>Plan a visit</a>')
  .replace('</main>', '</main>\n<div class="bar"><a class="action" href="#visit" data-action="primary">Book a repair</a></div>'));
const firstNone = () => firstScreen('first-none', p => p.replace(' data-action="primary"', ''));
// nav (a sticky bar, a menu button on phones), changed and checked with --only nav (the 1440 read, 390 and 360).
function navRun(name, change) {
  if (runs.has(name)) return runs.get(name);
  const dir = join(scratch, name + '-site');
  cpSync(join(FIXTURES, 'nav'), dir, { recursive: true });
  if (change) edit(dir, change);
  return run(name, dir, { only: ['nav'] });
}
const navSticky = () => navRun('nav-sticky');
// The bar moved into the hero, absolute, as the fast drafts had it: it scrolls away with the hero.
const navHero = () => navRun('nav-hero', p => {
  const bar = p.match(/<header class="bar">[\s\S]*?<\/header>\n/)[0];
  return p.replace(bar, '').replace('<div class="hero">\n', '<div class="hero">\n' + bar)
    .replace('.bar { position: sticky; top: 0;', '.bar { position: absolute; top: 0; left: 0; right: 0;');
});
// The bar sticky inside a hero three screens tall (a pinned hero): on screen at 1.5 screens, gone by half the page.
const navPinned = () => navRun('nav-pinned', p => {
  const bar = p.match(/<header class="bar">[\s\S]*?<\/header>\n/)[0];
  return p.replace(bar, '').replace('<div class="hero">\n', '<div class="hero">\n' + bar)
    .replace('.hero { position: relative; min-height: 700px;', '.hero { position: relative; min-height: 3000px;');
});
// The nav as the phone sheet itself: fixed, off screen at 1440 and display:none on phones; the sticky header with
// the button that controls it stays on screen.
const navSheet = () => navRun('nav-sheet', p => p
  .replace('.bar nav { display: flex; gap: 8px; margin-left: auto; }', '.bar nav { position: fixed; inset: 0; display: flex; flex-direction: column; background: var(--paper); transform: translateX(100%); }')
  .replace('.menu { display: none;', '.menu { display: inline-flex;'));
const navNoButton = () => navRun('nav-no-button', p => p.replace(/  <button class="menu"[^\n]*\n/, ''));
if (all) { firstTop(); firstDown(); firstBar(); firstNone(); navSticky(); navHero(); navPinned(); navSheet(); navNoButton(); noHolds(); unmarked(); fixedTip(); svgThread(); fixedThread(); threadHeld(); everywhere(); quiet(); masked(); seen(); backed(); run('flow-cover-edge'); edged(); quietCover();
  blurred(); before(); panel(); noH1(); }
const has = (list, re) => assert.ok(list.some(x => re.test(x)), `nothing matches ${re}: ${JSON.stringify(list, null, 1)}`);
// "No such line" proves something only when the check that writes it ran. `by` names that check when the pattern doesn't.
const hasNo = (list, re, by) => {
  const only = ranOnly.get(list), name = by ?? WRITES.find(([w]) => re.source.includes(w))?.[1];
  if (only) assert.ok(only.includes(name), `${re} was never looked for: this page ran only ${only.join(', ')}`);
  assert.ok(!list.some(x => re.test(x)), `unexpected ${re}: ${JSON.stringify(list, null, 1)}`);
};

test('good passes with no problems, takes every screenshot and writes result.json', slow, async () => {
  const r = await run('good');
  assert.deepEqual(r.problems, []);
  assert.equal(r.pass, true);
  assert.deepEqual(r.skipped, []);
  for (const f of ['desktop.png', 'desktop-full.png', 'phone-360x780.png', 'phone-390x844.png', 'phone-430x932.png',
    'phone-844x390.png', 'phone-390-full.png']) {
    assert.ok(r.screenshots.includes(f), `no ${f} in ${r.screenshots}`);
    assert.ok(existsSync(join(scratch, 'good', f)), `${f} not written`);
  }
  assert.deepEqual(JSON.parse(readFileSync(join(scratch, 'good', 'result.json'), 'utf8')), r);
});

test('good has no warnings and records the slow-phone frame rates', slow, async () => {
  const r = await run('good');
  assert.deepEqual(r.warnings.filter(w => !/^slow phone/.test(w)), []);
  has(r.notes, /slow phone .*\d+ fps with motion, \d+ fps with reduced motion/);
  has(r.notes, /contrast over imagery: \d+ text elements? measured/);
});

test('good: the flow note is written and flow.svg exists, with no flow problems or warnings', slow, async () => {
  const r = await run('good');
  has(r.notes, /^flow( \(1440x900\):|: page too short to measure)/);
  assert.ok(r.screenshots.includes('flow.svg'), `no flow.svg in ${r.screenshots}`);
  assert.match(readFileSync(join(scratch, 'good', 'flow.svg'), 'utf8'), /^<svg /);
  hasNo(r.problems, /^flow/);
  hasNo(r.warnings, /^flow/);
});

test('flow-hard-join: two hard joins and dead scroll, with a full-page layer, an empty spacer and a block hidden by its parent across the joins', slow, async () => {
  const r = await run('flow-hard-join');
  assert.deepEqual(r.problems.filter(p => /^browser checks stopped|^script error/.test(p)), []);
  // The measure covered the page: it did not stop early and measured every step.
  hasNo(r.notes, /^flow: measure stopped early/);
  const [, got, of] = r.notes.find(n => /^flow \(1440x900\)/.test(n))?.match(/(\d+) of (\d+) steps measured/) ?? [];
  assert.ok(+got > 0 && got === of, `flow steps measured: ${got} of ${of}`);
  has(r.warnings, /^flow: hard join intro→work/);
  has(r.warnings, /^flow: hard join work→visit/);
  assert.equal(r.warnings.filter(w => /^flow: hard join/.test(w)).length, 2);
  has(r.warnings, /^flow: dead scroll \d+px .*intro/);
  has(r.notes, /^flow \(1440x900\): .*intro→work: none, still.*work→visit: none, still/);
  hasNo(r.warnings, /^flow: no moving join/);
  hasNo(r.problems, /^flow/);
});

test('flow-pseudo: a ::before line across the edge is an overlap, not a hard join', slow, async () => {
  const r = await run('flow-pseudo');
  hasNo(r.warnings, /^flow: hard join/);
  has(r.notes, /^flow \(1440x900\): .*intro→systems: overlap/);
});

test('flow-designed (eased slabs, a hidden fixed menu): every join moves on a shared ground, an overlap or none, no dead scroll: no flow warnings', slow, async () => {
  const r = await run('flow-designed');
  hasNo(r.warnings, /^flow/);
  hasNo(r.problems, /^flow/);
  has(r.notes, /^flow \(1440x900\): .*intro→method: shared ground, moving.*method→work: overlap, moving.*work→visit: none, moving/);
  has(r.notes, /^flow \(1440x900\): .*dead scroll: none/);
});

test('flow-glide: smoothed scroll glides at desktop and not on touch or under reduced motion', slow, async () => {
  const r = await run('flow-glide');
  const note = r.notes.find(n => /^flow \(1440x900\)/.test(n));
  assert.ok(note, JSON.stringify(r.notes));
  const [, frames, touch, still] = note.match(/glide: (\d+) frames at 1440x900, (\d+) at 390x844, (\d+) under reduced motion/);
  assert.ok(+frames >= FLOW.GLIDE_MIN_FRAMES, note);
  assert.ok(+touch <= 2 && +still <= 2, note);
  hasNo(r.warnings, /^flow: no glide/);
  hasNo(r.problems, /^flow/);
});

test('flow: smoothed scroll left on for touch and reduced motion is a problem', slow, async () => {
  const r = await everywhere();
  has(r.problems, /^flow: smoothed scroll on touch/);
  has(r.problems, /^flow: smoothed scroll under reduced motion/);
});

test('flow: a quiet site skips dead scroll, glide and no moving join but still warns on a hard join', slow, async () => {
  const r = await quiet();
  hasNo(r.warnings, /^flow: (dead scroll|no glide|no moving join)/);
  has(r.warnings, /^flow: hard join stage→visit/);
  has(r.notes, /^flow \(1440x900\): .*quiet site \(quiet_reason\)/);
});

test('flow: a page masked by a painted fixed layer is not measurable, not dead', slow, async () => {
  const r = await masked();
  has(r.notes, /^flow: dead scroll and joins not measurable \(\d+% of rows masked/);
  has(r.notes, /^flow \(1440x900\): .*dead scroll: not measured.*intro→work: not measured/);
  hasNo(r.warnings, /^flow: (dead scroll|hard join)/);
});

test('flow-sticky: a sticky nav and a held pin are not added motion: dead scroll, a shared ground with no moving join, and a hard join', slow, async () => {
  const r = await run('flow-sticky');
  const note = r.notes.find(n => /^flow \(1440x900\)/.test(n));
  assert.ok(note, JSON.stringify(r.notes));
  const [, pct] = note.match(/^flow \(1440x900\): (\d+)% of scroll with added motion/);
  assert.ok(+pct <= 10, note);
  has(r.warnings, /^flow: dead scroll \d+px/);
  has(r.warnings, /^flow: no moving join intro→stage/);
  has(r.warnings, /^flow: hard join stage→visit/);
  assert.match(note, /intro→stage: shared ground, still.*stage→visit: none, still/);
  hasNo(r.problems, /^flow/);
});

test('flow-ambient: a loop that runs on its own is not flow: the page reports dead scroll', slow, async () => {
  const r = await run('flow-ambient');
  has(r.warnings, /^flow: dead scroll/);
  hasNo(r.problems, /^flow/);
});

test('flow-thin-line: a 2px accent line drawn by scroll down a dark page is not dead scroll', slow, async () => {
  const r = await run('flow-thin-line');
  hasNo(r.warnings, /^flow: dead scroll/);
  hasNo(r.problems, /^flow/);
  // The thread is read by its tip only when marked data-thread: unmarked, the thin line is dead scroll.
  has((await unmarked()).warnings, /^flow: dead scroll/);
  // A thread whose tip stays at 60% of the screen as it grows is drawn too: not dead scroll.
  hasNo((await fixedTip()).warnings, /^flow: dead scroll/);
  // An SVG path thread (pathLength 1) drawn by its stroke dash is drawn too.
  hasNo((await svgThread()).warnings, /^flow: dead scroll/);
  // A fixed, fully drawn thread rides the scroll without being redrawn: still dead scroll.
  has((await fixedThread()).warnings, /^flow: dead scroll/);
  // and a loop that runs on its own is still not flow
  has((await run('flow-ambient')).warnings, /^flow: dead scroll/);
});

test('flow-thin-line: the card moving share is read without the thread; the note gives both shares', slow, async () => {
  const r = await run('flow-thin-line');
  has(r.notes, /^flow \(1440x900\): \d+% of scroll with added motion \(\d+% without the thread; \d+ of \d+ steps measured, residual ≥ 2 or a thread tip moving 8px\)/);
  const held = await threadHeld();
  hasNo(held.warnings, /^flow: dead scroll/);
  has(held.warnings, /^card: \d+% of scroll with added motion without the thread, the card holds 20%$/);
  // a page with no thread keeps the note as it was
  hasNo((await run('flow-hard-join')).notes, /without the thread/, 'flow');
});

test('flow-glide: an anchor link, the End key and Tab to an off-screen link each land on their target with smoothed scroll on', slow, async () => {
  const browser = await launch(findChrome());
  try {
    const page = await browser.newPage();
    await page.send('Page.enable');
    await page.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    const loaded = page.once('Page.loadEventFired');
    await page.send('Page.navigate', { url: pathToFileURL(join(FIXTURES, 'flow-glide', 'index.html')).href });
    await loaded;
    await sleep(500);
    assert.equal(await page.evaluate('glide.on'), true, 'smoothed scroll (recipe J) should be on at 1440 with motion');
    const key = async (key, code, vk) => {
      await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk });
      await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk });
    };
    // Start each input while the page is gliding from a wheel push; each target must be in view within 2.5 s.
    const fresh = async () => {
      await page.evaluate('document.activeElement?.blur(); scrollTo(0, 0); 0');
      await sleep(300);
      await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: 300 });
      await sleep(50);
    };
    const inView = sel => page.evaluate(`(() => { const t = document.querySelector('${sel}').getBoundingClientRect().top; return t >= 0 && t < innerHeight; })()`);
    const lands = async sel => {
      let seen = false;
      for (let t = 0; t < 2500; t += 50) { await sleep(50); seen ||= await inView(sel); }
      assert.ok(seen && await inView(sel), `${sel} not in view 2.5 s after the input (scrollY ${await page.evaluate('scrollY')})`);
    };

    await page.evaluate('scrollTo(0, 0); 0');
    await sleep(300);
    await page.evaluate(`document.getElementById('to-target').focus(); 0`);
    await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: 300 });
    await sleep(50);
    await key('Enter', 'Enter', 13);
    await lands('#target');

    await fresh();
    await key('End', 'End', 35);
    await lands('#end');

    await fresh();
    for (let i = 0; i < 10 && await page.evaluate('document.activeElement.id') !== 'far'; i++) await key('Tab', 'Tab', 9);
    assert.equal(await page.evaluate('document.activeElement.id'), 'far');
    await lands('#far');
  } finally { await browser.close(); }
});

test('overflow-360 passes at 1440 and the other phone sizes, and fails at 360x780', slow, async () => {
  const r = await run('overflow-360');
  assert.equal(r.pass, false);
  has(r.problems, /^horizontal overflow \(360x780\)/);
  hasNo(r.problems, /horizontal overflow \((1440x900|390x844|430x932|844x390)\)/);
});

test('slop warns on the visual and copy tells', slow, async () => {
  const r = await run('slop');
  has(r.warnings, /purple-to-blue gradient/);
  has(r.warnings, /backdrop-filter on 3\+ elements/);
  has(r.warnings, /emoji used as icons/);
  has(r.warnings, /gradient text/);
  has(r.warnings, /glowing blob/);
  has(r.warnings, /ban words.*seamless/);
  has(r.warnings, /stock lines.*elevate your/i);
});

test('focus: a stop inside a clipped box and a stop with no ring are problems', slow, async () => {
  const r = await run('focus');
  assert.equal(r.pass, false);
  has(r.problems, /^focus: a#lost-link .*(hidden|clipped)/);
  has(r.problems, /^focus: button#ringless\.plain .*no visible ring/);
  hasNo(r.problems, /^focus: a\.skip/);
});

test('focus: a visually hidden input whose label draws the ring passes', slow, async () => {
  const r = await run('focus-label');
  hasNo(r.problems, /^focus:/);
  assert.equal(r.pass, true, JSON.stringify(r.problems));
});

test('focus: a visually hidden input with no ring on its label still fails', slow, async () => {
  const r = await run('focus');
  has(r.problems, /^focus: input#hidden-check\S* .*(no visible ring|clipped)/);
  has(r.problems, /^focus: input#visible-plain\S* .*no visible ring/);
});

test('first screen: the main action at the top passes; 1200px down warns at 360x780 and 390x844', slow, async () => {
  const top = await firstTop();
  assert.deepEqual(top.only, ['first screen']);
  hasNo(top.warnings, /^first screen/);
  const down = (await firstDown()).warnings.filter(w => /^first screen/.test(w));
  assert.deepEqual(down, ['first screen: the main action is not on the first screen at 360x780',
    'first screen: the main action is not on the first screen at 390x844']);
});

test('first screen: a main action only in a fixed bar at the foot passes; no mark at all warns once', slow, async () => {
  hasNo((await firstBar()).warnings, /^first screen/);
  const none = (await firstNone()).warnings.filter(w => /^first screen/.test(w));
  assert.deepEqual(none, ['first screen: no element marked data-action="primary"']);
});

test('nav: one sticky bar with a phone menu button passes; so do good and a nav that is itself the fixed sheet', slow, async () => {
  const r = await navSticky();
  assert.deepEqual(r.only, ['nav']);
  hasNo(r.warnings, /^nav/);
  hasNo((await run('good')).warnings, /^nav/);
  hasNo((await navSheet()).warnings, /^nav/);
});

test('nav: a bar absolute inside the hero, or sticky only inside a tall hero, warns at 1440x900 and 390x844; no menu button warns at 390x844 and 360x780', slow, async () => {
  assert.deepEqual((await navHero()).warnings.filter(w => /^nav/.test(w)), [
    'nav: the menu is not on screen after scrolling at 1440x900: make it one sticky or fixed bar (sections/01, the plain bar)',
    'nav: the menu is not on screen after scrolling at 390x844: make it one sticky or fixed bar (sections/01, the plain bar)']);
  assert.deepEqual((await navPinned()).warnings.filter(w => /^nav/.test(w)).map(w => w.split(': make')[0]), [
    'nav: the menu is not on screen after scrolling at 1440x900', 'nav: the menu is not on screen after scrolling at 390x844']);
  assert.deepEqual((await navNoButton()).warnings.filter(w => /^nav/.test(w)), [
    "nav: at 390x844 the menu's links are hidden and there is no menu button",
    "nav: at 360x780 the menu's links are hidden and there is no menu button"]);
});

test('navWarnings: no nav, a short page and a page whose links show give none', () => {
  assert.deepEqual(navWarnings([['1440x900', { found: false }], ['390x844', { found: true }]],
    [['390x844', { found: true, links: 4, shown: 2, button: false }], ['360x780', { found: true, links: 0, shown: 0, button: false }]]), []);
});

test('normalizeOnly accepts first screen', () => {
  assert.deepEqual(normalizeOnly(['first screen']), ['first screen']);
});

test('touch warning leaves out a skip link that is visually hidden at rest', slow, async () => {
  const r = await run('gradient-skip');
  const touch = r.warnings.find(w => /^touch:/.test(w));
  assert.ok(touch, 'the small visible button should still warn');
  assert.match(touch, /button#small-btn/);
  assert.doesNotMatch(touch, /skip/);
});

test('contrast over imagery: a plain or repeating gradient is not imagery', slow, async () => {
  const r = await run('gradient-skip');
  hasNo(r.problems, /contrast over imagery/);
  has(r.notes, /no text over imagery/);
});

test('contrast over imagery: pale text on a pale photo fails at 1440 and 390', slow, async () => {
  const r = await run('contrast-image');
  assert.equal(r.pass, false);
  has(r.problems, /^contrast over imagery \(1440x900\): p#pale-caption .*worst [0-9.]+ \(need 4\.5\)/);
  has(r.problems, /^contrast over imagery \(390x844\): p#pale-caption/);
  hasNo(r.problems, /h1/, 'contrast over imagery');
});

test('contrast over imagery reads oklch colours as the browser paints them', slow, async () => {
  const r = await run('contrast-image');
  has(r.problems, /^contrast over imagery \(1440x900\): p#oklch-caption\.oklch .*worst [0-9.]+ \(need 4\.5\)/);
});

test('contrast over imagery leaves out text under another element and says so', slow, async () => {
  const r = await run('contrast-image');
  hasNo(r.problems, /under-caption/, 'contrast over imagery');
  has(r.notes, /under another element, not measured: p#under-caption/);
});

test('contrast over imagery scrolls text that straddles every scroll step into view and measures it', slow, async () => {
  const r = await run('contrast-image');
  has(r.problems, /^contrast over imagery \(1440x900\): p#tall-caption /);
  has(r.problems, /^contrast over imagery \(390x844\): p#tall-caption /);
  hasNo(r.notes, /never wholly in view/, 'contrast over imagery');
});

test('no viewport meta: a problem, and the phone sizes are not passed on a 980px layout', slow, async () => {
  const r = await run('no-viewport');
  assert.equal(r.pass, false);
  has(r.problems, /^a11y: no viewport meta with width=device-width/);
  for (const ph of ['360x780', '390x844', '430x932', '844x390'])
    has(r.problems, new RegExp(`^phone layout \\(${ph}\\): laid out \\d+px wide`));
});

test('slow phone: a heavy signature scene is a warning with both frame rates', slow, async () => {
  const r = await run('slow-phone');
  has(r.warnings, /^slow phone: section\.scene ran at \d+ fps with motion, \d+ fps with reduced motion/);
  has(r.notes, /slow phone .*section\.scene/);
  hasNo(r.problems, /slow phone/);
});

test('no script: a section built by script and a section left invisible are problems', slow, async () => {
  const r = await run('no-script');
  assert.equal(r.pass, false);
  has(r.problems, /^no script: section#built has no text/);
  has(r.problems, /^no script: section#faded\.reveal .*none of it is visible/);
  assert.equal(r.problems.filter(p => /^no script/.test(p)).length, 2);
});

test('script errors fail the run and the measurements do not count', slow, async () => {
  const r = await run('script-errors');
  assert.equal(r.pass, false);
  has(r.problems, /^script error .*the scene could not start/);
  has(r.problems, /^script error .*TypeError: Cannot read properties of null/);
  has(r.notes, /measurements from this run don't count: script errors/);
  hasNo((await run('good')).notes, /don't count/);
});

test('without outDir, results go to <site>/check', slow, async t => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-check-site-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(FIXTURES, 'slop'), dir, { recursive: true });
  const r = await check(dir);
  assert.ok(existsSync(join(dir, 'check', 'result.json')));
  assert.ok(existsSync(join(dir, 'check', 'desktop.png')));
  assert.ok(r.screenshots.length > 0);
});

// Review focus 2: Chrome is not installed.
async function withChromePath(path, fn) {
  const before = process.env.CHROME_PATH;
  process.env.CHROME_PATH = path;
  try { return await fn(); } finally {
    if (before === undefined) delete process.env.CHROME_PATH; else process.env.CHROME_PATH = before;
  }
}

test('with CHROME_PATH pointing to a missing file, good passes on the static checks and lists the skipped ones', async () => {
  const out = join(scratch, 'no-chrome-good');
  const r = await withChromePath('/nowhere/chrome', () => check(join(FIXTURES, 'good'), { outDir: out }));
  assert.equal(r.pass, true);
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.skipped, BROWSER_CHECKS);
  assert.deepEqual(r.screenshots, []);
  has(r.notes, /Chrome not found/);
  assert.ok(existsSync(join(out, 'result.json')));
});

test('without Chrome, a missing viewport meta is still a problem', async () => {
  const r = await withChromePath('/nowhere/chrome', () => check(join(FIXTURES, 'no-viewport'), { outDir: join(scratch, 'no-chrome-vp') }));
  has(r.problems, /^a11y: no viewport meta with width=device-width/);
});

test('without Chrome, the static checks still fail a broken page and see the tells', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-check-static-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(FIXTURES, 'slop'), dir, { recursive: true });
  const page = readFileSync(join(dir, 'index.html'), 'utf8')
    .replace('<html lang="en">', '<html>').replace('</main>', '<h1>Again</h1><img src="x.png"><p>Since 1987.</p></main>');
  writeFileSync(join(dir, 'index.html'), page);
  const r = await withChromePath('/nowhere/chrome', () => check(dir, { outDir: join(dir, 'out') }));
  assert.equal(r.pass, false);
  has(r.problems, /<html> has no lang/);
  has(r.problems, /2 <h1> elements/);
  has(r.problems, /1 <img> without alt/);
  has(r.problems, /number '1987'/);
  has(r.warnings, /purple-to-blue gradient/);
  has(r.warnings, /ban words.*seamless/);
  assert.deepEqual(r.skipped, BROWSER_CHECKS);
});

test('flow-quiet-joins: a page that gets shorter mid-measure is measured to its end, and joins that only rise 8% are quiet', slow, async () => {
  const r = await run('flow-quiet-joins');
  hasNo(r.notes, /^flow: measure stopped early/);
  has(r.notes, /^flow \(1440x900\): .*intro→one: shared ground, \w+, quiet \(rise 72px\)/);
  assert.equal(r.warnings.filter(w => /^flow: rise too small/.test(w)).length, 4);
  has(r.warnings, /^flow: too few seen joins: 0 of 4/);
  hasNo(r.problems, /^flow/);
});

test('flow-seen: a rise of 14% and a panel that grows are seen joins: no rise or seen-join warnings', slow, async () => {
  const r = await run('flow-seen');
  hasNo(r.warnings, /^flow: (rise too small|too few seen joins)/);
  has(r.notes, /^flow \(1440x900\): .*intro→one: shared ground, \w+, seen \(scale\)/);
});

test('flow-quiet-joins at 14%: rises that end at 45% are moving joins', slow, async () => {
  const r = await run('flow-seen');
  hasNo(r.warnings, /^flow: no moving join/);
  has(r.notes, /^flow \(1440x900\): .*intro→one: shared ground, moving, seen \(scale\)/);
});

test('flow-cover-edge: a same-ground cover with no edge warns; with a 1px border it does not', slow, async () => {
  const r = await run('flow-cover-edge');
  has(r.notes, /^flow \(1440x900\): .*intro→cover: [^,]+, \w+, seen \([^)]*held/);
  has(r.warnings, /^flow: cover with no visible edge intro→cover: the two blocks share one ground; give the covering block an edge or an upward shadow \(s16\)$/);
  const edgedRun = await edged();
  has(edgedRun.notes, /^flow \(1440x900\): .*intro→cover: [^,]+, \w+, seen \([^)]*held/);
  hasNo(edgedRun.warnings, /^flow: cover with no visible edge/);
  hasNo((await quietCover()).warnings, /^flow: cover with no visible edge/);
});

test('flow-cover-edge: a blurred shadow, an upward ::before and an edged first panel each count as the edge', slow, async () => {
  for (const v of [blurred, before, panel]) {
    const r = await v();
    has(r.notes, /^flow \(1440x900\): .*intro→cover: [^,]+, \w+, seen \([^)]*held/);
    hasNo(r.warnings, /^flow: cover with no visible edge/);
  }
});

test('contrast over imagery: text on a block with its own ground over a photo is not over imagery', slow, async () => {
  const r = await run('contrast-backed');
  hasNo(r.problems, /^contrast over imagery .*(pale|oklch)-caption/);
});

test('serve-root: linked root-path CSS is read and the page loads over http', slow, async () => {
  const r = await check(join(FIXTURES, 'serve-root'), { outDir: join(scratch, 'serve-root'), chrome: findChrome(), serve: true, only: ['script errors', 'focus'] });
  hasNo(r.problems, /focus-visible/);
  hasNo(r.problems, /reduced-motion/);
  hasNo(r.problems, /script error/);
  assert.equal(r.problems.length, 0, JSON.stringify(r.problems));
});

test('serve-root: without serve, the root-path script cannot load and the run reports a script error', slow, async () => {
  const r = await check(join(FIXTURES, 'serve-root'), { outDir: join(scratch, 'serve-root-off'), chrome: findChrome(), only: ['script errors'] });
  has(r.problems, /script error.*site\.js did not load/);
});

// Read from the source, so a check that opens no browser proves it.
test('copy problems count only when asked or when the run has a format', async () => {
  const labelled = fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url));
  const dir = join(scratch, 'copy-site');
  cpSync(labelled, dir, { recursive: true });
  const page = readFileSync(join(dir, 'index.html'), 'utf8');
  const labels = [...page.matchAll(/ data-copy="([^"]+)"/g)];
  assert.ok(labels.length);
  writeFileSync(join(dir, 'index.html'), page.replace(labels.find(m => m[1].startsWith('hero.'))?.[0] ?? labels[0][0], ''));
  const opts = name => ({ outDir: join(scratch, name), only: ['favicon'] });
  const asked = await check(dir, { ...opts('copy-asked'), copy: true });
  has(asked.problems, /^copy: unlabelled/);
  const plain = await check(dir, opts('copy-plain'));
  hasNo(plain.problems, /^copy:/);
  writeFileSync(join(dir, 'state.json'), JSON.stringify({ format: 'astro', steps: {} }));
  const fmt = await check(dir, opts('copy-format'));
  assert.equal(fmt.problems.filter(p => /^copy:/.test(p)).length, 1, JSON.stringify(fmt.problems));
});

test('without Chrome, tokens and CSS tells in a linked root-path stylesheet are read (a built export links its CSS)', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-check-linked-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(FIXTURES, 'serve-root'), dir, { recursive: true });
  writeFileSync(join(dir, 'styles', 'tokens.css'),
    ':root{--ink:#1f1b16;--ground:#fffdf8;--pale:#d8d2c8}\n.card{transition:all .2s}\nbutton{outline:none}\n');
  const page = readFileSync(join(dir, 'index.html'), 'utf8');
  writeFileSync(join(dir, 'index.html'), page.replace('<link rel="stylesheet" href="/styles/site.css">',
    '<link rel="stylesheet" href="/styles/tokens.css">\n<link rel="stylesheet" href="/styles/site.css">'));
  writeFileSync(join(dir, 'facts.json'), JSON.stringify({ slug: 'linked', facts: [],
    contrast_pairs: [['--ink', '--ground'], ['--pale', '--ground']] }));
  const r = await withChromePath('/nowhere/chrome', () => check(dir, { outDir: join(dir, 'out') }));
  hasNo(r.problems, /not found in :root/);
  has(r.notes, /^contrast --ink on --ground: \d/);
  has(r.problems, /^contrast --pale on --ground: \d/);
  has(r.warnings, /^motion: `transition: all`/);
  hasNo(r.warnings, /outline removed/);
});

test('without Chrome, minified tokens in a linked stylesheet are read: short hex, hex with alpha and colour names', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-check-linked-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(FIXTURES, 'serve-root'), dir, { recursive: true });
  writeFileSync(join(dir, 'styles', 'tokens.css'), ':root{--ink:#fff;--ground:#000;--mark:red;--wash:#aabbcc80;--deep:Navy}\n');
  const page = readFileSync(join(dir, 'index.html'), 'utf8');
  writeFileSync(join(dir, 'index.html'), page.replace('<link rel="stylesheet" href="/styles/site.css">',
    '<link rel="stylesheet" href="/styles/tokens.css">\n<link rel="stylesheet" href="/styles/site.css">'));
  writeFileSync(join(dir, 'facts.json'), JSON.stringify({ slug: 'linked', facts: [],
    contrast_pairs: [['--ink', '--ground'], ['--mark', '--ground'], ['--wash', '--deep']] }));
  const r = await withChromePath('/nowhere/chrome', () => check(dir, { outDir: join(dir, 'out') }));
  hasNo(r.problems, /not found in :root/);
  has(r.notes, /^contrast --ink on --ground: 21\.00 /);
  has(r.notes, /^contrast --mark on --ground: 5\.25 /);
  has(r.notes, /^contrast --wash on --deep: 8\.15 /);
});

test('without Chrome, an outline removed in a linked stylesheet with no :focus-visible anywhere is a warning', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-check-linked-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(FIXTURES, 'serve-root'), dir, { recursive: true });
  const css = join(dir, 'styles', 'site.css');
  writeFileSync(css, readFileSync(css, 'utf8').replace(/^.*focus-visible.*\n/gm, '') + 'a{outline:none}\n');
  const r = await withChromePath('/nowhere/chrome', () => check(dir, { outDir: join(dir, 'out') }));
  has(r.warnings, /^a11y: outline removed/);
});

test('copy-repeat: a sentence twice in view warns; its .vh copy and aria-hidden scene do not', slow, async () => {
  const r = await run('copy-repeat');
  const hits = r.warnings.filter(w => /^copy: repeated sentence/.test(w));
  assert.equal(hits.length, 2, JSON.stringify(hits));
  assert.match(hits[0], /^copy: repeated sentence \(2×\): "Every book gets a written quote/);
  // the same label on links and a button is the one action named the same way (05-plan.md), not repeated copy
  hasNo(hits, /Ask for a written quote/);
  // the same sentence hand-wrapped differently in the source still matches
  assert.match(hits[1], /^copy: repeated sentence \(2×\): "Old cloth covers are lifted whole,/);
});
test('good has no repeated-sentence warning', slow, async () => {
  hasNo((await run('good')).warnings, /repeated sentence/);
});

test('card-holds: a 42px h1 against 64, a missing signature and a low moving share each warn; without holds.json nothing', slow, async () => {
  const hits = (await run('card-holds')).warnings.filter(w => /^card:/.test(w));
  assert.equal(hits.length, 3, JSON.stringify(hits));
  has(hits, /^card: h1 42px at 1440, the card holds 64px$/);
  has(hits, /^card: no \[data-signature\] inside section hero$/);
  has(hits, /^card: 0% of scroll with added motion, the card holds 20%$/);
  hasNo((await run('card-no-holds')).warnings, /^card:/);
  has((await noH1()).warnings, /^card: no h1 at 1440, the card holds 64px$/);
  hasNo((await run('good')).warnings, /^card:/);
});

test('--only fps measures the slow phone and nothing else', slow, async () => {
  const out = join(scratch, 'only-fps');
  const r = await check(join(FIXTURES, 'slow-phone'), { outDir: out, chrome: findChrome(), only: ['fps'] });
  assert.deepEqual(r.only, ['slow phone']);
  assert.equal(r.notes.filter(n => /^slow phone \(/.test(n)).length, 1, JSON.stringify(r.notes));
  assert.deepEqual(r.screenshots, []);
  assert.equal(existsSync(join(out, 'desktop.png')), false);
});

test('--section picks the block to wheel through', slow, async () => {
  const r = await check(join(FIXTURES, 'flow-designed'), { outDir: join(scratch, 'only-section'), chrome: findChrome(), only: ['slow phone'], section: 'method' });
  const note = r.notes.find(n => /^slow phone \(/.test(n));
  assert.match(note, /data-section="method"/);
  const none = await check(join(FIXTURES, 'flow-designed'), { outDir: join(scratch, 'only-section-none'), chrome: findChrome(), only: ['slow phone'], section: 'nope' });
  has(none.problems, /^section: no \[data-section="nope"\] on the page/);
});

test('--only copy runs without Chrome', async () => {
  const labelled = fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url));
  const dir = join(scratch, 'only-copy-site');
  cpSync(labelled, dir, { recursive: true });
  const page = readFileSync(join(dir, 'index.html'), 'utf8');
  const labels = [...page.matchAll(/ data-copy="([^"]+)"/g)];
  const label = (labels.find(m => m[1].startsWith('hero.')) ?? labels[0])[0];
  writeFileSync(join(dir, 'index.html'), page.replace(label, ''));
  const r = await check(dir, { outDir: join(scratch, 'only-copy'), only: ['copy'], chrome: '/nope' });
  has(r.problems, /^copy: unlabelled/);
  assert.deepEqual(r.skipped, []);
  assert.deepEqual(r.only, ['copy']);
});

test('unknown --only name exits 2', () => {
  const tool = fileURLToPath(new URL('../tools/check.mjs', import.meta.url));
  const p = spawnSync(process.execPath, [tool, join(FIXTURES, 'good'), '--only', 'nonsense'], { encoding: 'utf8' });
  assert.equal(p.status, 2);
  assert.match(p.stderr, /slow phone/);
});

test('parallel and serial give the same verdicts', { skip: noChrome, timeout: 900000 }, async () => {
  const shape = r => ({
    problems: r.problems.map(s => s.replace(/\d+(\.\d+)?/g, '#')).sort(),
    // slow phone is an fps reading near the floor that flakes under load
    warnings: r.warnings.filter(w => !/^slow phone/.test(w)).map(w => w.split(':')[0]).sort(),
    screenshots: r.screenshots,
  });
  for (const name of ['good', 'overflow-360', 'focus', 'no-script', 'flow-hard-join']) {
    const serial = await check(join(FIXTURES, name), { outDir: join(scratch, `serial-${name}`), chrome: findChrome(), parallel: false });
    const parallel = await check(join(FIXTURES, name), { outDir: join(scratch, `parallel-${name}`), chrome: findChrome(), parallel: true });
    assert.equal(serial.timing?.parallel, false, name);
    assert.equal(parallel.timing?.parallel, true, name);
    assert.ok(parallel.timing.ms > 0 && serial.timing.ms > 0, name);
    assert.deepEqual(shape(parallel), shape(serial), name);
  }
});

test('a trailing --only or --section with no value exits 2 with the usage line', () => {
  const tool = fileURLToPath(new URL('../tools/check.mjs', import.meta.url));
  for (const flag of ['--only', '--section']) {
    const p = spawnSync(process.execPath, [tool, join(FIXTURES, 'good'), flag], { encoding: 'utf8', timeout: 20000 });
    assert.equal(p.status, 2, flag);
    assert.match(p.stderr, /^usage: /, flag);
  }
});

test('result carries the page hash; resultFresh follows it', async () => {
  const dir = join(scratch, 'fresh-site');
  cpSync(join(FIXTURES, 'good'), dir, { recursive: true });
  const r = await check(dir, { outDir: join(scratch, 'fresh-only'), only: ['copy'], chrome: '/nope' });
  const sha = createHash('sha256').update(readFileSync(join(dir, 'index.html'))).digest('hex');
  assert.equal(r.html_sha256, sha);
  const res = join(scratch, 'fresh-result.json');
  writeFileSync(res, JSON.stringify({ pass: true, html_sha256: sha }));
  assert.equal(resultFresh(dir, res), true);
  writeFileSync(res, JSON.stringify({ pass: true, html_sha256: sha, only: ['copy'] }));
  assert.equal(resultFresh(dir, res), false);
  writeFileSync(res, JSON.stringify({ pass: true, html_sha256: sha }));
  assert.equal(resultFresh(dir, join(scratch, 'missing.json')), false);
  writeFileSync(join(dir, 'index.html'), readFileSync(join(dir, 'index.html'), 'utf8') + '\n');
  assert.equal(resultFresh(dir, res), false);
});

// ---------- favicon (static: no Chrome) ----------
// The labelled export fixture is a small valid page; each case changes only its icon link.
const iconSite = (name, head, files = {}) => {
  const dir = join(scratch, name);
  cpSync(fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url)), dir, { recursive: true });
  const page = readFileSync(join(dir, 'index.html'), 'utf8').replace(/<link[^>]*rel="[^"]*icon[^"]*"[^>]*>\n?/g, '');
  writeFileSync(join(dir, 'index.html'), page.replace('<meta name="theme-color"', head + '<meta name="theme-color"'));
  for (const [f, body] of Object.entries(files)) writeFileSync(join(dir, f), body);
  return check(dir, { outDir: join(scratch, name + '-out'), only: ['favicon'], chrome: '/nope' });
};

test('favicon: a page with no icon link warns, and --only favicon runs without Chrome', async () => {
  const r = await iconSite('icon-none', '');
  has(r.warnings, /^head: no favicon/);
  assert.deepEqual(r.only, ['favicon']);
  assert.deepEqual(r.skipped, []);
});

test('favicon: an inline data: icon passes', async () => {
  const r = await iconSite('icon-data', '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E">\n');
  hasNo(r.warnings, /favicon/);
});

test('favicon: an icon link to a file that is not there warns and names the file', async () => {
  const r = await iconSite('icon-missing', '<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">\n');
  has(r.warnings, /^head: favicon assets\/favicon\.svg does not exist/);
});

test('favicon: an icon link to a file that is there passes (rel="shortcut icon" too)', async () => {
  const r = await iconSite('icon-file', '<link rel="shortcut icon" href="assets/favicon.svg?v=2" type="image/svg+xml">\n',
    { 'assets/favicon.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"/>' });
  hasNo(r.warnings, /favicon/);
});

// ---------- links (static: no Chrome) ----------
const aTo = h => `<a href="${h}">x</a>`;

test('links: a URL not in facts.json warns and names the href', () => {
  const w = linkWarnings(aTo('https://www.instagram.com/harbourline/'), { contact: { links: { instagram: '@harbourline' } } });
  assert.equal(w.length, 1);
  assert.match(w[0], /^links: https:\/\/www\.instagram\.com\/harbourline\/ is not in facts\.json/);
});

test('links: a URL matches a fact without scheme, www and trailing slash', () => {
  assert.deepEqual(linkWarnings(aTo('https://www.x.com/a/'), { s: ['x.com/a'] }), []);
});

test('links: mailto and tel compare as addresses and digits', () => {
  const f = { email: 'hello@a.example', phone: '+441234' };
  assert.deepEqual(linkWarnings(aTo('mailto:hello@a.example'), f), []);
  assert.equal(linkWarnings(aTo('mailto:other@a.example'), f).length, 1);
  assert.deepEqual(linkWarnings(aTo('tel:+44 1234'), f), []);
});

test('links: anchors, own files, javascript:, data: and non-link tags are skipped; a form action is read', () => {
  const src = [aTo('#faq'), aTo('assets/x.svg'), aTo('./b.html'), aTo('javascript:void(0)'), aTo('data:text/plain,a'),
    '<link rel="stylesheet" href="https://cdn.example/a.css"><script src="https://cdn.example/a.js"></script>'].join('');
  assert.deepEqual(linkWarnings(src, { a: 'b' }), []);
  assert.equal(linkWarnings('<form action="https://f.example/x">', { a: 'b' }).length, 1);
});

test('links: no facts object gives no warnings; normalizeOnly accepts links', () => {
  assert.deepEqual(linkWarnings(aTo('https://a.example'), null), []);
  assert.deepEqual(normalizeOnly(['links']), ['links']);
});

test('links: a value must stand alone in the fact (handle prefix, bare domain, email suffix, phone in a year)', () => {
  assert.equal(linkWarnings(aTo('https://instagram.com/harbourline'), { i: 'https://instagram.com/harbourline_studio' }).length, 1);
  assert.equal(linkWarnings(aTo('https://x.com'), { i: 'x.com/a' }).length, 1);
  assert.equal(linkWarnings(aTo('mailto:a@b.com'), { e: 'data@b.com' }).length, 1);
  assert.equal(linkWarnings(aTo('tel:999'), { t: 'Founded 1999' }).length, 1);
  assert.deepEqual(linkWarnings(aTo('https://instagram.com/harbourline'), { i: 'Find us at instagram.com/harbourline.' }), []);
});

test('links: comments and data-href are not read', () => {
  assert.deepEqual(linkWarnings('<!-- <a href="https://old.example"> --><a data-href="https://b.example" href="#x">', { a: 'b' }), []);
});

test('links: a link in prose passes, with or without scheme and www, and a phone beside other numbers', () => {
  assert.deepEqual(linkWarnings(aTo('https://instagram.com/harbourline'), { i: 'Find us at https://instagram.com/harbourline' }), []);
  assert.deepEqual(linkWarnings(aTo('https://instagram.com/harbourline'), { i: 'Find us at www.instagram.com/harbourline' }), []);
  assert.deepEqual(linkWarnings(aTo('tel:01234567890'), { t: 'Tel 01234 567890, Mon-Fri 9-5' }), []);
});

test('links: an international tel matches the same number written nationally, and not a different one', () => {
  assert.deepEqual(linkWarnings(aTo('tel:+441632960418'), { phone: '01632 960418' }), []);
  assert.deepEqual(linkWarnings(aTo('tel:01632960418'), { phone: '+44 1632 960418' }), []);
  assert.equal(linkWarnings(aTo('tel:+441632960419'), { phone: '01632 960418' }).length, 1);
  assert.equal(linkWarnings(aTo('tel:+441632960418'), { phone: '1632 960418' }).length, 1);
});

// ---------- contact form (static: no Chrome) ----------
const MAIL = '<a href="mailto:hello@a.example">hello@a.example</a>';
const CONTACT_WARNING = 'contact form: contact is mail links only: add a form by sections/16 and keep the email as text';

test('contact form: mail links and no form give one warning', () => {
  assert.deepEqual(contactFormWarnings(MAIL + '<a href="mailto:jobs@a.example">jobs</a>'), [CONTACT_WARNING]);
});

test('contact form: mail links beside a form with an email field and a message box pass', () => {
  const form = '<form><label>Email <input type="email" name="email"></label><label>Message <textarea name="m"></textarea></label><button>Send message</button></form>';
  assert.deepEqual(contactFormWarnings(MAIL + form), []);
  assert.deepEqual(contactFormWarnings(MAIL + form.replace('type="email"', "TYPE='email'")), []);
});

test('contact form: an order form with no message box still warns', () => {
  const order = '<form><input type="email" name="email"><select name="size"><option>S</option></select><button>Order</button></form>';
  assert.deepEqual(contactFormWarnings(MAIL + order), [CONTACT_WARNING]);
});

test('contact form: no mail link gives no warning; a mail link in a comment is not read; normalizeOnly accepts it', () => {
  assert.deepEqual(contactFormWarnings('<a href="tel:+441234">Call</a><p>hello@a.example</p>'), []);
  assert.deepEqual(contactFormWarnings('<!-- ' + MAIL + ' -->'), []);
  assert.deepEqual(normalizeOnly(['contact form']), ['contact form']);
});
