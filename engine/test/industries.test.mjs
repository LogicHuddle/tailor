import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The shape of playbook/industries/: every site type is a `## ` section with the five labels,
// INDEX.md lists every type under the file it lives in, and no file links a site.
const DIR = fileURLToPath(new URL('../../playbook/industries/', import.meta.url));
const LABELS = ['**Visitors ask:**', '**Keep:**', '**Familiar motion:**', '**Rut looks:**', '**Likely failure:**'];

// Reading the folder throws if it is missing, so a missing folder fails every test.
const groups = () => readdirSync(DIR).filter(n => n.endsWith('.md') && n !== 'INDEX.md').sort();
const read = name => readFileSync(join(DIR, name), 'utf8');

// Splits a file on `## ` headings at the start of a line: [{ title, body }].
const sections = text =>
  text.split(/^## /m).slice(1).map(part => {
    const nl = part.indexOf('\n');
    return { title: (nl < 0 ? part : part.slice(0, nl)).trim(), body: nl < 0 ? '' : part.slice(nl + 1) };
  });

// INDEX.md: a `## \`file.md\`` heading per group, then one `- <site type>` bullet per type.
const indexed = () => {
  const map = new Map();
  for (const { title, body } of sections(read('INDEX.md'))) {
    const file = title.replace(/`/g, '').trim();
    const types = body.split('\n').filter(l => /^- /.test(l)).map(l => l.slice(2).trim());
    map.set(file, types);
  }
  return map;
};

test('industries: the folder has group files', () => {
  assert.ok(groups().length > 0, 'playbook/industries/ has no group files');
});

test('industries: every section has the five labels, each once and non-empty', () => {
  for (const file of groups()) {
    const secs = sections(read(file));
    assert.ok(secs.length > 0, `${file}: no ## sections`);
    for (const { title, body } of secs) {
      assert.ok(title, `${file}: a ## heading is empty`);
      for (const label of LABELS) {
        const lines = body.split('\n').filter(l => l.startsWith(label));
        assert.equal(lines.length, 1, `${file} / ${title}: ${label} should appear once at the start of a line`);
        assert.ok(lines[0].slice(label.length).trim().length > 0, `${file} / ${title}: ${label} is empty`);
      }
    }
  }
});

test('industries: INDEX.md lists every type with its file, and every listed type has a section', () => {
  const map = indexed();
  for (const file of groups()) assert.ok(map.has(file), `INDEX.md does not list ${file}`);
  for (const [file, types] of map) {
    assert.ok(groups().includes(file), `INDEX.md lists ${file}, which is not in the folder`);
    assert.ok(types.length > 0, `INDEX.md lists no types under ${file}`);
    const titles = sections(read(file)).map(s => s.title);
    for (const type of types) assert.ok(titles.includes(type), `INDEX.md lists "${type}" under ${file}, which has no such section`);
    for (const title of titles) assert.ok(types.includes(title), `${file}: "${title}" is not listed in INDEX.md`);
  }
});

test('industries: no file links a site', () => {
  for (const file of [...groups(), 'INDEX.md']) {
    const body = read(file);
    assert.ok(!/https?:\/\//.test(body), `${file}: describe patterns, never link a site`);
  }
});
