#!/usr/bin/env node
// Lists which recorded repeats (playbook/REPEATS.md) past runs found again, and new candidate repeats.
//
//   node engine/tools/repeats.mjs <folder…>              recorded repeats seen again, then candidates
//   node engine/tools/repeats.mjs <folder…> --site <s>   only the recorded repeats that site's polish rounds found
//   --cards                                              also take candidates from choices/critique.md
//   --repeats <file>                                     read the recorded repeats from this file (default: playbook/REPEATS.md)
//   node engine/tools/repeats.mjs --site <s>             the same, folders = the site itself
//
// A run is a site folder (the one holding check/ or choices/). A finding is a line `N. P0-P3 …` (or
// `N. | P2 | …`) in check/round-*/*.md, check/plan-critique.md or choices/critique.md. A finding that matches
// no recorded entry is grouped by the first playbook file it cites (none cited: only counted); a group seen in two or
// more runs is a candidate. With --site, only the polish rounds (check/round-*/*.md) count as holes: a fault caught in a
// card or plan critique means the catch worked. Writes nothing. Exits 2 on bad arguments.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMain } from './lib/cli.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPEATS_MD = join(HERE, '../../playbook/REPEATS.md');
const FINDING = /^\d+\.\s+(?:\|\s*)?P[0-3]\b/;
const CITE = /\b[A-Z]+\.md(?:\s+#\d+)?|\bsections\/\d+|\bs\d+\b|\bmotion\/[\w-]+\.md/;

// Entries `### R<n>. <title>` with a `- match: \`regex\`` line (case-insensitive). A bad regex is skipped, noted in `skipped`.
export function readRepeats(md, skipped = []) {
  const out = [];
  for (const block of md.split(/^### /m).slice(1)) {
    const head = block.match(/^(R\d+)\.\s*(.+)/);
    const m = block.match(/^- match:\s*`([^`]+)`/m);
    if (!head || !m) continue;
    const cb = block.match(/^- caught by:\s*(.+)/m);
    try { out.push({ id: head[1], title: head[2].trim(), match: new RegExp(m[1], 'i'), caughtBy: cb ? cb[1].trim() : '' }); }
    catch (e) { skipped.push(`${head[1]}: bad regex (${e.message})`); console.error(`repeats: skipped ${head[1]}, bad regex`); }
  }
  return out;
}

function walk(dir, hit, out) {
  let ents; try { ents = readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of ents) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, hit, out); else hit(p, e.name, dir, out);
  }
}

// The run folder of a critique file: the directory above its `check` or `choices` folder.
function runOf(file) {
  const parts = file.split('/');
  for (let i = parts.length - 2; i >= 0; i--) if (parts[i] === 'check' || parts[i] === 'choices') return parts.slice(0, i).join('/') || '/';
  return dirname(file);
}

export function critiqueFiles(folder) {
  const out = [];
  walk(resolve(folder), (p, name) => {
    const rel = p.split('/');
    const parent = rel[rel.length - 2], grand = rel[rel.length - 3];
    const ok = (grand === 'check' || (parent && /^round-/.test(parent) && rel[rel.length - 3] === 'check')) && /^round-/.test(parent) && name.endsWith('.md')
      || (parent === 'check' && name === 'plan-critique.md')
      || (parent === 'choices' && name === 'critique.md');
    if (ok) out.push(p);
  }, out);
  return out;
}

export function findings(folder) {
  const out = [];
  for (const file of critiqueFiles(folder))
    for (const line of readFileSync(file, 'utf8').split('\n'))
      if (FINDING.test(line)) out.push({ run: runOf(file), file, text: line.trim(), round: /^round-/.test(file.split('/').slice(-2)[0]), card: /\/choices\/critique\.md$/.test(file) });
  return out;
}

export function group(list, repeats, { cards = false } = {}) {
  const matched = new Map(), counts = new Map(), by = new Map();
  let uncited = 0;
  for (const f of list) {
    const r = repeats.find(r => r.match.test(f.text));
    if (r) { if (!matched.has(r.id)) matched.set(r.id, new Set()); matched.get(r.id).add(f.run); counts.set(r.id, (counts.get(r.id) ?? 0) + 1); continue; }
    if (f.card && !cards) continue;
    const cite = f.text.match(CITE)?.[0];
    if (!cite) { uncited++; continue; }
    const key = cite.replace(/\s+/g, ' ');
    if (!by.has(key)) by.set(key, { key, runs: new Set(), examples: [] });
    const g = by.get(key); g.runs.add(f.run); if (g.examples.length < 2) g.examples.push(f.text);
  }
  const candidates = [...by.values()].filter(g => g.runs.size >= 2).sort((a, b) => b.runs.size - a.runs.size);
  return { matched, counts, candidates, uncited };
}

function main(argv) {
  const folders = []; let site = null, cards = false, repeatsFile = REPEATS_MD;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--site') { site = argv[++i]; if (!site) return usage(); }
    else if (argv[i] === '--cards') cards = true;
    else if (argv[i] === '--repeats') { repeatsFile = argv[++i]; if (!repeatsFile) return usage(); }
    else if (argv[i].startsWith('-')) return usage();
    else folders.push(argv[i]);
  }
  if (!folders.length && !site) return usage();
  const repeats = readRepeats(readFileSync(repeatsFile, 'utf8'));
  const dirs = site ? [site] : folders;
  for (const d of dirs) if (!existsSync(d) || !statSync(d).isDirectory()) { console.error(`repeats: not a folder: ${d}`); return 2; }
  const list = dirs.flatMap(findings);
  if (!list.length) { console.log('no critique files found'); return 0; }
  const { matched, counts, candidates, uncited } = group(site ? list.filter(f => f.round) : list, repeats, { cards });
  if (site) {
    const hit = repeats.filter(r => matched.has(r.id));
    if (!hit.length) console.log('no recorded repeats found');
    for (const r of hit) { const n = counts.get(r.id); console.log(`a hole: ${r.id} ${r.title} (${n} finding${n === 1 ? '' : 's'}), caught by ${r.caughtBy}`); }
    return 0;
  }
  const runs = new Set(list.map(f => f.run));
  console.log(`${list.length} findings in ${runs.size} runs`);
  console.log('\nRecorded repeats seen again:');
  for (const r of repeats) console.log(`  ${r.id} ${r.title}: ${matched.get(r.id)?.size ?? 0} runs`);
  console.log('\nCandidates (unmatched, in 2 or more runs):');
  if (!candidates.length) console.log('  none');
  for (const c of candidates) {
    console.log(`  ${c.key}: ${c.runs.size} runs`);
    for (const e of c.examples) console.log(`    ${e.length > 160 ? e.slice(0, 157) + '...' : e}`);
  }
  console.log(`\n${uncited} unmatched findings cite no playbook file`);
  return 0;
}
function usage() { console.error('usage: repeats.mjs <folder…> [--cards] [--repeats <file>] [--site <site>]  |  repeats.mjs --site <site>'); return 2; }

if (isMain(import.meta.url, process.argv[1])) process.exitCode = main(process.argv.slice(2));
