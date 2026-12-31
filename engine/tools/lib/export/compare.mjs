// Proves a built export matches its source: check.mjs runs on both over a local server, then
// the kinds of problem and warning and the screenshots are compared.
//
//   compareSite(siteDir, format, {chrome}) -> {pass, failures, gaps, srcCheck, expCheck}
//
// Writes <site>/export/<format>/check-source/, check/ and compare.json.
import { copyFileSync, existsSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { check } from '../../check.mjs';
import { decodePng } from '../png.mjs';
import { ExportError } from './split.mjs';

// Starting values. Task 11 sets them from real exports.
export const PIXEL_TOLERANCE = 24;   // a pixel differs when any channel differs by more than this
export const MAX_DIFF_SHARE = 0.005; // a screenshot fails when more than this share of its pixels differ
export const SLOW_PHONE_GAP = 0.8;   // export fps under this share of the source's is a known gap

// Where each format's build writes the site.
export const BUILT = { html: 'dist', astro: 'dist', next: 'out' };
// Files check.mjs reads from the site folder besides index.html. They are lent to the built folder for the run.
const LENT = ['facts.json', 'design.json', 'choices.json'];

// The kind of a problem or warning: the text before the first number, trimmed, without a trailing ( : or ,
// A digit inside a word (a11y, h1) doesn't start a number, so 'a11y: 2 <h1> elements' is of kind 'a11y'.
export function kindOf(line) {
  const at = line.search(/(?<!\w)\d/);
  return (at < 0 ? line : line.slice(0, at)).trim().replace(/[\s(:,]+$/, '');
}

const isSlowPhone = line => kindOf(line).startsWith('slow phone');
// The fps a slow-phone line names: the number before "fps" (check.mjs's note starts with 390x844).
const fpsOf = r => {
  for (const line of [...r.problems, ...r.warnings, ...r.notes].filter(isSlowPhone)) {
    const m = line.match(/(\d+(?:\.\d+)?)\s*fps/);
    if (m) return Number(m[1]);
  }
  return null;
};

// compareResults(src, exp) -> {failures, gaps}. A problem kind in exp that src has no problem of, or a warning
// kind in exp that src has as neither, is a failure. Slow-phone fps more than 20% under the source's is a gap.
export function compareResults(src, exp) {
  const failures = [], gaps = [];
  // On a WebGL page check.mjs also lists the checks it did not repeat with WebGL on; those ran, on the fallback.
  const missed = r => (r.skipped ?? []).some(l => !(l.startsWith('with WebGL on:') && l.endsWith('(they ran on the fallback)')));
  if (missed(src) || missed(exp))
    failures.push(`browser checks skipped (${missed(src) ? 'source' : 'export'}): Chrome is needed to compare; set CHROME_PATH`);
  const kinds = list => new Set(list.filter(l => !isSlowPhone(l)).map(kindOf));
  const srcProblems = kinds(src.problems), srcAny = new Set([...srcProblems, ...kinds(src.warnings)]);
  const seen = new Set();
  const add = (line, known, what) => {
    const k = kindOf(line);
    if (isSlowPhone(line) || known.has(k) || seen.has(what + k)) return;
    seen.add(what + k);
    failures.push(`new ${what}: ${line}`);
  };
  for (const p of exp.problems) add(p, srcProblems, 'problem');
  for (const w of exp.warnings) add(w, srcAny, 'warning');
  const a = fpsOf(src), b = fpsOf(exp);
  if (a !== null && b === null) failures.push('slow phone: measured in the source, not in the export');
  else if (a !== null && b < SLOW_PHONE_GAP * a)
    gaps.push(`slow phone: ${b} fps in the export against ${a} fps in the source (more than ${Math.round((1 - SLOW_PHONE_GAP) * 100)}% under)`);
  return { failures, gaps };
}

// compareShots(srcDir, expDir, files, {tolerance, share}) -> failures. PNGs are compared pixel by pixel;
// any other file (flow.svg) only has to be on both sides.
export function compareShots(srcDir, expDir, files, { tolerance = PIXEL_TOLERANCE, share = MAX_DIFF_SHARE } = {}) {
  const failures = [];
  for (const f of files) {
    const a = join(srcDir, f), b = join(expDir, f);
    const has = p => existsSync(p) && statSync(p).isFile();
    if (!has(a) || !has(b)) { failures.push(`screenshot ${f}: missing in the ${has(a) ? 'export' : 'source'}`); continue; }
    if (!f.toLowerCase().endsWith('.png')) continue;
    const x = decodePng(readFileSync(a)), y = decodePng(readFileSync(b));
    if (x.width !== y.width || x.height !== y.height) {
      failures.push(`screenshot ${f}: ${x.width}x${x.height} in the source, ${y.width}x${y.height} in the export`);
      continue;
    }
    const n = x.width * x.height, ch = Math.min(x.channels, y.channels);
    let differ = 0;
    for (let i = 0; i < n; i++) {
      for (let c = 0; c < ch; c++) {
        if (Math.abs(x.data[i * x.channels + c] - y.data[i * y.channels + c]) > tolerance) { differ++; break; }
      }
    }
    if (differ / n > share)
      failures.push(`screenshot ${f}: ${(differ / n * 100).toFixed(2)}% of pixels differ (want at most ${share * 100}%)`);
  }
  return failures;
}

// compareSite(siteDir, format, {chrome}) runs check on the source and on the built export, both over
// a local server, compares them and writes export/<format>/compare.json.
export async function compareSite(siteDir, format, { chrome } = {}) {
  if (!Object.hasOwn(BUILT, format)) throw new ExportError(`unknown format ${format}: want ${Object.keys(BUILT).join(', ')}`);
  const site = resolve(siteDir), out = join(site, 'export', format), built = join(out, BUILT[format]);
  if (!existsSync(join(built, 'index.html'))) throw new ExportError('not built: run the build first', [`no ${join(built, 'index.html')}`]);
  const srcCheck = join(out, 'check-source'), expCheck = join(out, 'check');
  rmSync(srcCheck, { recursive: true, force: true });
  rmSync(expCheck, { recursive: true, force: true });
  const lent = [];
  let src, exp;
  try {
    for (const f of LENT) {
      if (!existsSync(join(site, f)) || existsSync(join(built, f))) continue;
      copyFileSync(join(site, f), join(built, f));
      lent.push(f);
    }
    src = await check(site, { outDir: srcCheck, serve: true, chrome });
    exp = await check(built, { outDir: expCheck, serve: true, chrome });
  } finally {
    for (const f of lent) rmSync(join(built, f), { force: true });
  }
  const { failures, gaps } = compareResults(src, exp);
  const shots = [...new Set([...src.screenshots, ...exp.screenshots])].sort();
  failures.push(...compareShots(srcCheck, expCheck, shots));
  const pass = failures.length === 0;
  writeFileSync(join(out, 'compare.json'), JSON.stringify({ pass, failures, gaps, srcCheck: 'check-source', expCheck: 'check' }, null, 2) + '\n');
  return { pass, failures, gaps, srcCheck, expCheck };
}
