import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { labelPage } from '../tools/label.mjs';
import { copyProblems, readCopy } from '../tools/lib/copy.mjs';
import { exportSite } from '../tools/export.mjs';

const fixture = readFileSync(new URL('./fixtures/export/labelled/index.html', import.meta.url), 'utf8');
const tool = fileURLToPath(new URL('../tools/label.mjs', import.meta.url));
const LABEL = / data-copy(?:-(?!json)[a-z-]+)?="[^"]*"/g;     // every label but the JSON blocks', which scripts read
const temps = [];
process.on('exit', () => { for (const t of temps) rmSync(t, { recursive: true, force: true }); });
const siteWith = (html) => { const d = mkdtempSync(join(tmpdir(), 'tailor-label-')); temps.push(d); writeFileSync(join(d, 'index.html'), html); return d; };
const page = (body) => `<!DOCTYPE html>\n<html lang="en"><head><title>T &amp; Co</title><meta name="description" content="About us"></head><body>${body}</body></html>`;

test('an unlabelled page gets every label, and nothing else changes', () => {
  const bare = fixture.replace(LABEL, '');
  assert.ok(copyProblems(bare).length > 5);
  const { html, added, problems } = labelPage(bare);
  assert.deepEqual(problems, []);
  assert.ok(added > 5);
  assert.equal(html.replace(LABEL, ''), bare);
});

test('labels already there stay, and a second run adds none', () => {
  const once = labelPage(fixture);
  for (const l of readCopy(fixture).labels) assert.ok(readCopy(once.html).labels.some((x) => x.key === l.key), l.key);
  assert.deepEqual(labelPage(once.html), { html: once.html, added: 0, problems: [] });
});

test('keys: by section, numbered when repeated, site.* outside every section', () => {
  const { html } = labelPage(page('<a href="#a">Skip</a><!-- section:a --><section><h2>One</h2><p>Two <b>x</b></p><p>Three</p><img alt="Pic" title="Tip" src="x.png"></section><!-- /section:a -->'));
  const keys = readCopy(html).labels.map((l) => l.key);
  assert.deepEqual(keys, ['site.title', 'site.description', 'site.link', 'a.title', 'a.text', 'a.text_2', 'a.img_alt', 'a.img_title']);
});

test('script words and text beside blocks are reported, not touched', () => {
  const script = "<script>var m='Please add your name';</script>";
  const { html, problems } = labelPage(page(`<!-- section:a --><section><div>Loose words<p>In a block</p></div>${script}</section><!-- /section:a -->`));
  assert.ok(html.includes(script));
  assert.ok(problems.some((p) => /copy in a script in section a/.test(p)));
  assert.ok(problems.some((p) => /unlabelled text in section a: "Loose words"/.test(p)));
});

test('cli: writes the page, which then exports; exit 1 with problems left, 2 for bad arguments', () => {
  const run = (...a) => spawnSync(process.execPath, [tool, ...a], { encoding: 'utf8' });
  const ok = siteWith(fixture.replace(LABEL, ''));
  const r = run(ok);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /^\d+ labels added\n$/);
  assert.ok(exportSite(ok, 'html').files.includes('build.mjs'));
  assert.equal(run(siteWith(page("<!-- section:a --><section><script>var m='Please add your name';</script></section><!-- /section:a -->"))).status, 1);
  assert.equal(run().status, 2);
  assert.equal(run(join(ok, 'nowhere')).status, 2);
});
