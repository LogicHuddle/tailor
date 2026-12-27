import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { splitPage, ExportError, rewriteCssUrls, access, OLD_SITE } from '../tools/lib/export/split.mjs';
import { escapeText, escapeAttr, parseHtml } from '../tools/lib/html.mjs';

const dir = fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url));
const fixture = readFileSync(join(dir, 'index.html'), 'utf8');
const good = readFileSync(new URL('./fixtures/check/good/index.html', import.meta.url), 'utf8');
const OLD = 'this site has no copy labels: rebuild it with a format, or label it first';

const swap = (from, to, src = fixture) => {
  assert.ok(src.includes(from), `fixture has ${from}`);
  return src.replace(from, to);
};

// Runs fn and returns the ExportError it throws.
const refused = (fn) => {
  try { fn(); } catch (e) { assert.ok(e instanceof ExportError, `want ExportError, got ${e}`); return e; }
  assert.fail('expected an ExportError');
};

const sectionsOf = (page) => page.body.filter((b) => b.kind === 'section');
const get = (obj, key) => key.split('.').reduce((o, k) => o[k], obj);

test('splits the fixture', () => {
  const page = splitPage(fixture, dir);
  const secs = sectionsOf(page);
  assert.deepEqual(secs.map((s) => s.id), ['nav', 'hero', 'know-how', 'footer']);
  assert.deepEqual(secs.map((s) => s.name), ['Nav', 'Hero', 'KnowHow', 'Footer']);
  assert.ok(page.head.tokensCss.includes('--ground'));
  assert.ok(!page.head.tokensCss.includes(':focus-visible'));
  assert.ok(page.head.baseCss.includes(':focus-visible'));
  assert.ok(!page.head.baseCss.includes('--ground:'));
  assert.ok(page.head.loopJs.includes('Tailor'));
  const shell = page.body.filter((b) => b.kind === 'shell').flatMap((b) => b.parts).filter((p) => typeof p === 'string').join('');
  assert.ok(shell.includes('<main id="main" tabindex="-1">'));
  assert.deepEqual(page.htmlAttrs.map((a) => [a.name, a.value]), [['lang', 'en']]);
  assert.deepEqual(page.bodyAttrs, []);
  assert.deepEqual(page.head.title, [{ slot: 'text', key: 'title' }]);
  assert.equal(page.head.description, 'description');
  assert.equal(page.assetsDir, join(dir, 'assets'));
  assert.deepEqual(page.handlers, []);
});

test('the content tree, with site first and every section', () => {
  const page = splitPage(fixture, dir);
  assert.deepEqual(Object.keys(page.content), ['site', 'nav', 'hero', 'know-how', 'footer']);
  assert.equal(page.content.site.title, 'Quiet Room: calm tools, made by hand');
  assert.equal(page.content.site.skip, 'Skip to the content');
  assert.deepEqual(page.content.hero.words, ['calm', '</script>-safe']);
  assert.equal(page.content['know-how'].quote['1'], 'Start with the slow part.');
});

test('section parts, styles, scripts and nodes', () => {
  const hero = sectionsOf(splitPage(fixture, dir)).find((s) => s.id === 'hero');
  assert.equal(hero.styles.length, 1);
  assert.ok(hero.styles[0].includes('.hero-mark'));
  assert.equal(hero.scripts.length, 1);
  assert.ok(hero.scripts[0].code.includes('Tailor.add'));
  assert.equal(hero.scripts[0].src, undefined);
  const slots = hero.parts.filter((p) => typeof p !== 'string');
  assert.deepEqual(slots, [
    { slot: 'text', key: 'title' },
    { slot: 'html', key: 'lede' },
    { slot: 'attr', attr: 'alt', key: 'photo.alt' },
    { slot: 'attr', attr: 'href', key: 'buy_url' },
    { slot: 'text', key: 'buy' },
    { slot: 'json', key: 'words' },
    { slot: 'style', index: 0 },
    { slot: 'script', index: 0 },
  ]);
  // Only data-copy-json stays: it is how a script finds its JSON block.
  for (const p of hero.parts) if (typeof p === 'string') assert.ok(!p.replace(' data-copy-json="hero.words"', '').includes('data-copy'), p);
  assert.ok(hero.parts.some((p) => typeof p === 'string' && p.includes('<script type="application/json" data-copy-json="hero.words">')));
  // Adjacent strings are merged.
  hero.parts.forEach((p, i) => assert.ok(!(typeof p === 'string' && typeof hero.parts[i + 1] === 'string')));
  // nodes: the parsed markup between the markers, offsets into the source.
  const section = hero.nodes.find((n) => n.type === 'element');
  assert.equal(section.name, 'section');
  assert.equal(fixture.slice(section.start, section.start + 8), '<section');
  assert.equal(hero.styleNodes[0].name, 'style');
  assert.equal(hero.scriptNodes[0].name, 'script');
  const h1 = hero.labels.find((l) => l.key === 'hero.title');
  assert.equal(h1.node.name, 'h1');
  let inside = false;
  for (let n = h1.node; n; n = n.parent) if (n === section) inside = true;
  assert.ok(inside, 'labels point at nodes inside the section');
});

// Renders parts with the source values, the way a writer would.
function render(parts, page, sec) {
  return parts.map((p) => {
    if (typeof p === 'string') return p;
    const v = p.slot === 'text' || p.slot === 'html' || p.slot === 'json' || p.slot === 'attr'
      ? get(p.site || !sec ? page.content.site : page.content[sec.id], p.key) : null;
    switch (p.slot) {
      case 'text': return escapeText(v);
      case 'html': return v;
      case 'json': return JSON.stringify(v).replace(/<\//g, '<\\/');
      case 'attr': return `${p.attr}="${escapeAttr(v)}"`;
      case 'style': return `<style>${sec.styles[p.index]}</style>`;
      case 'script': {
        const s = sec.scripts[p.index];
        return `<script${s.type ? ` type="${s.type}"` : ''}${s.src ? ` src="${s.src}"` : ''}>${s.code ?? ''}</script>`;
      }
      case 'title': return `<title>${render(page.head.title, page, null)}</title>`;
      case 'description': return `<meta name="description" content="${escapeAttr(page.content.site[page.head.description])}">`;
      case 'css': return `<style>${page.head.tokensCss}${page.head.baseCss}</style>`;
      case 'loop': return `<script>${page.head.loopJs}</script>`;
      default: throw new Error(`unknown slot ${p.slot}`);
    }
  }).join('');
}

test('parts rejoin to the source', () => {
  const page = splitPage(fixture, dir);
  const doc = parseHtml(fixture);
  const html = doc.children.find((n) => n.name === 'html');
  const head = html.children.find((n) => n.name === 'head');
  const body = html.children.find((n) => n.name === 'body');
  const bodyOut = page.body.map((b) => (b.kind === 'shell' ? render(b.parts, page, null)
    : `<!-- section:${b.id} -->${render(b.parts, page, b)}<!-- /section:${b.id} -->`)).join('');
  const out = fixture.slice(0, head.openEnd) + render(page.head.slots, page, null)
    + fixture.slice(head.closeStart, body.openEnd) + bodyOut + fixture.slice(body.closeStart);
  // Every data-copy* attribute goes, except data-copy-json.
  const want = fixture.replace(/\s+data-copy(?:-(?!json=)[a-z-]+)?="[^"]*"/g, '');
  assert.ok(!/\sdata-copy(?:-(?!json=)[a-z-]+)?=/.test(want));
  assert.ok(want.includes('data-copy-json="hero.words"'));
  const [outHead, outBody] = out.split('</head>');
  const [wantHead, wantBody] = want.split('</head>');
  assert.equal(outBody, wantBody);
  const squash = (s) => s.replace(/>\s+/g, '>').replace(/\s+</g, '<').replace(/\s+/g, ' ');
  assert.equal(squash(outHead), squash(wantHead));
});

test('the same input gives the same page', () => {
  const a = splitPage(fixture, dir), b = splitPage(fixture, dir);
  assert.deepEqual(a.head, b.head);
  assert.deepEqual(a.content, b.content);
  assert.deepEqual(a.body.map((x) => x.parts), b.body.map((x) => x.parts));
});

test('an old site is refused', () => {
  const e = refused(() => splitPage(good, dir));
  assert.equal(e.message, OLD);
  assert.equal(OLD_SITE, OLD);
  // Markers but no labels.
  const bare = fixture.replace(/\s+data-copy(?:-[a-z-]+)?="[^"]*"/g, '');
  assert.equal(refused(() => splitPage(bare, dir)).message, OLD);
  // Labels but no markers.
  const flat = fixture.replace(/<!-- \/?section:[\w-]+ -->\n/g, '');
  assert.equal(refused(() => splitPage(flat, dir)).message, OLD);
});

test('copy problems refuse with their items', () => {
  const src = swap('<p data-copy="footer.note">', '<p>');
  const e = refused(() => splitPage(src, dir));
  assert.ok(e.items.length >= 1);
  assert.ok(e.items.some((i) => i.startsWith('copy: unlabelled text in section footer')), e.items.join('\n'));
});

test('document.currentScript in a section script is refused', () => {
  const src = swap("hero.classList.add('is-live');", "hero.classList.add('is-live'); const me = document.currentScript;");
  const e = refused(() => splitPage(src, dir));
  assert.match(e.message, /document\.currentScript/);
  assert.ok(e.items.some((i) => i.includes('hero')), e.items.join('\n'));
  const w = swap("hero.classList.add('is-live');", "document.write('');");
  refused(() => splitPage(w, dir));
});

test('a section id that appears twice is refused', () => {
  const src = swap('<!-- /section:footer -->', '<!-- /section:footer -->\n<!-- section:hero -->\n<p>1</p>\n<!-- /section:hero -->');
  const e = refused(() => splitPage(src, dir));
  assert.match(e.message, /hero/);
});

test('a section that ends inside another element is refused', () => {
  const src = swap('  </script>\n</section>\n<!-- /section:hero -->', '  </script>\n<!-- /section:hero -->\n</section>');
  const e = refused(() => splitPage(src, dir));
  assert.ok(e.items.some((i) => i.startsWith('section hero starts and ends in different elements')), e.items.join('\n'));
});

test('rewriteCssUrls', () => {
  assert.equal(rewriteCssUrls('a{background:url(assets/x.png)}', '../'), 'a{background:url(../assets/x.png)}');
  assert.equal(rewriteCssUrls('a{background:url("assets/x.png")}', '/'), 'a{background:url("/assets/x.png")}');
  assert.equal(rewriteCssUrls("a{background:url('assets/x.png')}", '../'), "a{background:url('../assets/x.png')}");
  assert.equal(rewriteCssUrls('a{background:url( assets/x.png )}', '../'), 'a{background:url( ../assets/x.png )}');
  const keep = 'a{background:url(https://x.test/assets/a.png)} b{background:url(/x)} c{background:url(myassets/a.png)}';
  assert.equal(rewriteCssUrls(keep, '../'), keep);
});

test('access', () => {
  assert.equal(access('copy', ['quote', '1']), 'copy.quote["1"]');
  assert.equal(access('copy', ['photo', 'alt']), 'copy.photo.alt');
  assert.equal(access('copy', ['buy_url']), 'copy.buy_url');
  assert.equal(access('copy', 'quote.1'), 'copy.quote["1"]');
});

test('an id starting with a digit', () => {
  const src = fixture.replaceAll('know-how', '03-proof');
  const secs = sectionsOf(splitPage(src, dir));
  assert.deepEqual(secs.map((s) => s.name), ['Nav', 'Hero', 'S03Proof', 'Footer']);
});

test('no assets folder gives a null assetsDir', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'split-'));
  try { assert.equal(splitPage(fixture, tmp).assetsDir, null); }
  finally { rmSync(tmp, { recursive: true, force: true }); }
});

test('inline handlers are listed', () => {
  const src = swap('<h2 data-copy="know-how.title">', '<h2 data-copy="know-how.title" onclick="go()">');
  assert.deepEqual(splitPage(src, dir).handlers, ['know-how: h2 onclick']);
});

test('a site key inside a section is marked as site copy', () => {
  const src = swap('<p data-copy="footer.note">', '<p data-copy="site.note">');
  const footer = sectionsOf(splitPage(src, dir)).find((s) => s.id === 'footer');
  assert.deepEqual(footer.parts.filter((p) => typeof p !== 'string'), [{ slot: 'text', key: 'note', site: true }]);
});

test('bodyNode can be walked, with each section skipped from its open marker to its close marker', () => {
  const page = splitPage(fixture, dir);
  assert.equal(page.bodyNode.type, 'element');
  assert.equal(page.bodyNode.name, 'body');
  assert.equal(fixture.slice(page.bodyNode.start, page.bodyNode.openEnd), '<body>');
  const secs = sectionsOf(page);
  const byOpen = new Map(secs.map((s) => [s.open, s]));
  const found = [];
  const shellTags = [];
  const visit = (node) => {
    const kids = node.children ?? [];
    for (let i = 0; i < kids.length; i++) {
      const s = byOpen.get(kids[i]);
      if (s) {
        found.push({ id: s.id, parent: node.name });
        const j = kids.indexOf(s.close);
        assert.ok(j > i, `close marker of ${s.id} follows its open marker`);
        assert.deepEqual(kids.slice(i + 1, j), s.nodes);
        i = j;
        continue;
      }
      if (kids[i].type === 'element') { shellTags.push(kids[i].name); visit(kids[i]); }
    }
  };
  visit(page.bodyNode);
  assert.deepEqual(found.map((f) => f.id), ['nav', 'hero', 'know-how', 'footer']);
  assert.deepEqual(found.map((f) => f.parent), ['body', 'main', 'main', 'body']);
  assert.deepEqual(shellTags, ['a', 'main']);
  for (const s of secs) {
    assert.equal(s.open.raw, `<!-- section:${s.id} -->`);
    assert.equal(s.close.raw, `<!-- /section:${s.id} -->`);
  }
});

test('a <script> outside every section is refused', () => {
  const src = swap('</main>\n', '</main>\n<script>window.x = 1;</script>\n');
  const e = refused(() => splitPage(src, dir));
  assert.ok(e.items.some((i) => /^a <script> outside every section \(line \d+\): move it into a section$/.test(i)), e.items.join('\n'));
});

test('a <style> outside every section is refused', () => {
  const src = swap('</main>\n', '</main>\n<style>p{color:red}</style>\n');
  const e = refused(() => splitPage(src, dir));
  assert.ok(e.items.some((i) => /^a <style> outside every section \(line \d+\): move it into a section$/.test(i)), e.items.join('\n'));
});

test('a site JSON block outside every section stays a json slot', () => {
  const src = swap('</main>\n', '</main>\n<script type="application/json" data-copy-json="site.words">["a"]</script>\n');
  const page = splitPage(src, dir);
  const slots = page.body.filter((b) => b.kind === 'shell').flatMap((b) => b.parts).filter((p) => typeof p !== 'string');
  assert.deepEqual(slots, [{ slot: 'text', key: 'skip' }, { slot: 'json', key: 'words' }]);
  assert.deepEqual(page.content.site.words, ['a']);
});
