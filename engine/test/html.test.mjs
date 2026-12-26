import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseHtml, walk, lineOf, decodeEntities, escapeText, escapeAttr, HtmlError, VOID, RAW_TEXT, RCDATA } from '../tools/lib/html.mjs';

const first = (doc, name) => { let hit; walk(doc, (n) => { if (!hit && n.type === 'element' && n.name === name) hit = n; }); return hit; };

test('parses nested elements with offsets', () => {
  const src = '<div class="a"><p>Hi <b>there</b></p></div>';
  const doc = parseHtml(src);
  const p = first(doc, 'p');
  assert.equal(src.slice(p.openEnd, p.closeStart), 'Hi <b>there</b>');
  assert.equal(src.slice(p.start, p.end), '<p>Hi <b>there</b></p>');
  const cls = first(doc, 'div').attrs[0];
  assert.equal(cls.name, 'class');
  assert.equal(cls.value, 'a');
  assert.equal(src.slice(cls.valueStart, cls.valueEnd), 'a');
  assert.equal(p.parent.name, 'div');
  assert.equal(first(doc, 'div').parent, doc);
});

test('script and style are raw text', () => {
  const body = "if (a<b) x='</div>'";
  const src = `<script>${body}</script><style>a>b{}<!-- x --></style>`;
  const doc = parseHtml(src);
  const s = first(doc, 'script');
  assert.equal(s.children.length, 1);
  assert.equal(s.children[0].type, 'text');
  assert.equal(s.children[0].raw, body);
  assert.equal(first(doc, 'style').children[0].raw, 'a>b{}<!-- x -->');
  assert.deepEqual([...RAW_TEXT], ['script', 'style']);
  assert.deepEqual([...RCDATA], ['title', 'textarea']);
  assert.ok(VOID.has('img') && VOID.has('br'));
});

test('title and textarea hold one text child', () => {
  const doc = parseHtml('<title>a <b> &amp; c</title><textarea><p>x</textarea>');
  assert.equal(first(doc, 'title').children.length, 1);
  assert.equal(first(doc, 'title').children[0].raw, 'a <b> &amp; c');
  assert.equal(first(doc, 'textarea').children[0].raw, '<p>x');
});

test('void and svg self-closing', () => {
  const src = '<img src=x alt="y"><svg><path d="M0"/></svg>';
  const doc = parseHtml(src);
  const img = first(doc, 'img');
  assert.equal(img.children.length, 0);
  assert.equal(img.closeStart, img.openEnd);
  assert.equal(img.end, img.openEnd);
  const path = first(doc, 'path');
  assert.equal(path.selfClosing, true);
  assert.equal(path.closeStart, path.end);
  assert.equal(path.end, path.openEnd);
  assert.equal(first(doc, 'svg').selfClosing, false);
});

test('unclosed element throws with its line', () => {
  assert.throws(() => parseHtml('<div>\n<p>one\n</div>'), (e) => e instanceof HtmlError && e instanceof Error && e.line === 2 && e.message.includes('<p>'));
  assert.throws(() => parseHtml('<ul>\n<li>a\n<li>b</ul>'), (e) => e instanceof HtmlError && e.line === 3 && e.message.includes('<li>'));
  assert.throws(() => parseHtml('<div>\n\n<p>x'), (e) => e instanceof HtmlError && e.line === 3);
});

test('a self-closed div outside svg throws', () => {
  assert.throws(() => parseHtml('<div/>'), HtmlError);
  assert.throws(() => parseHtml('<svg><g/></svg><div/>'), HtmlError);
});

test('a stray closing tag throws', () => {
  assert.throws(() => parseHtml('</span>'), (e) => e instanceof HtmlError && e.line === 1);
  assert.throws(() => parseHtml('<b>x</i></b>'), HtmlError);
});

test('attributes in all four forms', () => {
  const src = '<a href=x title=\'t\' data-q="v" hidden>';
  const a = first(parseHtml(src + '</a>'), 'a');
  assert.deepEqual(a.attrs.map((x) => x.value), ['x', 't', 'v', '']);
  const [href, title, q, hidden] = a.attrs;
  assert.equal(hidden.valueStart, -1);
  assert.equal(hidden.valueEnd, -1);
  assert.equal(src.slice(href.valueStart, href.valueEnd), 'x');
  assert.equal(src.slice(title.valueStart, title.valueEnd), 't');
  assert.equal(src.slice(q.start, q.end), 'data-q="v"');
  assert.equal(q.raw, 'data-q="v"');
  assert.equal(src.slice(hidden.start, hidden.end), 'hidden');
});

test('attribute names lower-case, > inside quotes, entities decoded', () => {
  const src = '<a Data-X="a > b &amp; c" title="">x</a>';
  const a = first(parseHtml(src), 'a');
  assert.equal(a.attrs[0].name, 'data-x');
  assert.equal(a.attrs[0].value, 'a > b & c');
  assert.equal(a.attrs[1].value, '');
  assert.equal(a.attrs[1].valueStart, a.attrs[1].valueEnd);
  assert.notEqual(a.attrs[1].valueStart, -1);
  assert.equal(a.openEnd, src.indexOf('>x') + 1);
});

test('comments and doctype keep their raw text', () => {
  const src = '<!DOCTYPE html><!-- section:hero --><p>a</p>';
  const doc = parseHtml(src);
  assert.equal(doc.children[0].type, 'doctype');
  assert.equal(doc.children[0].raw, '<!DOCTYPE html>');
  assert.equal(doc.children[1].type, 'comment');
  assert.equal(doc.children[1].raw, '<!-- section:hero -->');
  assert.equal(src.slice(doc.children[1].start, doc.children[1].end), '<!-- section:hero -->');
  assert.throws(() => parseHtml('<!-- never ends'), HtmlError);
});

test('text keeps stray < and its raw slice', () => {
  const src = '<p>a < b &amp; c</p>';
  const p = first(parseHtml(src), 'p');
  assert.equal(p.children.length, 1);
  assert.equal(p.children[0].raw, 'a < b &amp; c');
  assert.equal(p.children[0].start, 3);
});

test('real page pieces: svg, template, noscript, mixed case', () => {
  const src = '<svg viewBox="0 0 1 1"><g><circle r="1"/></g><title>t</title></svg><template><p>x</p></template><noscript><img src=a></noscript><br/>';
  const doc = parseHtml(src);
  assert.equal(first(doc, 'template').children[0].name, 'p');
  assert.equal(first(doc, 'noscript').children[0].name, 'img');
  assert.equal(first(doc, 'svg').attrs[0].name, 'viewbox');
  assert.equal(first(doc, 'br').selfClosing, true);
});

test('walk is depth first in document order', () => {
  const doc = parseHtml('<a><b>x</b><c></c></a>t');
  const seen = [];
  walk(doc, (n) => seen.push(n.type === 'element' ? n.name : n.type));
  assert.deepEqual(seen, ['doc', 'a', 'b', 'text', 'c', 'text']);
});

test('lineOf is 1-based', () => {
  const src = 'a\nb\nc';
  assert.equal(lineOf(src, 0), 1);
  assert.equal(lineOf(src, 2), 2);
  assert.equal(lineOf(src, 4), 3);
});

test('entities decode and escape', () => {
  assert.equal(decodeEntities('&amp;&lt;&#39;&#x41;'), "&<'A");
  assert.equal(decodeEntities('&nbsp;&mdash;&bogus;&'), ' —&bogus;&');
  assert.equal(escapeText('a & b < c > d "q"'), 'a &amp; b &lt; c &gt; d "q"');
  assert.equal(escapeAttr('a & "b" < c > d'), 'a &amp; &quot;b&quot; &lt; c > d');
});
