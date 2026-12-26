import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, mkdtempSync, cpSync, mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { exportSite, nodeProblem, NODE_MIN, FORMATS } from '../tools/export.mjs';
import { ExportError } from '../tools/lib/export/split.mjs';

const fixtureDir = fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url));
const oldSiteDir = fileURLToPath(new URL('./fixtures/check/good/', import.meta.url));
const tool = fileURLToPath(new URL('../tools/export.mjs', import.meta.url));
const OLD = 'this site has no copy labels: rebuild it with a format, or label it first';

const temps = [];
process.on('exit', () => { for (const t of temps) rmSync(t, { recursive: true, force: true }); });
const tempCopy = (from = fixtureDir) => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-export-'));
  temps.push(dir);
  cpSync(from, dir, { recursive: true });
  return dir;
};
const listAll = (dir, base = dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = join(dir, e.name);
  return e.isDirectory() ? listAll(p, base) : [p.slice(base.length + 1)];
});
const cli = (args) => spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8' });

// Collapses whitespace next to tags, so layout newlines don't count.
const normalise = (s) => s.replace(/>\s+/g, '>').replace(/\s+</g, '<').trim();
// Pulls out each JSON block's parsed value and leaves a marker in its place.
const JSON_BLOCK = /(<script type="application\/json"[^>]*>)([\s\S]*?)<\/script>/g;
const jsonBlocks = (s) => {
  const values = [];
  const rest = s.replace(JSON_BLOCK, (m, open, body) => {
    values.push(JSON.parse(body));
    return `${open}[json]</script>`;
  });
  return { values, rest };
};

let shared;
const exported = () => {
  if (!shared) {
    const site = tempCopy();
    shared = { site, ...exportSite(site, 'html') };
  }
  return shared;
};

test('html export writes the expected files', () => {
  const { site, out, files } = exported();
  assert.equal(out, join(site, 'export', 'html'));
  for (const f of ['layout.html', 'sections/hero.html', 'sections/know-how.html', 'content/hero.json', 'content/site.json',
    'styles/tokens.css', 'styles/base.css', 'scripts/loop.js', 'assets/dot.png', 'build.mjs', 'package.json', 'README.md']) {
    assert.ok(files.includes(f), `files include ${f}`);
    assert.ok(existsSync(join(out, f)), `${f} is written`);
  }
  assert.deepEqual(files, [...files].sort(), 'files are sorted');
  assert.deepEqual([...files].sort(), listAll(out).sort(), 'files lists what is under out');
  assert.ok(!listAll(out).some((f) => f.endsWith('facts.json')), 'no facts.json');
  assert.deepEqual(JSON.parse(readFileSync(join(out, 'package.json'), 'utf8')),
    { private: true, type: 'module', scripts: { build: 'node build.mjs' } });
  assert.equal(JSON.parse(readFileSync(join(out, 'content/hero.json'), 'utf8')).photo.alt, 'A dark cloth with a fine weave');
  assert.equal(JSON.parse(readFileSync(join(out, 'content/site.json'), 'utf8')).title, 'Quiet Room: calm tools, made by hand');
  assert.ok(readFileSync(join(out, 'build.mjs'), 'utf8').split('\n').length < 80, 'build.mjs under 80 lines');
});

test('the same site exports byte for byte the same', () => {
  const { out, files } = exported();
  const again = tempCopy();
  const second = exportSite(again, 'html');
  assert.deepEqual(second.files, files);
  for (const f of files) assert.ok(readFileSync(join(out, f)).equals(readFileSync(join(second.out, f))), `${f} is the same`);
});

test('no copy left in the partials', () => {
  const { out } = exported();
  const copy = ['Quiet Room: calm tools, made by hand', 'A dark cloth with a fine weave', 'you@example.com',
    'Calm tools, made by hand', 'Start with the slow part.', 'Skip to the content', 'Write to us.'];
  const templates = ['layout.html', ...readdirSync(join(out, 'sections')).map((f) => `sections/${f}`)];
  for (const f of templates) {
    const text = readFileSync(join(out, f), 'utf8');
    for (const c of copy) assert.ok(!text.includes(c), `${f} holds "${c}"`);
  }
  const hero = readFileSync(join(out, 'sections/hero.html'), 'utf8');
  assert.ok(hero.includes('{{title}}') && hero.includes('{{{lede}}}') && hero.includes('{{json words}}'));
  assert.ok(hero.includes('alt="{{photo.alt}}"') && hero.includes('href="{{buy_url}}"'));
  const layout = readFileSync(join(out, 'layout.html'), 'utf8');
  assert.ok(layout.includes('<title>{{site.title}}</title>') && layout.includes('{{> hero}}'));
  assert.ok(layout.includes('<link rel="stylesheet" href="styles/tokens.css">\n<link rel="stylesheet" href="styles/base.css">'));
  assert.ok(layout.includes('<script src="scripts/loop.js"></script>'));
});

test('built page matches the source', () => {
  const { site, out } = exported();
  execFileSync(process.execPath, ['build.mjs'], { cwd: out });
  for (const f of ['index.html', 'styles/tokens.css', 'styles/base.css', 'scripts/loop.js', 'assets/dot.png']) {
    assert.ok(existsSync(join(out, 'dist', f)), `dist/${f}`);
  }
  const css = (f) => readFileSync(join(out, 'dist/styles', f), 'utf8');
  let built = readFileSync(join(out, 'dist/index.html'), 'utf8');
  built = built.replace('<link rel="stylesheet" href="styles/tokens.css">\n<link rel="stylesheet" href="styles/base.css">',
    () => `<style>\n${css('tokens.css')}${css('base.css').replaceAll('url(../assets/', 'url(assets/')}</style>`);
  built = built.replace('<script src="scripts/loop.js"></script>',
    () => `<script>${readFileSync(join(out, 'dist/scripts/loop.js'), 'utf8')}</script>`);
  // Every data-copy* attribute goes, except data-copy-json (a script finds its JSON block by it).
  const source = readFileSync(join(site, 'index.html'), 'utf8').replace(/\s+data-copy(-(?!json=)[a-z-]+)?="[^"]*"/g, '');
  const a = jsonBlocks(normalise(built)), b = jsonBlocks(normalise(source));
  assert.deepEqual(a.values, b.values);
  assert.equal(a.rest, b.rest);
});

test('JSON copy cannot end its script', () => {
  const { out } = exported();
  if (!existsSync(join(out, 'dist/index.html'))) execFileSync(process.execPath, ['build.mjs'], { cwd: out });
  const built = readFileSync(join(out, 'dist/index.html'), 'utf8');
  assert.ok(built.includes('\\u003c/script>-safe'));
  // the loop, the JSON block and the hero script
  assert.equal(built.split('</script>').length - 1, 3);
});

test('a script still finds its JSON block in dist', () => {
  const { out } = exported();
  if (!existsSync(join(out, 'dist/index.html'))) execFileSync(process.execPath, ['build.mjs'], { cwd: out });
  const built = readFileSync(join(out, 'dist/index.html'), 'utf8');
  // The hero script reads document.querySelector('script[data-copy-json="hero.words"]').
  assert.ok(built.includes('querySelector(\'script[data-copy-json="hero.words"]\')'));
  const block = built.match(/<script type="application\/json" data-copy-json="hero.words">([\s\S]*?)<\/script>/);
  assert.ok(block, 'the block keeps data-copy-json="hero.words"');
  assert.deepEqual(JSON.parse(block[1]), ['calm', '</script>-safe']);
  assert.equal(built.match(/data-copy/g).length, 2, 'no other data-copy attribute is left');
});

test('base.css urls point up a folder', () => {
  const { out } = exported();
  assert.ok(readFileSync(join(out, 'styles/base.css'), 'utf8').includes('url(../assets/dot.png)'));
  assert.ok(readFileSync(join(out, 'sections/hero.html'), 'utf8').includes('url(assets/dot.png)'), 'section css keeps its urls');
});

test('the README says how to run it and what was not moved', () => {
  const { out } = exported();
  const readme = readFileSync(join(out, 'README.md'), 'utf8');
  const order = ['node build.mjs', 'dist/', 'content/', 'tokens.css', 'Tailor.add', 'Not moved', 'Nothing.', 'version'];
  let at = -1;
  for (const w of order) {
    const i = readme.indexOf(w, at + 1);
    assert.ok(i > at, `README has "${w}" in order`);
    at = i;
  }
  assert.ok(readme.includes('{{@site.'), 'README explains site keys in a section');
});

test('an unknown key stops the build and names it', () => {
  const site = tempCopy();
  const { out } = exportSite(site, 'html');
  const hero = join(out, 'sections/hero.html');
  writeFileSync(hero, readFileSync(hero, 'utf8').replace('{{title}}', '{{titel}}'));
  const r = spawnSync(process.execPath, ['build.mjs'], { cwd: out, encoding: 'utf8' });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /titel/);
});

test('node: each format names the Node it needs', () => {
  assert.deepEqual(Object.keys(NODE_MIN), FORMATS);
  assert.match(nodeProblem('astro', '22.23.2'), /^astro needs Node 22\.23\.4 or later, and this is 22\.23\.2/);
  for (const v of ['22.23.4', '22.24.0', '24.0.0']) assert.equal(nodeProblem('astro', v), null, v);
  assert.equal(nodeProblem('html', '22.0.0'), null);
  assert.ok(nodeProblem('next', '20.19.0'));
  const r = cli(['node', '--format', 'html']);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(cli(['node', '--format', 'pdf']).status, 2);
});

test('re-export keeps node_modules', () => {
  const site = tempCopy();
  const { out } = exportSite(site, 'html');
  mkdirSync(join(out, 'node_modules'), { recursive: true });
  writeFileSync(join(out, 'node_modules/x'), 'kept');
  writeFileSync(join(out, 'stale.txt'), 'old');
  exportSite(site, 'html');
  assert.equal(readFileSync(join(out, 'node_modules/x'), 'utf8'), 'kept');
  assert.ok(!existsSync(join(out, 'stale.txt')), 'other files are cleared');
});

test('exportSite refuses single, an unknown format and a missing page', () => {
  const site = tempCopy();
  assert.throws(() => exportSite(site, 'single'), ExportError);
  assert.throws(() => exportSite(site, 'pdf'), ExportError);
  rmSync(join(site, 'index.html'));
  assert.throws(() => exportSite(site, 'html'), ExportError);
});

test('CLI: prints the out folder, exit 0', () => {
  const site = tempCopy();
  const r = cli([site, '--format', 'html']);
  assert.equal(r.status, 0, r.stderr);
  assert.ok(r.stdout.includes(join(site, 'export', 'html')));
});

test('CLI: exit 1 and the old-site message for an old site', () => {
  const site = tempCopy(oldSiteDir);
  const r = cli([site, '--format', 'html']);
  assert.equal(r.status, 1);
  assert.ok(r.stderr.includes(OLD), r.stderr);
});

test('CLI: exit 2 for --format single', () => {
  const site = tempCopy();
  assert.equal(cli([site, '--format', 'single']).status, 2);
  assert.equal(cli([site]).status, 2);
  assert.equal(cli(['--format', 'html']).status, 2);
  assert.equal(cli([site, '--format', 'html', '--nope']).status, 2);
});

test('site copy inside a section reads site.json', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace('data-copy="hero.title"', 'data-copy="site.tagline"'));
  const { out } = exportSite(site, 'html');
  assert.ok(readFileSync(join(out, 'sections/hero.html'), 'utf8').includes('<h1>{{@site.tagline}}</h1>'));
  assert.equal(JSON.parse(readFileSync(join(out, 'content/site.json'), 'utf8')).tagline, 'Calm tools, made by hand');
  execFileSync(process.execPath, ['build.mjs'], { cwd: out });
  assert.ok(readFileSync(join(out, 'dist/index.html'), 'utf8').includes('<h1>Calm tools, made by hand</h1>'));
});

test('markup that reads as a template slot is refused', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace("hero.classList.add('is-live');", "hero.dataset.t = '{{title}}';"));
  const e = (() => { try { exportSite(site, 'html'); } catch (err) { return err; } })();
  assert.ok(e instanceof ExportError, `want ExportError, got ${e}`);
  assert.ok(e.items.some((i) => i.includes('section hero') && i.includes('{{title}}')), e.items.join('\n'));
});

// ---- astro ----

let astroShared;
const astro = () => {
  if (!astroShared) {
    const site = tempCopy();
    astroShared = { site, ...exportSite(site, 'astro') };
  }
  return astroShared;
};
const readOut = (out, f) => readFileSync(join(out, f), 'utf8');
// The template of an .astro file: no frontmatter, and script and style bodies emptied.
const template = (s) => s.replace(/^---\n[\s\S]*?\n---\n/, '')
  .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1</script>')
  .replace(/(<style\b[^>]*>)[\s\S]*?<\/style>/g, '$1</style>');
// Every { in a template that isn't an escaped brace must start a copy, site or JSON expression.
const bareBraces = (s) => template(s).replaceAll("{'{'}", '').replaceAll("{'}'}", '')
  .match(/\{(?!copy[.[]|site[.[]|JSON\.)[^]{0,20}/g) ?? [];

test('astro export writes the expected files', () => {
  const { site, out, files } = astro();
  assert.equal(out, join(site, 'export', 'astro'));
  for (const f of ['src/components/KnowHow.astro', 'src/components/Hero.astro', 'src/pages/index.astro', 'src/layouts/Base.astro',
    'src/content/hero.json', 'src/content/site.json', 'src/styles/tokens.css', 'src/styles/base.css',
    'public/assets/dot.png', 'public/scripts/loop.js', 'astro.config.mjs', 'package.json', 'README.md']) {
    assert.ok(files.includes(f), `files include ${f}`);
    assert.ok(existsSync(join(out, f)), `${f} is written`);
  }
  assert.deepEqual([...files].sort(), listAll(out).sort(), 'files lists what is under out');
  assert.ok(!listAll(out).some((f) => f.endsWith('facts.json')), 'no facts.json');
  const pkg = JSON.parse(readOut(out, 'package.json'));
  assert.match(pkg.dependencies.astro, /^\d+\.\d+\.\d+$/);
  assert.deepEqual(Object.keys(pkg.scripts).sort(), ['build', 'dev', 'preview']);
  assert.ok(readOut(out, 'README.md').includes(`astro ${pkg.dependencies.astro}`), 'the README names the version');
  assert.match(readOut(out, 'astro.config.mjs'), /defineConfig\(\{ output: 'static'/);
  assert.equal(readOut(out, 'public/scripts/loop.js'), readOut(exported().out, 'scripts/loop.js'));
});

test('astro: the same site exports byte for byte the same', () => {
  const { out, files } = astro();
  const second = exportSite(tempCopy(), 'astro');
  assert.deepEqual(second.files, files);
  for (const f of files) assert.ok(readFileSync(join(out, f)).equals(readFileSync(join(second.out, f))), `${f} is the same`);
});

test('components hold no copy and import their JSON', () => {
  const { out } = astro();
  const hero = readOut(out, 'src/components/Hero.astro');
  assert.ok(hero.includes("import copy from '../content/hero.json'"));
  assert.ok(hero.includes('{copy.title}'));
  assert.ok(hero.includes('<Fragment set:html={copy.lede} />'));
  assert.ok(hero.includes('alt={copy.photo.alt}'));
  assert.ok(hero.includes('href={copy.buy_url}'));
  assert.ok(hero.includes(`<script type="application/json" data-copy-json="hero.words" is:inline set:html={JSON.stringify(copy.words).replace(/</g,'\\\\u003c')}></script>`), hero);
  const all = ['Hero', 'KnowHow', 'Nav', 'Footer'].map((n) => readOut(out, `src/components/${n}.astro`)).join('\n')
    + readOut(out, 'src/pages/index.astro') + readOut(out, 'src/layouts/Base.astro');
  for (const c of ['Quiet Room: calm tools, made by hand', 'A dark cloth with a fine weave', 'you@example.com', 'Calm tools, made by hand',
    'small, quiet things', 'Start with the slow part', 'Write to us', 'Skip to the content', 'See how we work', 'Your email', '"calm"']) {
    assert.ok(!all.includes(c), `no copy: ${c}`);
  }
  assert.ok(!/data-copy(?!-json)/.test(all), 'no data-copy labels but data-copy-json');
});

test('digit keys use brackets', () => {
  const { out } = astro();
  assert.ok(readOut(out, 'src/components/KnowHow.astro').includes('{copy.quote["1"]}'));
  assert.ok(readOut(out, 'src/components/KnowHow.astro').includes("import copy from '../content/know-how.json'"));
});

test('braces in markup are escaped', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace('<h2 data-copy="know-how.title">',
    '<p data-check-skip>Raw {x} and }</p><span class="a" data-x="{a} b" data-y={c}></span><!-- a {c} -->\n  <h2 data-copy="know-how.title">'));
  const { out } = exportSite(site, 'astro');
  const kh = readOut(out, 'src/components/KnowHow.astro');
  assert.ok(kh.includes("<p data-check-skip>Raw {'{'}x{'}'} and {'}'}</p>"), kh);
  assert.ok(kh.includes('data-x="{a} b"'), 'a quoted attribute value is left as it is');
  assert.ok(kh.includes('data-y="{c}"'), 'an unquoted value with a brace gets quotes');
  assert.ok(kh.includes('<!-- a {c} -->'), 'comments are left as they are');
  const files = ['src/pages/index.astro', ...readdirSync(join(out, 'src/components')).map((f) => `src/components/${f}`)];
  for (const f of files) {
    const s = readOut(out, f).replace(/<!--[\s\S]*?-->/g, '').replace(/"[^"]*"/g, '""');
    assert.deepEqual(bareBraces(s), [], `${f} has no bare {`);
  }
  // The hero script keeps its template literal as written.
  assert.ok(readOut(out, 'src/components/Hero.astro').includes('`scaleX(${k.toFixed(3)})`'));
});

test('section css urls are root paths', () => {
  const { out } = astro();
  const hero = readOut(out, 'src/components/Hero.astro');
  assert.ok(hero.includes('url(/assets/dot.png)'));
  assert.ok(hero.includes('<style is:global>'));
  assert.ok(readOut(out, 'src/styles/base.css').includes('url(/assets/dot.png)'));
  assert.ok(!readOut(out, 'src/styles/base.css').includes(':root'), 'tokens are in tokens.css');
  assert.ok(readOut(out, 'src/styles/tokens.css').includes('--ground:#101010'));
});

test('section scripts are inline, in source order', () => {
  const { out } = astro();
  const hero = readOut(out, 'src/components/Hero.astro');
  const json = hero.indexOf('type="application/json"'), style = hero.indexOf('<style is:global>'), script = hero.indexOf('<script is:inline>');
  assert.ok(json >= 0 && style > json && script > style, 'json block, then style, then script');
  assert.ok(hero.includes("hero.classList.add('is-live');"));
});

test('the loop loads first', () => {
  const { out } = astro();
  const base = readOut(out, 'src/layouts/Base.astro');
  assert.ok(base.includes("import '../styles/tokens.css'") && base.includes("import '../styles/base.css'"));
  const loop = base.indexOf('<script is:inline src="/scripts/loop.js"></script>');
  assert.ok(loop >= 0, 'the loop script');
  assert.ok(loop < base.indexOf('</head>') && loop < base.indexOf('<slot'));
  assert.equal(base.indexOf('<script'), loop, 'no script before the loop');
  assert.ok(base.includes('<title>{site.title}</title>'));
  assert.ok(base.includes('<meta name="description" content={site.description}>'));
  assert.ok(base.includes('<html {...htmlAttrs}>') && base.includes('<body {...bodyAttrs}><slot /></body>'));
  assert.ok(base.includes('const htmlAttrs = {"lang":"en"};'));
  assert.ok(base.includes('<meta name="theme-color" content="#101010">'));
});

test('the page places the shell and the sections in order', () => {
  const { out } = astro();
  const index = readOut(out, 'src/pages/index.astro');
  assert.ok(index.includes("import Base from '../layouts/Base.astro'"));
  assert.ok(index.includes("import site from '../content/site.json'"));
  assert.ok(index.includes('<a class="skip" href="#main">{site.skip}</a>'));
  const at = ['<Nav />', '<main id="main" tabindex="-1">', '<Hero />', '<KnowHow />', '</main>', '<Footer />'].map((s) => index.indexOf(s));
  assert.ok(at.every((p, i) => p >= 0 && (i === 0 || p > at[i - 1])), `in order: ${at}`);
});

test('astro: head scripts and styles left in the page stay inline', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8')
    .replace('<meta name="theme-color" content="#101010">',
      '<script type="application/ld+json">{"@type":"Organization"}</script>\n<style media="print">a{color:#000}</style>\n<meta name="theme-color" content="#101010">'));
  const { out } = exportSite(site, 'astro');
  const base = readOut(out, 'src/layouts/Base.astro');
  assert.ok(base.includes('<script type="application/ld+json" is:inline>{"@type":"Organization"}</script>'), base);
  assert.ok(base.includes('<style media="print" is:inline>a{color:#000}</style>'), base);
  assert.ok(base.indexOf('/scripts/loop.js') < base.indexOf('ld+json'), 'the loop still loads first');
});

test('astro: site copy inside a section imports site.json', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace('data-copy="hero.title"', 'data-copy="site.tagline"'));
  const { out } = exportSite(site, 'astro');
  const hero = readOut(out, 'src/components/Hero.astro');
  assert.ok(hero.includes("import site from '../content/site.json'"));
  assert.ok(hero.includes('<h1>{site.tagline}</h1>'));
  assert.ok(!readOut(out, 'src/components/Footer.astro').includes('site.json'), 'only where it is used');
});

test('astro: a section called base or fragment gets a name that does not clash', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replaceAll('section:footer', 'section:base').replace('data-copy="footer.note"', 'data-copy="base.note"'));
  const { out } = exportSite(site, 'astro');
  assert.ok(existsSync(join(out, 'src/components/BaseSection.astro')));
  assert.ok(readOut(out, 'src/pages/index.astro').includes('<BaseSection />'));
});

// The next format.
let nextShared;
const next = () => {
  if (!nextShared) {
    const site = tempCopy();
    nextShared = { site, ...exportSite(site, 'next') };
  }
  return nextShared;
};

test('next export writes the expected files', () => {
  const { site, out, files } = next();
  assert.equal(out, join(site, 'export', 'next'));
  for (const f of ['components/KnowHow.tsx', 'components/Hero.tsx', 'components/Nav.tsx', 'components/Footer.tsx',
    'components/PageBody.tsx', 'app/layout.tsx', 'app/page.tsx', 'public/sections/hero.js', 'public/scripts/loop.js',
    'public/assets/dot.png', 'content/hero.json', 'content/site.json', 'styles/tokens.css', 'styles/base.css',
    'styles/sections/hero.css', 'styles/sections/know-how.css', 'next.config.mjs', 'tsconfig.json', 'package.json', 'README.md']) {
    assert.ok(files.includes(f), `files include ${f}`);
    assert.ok(existsSync(join(out, f)), `${f} is written`);
  }
  assert.deepEqual([...files].sort(), listAll(out).sort(), 'files lists what is under out');
  assert.ok(!listAll(out).some((f) => f.endsWith('facts.json')), 'no facts.json');
  assert.ok(!files.includes('public/sections/nav.js'), 'a section with no script has no file');
  assert.equal(readOut(out, 'public/scripts/loop.js'), readOut(exported().out, 'scripts/loop.js'));
  assert.ok(readOut(out, 'public/sections/hero.js').includes("hero.classList.add('is-live');"));
  assert.match(readOut(out, 'next.config.mjs'), /\{ output: 'export', images: \{ unoptimized: true \} \}/);
  const ts = JSON.parse(readOut(out, 'tsconfig.json'));
  assert.equal(ts.compilerOptions.resolveJsonModule, true);
  assert.deepEqual(ts.compilerOptions.paths, { '@/*': ['./*'] });
});

test('next: the same site exports byte for byte the same', () => {
  const { out, files } = next();
  const second = exportSite(tempCopy(), 'next');
  assert.deepEqual(second.files, files);
  for (const f of files) assert.ok(readFileSync(join(out, f)).equals(readFileSync(join(second.out, f))), `${f} is the same`);
});

test('next: components hold no copy', () => {
  const { out } = next();
  const hero = readOut(out, 'components/Hero.tsx');
  assert.ok(hero.includes("import copy from '@/content/hero.json';"));
  assert.ok(hero.includes('export default function Hero()'));
  assert.ok(!hero.includes("'use client'"), 'a server component');
  assert.ok(hero.includes('<h1>{copy.title}</h1>'));
  assert.ok(hero.includes('<p dangerouslySetInnerHTML={{__html: copy.lede}} />'));
  assert.ok(hero.includes('alt={copy.photo.alt}'));
  assert.ok(hero.includes('<a className="buy" href={copy.buy_url}>{copy.buy}</a>'));
  assert.ok(hero.includes(`<script type="application/json" data-copy-json="hero.words" dangerouslySetInnerHTML={{__html: JSON.stringify(copy.words).replace(/</g,'\\\\u003c')}} />`), hero);
  assert.ok(hero.includes('<section className="hero" data-section="hero" data-signature="">'));
  assert.ok(!hero.includes('<style') && !hero.includes('is-live'), 'styles and scripts moved out');
  assert.ok(readOut(out, 'components/KnowHow.tsx').includes('<li>{copy.quote["1"]}</li>'));
  const all = ['Hero', 'KnowHow', 'Nav', 'Footer', 'PageBody'].map((n) => readOut(out, `components/${n}.tsx`)).join('\n')
    + readOut(out, 'app/page.tsx') + readOut(out, 'app/layout.tsx');
  for (const c of ['Quiet Room: calm tools, made by hand', 'A dark cloth with a fine weave', 'you@example.com', 'Calm tools, made by hand',
    'small, quiet things', 'Start with the slow part', 'Write to us', 'Skip to the content', 'See how we work', 'Your email', '"calm"',
    'A small studio']) {
    assert.ok(!all.includes(c), `no copy: ${c}`);
  }
  assert.ok(!/data-copy(?!-json)/.test(all), 'no data-copy labels but data-copy-json');
});

test('next: each section runs its own script as the page loads, not after hydration', () => {
  const { out } = next();
  const hero = readOut(out, 'components/Hero.tsx');
  assert.ok(hero.trimEnd().endsWith('<script src="/sections/hero.js" /></>\n  );\n}'), hero);
  assert.ok(!existsSync(join(out, 'components/SectionScripts.tsx')), 'no loader');
  const page = readOut(out, 'app/page.tsx');
  const order = ['<a className="skip" href="#main">{site.skip}</a>', '<Nav />', '<main id="main" tabIndex={-1}>', '<Hero />', '<KnowHow />', '</main>', '<Footer />']
    .map((s) => page.indexOf(s));
  assert.ok(order.every((p, i) => p >= 0 && (i === 0 || p > order[i - 1])), `page in order: ${order}`);
  assert.ok(page.includes("import site from '@/content/site.json';"));
});

test('next: React keeps the body as served, so it never undoes what the scripts change', () => {
  const { out } = next();
  const body = readOut(out, 'components/PageBody.tsx');
  assert.ok(body.startsWith("'use client';"));
  assert.ok(body.includes("typeof window === 'undefined'"), 'the server writes the page');
  assert.ok(body.includes("suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }}"), 'the browser leaves it alone');
});

test('next: a module script and a src script keep their kind', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace(/(<!-- section:hero[^>]*-->)/, '$1\n<script src="assets/a.js"></script>\n<script type="module">window.m = 1;</script>'));
  writeFileSync(join(site, 'assets', 'a.js'), 'window.a = 1;\n');
  const hero = readOut(exportSite(site, 'next').out, 'components/Hero.tsx');
  assert.ok(hero.includes('<script src="/assets/a.js" /><script type="module" src="/sections/hero.module.js" /><script src="/sections/hero.js" />'), hero);
});

test('layout imports css in page order', () => {
  const { out } = next();
  const layout = readOut(out, 'app/layout.tsx');
  const at = ["import '@/styles/tokens.css';", "import '@/styles/base.css';", "import '@/styles/sections/hero.css';", "import '@/styles/sections/know-how.css';"]
    .map((s) => layout.indexOf(s));
  assert.ok(at.every((p, i) => p >= 0 && (i === 0 || p > at[i - 1])), `in order: ${at}`);
  assert.ok(layout.includes('export const metadata: Metadata = { title: site.title, description: site.description };'));
  assert.ok(layout.includes('<html lang="en" suppressHydrationWarning>'));
  assert.ok(layout.includes('<script src="/scripts/loop.js" />'));
  assert.ok(layout.includes('<meta name="theme-color" content="#101010" />'));
  assert.ok(!/charSet|viewport|<title/.test(layout), 'Next adds charset, viewport and title');
  assert.ok(!layout.includes('export const viewport'), 'the usual viewport needs no export');
  assert.ok(layout.includes('<PageBody>{children}</PageBody>'));
  assert.ok(readOut(out, 'styles/base.css').includes('url(/assets/dot.png)'));
  assert.ok(readOut(out, 'styles/sections/hero.css').includes('url(/assets/dot.png)'));
  assert.ok(!readOut(out, 'styles/base.css').includes(':root'), 'tokens are in tokens.css');
});

test('versions are exact', () => {
  const { out } = next();
  const pkg = JSON.parse(readOut(out, 'package.json'));
  const all = { ...pkg.dependencies, ...pkg.devDependencies };
  assert.deepEqual(Object.keys(all).sort(), ['@types/node', '@types/react', 'next', 'react', 'react-dom', 'typescript']);
  const readme = readOut(out, 'README.md');
  for (const [name, v] of Object.entries(all)) {
    assert.match(v, /^\d+\.\d+\.\d+$/, `${name} is exact`);
    assert.ok(readme.includes(`${name} ${v}`), `the README names ${name} ${v}`);
  }
  assert.deepEqual(pkg.scripts, { dev: 'next dev', build: 'next build' });
});

test('next: an inline handler stops the export and names it', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace('<footer id="contact"', '<footer onclick="x()" id="contact"'));
  assert.throws(() => exportSite(site, 'next'), (e) => e instanceof ExportError && e.items.some((i) => /footer onclick/.test(i)));
});

test('next: a viewport other than the usual one becomes an export', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replace('initial-scale=1"', 'initial-scale=1, viewport-fit=cover"'));
  const layout = readOut(exportSite(site, 'next').out, 'app/layout.tsx');
  assert.ok(layout.includes("export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };"), layout);
});

test('next: head scripts and site copy in a section', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8')
    .replace('<meta name="theme-color" content="#101010">',
      '<script type="application/ld+json">{"@type":"Organization"}</script>\n<meta property="og:title" content="Quiet Room" data-copy-content="site.og_title">\n<meta name="theme-color" content="#101010">')
    .replace('data-copy="hero.title"', 'data-copy="site.tagline"'));
  const { out } = exportSite(site, 'next');
  const layout = readOut(out, 'app/layout.tsx');
  assert.ok(layout.includes('<script type="application/ld+json" dangerouslySetInnerHTML={{__html: "{\\"@type\\":\\"Organization\\"}"}} />'), layout);
  assert.ok(layout.includes('<meta property="og:title" content={site.og_title} />'), layout);
  const hero = readOut(out, 'components/Hero.tsx');
  assert.ok(hero.includes("import site from '@/content/site.json';"));
  assert.ok(hero.includes('<h1>{site.tagline}</h1>'));
  assert.ok(!readOut(out, 'components/Footer.tsx').includes('site.json'), 'only where it is used');
});

test('next: section names that clash get Section added', () => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  writeFileSync(page, readFileSync(page, 'utf8').replaceAll('section:footer', 'section:script').replace('data-copy="footer.note"', 'data-copy="script.note"'));
  const { out } = exportSite(site, 'next');
  assert.ok(existsSync(join(out, 'components/ScriptSection.tsx')));
  assert.ok(readOut(out, 'app/page.tsx').includes('<ScriptSection />'));
});

// A favicon: `<link rel="icon" href="assets/favicon.svg">` in the head and the file in assets/ must both come through.
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#101010"/></svg>\n';
const withIcon = () => {
  const site = tempCopy();
  writeFileSync(join(site, 'assets', 'favicon.svg'), ICON);
  const page = readFileSync(join(site, 'index.html'), 'utf8');
  writeFileSync(join(site, 'index.html'), page.replace('<meta name="theme-color"', '<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">\n<meta name="theme-color"'));
  return site;
};
const iconTag = (html) => html.match(/<link[^>]*rel="icon"[^>]*>/)?.[0];

test('favicon: the html export keeps the link in the head and the file in assets/', () => {
  const site = withIcon();
  const { out, files } = exportSite(site, 'html');
  assert.ok(files.includes('assets/favicon.svg'), 'the file is in assets/');
  assert.equal(readFileSync(join(out, 'assets/favicon.svg'), 'utf8'), ICON);
  assert.match(iconTag(readFileSync(join(out, 'layout.html'), 'utf8')) ?? '', /href="assets\/favicon\.svg"/);
});

test('favicon: the astro export links /assets/favicon.svg and writes public/assets/favicon.svg', () => {
  const { out, files } = exportSite(withIcon(), 'astro');
  assert.ok(files.includes('public/assets/favicon.svg'));
  assert.equal(readFileSync(join(out, 'public/assets/favicon.svg'), 'utf8'), ICON);
  const base = readFileSync(join(out, 'src/layouts/Base.astro'), 'utf8');
  assert.match(iconTag(base) ?? '', /href="\/assets\/favicon\.svg"/);
});

test('favicon: the next export links /assets/favicon.svg and writes public/assets/favicon.svg', () => {
  const { out, files } = exportSite(withIcon(), 'next');
  assert.ok(files.includes('public/assets/favicon.svg'));
  assert.equal(readFileSync(join(out, 'public/assets/favicon.svg'), 'utf8'), ICON);
  const layout = readFileSync(join(out, 'app/layout.tsx'), 'utf8');
  assert.match(layout, /rel="icon"[^>]*href="\/assets\/favicon\.svg"|href="\/assets\/favicon\.svg"[^>]*rel="icon"/);
});

// A form with no back end: every format notes it, names it and says which file to wire its submit in.
const EMAIL_INPUT = '<input type="email" name="email" placeholder="you@example.com"';
const withForm = (open) => {
  const site = tempCopy();
  const page = join(site, 'index.html');
  const src = readFileSync(page, 'utf8');
  assert.ok(src.includes(EMAIL_INPUT), 'fixture has the email input');
  writeFileSync(page, src.replace(EMAIL_INPUT, `${open}<textarea name="message"></textarea></form>\n  ${EMAIL_INPUT}`));
  return site;
};
for (const [format, file] of [['html', 'sections/know-how.html'], ['astro', 'src/components/KnowHow.astro'], ['next', 'components/KnowHow.tsx']]) {
  test(`${format}: a form with no action, action="#" or a mailto: action gets a note naming it and its file`, () => {
    for (const open of ['<form id="enquiry">', '<form id="enquiry" action="#">', '<form id="enquiry" action="mailto:a@b.example">']) {
      const { out, notes } = exportSite(withForm(open), format);
      const note = notes.find((n) => /form "enquiry"/.test(n));
      assert.ok(note, `${open}: ${notes.join('\n')}`);
      assert.ok(note.includes(file), note);
      assert.ok(existsSync(join(out, file)), `${file} is written`);
      assert.ok(readFileSync(join(out, 'README.md'), 'utf8').includes('form "enquiry"'), 'the README lists the note');
    }
  });
  test(`${format}: a form that posts somewhere real, and the fixture without a form, get no form note`, () => {
    assert.ok(!exportSite(withForm('<form id="enquiry" action="https://forms.example/f/1" method="post">'), format).notes.some((n) => /form "enquiry"/.test(n)));
    assert.ok(!exportSite(tempCopy(), format).notes.some((n) => /\bform\b/.test(n)));
  });
}
