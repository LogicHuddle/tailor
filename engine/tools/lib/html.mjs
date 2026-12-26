// A small HTML parser that keeps source offsets. It refuses structure it can't be sure of:
// it never auto-closes a tag and never guesses where an element ends.
// Used by the output-format export (copy labels, page splitting, JSX conversion).

export const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
export const RAW_TEXT = new Set(['script', 'style']);
export const RCDATA = new Set(['title', 'textarea']);

export class HtmlError extends Error {
  constructor(message, line) {
    super(`${message} (line ${line})`);
    this.name = 'HtmlError';
    this.line = line;
  }
}

export function lineOf(src, offset) {
  let line = 1;
  for (let i = 0; i < offset && i < src.length; i++) if (src.charCodeAt(i) === 10) line++;
  return line;
}

const NAMED = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', reg: '®', trade: '™',
  mdash: '—', ndash: '–', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  laquo: '«', raquo: '»', middot: '·', bull: '•', times: '×', divide: '÷', minus: '−',
  rarr: '→', larr: '←', uarr: '↑', darr: '↓', deg: '°', plusmn: '±', frac12: '½',
  frac14: '¼', frac34: '¾', euro: '€', pound: '£', yen: '¥', cent: '¢', sect: '§',
  para: '¶', shy: '­', thinsp: ' ', ensp: ' ', emsp: ' ', check: '✓', star: '☆',
};

export function decodeEntities(s) {
  return s.replace(/&(?:#(\d+)|#[xX]([0-9a-fA-F]+)|([a-zA-Z][a-zA-Z0-9]*));/g, (m, dec, hex, name) => {
    if (name) return Object.hasOwn(NAMED, name) ? NAMED[name] : m;
    const cp = dec ? parseInt(dec, 10) : parseInt(hex, 16);
    return cp > 0 && cp <= 0x10ffff && !(cp >= 0xd800 && cp <= 0xdfff) ? String.fromCodePoint(cp) : m;
  });
}

export const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function walk(node, fn) {
  fn(node);
  if (node.children) for (const c of node.children) walk(c, fn);
}

const isSpace = (c) => c === ' ' || c === '\t' || c === '\n' || c === '\r' || c === '\f';
const isAlpha = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');

export function parseHtml(src) {
  const doc = { type: 'doc', children: [] };
  const stack = [doc];
  const fail = (msg, at) => { throw new HtmlError(msg, lineOf(src, at)); };
  const top = () => stack[stack.length - 1];
  const inForeign = () => stack.some((n) => n.type === 'element' && (n.name === 'svg' || n.name === 'math'));
  const add = (node) => { node.parent = top(); top().children.push(node); return node; };
  const n = src.length;
  let i = 0;
  let textStart = -1;

  const flushText = (to) => {
    if (textStart >= 0 && to > textStart) add({ type: 'text', start: textStart, end: to, raw: src.slice(textStart, to) });
    textStart = -1;
  };

  while (i < n) {
    if (src[i] !== '<') {
      if (textStart < 0) textStart = i;
      i++;
      continue;
    }
    const next = src[i + 1];
    if (src.startsWith('<!--', i)) {
      flushText(i);
      const close = src.indexOf('-->', i + 4);
      if (close < 0) fail('comment is never closed', i);
      add({ type: 'comment', start: i, end: close + 3, raw: src.slice(i, close + 3) });
      i = close + 3;
    } else if (next === '!') {
      flushText(i);
      if (!/^<!doctype/i.test(src.slice(i, i + 9))) fail('unsupported <! markup', i);
      const close = src.indexOf('>', i);
      if (close < 0) fail('doctype is never closed', i);
      add({ type: 'doctype', start: i, end: close + 1, raw: src.slice(i, close + 1) });
      i = close + 1;
    } else if (next === '?') {
      fail('unsupported <? markup', i);
    } else if (next === '/' && isAlpha(src[i + 2] || '')) {
      flushText(i);
      let j = i + 2;
      while (j < n && !isSpace(src[j]) && src[j] !== '>' && src[j] !== '/') j++;
      const name = src.slice(i + 2, j).toLowerCase();
      while (j < n && src[j] !== '>') j++;
      if (j >= n) fail(`closing tag </${name} is never finished`, i);
      const open = top();
      if (open.type !== 'element') fail(`closing tag </${name}> has no matching open tag`, i);
      if (open.name !== name) fail(`<${open.name}> is not closed before </${name}>`, open.start);
      open.closeStart = i;
      open.end = j + 1;
      stack.pop();
      i = j + 1;
    } else if (isAlpha(next || '')) {
      flushText(i);
      i = openTag(i);
    } else {
      if (textStart < 0) textStart = i;
      i++;
    }
  }
  flushText(n);
  if (stack.length > 1) {
    const open = top();
    fail(`<${open.name}> is never closed`, open.start);
  }
  return doc;

  function openTag(at) {
    let j = at + 1;
    while (j < n && !isSpace(src[j]) && src[j] !== '>' && src[j] !== '/') j++;
    const name = src.slice(at + 1, j).toLowerCase();
    const attrs = [];
    let slash = false;
    for (;;) {
      while (j < n && isSpace(src[j])) j++;
      if (j >= n) fail(`<${name}> tag is never finished`, at);
      if (src[j] === '>') { j++; break; }
      if (src[j] === '/') {
        if (src[j + 1] === '>') { slash = true; j += 2; break; }
        j++;
        continue;
      }
      const aStart = j;
      while (j < n && !isSpace(src[j]) && src[j] !== '=' && src[j] !== '>' && !(src[j] === '/' && src[j + 1] === '>')) j++;
      if (j === aStart) { j++; continue; }
      const aName = src.slice(aStart, j).toLowerCase();
      let k = j;
      while (k < n && isSpace(src[k])) k++;
      let value = '', valueStart = -1, valueEnd = -1, end = j;
      if (src[k] === '=') {
        k++;
        while (k < n && isSpace(src[k])) k++;
        const q = src[k];
        if (q === '"' || q === "'") {
          const close = src.indexOf(q, k + 1);
          if (close < 0) fail(`attribute ${aName} is never closed`, aStart);
          valueStart = k + 1; valueEnd = close; end = close + 1;
        } else {
          let m = k;
          while (m < n && !isSpace(src[m]) && src[m] !== '>') m++;
          valueStart = k; valueEnd = m; end = m;
        }
        value = decodeEntities(src.slice(valueStart, valueEnd));
        j = end;
      }
      attrs.push({ name: aName, value, raw: src.slice(aStart, end), start: aStart, end, valueStart, valueEnd });
    }
    const el = { type: 'element', name, attrs, start: at, openEnd: j, closeStart: -1, end: -1, children: [], selfClosing: false };
    const foreign = inForeign() || name === 'svg' || name === 'math';
    add(el);
    if (VOID.has(name)) {
      el.selfClosing = slash;
      el.closeStart = el.end = j;
      return j;
    }
    if (slash) {
      if (!foreign) fail(`<${name}/> is not allowed outside svg: write <${name}></${name}>`, at);
      el.selfClosing = true;
      el.closeStart = el.end = j;
      return j;
    }
    if (RAW_TEXT.has(name) || RCDATA.has(name)) {
      const re = new RegExp(`</${name}(?=[\\s/>])`, 'ig');
      re.lastIndex = j;
      const m = re.exec(src);
      if (!m) fail(`<${name}> is never closed`, at);
      if (m.index > j) {
        const t = { type: 'text', start: j, end: m.index, raw: src.slice(j, m.index), parent: el };
        el.children.push(t);
      }
      const gt = src.indexOf('>', m.index);
      if (gt < 0) fail(`closing tag </${name} is never finished`, m.index);
      el.closeStart = m.index;
      el.end = gt + 1;
      return gt + 1;
    }
    stack.push(el);
    return j;
  }
}
