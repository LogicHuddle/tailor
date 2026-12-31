// Writes the edition of Tailor for Claude's plugin directory to dist-directory/.
//
//   node scripts/build-directory.mjs
//
// The plugin here is called `tailor`. That name is taken in the directory, so its edition is `madewithtailor`: the
// same plugin with its commands and agents under the new prefix, and a README that lists everything it does on a
// computer. It holds only what a run needs. Nothing here is edited: every change is made in the copy.
// It is built in a new folder and checked there. Exit 1, with dist-directory/ left as it was, when a check fails.
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const NAME = 'madewithtailor';
const SHIPPED = ['.claude-plugin/plugin.json', '.claude-plugin/icon.png', 'skills', 'agents', 'playbook', 'engine/kit', 'engine/tools', 'LICENSE'];
// install.mjs adds the npm edition, and scrub.mjs guards our own releases. No run uses either.
const LEFT_OUT = ['engine/tools/install.mjs', 'engine/tools/scrub.mjs'];
const MAX_BYTES = 256 * 1024;
// `tailor:` before a command, an agent or `*`. The key of a tailor's shop in an example has a space after it.
const PREFIX = /(?<![\w-])tailor:(?=[a-z*])/g;
const NOT_A_PREFIX = { file: 'playbook/motion/examples/chapters.js', line: /^ {2}tailor: \{/ };
const isText = f => /\.(md|mjs|js|json|html|css|txt)$/.test(f) || f === 'LICENSE';

export const rename = text => text.replace(PREFIX, `${NAME}:`);

function walk(dir, at = dir) {
  return readdirSync(at, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(dir, join(at, e.name)) : [relative(dir, join(at, e.name)).split(sep).join('/')]);
}

// Everything wrong with a built edition, one line each.
export function problems(dir) {
  const out = [], files = walk(dir), has = new Set(files);
  for (const f of files) {
    const path = join(dir, f), st = lstatSync(path);
    if (st.isSymbolicLink()) { out.push(`${f}: a symlink`); continue; }
    if (st.size > MAX_BYTES) out.push(`${f}: ${Math.ceil(st.size / 1024)} KiB, over ${MAX_BYTES / 1024}`);
    const bytes = readFileSync(path);
    if (bytes.subarray(0, 2).toString('latin1') === '#!') out.push(`${f}: starts with #!`);
    if (!isText(f)) continue;
    const text = bytes.toString('utf8');
    text.split('\n').forEach((line, i) => {
      if (/(?<!madewith)tailor:/.test(line) && !(f === NOT_A_PREFIX.file && NOT_A_PREFIX.line.test(line))) out.push(`${f}:${i + 1}: a leftover tailor: prefix`);
      const gone = line.match(/\b(install|scrub)\.mjs\b|\bCLAUDE\.md\b|\bmarketplace\.json\b/);
      if (gone) out.push(`${f}:${i + 1}: names ${gone[0]}, which the edition doesn't have`);
      // The plugin's own files, as a run reaches them.
      for (const [, p] of line.matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([\w./-]*\w\.\w+)/g)) if (!has.has(p)) out.push(`${f}:${i + 1}: needs ${p}, which is missing`);
      for (const [, p] of line.matchAll(/\$T\/([\w./-]+\.mjs)/g)) if (!has.has(`engine/tools/${p}`)) out.push(`${f}:${i + 1}: needs engine/tools/${p}, which is missing`);
      // Only .mjs: the exporter holds the text of Astro and Next.js files, whose imports are other kinds.
      if (f.startsWith('engine/tools/')) for (const [, p] of line.matchAll(/(?:\bfrom\s+|\bimport\s*\(?\s*)['"](\.[^'"]+\.mjs)['"]/g)) {
        const to = posix.normalize(posix.join(posix.dirname(f), p));
        if (!has.has(to)) out.push(`${f}:${i + 1}: imports ${to}, which is missing`);
      }
    });
  }
  for (const f of ['README.md', ...SHIPPED.filter(s => /\.\w+$|LICENSE/.test(s))]) if (!has.has(f)) out.push(`${f}: missing`);
  return out;
}

export function build(root, out) {
  const tracked = execFileSync('git', ['ls-files', '-z', '--', ...SHIPPED], { cwd: root, encoding: 'utf8' }).split('\0').filter(f => f && !LEFT_OUT.includes(f));
  for (const f of tracked) {
    if (lstatSync(join(root, f)).isSymbolicLink()) throw new Error(`${f} is a symlink`);
    const to = join(out, f);
    mkdirSync(dirname(to), { recursive: true });
    const bytes = readFileSync(join(root, f));
    if (!isText(f)) { writeFileSync(to, bytes); continue; }
    let text = rename(bytes.toString('utf8'));
    // The directory refuses a file that starts with #!. Every tool here is started with `node`, which doesn't need it.
    if (/^engine\/tools\/.*\.mjs$/.test(f)) text = text.replace(/^#![^\n]*\n/, '');
    if (f === '.claude-plugin/plugin.json') text = JSON.stringify({ ...JSON.parse(text), name: NAME }, null, 2) + '\n';
    writeFileSync(to, text);
  }
  writeFileSync(join(out, 'README.md'), readFileSync(join(root, 'scripts/directory-readme.md')));
  return problems(out);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = fileURLToPath(new URL('../', import.meta.url)), dist = join(root, 'dist-directory');
  const fresh = mkdtempSync(join(root, 'dist-directory-'));
  try {
    const bad = build(root, fresh);
    if (bad.length) {
      console.error(`build-directory: FAILED\n${bad.map(b => `  x ${b}`).join('\n')}`);
      process.exitCode = 1;
    } else {
      if (existsSync(dist)) rmSync(dist, { recursive: true });
      renameSync(fresh, dist);
      console.log(`build-directory: ${walk(dist).length} files in dist-directory/, named ${NAME}`);
    }
  } finally { rmSync(fresh, { recursive: true, force: true }); }
}
