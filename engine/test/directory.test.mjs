// scripts/build-directory.mjs writes the edition for Claude's plugin directory, named `madewithtailor`.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NAME, build, problems, rename } from '../../scripts/build-directory.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'tailor-directory-'));
after(() => rmSync(scratch, { recursive: true, force: true }));
const dir = join(scratch, 'edition');
const found = build(ROOT, dir);
const read = f => readFileSync(join(dir, f), 'utf8');

test('the edition builds with no problems and holds only what a run needs', () => {
  assert.deepEqual(found, []);
  assert.deepEqual(readdirSync(dir).sort(), ['.claude-plugin', 'LICENSE', 'README.md', 'agents', 'engine', 'playbook', 'skills']);
  assert.deepEqual(readdirSync(join(dir, '.claude-plugin')).sort(), ['icon.png', 'plugin.json']);
  assert.deepEqual(readdirSync(join(dir, 'engine')).sort(), ['kit', 'tools']);
  for (const f of ['install.mjs', 'scrub.mjs']) assert.ok(!existsSync(join(dir, 'engine/tools', f)), f);
});

test('only the name changes in the manifest', () => {
  const ours = JSON.parse(readFileSync(join(ROOT, '.claude-plugin/plugin.json'), 'utf8'));
  assert.deepEqual(JSON.parse(read('.claude-plugin/plugin.json')), { ...ours, name: NAME });
  assert.equal(ours.displayName, 'Tailor');
});

test('commands and agents get the new prefix, in the tools too; the brand and the tailor shop do not', () => {
  assert.equal(rename('`/tailor:design`, tailor:builder, `tailor:*`'), '`/madewithtailor:design`, madewithtailor:builder, `madewithtailor:*`');
  for (const same of ['Tailor: a plugin', 'https://github.com/LogicHuddle/tailor', "  tailor: { t: [0] }", '/* tailor-kit stops v1 */', '/madewithtailor:design', 'my-tailor:x'])
    assert.equal(rename(same), same);
  assert.match(read('engine/tools/state.mjs'), /use \/madewithtailor:studio/);
  assert.match(read('playbook/motion/examples/chapters.js'), /^ {2}tailor: \{/m);
});

test('each thing the directory refuses, and each missing file, is reported', () => {
  const bad = join(scratch, 'bad'), put = (f, text) => { mkdirSync(join(bad, f, '..'), { recursive: true }); writeFileSync(join(bad, f), text); };
  put('a.md', 'run /tailor:design'); put('b.mjs', '#!/usr/bin/env node\n'); put('c.md', 'x'.repeat(256 * 1024 + 1));
  put('d.md', 'read ${CLAUDE_PLUGIN_ROOT}/skills/none.md, then node "$T/none.mjs" and scrub.mjs');
  put('engine/tools/e.mjs', "import { x } from './lib/none.mjs';\n");
  symlinkSync(join(bad, 'a.md'), join(bad, 'f.md'));
  const list = problems(bad).join('\n');
  for (const re of [/a\.md:1: a leftover tailor: prefix/, /b\.mjs: starts with #!/, /c\.md: 257 KiB/, /needs skills\/none\.md/, /needs engine\/tools\/none\.mjs/,
    /names scrub\.mjs/, /imports engine\/tools\/lib\/none\.mjs/, /f\.md: a symlink/, /README\.md: missing/]) assert.match(list, re);
});

test('the README lists the new commands and no install command', () => {
  const r = read('README.md');
  for (const s of readdirSync(join(ROOT, 'skills'))) assert.ok(r.includes(`/${NAME}:${s}`), s);
  assert.doesNotMatch(r, /npx |npm install|plugin install|marketplace add|curl /);
  for (const [, url] of r.matchAll(/\]\(([^)]+)\)/g)) assert.match(url, /^https:\/\//);
});

// One `key: value` a line. A value that holds a colon, #, bracket or quote is in double quotes, so every YAML reader agrees.
test('skill and agent front matter is plain, quoted YAML', () => {
  const files = [...readdirSync(join(ROOT, 'skills')).map(s => `skills/${s}/SKILL.md`), ...readdirSync(join(ROOT, 'agents')).map(a => `agents/${a}`)];
  for (const f of files) {
    const head = readFileSync(join(ROOT, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    assert.ok(head, `${f} has no front matter`);
    for (const line of head.split('\n')) {
      const [, key, value] = line.match(/^([\w-]+): (.+)$/) ?? [];
      assert.ok(key, `${f}: ${line.slice(0, 60)}`);
      if (value.startsWith('"')) assert.doesNotThrow(() => JSON.parse(value), `${f}: ${key}`);
      else assert.doesNotMatch(value, /[:#[\]{}"'`&*!|>%@]/, `${f}: ${key} needs double quotes`);
    }
    if (f.startsWith('skills/')) assert.match(head, /^argument-hint: "/m, f);
  }
});
