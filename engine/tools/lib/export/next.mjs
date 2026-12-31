// The next format: a Next.js app (app router, static export) with one server component per section, the copy in
// content/*.json, the tokens, base and section CSS in styles/, the one motion loop in public/scripts/loop.js, and the
// section scripts in public/sections/. All scripts run while the page loads, where the source runs them. React never
// hydrates the body (PageBody), so it can't undo what they change, and motion doesn't wait for it.
import { decodeEntities } from '../html.mjs';
import { ExportError, rewriteCssUrls, access } from './split.mjs';
import { formNotes, writeCommon, writeFile, json } from './common.mjs';
import { toJsx, jsString } from './jsx.mjs';

// From `npm view <pkg> version` on 2026-12-16. Pinned exactly: no ^ or ~.
export const NEXT_VERSIONS = {
  next: '16.5.2',
  react: '19.3.1',
  'react-dom': '19.3.1',
  typescript: '7.0.2',
  '@types/react': '19.3.4',
  '@types/node': '26.6.12',
};

// Names the app already uses (imports, Next files, React). A section with one of these names gets "Section" added.
const TAKEN = new Set(['Script', 'Head', 'Image', 'Link', 'Fragment', 'PageBody', 'RootLayout', 'Page', 'Layout',
  'Metadata', 'Viewport', 'ReactNode', 'React', 'Html', 'Main', 'Document', 'NextScript']);
const nameOf = (s) => (TAKEN.has(s.name) ? `${s.name}Section` : s.name);

const attrOf = (el, name) => el.attrs.find((a) => a.name === name);
const typeOf = (el) => (attrOf(el, 'type')?.value ?? '').trim().toLowerCase();
const isEl = (n, name) => n.type === 'element' && n.name === name;

// The source's viewport meta to Next's viewport export, or null for the one Next writes itself.
const VIEWPORT_KEYS = {
  width: 'width', height: 'height', 'initial-scale': 'initialScale', 'minimum-scale': 'minimumScale',
  'maximum-scale': 'maximumScale', 'user-scalable': 'userScalable', 'viewport-fit': 'viewportFit',
  'interactive-widget': 'interactiveWidget',
};
function viewportOf(content) {
  const pairs = content.split(/[,;]/).map((p) => p.trim()).filter(Boolean).map((p) => {
    const at = p.indexOf('=');
    return at < 0 ? [p.toLowerCase(), ''] : [p.slice(0, at).trim().toLowerCase(), p.slice(at + 1).trim()];
  });
  const plain = pairs.map(([k, v]) => `${k}=${v}`).join(',');
  if (plain === 'width=device-width,initial-scale=1') return null;
  const out = [];
  for (const [k, v] of pairs) {
    const key = VIEWPORT_KEYS[k];
    if (!key) throw new ExportError('a viewport setting Next cannot write', [`viewport: ${k}`]);
    let value;
    if (key === 'userScalable') value = /^(yes|1)$/i.test(v) ? 'true' : 'false';
    else if (/^-?\d+(\.\d+)?$/.test(v)) value = String(Number(v));
    else value = jsString(v);
    out.push(`${key}: ${value}`);
  }
  return `{ ${out.join(', ')} }`;
}

// An open tag in JSX for a list of attributes (<html> and <body>).
function openTag(name, attrs) {
  const t = toJsx([{ type: 'element', name, attrs, children: [{ type: 'text', raw: 'x' }], start: 0 }]);
  return `${t.slice(0, t.length - `>x</${name}>`.length)}>`;
}

// Section scripts: inline classic scripts in a row join into one file; a module script or a src script is its own entry.
function scriptsOf(s, files, out) {
  const entries = [];
  let chunk = null, classicN = 0, moduleN = 0;
  const name = (base, n) => `/sections/${s.id}${base}${n > 1 ? `.${n}` : ''}.js`;
  const clean = (code) => code.replace(/^\s*\n/, '').trimEnd();
  const flush = () => {
    if (!chunk) return;
    files.push(writeFile(out, `public${chunk.src}`, `${chunk.code.join('\n;\n')}\n`));
    chunk = null;
  };
  for (const sc of s.scripts) {
    const module = (sc.type ?? '').trim().toLowerCase() === 'module';
    if (sc.src) {
      flush();
      entries.push({ src: sc.src.replace(/^(\.\/)?assets\//, '/assets/'), module });
    } else if (module) {
      flush();
      const src = name('.module', ++moduleN);
      files.push(writeFile(out, `public${src}`, `${clean(sc.code)}\n`));
      entries.push({ src, module: true });
    } else {
      if (!chunk) { chunk = { src: name('', ++classicN), code: [] }; entries.push({ src: chunk.src, module: false }); }
      chunk.code.push(clean(sc.code));
    }
  }
  flush();
  return entries;
}

export function writeNext(page, out) {
  if (page.handlers.length) {
    throw new ExportError('an inline event handler cannot move into React: move each into its section script', page.handlers);
  }
  const sections = page.body.filter((b) => b.kind === 'section');
  for (const s of sections) if (!s.name) throw new ExportError('a section id gives no component name', [s.id]);
  const files = [];
  const notes = [];

  // One server component per section, its styles and scripts moved out.
  for (const s of sections) {
    let site = false;
    const read = (l) => {
      const [first, ...rest] = l.key.split('.');
      if (first === 'site') { site = true; return access('site', rest); }
      return access('copy', rest);
    };
    const body = toJsx(s.nodes, '', { skip: new Set([...s.styleNodes, ...s.scriptNodes]), access: read });
    const imports = [...(body.includes(' as CSSProperties}') ? ["import type { CSSProperties } from 'react';"] : []),
      `import copy from '@/content/${s.id}.json';`];
    if (site) imports.push("import site from '@/content/site.json';");
    const scripts = scriptsOf(s, files, out).map((e) => `<script${e.module ? ' type="module"' : ''} src=${/["&{}\\]/.test(e.src) ? `{${jsString(e.src)}}` : `"${e.src}"`} />`).join('');
    files.push(writeFile(out, `components/${nameOf(s)}.tsx`,
      `${imports.join('\n')}\n\nexport default function ${nameOf(s)}() {\n  return (\n    <>${body}${scripts}</>\n  );\n}\n`));
    if (s.styles.length) {
      const css = s.styles.map((c) => c.replace(/^\s*\n/, '').trimEnd()).join('\n\n');
      files.push(writeFile(out, `styles/sections/${s.id}.css`, `${rewriteCssUrls(css, '/')}\n`));
    }
  }

  // The body: written by the server, then left alone by React in the browser.
  files.push(writeFile(out, 'components/PageBody.tsx', `'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

// The page is static, and the section scripts change it as it loads. In the browser this gives React an empty body
// that it is told not to compare, so React keeps the served HTML and never undoes what the scripts did.
export default function PageBody({ children, ...rest }: ComponentProps<'body'>) {
  // While you develop, an edit to a component or its copy reloads the page, because React doesn't redraw it.
  const first = useRef(children);
  useEffect(() => {
    if (process.env.NODE_ENV === 'development' && first.current !== children) location.reload();
  }, [children]);
  if (typeof window === 'undefined') return <body {...rest}>{children}</body>;
  return <body {...rest} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: '' }} />;
}
`));

  // The page: the body, with each section's component at its markers.
  let pageSite = false;
  const siteRead = (l) => { pageSite = true; return access('site', l.key.split('.').slice(1)); };
  const opens = new Map(sections.map((s) => [s.open, s]));
  const body = toJsx(page.bodyNode.children, '', {
    access: siteRead,
    replace: (n) => (opens.has(n) ? { jsx: `<${nameOf(opens.get(n))} />`, until: opens.get(n).close } : undefined),
  });
  const pageImports = [
    ...(body.includes(' as CSSProperties}') ? ["import type { CSSProperties } from 'react';"] : []),
    ...sections.map((s) => `import ${nameOf(s)} from '@/components/${nameOf(s)}';`),
    ...(pageSite ? ["import site from '@/content/site.json';"] : []),
  ];
  files.push(writeFile(out, 'app/page.tsx',
    `${pageImports.join('\n')}\n\nexport default function Page() {\n  return (\n    <>${body}</>\n  );\n}\n`));

  // The layout: the CSS in page order, the metadata, the head and the loop.
  const htmlNode = page.bodyNode.parent;
  const headNode = htmlNode.children.find((n) => isEl(n, 'head'));
  const head = [];
  let titleSeen = false, descriptionSeen = false, loop = false, viewport = null, layoutSite = false;
  const loopTag = '<script src="/scripts/loop.js" />';
  for (const el of headNode?.children ?? []) {
    if (el.type !== 'element') continue;
    if (el.name === 'meta' && attrOf(el, 'charset')) {
      if (attrOf(el, 'charset').value.trim().toLowerCase() !== 'utf-8') notes.push(`The page asked for charset ${attrOf(el, 'charset').value}. Next always writes utf-8.`);
      continue;
    }
    const metaName = (attrOf(el, 'name')?.value ?? '').toLowerCase();
    if (el.name === 'meta' && metaName === 'viewport') { viewport = viewportOf(attrOf(el, 'content')?.value ?? ''); continue; }
    if (el.name === 'title' && !titleSeen) { titleSeen = true; continue; }
    if (el.name === 'meta' && metaName === 'description' && !descriptionSeen && attrOf(el, 'data-copy-content')) { descriptionSeen = true; continue; }
    if (el.name === 'style' && el.attrs.every((a) => a.name === 'type' && a.value.trim().toLowerCase() === 'text/css')) continue;
    if (el.name === 'script' && !attrOf(el, 'src') && ['', 'text/javascript'].includes(typeOf(el))) {
      if (!loop && page.head.loopJs) { head.push(loopTag); loop = true; }
      continue;
    }
    // An icon link points at /assets/, where public/assets/ is served.
    const href = el.name === 'link' && /\bicon\b/i.test(attrOf(el, 'rel')?.value ?? '') ? attrOf(el, 'href') : null;
    if (href) href.value = href.value.replace(/^(?:\.\/)?assets\//, '/assets/');
    head.push(toJsx([el], '', { access: (l) => { layoutSite = true; return access('site', l.key.split('.').slice(1)); } }));
  }
  if (!loop && page.head.loopJs) head.push(loopTag);

  const meta = [];
  if (page.head.title.length) {
    meta.push(`title: ${page.head.title.map((p) => (typeof p === 'string' ? jsString(decodeEntities(p)) : access('site', p.key))).join(' + ')}`);
  }
  if (page.head.description) meta.push(`description: ${access('site', page.head.description)}`);
  if (meta.some((m) => m.includes('site'))) layoutSite = true;

  const types = [...(meta.length ? ['Metadata'] : []), ...(viewport ? ['Viewport'] : [])];
  const layout = [
    ...(types.length ? [`import type { ${types.join(', ')} } from 'next';`] : []),
    "import type { ReactNode } from 'react';",
    "import PageBody from '@/components/PageBody';",
    "import '@/styles/tokens.css';",
    "import '@/styles/base.css';",
    ...sections.filter((s) => s.styles.length).map((s) => `import '@/styles/sections/${s.id}.css';`),
    ...(layoutSite ? ["import site from '@/content/site.json';"] : []),
    '',
    ...(meta.length ? [`export const metadata: Metadata = { ${meta.join(', ')} };`] : []),
    ...(viewport ? [`export const viewport: Viewport = ${viewport};`] : []),
    ...(meta.length || viewport ? [''] : []),
    'export default function RootLayout({ children }: { children: ReactNode }) {',
    '  return (',
    // The loop sets a class on <html> before React starts, so React is told not to compare it.
    `    ${openTag('html', page.htmlAttrs).slice(0, -1)} suppressHydrationWarning>`,
    '      <head>',
    ...head.map((h) => `        ${h}`),
    '      </head>',
    `      ${openTag('body', page.bodyAttrs).replace(/^<body/, '<PageBody')}{children}</PageBody>`,
    '    </html>',
    '  );',
    '}',
    '',
  ].join('\n');
  const reactTypes = layout.includes(' as CSSProperties}') ? 'CSSProperties, ReactNode' : 'ReactNode';
  files.push(writeFile(out, 'app/layout.tsx', layout.replace("import type { ReactNode } from 'react';", `import type { ${reactTypes} } from 'react';`)));

  if (!page.head.tokensCss) notes.push('No design tokens were found (no :root rule in the page styles), so styles/tokens.css is empty.');
  if (!page.head.loopJs) notes.push('No motion loop was found in the head, so public/scripts/loop.js is empty.');
  notes.push(...formNotes(page, (s) => `components/${nameOf(s)}.tsx`));

  const { next, react, typescript } = NEXT_VERSIONS;
  files.push(
    writeFile(out, 'next.config.mjs', "// output: 'export' writes the whole site to out/ as static files.\nexport default { output: 'export', images: { unoptimized: true } };\n"),
    writeFile(out, 'tsconfig.json', json(TSCONFIG)),
    writeFile(out, 'styles/tokens.css', rewriteCssUrls(page.head.tokensCss, '/')),
    writeFile(out, 'styles/base.css', rewriteCssUrls(page.head.baseCss, '/')),
    writeFile(out, 'public/scripts/loop.js', page.head.loopJs),
    ...writeCommon(page, out, {
      contentDir: 'content',
      assetsDir: 'public/assets',
      pkg: {
        private: true,
        scripts: { dev: 'next dev', build: 'next build' },
        dependencies: { next, react, 'react-dom': NEXT_VERSIONS['react-dom'] },
        devDependencies: { typescript, '@types/react': NEXT_VERSIONS['@types/react'], '@types/node': NEXT_VERSIONS['@types/node'] },
      },
      readme: readme(notes),
    }),
  );
  return { files: files.sort(), notes };
}

// Next's default tsconfig, with resolveJsonModule and the @/* alias.
const TSCONFIG = {
  compilerOptions: {
    target: 'ES2017',
    lib: ['dom', 'dom.iterable', 'esnext'],
    allowJs: true,
    skipLibCheck: true,
    strict: false,
    noEmit: true,
    incremental: true,
    module: 'esnext',
    esModuleInterop: true,
    moduleResolution: 'bundler',
    resolveJsonModule: true,
    isolatedModules: true,
    jsx: 'react-jsx',
    plugins: [{ name: 'next' }],
    paths: { '@/*': ['./*'] },
  },
  include: ['next-env.d.ts', '.next/types/**/*.ts', '.next/dev/types/**/*.ts', '**/*.mts', '**/*.ts', '**/*.tsx'],
  exclude: ['node_modules'],
};

function readme(notes) {
  return {
    title: 'This site as a Next.js app',
    what: [
      'This is the site as a Next.js app. Each section is its own component, and all the copy is in `content/`.',
      'Next builds it into static HTML, CSS and scripts. The page looks and moves as it did before.',
    ],
    run: [
      `You need Node 20.9 or later (Next ${NEXT_VERSIONS.next} asks for it).`,
      '$ npm install\nnpm run dev',
      'Then open the address it prints.',
    ],
    build: [
      '$ npm run build',
      'This writes the whole site to `out/`. Deploy the `out/` folder to any static host. To look at it first, serve `out/` with any static server.',
    ],
    edit: [
      'Copy: `content/`. There is one JSON file per section, and `site.json` holds the page title, the description and the copy outside the sections.',
      'Tokens: `styles/tokens.css` holds the colours, type and spacing as CSS variables. The base styles are in `styles/base.css`, and each section\'s styles are in `styles/sections/`.',
      'A section: `components/<Name>.tsx`. `app/page.tsx` places the sections in order, and `app/layout.tsx` holds the head and the CSS.',
      'Motion: `public/scripts/loop.js` runs the one motion loop. It loads in the head. Each section script is in `public/sections/`, loads at the end of its component, and adds its own work to the loop with `Tailor.add`. Don\'t start a second loop.',
    ],
    editNotes: [
      'In a component, `{copy.title}` is text, `dangerouslySetInnerHTML={{__html: copy.lede}}` is HTML, and `alt={copy.photo.alt}` is an attribute. `copy` is the section\'s JSON file, and `site` is `site.json`.',
      'Text in the markup is written as a string, such as `{\'\\n  \'}`, so the spaces between words and tags stay as they were.',
      '`components/PageBody.tsx` keeps React from redrawing the page, so the section scripts can change it as it loads. React state, effects and click handlers don\'t run inside the page: use a section script. For a new section, end its component with a `<script src="/sections/<id>.js" />`.',
    ],
    handlers: [],
    notes,
    versions: [
      `${Object.entries(NEXT_VERSIONS).map(([k, v]) => `${k} ${v}`).join(', ')}, pinned exactly in \`package.json\`.`,
    ],
  };
}
