import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extractBrand, brand } from '../tools/brand.mjs';

const dir = new URL('./fixtures/brand/', import.meta.url);
const html = readFileSync(new URL('page.html', dir), 'utf8');
const css = readFileSync(new URL('site.css', dir), 'utf8');

test('finds the theme colour', () => {
  assert.equal(extractBrand(html, [css]).themeColor, '#2e5e3a');
});

test('finds both font families, from the font link and from font-family', () => {
  const { fonts } = extractBrand(html, [css]);
  assert.ok(fonts.includes('Fraunces'), fonts);
  assert.ok(fonts.includes('Work Sans'), fonts);
});

test('ranks colours by count, with where they were seen', () => {
  const { colours } = extractBrand(html, [css]);
  assert.equal(colours[0].hex, '#2e5e3a');
  for (let i = 1; i < colours.length; i++) assert.ok(colours[i - 1].count >= colours[i].count);
  const leaf = colours[0];
  assert.ok(leaf.where.includes('theme-color'));
  assert.ok(leaf.where.includes('svg'));
  assert.ok(leaf.where.includes('--leaf'));
});

test('finds the logo SVG fill and stroke', () => {
  const { colours, logo } = extractBrand(html, [css]);
  assert.deepEqual(logo, ['#2e5e3a', '#e0a526']);
  assert.ok(colours.find(c => c.hex === '#e0a526').where.includes('svg'));
});

test('colours from linked CSS count, and case does not split a colour', () => {
  const soil = extractBrand(html, [css]).colours.find(c => c.hex === '#6b4a2b');
  assert.equal(soil.count, 2);
});

test('brand(url) fetches the page and follows its CSS links', async () => {
  const server = createServer((req, res) => {
    if (req.url === '/') { res.setHeader('content-type', 'text/html'); res.end(html); }
    else if (req.url === '/site.css') { res.setHeader('content-type', 'text/css'); res.end(css); }
    else { res.statusCode = 404; res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  try {
    const r = await brand(`http://127.0.0.1:${server.address().port}/`, { maxSheets: 1 });
    assert.equal(r.themeColor, '#2e5e3a');
    assert.equal(r.colours.find(c => c.hex === '#6b4a2b').count, 2);
    assert.deepEqual(r.sheets.map(s => s.ok), [true]);
  } finally { server.close(); }
});
