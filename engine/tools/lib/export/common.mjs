// What every format writes the same way: content/ (one JSON file per section plus site.json), assets/, package.json
// and README.md. Each format writer (html.mjs, and later astro and next) writes its own templates, then calls
// writeCommon with its own README lines.
import { mkdirSync, writeFileSync, readdirSync, copyFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { ExportError } from './split.mjs';

// Writes text to out/rel (making folders) and returns rel. rel uses / on every system.
export function writeFile(out, rel, text) {
  const path = join(out, ...rel.split('/'));
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
  return rel;
}

// Empties out, keeping node_modules/ so a re-export doesn't reinstall.
export function emptyOut(out) {
  if (!existsSync(out)) { mkdirSync(out, { recursive: true }); return; }
  for (const e of readdirSync(out)) if (e !== 'node_modules') rmSync(join(out, e), { recursive: true, force: true });
}

// Every file under dir, as sorted paths relative to it.
function filesUnder(dir, prefix = '') {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...filesUnder(join(dir, e.name), rel));
    else if (e.isFile()) out.push(rel);
  }
  return out;
}

export const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

// readme = {
//   title: string                  the first heading
//   what: string[]                 what this is (paragraphs)
//   run: string[]                  install and run (paragraphs; a line starting with "$ " is a command)
//   build: string[]                build and deploy, naming the folder to deploy
//   edit: string[]                 where to edit copy, tokens, a section and the motion (bullets)
//   editNotes?: string[]           paragraphs after the bullets (e.g. the template syntax)
//   handlers?: string[]            inline handlers to list as not moved (default page.handlers)
//   notes?: string[]               anything else not moved
//   versions: string[]             the pinned versions, or a line saying there are none
// }
export function readmeText(page, r) {
  const para = (lines) => lines.map((l) => (l.startsWith('$ ') ? `\`\`\`sh\n${l.slice(2)}\n\`\`\`` : l)).join('\n\n');
  const list = (lines) => lines.map((l) => `- ${l}`).join('\n');
  const handlers = (r.handlers ?? page.handlers).map((h) => `An inline event handler, left in the markup (${h}).`);
  const notMoved = [...handlers, ...(r.notes ?? [])];
  return [
    `# ${r.title}`,
    para(r.what),
    '## Install and run',
    para(r.run),
    '## Build and deploy',
    para(r.build),
    '## Where to edit',
    list(r.edit),
    ...(r.editNotes?.length ? [para(r.editNotes)] : []),
    '## Not moved',
    notMoved.length ? list(notMoved) : 'Nothing.',
    '## Versions',
    para(r.versions),
  ].join('\n\n') + '\n';
}

// Forms with no back end (no action, action="#" or a mailto: action), one note each: the form by its id, name or
// aria-label (else its place in the section), and the file its submit is wired in. fileOf(section) -> that file.
export function formNotes(page, fileOf) {
  const notes = [];
  const attr = (tag, name) => {
    const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
    return m ? (m[1] ?? m[2] ?? m[3]).trim() : null;
  };
  for (const s of page.body.filter((b) => b.kind === 'section')) {
    // A slot inside a tag is a value from the content: read it as written, so an action from the content counts.
    const markup = s.parts.map((p) => (typeof p === 'string' ? p : 'slot')).join('').replace(/<!--[\s\S]*?-->/g, '');
    const tags = markup.match(/<form\b[^>]*>/gi) ?? [];
    tags.forEach((tag, i) => {
      const action = attr(tag, 'action');
      if (action !== null && action !== '' && action !== '#' && !/^mailto:/i.test(action)) return;
      const name = attr(tag, 'id') ?? attr(tag, 'name') ?? attr(tag, 'aria-label');
      const label = name ? `The form "${name}"` : `Form ${i + 1}`;
      notes.push(`${label} in section ${s.id} has no back end (its action is ${action === null || action === '' ? 'missing' : `"${action}"`}). Wire its submit in ${fileOf(s)}: post it to a real endpoint, or keep the mail-app route and say so on the page. Never show "sent" for a message nothing sent.`);
    });
  }
  return notes;
}

// writeCommon(page, out, {contentDir, assetsDir, readme, pkg}) -> files (paths relative to out, sorted).
// contentDir and assetsDir are paths relative to out ('content', 'assets' by default; Next puts assets in
// 'public/assets'). pkg, if given, is written as package.json. readme, if given, is written as README.md.
export function writeCommon(page, out, { contentDir = 'content', assetsDir = 'assets', readme, pkg } = {}) {
  const files = [];
  if (page.body.some((b) => b.kind === 'section' && b.id === 'site')) {
    throw new ExportError('a section is called site: rename it, site.json holds the copy outside every section');
  }
  for (const [id, value] of Object.entries(page.content)) files.push(writeFile(out, `${contentDir}/${id}.json`, json(value)));
  if (page.assetsDir) {
    for (const rel of filesUnder(page.assetsDir)) {
      const to = join(out, ...`${assetsDir}/${rel}`.split('/'));
      mkdirSync(dirname(to), { recursive: true });
      copyFileSync(join(page.assetsDir, ...rel.split('/')), to);
      files.push(`${assetsDir}/${rel}`);
    }
  }
  if (pkg) files.push(writeFile(out, 'package.json', json(pkg)));
  if (readme) files.push(writeFile(out, 'README.md', readmeText(page, readme)));
  return files.sort();
}
