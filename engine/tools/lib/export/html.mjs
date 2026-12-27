// The html format: layout.html, sections/<id>.html partials with {{key}} slots, content/*.json, styles/, scripts/,
// assets/ and a build.mjs with no dependencies that renders dist/index.html.
import { ExportError, rewriteCssUrls } from './split.mjs';
import { formNotes, writeCommon, writeFile } from './common.mjs';

// What build.mjs reads as a slot. Raw markup that matches this would be read as a slot, so the export refuses it.
const SLOT = /\{\{\{\s*@?[\w.-]+\s*\}\}\}|\{\{\s*(?:(?:>|json)\s+)?@?[\w.-]+\s*\}\}/;

export const BUILD = `// Renders layout.html, the sections/ partials and the content/ files into dist/index.html,
// then copies styles/, scripts/ and assets/ into dist/. Node 22, no dependencies: node build.mjs
//   {{key}}      text, escaped ("{{key}}" alone in an attribute value is escaped for the attribute)
//   {{{key}}}    HTML, as it is
//   {{json key}} JSON, with < written \\u003c so it can't end its <script>
//   {{> id}}     the partial sections/<id>.html, reading content/<id>.json
// Keys in a partial read its section's file; @site.key reads site.json. Keys in layout.html start with site.
import { readFileSync, writeFileSync, readdirSync, existsSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const SLOT = /\\{\\{\\{\\s*(@?[\\w.-]+)\\s*\\}\\}\\}|\\{\\{\\s*(?:(>|json)\\s+)?(@?[\\w.-]+)\\s*\\}\\}/g;

function fail(message) {
  console.error(\`build: \${message}\`);
  process.exit(1);
}

const content = {};
for (const f of readdirSync(join(root, 'content')).filter((f) => f.endsWith('.json')).sort()) {
  try { content[f.slice(0, -5)] = JSON.parse(readFileSync(join(root, 'content', f), 'utf8')); }
  catch (e) { fail(\`content/\${f} is not valid JSON: \${e.message}\`); }
}

function lookup(scope, key, file) {
  const site = key.startsWith('@site.');
  let value = site ? content.site : scope;
  for (const seg of (site ? key.slice(6) : key).split('.')) {
    value = value !== null && typeof value === 'object' && Object.hasOwn(value, seg) ? value[seg] : undefined;
  }
  if (value === undefined) fail(\`unknown key \${key} in \${file}\`);
  return value;
}

function text(scope, key, file) {
  const value = lookup(scope, key, file);
  if (value === null || typeof value === 'object') fail(\`\${key} in \${file} is not text: use {{json \${key}}}\`);
  return String(value);
}

const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function render(file, scope) {
  if (!existsSync(join(root, file))) fail(\`\${file} is missing\`);
  return readFileSync(join(root, file), 'utf8').replace(SLOT, (slot, raw, kind, key, at, src) => {
    if (raw) return text(scope, raw, file);
    if (kind === '>') {
      if (!/^[\\w-]+$/.test(key)) fail(\`bad section id \${key} in \${file}\`);
      if (!Object.hasOwn(content, key)) fail(\`no content/\${key}.json for {{> \${key}}} in \${file}\`);
      return render(\`sections/\${key}.html\`, content[key]);
    }
    if (kind === 'json') return JSON.stringify(lookup(scope, key, file)).replace(/</g, '\\\\u003c');
    const inAttr = src.slice(at - 2, at) === '="' && src[at + slot.length] === '"';
    return (inAttr ? escapeAttr : escapeText)(text(scope, key, file));
  });
}

const page = render('layout.html', content);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'index.html'), page);
for (const dir of ['styles', 'scripts', 'assets']) {
  if (existsSync(join(root, dir))) cpSync(join(root, dir), join(dist, dir), { recursive: true });
}
console.log('wrote dist/index.html');
`;

const attrs = (list) => list.map((a) => ` ${a.raw}`).join('');

// One Part as template text. prefix is 'site.' in the layout; in a partial, site keys read '@site.'.
function slot(p, prefix) {
  const key = prefix ? `${prefix}${p.key}` : p.site ? `@site.${p.key}` : p.key;
  if (p.slot === 'text') return `{{${key}}}`;
  if (p.slot === 'html') return `{{{${key}}}}`;
  if (p.slot === 'json') return `{{json ${key}}}`;
  if (p.slot === 'attr') return `${p.attr}="{{${key}}}"`;
  throw new Error(`unexpected part ${JSON.stringify(p)}`);
}

export function writeHtml(page, out) {
  const clashes = [];
  const raw = (s, where) => {
    const m = s.match(SLOT);
    if (m) clashes.push(`${where}: ${m[0]}`);
    return s;
  };

  // layout.html: the head, the shell markup and a slot per section.
  let css = false, loop = false;
  const head = page.head.slots.map((p) => {
    if (typeof p === 'string') return raw(p, 'head');
    if (p.slot === 'title') return `<title>${page.head.title.map((t) => (typeof t === 'string' ? raw(t, 'title') : slot(t, 'site.'))).join('')}</title>`;
    if (p.slot === 'description') return `<meta name="description" content="{{site.${page.head.description}}}">`;
    if (p.slot === 'css') { css = true; return '<link rel="stylesheet" href="styles/tokens.css">\n<link rel="stylesheet" href="styles/base.css">'; }
    if (p.slot === 'loop') { loop = true; return '<script src="scripts/loop.js"></script>'; }
    return slot(p, 'site.');
  }).join('');
  const extra = [
    ...(!css && (page.head.tokensCss || page.head.baseCss) ? ['<link rel="stylesheet" href="styles/tokens.css">', '<link rel="stylesheet" href="styles/base.css">'] : []),
    ...(!loop && page.head.loopJs ? ['<script src="scripts/loop.js"></script>'] : []),
  ].map((l) => `${l}\n`).join('');
  const body = page.body.map((b) => (b.kind === 'shell'
    ? b.parts.map((p) => (typeof p === 'string' ? raw(p, 'page') : slot(p, 'site.'))).join('')
    : `<!-- section:${b.id} -->{{> ${b.id}}}<!-- /section:${b.id} -->`)).join('');
  const layout = `<!DOCTYPE html>\n<html${attrs(page.htmlAttrs)}>\n<head>${head}${extra}</head>\n<body${attrs(page.bodyAttrs)}>${body}</body>\n</html>\n`;

  // One partial per section, its styles and scripts where they stood.
  const partials = page.body.filter((b) => b.kind === 'section').map((s) => {
    const where = `section ${s.id}`;
    const text = s.parts.map((p) => {
      if (typeof p === 'string') return raw(p, where);
      if (p.slot === 'style') return `<style>${raw(s.styles[p.index], where)}</style>`;
      if (p.slot === 'script') return `<script${attrs(s.scriptNodes[p.index].attrs)}>${raw(s.scripts[p.index].code ?? '', where)}</script>`;
      return slot(p, null);
    }).join('');
    return [`sections/${s.id}.html`, text];
  });
  if (clashes.length) throw new ExportError('the page holds text that reads as a template slot ({{…}}): reword it, then export again', clashes);

  const notes = [];
  if (!page.head.tokensCss) notes.push('No design tokens were found (no :root rule in the page styles), so styles/tokens.css is empty.');
  if (!page.head.loopJs) notes.push('No motion loop was found in the head, so scripts/loop.js is empty.');
  notes.push(...formNotes(page, (s) => `sections/${s.id}.html`));

  const files = [
    writeFile(out, 'layout.html', layout),
    ...partials.map(([rel, text]) => writeFile(out, rel, text)),
    writeFile(out, 'styles/tokens.css', rewriteCssUrls(page.head.tokensCss, '../')),
    writeFile(out, 'styles/base.css', rewriteCssUrls(page.head.baseCss, '../')),
    writeFile(out, 'scripts/loop.js', page.head.loopJs),
    writeFile(out, 'build.mjs', BUILD),
    ...writeCommon(page, out, {
      pkg: { private: true, type: 'module', scripts: { build: 'node build.mjs' } },
      readme: readme(page, notes),
    }),
  ];
  return { files: files.sort(), notes };
}

function readme(page, notes) {
  return {
    title: 'This site as plain HTML',
    what: [
      'This is the site as plain HTML files. Each section has its own file, and all the copy is in `content/`.',
      'A small script, `build.mjs`, puts the parts together into one page.',
    ],
    run: [
      'You need Node 22 or later. There is nothing to install.',
      '$ node build.mjs',
      'Then open `dist/index.html` in a browser. Or run `npm run build`, which does the same.',
    ],
    build: [
      '`node build.mjs` writes the whole site to `dist/`: `index.html`, `styles/`, `scripts/` and `assets/`.',
      'Deploy the `dist/` folder to any static host. Build again after each edit.',
    ],
    edit: [
      'Copy: `content/`. There is one JSON file per section, and `site.json` holds the page title, the description and the copy outside the sections.',
      'Tokens: `styles/tokens.css` holds the colours, type and spacing as CSS variables. The base styles are in `styles/base.css`.',
      'A section: `sections/<id>.html`. Its styles and its script are inside it. `layout.html` holds the head and places the sections in order.',
      'Motion: `scripts/loop.js` runs the one motion loop. Each section script adds its own work to it with `Tailor.add`. Don\'t start a second loop.',
    ],
    editNotes: [
      'How the slots work in `layout.html` and the partials:',
      [
        '- `{{key}}` is text. `build.mjs` escapes it. Put it alone in an attribute value: `alt="{{photo.alt}}"`.',
        '- `{{{key}}}` is HTML, as written in the content file.',
        '- `{{json key}}` is JSON, for a script to read.',
        '- `{{> id}}` puts in the section `sections/<id>.html`.',
        '- In a partial, keys read from that section\'s file: `{{title}}` in `sections/hero.html` reads `title` from `content/hero.json`. `{{@site.key}}` reads from `site.json`.',
        '- In `layout.html`, keys start with `site.`: `{{site.title}}`.',
        '- A key that isn\'t in the content files stops the build and names the key.',
      ].join('\n'),
    ],
    notes,
    versions: ['This format uses no packages, so there are no versions to pin.'],
  };
}
