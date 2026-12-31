import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { exportSite } from '../tools/export.mjs';
import { kindOf, compareResults, compareShots, compareSite, PIXEL_TOLERANCE, MAX_DIFF_SHARE } from '../tools/lib/export/compare.mjs';
import { encodePng } from '../tools/lib/png.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';
import { check, kitMarker } from '../tools/check.mjs';

const fixtureDir = fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url));
const tool = fileURLToPath(new URL('../tools/export.mjs', import.meta.url));
const noChrome = !findChrome() && 'Chrome not installed';

const temps = [];
process.on('exit', () => { for (const t of temps) rmSync(t, { recursive: true, force: true }); });
const tempDir = () => { const d = mkdtempSync(join(tmpdir(), 'tailor-compare-')); temps.push(d); return d; };
const tempCopy = () => { const d = tempDir(); cpSync(fixtureDir, d, { recursive: true }); return d; };
const result = (o = {}) => ({ problems: [], warnings: [], notes: [], skipped: [], screenshots: [], ...o });

test('kindOf: the text before the first number (a digit inside a word like a11y does not count), trimmed, without a trailing ( : or ,', () => {
  assert.equal(kindOf('slow phone: 18 fps with motion'), 'slow phone');
  assert.equal(kindOf('flow: dead scroll of 1959px'), 'flow: dead scroll of');
  assert.equal(kindOf('a11y: 2 <h1> elements (want exactly 1)'), 'a11y');
  assert.equal(kindOf('a11y: 1 <img> without alt'), 'a11y');
  assert.equal(kindOf('horizontal overflow (390x844): page 412px > 390px'), 'horizontal overflow');
  assert.equal(kindOf('contrast: token --ink not found in :root'), 'contrast: token --ink not found in :root');
});

test('the starting thresholds are the plan\'s', () => {
  assert.equal(PIXEL_TOLERANCE, 24);
  assert.equal(MAX_DIFF_SHARE, 0.005);
});

test('a new kind fails, a missing kind passes', () => {
  const src = result({ problems: ['a11y: 2 <h1> elements (want exactly 1)'], warnings: ['flow: dead scroll of 900px'] });
  const same = result({ problems: ['a11y: 3 <h1> elements (want exactly 1)'], warnings: ['flow: dead scroll of 1959px'] });
  assert.deepEqual(compareResults(src, same), { failures: [], gaps: [] });
  assert.deepEqual(compareResults(src, result()), { failures: [], gaps: [] });
  const worse = result({ problems: ['a11y: 2 <h1> elements (want exactly 1)', 'script error: x is not defined'],
    warnings: ['flow: dead scroll of 900px', 'copy: ban words (2): seamless'] });
  const { failures } = compareResults(src, worse);
  assert.equal(failures.length, 2, JSON.stringify(failures));
  assert.match(failures[0], /script error: x is not defined/);
  assert.match(failures[1], /copy: ban words/);
});

test('a source warning that turns into a problem in the export fails', () => {
  const src = result({ warnings: ['flow: dead scroll of 900px'] });
  const exp = result({ problems: ['flow: dead scroll of 900px'] });
  assert.equal(compareResults(src, exp).failures.length, 1);
});

test('slow-phone fps 25% under is a gap, 10% under is nothing', () => {
  const src = result({ warnings: ['slow phone: 20 fps with motion'] });
  const under25 = compareResults(src, result({ warnings: ['slow phone: 15 fps with motion'] }));
  assert.deepEqual(under25.failures, []);
  assert.equal(under25.gaps.length, 1);
  assert.match(under25.gaps[0], /slow phone: 15 fps .* 20 fps/);
  assert.deepEqual(compareResults(src, result({ warnings: ['slow phone: 18 fps with motion'] })), { failures: [], gaps: [] });
  // check.mjs's own note: the fps is the number before "fps", not the 390 of 390x844
  const note = fps => `slow phone (390x844, 4x CPU throttle, wheel through hero, 1200px scrolled): ${fps} fps with motion, 60 fps with reduced motion; headless`;
  assert.equal(compareResults(result({ notes: [note(60)] }), result({ notes: [note(44)] })).gaps.length, 1);
  assert.deepEqual(compareResults(result({ notes: [note(60)] }), result({ notes: [note(50)] })), { failures: [], gaps: [] });
  // measured in the source and not in the export fails
  assert.equal(compareResults(result({ notes: [note(60)] }), result({ notes: ['slow phone: not measured, the page is not laid out as a phone'] })).failures.length, 1);
});

test('a WebGL page compares: checks that ran on the fallback are not skipped checks', () => {
  const ran = result({ skipped: ['with WebGL on: focus, contrast (they ran on the fallback)'] });
  assert.deepEqual(compareResults(ran, ran).failures, []);
  const only = result({ skipped: ['with WebGL on: focus, contrast'] });
  assert.match(compareResults(only, ran).failures[0], /browser checks skipped \(source\)/);
  assert.match(compareResults(ran, only).failures[0], /browser checks skipped \(export\)/);
});

test('browser checks skipped on either side fail: a comparison without Chrome proves nothing', () => {
  const { failures } = compareResults(result(), result({ skipped: ['screenshots', 'focus'] }));
  assert.equal(failures.length, 1);
  assert.match(failures[0], /Chrome/);
});

// A 100x100 RGBA image; change(i) changes pixel i's red by `by` for the first `count` pixels.
const image = (count = 0, by = 0, w = 100, h = 100) => {
  const data = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) data.set([(i * 7) % 200, (i * 3) % 200, 120, 255], i * 4);
  for (let i = 0; i < count; i++) data[i * 4] += by;
  return encodePng({ width: w, height: h, channels: 4, data });
};

test('compareShots: identical passes, 1% changed by 100 fails, 1% changed by 10 passes', () => {
  const a = tempDir(), b = tempDir();
  writeFileSync(join(a, 'same.png'), image()); writeFileSync(join(b, 'same.png'), image());
  writeFileSync(join(a, 'far.png'), image()); writeFileSync(join(b, 'far.png'), image(100, 50 * 2));
  writeFileSync(join(a, 'near.png'), image()); writeFileSync(join(b, 'near.png'), image(100, 10));
  assert.deepEqual(compareShots(a, b, ['same.png']), []);
  const far = compareShots(a, b, ['far.png']);
  assert.equal(far.length, 1);
  assert.match(far[0], /far\.png: 1\.00% of pixels differ/);
  assert.deepEqual(compareShots(a, b, ['near.png']), []);
  // the share and tolerance can be set
  assert.deepEqual(compareShots(a, b, ['far.png'], { share: 0.02 }), []);
  assert.equal(compareShots(a, b, ['near.png'], { tolerance: 5 }).length, 1);
});

test('compareShots: a size difference or a missing file fails; a non-PNG only has to be on both sides', () => {
  const a = tempDir(), b = tempDir();
  writeFileSync(join(a, 'size.png'), image()); writeFileSync(join(b, 'size.png'), image(0, 0, 100, 101));
  writeFileSync(join(a, 'only-source.png'), image());
  writeFileSync(join(b, 'only-export.png'), image());
  writeFileSync(join(a, 'flow.svg'), '<svg>a</svg>'); writeFileSync(join(b, 'flow.svg'), '<svg>b</svg>');
  const f = compareShots(a, b, ['size.png', 'only-source.png', 'only-export.png', 'flow.svg']);
  assert.equal(f.length, 3, JSON.stringify(f));
  assert.match(f[0], /size\.png: 100x100 in the source, 100x101 in the export/);
  assert.match(f[1], /only-source\.png: missing in the export/);
  assert.match(f[2], /only-export\.png: missing in the source/);
});

test('compareSite and the CLI refuse an export that is not built', async () => {
  const site = tempCopy();
  exportSite(site, 'astro');
  await assert.rejects(compareSite(site, 'astro'), /not built: run the build first/);
  const r = spawnSync(process.execPath, [tool, 'compare', site, '--format', 'next'], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /not built: run the build first/);
  assert.equal(spawnSync(process.execPath, [tool, 'compare', site], { encoding: 'utf8' }).status, 2);
  assert.equal(spawnSync(process.execPath, [tool, 'compare', site, '--format', 'single'], { encoding: 'utf8' }).status, 2);
});

test('compareSite on the html export of the fixture passes', { skip: noChrome, timeout: 300000 }, async () => {
  const site = tempCopy();
  const { out } = exportSite(site, 'html');
  execFileSync(process.execPath, ['build.mjs'], { cwd: out });
  const r = await compareSite(site, 'html', { chrome: findChrome() });
  assert.deepEqual(r.failures, []);
  assert.equal(r.pass, true);
  assert.ok(!existsSync(join(out, 'dist', 'facts.json')), 'facts.json removed from dist');
  const saved = JSON.parse(readFileSync(join(out, 'compare.json'), 'utf8'));
  assert.deepEqual(Object.keys(saved), ['pass', 'failures', 'gaps', 'srcCheck', 'expCheck']);
  assert.equal(saved.pass, true);
  for (const d of ['check-source', 'check']) {
    const res = JSON.parse(readFileSync(join(out, d, 'result.json'), 'utf8'));
    assert.deepEqual(res.skipped, [], `${d} ran the browser checks`);
    assert.ok(res.screenshots.includes('desktop.png'), `${d} has screenshots`);
  }
  // the CLI prints PASS and exits 0
  const c = spawnSync(process.execPath, [tool, 'compare', site, '--format', 'html'], { encoding: 'utf8', env: { ...process.env, CHROME_PATH: findChrome() } });
  assert.equal(c.status, 0, c.stdout + c.stderr);
  assert.match(c.stdout, /^PASS/);
  assert.ok(!existsSync(join(out, 'dist', 'facts.json')));
});

// ---- a drawn object through the export ----
// A labelled site whose signature is a drawn object built with the kit, copied into the section's script as a
// builder does (motion/drawn-object.md, "Build it with the kit"). `script` replaces that script, for the next test.
// On the phone the words stand at the top, clear of the steam: over it their contrast changed from frame to frame
// around the 3:1 limit, so the source could pass and the export fail.
const KIT = fileURLToPath(new URL('../kit/', import.meta.url));
const drawnPage = (script) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-copy="site.title">Quiet Room: one loaf, step by step</title>
<meta name="description" content="A loaf that rises and browns as you scroll." data-copy-content="site.description">
<style>
:root{--ground:#101010;--ink:#f4f1ea}
*{box-sizing:border-box}
body{margin:0;font:18px/1.4 Arial,sans-serif;background:var(--ground);color:var(--ink)}
footer{padding:40vh 24px}
</style>
<script>
window.Tailor = (() => {
  const jobs = [];
  const loop = () => { for (const j of jobs) j.read && j.read(); for (const j of jobs) j.write && j.write(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { state: {}, calm: matchMedia('(prefers-reduced-motion: reduce)').matches, add: j => jobs.push(j) };
})();
</script>
</head>
<body>
<main id="main">
<!-- section:hero -->
<section class="track" id="hero" data-section="hero" data-signature>
  <div class="stage">
    <canvas aria-hidden="true"></canvas>
    <img class="still wide" alt="" width="1440" height="900" src="assets/hero-wide.png">
    <img class="still phone" alt="" width="390" height="452" src="assets/hero-phone.png">
    <div class="stop"><h1 data-copy="hero.one">The dough</h1></div>
    <div class="stop"><h2 data-copy="hero.two">The rise</h2></div>
    <div class="stop"><h2 data-copy="hero.three">The crust</h2></div>
  </div>
  <style>
  .track{height:400vh;position:relative}
  .stage{position:sticky;top:0;height:100vh;overflow:hidden;background:#2a1a10}
  .stage>canvas{position:absolute;inset:0;width:100%;height:100%;display:none}
  .stage>.still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .still.phone{display:none}
  .is-live .stage>canvas{display:block}
  .is-live .stage>.still{display:none}
  .stop{position:absolute;left:24px;top:40%;width:min(38vw,600px)}
  .stop h1,.stop h2{margin:0;font-size:48px}
  @media(max-width:760px){.still.wide{display:none}.still.phone{display:block}.stop{top:8%;left:16px;right:16px;width:auto}}
  .is-calm,.track:not(.is-live){height:auto}
  .is-calm .stage,.track:not(.is-live) .stage{position:relative;height:auto}
  .is-calm .stage>canvas,.track:not(.is-live) .stage>.still{position:relative;height:62vh}
  .is-calm .stop,.track:not(.is-live) .stop{position:static;width:auto;padding:24px 24px 0}
  </style>
  ${script}
</section>
<!-- /section:hero -->
</main>
<!-- section:footer -->
<footer data-section="footer">
  <p data-copy="footer.note">Write to us. We answer every letter.</p>
</footer>
<!-- /section:footer -->
</body>
</html>
`;
const kitScript = () => `<script>
${readFileSync(KIT + 'draw.js', 'utf8')}
${readFileSync(KIT + 'stops.js', 'utf8')}
(() => {
  const el = document.getElementById('hero');
  const scene = { sky: ['#3a2416', '#2a1a10'], ground: ['#8a4520', '#6b3215'],
    draw(_, K) {
      const H = K.mix(20, 180, K.s(0, .7)); K.El(0, -H / 2, 220, H / 2, K.mixc('#f8ecd0', '#c9782f', K.s(.3, 1)));
      K.steam(0, -H, K.s(.7, 1), 200);
  } };
  TailorStops({ section: el, canvas: el.querySelector('canvas'), stops: el.querySelectorAll('.stop'), t: [0, .5, 1], scene,
    stills: { wide: el.querySelector('.still.wide'), phone: el.querySelector('.still.phone') } });
})();
</script>`;
const solid = (w, h) => { const data = Buffer.alloc(w * h * 4); for (let i = 0; i < w * h; i++) data.set([42, 26, 16, 255], i * 4); return encodePng({ width: w, height: h, channels: 4, data }); };
const drawnSite = () => {
  const d = tempDir();
  mkdirSync(join(d, 'assets'));
  writeFileSync(join(d, 'assets', 'hero-wide.png'), solid(16, 10));
  writeFileSync(join(d, 'assets', 'hero-phone.png'), solid(10, 12));
  writeFileSync(join(d, 'facts.json'), readFileSync(join(fixtureDir, 'facts.json')));
  writeFileSync(join(d, 'index.html'), drawnPage(kitScript()));
  return d;
};
const drawnLines = r => r.warnings.filter(w => w.startsWith('drawn object: '));

test('a drawn object survives the html export: compare passes and the export has no drawn object warning', { skip: noChrome, timeout: 300000 }, async () => {
  const site = drawnSite();
  const { out } = exportSite(site, 'html');
  execFileSync(process.execPath, ['build.mjs'], { cwd: out });
  const r = await compareSite(site, 'html', { chrome: findChrome() });
  assert.deepEqual(r.failures, []);
  for (const d of [r.srcCheck, r.expCheck]) assert.deepEqual(drawnLines(JSON.parse(readFileSync(join(d, 'result.json'), 'utf8'))), [], d);
});

// The next build needs npm install, so this runs the next export's section script the way its loader does, after
// the page has loaded: the kit marker is in no script the page names, and __hero.kit is what tells the check.
test('a drawn object in a next export: its section script sets __hero.kit, so the check finds the kit', { skip: noChrome, timeout: 120000 }, async () => {
  const site = drawnSite();
  const { out } = exportSite(site, 'next');
  const pub = join(out, 'public');
  assert.ok(readFileSync(join(pub, 'sections', 'hero.js'), 'utf8').includes('/* tailor-kit stops v1 */'));
  const loader = `<script>addEventListener('load', () => { const s = document.createElement('script'); s.src = 'sections/' + 'hero.js'; document.body.append(s); });</script>`;
  const html = drawnPage(loader);
  assert.equal(kitMarker(html, pub), false, 'the page alone shows no marker');
  writeFileSync(join(pub, 'facts.json'), readFileSync(join(site, 'facts.json')));
  const run = async page => { writeFileSync(join(pub, 'index.html'), page); return check(pub, { outDir: join(tempDir(), 'check'), chrome: findChrome(), only: ['drawn object'] }); };
  const r = await run(html);
  assert.deepEqual(drawnLines(r), []);
  assert.deepEqual(r.problems.filter(p => p.startsWith('script error')), []);
  // the same page without the section script: the check applies to it and finds no kit
  const bare = drawnLines(await run(drawnPage('')));
  assert.equal(bare.length, 1, bare.join('\n'));
  assert.match(bare[0], /the stops kit is missing: no "\/\* tailor-kit stops v1 \*\/" marker in the page, no window\.__hero/);
});
