#!/usr/bin/env node
// Sections in their own files, so several builder agents can work at once without overwriting each other.
//
//   node engine/tools/blocks.mjs split <site>         index.html -> build/shell.html + build/blocks/<id>.html
//   node engine/tools/blocks.mjs join <site>          shell + block files -> index.html (written atomically);
//                                                     then removes every preview-*.html
//   node engine/tools/blocks.mjs get <site> <id>      print one block's text
//   node engine/tools/blocks.mjs preview <site> <id>  write <site>/preview-<id>.html and print its path
//
// A block is the exact text between <!-- section:<id> --> and <!-- /section:<id> -->. This works on the
// raw text, not a parsed page, so split then join gives back the same bytes. Ids are [\w-]+, the same
// as lib/export/split.mjs, so every page the export accepts is accepted here.
// split overwrites build/shell.html and every build/blocks/<id>.html, and removes block files for ids
// the page no longer has. The shell is the page with every block emptied and the markers kept.
// preview joins the shell with every block file present (missing ones stay empty) into
// <site>/preview-<id>.html and never touches index.html. It sits beside index.html, so relative assets,
// fonts and linked CSS resolve as they do on the page (no <base>, which would break #fragment links).
// The export copies only assets/ and named files, and check.mjs reads index.html or --file, so a
// preview never ships or gets checked by accident; a good join removes them all.
// Refused with a plain message, writing nothing: a marker with no close, a close with no open, a
// marker inside another section, an id used twice, a block file holding a section marker, a block file
// whose id is not in the shell, and (join only) a shell id with no block file.
// Exit 0 ok, 1 on a BlocksError, 2 on bad arguments.
import { isMain } from './lib/cli.mjs';
import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

export class BlocksError extends Error {
  constructor(message) { super(message); this.name = 'BlocksError'; }
}

const MARKER = /<!--\s*(\/?)section:([\w-]+)\s*-->/g;
const ANY_MARKER = /<!--\s*\/?section:/;

// The shell text and each block, found by reading the markers in order.
export function parse(text) {
  const blocks = new Map();
  const parts = []; // shell pieces: text, then an id placeholder object
  let open = null, last = 0;
  for (const m of text.matchAll(MARKER)) {
    const [whole, slash, id] = m;
    if (!slash) {
      if (open) throw new BlocksError(`section "${id}" opens inside section "${open.id}", which is not closed`);
      if (blocks.has(id)) throw new BlocksError(`section "${id}" appears twice`);
      open = { id, from: m.index + whole.length, markStart: m.index };
      parts.push(text.slice(last, open.from));
    } else {
      if (!open) throw new BlocksError(`the close marker for section "${id}" has no open marker`);
      if (open.id !== id) throw new BlocksError(`section "${open.id}" is closed by the marker for "${id}"`);
      blocks.set(id, text.slice(open.from, m.index));
      last = m.index;
      open = null;
    }
  }
  if (open) throw new BlocksError(`section "${open.id}" is never closed`);
  parts.push(text.slice(last));
  // shell = parts glued with nothing between (each block emptied)
  return { shell: parts.join(''), ids: [...blocks.keys()], blocks };
}

const paths = (site) => ({
  index: join(site, 'index.html'),
  build: join(site, 'build'),
  shell: join(site, 'build', 'shell.html'),
  dir: join(site, 'build', 'blocks'),
});
const previewFile = (site, id) => join(site, `preview-${id}.html`);
const PREVIEW = /^preview-[\w-]+\.html$/;

function writeAtomic(file, data) {
  const tmp = `${file}.tmp-${process.pid}`;
  writeFileSync(tmp, data);
  renameSync(tmp, file);
}

function read(file, what) {
  if (!existsSync(file)) throw new BlocksError(`${what} not found: ${file}`);
  return readFileSync(file, 'utf8');
}

// Fill the shell's emptied blocks from files. Returns the joined text.
function fill(shellText, dir, { allowMissing }) {
  const { ids, blocks: inShell } = parse(shellText);
  for (const [id, body] of inShell) {
    if (body !== '') throw new BlocksError(`the shell has content inside section "${id}"; edit build/blocks/${id}.html instead`);
  }
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.html')) : [];
  const fileIds = files.map((f) => f.slice(0, -5));
  for (const fid of fileIds) {
    if (!ids.includes(fid)) throw new BlocksError(`block file ${fid}.html has no section "${fid}" in the shell`);
  }
  const text = new Map();
  for (const id of ids) {
    if (!fileIds.includes(id)) {
      if (!allowMissing) throw new BlocksError(`no block file for section "${id}"`);
      text.set(id, '');
      continue;
    }
    const body = readFileSync(join(dir, `${id}.html`), 'utf8');
    if (ANY_MARKER.test(body)) throw new BlocksError(`block file ${id}.html holds a section marker; markers belong in the shell only`);
    text.set(id, body);
  }
  // Re-walk the shell: each open marker is directly followed by its close marker.
  let out = '', last = 0;
  for (const m of shellText.matchAll(MARKER)) {
    if (!m[1]) { out += shellText.slice(last, m.index + m[0].length); out += text.get(m[2]); last = m.index + m[0].length; }
    else { out += shellText.slice(last, m.index); last = m.index; }
  }
  return out + shellText.slice(last);
}

export function split(site) {
  const p = paths(site);
  const text = read(p.index, 'index.html');
  const { shell, ids, blocks } = parse(text);
  mkdirSync(p.dir, { recursive: true });
  for (const f of readdirSync(p.dir)) {
    if (f.endsWith('.html') && !ids.includes(f.slice(0, -5))) rmSync(join(p.dir, f));
  }
  writeFileSync(p.shell, shell);
  for (const [id, body] of blocks) writeFileSync(join(p.dir, `${id}.html`), body);
  return { ids };
}

export function join_(site) {
  const p = paths(site);
  const shell = read(p.shell, 'build/shell.html');
  const out = fill(shell, p.dir, { allowMissing: false });
  writeAtomic(p.index, out);
  for (const f of readdirSync(site)) if (PREVIEW.test(f)) rmSync(join(site, f), { force: true });
  return { ids: parse(shell).ids };
}
export { join_ as join };

export function get(site, id) {
  const file = join(paths(site).dir, `${id}.html`);
  if (!/^[\w-]+$/.test(id) || !existsSync(file)) throw new BlocksError(`no block file for section "${id}"`);
  return readFileSync(file, 'utf8');
}

export function preview(site, id) {
  const p = paths(site);
  const shell = read(p.shell, 'build/shell.html');
  if (!/^[\w-]+$/.test(id)) throw new BlocksError(`not a section id: ${id}`);
  if (!parse(shell).ids.includes(id)) throw new BlocksError(`section "${id}" is not in the shell`);
  const out = fill(shell, p.dir, { allowMissing: true });
  const file = previewFile(site, id);
  writeFileSync(file, out);
  return file;
}

function cli(argv) {
  const [cmd, site, id] = argv;
  const need = { split: 2, join: 2, get: 3, preview: 3 }[cmd];
  if (!need || argv.length !== need) {
    console.error('usage: blocks.mjs split|join <site>  |  blocks.mjs get|preview <site> <id>');
    return 2;
  }
  try {
    if (cmd === 'split') console.log(split(site).ids.join('\n'));
    else if (cmd === 'join') console.log(join_(site).ids.join('\n'));
    else if (cmd === 'get') process.stdout.write(get(site, id));
    else console.log(preview(site, id));
    return 0;
  } catch (e) {
    if (!(e instanceof BlocksError)) throw e;
    console.error(`blocks: ${e.message}`);
    return 1;
  }
}

if (isMain(import.meta.url, process.argv[1])) process.exitCode = cli(process.argv.slice(2));
