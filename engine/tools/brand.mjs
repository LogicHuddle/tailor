#!/usr/bin/env node
// Pull a client's existing brand from their live site. Run it before choosing any colour or font.
//
//   node engine/tools/brand.mjs https://client.com/
//
// Prints the theme-color, the font families (font links and font-family rules), the colours ranked
// by how often they are used, where each was seen (theme-color, a custom property, the logo SVG, CSS),
// and the logo's fills. Then prove the roles you assign with palette.mjs.
import { isMain } from './lib/cli.mjs';

const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-sans-serif',
  'ui-serif', 'ui-monospace', 'inherit', 'initial', 'unset', 'emoji', 'math', '-apple-system', 'blinkmacsystemfont']);
const HEX6 = /#[0-9a-fA-F]{6}\b/g;

const styleBlocks = html => [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]);

export function extractBrand(html, css = []) {
  const allCss = [...styleBlocks(html), ...css].join('\n');
  const colours = new Map();
  const seen = (hex, where) => {
    hex = hex.toLowerCase();
    const c = colours.get(hex) || { hex, count: 0, where: [] };
    c.count++;
    if (where && !c.where.includes(where)) c.where.push(where);
    colours.set(hex, c);
  };

  // theme-color
  const tc = html.match(/<meta[^>]+name=["']theme-color["'][^>]*>/i)?.[0].match(/content=["']([^"']+)["']/i)?.[1];
  const themeColor = tc ? tc.trim().toLowerCase() : undefined;
  if (themeColor && /^#[0-9a-f]{6}$/.test(themeColor)) seen(themeColor, 'theme-color');

  // logo SVG: an <svg> whose attributes say logo or brand, or the first SVG inside <header>
  const svgs = [...html.matchAll(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/gi)];
  const logoSvg = svgs.find(m => /logo|brand/i.test(m[1])) || null;
  const logo = [];
  for (const m of svgs) {
    for (const [, v] of m[0].matchAll(/(?:fill|stroke)=["'](#[0-9a-fA-F]{6})["']/g)) {
      seen(v, 'svg');
      if (m === logoSvg && !logo.includes(v.toLowerCase())) logo.push(v.toLowerCase());
    }
  }

  // custom properties first (so the name is recorded), then every other hex in the CSS
  const rest = allCss.replace(/(--[\w-]+)\s*:\s*([^;}]+)/g, (all, name, val) => {
    for (const [h] of val.matchAll(HEX6)) seen(h, name);
    return '';
  });
  for (const [h] of rest.matchAll(HEX6)) seen(h, 'css');

  // fonts
  const fonts = [];
  const addFont = f => {
    f = f.replace(/\+/g, ' ').replace(/["']/g, '').trim();
    if (f && !GENERIC.has(f.toLowerCase()) && !f.startsWith('var(') && !fonts.includes(f)) fonts.push(f);
  };
  for (const [, href] of html.matchAll(/<link[^>]+href=["']([^"']+)["']/gi))
    for (const [, fam] of href.replace(/&amp;/g, '&').matchAll(/family=([^:&|"']+)/g)) addFont(decodeURIComponent(fam));
  for (const [, list] of allCss.matchAll(/font-family\s*:\s*([^;}]+)/gi)) addFont(list.split(',')[0]);

  return {
    colours: [...colours.values()].sort((a, b) => b.count - a.count || a.hex.localeCompare(b.hex)),
    fonts,
    themeColor,
    logo,
  };
}

async function get(url, timeoutMs) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), redirect: 'follow',
    headers: { 'user-agent': 'Mozilla/5.0 (brand-audit)' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

export async function brand(url, { timeoutMs = 20000, maxSheets = 8 } = {}) {
  const html = await get(url, timeoutMs);
  const hrefs = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => m[0])
    .filter(tag => /rel=["']?stylesheet/i.test(tag))
    .map(tag => tag.match(/href=["']([^"']+)["']/i)?.[1])
    .filter(h => h && !/fonts\.googleapis\.com/.test(h))
    .map(h => new URL(h.replace(/&amp;/g, '&'), url).href)
    .slice(0, maxSheets);
  const sheets = [];
  const css = [];
  for (const href of hrefs) {
    try { css.push(await get(href, timeoutMs)); sheets.push({ href, ok: true }); }
    catch (e) { sheets.push({ href, ok: false, error: e.message }); }
  }
  return { url, ...extractBrand(html, css), sheets };
}

async function cli(url) {
  if (!url) { console.log('usage: node engine/tools/brand.mjs <url>'); process.exit(2); }
  const r = await brand(url);
  console.log('THEME COLOR\n  ', r.themeColor || 'none');
  console.log('\nFONTS'); for (const f of r.fonts) console.log('  ', f); if (!r.fonts.length) console.log('   none');
  console.log('\nCOLOURS (most used first)');
  for (const c of r.colours.slice(0, 20)) console.log(`   ${c.hex}  x${String(c.count).padEnd(4)} ${c.where.join(', ')}`);
  console.log('\nLOGO SVG FILLS\n  ', r.logo.length ? r.logo.join('  ') : 'none found');
  for (const s of r.sheets.filter(s => !s.ok)) console.log(`  ! could not fetch ${s.href} (${s.error})`);
  console.log(`\n${r.sheets.filter(s => s.ok).length} stylesheet(s) read.`);
}

if (isMain(import.meta.url, process.argv[1])) {
  cli(process.argv[2]).catch(e => { console.error(`could not read ${process.argv[2]}: ${e.message}`); process.exit(1); });
}
