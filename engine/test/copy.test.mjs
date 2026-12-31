import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCopy, copyProblems, contentOf, hasLabels, INLINE_TAGS, COPY_ATTRS } from '../tools/lib/copy.mjs';

const fixture = readFileSync(new URL('./fixtures/export/labelled/index.html', import.meta.url), 'utf8');
const good = readFileSync(new URL('./fixtures/check/good/index.html', import.meta.url), 'utf8');
const TITLE = 'Calm tools, made by hand';

// Replace one exact piece of the fixture, and fail loudly if it isn't there.
const swap = (from, to, src = fixture) => {
  assert.ok(src.includes(from), `fixture has ${from}`);
  return src.replace(from, to);
};

test('the fixture has no copy problems', () => {
  assert.deepEqual(copyProblems(fixture), []);
  assert.ok(hasLabels(fixture));
});

test('constants', () => {
  assert.deepEqual([...INLINE_TAGS], ['strong', 'em', 'b', 'i', 'a', 'br', 'span', 'small', 'sup', 'sub', 'abbr', 's', 'q', 'cite', 'time', 'code']);
  assert.deepEqual([...COPY_ATTRS], ['alt', 'aria-label', 'title', 'placeholder', 'content', 'value', 'href']);
});

test('sections come from the markers, in order', () => {
  const { sections } = readCopy(fixture);
  assert.deepEqual(sections.map((s) => s.id), ['nav', 'hero', 'know-how', 'footer']);
  for (const s of sections) {
    assert.equal(s.open.type, 'comment');
    assert.equal(s.close.type, 'comment');
    assert.ok(s.open.end <= s.close.start);
  }
});

test('contentOf nests keys', () => {
  const content = contentOf(readCopy(fixture).labels);
  assert.equal(content.hero.photo.alt, 'A dark cloth with a fine weave');
  assert.equal(content.hero.lede, 'We make <strong>small, quiet things</strong> for desk &amp; home.');
  assert.equal(content['know-how'].quote['1'], 'Start with the slow part.');
  assert.equal(content.site.title, 'Quiet Room: calm tools, made by hand');
  assert.equal(content.site.description, 'A small studio that makes calm tools for desk and home.');
  assert.deepEqual(content.hero.words, ['calm', '</script>-safe']);
  assert.equal(content.hero.buy_url, '#know-how');
  assert.deepEqual(content.nav, { label: 'Main', links: { work: 'Work', contact: 'Contact' } });
  assert.deepEqual(Object.keys(content), ['site', 'nav', 'hero', 'know-how', 'footer']);
});

test('labels carry their kind, section and attribute', () => {
  const { labels } = readCopy(fixture);
  const by = Object.fromEntries(labels.map((l) => [l.key, l]));
  assert.equal(by['hero.title'].kind, 'text');
  assert.equal(by['hero.title'].section, 'hero');
  assert.equal(by['hero.lede'].kind, 'html');
  assert.equal(by['hero.words'].kind, 'json');
  assert.equal(by['hero.photo.alt'].kind, 'attr');
  assert.equal(by['hero.photo.alt'].attr, 'alt');
  assert.equal(by['hero.photo.alt'].node.name, 'img');
  assert.equal(by['know-how.email_label'].attr, 'aria-label');
  assert.equal(by['site.skip'].section, 'site');
  assert.equal(by['site.title'].section, 'site');
  // document order
  assert.deepEqual(labels.slice(0, 3).map((l) => l.key), ['site.title', 'site.description', 'site.skip']);
});

test('text values are decoded', () => {
  const note = readCopy(fixture).labels.find((l) => l.key === 'know-how.note');
  assert.equal(note.kind, 'text');
  assert.equal(note.value, '{braces} < & "quotes"');
});

test('unlabelled text is found', () => {
  const src = swap(' data-copy="hero.title"', '');
  assert.deepEqual(copyProblems(src), [`copy: unlabelled text in section hero: "${TITLE}"`]);
});

test('long unlabelled text is cut at 40 characters', () => {
  const src = swap('<!-- /section:footer -->', '<!-- /section:footer -->\n<p>One two three four five six seven eight nine ten</p>');
  assert.deepEqual(copyProblems(src), ['copy: unlabelled text in the shell: "One two three four five six seven eight…"']);
});

test('unlabelled alt is found', () => {
  const problems = copyProblems(swap(' data-copy-alt="hero.photo.alt"', ''));
  assert.deepEqual(problems, ['copy: unlabelled text in section hero: attribute alt "A dark cloth with a fine weave"']);
});

test('data-copy on a void element is a problem', () => {
  const problems = copyProblems(swap(' data-copy-alt="hero.photo.alt"', ' data-copy-alt="hero.photo.alt" data-copy="hero.pic"'));
  assert.deepEqual(problems, ['copy: data-copy on a void element <img> (hero.pic): use data-copy-<attr>']);
  assert.ok(!readCopy(swap(' data-copy-alt="hero.photo.alt"', ' data-copy-alt="hero.photo.alt" data-copy="hero.pic"')).labels.some((l) => l.key === 'hero.pic'));
});

test('unlabelled meta description is found in the shell', () => {
  const problems = copyProblems(swap(' data-copy-content="site.description"', ''));
  assert.deepEqual(problems, ['copy: unlabelled text in the shell: attribute content "A small studio that makes calm tools for…"']);
});

test('digits, punctuation and data-check-skip are not copy', () => {
  const src = swap('<!-- /section:footer -->', '<!-- /section:footer -->\n<p>12:30 – 4.5%</p><p data-check-skip>Now <b>live</b></p>');
  assert.deepEqual(copyProblems(src), []);
});

test('duplicate key', () => {
  const src = swap('data-copy="know-how.title"', 'data-copy="know-how.note"');
  assert.deepEqual(copyProblems(src), ['copy: duplicate key know-how.note']);
});

test('bad key', () => {
  const src = swap('data-copy="hero.title"', 'data-copy="hero.Title"');
  assert.deepEqual(copyProblems(src), ['copy: bad key hero.Title (want <section>.<name>, lower case a-z 0-9 _)']);
  assert.deepEqual(copyProblems(swap('data-copy="hero.title"', 'data-copy="hero"')), ['copy: bad key hero (want <section>.<name>, lower case a-z 0-9 _)']);
});

test('key outside its section', () => {
  const src = swap('data-copy="hero.title"', 'data-copy="nav.x"');
  assert.deepEqual(copyProblems(src), ['copy: key nav.x is outside its section hero']);
});

test('a site key is allowed in a section', () => {
  assert.deepEqual(copyProblems(swap('data-copy="hero.title"', 'data-copy="site.name"')), []);
});

test('block markup', () => {
  const src = swap('<p data-copy="hero.lede">We make', '<p data-copy="hero.lede"><div>x</div>We make');
  assert.deepEqual(copyProblems(src), ['copy: block markup in hero.lede (div)']);
});

test('value and parent', () => {
  const src = swap('<h1 data-copy="hero.title">', '<h1 data-copy="hero.photo">');
  assert.deepEqual(copyProblems(src), ['copy: key hero.photo is both a value and a parent']);
});

test('bad JSON', () => {
  const src = swap('["calm","<\\/script>-safe"]', '["calm",]');
  assert.deepEqual(copyProblems(src), ['copy: bad JSON in hero.words']);
});

test('a label outside sections must be site.*', () => {
  const at = '<a class="skip"';
  assert.deepEqual(copyProblems(swap(at, '<p data-copy="hero.x">Hello there</p>\n' + at)), ['copy: key hero.x is outside every section (want site.<name>)']);
  assert.deepEqual(copyProblems(swap(at, '<p data-copy="site.x">Hello there</p>\n' + at)), []);
});

const SCRIPT_COPY = 'copy: copy in a script in section hero (words the page shows go in a data-copy-json block; a library or a large bundle goes in its own file, assets/<name>.js)';

test('a bundled library is flagged inside a section script and passes in its own file', () => {
  const at = "hero.classList.add('is-live');";
  const bundle = "console.error('THREE.WebGLProgram: Shader Error 0 while linking the program');";
  assert.deepEqual(copyProblems(swap(at, at + '\n    ' + bundle)), [SCRIPT_COPY]);
  assert.deepEqual(copyProblems(swap('<!-- /section:hero -->', '<script src="assets/scene.js"></script>\n<!-- /section:hero -->')), []);
});

test('a 3-word string literal in a section script is flagged', () => {
  const at = "hero.classList.add('is-live');";
  assert.deepEqual(copyProblems(swap(at, at + "\n    mark.title = 'Calm tools here';")), [SCRIPT_COPY]);
  assert.deepEqual(copyProblems(swap(at, at + '\n    mark.title = `Calm tools, made by hand`;')), [SCRIPT_COPY]);
  assert.deepEqual(copyProblems(swap(at, at + '\n    mark.title = "Calm tools";')), []);
  // comments and JSON blocks are not scripts with copy in them
  assert.deepEqual(copyProblems(swap(at, at + "\n    // don't add words here, they go in the JSON block")), []);
  assert.deepEqual(copyProblems(swap('["calm","<\\/script>-safe"]', '["calm and slow and still"]')), []);
});

test('hasLabels is false for an unlabelled site', () => {
  assert.equal(hasLabels(good), false);
});

test('section markers must open once and close', () => {
  const twice = swap('<!-- /section:footer -->', '<!-- /section:footer -->\n<!-- section:hero -->\n<!-- /section:hero -->');
  assert.deepEqual(copyProblems(twice), ['copy: section hero opened twice']);
  const open = swap('<!-- /section:footer -->', '');
  assert.deepEqual(copyProblems(open), ['copy: section footer not closed']);
});

test('problems come in document order', () => {
  let src = swap(' data-copy="nav.links.work"', '');
  src = swap(' data-copy="footer.note"', '', src);
  src = swap(' data-copy="hero.title"', '', src);
  assert.deepEqual(copyProblems(src), [
    'copy: unlabelled text in section nav: "Work"',
    `copy: unlabelled text in section hero: "${TITLE}"`,
    'copy: unlabelled text in section footer: "Write to us. We answer every letter."',
  ]);
});

test('an unclosed tag becomes a copy problem with its line', () => {
  const src = swap('<p data-copy="know-how.note">{braces} &lt; &amp; "quotes"</p>', '<p data-copy="know-how.note">{braces}');
  const line = src.slice(0, src.indexOf('<p data-copy="know-how.note">')).split('\n').length;
  let out;
  assert.doesNotThrow(() => { out = readCopy(src); });
  assert.equal(out.problems.length, 1);
  assert.match(out.problems[0], new RegExp(`^copy: .+ \\(line ${line}\\)$`));
  assert.deepEqual(out.labels, []);
});
