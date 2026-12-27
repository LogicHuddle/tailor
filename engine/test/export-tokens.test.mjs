import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, cpSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { exportSite } from '../tools/export.mjs';

const fixtureDir = fileURLToPath(new URL('./fixtures/export/labelled/', import.meta.url));

const temps = [];
process.on('exit', () => { for (const t of temps) rmSync(t, { recursive: true, force: true }); });

// A temp copy of the fixture with one exact piece of its page replaced.
const siteWith = (from, to) => {
  const dir = mkdtempSync(join(tmpdir(), 'tailor-export-'));
  temps.push(dir);
  cpSync(fixtureDir, dir, { recursive: true });
  const page = join(dir, 'index.html');
  const src = readFileSync(page, 'utf8');
  assert.ok(src.includes(from), `fixture has ${from}`);
  writeFileSync(page, src.replace(from, to));
  return dir;
};

const ROOT = ':root{--ground:#101010;';
const GRAIN = ':root{--grain:url(assets/dot.png);--ground:#101010;';

for (const [format, file, url] of [
  ['html', 'styles/tokens.css', 'url(../assets/dot.png)'],
  ['astro', 'src/styles/tokens.css', 'url(/assets/dot.png)'],
  ['next', 'styles/tokens.css', 'url(/assets/dot.png)'],
]) {
  test(`${format}: an asset url in the tokens is rewritten like base.css`, () => {
    const { out } = exportSite(siteWith(ROOT, GRAIN), format);
    const tokens = readFileSync(join(out, file), 'utf8');
    assert.ok(tokens.includes(`--grain:${url}`), tokens);
    assert.ok(!tokens.includes('url(assets/'), tokens);
  });
}

const LIVE = "hero.classList.add('is-live');";

test('next: a script may wait for load, because section scripts run while the page loads', () => {
  const { out, notes } = exportSite(siteWith(LIVE, `addEventListener('load', () => hero.classList.add('is-live'));`), 'next');
  assert.ok(!notes.some((n) => /DOMContentLoaded or load/.test(n)), notes.join('\n'));
  assert.match(readFileSync(join(out, 'components/Hero.tsx'), 'utf8'), /<script src="\/sections\/hero\.js" \/>/);
});
