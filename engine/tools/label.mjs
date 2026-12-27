#!/usr/bin/env node
// Labels the copy on a page that has none, so export.mjs can move it to content/*.json. For fast drafts, which are
// built without labels (skills/studio/steps/09-export.md).
//
//   node engine/tools/label.mjs <site>
//
// Adds data-copy="<section>.<key>" to every element holding unlabelled copy, and data-copy-<attr> for copy in an
// attribute (lib/copy.mjs has the rules). It adds those attributes and changes nothing else; labels already there stay,
// so a second run adds none. Prints the count, then the copy problems it can't fix: words inside a script (move them to
// a data-copy-json block) and text beside block markup (wrap it in a <span>). Exit 0 with no problems left, 1 with some
// (the labels are still written), 2 for bad arguments.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { isMain } from './lib/cli.mjs';
import { parseHtml, walk } from './lib/html.mjs';
import { readCopy, INLINE_TAGS } from './lib/copy.mjs';

const SKIP = new Set(['script', 'style', 'template', 'noscript']);
const ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
const NAMES = { h1: 'title', h2: 'title', h3: 'heading', h4: 'heading', p: 'text', a: 'link', blockquote: 'quote',
  figcaption: 'caption', dt: 'term', dd: 'detail', li: 'item', text: 'drawing_label' };

const attr = (el, name) => el.attrs.find((a) => a.name === name)?.value;
const labelled = (el) => el.attrs.some((a) => a.name.startsWith('data-copy'));
const hasWord = (s) => /[\p{L}\p{N}]/u.test(s.replace(/&#?\w+;/g, ''));

// A key's name, from the element: h2 -> title, p.lead -> lede, a.btn -> button.
function nameOf(el) {
  const c = (attr(el, 'class') ?? '').split(/\s+/);
  if (el.name === 'p' && (c.includes('lead') || c.includes('lede'))) return 'lede';
  if (el.name === 'a' && (c.includes('btn') || c.includes('button'))) return 'button';
  return NAMES[el.name] ?? el.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
}

// True when everything inside el may sit in one copy value.
function inlineOnly(el) {
  let ok = true;
  for (const c of el.children) walk(c, (n) => { if (n.type === 'element' && (!INLINE_TAGS.has(n.name) || labelled(n))) ok = false; });
  return ok;
}

// labelPage(src) -> { html, added, problems }. Throws HtmlError on a page that doesn't parse.
export function labelPage(src) {
  const doc = parseHtml(src), { sections } = readCopy(src);
  const edits = [], used = new Set();
  walk(doc, (n) => { if (n.type === 'element') for (const a of n.attrs) if (a.name.startsWith('data-copy')) used.add(a.value); });

  const key = (el, name) => {
    const sec = sections.find((s) => el.start >= s.open.end && el.start < s.close.start)?.id ?? 'site';
    let k = `${sec}.${name}`;
    for (let i = 2; used.has(k); i++) k = `${sec}.${name}_${i}`;
    used.add(k);
    return k;
  };
  const put = (el, name, k) => edits.push({ at: el.start + 1 + el.name.length, text: ` ${name}="${k}"` });

  const visit = (n, inBody) => {
    if (n.type !== 'doc' && n.type !== 'element') return;
    if (n.type === 'element') {
      if (SKIP.has(n.name) || attr(n, 'data-check-skip') !== undefined || attr(n, 'data-copy') !== undefined) return;
      if (n.name === 'title' && n.parent?.name === 'head') return put(n, 'data-copy', key(n, 'title'));
      if (n.name === 'meta' && attr(n, 'name')?.toLowerCase() === 'description') {
        if (attr(n, 'data-copy-content') === undefined) put(n, 'data-copy-content', key(n, 'description'));
        return;
      }
      inBody ||= n.name === 'body';
      if (inBody) {
        const button = n.name === 'input' && ['submit', 'button'].includes(attr(n, 'type')?.toLowerCase());
        for (const a of button ? [...ATTRS, 'value'] : ATTRS) {
          if (hasWord(attr(n, a) ?? '') && attr(n, `data-copy-${a}`) === undefined) put(n, `data-copy-${a}`, key(n, `${nameOf(n)}_${a.replace('-', '_')}`));
        }
        if (n.children.some((c) => c.type === 'text' && hasWord(c.raw)) && inlineOnly(n)) return put(n, 'data-copy', key(n, nameOf(n)));
      }
    }
    for (const c of n.children) visit(c, inBody);
  };
  visit(doc, false);

  // From the end, so earlier offsets hold; two labels on one element keep their order.
  let html = src;
  for (const e of edits.map((e, i) => ({ ...e, i })).sort((a, b) => b.at - a.at || b.i - a.i)) html = html.slice(0, e.at) + e.text + html.slice(e.at);
  return { html, added: edits.length, problems: readCopy(html).problems };
}

// cli(argv) -> exit code.
export function cli(argv) {
  if (argv.length !== 1 || argv[0].startsWith('--')) { console.error('usage: node engine/tools/label.mjs <site>'); return 2; }
  const page = join(resolve(argv[0]), 'index.html');
  if (!existsSync(page)) { console.error(`no index.html in ${argv[0]}`); return 2; }
  const { html, added, problems } = labelPage(readFileSync(page, 'utf8'));
  if (added) writeFileSync(page, html);
  console.log(`${added} label${added === 1 ? '' : 's'} added`);
  for (const p of problems) console.log(`  x ${p}`);
  return problems.length ? 1 : 0;
}

if (isMain(import.meta.url, process.argv[1])) {
  try { process.exitCode = cli(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
