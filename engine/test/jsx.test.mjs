import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHtml } from '../tools/lib/html.mjs';
import { toJsx } from '../tools/lib/export/jsx.mjs';
import { ExportError } from '../tools/lib/export/split.mjs';

// The JSX for an HTML snippet, with the default label reading (section keys read from copy).
const jsx = (src, opts = {}) => toJsx(parseHtml(src).children, src, opts);

test('class, for and tabindex', () => {
  assert.equal(jsx('<label class="a" for="b" tabindex="-1">x</label>'), '<label className="a" htmlFor="b" tabIndex={-1}>x</label>');
});

test('the listed attribute names', () => {
  const pairs = {
    srcset: 'srcSet', autocomplete: 'autoComplete', readonly: 'readOnly', maxlength: 'maxLength', crossorigin: 'crossOrigin',
    fetchpriority: 'fetchPriority', playsinline: 'playsInline', autoplay: 'autoPlay', contenteditable: 'contentEditable',
    colspan: 'colSpan', rowspan: 'rowSpan', enterkeyhint: 'enterKeyHint', inputmode: 'inputMode',
  };
  for (const [from, to] of Object.entries(pairs)) {
    const out = jsx(`<td ${from}="2"></td>`);
    assert.ok(out.startsWith(`<td ${to}=`), `${from} -> ${to}: ${out}`);
  }
});

test('numbers stay numbers where React wants a number', () => {
  assert.equal(jsx('<td colspan="2"></td>'), '<td colSpan={2} />');
  assert.equal(jsx('<input maxlength="40">'), '<input maxLength={40} />');
});

test('svg attributes: hyphens and colons to camelCase, source spelling kept', () => {
  const out = jsx('<svg viewBox="0 0 2 2" xmlns:xlink="http://www.w3.org/1999/xlink"><path stroke-width="2" fill-rule="evenodd" d="M0 0"/><use xlink:href="#a"/><text xml:space="preserve">1</text></svg>');
  assert.equal(out, '<svg viewBox="0 0 2 2" xmlnsXlink="http://www.w3.org/1999/xlink"><path strokeWidth="2" fillRule="evenodd" d="M0 0" /><use xlinkHref="#a" /><text xmlSpace="preserve">1</text></svg>');
});

test('svg element names keep their case', () => {
  const out = jsx('<svg><defs><linearGradient id="g"></linearGradient><clipPath id="c"></clipPath></defs></svg>');
  assert.equal(out, '<svg><defs><linearGradient id="g" /><clipPath id="c" /></defs></svg>');
});

test('aria and data attributes are kept', () => {
  assert.equal(jsx('<div aria-hidden="true" data-section="hero" data-signature></div>'), '<div aria-hidden="true" data-section="hero" data-signature="" />');
});

test('boolean attributes with no value', () => {
  assert.equal(jsx('<input required disabled>'), '<input required={true} disabled={true} />');
  assert.equal(jsx('<div hidden></div>'), '<div hidden={true} />');
});

test('style string to object', () => {
  assert.equal(jsx('<div style="--x:1;margin-top:2px"></div>'), "<div style={{'--x':'1',marginTop:'2px'} as CSSProperties} />");
  assert.equal(jsx('<div style="-webkit-mask: url(assets/m.svg); background:url(\'assets/a.png\')"></div>'),
    "<div style={{WebkitMask:'url(/assets/m.svg)',background:'url(\\'/assets/a.png\\')'}} />");
});

test('!important in a style attribute is refused', () => {
  assert.throws(() => jsx('<p style="color:red !important">1</p>'), (e) => e instanceof ExportError && /!important/.test(e.items.join()));
});

test('void elements self-close and comments are dropped', () => {
  assert.equal(jsx('<p>1<br><!-- note --><img src="a.png" alt=""></p>'), '<p>1<br /><img src="a.png" alt="" /></p>');
});

test('text braces escaped', () => {
  assert.equal(jsx('<p>{x}</p>'), "<p>{'{x}'}</p>");
  assert.equal(jsx('<p>a &lt; b &amp;&gt; c</p>'), "<p>{'a < b &> c'}</p>");
  assert.equal(jsx('<p>1 } 2</p>'), "<p>{'1 } 2'}</p>");
});

test('whitespace that JSX would drop is kept', () => {
  // Between two inline elements, a newline and indent render as one space.
  assert.equal(jsx('<p><b>1</b>\n  <i>2</i></p>'), "<p><b>1</b>{'\\n  '}\n  <i>2</i></p>");
  // A plain space stays as it is: JSX keeps it.
  assert.equal(jsx('<p><b>1</b> <i>2</i></p>'), "<p><b>1</b>{' '}<i>2</i></p>");
  // Text with a leading newline keeps it.
  assert.equal(jsx('<p><b>1</b>\n  2</p>'), "<p><b>1</b>{'\\n  2'}</p>");
  // Inside a table, whitespace goes (React can't place it there).
  assert.equal(jsx('<table>\n  <tbody>\n    <tr><td>1</td></tr>\n  </tbody>\n</table>'), '<table>\n  <tbody>\n    <tr><td>1</td></tr>\n  </tbody>\n</table>');
});

test('a row straight in a table gets the tbody a browser adds', () => {
  assert.equal(jsx('<table><tr><td>1</td></tr><tr><td>2</td></tr></table>'), '<table><tbody><tr><td>1</td></tr><tr><td>2</td></tr></tbody></table>');
});

test('labelled text, html and attributes read from copy', () => {
  assert.equal(jsx('<h1 data-copy="hero.title">Hi</h1>'), '<h1>{copy.title}</h1>');
  assert.equal(jsx('<p data-copy="hero.lede">A <strong>b</strong></p>'), '<p dangerouslySetInnerHTML={{__html: copy.lede}} />');
  assert.equal(jsx('<img src="a.png" alt="x" data-copy-alt="hero.photo.alt">'), '<img src="a.png" alt={copy.photo.alt} />');
  assert.equal(jsx('<a href="#a" data-copy="hero.buy" data-copy-href="hero.buy_url">Go</a>'), '<a href={copy.buy_url}>{copy.buy}</a>');
  assert.equal(jsx('<li data-copy="know-how.quote.1">x</li>'), '<li>{copy.quote["1"]}</li>');
  assert.equal(jsx('<p data-copy="site.tagline">x</p>'), '<p>{site.tagline}</p>');
});

test('a JSON block keeps its attribute and cannot end its script', () => {
  assert.equal(jsx('<script type="application/json" data-copy-json="hero.words">["a"]</script>'),
    "<script type=\"application/json\" data-copy-json=\"hero.words\" dangerouslySetInnerHTML={{__html: JSON.stringify(copy.words).replace(/</g,'\\\\u003c')}} />");
});

test('slotOf and access can be given', () => {
  const out = jsx('<p data-copy="site.skip">x</p>', { access: (l) => `site.${l.key.split('.').slice(1).join('.')}` });
  assert.equal(out, '<p>{site.skip}</p>');
  const none = jsx('<p data-copy="hero.x">x</p>', { slotOf: () => null });
  assert.equal(none, '<p>x</p>');
});

test('form values become defaults', () => {
  assert.equal(jsx('<input type="text" value="a" checked>'), '<input type="text" defaultValue="a" defaultChecked={true} />');
  assert.equal(jsx('<input type="submit" value="Send">'), '<input type="submit" value="Send" />');
  assert.equal(jsx('<textarea name="m">hi</textarea>'), '<textarea name="m" defaultValue="hi" />');
});

test('scripts and styles left in the markup keep their text', () => {
  assert.equal(jsx('<svg><style>.a{fill:url(assets/p.svg#x)}</style></svg>'), '<svg><style dangerouslySetInnerHTML={{__html: ".a{fill:url(/assets/p.svg#x)}"}} /></svg>');
  assert.equal(jsx('<script type="application/ld+json">{"a":"</b>"}</script>'), '<script type="application/ld+json" dangerouslySetInnerHTML={{__html: "{\\"a\\":\\"</b>\\"}"}} />');
});

test('attributes React does not type are spread', () => {
  assert.equal(jsx('<td valign="top"></td>'), "<td {...{'valign':'top'}} />");
});

test('inline onclick throws listing it', () => {
  assert.throws(() => jsx('<button onclick="go()">1</button><a onmouseover="x()" href="#">2</a>'), (e) => {
    assert.ok(e instanceof ExportError);
    assert.match(e.message, /inline event handler/);
    assert.deepEqual(e.items, ['<button onclick> (line 1)', '<a onmouseover> (line 1)']);
    return true;
  });
});

test('skip and replace let the writer move nodes and place sections', () => {
  const src = '<main><!-- section:a --><p>1</p><!-- /section:a --><style>x</style></main>';
  const nodes = parseHtml(src).children;
  const main = nodes[0];
  const [open, , close, style] = main.children;
  const out = toJsx(nodes, src, { skip: new Set([style]), replace: (n) => (n === open ? { jsx: '<A />', until: close } : undefined) });
  assert.equal(out, '<main><A /></main>');
});

test('a chosen option becomes the select default', () => {
  assert.equal(jsx('<select name="s"><option value="a">A</option><option value="b" selected>B</option></select>'),
    '<select name="s" defaultValue={\'b\'}><option value="a">A</option><option value="b">B</option></select>');
});

test('pre keeps its text exactly, less the newline a browser drops', () => {
  assert.equal(jsx('<pre>\n  a\n    b</pre>'), "<pre>{'  a\\n    b'}</pre>");
  assert.equal(jsx('<pre><b>1</b>\n</pre>'), "<pre><b>1</b>{'\\n'}\n</pre>");
});
