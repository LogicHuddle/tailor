// HTML nodes (from html.mjs) to JSX, for the next format.
//
// toJsx(nodes, src, {slotOf, access, skip, replace}) -> string
//   slotOf(node) -> label | label[] | null   the copy labels on an element (default: read from its data-copy* attributes)
//                                            label = {kind: 'text'|'html'|'json'|'attr', key, attr?}
//   access(label) -> string                  the expression for a label (default: copy.<key> in a section, site.<key>
//                                            for a site.* key)
//   skip: Set<Node>                          nodes left out (a section's styles and scripts, which the writer moves)
//   replace(node) -> {jsx, until} | undefined  writes jsx in place of node and every sibling up to and including until
//                                            (the writer puts a section component at its markers)
// src is the page source, used only for line numbers in errors ('' leaves them out).
// A style attribute with a custom property is written {{…} as CSSProperties}: the file that holds it imports that type.
// It throws an ExportError for an inline on* attribute (listing every one), and for !important in a style attribute.
import { decodeEntities, lineOf } from '../html.mjs';
import { COPY_ATTRS } from '../copy.mjs';
import { ExportError, access as keyAccess, rewriteCssUrls } from './split.mjs';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

// React's camelCase names, keyed by the lower-case HTML name.
const CAMEL = [
  'acceptCharset', 'accessKey', 'allowFullScreen', 'autoCapitalize', 'autoComplete', 'autoCorrect', 'autoFocus', 'autoPlay',
  'autoSave', 'cellPadding', 'cellSpacing', 'charSet', 'colSpan', 'contentEditable', 'controlsList', 'crossOrigin', 'dateTime',
  'disablePictureInPicture', 'disableRemotePlayback', 'encType', 'enterKeyHint', 'fetchPriority', 'formAction', 'formEncType',
  'formMethod', 'formNoValidate', 'formTarget', 'frameBorder', 'hrefLang', 'httpEquiv', 'imageSizes', 'imageSrcSet', 'inputMode',
  'itemID', 'itemProp', 'itemRef', 'itemScope', 'itemType', 'marginHeight', 'marginWidth', 'maxLength', 'mediaGroup', 'minLength',
  'noModule', 'noValidate', 'playsInline', 'popoverTarget', 'popoverTargetAction', 'radioGroup', 'readOnly', 'referrerPolicy',
  'rowSpan', 'spellCheck', 'srcDoc', 'srcLang', 'srcSet', 'tabIndex', 'useMap',
];
const RENAME = new Map([...CAMEL.map((n) => [n.toLowerCase(), n]), ['class', 'className'], ['for', 'htmlFor'],
  ['http-equiv', 'httpEquiv'], ['accept-charset', 'acceptCharset']]);

// Lower-case HTML attributes React types. Any other name (not aria-* or data-*) is written as a spread, so the
// TypeScript check doesn't stop the build on it.
const KNOWN = new Set([...RENAME.values(), ...`about accept action allow alt as async capture challenge checked cite color
  cols content controls coords data datatype decoding default defer dir disabled download draggable form headers height hidden
  high href id inert inlist integrity is kind label lang list loading loop low manifest max media method min multiple muted name
  nonce open optimum pattern ping placeholder popover poster prefix preload property rel required resource rev reversed role rows
  sandbox scope scoped seamless selected shape size sizes slot span src start step style summary target title translate type
  typeof value vocab width wmode wrap`.split(/\s+/)]);

// Present means true.
const BOOLEAN = new Set(['allowFullScreen', 'async', 'autoFocus', 'autoPlay', 'checked', 'controls', 'default', 'defer', 'disabled',
  'disablePictureInPicture', 'disableRemotePlayback', 'formNoValidate', 'hidden', 'inert', 'itemScope', 'loop', 'multiple', 'muted',
  'noModule', 'noValidate', 'open', 'playsInline', 'readOnly', 'required', 'reversed', 'selected', 'defaultChecked']);

// React types these as numbers.
const NUMBER = new Set(['tabIndex', 'colSpan', 'rowSpan', 'maxLength', 'minLength', 'cols', 'rows', 'size', 'span', 'start',
  'high', 'low', 'optimum', 'aria-colcount', 'aria-colindex', 'aria-colspan', 'aria-level', 'aria-posinset', 'aria-rowcount',
  'aria-rowindex', 'aria-rowspan', 'aria-setsize', 'aria-valuemax', 'aria-valuemin', 'aria-valuenow']);

// SVG element names with capitals (html.mjs lower-cases names).
const SVG_TAGS = new Map(['altGlyph', 'animateMotion', 'animateTransform', 'clipPath', 'feBlend', 'feColorMatrix',
  'feComponentTransfer', 'feComposite', 'feConvolveMatrix', 'feDiffuseLighting', 'feDisplacementMap', 'feDistantLight',
  'feDropShadow', 'feFlood', 'feFuncA', 'feFuncB', 'feFuncG', 'feFuncR', 'feGaussianBlur', 'feImage', 'feMerge', 'feMergeNode',
  'feMorphology', 'feOffset', 'fePointLight', 'feSpecularLighting', 'feSpotLight', 'feTile', 'feTurbulence', 'foreignObject',
  'glyphRef', 'linearGradient', 'radialGradient', 'textPath'].map((n) => [n.toLowerCase(), n]));

// Where React can't place a text node: whitespace there is left out (it renders nothing).
const NO_TEXT = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select', 'html', 'head']);
// Inputs whose value is a label, not what the visitor types: React keeps value as it is on these.
const FIXED_VALUE = new Set(['button', 'checkbox', 'hidden', 'image', 'radio', 'reset', 'submit']);

const attrOf = (el, name) => el.attrs.find((a) => a.name === name);
const camel = (s) => s.replace(/[-:]([a-z])/gi, (m, c) => c.toUpperCase());
const IDENT = /^[A-Za-z_$][\w$]*$/;

// A single-quoted JS string.
export const jsString = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\r/g, '\\r')
  .replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')}'`;

// The labels an element carries, read from its own data-copy* attributes (the rule copy.mjs uses: a value with any
// markup is html).
export function labelsOf(el) {
  const out = [];
  for (const a of el.attrs) {
    if (a.name === 'data-copy') {
      const markup = el.children.some((n) => n.type !== 'text');
      out.push({ kind: markup ? 'html' : 'text', key: a.value });
    } else if (a.name === 'data-copy-json') out.push({ kind: 'json', key: a.value });
    else if (a.name.startsWith('data-copy-')) {
      const target = a.name.slice('data-copy-'.length);
      if (COPY_ATTRS.has(target) || target.startsWith('data-')) out.push({ kind: 'attr', attr: target, key: a.value });
    }
  }
  return out;
}

// copy.<key> for a section key, site.<key> for a site.* key.
export function sectionAccess(label) {
  const [first, ...rest] = label.key.split('.');
  return keyAccess(first === 'site' ? 'site' : 'copy', rest);
}

// A style attribute to a React style object.
export function styleObject(css, where) {
  const decls = [];
  let cur = '', depth = 0, quote = '';
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const c of text) {
    if (quote) { cur += c; if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ';' && depth === 0) { decls.push(cur); cur = ''; continue; }
    cur += c;
  }
  decls.push(cur);
  const parts = [];
  for (const d of decls) {
    const at = d.indexOf(':');
    if (at < 0) { if (d.trim()) throw new ExportError('a style attribute the export cannot read', [`${where}: ${d.trim()}`]); continue; }
    let prop = d.slice(0, at).trim();
    const value = rewriteCssUrls(d.slice(at + 1).trim(), '/');
    if (/!\s*important\s*$/i.test(value)) throw new ExportError('React cannot set !important in a style attribute: move the rule into the section style', [`${where}: ${d.trim()}`]);
    if (!prop.startsWith('--')) {
      prop = prop.toLowerCase();
      prop = prop.startsWith('-ms-') ? camel(prop.slice(1)) : prop.startsWith('-') ? camel(prop.slice(1)).replace(/^./, (c) => c.toUpperCase()) : camel(prop);
    }
    parts.push(`${IDENT.test(prop) ? prop : jsString(prop)}:${jsString(value)}`);
  }
  // React's style type has no custom properties: the cast lets TypeScript accept them (import type CSSProperties).
  const custom = parts.some((p) => p.startsWith("'--"));
  return `{{${parts.join(',')}}${custom ? ' as CSSProperties' : ''}}`;
}

const walkEls = (el, fn) => { for (const c of el.children) if (c.type === 'element') { fn(c); walkEls(c, fn); } };
const selectOf = (el) => { for (let p = el.parent; p && p.type === 'element'; p = p.parent) if (p.name === 'select') return p; return null; };
const optionValue = (o) => attrOf(o, 'value')?.value ?? decodeEntities(o.children.map((c) => c.raw ?? '').join('')).replace(/\s+/g, ' ').trim();

// An attribute value: a plain JSX string where that is safe, else a JS string.
const attrValue = (v) => (/^[^"&\\\n\r{}<>]*$/.test(v) ? `"${v}"` : `{${jsString(v)}}`);

export function toJsx(nodes, src = '', opts = {}) {
  const slotOf = opts.slotOf ?? labelsOf;
  const access = opts.access ?? sectionAccess;
  const skip = opts.skip ?? new Set();
  const handlers = [];
  const where = (el) => `<${el.name}>${src ? ` (line ${lineOf(src, el.start)})` : ''}`;

  const labels = (el) => {
    const l = slotOf(el);
    return l ? (Array.isArray(l) ? l : [l]) : [];
  };

  function attrs(el, svg, mine) {
    const out = [];
    const isInput = el.name === 'input';
    const inputType = (attrOf(el, 'type')?.value ?? 'text').toLowerCase();
    const attrLabel = (name) => mine.find((l) => l.kind === 'attr' && l.attr === name);
    const used = new Set();
    for (const a of el.attrs) {
      if (/^on[a-z]+$/.test(a.name)) { handlers.push(`<${el.name} ${a.name}>${src ? ` (line ${lineOf(src, el.start)})` : ''}`); continue; }
      if (a.name.startsWith('data-copy-') && a.name !== 'data-copy-json') {
        // A label for an attribute the element doesn't have yet: write it here.
        const target = a.name.slice('data-copy-'.length);
        const l = attrLabel(target);
        if (l && !attrOf(el, target) && !used.has(l)) { used.add(l); out.push(one(target, null, l)); }
        continue;
      }
      if (a.name === 'data-copy') continue;
      // React reads which option is chosen from the select's defaultValue (set in element()).
      if (a.name === 'selected' && el.name === 'option' && selectOf(el)) continue;
      const l = attrLabel(a.name);
      if (l) used.add(l);
      out.push(one(a.name, a, l));
    }
    return out.filter(Boolean);

    function one(lower, a, label) {
      let name;
      if (lower.startsWith('aria-') || lower.startsWith('data-')) name = lower;
      else if (svg) {
        const raw = a ? a.raw.slice(0, a.name.length) : lower;
        name = RENAME.get(lower) ?? (/[-:]/.test(raw) ? camel(raw) : raw);
      } else name = RENAME.get(lower) ?? (/-/.test(lower) ? camel(lower) : lower);
      if (!svg && isInput && name === 'value' && !FIXED_VALUE.has(inputType)) name = 'defaultValue';
      if (!svg && isInput && name === 'checked') name = 'defaultChecked';
      if (label) return `${name}={${access(label)}}`;
      const v = a.value;
      if (name === 'style') return `style=${styleObject(v, where(el))}`;
      if (BOOLEAN.has(name) && !(name === 'hidden' && v === 'until-found')) return `${name}={true}`;
      if (NUMBER.has(name) && /^-?\d+(\.\d+)?$/.test(v.trim())) return `${name}={${Number(v.trim())}}`;
      const known = svg || name.startsWith('aria-') || name.startsWith('data-') || KNOWN.has(name) || name === 'defaultValue' || name === 'defaultChecked';
      if (!known) return `{...{${jsString(name)}:${jsString(v)}}}`;
      return `${name}=${attrValue(v)}`;
    }
  }

  function element(el, svgParent) {
    const svg = svgParent || el.name === 'svg' || el.name === 'math';
    const tag = svg ? SVG_TAGS.get(el.name) ?? el.name : el.name;
    const mine = labels(el);
    const list = attrs(el, svg, mine);
    const inner = mine.find((l) => l.kind === 'text' || l.kind === 'html' || l.kind === 'json');
    if (el.name === 'select') {
      const chosen = [];
      walkEls(el, (o) => { if (o.name === 'option' && attrOf(o, 'selected')) chosen.push(optionValue(o)); });
      if (chosen.length) list.push(`defaultValue={${attrOf(el, 'multiple') ? `[${chosen.map(jsString).join(', ')}]` : jsString(chosen[0])}}`);
    }
    const open = (extra = []) => `<${tag}${[...list, ...extra].map((s) => ` ${s}`).join('')}`;

    if (inner?.kind === 'json') return `${open([`dangerouslySetInnerHTML={{__html: JSON.stringify(${access(inner)}).replace(/</g,'\\\\u003c')}}`])} />`;
    if (inner?.kind === 'html') return `${open([`dangerouslySetInnerHTML={{__html: ${access(inner)}}}`])} />`;
    if (el.name === 'textarea') {
      const v = inner ? `{${access(inner)}}` : el.children[0] ? attrValue(decodeEntities(el.children[0].raw).replace(/^\r?\n/, '')) : null;
      return `${open(v ? [`defaultValue=${v}`] : [])} />`;
    }
    if (inner) return `${open()}>{${access(inner)}}</${tag}>`;
    if (el.name === 'script' || el.name === 'style') {
      const raw = el.children[0]?.raw ?? '';
      if (!raw) return `${open()} />`;
      const text = el.name === 'style' ? rewriteCssUrls(raw, '/') : raw;
      return `${open([`dangerouslySetInnerHTML={{__html: ${JSON.stringify(text)}}}`])} />`;
    }
    if (VOID.has(el.name)) return `${open()} />`;
    let kids = el.children;
    if (el.name === 'table' && kids.some((c) => c.type === 'element' && c.name === 'tr')) kids = tbody(kids);
    // A browser drops the newline straight after <pre>: drop it here too, so React has nothing to add back.
    if ((el.name === 'pre' || el.name === 'listing') && kids[0]?.type === 'text' && /^\r?\n/.test(kids[0].raw)) {
      kids = [{ ...kids[0], raw: kids[0].raw.replace(/^\r?\n/, '') }, ...kids.slice(1)];
      if (!kids[0].raw) kids.shift();
    }
    const body = children(kids, el.name, svg);
    return body ? `${open()}>${body}</${tag}>` : `${open()} />`;
  }

  // Rows straight in a table go in a tbody, as a browser puts them.
  function tbody(kids) {
    const out = [];
    let run = null;
    for (const c of kids) {
      const row = c.type === 'element' && c.name === 'tr';
      const blank = c.type === 'text' && !c.raw.trim();
      if (row) { if (!run) { run = { type: 'element', name: 'tbody', attrs: [], children: [], synthetic: true }; out.push(run); } run.children.push(c); }
      else if (blank && run) run.children.push(c);
      else { run = null; out.push(c); }
    }
    return out;
  }

  function text(node, parentName) {
    const raw = node.raw;
    const blank = !raw.trim();
    if (NO_TEXT.has(parentName) && blank) return /\n/.test(raw) ? raw : '';
    const value = decodeEntities(raw);
    if (/^[^{}<>&\s]([^{}<>&\n\r]*[^{}<>&\s])?$/.test(raw)) return raw;
    // JSX drops whitespace-only text with a newline: write it as a string, then the same whitespace for layout.
    return blank && /\n/.test(raw) ? `{${jsString(value)}}${raw}` : `{${jsString(value)}}`;
  }

  function children(list, parentName, svg) {
    let out = '';
    for (let i = 0; i < list.length; i++) {
      const n = list[i];
      if (skip.has(n)) continue;
      const r = opts.replace?.(n);
      if (r) {
        out += r.jsx;
        const end = list.indexOf(r.until, i);
        if (end < 0) throw new Error('replace: until is not a later sibling');
        i = end;
        continue;
      }
      if (n.type === 'text') out += text(n, parentName);
      else if (n.type === 'element') out += n.synthetic ? `<tbody>${children(n.children, 'tbody', svg)}</tbody>` : element(n, svg);
    }
    return out;
  }

  // Whether the nodes sit in an svg.
  const parent = nodes[0]?.parent?.type === 'element' ? nodes[0].parent : null;
  let inSvg = false;
  for (let p = parent; p && p.type === 'element'; p = p.parent) if (p.name === 'svg' || p.name === 'math') inSvg = true;
  const out = children(nodes, parent?.name ?? '', inSvg);
  if (handlers.length) {
    throw new ExportError('an inline event handler cannot move into React: move each into its section script', handlers);
  }
  return out;
}
