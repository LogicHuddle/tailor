// Reads the copy labels a builder puts on a page, for the output-format export.
//
//   data-copy="<section>.<name>"        the element's inner HTML (inline markup only)
//   data-copy-<attr>="<section>.<name>" an attribute: alt, aria-label, title, placeholder, content, value, href, data-*
//   <script type="application/json" data-copy-json="<section>.<name>">  parsed JSON a script reads
//
// Sections come from the <!-- section:<id> --> and <!-- /section:<id> --> markers. A key's first segment is its
// section's id; copy outside every section uses site.*. readCopy() also lists the copy problems: text with no label,
// bad or duplicate keys, data-copy on a void element, block markup in a value, bad JSON and words written into a section script.
import { parseHtml, walk, decodeEntities, HtmlError, VOID } from './html.mjs';

export const INLINE_TAGS = new Set(['strong', 'em', 'b', 'i', 'a', 'br', 'span', 'small', 'sup', 'sub', 'abbr', 's', 'q', 'cite', 'time', 'code']);
export const COPY_ATTRS = new Set(['alt', 'aria-label', 'title', 'placeholder', 'content', 'value', 'href']);

// Elements whose text is never visible copy.
const NOT_COPY = new Set(['script', 'style', 'template', 'noscript']);
// Attributes that are copy on any element. content and value only on the elements copyAttrs() names.
const TEXT_ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
// <section>.<name>: the section id, then one or more segments of a-z 0-9 _.
const KEY = /^[a-z0-9_-]+(?:\.[a-z0-9_]+)+$/;
const MARKER = /^(\/?)section:([\w-]+)$/;
const ONLY_NUMBERS = /^[\d\s\p{P}\p{S}]*$/u;
const CLASSIC = new Set(['', 'text/javascript', 'module']);
const BAD_KEY = (key) => `copy: bad key ${key} (want <section>.<name>, lower case a-z 0-9 _)`;

const attrOf = (el, name) => el.attrs.find((a) => a.name === name);
const cut = (s) => (s.length > 40 ? s.slice(0, 40).trimEnd() + '…' : s);
const tidy = (s) => s.replace(/\s+/g, ' ').trim();

// readCopy(src) -> { doc, sections, labels, problems }. Never throws on bad HTML: the parser's error becomes a problem.
export function readCopy(src) {
  let doc;
  try { doc = parseHtml(src); }
  catch (e) {
    if (e instanceof HtmlError) return { doc: null, sections: [], labels: [], problems: [`copy: ${e.message}`] };
    throw e;
  }
  const found = [];
  const say = (at, msg) => found.push({ at, msg });

  // Sections, from the markers. An unclosed section runs to the end of the page, so its labels still find it.
  const sections = [], ranges = [], open = new Map(), opened = new Set();
  walk(doc, (n) => {
    if (n.type !== 'comment') return;
    const m = n.raw.slice(4, -3).trim().match(MARKER);
    if (!m) return;
    const id = m[2];
    if (!m[1]) {
      if (opened.has(id)) return say(n.start, `copy: section ${id} opened twice`);
      opened.add(id);
      open.set(id, n);
    } else if (open.has(id)) {
      sections.push({ id, open: open.get(id), close: n });
      ranges.push({ id, from: open.get(id).end, to: n.start });
      open.delete(id);
    }
  });
  for (const [id, n] of open) {
    say(n.start, `copy: section ${id} not closed`);
    ranges.push({ id, from: n.end, to: src.length });
  }
  sections.sort((a, b) => a.open.start - b.open.start);
  const sectionAt = (pos) => ranges.find((r) => pos >= r.from && pos < r.to)?.id ?? null;
  const where = (pos) => { const id = sectionAt(pos); return id ? `section ${id}` : 'the shell'; };

  const labels = [], keys = new Set();
  const label = (at, node, key, kind, attr, value) => {
    if (!KEY.test(key)) return say(at, BAD_KEY(key));
    const first = key.split('.')[0], sec = sectionAt(at);
    if (first !== 'site') {
      if (!sec) say(at, `copy: key ${key} is outside every section (want site.<name>)`);
      else if (first !== sec) say(at, `copy: key ${key} is outside its section ${sec}`);
    }
    if (keys.has(key)) return say(at, `copy: duplicate key ${key}`);
    keys.add(key);
    labels.push({ key, section: first === 'site' ? 'site' : sec ?? first, kind, ...(attr ? { attr } : {}), node, value, at });
  };

  const visit = (node, ctx) => {
    if (node.type === 'text') {
      if (!ctx.body || ctx.skip || ctx.copy) return;
      const text = tidy(decodeEntities(node.raw));
      if (text && !ONLY_NUMBERS.test(text)) say(node.start, `copy: unlabelled text in ${where(node.start)}: "${cut(text)}"`);
      return;
    }
    if (node.type === 'doc') { for (const c of node.children) visit(c, ctx); return; }
    if (node.type !== 'element') return;
    const el = node;
    const skip = ctx.skip || NOT_COPY.has(el.name) || !!attrOf(el, 'data-check-skip');

    for (const a of el.attrs) {
      if (a.name === 'data-copy') {
        // A void element has no inner HTML to hold copy: label its attributes instead.
        if (VOID.has(el.name)) say(a.start, `copy: data-copy on a void element <${el.name}> (${a.value}): use data-copy-<attr>`);
        else readValue(el, a);
      }
      else if (a.name === 'data-copy-json') readJson(el, a);
      else if (a.name.startsWith('data-copy-')) {
        const target = a.name.slice('data-copy-'.length);
        if (COPY_ATTRS.has(target) || target.startsWith('data-')) label(a.start, el, a.value, 'attr', target, attrOf(el, target)?.value ?? '');
      }
    }
    if (!skip && !ctx.copy) {
      for (const a of copyAttrs(el)) {
        const text = tidy(a.value);
        if (!text || ONLY_NUMBERS.test(text) || attrOf(el, `data-copy-${a.name}`)) continue;
        say(a.start, `copy: unlabelled text in ${where(a.start)}: attribute ${a.name} "${cut(text)}"`);
      }
    }
    if (el.name === 'script' && sectionAt(el.start) && isClassic(el) && hasWords(el.children[0]?.raw ?? '')) {
      say(el.start, `copy: copy in a script in section ${sectionAt(el.start)} (words the page shows go in a data-copy-json block; a library or a large bundle goes in its own file, assets/<name>.js)`);
    }
    const next = { body: ctx.body || el.name === 'body', skip, copy: ctx.copy || !!attrOf(el, 'data-copy') };
    for (const c of el.children) visit(c, next);
  };

  function readValue(el, a) {
    let bad = null, markup = false;
    for (const c of el.children) walk(c, (n) => {
      if (n.type === 'text') return;
      markup = true;
      if (bad || n.type !== 'element') return;
      if (!INLINE_TAGS.has(n.name) || n.attrs.some((x) => x.name.startsWith('data-copy'))) bad = n.name;
    });
    const inner = el.closeStart > el.openEnd ? src.slice(el.openEnd, el.closeStart) : '';
    if (bad) say(a.start, `copy: block markup in ${a.value} (${bad})`);
    label(a.start, el, a.value, markup ? 'html' : 'text', null, markup ? inner : decodeEntities(inner));
  }

  function readJson(el, a) {
    let value;
    try { value = JSON.parse(el.children[0]?.raw ?? ''); }
    catch { return say(a.start, `copy: bad JSON in ${a.value}`); }
    label(a.start, el, a.value, 'json', null, value);
  }

  visit(doc, { body: false, skip: false, copy: false });

  // A key may not be both a value and a parent (hero.photo beside hero.photo.alt).
  const sorted = [...keys].sort();
  for (const l of labels) {
    const i = sorted.indexOf(l.key);
    if (sorted[i + 1]?.startsWith(l.key + '.')) say(l.at, `copy: key ${l.key} is both a value and a parent`);
  }

  found.sort((x, y) => x.at - y.at);
  return { doc, sections, labels: labels.map(({ at, ...l }) => l), problems: found.map((p) => p.msg) };
}

export const copyProblems = (src) => readCopy(src).problems;

// True when the page has any copy label. A page that doesn't parse is read with a plain search instead.
export function hasLabels(src) {
  let doc;
  try { doc = parseHtml(src); }
  catch { return /<[^>]*\sdata-copy(?:-[a-z-]+)?\s*=/i.test(src); }
  let hit = false;
  walk(doc, (n) => { if (!hit && n.type === 'element' && n.attrs.some((a) => a.name === 'data-copy' || a.name.startsWith('data-copy-'))) hit = true; });
  return hit;
}

// contentOf(labels) -> { site: {...}, <section>: {...} }, nested by key segment, the section prefix removed.
export function contentOf(labels) {
  const put = (o, k, v) => Object.defineProperty(o, k, { value: v, enumerable: true, writable: true, configurable: true });
  const out = {};
  for (const l of labels) {
    const [first, ...rest] = l.key.split('.');
    if (!Object.hasOwn(out, first)) put(out, first, {});
    let o = out[first];
    for (const seg of rest.slice(0, -1)) {
      const v = Object.hasOwn(o, seg) ? o[seg] : undefined;
      if (!v || typeof v !== 'object' || Array.isArray(v)) put(o, seg, {});
      o = o[seg];
    }
    put(o, rest.at(-1), l.value);
  }
  return out;
}

// The attributes on el that hold copy: alt, aria-label, title and placeholder anywhere,
// content on meta[name=description], value on input[type=submit|button].
function copyAttrs(el) {
  const out = el.attrs.filter((a) => TEXT_ATTRS.includes(a.name));
  if (el.name === 'meta' && attrOf(el, 'name')?.value.toLowerCase() === 'description') out.push(...el.attrs.filter((a) => a.name === 'content'));
  if (el.name === 'input' && ['submit', 'button'].includes(attrOf(el, 'type')?.value.toLowerCase())) out.push(...el.attrs.filter((a) => a.name === 'value'));
  return out.sort((a, b) => a.start - b.start);
}

// A classic script: no type, text/javascript or module. JSON blocks and templates are not.
function isClassic(el) {
  return CLASSIC.has((attrOf(el, 'type')?.value ?? '').trim().toLowerCase());
}

// A script with a src is not read: a bundled library's own error messages are not copy, and in a file they never count.
// Heuristic: a string literal ('…', "…" or `…`) holding three words of letters in a row is copy written into a script.
// A word is letters (with ' or ’ inside) and at most one trailing , . ! ? ; or :. Comments are skipped.
// Regex literals are not understood: a quote inside one can start a false string.
const WORD = /^[A-Za-z][A-Za-z'’]*[.,!?;:]?$/;
function hasWords(code) {
  return stringsIn(code).some((s) => {
    let run = 0;
    for (const t of s.split(/\s+/)) { run = WORD.test(t) ? run + 1 : 0; if (run >= 3) return true; }
    return false;
  });
}

function stringsIn(code) {
  const out = [];
  let i = 0;
  while (i < code.length) {
    const c = code[i];
    if (c === '/' && code[i + 1] === '/') { const e = code.indexOf('\n', i); if (e < 0) break; i = e; continue; }
    if (c === '/' && code[i + 1] === '*') { const e = code.indexOf('*/', i + 2); if (e < 0) break; i = e + 2; continue; }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1, s = '';
      while (j < code.length && code[j] !== c) {
        if (code[j] === '\\') { s += code[j + 1] ?? ''; j += 2; continue; }
        if (c !== '`' && code[j] === '\n') break;
        s += code[j++];
      }
      out.push(s);
      i = j + 1;
      continue;
    }
    i++;
  }
  return out;
}
