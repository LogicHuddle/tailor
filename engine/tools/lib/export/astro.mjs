// The astro format: an Astro project with one component per section, the copy in src/content/*.json,
// the tokens and base CSS in src/styles/, and the one motion loop in public/scripts/loop.js, loaded first in <head>.
import { ExportError, rewriteCssUrls, rootIconLinks, access } from './split.mjs';
import { formNotes, writeCommon, writeFile } from './common.mjs';

// From `npm view astro version` on 2026-12-16. Pinned exactly: no ^ or ~.
export const ASTRO_VERSION = '7.5.2';

// Names the layout or Astro already uses. A section with one of these names gets "Section" added.
const TAKEN = new Set(['Base', 'Fragment']);
const nameOf = (s) => (TAKEN.has(s.name) ? `${s.name}Section` : s.name);

// Raw markup into Astro template text. Astro reads { and } in text as an expression, so they become {'{'} and
// {'}'}. Quoted attribute values, comments and script or style bodies are left as they are. An unquoted attribute
// value with a brace gets double quotes. A <script> or <style> left in the markup gets is:inline, so Astro neither
// bundles nor moves it. The state carries over from one string to the next, because a slot can stand between them.
class Markup {
  constructor() {
    this.out = '';
    this.mode = 'text'; // text | tag | comment | raw (inside a script or style)
    this.quote = '';
    this.tag = '';      // the name of the tag being read, '/name' for a closing tag
    this.naming = false;
    this.inline = false; // this open tag already has is:inline
  }

  raw(s) {
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (this.mode === 'comment') {
        const end = s.indexOf('-->', i);
        if (end < 0) { this.out += s.slice(i); return; }
        this.out += s.slice(i, end + 3);
        i = end + 3;
        this.mode = 'text';
      } else if (this.mode === 'raw') {
        const close = s.slice(i).search(new RegExp(`</${this.tag}[\\s>/]`, 'i'));
        if (close < 0) { this.out += s.slice(i); return; }
        this.out += s.slice(i, i + close);
        i += close;
        this.mode = 'text';
      } else if (this.mode === 'text') {
        if (s.startsWith('<!--', i)) { this.mode = 'comment'; this.out += '<!--'; i += 4; continue; }
        if (c === '<' && /[A-Za-z/]/.test(s[i + 1] ?? '')) {
          this.mode = 'tag'; this.tag = ''; this.naming = true; this.inline = false; this.quote = '';
          this.out += c; i++;
          continue;
        }
        this.out += c === '{' ? "{'{'}" : c === '}' ? "{'}'}" : c;
        i++;
      } else {
        // In a tag.
        if (this.naming) {
          if (/[\s>]/.test(c) || (c === '/' && this.tag)) this.naming = false;
          else { this.tag += c.toLowerCase(); this.out += c; i++; continue; }
        }
        if (this.quote) {
          const end = s.indexOf(this.quote, i);
          if (end < 0) { this.out += s.slice(i); return; }
          this.out += s.slice(i, end + 1);
          i = end + 1;
          this.quote = '';
        } else if (c === '"' || c === "'") {
          this.quote = c; this.out += c; i++;
        } else if (c === '=' ) {
          // An unquoted value: quote it if it holds a brace.
          let j = i + 1;
          while (j < s.length && /\s/.test(s[j])) j++;
          if (s[j] === '"' || s[j] === "'") { this.out += s.slice(i, j); i = j; continue; }
          let k = j;
          while (k < s.length && !/[\s>]/.test(s[k])) k++;
          const value = s.slice(j, k);
          this.out += /[{}]/.test(value) ? `="${value}"` : s.slice(i, k);
          i = k;
        } else if (c === '>') {
          this.close();
          i++;
        } else {
          if (s.startsWith('is:inline', i)) this.inline = true;
          this.out += c; i++;
        }
      }
    }
  }

  // The end of a tag: script and style get is:inline, and their bodies are read as raw text.
  close() {
    const name = this.tag;
    if ((name === 'script' || name === 'style') && !this.inline) {
      if (this.out.endsWith('/')) this.out = `${this.out.slice(0, -1).trimEnd()} is:inline /`;
      else this.out += ' is:inline';
    }
    this.out += '>';
    this.mode = (name === 'script' || name === 'style') && !this.out.endsWith('/>') ? 'raw' : 'text';
  }

  // Text added as it is (a slot or a component), between tags.
  add(s) { this.out += s; }

  // A slot inside the open tag just written: goes before its '>'.
  intoTag(s) {
    const at = this.out.lastIndexOf('>');
    this.out = `${this.out.slice(0, at)} ${s}${this.out.slice(at)}`;
  }
}

const expr = (p, base) => access(p.site ? 'site' : base, p.key);

// One slot Part into the Markup. base is 'copy' in a section, 'site' in the shell and the head.
function slot(m, p, base) {
  const e = expr(p, base);
  if (p.slot === 'text') m.add(`{${e}}`);
  else if (p.slot === 'html') m.add(`<Fragment set:html={${e}} />`);
  else if (p.slot === 'attr') m.add(`${p.attr}={${e}}`);
  else if (p.slot === 'json') {
    if (m.mode !== 'raw' || m.tag !== 'script') throw new ExportError('a JSON label is not on a <script>', [p.key]);
    m.intoTag(`set:html={JSON.stringify(${e}).replace(/</g,'\\\\u003c')}`);
  } else throw new Error(`unexpected part ${JSON.stringify(p)}`);
}

const attrObject = (list) => JSON.stringify(Object.fromEntries(list.map((a) => [a.name, a.value])));
const frontmatter = (lines) => `---\n${lines.join('\n')}\n---\n`;

export function writeAstro(page, out) {
  const sections = page.body.filter((b) => b.kind === 'section');
  const files = [];

  // One component per section.
  for (const s of sections) {
    const m = new Markup();
    let site = false;
    for (const p of s.parts) {
      if (typeof p === 'string') m.raw(p);
      else if (p.slot === 'style') m.add(`<style is:global>${rewriteCssUrls(s.styles[p.index], '/')}</style>`);
      else if (p.slot === 'script') {
        const attrs = s.scriptNodes[p.index].attrs.map((a) => ` ${a.raw}`).join('');
        m.add(`<script is:inline${attrs}>${s.scripts[p.index].code ?? ''}</script>`);
      } else {
        if (p.site) site = true;
        slot(m, p, 'copy');
      }
    }
    const imports = [`import copy from '../content/${s.id}.json';`];
    if (site) imports.push("import site from '../content/site.json';");
    files.push(writeFile(out, `src/components/${nameOf(s)}.astro`, `${frontmatter(imports)}${m.out}\n`));
  }

  // The layout: the head, with the loop before any other script, and the body around the page.
  const head = new Markup();
  let loop = false;
  const loopTag = '<script is:inline src="/scripts/loop.js"></script>';
  for (const slotPart of page.head.slots) {
    const p = typeof slotPart === 'string' ? rootIconLinks(slotPart) : slotPart;     // an icon link points at /assets/
    if (typeof p === 'string') {
      // The loop goes before the first script left in the head.
      if (!loop && page.head.loopJs && head.mode === 'text' && /<script\b/i.test(p)) {
        const at = p.search(/<script\b/i);
        head.raw(p.slice(0, at));
        head.add(loopTag);
        loop = true;
        head.raw(p.slice(at));
      } else head.raw(p);
    } else if (p.slot === 'title') {
      head.add('<title>');
      for (const t of page.head.title) if (typeof t === 'string') head.raw(t); else slot(head, t, 'site');
      head.add('</title>');
    } else if (p.slot === 'description') head.add(`<meta name="description" content={${access('site', page.head.description)}}>`);
    else if (p.slot === 'css') { /* Astro adds the imported CSS to the head itself. */ }
    else if (p.slot === 'loop') { if (!loop) head.add(loopTag); loop = true; }
    else slot(head, p, 'site');
  }
  const extra = !loop && page.head.loopJs ? `${loopTag}\n` : '';
  const base = frontmatter([
    "import '../styles/tokens.css';",
    "import '../styles/base.css';",
    "import site from '../content/site.json';",
    `const htmlAttrs = ${attrObject(page.htmlAttrs)};`,
    `const bodyAttrs = ${attrObject(page.bodyAttrs)};`,
  ]) + `<!DOCTYPE html>\n<html {...htmlAttrs}>\n<head>${head.out}${extra}</head>\n<body {...bodyAttrs}><slot /></body>\n</html>\n`;
  files.push(writeFile(out, 'src/layouts/Base.astro', base));

  // The page: the shell markup with the sections in order.
  const body = new Markup();
  for (const b of page.body) {
    if (b.kind === 'section') body.add(`<${nameOf(b)} />`);
    else for (const p of b.parts) if (typeof p === 'string') body.raw(p); else slot(body, p, 'site');
  }
  const index = frontmatter([
    "import Base from '../layouts/Base.astro';",
    ...sections.map((s) => `import ${nameOf(s)} from '../components/${nameOf(s)}.astro';`),
    "import site from '../content/site.json';",
  ]) + `<Base>${body.out}</Base>\n`;
  files.push(writeFile(out, 'src/pages/index.astro', index));

  const notes = [];
  if (!page.head.tokensCss) notes.push('No design tokens were found (no :root rule in the page styles), so src/styles/tokens.css is empty.');
  if (!page.head.loopJs) notes.push('No motion loop was found in the head, so public/scripts/loop.js is empty.');
  notes.push(...formNotes(page, (s) => `src/components/${nameOf(s)}.astro`));

  files.push(
    writeFile(out, 'astro.config.mjs', "import { defineConfig } from 'astro/config';\n\n// compressHTML is off so the page keeps the source's whitespace.\nexport default defineConfig({ output: 'static', compressHTML: false });\n"),
    writeFile(out, 'src/styles/tokens.css', rewriteCssUrls(page.head.tokensCss, '/')),
    writeFile(out, 'src/styles/base.css', rewriteCssUrls(page.head.baseCss, '/')),
    writeFile(out, 'public/scripts/loop.js', page.head.loopJs),
    ...writeCommon(page, out, {
      contentDir: 'src/content',
      assetsDir: 'public/assets',
      pkg: {
        private: true,
        type: 'module',
        scripts: { dev: 'astro dev', build: 'astro build', preview: 'astro preview' },
        dependencies: { astro: ASTRO_VERSION },
      },
      readme: readme(notes),
    }),
  );
  return { files: files.sort(), notes };
}

function readme(notes) {
  return {
    title: 'This site as an Astro project',
    what: [
      'This is the site as an Astro project. Each section is its own component, and all the copy is in `src/content/`.',
      'Astro builds it into plain HTML, CSS and the motion script. The page looks and moves as it did before.',
    ],
    run: [
      `You need Node 22.23.4 or later (Astro ${ASTRO_VERSION} asks for it).`,
      '$ npm install\nnpm run dev',
      'Then open the address it prints.',
    ],
    build: [
      '$ npm run build',
      'This writes the whole site to `dist/`. Deploy the `dist/` folder to any static host. `npm run preview` serves it on your machine first.',
    ],
    edit: [
      'Copy: `src/content/`. There is one JSON file per section, and `site.json` holds the page title, the description and the copy outside the sections.',
      'Tokens: `src/styles/tokens.css` holds the colours, type and spacing as CSS variables. The base styles are in `src/styles/base.css`.',
      'A section: `src/components/<Name>.astro`. Its styles and its script are inside it. `src/pages/index.astro` places the sections in order, and `src/layouts/Base.astro` holds the head.',
      'Motion: `public/scripts/loop.js` runs the one motion loop. It loads first, in the head. Each section script adds its own work to it with `Tailor.add`. Don\'t start a second loop.',
    ],
    editNotes: [
      'In a component, `{copy.title}` is text, `<Fragment set:html={copy.lede} />` is HTML, and `alt={copy.photo.alt}` is an attribute. `copy` is the section\'s JSON file, and `site` is `site.json`.',
      'A `{` or `}` you want on the page is written `{\'{\'}` or `{\'}\'}`. Astro reads a bare brace as code.',
      'Section scripts are `is:inline`, so Astro leaves them as they are and runs them in order. Keep them that way.',
    ],
    notes,
    versions: [`astro ${ASTRO_VERSION}, pinned exactly in \`package.json\`.`],
  };
}
