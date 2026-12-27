#!/usr/bin/env node
// Release gate: nothing written by others ships. Scans what `npm pack` would ship for banned terms.
//
//   TAILOR_BANNED_TERMS_FILE=/private/terms.txt node engine/tools/scrub.mjs
//   TAILOR_BANNED_TERMS_FILE=... node engine/tools/scrub.mjs --root <dir> <file> [<file>...]
//   TAILOR_BANNED_TERMS_FILE=... node engine/tools/scrub.mjs --repo [--root <dir>]
//
// --repo scans the working tree (tracked and untracked files that are not git-ignored) instead of
// what npm pack ships; run it before every commit. Folders that stay local (such as .feedback/)
// belong in .git/info/exclude so they are neither scanned nor committed.
//
// The terms file has one term per line; blank lines and # comments are ignored; matching is
// case-insensitive. A one-word term (no space, hyphen, dot or slash) matches whole words only;
// any other term matches as a substring. The file lives outside the repo and is never committed. With no variable,
// a missing file, or no terms, this exits non-zero: it never passes by default.
// An empty file list from npm pack is a setup problem too.
// A public credit may name a source: a line that ends with <!-- scrub:credit --> is not scanned, in
// README.md and playbook/SOURCES.md only. Everywhere else the marker does nothing.
// Prints each match as `path:line: term`. Exit 1 on any match, 2 on a setup problem, 0 when clean.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMain } from './lib/cli.mjs';

export function loadTerms(file) {
  if (!file) throw new Error('TAILOR_BANNED_TERMS_FILE is not set: the scrub check cannot run without a terms file');
  if (!existsSync(file)) throw new Error(`banned terms file not found: ${file}`);
  const terms = readFileSync(file, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
  if (!terms.length) throw new Error(`banned terms file has no terms: ${file}`);
  return terms;
}

// A one-word term matches whole words only ("stage" is not in "backstage"); others match as substrings.
function matcher(term) {
  const low = term.toLowerCase();
  if (/[\s\-./]/.test(low)) return s => s.includes(low);
  const re = new RegExp(`(?<![a-z0-9])${low.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z0-9])`, 'i');
  return s => re.test(s);
}

const CREDIT_FILES = new Set(['README.md', 'playbook/SOURCES.md']);
const CREDIT = '<!-- scrub:credit -->';

export function scanFiles(root, files, terms) {
  const matchers = terms.map(t => [t, matcher(t)]);
  const hits = [];
  for (const path of files) {
    const lines = readFileSync(join(root, path), 'utf8').toLowerCase().split('\n')
      .map(l => CREDIT_FILES.has(path) && l.trimEnd().endsWith(CREDIT) ? '' : l);
    matchers.forEach(([term, has]) => {
      // Also scan the path itself: a file name can carry a term.
      if (has(path.toLowerCase())) hits.push({ path, line: 0, term });
      lines.forEach((l, i) => { if (has(l)) hits.push({ path, line: i + 1, term }); });
    });
  }
  return hits.sort((a, b) => a.path.localeCompare(b.path) || a.line - b.line);
}

// The working tree: tracked and untracked files that are not ignored, minus any deleted on disk
// and nested repositories (git lists a worktree inside this folder as a directory).
export function repoFiles(root) {
  const out = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 });
  return [...new Set(out.split('\0').filter(Boolean))].filter(f => existsSync(join(root, f)) && statSync(join(root, f)).isFile());
}

// The files `npm pack --dry-run --json` would ship, plus package.json (always shipped).
export function packedFiles(root) {
  const out = execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 });
  return JSON.parse(out)[0].files.map(f => f.path);
}

function main(argv) {
  let root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
  const list = [];
  let repo = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--root') root = resolve(argv[++i]);
    else if (argv[i] === '--repo') repo = true;
    else list.push(argv[i]);
  }
  let terms;
  try { terms = loadTerms(process.env.TAILOR_BANNED_TERMS_FILE); }
  catch (e) {
    console.error(`scrub: FAILED, nothing was checked. ${e.message}`);
    return 2;
  }
  const files = list.length ? list : repo ? repoFiles(root) : packedFiles(root);
  if (!files.length) {
    console.error(`scrub: FAILED, nothing was checked. ${repo ? 'git listed no files' : 'npm pack listed no files'}.`);
    return 2;
  }
  const hits = scanFiles(root, files, terms);
  for (const h of hits) console.log(`${h.path}:${h.line}: ${h.term}`);
  if (hits.length) { console.error(`scrub: ${hits.length} match(es) in ${files.length} files. Do not release.`); return 1; }
  console.log(`scrub: clean (${files.length} files, ${terms.length} terms)`);
  return 0;
}

if (isMain(import.meta.url, process.argv[1])) process.exitCode = main(process.argv.slice(2));
