// Slop tells: the marks of a page made from defaults.
// The lists live only in playbook/SCORECARD.md ("Slop list"); this file reads them and applies them.
//
//   visualTells(html, css)  warnings for the visual tells; css is all of the page's CSS
//   copyTells(text)         warnings for the copy tells, on the visible text
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SCORECARD = fileURLToPath(new URL('../../../playbook/SCORECARD.md', import.meta.url));
const NAMED = { purple: '#800080', violet: '#ee82ee', blueviolet: '#8a2be2', mediumpurple: '#9370db', rebeccapurple: '#663399',
  indigo: '#4b0082', slateblue: '#6a5acd', blue: '#0000ff', royalblue: '#4169e1', dodgerblue: '#1e90ff', cornflowerblue: '#6495ed',
  deepskyblue: '#00bfff', magenta: '#ff00ff', fuchsia: '#ff00ff', orchid: '#da70d6', navy: '#000080' };

let cached;
// The two blocks of the slop list: [{name, where, min, pattern}], read once per process.
export function slopList(path = SCORECARD) {
  if (cached && path === SCORECARD) return cached;
  const md = readFileSync(path, 'utf8');
  const section = md.split(/^## Slop list$/m)[1]?.split(/^## /m)[0];
  if (!section) throw new Error(`no "## Slop list" section in ${path}`);
  const block = head => {
    const part = section.split(new RegExp(`^### ${head}$`, 'm'))[1]?.split(/^### /m)[0] ?? '';
    const fence = part.match(/^```tells\n([\s\S]*?)^```/m);
    if (!fence) throw new Error(`no tells block under "### ${head}" in ${path}`);
    return fence[1].split('\n').filter(l => l.trim()).map(line => {
      const [name, where, min, ...rest] = line.split(' | ');
      return { name: name.trim(), where: where.trim(), min: Number(min), pattern: rest.join(' | ').trim() };
    });
  };
  const lists = { visual: block('Visual tells'), copy: block('Copy tells') };
  if (path === SCORECARD) cached = lists;
  return lists;
}

const regex = (src, flags = 'gimu') => new RegExp(src, flags);
const list = pattern => pattern.split(/,\s+/).filter(Boolean);     // ', ' separates; {1,30} stays whole
const short = s => { s = s.replace(/\s+/g, ' ').trim(); return s.length > 80 ? s.slice(0, 79) + '…' : s; };
const uniq = xs => [...new Set(xs)].sort();

// Markup without scripts, styles and comments; inline style attributes as CSS.
const markup = html => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const inlineStyles = html => [...markup(html).matchAll(/\sstyle\s*=\s*("([^"]*)"|'([^']*)')/gi)].map(m => m[2] ?? m[3]);

// Colours to hue and saturation (HSL), for the gradient tell.
function hsl(colour) {
  let c = colour.trim().toLowerCase(), r, g, b;
  if (NAMED[c]) c = NAMED[c];
  let m;
  if ((m = c.match(/^#([0-9a-f]{3,8})$/))) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map(x => x + x).join('');
    [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  } else if ((m = c.match(/^rgba?\(\s*([\d.]+)%?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?/))) {
    [r, g, b] = m.slice(1, 4).map(v => Math.min(255, Number(v)) / 255);
  } else if ((m = c.match(/^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/))) {
    return { h: Number(m[1]) % 360, s: Number(m[2]) / 100, l: Number(m[3]) / 100 };
  } else return null;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  return { h, s, l };
}

// Every gradient in the CSS, with var(--x) replaced by the custom property's value.
function gradients(css) {
  const props = {};
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)) props[m[1]] ??= m[2].trim();
  const resolve = s => {
    for (let i = 0; i < 5 && /var\(/.test(s); i++)
      s = s.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*))?\)/g, (_, n, fb) => props[n] ?? fb ?? '');
    return s;
  };
  const found = [];
  for (const m of css.matchAll(/(?:repeating-)?(?:linear|radial|conic)-gradient\(/gi)) {
    let depth = 1, i = m.index + m[0].length;
    for (; i < css.length && depth; i++) depth += css[i] === '(' ? 1 : css[i] === ')' ? -1 : 0;
    found.push(resolve(css.slice(m.index, i)));
  }
  return found;
}
const colours = s => s.match(/#[0-9a-f]{3,8}\b|(?:rgb|hsl)a?\([^)]*\)|\b[a-z]+\b/gi) || [];

function gradientTell(css, pattern) {
  const [a, b] = list(pattern).map(r => r.split('-').map(Number));
  const inRange = (h, [lo, hi]) => h >= lo && h <= hi;
  return gradients(css).filter(g => {
    const hues = colours(g).map(hsl).filter(c => c && c.s > 0.25 && c.l > 0.15 && c.l < 0.9).map(c => c.h);
    return hues.some(h => inRange(h, a)) && hues.some(h => inRange(h, b));
  });
}

// Elements a CSS rule reaches, roughly: the last compound of each selector, matched on class, id or tag.
function elementsReached(html, css, re) {
  const tags = [...markup(html).matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)].map(m => ({
    tag: m[1].toLowerCase(),
    classes: (m[2].match(/\sclass\s*=\s*["']([^"']*)["']/i)?.[1] || '').split(/\s+/).filter(Boolean),
    id: m[2].match(/\sid\s*=\s*["']([^"']*)["']/i)?.[1] }));
  let n = inlineStyles(html).filter(s => regex(re.source, 'imu').test(s)).length;
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!regex(re.source, 'imu').test(body)) continue;
    for (const sel of selectors.split(',')) {
      const last = sel.trim().split(/[\s>+~]+/).pop().replace(/::?[\w-]+(\([^)]*\))?/g, '');
      const cls = last.match(/\.([\w-]+)/)?.[1], id = last.match(/#([\w-]+)/)?.[1], tag = last.match(/^[a-z][\w-]*/i)?.[0];
      n += tags.filter(t => cls ? t.classes.includes(cls) : id ? t.id === id : tag ? t.tag === tag.toLowerCase() : false).length;
    }
  }
  return n;
}

export function visualTells(html, css, tells = slopList().visual) {
  const allCss = [css, ...inlineStyles(html)].join('\n');
  const out = [];
  for (const t of tells) {
    let count = 0, detail = '';
    if (t.where === 'gradient') {
      const hits = gradientTell(allCss, t.pattern);
      count = hits.length; detail = hits.map(short)[0];
    } else if (t.where === 'elements') {
      count = elementsReached(html, css, regex(t.pattern));
      detail = `${count} elements`;
    } else if (t.where === 'css' || t.where === 'html') {
      const hits = [...(t.where === 'css' ? allCss : markup(html)).matchAll(regex(t.pattern))].map(m => short(m[0]));
      count = hits.length; detail = uniq(hits).slice(0, 3).join('; ');
    } else throw new Error(`slop list: unknown place "${t.where}" for "${t.name}"`);
    if (count >= t.min) out.push(`slop: ${t.name} (SCORECARD.md slop list): ${detail}`);
  }
  return out;
}

export function copyTells(text, tells = slopList().copy) {
  const out = [];
  for (const t of tells) {
    let re, lower = false;
    if (t.where === 'words') { re = regex(`\\b(?:${list(t.pattern).join('|')})\\b`); lower = true; }
    else if (t.where === 'phrases') re = regex(`(?:${list(t.pattern).join('|')})`);
    else if (t.where === 'text') re = regex(t.pattern);
    else throw new Error(`slop list: unknown place "${t.where}" for "${t.name}"`);
    const hits = [...text.matchAll(re)].map(m => (lower ? m[0].toLowerCase() : m[0]).trim());
    if (hits.length >= t.min) out.push(`copy: ${t.name} (COPY.md §2): ${uniq(hits).join(t.where === 'words' ? ', ' : '; ')}`);
  }
  return out;
}

// Sentences that appear more than once. Case, spacing, source line breaks and quote marks are ignored; sentences are
// split on . ! ? and ones under minWords words are left out (so "Email me." never counts). Returns { text, count } in
// first-seen order, text being the first-seen sentence as written (spacing collapsed).
export function repeatedSentences(sentences, { minWords = 6 } = {}) {
  const seen = new Map();
  for (const chunk of sentences) {
    for (const part of String(chunk).replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/)) {
      const shown = part.trim();
      const key = shown.replace(/[\u2018\u2019\u201C\u201D"'`]/g, '').replace(/[.!?]+$/, '').toLowerCase();
      if (!key || key.split(' ').length < minWords) continue;
      const e = seen.get(key);
      if (e) e.count++; else seen.set(key, { text: shown, count: 1 });
    }
  }
  return [...seen.values()].filter(e => e.count > 1);
}
