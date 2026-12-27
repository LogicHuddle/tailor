// Exports a finished, copy-labelled site to another format, with the copy in content/<section>.json.
//   node engine/tools/export.mjs <site> --format <html|astro|next>
// Writes <site>/export/<format>/, prints the folder and any notes. Exit 1 if the site can't be exported, 2 for bad arguments.
//   node engine/tools/export.mjs compare <site> --format <html|astro|next>
// Checks the source and the built export (html, astro: dist/; next: out/) over a local server and compares them.
// Prints PASS or FAIL with the failures and the gaps. Exit 0 on PASS, 1 on FAIL or when it isn't built, 2 for bad arguments.
//   node engine/tools/export.mjs node --format <html|astro|next>
// Says whether this Node can build that format, before anything is written. Exit 0 if it can, 1 if it is too old.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { isMain } from './lib/cli.mjs';
import { splitPage, ExportError } from './lib/export/split.mjs';
import { emptyOut } from './lib/export/common.mjs';
import { writeHtml } from './lib/export/html.mjs';
import { writeAstro } from './lib/export/astro.mjs';
import { writeNext } from './lib/export/next.mjs';
import { compareSite } from './lib/export/compare.mjs';

// format -> writer(page, out) -> {files, notes}. Each writer adds itself here.
export const WRITERS = { html: writeHtml, astro: writeAstro, next: writeNext };
export const FORMATS = ['html', 'astro', 'next'];

// The oldest Node that builds each format: Tailor's own floor, or what the pinned Astro / Next asks for if that is newer.
// Change it with ASTRO_VERSION and NEXT_VERSIONS (the `engines.node` in their package.json).
export const NODE_MIN = { html: '22.0.0', astro: '22.23.4', next: '22.0.0' };

// nodeProblem(format, version) -> null, or a line saying which Node the format needs.
export function nodeProblem(format, version = process.versions.node) {
  const want = NODE_MIN[format].split('.').map(Number), have = version.split('.').map((n) => parseInt(n, 10));
  const i = want.findIndex((n, k) => n !== have[k]);
  if (i < 0 || have[i] > want[i]) return null;
  return `${format} needs Node ${NODE_MIN[format]} or later, and this is ${version}: update Node, then export again`;
}

// exportSite(siteDir, format) -> {out, files (sorted, relative to out), notes}. Throws ExportError.
export function exportSite(siteDir, format) {
  if (format === 'single') throw new ExportError('format single is the one index.html: it has nothing to export');
  const write = Object.hasOwn(WRITERS, format) ? WRITERS[format] : null;
  if (!write) throw new ExportError(`unknown format ${format}: want ${Object.keys(WRITERS).join(', ')}`);
  const page = join(siteDir, 'index.html');
  if (!existsSync(page)) throw new ExportError(`no index.html in ${siteDir}: build the site first`);
  const split = splitPage(readFileSync(page, 'utf8'), siteDir);
  const out = join(siteDir, 'export', format);
  emptyOut(out);
  const { files, notes } = write(split, out);
  return { out, files: [...files].sort(), notes };
}

const USAGE = 'usage: node engine/tools/export.mjs [compare] <site> --format <html|astro|next>, or node --format <…>';

// parseArgs(argv) -> {command: 'export' | 'compare' | 'node', site, format}. Throws an Error with the usage on bad arguments.
export function parseArgs(argv) {
  const args = { command: 'export', site: null, format: null };
  if (argv[0] === 'compare' || (argv[0] === 'node' && argv[1] === '--format')) { args.command = argv[0]; argv = argv.slice(1); }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--format') {
      if (i + 1 >= argv.length) throw new Error(`--format needs a value\n${USAGE}`);
      args.format = argv[++i];
    } else if (a.startsWith('--')) throw new Error(`unknown flag: ${a}\n${USAGE}`);
    else if (args.site === null) args.site = a;
    else throw new Error(`one site at a time\n${USAGE}`);
  }
  if ((!args.site && args.command !== 'node') || !args.format) throw new Error(USAGE);
  if (!FORMATS.includes(args.format)) throw new Error(`--format must be one of ${FORMATS.join(', ')}\n${USAGE}`);
  return args;
}

// cli(argv) -> exit code (a promise of one for compare).
export function cli(argv) {
  let args;
  try { args = parseArgs(argv); } catch (e) { console.error(e.message); return 2; }
  if (args.command === 'node') {
    const problem = nodeProblem(args.format);
    console.log(problem ?? `Node ${process.versions.node} can build ${args.format}`);
    return problem ? 1 : 0;
  }
  if (args.command === 'compare') return compare(args);
  try {
    const { out, notes } = exportSite(resolve(args.site), args.format);
    console.log(out);
    for (const n of notes) console.log(`note: ${n}`);
    return 0;
  } catch (e) {
    if (!(e instanceof ExportError)) throw e;
    console.error(e.message);
    for (const item of e.items) console.error(`  - ${item}`);
    return 1;
  }
}

async function compare(args) {
  try {
    const r = await compareSite(resolve(args.site), args.format);
    console.log(r.pass ? 'PASS' : 'FAIL');
    for (const f of r.failures) console.log(`  x ${f}`);
    for (const g of r.gaps) console.log(`  gap: ${g}`);
    console.log(`  results: ${join(resolve(args.site), 'export', args.format, 'compare.json')}`);
    return r.pass ? 0 : 1;
  } catch (e) {
    if (!(e instanceof ExportError)) throw e;
    console.error(e.message);
    for (const item of e.items) console.error(`  - ${item}`);
    return 1;
  }
}

if (isMain(import.meta.url, process.argv[1])) {
  Promise.resolve(cli(process.argv.slice(2))).then(code => { process.exitCode = code; },
    e => { console.error(e.message); process.exitCode = 1; });
}
