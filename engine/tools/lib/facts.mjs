// facts.json v2: every fact is found (with a source), sample (idea mode only) or missing.
// Design may be made up. Facts about a real business never are.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const MODES = ['real', 'thin', 'idea'];
export const STATUSES = ['found', 'sample', 'missing'];
const LEGACY = { verified: 'found', client: 'found', guessed: 'found' };
const norm = s => s.replace(/,/g, '').replace(/₹/g, '');
const numbersIn = s => norm(s).match(/\d+(?:\.\d+)?/g) || [];

// Reads and validates siteDir/facts.json. Throws if the file cannot be read or is not JSON.
// Returns { mode, facts, gaps, samples, guessed, problems, warnings, raw }.
// Problems fail the check. Warnings do not.
export function loadFacts(siteDir) {
  const raw = JSON.parse(readFileSync(join(siteDir, 'facts.json'), 'utf8'));
  const problems = [], warnings = [], guessed = [];
  let mode = raw.mode ?? 'real';
  if (!MODES.includes(mode)) { problems.push(`facts: unknown mode '${mode}' (want real, thin or idea)`); mode = 'real'; }
  let legacy = false;
  const facts = [];
  for (const [i, f] of (Array.isArray(raw.facts) ? raw.facts : []).entries()) {
    const label = f && f.id ? `'${f.id}'` : `#${i + 1}`;
    if (!f || typeof f !== 'object') { problems.push(`facts: fact ${label} is not an object`); continue; }
    let status = f.status;
    if (status in LEGACY) {
      legacy = true;
      if (status === 'guessed') guessed.push({ id: f.id, text: f.text });
      status = LEGACY[status];
    }
    if (!f.id) problems.push(`facts: fact ${label} has no id`);
    if (!f.text) problems.push(`facts: fact ${label} has no text`);
    if (!STATUSES.includes(status)) problems.push(`facts: fact ${label} has unknown status '${f.status}' (want found, sample or missing)`);
    else if (status === 'found' && !f.source) problems.push(`facts: found fact ${label} has no source`);
    else if (status === 'sample' && mode !== 'idea') problems.push(`facts: sample fact ${label} in ${mode} mode (samples are for idea mode only)`);
    facts.push({ ...f, status });
  }
  if (legacy) warnings.push("facts: facts.json uses the old status words (verified, client, guessed); write found, sample or missing");
  const pick = s => facts.filter(f => f.status === s).map(({ id, text }) => ({ id, text }));
  return { mode, facts, gaps: pick('missing'), samples: pick('sample'), guessed, problems, warnings, raw };
}

// The number strings the page may show: found facts, sample facts (idea mode), the rest of facts.json
// (contact, brand, and so on) and allowed_numbers. A fact's text and its note count; its id and source do not. Never missing facts. Takes what loadFacts returns.
export function numbersAllowed(loaded) {
  const { facts: _drop, allowed_numbers, ...rest } = loaded.raw ?? {};
  const out = new Set(numbersIn(JSON.stringify(rest)));
  for (const f of loaded.facts) {
    if (f.status === 'found' || (f.status === 'sample' && loaded.mode === 'idea')) numbersIn(`${f.text ?? ''} ${f.note ?? ''}`).forEach(n => out.add(n));
  }
  for (const n of allowed_numbers || []) out.add(norm(String(n)));
  return out;
}
