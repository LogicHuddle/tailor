import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The shape of playbook/studies/: every study is listed in INDEX.md, has the nine sections in order,
// links only to library files that exist, and has a title that starts with its ID.
const PLAYBOOK = fileURLToPath(new URL('../../playbook/', import.meta.url));
const STUDIES = join(PLAYBOOK, 'studies');
const NAME = /^s(\d{2})-[a-z0-9-]+\.md$/;
const SECTIONS = [
  '## 1. The idea',
  '## 2. How the parts fit',
  '## 3. Decisions',
  '## 4. Craft',
  '## 5. Phone',
  '## 6. Reduced motion',
  '## 7. Use it when / not when',
  "## 8. Don't take",
  '## 9. Library links',
];

// Reading the folder throws if it is missing, so a missing folder fails every test.
const studies = () => readdirSync(STUDIES).filter(n => n !== 'INDEX.md' && n !== 'README.md' && NAME.test(n)).sort();
const read = name => readFileSync(join(STUDIES, name), 'utf8');
// A heading counts only at the start of a line.
const headingAt = (text, heading) => {
  const m = new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[ \\t]*$`, 'm').exec(text);
  return m ? m.index : -1;
};

test('every study file is listed in INDEX.md and every listed study exists', () => {
  const index = readFileSync(join(STUDIES, 'INDEX.md'), 'utf8');
  // An entry is a list line that starts with the study's file name in backticks.
  const listed = [...index.matchAll(/^- `([^`\n]+)`/gm)].map(m => m[1]);
  assert.deepEqual([...new Set(listed)].sort(), studies());
  const misnamed = readdirSync(STUDIES).filter(n => n !== 'INDEX.md' && n !== 'README.md' && !NAME.test(n));
  assert.deepEqual(misnamed, [], 'every other file in studies/ is named sNN-<technique>.md');
});

test('each study has the nine sections in order', () => {
  for (const name of studies()) {
    const text = read(name);
    let last = -1;
    for (const heading of SECTIONS) {
      const at = headingAt(text, heading);
      assert.ok(at >= 0, `${name}: missing "${heading}"`);
      assert.ok(at > last, `${name}: "${heading}" is out of order`);
      last = at;
    }
  }
});

test('every library link in a study points to a file that exists', () => {
  for (const name of studies()) {
    const text = read(name);
    const links = text.slice(headingAt(text, SECTIONS[8]));
    for (const m of links.matchAll(/`[^`]*?((?:sections|motion|styles)\/[a-z0-9-]+\.md)[^`]*`/g))
      assert.ok(existsSync(join(PLAYBOOK, m[1])), `${name}: links to playbook/${m[1]}, which does not exist`);
  }
});

test('a study title starts with its ID', () => {
  for (const name of studies()) {
    const [, nn] = NAME.exec(name);
    const first = read(name).split('\n')[0];
    assert.match(first, new RegExp(`^# s${nn}: `), `${name}: title should start with "# s${nn}: "`);
  }
});
