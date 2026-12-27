import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, statSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { split, join as joinBlocks, get, preview, BlocksError } from '../tools/blocks.mjs';

const TOOL = join(dirname(fileURLToPath(import.meta.url)), '..', 'tools', 'blocks.mjs');
const PAGE = '<!doctype html>\n<html><head><script>var a = "<!-- not a marker -->";</script></head>\n<body>\n' +
  '<!-- section:hero -->\n<section id="hero"><h1>Hi</h1></section>\n<!-- /section:hero -->\n' +
  '<!-- section:about_us -->\r\n<section>\r\n<p>Crlf</p>\r\n</section>\r\n<!-- /section:about_us -->\n' +
  '<!-- section:empty --><!-- /section:empty -->\n' +
  '<footer>end</footer>\n</body></html>\n';

const site = (page = PAGE) => {
  const d = mkdtempSync(join(tmpdir(), 'blocks-'));
  writeFileSync(join(d, 'index.html'), page);
  return d;
};
const bytes = (d) => readFileSync(join(d, 'index.html'));

test('split then join gives the same bytes', () => {
  const d = site();
  const before = bytes(d);
  assert.deepEqual(split(d).ids, ['hero', 'about_us', 'empty']);
  assert.match(readFileSync(join(d, 'build/blocks/about_us.html'), 'utf8'), /^\r\n<section>\r\n/);
  assert.equal(readFileSync(join(d, 'build/blocks/empty.html'), 'utf8'), '');
  assert.ok(!readFileSync(join(d, 'build/shell.html'), 'utf8').includes('<h1>'));
  assert.deepEqual(joinBlocks(d).ids, ['hero', 'about_us', 'empty']);
  assert.ok(bytes(d).equals(before));
});

const refuses = (name, damage) => test(`join refuses ${name}`, () => {
  const d = site();
  split(d);
  damage(d);
  const before = bytes(d);
  assert.throws(() => joinBlocks(d), BlocksError);
  assert.ok(bytes(d).equals(before));
});
refuses('a marker inside a block', (d) => writeFileSync(join(d, 'build/blocks/hero.html'), '<!-- section:x -->'));
refuses('a close marker inside a block', (d) => writeFileSync(join(d, 'build/blocks/hero.html'), 'a<!-- /section:hero -->'));
refuses('a doubled marker', (d) => {
  const f = join(d, 'build/shell.html');
  writeFileSync(f, readFileSync(f, 'utf8').replace('<!-- section:empty -->', '<!-- section:empty --><!-- section:empty -->'));
});
refuses('an unknown block file', (d) => writeFileSync(join(d, 'build/blocks/ghost.html'), 'x'));
refuses('a missing block file', (d) => rmSync(join(d, 'build/blocks/hero.html')));

test('split refuses a page with an unclosed or nested marker and writes nothing', () => {
  for (const page of ['<!-- section:a -->x', '<!-- section:a --><!-- section:b --><!-- /section:b --><!-- /section:a -->', '<!-- /section:a -->']) {
    const d = site(page);
    assert.throws(() => split(d), BlocksError);
    assert.ok(!existsSync(join(d, 'build')));
  }
});

test('split removes block files for ids the page no longer has; get reads one', () => {
  const d = site();
  split(d);
  writeFileSync(join(d, 'build/blocks/old.html'), 'x');
  split(d);
  assert.ok(!existsSync(join(d, 'build/blocks/old.html')));
  assert.match(get(d, 'hero'), /<h1>Hi<\/h1>/);
  assert.throws(() => get(d, 'nope'), BlocksError);
});

test('preview leaves index.html alone and fills missing blocks empty', () => {
  const d = site();
  split(d);
  rmSync(join(d, 'build/blocks/hero.html'));
  const m = statSync(join(d, 'index.html')).mtimeMs;
  const before = bytes(d);
  const file = preview(d, 'about_us');
  assert.equal(file, join(d, 'preview-about_us.html'));
  assert.ok(existsSync(file));
  const html = readFileSync(file, 'utf8');
  assert.match(html, /Crlf/);
  assert.ok(!html.includes('<h1>'));
  assert.match(html, /<!-- section:hero --><!-- \/section:hero -->/);
  assert.ok(bytes(d).equals(before));
  assert.equal(statSync(join(d, 'index.html')).mtimeMs, m);
});

test('cli prints ids and exits 1 on damage', () => {
  const d = site();
  const run = (...a) => spawnSync(process.execPath, [TOOL, ...a], { encoding: 'utf8' });
  let r = run('split', d);
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), 'hero\nabout_us\nempty');
  r = run('preview', d, 'hero');
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), join(d, 'preview-hero.html'));
  writeFileSync(join(d, 'build/blocks/hero.html'), '<!-- section:x -->');
  r = run('join', d);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /section marker/);
  assert.equal(run('bogus').status, 2);
  assert.equal(run('get', d).status, 2);
});

test('join and preview refuse content inside a block region of the shell, writing nothing', () => {
  const d = site();
  split(d);
  const f = join(d, 'build/shell.html');
  writeFileSync(f, readFileSync(f, 'utf8').replace('<!-- section:hero -->', '<!-- section:hero --> '));
  const before = bytes(d);
  assert.throws(() => joinBlocks(d), /inside section "hero"/);
  assert.ok(bytes(d).equals(before));
  assert.throws(() => preview(d, 'hero'), BlocksError);
  assert.ok(!existsSync(join(d, 'preview-hero.html')));
});

test('preview refuses an id that is not in the shell', () => {
  const d = site();
  split(d);
  assert.throws(() => preview(d, 'ghost'), /not in the shell/);
  assert.ok(!existsSync(join(d, 'preview-ghost.html')));
});

test('a preview sits beside index.html, so relative assets resolve the same', () => {
  const d = site(PAGE.replace('<h1>Hi</h1>', '<h1>Hi</h1><img src="assets/me.jpg">'));
  split(d);
  const file = preview(d, 'hero');
  assert.equal(dirname(file), dirname(join(d, 'index.html')));
  const from = (f) => new URL('assets/me.jpg', pathToFileURL(f)).href;
  assert.equal(from(file), from(join(d, 'index.html')));
  assert.ok(!readFileSync(file, 'utf8').includes('<base'));
});

test('join removes every preview after a good join, and leaves them after a refused one', () => {
  const d = site();
  split(d);
  preview(d, 'hero');
  preview(d, 'about_us');
  writeFileSync(join(d, 'build/blocks/hero.html'), '<!-- section:x -->');
  assert.throws(() => joinBlocks(d), BlocksError);
  assert.ok(existsSync(join(d, 'preview-hero.html')));
  writeFileSync(join(d, 'build/blocks/hero.html'), '\n<p>ok</p>\n');
  joinBlocks(d);
  assert.deepEqual(readdirSync(d).filter((f) => f.startsWith('preview-')), []);
  assert.match(bytes(d).toString(), /<p>ok<\/p>/);
});
