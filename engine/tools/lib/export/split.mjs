// Splits a finished, copy-labelled page into one intermediate Page that the format writers
// (html, astro, next) turn into files: the shell (tokens, base CSS, the loop), the sections in order, and the content.
// The same input always gives the same Page.
//
// Part = string                                   a byte-identical slice of the source, data-copy* attributes removed
//                                                 except data-copy-json, which stays on its <script> (scripts find
//                                                 their JSON block by it)
//      | {slot:'text'|'html'|'json', key, site?}  a labelled value: text is escaped with escapeText, html goes in raw,
//                                                 json is JSON.stringify with </ written <\/
//      | {slot:'attr', attr, key, site?}           a whole labelled attribute: write it as attr="escapeAttr(value)"
//      | {slot:'style'|'script', index}            sections only: where section.styles[index] / scripts[index] stood
//      | {slot:'title'|'description'|'css'|'loop'} head.slots only: where <title>, the description meta, the first
//                                                 shell <style> (tokensCss + baseCss) and the first loop <script> stood
// key is the label without its first segment: 'photo.alt' for hero.photo.alt, 'title' for site.title.
// In a section a key reads from content[<id>]; with site: true (a site.* label inside a section) it reads from
// content.site. In head.slots and shell entries every key reads from content.site.
//
// Page = {
//   htmlAttrs, bodyAttrs: Attr[]                  the <html> and <body> attributes (from html.mjs), data-copy* removed
//   head: { slots: Part[], title: Part[], description: string|null /* key in content.site, e.g. 'description' */,
//           tokensCss, baseCss, loopJs }           each a whole file's text ending in \n, or ''
//   body: Array<{kind:'shell', parts}            markup between sections (e.g. <main …>, </main>, the skip link)
//             | {kind:'section', id, name, open, close, parts, nodes, labels, styles, styleNodes, scripts, scriptNodes}>
//   bodyNode: Node                                 the parsed <body> element, from the same parse (offsets into the source)
//   content: { site, [id] }                        site first, then each section in order (an empty object if no copy)
//   handlers: string[]                             inline on* attributes, as "<section or shell>: <element> on<event>"
//   assetsDir: string|null                         absolute <siteDir>/assets, if it exists
// }
// A section's parts are its markup between the <!-- section:<id> --> and <!-- /section:<id> --> markers (the markers
// are not in the parts: write them back as <!-- section:<id> --> if the format keeps them). nodes are the parsed
// nodes of that markup, from the same parse, with offsets into the source. labels are the copy labels inside it
// (label.node is a node in nodes). styleNodes[i] / scriptNodes[i] are the removed elements behind styles[i] / scripts[i].
// scripts[i] = {code?, src?, type?}. Only classic section scripts (no type, text/javascript, module) are removed;
// JSON blocks stay as json slots.
// Shell parts are fragments (<main …> and </main> fall in different entries), so they can't be parsed on their own.
// To build a tree (JSX), walk bodyNode instead: on reaching a section's open marker comment, emit the section and
// skip to its close marker (open and close are siblings; nodes are the children between them).
// The body may not hold a <script> or <style> outside every section, except a labelled site.* data-copy-json block.
import { existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { lineOf, walk } from '../html.mjs';
import { readCopy, hasLabels, contentOf, COPY_ATTRS } from '../copy.mjs';

export const OLD_SITE = 'this site has no copy labels: rebuild it with a format, or label it first';

export class ExportError extends Error {
  constructor(message, items = []) {
    super(message);
    this.name = 'ExportError';
    this.items = items;
  }
}

const MARKER = /^(\/?)section:([\w-]+)$/;
const SECTION_SCRIPT = new Set(['', 'text/javascript', 'module']);
const LOOP_SCRIPT = new Set(['', 'text/javascript']);
const attrOf = (el, name) => el.attrs.find((a) => a.name === name);
const typeOf = (el) => (attrOf(el, 'type')?.value ?? '').trim().toLowerCase();
const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f';
const isCopyAttr = (name) => name === 'data-copy' || name.startsWith('data-copy-');

// know-how -> KnowHow, 03-proof -> S03Proof.
export function componentName(id) {
  const name = id.split(/[-_]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
  return /^[0-9]/.test(name) ? `S${name}` : name;
}

// url(assets/…), url("assets/…") and url('assets/…') -> url(<prefix>assets/…). Anything else is left alone.
export function rewriteCssUrls(css, prefix) {
  return css.replace(/url\((\s*)(["']?)assets\//g, (m, ws, q) => `url(${ws}${q}${prefix}assets/`);
}

// <link rel="icon" href="assets/…"> -> href="/assets/…" in head markup, for the formats that serve assets from the root
// (astro, next). Other links and other hrefs are left alone.
export function rootIconLinks(markup) {
  return markup.replace(/<link\b[^>]*>/gi, (tag) => (/\brel\s*=\s*["'][^"']*\bicon\b/i.test(tag)
    ? tag.replace(/(\bhref\s*=\s*["'])(?:\.\/)?assets\//i, '$1/assets/') : tag));
}

// access('copy', ['quote', '1']) -> 'copy.quote["1"]'. keyPath may also be a dotted string.
export function access(base, keyPath) {
  const segs = typeof keyPath === 'string' ? keyPath.split('.') : keyPath;
  return base + segs.map((s) => (/^[A-Za-z_$][\w$]*$/.test(s) ? `.${s}` : `[${JSON.stringify(s)}]`)).join('');
}

// Splits CSS into its top-level :root{…} rules and the rest, in order.
export function splitCss(css) {
  const rules = [];
  let rest = '', from = 0, i = 0, start = -1, depth = 0;
  while (i < css.length) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); i = e < 0 ? css.length : e + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== c) j += css[j] === '\\' ? 2 : 1;
      i = j + 1;
      continue;
    }
    if (depth === 0 && start < 0 && !isSpace(c)) start = i;
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) {
        const rule = css.slice(start, i + 1);
        const selector = rule.slice(0, rule.indexOf('{')).replace(/\/\*[\s\S]*?\*\//g, '').trim();
        if (selector === ':root') {
          rules.push(rule);
          rest += css.slice(from, start);
          let k = i + 1;
          while (k < css.length && (css[k] === ' ' || css[k] === '\t')) k++;
          if (css[k] === '\r') k++;
          if (css[k] === '\n') k++;
          from = k;
        }
        start = -1;
      }
    } else if (c === ';' && depth === 0) start = -1;
    i++;
  }
  rest += css.slice(from);
  return { tokens: rules, rest };
}

const file = (pieces, sep = '\n') => {
  const text = pieces.filter((p) => p !== '').join(sep);
  return text ? `${text}\n` : '';
};

// splitPage(src, siteDir) -> Page. Throws ExportError {message, items}.
export function splitPage(src, siteDir) {
  // Markers, read straight from the comments: an old site has none.
  const { doc, sections, labels, problems } = readCopy(src);
  if (!doc) throw new ExportError('the page has copy problems: fix them, then export again', problems);
  const markers = [];
  walk(doc, (n) => {
    if (n.type !== 'comment') return;
    const m = n.raw.slice(4, -3).trim().match(MARKER);
    if (m) markers.push({ close: !!m[1], id: m[2], node: n });
  });
  if (!markers.length || !hasLabels(src)) throw new ExportError(OLD_SITE);

  const seen = new Set(), twice = [];
  for (const m of markers) {
    if (m.close) continue;
    if (seen.has(m.id)) twice.push(`section ${m.id} appears twice (line ${lineOf(src, m.node.start)})`);
    seen.add(m.id);
  }
  if (twice.length) throw new ExportError(`a section id appears twice: ${twice.map((t) => t.split(' ')[1]).join(', ')}`, twice);
  if (problems.length) throw new ExportError('the page has copy problems: fix them, then export again', problems);

  const html = doc.children.find((n) => n.type === 'element' && n.name === 'html');
  const head = html?.children.find((n) => n.type === 'element' && n.name === 'head');
  const body = html?.children.find((n) => n.type === 'element' && n.name === 'body');
  if (!html || !head || !body) throw new ExportError('the page needs <html>, <head> and <body> tags');

  // Sections: both markers in the same element, inside <body>, not nested.
  const bad = [];
  for (const s of sections) {
    const line = lineOf(src, s.open.start);
    if (s.open.parent !== s.close.parent) bad.push(`section ${s.id} starts and ends in different elements (line ${line})`);
    else if (s.open.start < body.openEnd || s.close.end > body.closeStart) bad.push(`section ${s.id} is outside <body> (line ${line})`);
  }
  for (let k = 1; k < sections.length; k++) {
    if (sections[k].open.start < sections[k - 1].close.end) bad.push(`section ${sections[k].id} is inside section ${sections[k - 1].id}`);
  }
  if (bad.length) throw new ExportError('the section markers do not wrap whole elements', bad);

  const names = new Map();
  for (const s of sections) {
    const name = componentName(s.id);
    if (names.has(name)) bad.push(`sections ${names.get(name)} and ${s.id} both give the name ${name}`);
    names.set(name, s.id);
  }
  if (bad.length) throw new ExportError('two section ids give the same name', bad);

  const sectionAt = (pos) => sections.find((s) => pos >= s.open.end && pos < s.close.start) ?? null;
  for (const l of labels) {
    if (l.node === html || l.node === head || l.node === body) bad.push(`copy label on <${l.node.name}> itself: ${l.key}`);
  }
  if (bad.length) throw new ExportError('copy labels on <html>, <head> or <body> are not supported', bad);

  // Section scripts and styles: what can move, and what can't.
  const scriptBad = [];
  const isSectionScript = (el) => el.name === 'script' && SECTION_SCRIPT.has(typeOf(el));
  const inSvg = (el) => { for (let p = el.parent; p; p = p.parent) if (p.name === 'svg' || p.name === 'math') return true; return false; };
  for (const s of sections) {
    const from = s.open.end, to = s.close.start;
    walk(doc, (n) => {
      if (n.type !== 'element' || n.start < from || n.start >= to) return;
      const line = lineOf(src, n.start);
      if (isSectionScript(n)) {
        const code = n.children[0]?.raw ?? '';
        const m = code.match(/document\s*\.\s*(currentScript|writeln|write)\b/);
        if (m) scriptBad.push(`section ${s.id}: a script uses document.${m[1]} (line ${line})`);
        const extra = n.attrs.filter((a) => a.name !== 'src' && a.name !== 'type');
        if (extra.length) bad.push(`section ${s.id}: a <script> with ${extra.map((a) => a.name).join(', ')} (line ${line}): only src and type can move`);
      } else if (n.name === 'style' && !inSvg(n) && n.attrs.length) {
        bad.push(`section ${s.id}: a <style> with attributes (line ${line}): write it as a plain <style>`);
      }
    });
  }
  const outside = [];
  walk(body, (n) => {
    if (n.type !== 'element' || n === body || sectionAt(n.start)) return;
    if (n.name !== 'script' && !(n.name === 'style' && !inSvg(n))) return;
    const json = n.name === 'script' && attrOf(n, 'data-copy-json')?.value.startsWith('site.')
      && labels.some((l) => l.node === n && l.kind === 'json');
    if (!json) outside.push(`a <${n.name}> outside every section (line ${lineOf(src, n.start)}): move it into a section`);
  });
  if (outside.length) throw new ExportError('the page has a <script> or <style> outside every section', outside);
  if (scriptBad.length) throw new ExportError('a section script uses document.currentScript or document.write: it would not run the same way once moved', scriptBad);
  if (bad.length) throw new ExportError('a section has a style or script that cannot move', bad);

  // Edits over the whole page: {start, end, part}, part null removes the slice.
  const byNode = new Map();
  for (const l of labels) {
    if (!byNode.has(l.node)) byNode.set(l.node, []);
    byNode.get(l.node).push(l);
  }
  const edits = [];
  const slotKey = (l, sec) => {
    const [first, ...rest] = l.key.split('.');
    const out = { key: rest.join('.') };
    if (sec && first === 'site') out.site = true;
    return out;
  };
  const sectionData = new Map(sections.map((s) => [s.id, { styles: [], styleNodes: [], scripts: [], scriptNodes: [] }]));
  const headState = { title: [], description: null, css: [], loop: [], titleSeen: false, cssSeen: false, loopSeen: false };
  const handlers = [];

  const removeAttr = (a) => {
    let s = a.start;
    while (s > 0 && isSpace(src[s - 1])) s--;
    edits.push({ start: s, end: a.end, part: null });
  };

  const inHead = (pos) => pos >= head.openEnd && pos < head.closeStart;

  // A head element the shell takes over: returns a Part (or null) to replace it, or undefined to keep it.
  const headHook = (el) => {
    if (el.parent !== head) return undefined;
    if (el.name === 'title' && !headState.titleSeen) {
      headState.titleSeen = true;
      const l = byNode.get(el)?.find((x) => x.kind === 'text' || x.kind === 'html');
      headState.title = l ? [{ slot: l.kind, ...slotKey(l, null) }] : (el.closeStart > el.openEnd ? [src.slice(el.openEnd, el.closeStart)] : []);
      return { slot: 'title' };
    }
    if (el.name === 'meta' && (attrOf(el, 'name')?.value ?? '').toLowerCase() === 'description' && headState.description === null) {
      const l = byNode.get(el)?.find((x) => x.kind === 'attr' && x.attr === 'content');
      if (!l) return undefined;
      headState.description = slotKey(l, null).key;
      return { slot: 'description' };
    }
    if (el.name === 'style' && el.attrs.every((a) => a.name === 'type' && a.value.trim().toLowerCase() === 'text/css')) {
      headState.css.push(el.children[0]?.raw ?? '');
      if (headState.cssSeen) return null;
      headState.cssSeen = true;
      return { slot: 'css' };
    }
    if (el.name === 'script' && !attrOf(el, 'src') && LOOP_SCRIPT.has(typeOf(el))) {
      headState.loop.push(el.children[0]?.raw ?? '');
      if (headState.loopSeen) return null;
      headState.loopSeen = true;
      return { slot: 'loop' };
    }
    return undefined;
  };

  const sectionHook = (el, sec) => {
    const data = sectionData.get(sec.id);
    if (el.name === 'style' && !inSvg(el)) {
      data.styles.push(el.children[0]?.raw ?? '');
      data.styleNodes.push(el);
      return { slot: 'style', index: data.styles.length - 1 };
    }
    if (isSectionScript(el)) {
      const s = {};
      const code = el.children[0]?.raw;
      if (code !== undefined || !attrOf(el, 'src')) s.code = code ?? '';
      if (attrOf(el, 'src')) s.src = attrOf(el, 'src').value;
      if (attrOf(el, 'type')) s.type = attrOf(el, 'type').value;
      data.scripts.push(s);
      data.scriptNodes.push(el);
      return { slot: 'script', index: data.scripts.length - 1 };
    }
    return undefined;
  };

  const visit = (el) => {
    const sec = sectionAt(el.start);
    for (const a of el.attrs) {
      if (/^on[a-z]+$/.test(a.name)) handlers.push(`${sec ? sec.id : 'shell'}: ${el.name} ${a.name}`);
    }
    const inside = inHead(el.start) || (el.start >= body.openEnd && el.start < body.closeStart);
    if (!inside) { for (const c of el.children) if (c.type === 'element') visit(c); return; }
    const hook = inHead(el.start) ? headHook(el) : sec ? sectionHook(el, sec) : undefined;
    if (hook !== undefined) { edits.push({ start: el.start, end: el.end, part: hook }); return; }

    const mine = byNode.get(el) ?? [];
    for (const a of el.attrs) {
      // data-copy-json stays: it is how a script finds its JSON block.
      if (!isCopyAttr(a.name) || a.name === 'data-copy-json') continue;
      const target = a.name.startsWith('data-copy-') && a.name !== 'data-copy-json' ? a.name.slice('data-copy-'.length) : null;
      const l = target && (COPY_ATTRS.has(target) || target.startsWith('data-')) ? mine.find((x) => x.kind === 'attr' && x.attr === target) : null;
      const t = l ? attrOf(el, target) : null;
      if (l && !t) { edits.push({ start: a.start, end: a.end, part: { slot: 'attr', attr: target, ...slotKey(l, sec) } }); continue; }
      removeAttr(a);
      if (l) edits.push({ start: t.start, end: t.end, part: { slot: 'attr', attr: target, ...slotKey(l, sec) } });
    }
    const inner = mine.find((x) => x.kind === 'text' || x.kind === 'html' || x.kind === 'json');
    if (inner) {
      edits.push({ start: el.openEnd, end: Math.max(el.openEnd, el.closeStart), part: { slot: inner.kind, ...slotKey(inner, sec) } });
      return;
    }
    for (const c of el.children) if (c.type === 'element') visit(c);
  };
  for (const c of doc.children) if (c.type === 'element') visit(c);
  edits.sort((x, y) => x.start - y.start || x.end - y.end);

  // Parts for one range of the source: slices with the edits applied, adjacent strings merged.
  const partsOf = (from, to) => {
    const out = [];
    const push = (p) => {
      if (p === null || p === '') return;
      if (typeof p === 'string' && typeof out.at(-1) === 'string') out[out.length - 1] += p;
      else out.push(p);
    };
    let pos = from;
    for (const e of edits) {
      if (e.end <= from || e.start >= to) continue;
      if (e.start < from || e.end > to || e.start < pos) {
        throw new ExportError('a labelled element crosses a section marker', [`line ${lineOf(src, e.start)}`]);
      }
      push(src.slice(pos, e.start));
      push(e.part);
      pos = e.end;
    }
    push(src.slice(pos, to));
    return out;
  };

  const tokens = [], base = [];
  for (const css of headState.css) {
    const { tokens: t, rest } = splitCss(css);
    tokens.push(...t);
    base.push(rest.trim());
  }
  const pageHead = {
    slots: partsOf(head.openEnd, head.closeStart),
    title: headState.title,
    description: headState.description,
    tokensCss: file(tokens),
    baseCss: file(base),
    loopJs: file(headState.loop.map((c) => c.replace(/^\s*\n/, '').trimEnd()), '\n;\n'),
  };

  const pageBody = [];
  const shell = (from, to) => { const parts = partsOf(from, to); if (parts.length) pageBody.push({ kind: 'shell', parts }); };
  let pos = body.openEnd;
  for (const s of sections) {
    shell(pos, s.open.start);
    const siblings = s.open.parent.children;
    const nodes = siblings.slice(siblings.indexOf(s.open) + 1, siblings.indexOf(s.close));
    const data = sectionData.get(s.id);
    pageBody.push({
      kind: 'section', id: s.id, name: componentName(s.id), open: s.open, close: s.close,
      parts: partsOf(s.open.end, s.close.start), nodes,
      labels: labels.filter((l) => l.node.start >= s.open.end && l.node.start < s.close.start),
      ...data,
    });
    pos = s.close.end;
  }
  shell(pos, body.closeStart);

  const tree = contentOf(labels);
  const content = {};
  const put = (k, v) => Object.defineProperty(content, k, { value: v, enumerable: true, writable: true, configurable: true });
  put('site', Object.hasOwn(tree, 'site') ? tree.site : {});
  for (const s of sections) put(s.id, Object.hasOwn(tree, s.id) ? tree[s.id] : {});

  const assets = resolve(join(siteDir, 'assets'));
  const clean = (attrs) => attrs.filter((a) => !isCopyAttr(a.name));
  return {
    htmlAttrs: clean(html.attrs),
    bodyAttrs: clean(body.attrs),
    head: pageHead,
    body: pageBody,
    bodyNode: body,
    content,
    handlers,
    assetsDir: existsSync(assets) && statSync(assets).isDirectory() ? assets : null,
  };
}
