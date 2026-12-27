import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadTerms, scanFiles } from '../tools/scrub.mjs';

const CLI = join(dirname(fileURLToPath(import.meta.url)), '../tools/scrub.mjs');
const TERM = 'zzq-banned-term';

function tree(files) {
  const root = mkdtempSync(join(tmpdir(), 'scrub-'));
  for (const [p, body] of Object.entries(files)) {
    mkdirSync(dirname(join(root, p)), { recursive: true });
    writeFileSync(join(root, p), body);
  }
  return root;
}
function termsFile(body) {
  const d = mkdtempSync(join(tmpdir(), 'scrub-terms-'));
  const f = join(d, 'terms.txt');
  writeFileSync(f, body);
  return f;
}
const cli = (args, env) => spawnSync(process.execPath, [CLI, ...args], {
  encoding: 'utf8', env: { PATH: process.env.PATH, ...env },
});

test('a banned term is found, case-insensitively, with path:line', () => {
  const root = tree({ 'a/b.md': `fine\nsee ZZQ-Banned-Term here\n`, 'c.md': 'ok' });
  const hits = scanFiles(root, ['a/b.md', 'c.md'], [TERM]);
  assert.deepEqual(hits, [{ path: 'a/b.md', line: 2, term: TERM }]);
  rmSync(root, { recursive: true });
});

test('a clean tree has no hits', () => {
  const root = tree({ 'a.md': 'nothing here' });
  assert.deepEqual(scanFiles(root, ['a.md'], [TERM]), []);
  rmSync(root, { recursive: true });
});

test('loadTerms ignores blanks and comments; throws when missing, absent or empty', () => {
  assert.deepEqual(loadTerms(termsFile(`# c\n\n${TERM}\n  other-nonsense  \n`)), [TERM, 'other-nonsense']);
  assert.throws(() => loadTerms(undefined), /TAILOR_BANNED_TERMS_FILE/);
  assert.throws(() => loadTerms('/nonexistent/terms.txt'), /not found|exist/i);
  assert.throws(() => loadTerms(termsFile('# only a comment\n\n')), /no terms/i);
});

test('CLI fails loudly with no env var, a missing file, or an empty file', () => {
  for (const env of [{}, { TAILOR_BANNED_TERMS_FILE: '/nonexistent/x.txt' }, { TAILOR_BANNED_TERMS_FILE: termsFile('# nothing\n') }]) {
    const r = cli([], env);
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /scrub/i);
  }
});

test('CLI --root with a file list: match exits 1 and prints path:line: term; clean exits 0', () => {
  const dirty = tree({ 'x.md': `a\n${TERM}\n` });
  const clean = tree({ 'x.md': 'a\n' });
  const env = { TAILOR_BANNED_TERMS_FILE: termsFile(`${TERM}\n`) };
  const r1 = cli(['--root', dirty, 'x.md'], env);
  assert.equal(r1.status, 1);
  assert.match(r1.stdout + r1.stderr, new RegExp(`x\\.md:2: ${TERM}`));
  const r2 = cli(['--root', clean, 'x.md'], env);
  assert.equal(r2.status, 0);
  rmSync(dirty, { recursive: true }); rmSync(clean, { recursive: true });
});

test('CLI fails when npm pack lists no files: a release gate never passes with nothing checked', () => {
  const bin = mkdtempSync(join(tmpdir(), 'scrub-npm-'));
  writeFileSync(join(bin, 'npm'), '#!/bin/sh\necho \'[{"files":[]}]\'\n', { mode: 0o755 });
  const root = tree({ 'package.json': '{}' });
  const r = cli(['--root', root], { PATH: `${bin}:${process.env.PATH}`, TAILOR_BANNED_TERMS_FILE: termsFile(`${TERM}\n`) });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /scrub: FAILED, nothing was checked/);
  assert.doesNotMatch(r.stdout, /clean/);
  rmSync(bin, { recursive: true }); rmSync(root, { recursive: true });
});

function gitRepo(files) {
  const root = tree(files);
  const git = (...a) => execFileSync('git', a, { cwd: root, stdio: 'ignore' });
  git('init', '-q');
  return { root, git };
}
const GIT_ID = ['-c', 'user.name=t', '-c', 'user.email=t@example.com'];

test('--repo scans tracked and untracked files, and skips ignored ones', () => {
  const { root, git } = gitRepo({ '.gitignore': 'ignored.md\n', 'tracked.md': 'alpha-term\n' });
  git('add', '.gitignore', 'tracked.md');
  git(...GIT_ID, 'commit', '-q', '-m', 'x');
  writeFileSync(join(root, 'untracked.md'), 'alpha-term\n');
  writeFileSync(join(root, 'ignored.md'), 'alpha-term\n');
  const r = cli(['--repo', '--root', root], { TAILOR_BANNED_TERMS_FILE: termsFile('alpha-term\n') });
  assert.equal(r.status, 1);
  const lines = r.stdout.trim().split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines.some(l => l.startsWith('tracked.md:1')) && lines.some(l => l.startsWith('untracked.md:1')));
  assert.ok(!r.stdout.includes('ignored.md'));
  rmSync(root, { recursive: true });
});

test('--repo skips a tracked file deleted on disk', () => {
  const { root, git } = gitRepo({ 'gone.md': 'hello\n', 'kept.md': 'hi\n' });
  git('add', '.');
  git(...GIT_ID, 'commit', '-q', '-m', 'x');
  unlinkSync(join(root, 'gone.md'));
  const r = cli(['--repo', '--root', root], { TAILOR_BANNED_TERMS_FILE: termsFile('alpha-term\n') });
  assert.equal(r.status, 0);
  rmSync(root, { recursive: true });
});

test('--repo with a clean tree exits 0 and prints clean', () => {
  const { root } = gitRepo({ 'a.md': 'nothing\n' });
  const r = cli(['--repo', '--root', root], { TAILOR_BANNED_TERMS_FILE: termsFile('alpha-term\n') });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /clean/);
  rmSync(root, { recursive: true });
});

test('a one-word term matches whole words only', () => {
  const root = tree({ 'a.md': 'backstage\nstages\nthe stage\n' });
  assert.deepEqual(scanFiles(root, ['a.md'], ['stage']), [{ path: 'a.md', line: 3, term: 'stage' }]);
  rmSync(root, { recursive: true });
});

test('a multi-word or hyphenated term still matches as a substring', () => {
  const root = tree({ 'a.md': 'xalpha-termx\n' });
  assert.equal(scanFiles(root, ['a.md'], ['alpha-term']).length, 1);
  rmSync(root, { recursive: true });
});

test('a marked credit line may name a source, in README.md and playbook/SOURCES.md only', () => {
  const line = `thanks to ${TERM} <!-- scrub:credit -->\n`;
  const root = tree({ 'README.md': `${line}${TERM}\n`, 'playbook/SOURCES.md': line, 'playbook/other.md': line, 'docs/README.md': line });
  const hits = scanFiles(root, ['README.md', 'playbook/SOURCES.md', 'playbook/other.md', 'docs/README.md'], [TERM]);
  assert.deepEqual(hits.map(h => `${h.path}:${h.line}`).sort(), ['README.md:2', 'docs/README.md:1', 'playbook/other.md:1']);
  rmSync(root, { recursive: true });
});

test('--repo skips a nested repository instead of crashing on it', () => {
  const { root } = gitRepo({ 'a.md': 'nothing\n' });
  mkdirSync(join(root, 'inner'));
  writeFileSync(join(root, 'inner', 'b.md'), 'nothing\n');
  execFileSync('git', ['init', '-q'], { cwd: join(root, 'inner') });
  execFileSync('git', ['add', '-A'], { cwd: join(root, 'inner') });
  execFileSync('git', [...GIT_ID, 'commit', '-qm', 'x'], { cwd: join(root, 'inner') });
  const r = cli(['--repo', '--root', root], { TAILOR_BANNED_TERMS_FILE: termsFile('alpha-term\n') });
  assert.equal(r.status, 0, r.stderr);
  rmSync(root, { recursive: true });
});
