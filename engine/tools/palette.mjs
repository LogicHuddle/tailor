#!/usr/bin/env node
// Check a palette before you build with it.
//
//   node engine/tools/palette.mjs ground=#F4F5F1 ink=#151A3A accent=#2D3FE0 ...
//   node engine/tools/palette.mjs --pairs ink/ground,accent/ground ground=#.. ink=#.. accent=#..
//
// For each colour it prints OKLCH (lightness, chroma, hue), the space to design in.
// For each pair it prints the WCAG 2 contrast ratio and what it is good for:
//   >= 7.0  AAA body text      >= 4.5  AA body text
//   >= 3.0  large text / UI parts / focus rings   < 3.0  decoration only
// Without --pairs it checks every text or UI role (ink*, text*, accent*, ui*, on-*, mark*, done*)
// against every ground role (ground*, surface*, bg*), except that on-X is checked on role X
// when X is given (on-accent on accent); with no role X it falls back to the grounds.
// Exit code: 0 when every pair reaches its target, 1 when any pair fails.
// Targets: ink*, text*, pencil*, on-* and *-text roles need 4.5 (body text); rule*, border* and mark* (decoration,
// COLOR.md step 6) have none; others need 3. So mark-text needs 4.5 and a plain mark has none.
import { isMain } from './lib/cli.mjs';

const HEX = /^#[0-9a-fA-F]{6}$/;

function rgb(hex) {
  if (!HEX.test(hex)) throw new Error(`not a #rrggbb colour: ${hex}`);
  return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
}
const lin = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

export function luminance(hex) {
  const [r, g, b] = rgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function oklch(hex) {
  const [r, g, b] = rgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const h = (Math.atan2(B, A) * 180) / Math.PI;
  return { l: L, c: Math.hypot(A, B), h: (h + 360) % 360 };
}

export function grade(ratio) {
  return ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'large/UI' : 'decoration';
}

const GROUNDS = ['ground', 'surface', 'bg'];
// Body text roles need 4.5. Rules, borders and marks are decoration and have no target.
const BODY = ['ink', 'text', 'on-', 'pencil'];
export const target = role =>
  BODY.some(p => role.startsWith(p)) || role.endsWith('-text') ? 4.5 : /^(rule|border|mark)/.test(role) ? 0 : 3;
const FORES = ['ink', 'text', 'pencil', 'accent', 'ui', 'on-', 'mark', 'done'];

export function checkPalette(roles, pairs) {
  for (const [k, v] of Object.entries(roles)) if (!HEX.test(v)) throw new Error(`${k}: not a #rrggbb colour: ${v}`);
  const names = Object.keys(roles);
  if (!pairs) {
    const grounds = names.filter(k => GROUNDS.some(p => k.startsWith(p)));
    const fores = names.filter(k => FORES.some(p => k.startsWith(p)));
    // on-X is text on the colour X (on-accent sits on accent), so it is checked there, not on the grounds.
    pairs = fores.flatMap(f => {
      const surface = f.startsWith('on-') && f.slice(3);
      return surface && surface in roles ? [[f, surface]] : grounds.map(g => [f, g]);
    });
  }
  const colours = names.map(k => ({ role: k, hex: roles[k], ...oklch(roles[k]) }));
  const out = pairs.map(([fg, bg]) => {
    for (const r of [fg, bg]) if (!(r in roles)) throw new Error(`pair names an unknown role: ${r}`);
    const ratio = contrast(roles[fg], roles[bg]);
    return { fg, bg, ratio, grade: grade(ratio), ok: ratio >= target(fg) };
  });
  return { colours, pairs: out };
}

function cli(argv) {
  let pairs;
  const usage = 'usage: node engine/tools/palette.mjs [--pairs fg/bg,…] role=#rrggbb …\n'
    + 'Exit 0 when every pair reaches its target (4.5 for ink, text, pencil, on-, *-text; none for rule, border, mark; 3 for other roles), 1 otherwise.';
  if (argv.includes('--help') || argv.includes('-h')) { console.log(usage); process.exit(0); }
  if (argv[0] === '--pairs') {
    if (!argv[1] || argv[1].startsWith('--')) { console.error('--pairs needs fg/bg,fg/bg …'); process.exit(2); }
    pairs = argv[1].split(',').map(p => p.split('/'));
    argv = argv.slice(2);
  }
  if (!argv.length) { console.log(usage); process.exit(2); }
  const roles = Object.fromEntries(argv.map(a => { const i = a.indexOf('='); return [a.slice(0, i), a.slice(i + 1)]; }));
  const r = checkPalette(roles, pairs);
  console.log(`${'role'.padEnd(14)} ${'hex'.padEnd(8)}  ${'L'.padStart(5)} ${'C'.padStart(6)} ${'H'.padStart(6)}`);
  for (const c of r.colours)
    console.log(`${c.role.padEnd(14)} ${c.hex.padEnd(8)}  ${c.l.toFixed(3).padStart(5)} ${c.c.toFixed(3).padStart(6)} ${c.h.toFixed(1).padStart(6)}`);
  console.log('\ncontrast');
  for (const p of r.pairs)
    console.log(`  ${p.fg.padStart(14)} on ${p.bg.padEnd(14)} ${p.ratio.toFixed(2).padStart(5)}  ${p.grade}${p.ok ? '' : '  FAIL'}`);
  if (r.pairs.some(p => !p.ok)) process.exitCode = 1;
}

if (isMain(import.meta.url, process.argv[1])) {
  try { cli(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); }
}
