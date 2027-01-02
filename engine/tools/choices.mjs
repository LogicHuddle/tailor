#!/usr/bin/env node
// Design choices: validate them, render a page to pick from, record the pick.
//
//   node engine/tools/choices.mjs validate sites/<slug>
//   node engine/tools/choices.mjs render   sites/<slug>
//   node engine/tools/choices.mjs pick     sites/<slug> <id>
//   node engine/tools/choices.mjs log      sites/<slug>
//   node engine/tools/choices.mjs log-draft sites/<slug>
//   node engine/tools/choices.mjs keep-draft sites/<slug>
//   node engine/tools/choices.mjs styles   sites/<slug>
//   node engine/tools/choices.mjs backfill-styles <sites folder>
//
// Reads sites/<slug>/choices.json (format: playbook/DIRECTIONS.md section 4b).
//   validate  three choices, ids a, b, c with slots familiar, different, pick; or five, adding the free cards d and e
//             (each with a one-sentence "bet"), with a "shortlist" of the three shown that includes a and the
//             recommended card and matches the critic's "Shortlist:" line; the rules between cards (families, motion,
//             axes, b/a) apply to the shown three, and a benched card needs its own skeleton; and a
//             "recommend_reason" (one sentence on why the recommended card beats the other two);
//             fields present, dials 1-10, colours as hex, ink on ground >= 4.5:1, previews exist,
//             each card has a "philosophy" and six "axes" with fixed values (skeleton, type_voice, colour_use,
//             density, motion_idea, imagery; density must match the density dial), every card has its own
//             skeleton, every pair differs on 3 axes and b (different) from a (familiar) on 4, including
//             skeleton and motion_idea (playbook/DECISIONS.md), each card's "starts_from" (a list) and
//             "motion_from" name found facts in facts.json (sample facts too in idea mode); the directions log
//             (last 30 rows from other slugs): the recommended card may not repeat a recommended or picked card's
//             skeleton and lead study (problem), any card repeating a logged card's skeleton and lead study is a
//             warning, and one study leading more than a third of the rows is a warning; motion: the recommended choice cinematic at
//             8+, the others at 7+, and at least one choice family "motion-led", unless "quiet_reason"
//             is set (playbook/LESSONS.md #9, DIRECTIONS.md 3); design
//             thinking: each choice names its family, at least two families across the choices, the
//             styles/ and motion/ library files it used, a "why_these" paragraph and a separate
//             critic's "critique" file (DIRECTIONS.md 2b, 3b); every card needs a section in that file
//             ("### a: <name>", "(re-check)" allowed, the last section per id wins) with "Name swap: pass"
//             and "Verdict: keep", unless the card has "unchecked": true (then a warning). Warns when a choice drops a brand
//             colour listed in facts.json, when every card starts from the same single fact, when "shape" is not a known value, and when "shape" is
//             "one-product-variants" but no choice's hero pattern is a stage and there is no
//             "no_stage_reason" (DIRECTIONS.md 3, sections/09 "The stage"), and when no choice's hero
//             pattern is "step by step" and there is no "no_steps_reason" (DIRECTIONS.md 3). A card led by an object drawn flat
//             (flatObject) needs "flat_reason": a problem on the recommended card, a warning on the others;
//             imagery "3d-object" needs one of the 3D guides in motion_files (LESSONS.md #44).
//   render    writes choices/index.html, the page the person picks from, with every preview running
//             live (desktop and phone size); reduced-motion stills taken with headless Chrome are the
//             stand-in for visitors who ask for reduced motion (skipped if Chrome is not found)
//             also loads each preview on a 390px phone and writes choices/preview-check.json ({ id: [fault] }:
//             overflow, no h1, placeholder text, numbers not in facts.json); validate and pick turn each fault
//             into a problem, render does not (it measures again); with no Chrome, or in a paper run, the file
//             is deleted, and a missing file is no problem
//   pick      sets "picked", writes design.json (the contract for the build, with quiet_reason if set), and writes the site's
//             one "picked" row in DIRECTIONS-LOG.md beside the site folder (sites/DIRECTIONS-LOG.md)
//   log       validates (a missing preview is allowed: the log is written before the previews exist), then
//             writes one row per card ("offered", the recommended one "recommended", a card not shortlisted "benched")
//             to the same log; a re-run
//             replaces this site's earlier offered rows
//   log-draft a fast run has no choices.json: logs the one design.json as a "draft" row (card fast, slot draft)
//             and replaces this site's earlier draft row. Refuses, exits 1 and writes nothing when the design has no
//             lead style or photo_use, when its lead style or full-bleed first screen is blocked (below), or when it
//             repeats another site's skeleton and lead study (not for a restyle, which keeps its original's idea); pick later replaces it with the picked row. When a fast run
//             is carried on to a full run its files move to <site>/fast/, and validate then refuses a shown card
//             with the same axes.skeleton and axes.motion_idea as <site>/fast/design.json (problem; only one of the two
//             is a warning). In other sites' runs a "draft" row counts like "picked" for the recommended-card problem.
//   keep-draft a full run that keeps its quick draft has no pick: writes design.json as the site's one "picked" row
//             (card fast, slot draft) and removes this site's other rows. Safe to run again
//   styles    lists every style in playbook/styles/ with its recent count, and whether it is allowed or blocked and
//             why; then the full-bleed count and up to ten recent sites' first screens (check/desktop.png). The site
//             folder need not exist yet
//   backfill-styles  fills missing lead style and photo use cells in <sites folder>/DIRECTIONS-LOG.md from each site's
//             design.json (picked and draft rows only), and the colour strategy where it is given. With no photo_use there, colour_use photo-led reads as full-bleed,
//             anything else stays unknown. Safe to run again
// Style limits (STYLE_LIMITS; DIRECTIONS.md section 5): the lead style is the first entry in "styles". Repeats count
// sites, not rows: one design per site (picked, else recommended, else draft), the last 30 other sites. Blocked: a lead
// style any of the last 3 sites used, or 4 of the 30; a full-bleed photo first screen when 10 of the 30 have one. Unknown
// never counts. A problem for the recommended card and for log-draft, a warning for other cards. Only "style_reason" on
// the card, quoting the owner's words that name the style, lifts it. "restyle_of" leaves the original site out.
// Look limits (LOOK_LIMITS; COLOR.md "Calm by default"): every design names its colour_strategy. A calm one (restrained,
// committed) needs a quiet palette (lib/colour.mjs); a bold one (full, drenched) needs a colour_reason, and is blocked when
// any of the last 4 sites was bold, unless that reason quotes the owner asking for colour. A first screen with no photo is
// blocked when 3 of the last 5 had none, unless no_photo_reason says why.
// The browser: $CHROME_PATH, else Chrome, Chromium, Edge or Brave.
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isMain } from './lib/cli.mjs';
import { contrast } from './palette.mjs';
import { COLOUR_STRATEGIES, isBold, paletteProblems } from './lib/colour.mjs';
import { chromeCommand, chromeFlags, findChrome, launch, NO_BROWSER, sleep } from './lib/chrome.mjs';
import { loadFacts, numbersAllowed } from './lib/facts.mjs';
import { factCoverage } from './check.mjs';
import { draftOf, modeOf, readState } from './state.mjs';

export { findChrome };

const PLAYBOOK = fileURLToPath(new URL('../../playbook/', import.meta.url));
const REQUIRED = ['id', 'name', 'thesis', 'refuses', 'world', 'hero', 'theme', 'colors', 'type',
  'dials', 'imagery', 'interaction', 'nav', 'first_viewport', 'risk', 'preview'];
const FAMILIES = ['artifact', 'visual-language', 'motion-led', 'spatial', 'illustrated'];
const SHAPES = ['one-product-variants', 'range', 'service', 'person', 'place'];
const MOTIONS = ['none', 'subtle', 'animated', 'cinematic'];
// Block moves: the per-site set of scroll-linked moves (playbook/MOTION.md, "Block moves")
export const BLOCK_MOVES = ['rise', 'widen', 'grow', 'cover', 'drift', 'rows', 'wash', 'type-scale', 'swap'];
export const BLOCK_EASINGS = ['cubic-bezier(.16,1,.3,1)', 'cubic-bezier(.23,1,.32,1)', 'cubic-bezier(.65,0,.35,1)',
  'cubic-bezier(.22,.7,.2,1)', 'cubic-bezier(.32,.72,0,1)'];
export const BLOCK_DIRECTIONS = ['up', 'down', 'left', 'right'];
// Moves a visitor sees at a join as a change. rise, rows, wash, type-scale and drift read as ordinary scrolling on
// their own (a trial built from type-scale, wash, rise and rows looked like a page with no transitions).
export const SEEN_MOVES = ['widen', 'grow', 'cover', 'swap'];
// The house joins: every set holds both, unless the choice is quiet (a Sony-trial finding, MOTION.md "Block moves").
export const HOUSE_MOVES = ['rise', 'cover'];
// The slots: a is the familiar card, b the very different one, c the Tailor's pick. A five-card run adds two free
// cards, d and e, with no slot rules: each states its own bet. The critic's shortlist names the three shown.
export const SLOTS = { a: 'familiar', b: 'different', c: 'pick', d: 'free', e: 'free' };
const ROLE_IDS = ['a', 'b', 'c'], FIVE_IDS = ['a', 'b', 'c', 'd', 'e'];
// The cards the owner sees: the shortlist of a five-card run, else every card.
export function shownChoices(data) {
  const all = Array.isArray(data?.choices) ? data.choices.filter(isObj) : [];
  const sl = Array.isArray(data?.shortlist) ? data.shortlist : null;
  return sl && all.length > 3 ? all.filter(c => sl.includes(c.id)) : all;
}
// The critic's "Shortlist: a, c, d" line in the critique file (the last one wins), as ids, or null.
export function critiqueShortlist(markdown) {
  let out = null;
  for (const line of String(markdown).split(/\r?\n/)) {
    const m = /^\s*(?:[-*]\s+)?(?:\*\*)?Shortlist(?:\*\*)?\s*:\s*(?:\*\*)?\s*(.+)$/i.exec(line);
    if (m) out = m[1].replace(/\*\*/g, '').split(/[,\s]+/).map(x => x.trim().toLowerCase()).filter(x => /^[a-z]$/.test(x));
  }
  return out;
}
// Fixed values for the axes (spec section 3). motion_idea is read from playbook/motion/ by motionIdeas().
export const AXES = {
  skeleton: ['rail-stage', 'board', 'route', 'split', 'scene', 'object-stage', 'index', 'document', 'gallery', 'statement', 'canvas', 'other'],
  type_voice: ['editorial', 'plain', 'display', 'technical', 'hand'],
  colour_use: ['light-ground', 'dark-ground', 'brand-ground', 'blocks', 'photo-led'],
  density: ['gallery', 'normal', 'packed'],
  imagery: ['type-led', 'photo', 'cut-out', 'footage', 'illustration', 'diagram', 'artefacts', '3d-object'],
};
const AXIS_NAMES = ['skeleton', 'type_voice', 'colour_use', 'density', 'motion_idea', 'imagery'];
export function motionIdeas() {
  return readdirSync(join(PLAYBOOK, 'motion')).filter(f => f.endsWith('.md') && f !== 'INDEX.md').map(f => f.slice(0, -3)).sort();
}
// The guides a 3D card can be built from: an object that opens or changes, a place to tour, a landscape, or 3D in general.
const GUIDES_3D = ['motion/modelled-object.md', 'motion/changeable-object.md', 'motion/place-tour.md', 'motion/realistic-3d-model.md', 'motion/3d-and-webgl.md'];
// A card led by one object that is drawn, not modelled or photographed: read from the axes alone (LESSONS.md #35).
export const flatObject = ax => ['illustration', 'diagram'].includes(ax?.imagery) &&
  (ax.skeleton === 'object-stage' || ['product-in-motion', 'drawn-object'].includes(ax.motion_idea));
// The axes on which two cards have different values.
export function axisDiff(a, b) {
  const x = isObj(a?.axes) ? a.axes : {}, y = isObj(b?.axes) ? b.axes : {};
  return AXIS_NAMES.filter(k => x[k] !== y[k]);
}
// How the first screen uses photographs.
export const PHOTO_USES = ['full-bleed', 'framed', 'cut-out', 'treated', 'none'];
// window: other sites looked back over; gap: a style rests for this many sites; uses, fullBleed: the most in the window.
export const STYLE_LIMITS = { window: 30, gap: 3, uses: 4, fullBleed: 10 };
// boldGap: after a site in bold colour, this many are calm; noPhoto: the most of the last noPhotoOf sites with no photo.
export const LOOK_LIMITS = { boldGap: 4, noPhoto: 3, noPhotoOf: 5 };
export function styleNames() {
  return readdirSync(join(PLAYBOOK, 'styles')).filter(f => f.endsWith('.md') && f !== 'INDEX.md').map(f => f.slice(0, -3)).sort();
}
// "styles/bauhaus.md", "playbook/styles/bauhaus.md" and "bauhaus" are one style; nothing is "unknown".
export function styleName(s) {
  return (typeof s === 'string' ? s : '').trim().toLowerCase().replace(/^.*\//, '').replace(/\.md$/, '').replace(/\|/g, '') || 'unknown';
}
const leadStyleOf = c => styleName(Array.isArray(c?.styles) ? c.styles[0] : c?.styles);
// A design's photo_use; an older design has none, and a photo-led one is read as full-bleed.
const photoUseOf = c => PHOTO_USES.includes(c?.photo_use) ? c.photo_use
  : isEmpty(c?.photo_use) && c?.axes?.colour_use === 'photo-led' ? 'full-bleed' : 'unknown';
const colourOf = c => COLOUR_STRATEGIES.includes(c?.colour_strategy) ? c.colour_strategy : 'unknown';
const densityBand = n => (n <= 3 ? 'gallery' : n <= 7 ? 'normal' : 'packed');
const MOODS = /\b(clean|modern|premium|sleek|minimal|bold|elegant|stunning)\b/i;
const HEX = /^#[0-9a-fA-F]{6}$/;
const NOT_LOCKED = ['motion map', 'micro-interactions in full', 'phone and touch version', 'copy polish', 'page details'];
const LOG_HEAD = `# Directions log

One row per card offered, newest last (a card the critic left off the shortlist is \`benched\`); a picked site keeps one row, the card it built, and a fast draft keeps one \`draft\` row until a full run picks, or keeps it (\`keep-draft\` makes it the picked row). \`choices.mjs log\` writes the offered cards, \`log-draft\` writes a fast run's one \`draft\` card and \`pick\` writes the picked one. The last three columns, the lead style, how the first screen uses photos and the colour strategy, are \`unknown\` or missing in older rows; \`choices.mjs backfill-styles\` fills them. \`choices.mjs validate\` reads the last 30 rows from other sites. A recommended card may not repeat the skeleton and lead study of a recommended or picked row. Any other repeat of skeleton and lead study is a warning, and so is one study leading more than a third of the rows. Styles are limited by site: \`choices.mjs styles\` shows which are blocked (\`playbook/DIRECTIONS.md\` §5).

| date | slug | kind | card | slot | status | skeleton | lead study | motion_idea | display face | dials V/M/D | lead style | photo use | colour strategy |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
`;

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const isEmpty = v => v === undefined || v === null || v === '' ||
  (Array.isArray(v) && !v.length) || (isObj(v) && !Object.keys(v).length);
const words = s => String(s ?? '').split(/\s+/).filter(Boolean).length;
const isFile = p => { try { return statSync(p).isFile(); } catch { return false; } };
const dialsOf = c => { const d = isObj(c.dials) ? c.dials : {}; return [d.variance, d.motion, d.density]; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const logPathFor = (site, log) => log ?? join(dirname(resolve(site)), 'DIRECTIONS-LOG.md');
// The site's slug: choices.json's "slug", else the site folder's name.
const slugOf = (data, site) => data.slug ?? basename(resolve(site));

function readJson(p) { return JSON.parse(readFileSync(p, 'utf8')); }

const cellsOf = line => line.trim().replace(/^\|+|\|+$/g, '').split('|').map(c => c.trim());
const isRow = c => c.length >= 8 && c[0] !== 'date' && !/^[-: ]*$/.test(c[0]);
const NEW_ROW = 11, FULL_ROW = 14;     // 11 columns, then lead style, photo use and colour strategy at the end
const OLD_ROW = 8;
// The two last cells. An old 8-column row gets them after its own eight, so none of its cells move.
const styleAt = c => (c.length >= NEW_ROW ? NEW_ROW : OLD_ROW);
const known = v => (v && v !== 'unknown' ? v : null);

// A card's lead study: studies[0] as an sNN id (or its name), else "none".
export function leadOf(c) {
  const s = Array.isArray(c.studies) ? c.studies[0] : undefined;
  const raw = isObj(s) ? (s.file ?? s.name ?? s.title) : s;
  const text = String(raw ?? '').trim();
  if (!text) return 'none';
  return (text.match(/(?:^|\/)(s\d+)/) ?? [])[1] ?? text.replace(/^.*\//, '').replace(/\.md$/, '');
}

// Every row of the directions log, oldest first. Old 8-column rows count as picked sites with no skeleton or lead
// study, so they never match a repeat. style and photo are null when unknown.
export function readLog(path) {
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8').split('\n').map(cellsOf).filter(isRow).map(c => {
    const at = styleAt(c), look = { style: known(c[at] && styleName(c[at])), photo: known(c[at + 1]),
      colour: c.length >= NEW_ROW ? known(c[at + 2]) : null };     // an 8-column row never gets the third cell: at 11 it would read as a newer row
    return c.length >= NEW_ROW
      ? { slug: c[1], status: c[5], skeleton: c[6], lead: c[7], motion_idea: c[8], ...look }
      : { slug: c[1], status: 'picked', skeleton: null, lead: null, motion_idea: null, ...look };
  });
}
// The last n rows from slugs other than those in skip.
const recentLog = (path, n, skip) => readLog(path).filter(r => !skip.includes(r.slug)).slice(-n);

// One design per site, in log order: its picked row, else its recommended one, else its draft (the latest of a kind).
const COUNTS = ['draft', 'recommended', 'picked'];
export function countedSites(rows) {
  const best = new Map();
  rows.forEach((r, i) => {
    const rank = COUNTS.indexOf(r.status);
    if (rank >= 0 && rank >= (best.get(r.slug)?.rank ?? 0)) best.set(r.slug, { ...r, rank, i });
  });
  return [...best.values()].sort((a, b) => a.i - b.i);
}

// What the limits say for one site: { sites, count(style), style(name) -> why blocked or '', photo(use) and
// bold(strategy) -> the same }.
// A site that already logged this look keeps its place: only the sites logged before it count, so a later site in
// a parallel run never blocks an earlier one.
function lookLimits(logPath, slug, restyleOf) {
  const L = STYLE_LIMITS, rows = readLog(logPath), own = countedSites(rows).find(r => r.slug === slug);
  const others = held => countedSites((held ? rows.slice(0, own.i) : rows).filter(r => r.slug !== slug && r.slug !== restyleOf)).slice(-L.window);
  const sites = others(false);
  return {
    sites,
    count: name => sites.filter(r => r.style === name).length,
    style(name) {
      const list = others(own?.style === name), near = list.slice(-L.gap).filter(r => r.style === name), used = list.filter(r => r.style === name).length;
      return [near.length && `one of the last ${L.gap} sites used it (${near.map(r => r.slug).join(', ')})`,
        used >= L.uses && `${used} of the last ${L.window} sites used it (the limit is ${L.uses})`].filter(Boolean).join('; ');
    },
    bold(strategy) {
      const near = isBold(strategy) ? others(isBold(own?.colour)).slice(-LOOK_LIMITS.boldGap).filter(r => isBold(r.colour)) : [];
      return near.length ? `one of the last ${LOOK_LIMITS.boldGap} sites was bold (${near.map(r => r.slug).join(', ')})` : '';
    },
    noPhoto(use) {
      const used = use === 'none' ? others(own?.photo === use).slice(-LOOK_LIMITS.noPhotoOf).filter(r => r.photo === use).length : 0;
      return used >= LOOK_LIMITS.noPhoto ? `${used} of the last ${LOOK_LIMITS.noPhotoOf} sites have none` : '';
    },
    photo(use) {
      const used = use === 'full-bleed' ? others(own?.photo === use).filter(r => r.photo === use).length : 0;
      return used >= L.fullBleed ? `${used} of the last ${L.window} sites open on one (the limit is ${L.fullBleed})` : '';
    },
  };
}

// style_reason counts only when it quotes the owner, in double quotes, and the quoted words name the style.
export function reasonNames(reason, style) {
  if (typeof reason !== 'string') return false;
  const stems = style.split('-').filter(w => w.length > 2 && !['led', 'neo', 'and'].includes(w)).map(w => w.slice(0, 5));
  return [...reason.matchAll(/["“”]([^"“”]+)["“”]/g)].some(([, q]) => stems.some(w => q.toLowerCase().includes(w)));
}

// colour_reason lifts the bold limit only when it quotes the owner asking for colour.
const asksForColour = reason => [...String(reason ?? '').matchAll(/["“”]([^"“”]+)["“”]/g)]
  .some(([, q]) => /colou?r|bright|bold|vivid|vibrant|loud|neon/i.test(q));

// The blocks on one design, as messages; `lifted` names the field that allows one anyway.
function lookBlocks(limits, c) {
  const style = leadStyleOf(c), use = photoUseOf(c), a = limits.style(style), b = limits.photo(use), d = limits.bold(colourOf(c)), e = limits.noPhoto(use);
  const byStyle = reasonNames(c.style_reason, style) && 'style_reason quotes the owner';
  return [
    a && { lifted: byStyle, text: `lead style ${style} is blocked: ${a}; take a style \`choices.mjs styles\` allows (DIRECTIONS.md 5)` },
    b && { lifted: byStyle, text: `a full-bleed photo first screen is blocked: ${b}; frame, cut out or treat the photo, or lead with something else (DIRECTIONS.md 5)` },
    d && { lifted: asksForColour(c.colour_reason) && 'colour_reason quotes the owner', text: `bold colour is blocked: ${d}; make this one calm, restrained or committed (COLOR.md "Calm by default")` },
    e && { lifted: words(c.no_photo_reason) >= 6 && 'no_photo_reason says why', text: `a first screen with no photo is blocked: ${e}; frame, cut out or treat one, or say in no_photo_reason why there is nothing real to show (DIRECTIONS.md 5)` },
  ].filter(Boolean);
}
// What is wrong with a design's colours: no strategy, a bold one with no reason, a calm one with a loud palette.
function colourProblems(c, brand) {
  if (!COLOUR_STRATEGIES.includes(c.colour_strategy))
    return [`colour_strategy must be one of ${COLOUR_STRATEGIES.join(', ')} (COLOR.md step 2), got ${JSON.stringify(c.colour_strategy)}`];
  if (isBold(c.colour_strategy)) return words(c.colour_reason) >= 6 ? []
    : [`colour_reason missing: "${c.colour_strategy}" is bold colour, so say in one sentence what in this subject needs it, or make it calm`];
  return paletteProblems(c.colors, { brand }).map(p => `colour_strategy is "${c.colour_strategy}" but ${p}. Change the colours, not the motion (COLOR.md "Calm by default")`);
}
const badPhotoUse = c => PHOTO_USES.includes(c.photo_use) ? ''
  : `photo_use must be one of ${PHOTO_USES.join(', ')}: how the first screen uses photographs, got ${JSON.stringify(c.photo_use)}`;
// The first row whose skeleton and lead study a design repeats.
const repeats = (r, c) => r.skeleton !== null && r.lead !== null && r.skeleton === c.axes.skeleton && r.lead === leadOf(c);

// The styles command: every style with its count and, when blocked, why; and recent sites' first screens.
export function styleReport(siteDir, { log } = {}) {
  const site = resolve(siteDir), logPath = logPathFor(site, log);
  let design = {};
  try { design = readJson(join(site, 'design.json')); } catch { /* not designed yet */ }
  const limits = lookLimits(logPath, design.slug ?? basename(site), design.restyle_of);
  return {
    sites: limits.sites.length,
    styles: styleNames().map(name => ({ name, count: limits.count(name), why: limits.style(name) })),
    bold: { count: limits.sites.slice(-LOOK_LIMITS.boldGap).filter(r => isBold(r.colour)).length, why: limits.bold('full') },
    noPhoto: { count: limits.sites.slice(-LOOK_LIMITS.noPhotoOf).filter(r => r.photo === 'none').length, why: limits.noPhoto('none') },
    fullBleed: { count: limits.sites.filter(r => r.photo === 'full-bleed').length, why: limits.photo('full-bleed') },
    screens: limits.sites.map(r => join(dirname(logPath), r.slug, 'check', 'desktop.png')).filter(isFile).slice(-10).reverse(),
  };
}

// Fills the missing lead style, photo use and colour strategy of picked and draft rows from each site's design.json.
export function backfillStyles(sitesDir, { log } = {}) {
  const dir = resolve(sitesDir), logPath = log ?? join(dir, 'DIRECTIONS-LOG.md');
  if (!existsSync(logPath)) throw new Error(`no ${logPath}`);
  const before = readFileSync(logPath, 'utf8');
  let filled = 0;
  const fill = line => {
    const c = cellsOf(line);
    if (!isRow(c) || (c.length >= NEW_ROW && !['picked', 'draft'].includes(c[5]))) return line;
    const at = styleAt(c), style = known(c[at]), photo = known(c[at + 1]);
    const wantsColour = c.length >= NEW_ROW && !known(c[at + 2]);
    if (style && photo && !wantsColour) return line;
    let d;
    try { d = readJson(join(dir, c[1], 'design.json')); } catch { return line; }
    if (!isObj(d)) return line;
    const cells = [...c.slice(0, at), style ?? leadStyleOf(d), photo ?? photoUseOf(d)];
    if (c.length >= NEW_ROW && (c.length > at + 2 || colourOf(d) !== 'unknown')) cells.push(known(c[at + 2]) ?? colourOf(d));
    if (cells.join('|') === c.join('|')) return line;
    filled++;
    return `| ${cells.join(' | ')} |`;
  };
  rewriteLog(logPath, () => false, [], { edit: fill });
  return { filled, changed: readFileSync(logPath, 'utf8') !== before, logPath };
}

// Rewrites the log: keep the lines `drop` does not claim (cells of a row), then add rows. An old 8-, 11-
// or 13-column header block (title, prose, table header and separator) is replaced by LOG_HEAD; its rows stay.
// `inPlace` puts the new rows where the first dropped one stood; `edit` maps every kept line.
function rewriteLog(logPath, drop, rows, { inPlace = false, edit = l => l } = {}) {
  const head = LOG_HEAD.trimEnd().split('\n');
  let lines = existsSync(logPath) ? readFileSync(logPath, 'utf8').replace(/\n+$/, '').split('\n') : head;
  const h = lines.findIndex(l => { const c = cellsOf(l); return c[0] === 'date' && c.length < FULL_ROW; });
  if (h >= 0) {
    const end = h + 1 + (/^[-|: ]+$/.test(lines[h + 1] ?? '') ? 1 : 0);
    lines = [...head, ...lines.slice(0, end).filter(l => isRow(cellsOf(l))), ...lines.slice(end)];
  }
  const dropped = l => { const c = cellsOf(l); return isRow(c) && drop(c); };
  const first = lines.findIndex(dropped), at = inPlace && first >= 0 ? first : lines.length;
  const keep = part => part.filter(l => !dropped(l)).map(edit);
  writeFileSync(logPath, [...keep(lines.slice(0, at)), ...rows, ...keep(lines.slice(at))].join('\n') + '\n');
}
// A site that logs the same lead style, photo use and colour strategy again keeps its place in the log; a new look goes to the end.
const samePlace = (logPath, slug, c) => {
  const own = countedSites(readLog(logPath)).find(r => r.slug === slug);
  return { inPlace: Boolean(own) && own.style === known(leadStyleOf(c)) && own.photo === known(photoUseOf(c)) && (own.colour ?? known(colourOf(c))) === known(colourOf(c)) };
};

function logRow(data, slug, c, status) {
  const d = dialsOf(c), ax = isObj(c.axes) ? c.axes : {};
  const face = ((isObj(c.type) && c.type.display) || '') + (data.brand ? ' (brand)' : '');   // never 'undefined'
  return `| ${today()} | ${slug} | ${data.kind ?? ''} | ${c.id} | ${c.slot ?? ''} | ${status} | ${ax.skeleton ?? ''} | ` +
    `${leadOf(c)} | ${ax.motion_idea ?? ''} | ${face} | ${d[0]}/${d[1]}/${d[2]} | ${leadStyleOf(c)} | ${photoUseOf(c)} | ${colourOf(c)} |`;
}

// The frame (step 3): what the site is for and who asks what. Problems come back as messages; callers treat them as warnings.
export function frameProblems(frame) {
  if (!isObj(frame)) return ['frame missing: write site_type, goal and visitors (step 3)'];
  const out = [];
  const text = v => typeof v === 'string' && v.trim() !== '';
  if (!text(frame.site_type)) out.push('frame.site_type missing or empty');
  if (!text(frame.goal)) out.push('frame.goal missing or empty');
  const v = frame.visitors;
  if (!Array.isArray(v) || !v.length || !v.every(x => isObj(x) && text(x.who) && text(x.question)))
    out.push('frame.visitors must be a non-empty list of { who, question }');
  return out;
}

function check(site, data, logPath, mode = 'full') {
  const problems = [], warnings = [];
  // all: every card written; choices: the cards shown (a five-card run's shortlist); benched: written, not shown
  const all = Array.isArray(data.choices) ? data.choices.filter(isObj) : [];
  const five = all.length === 5;
  if (all.length !== 3 && !five) problems.push(`want 3 choices, or 5 with a shortlist of 3, found ${all.length}`);
  const ids = all.map(c => c.id);
  if (new Set(ids).size !== ids.length) problems.push(`choice ids repeat: ${JSON.stringify(ids)}`);
  const wantIds = five ? FIVE_IDS : ROLE_IDS;
  if ((five || all.length === 3) && wantIds.some(k => !ids.includes(k)))
    problems.push(`choice ids must be ${wantIds.join(', ')}, found ${JSON.stringify(ids)}`);
  for (const c of all)
    if (c.id in SLOTS && c.slot !== SLOTS[c.id]) problems.push(`${c.id}: slot must be "${SLOTS[c.id]}"`);
  let shortlist = null;
  if (five) {
    const sl = data.shortlist;
    if (!Array.isArray(sl) || sl.length !== 3 || new Set(sl).size !== 3 || !sl.every(x => ids.includes(x)))
      problems.push('shortlist must name three of the five cards, the ones the owner sees (DIRECTIONS.md 3b)');
    else {
      shortlist = sl;
      if (!sl.includes('a')) problems.push('shortlist must include a: the familiar card is always shown, so the owner has a safe choice');
    }
  } else if (data.shortlist !== undefined) problems.push('shortlist is only for a five-card run');
  const choices = shortlist ? all.filter(c => shortlist.includes(c.id)) : all;
  const benched = shortlist ? all.filter(c => !shortlist.includes(c.id)) : [];
  const isBenched = c => benched.includes(c);
  for (const c of all)
    if (c.slot === 'free' && words(c.bet) < 6)
      problems.push(`${c.id}: bet missing: a free card states its bet in one sentence of its own (DIRECTIONS.md 3)`);
  if (words(data.recommend_reason) < 8)
    problems.push('recommend_reason missing: one sentence on why the recommended card beats the other two');
  if (!ids.includes(data.recommended)) problems.push(`recommended '${data.recommended}' is not one of ${JSON.stringify(ids)}`);
  else if (shortlist && !shortlist.includes(data.recommended))
    problems.push(`recommended '${data.recommended}' is benched: recommend one of the shown cards ${JSON.stringify(shortlist)}`);

  for (const c of all) {
    const cid = c.id ?? '?';
    for (const f of REQUIRED) if (isEmpty(c[f]) && !(f === 'preview' && isBenched(c))) problems.push(`${cid}: missing ${f}`);
    ['variance', 'motion', 'density'].forEach((k, i) => {
      const v = dialsOf(c)[i];
      if (!Number.isInteger(v) || v < 1 || v > 10) problems.push(`${cid}: dial ${k} must be a whole number 1-10, got ${JSON.stringify(v)}`);
    });
    const col = isObj(c.colors) ? c.colors : {};
    for (const k of ['ground', 'ink', 'accent'])
      if (!HEX.test(String(col[k] ?? ''))) problems.push(`${cid}: colors.${k} must be #rrggbb, got ${JSON.stringify(col[k])}`);
    if (!(typeof col.carrier === 'string' && col.carrier in col)) problems.push(`${cid}: colors.carrier must name one of its colours`);
    if (HEX.test(String(col.ground ?? '')) && HEX.test(String(col.ink ?? ''))) {
      const r = contrast(col.ground, col.ink);
      if (r < 4.5) problems.push(`${cid}: ink on ground is ${r.toFixed(2)}:1, need 4.5`);
    }
    if (!['light', 'dark', 'mixed'].includes(c.theme)) problems.push(`${cid}: theme must be light, dark or mixed`);
    if (!['crisp', 'soft', 'playful'].includes(c.interaction)) problems.push(`${cid}: interaction must be crisp, soft or playful`);
    if (!isObj(c.type) || !c.type.display) problems.push(`${cid}: type.display missing`);
    if (!isObj(c.hero) || !c.hero.pattern || !c.hero.signature) problems.push(`${cid}: hero needs pattern and signature`);
    if (c.preview && !isBenched(c) && mode !== 'think-paper' && !existsSync(join(site, String(c.preview)))) problems.push(`${cid}: preview ${c.preview} not found`);
    const bad = badPhotoUse(c);
    if (bad) problems.push(`${cid}: ${bad}`);
    problems.push(...colourProblems(c, Boolean(data.brand)).map(p => `${cid}: ${p}`));
    for (const f of ['thesis', 'world'])
      if (MOODS.test(String(c[f] ?? '')) && words(c[f]) < 12)
        warnings.push(`${cid}: ${f} reads like a mood (${JSON.stringify(c[f])}); name things (DIRECTIONS.md section 3)`);
    if (c.motion !== undefined && c.motion !== null && !MOTIONS.includes(c.motion))
      problems.push(`${cid}: motion must be none, subtle, animated or cinematic`);
  }

  // design thinking (DIRECTIONS.md 2b, 3b, 4; LESSONS.md #10, #18, #19)
  for (const c of all)
    if (!(c.slot === 'free' && c.family === undefined) && !FAMILIES.includes(c.family)) problems.push(`${c.id}: family must be one of ${FAMILIES.join(', ')} (DIRECTIONS.md 2b)`);
  const fams = new Set(choices.map(c => c.family).filter(f => FAMILIES.includes(f)));
  if (choices.length >= 2 && fams.size < 2)
    problems.push(`every choice is family '${[...fams][0] ?? '?'}': at least one must come from another family (DIRECTIONS.md 2b)`);
  if (words(data.why_these) < 25)
    problems.push('why_these missing or too short: say the rut refused, the families on offer and what was dropped (DIRECTIONS.md 4)');
  for (const c of all) {
    for (const [key, folder] of [['styles', 'styles'], ['motion_files', 'motion']]) {
      const paths = Array.isArray(c[key]) ? c[key] : [];
      if (!paths.length) problems.push(`${c.id}: ${key} missing: name the playbook/${folder}/ files this card was designed from (DIRECTIONS.md 2b)`);
      for (const rel of paths) if (!isFile(join(PLAYBOOK, String(rel))) && !(key === 'styles' && styleNames().includes(styleName(rel)))) problems.push(`${c.id}: ${key}: playbook/${rel} not found`);
    }
  }
  if (shortlist && data.critique && isFile(join(site, String(data.critique)))) {
    const said = critiqueShortlist(readFileSync(join(site, String(data.critique)), 'utf8'));
    if (!said) problems.push('the critique has no "Shortlist: a, x, y" line: the critic chooses the three shown (DIRECTIONS.md 3b)');
    else if ([...said].sort().join() !== [...shortlist].sort().join())
      problems.push(`shortlist ${JSON.stringify(shortlist)} is not the critic's (${said.join(', ')}); copy the critic's shortlist, or re-check (DIRECTIONS.md 3b)`);
  }
  if (!data.critique || !isFile(join(site, String(data.critique))))
    problems.push('critique missing: a separate critic reviews the directions before previews, in choices/critique.md (DIRECTIONS.md 3b)'); else {
    const cards = critiqueCards(readFileSync(join(site, String(data.critique)), 'utf8'));
    for (const c of all) {
      if (c.unchecked === true) { warnings.push(`${c.id}: shown unchecked; run the critic on it before the person picks (DIRECTIONS.md 3b)`); continue; }
      const k = cards.get(c.id);
      if (!k || (k.swap === null && k.verdict === null)) { problems.push(`${c.id}: not checked by the critic; add its section to the critique file or mark the card unchecked (DIRECTIONS.md 3b)`); continue; }
      if (isBenched(c)) continue;   // a benched card may fail: that can be why it is benched
      if (k.swap === null) problems.push(`${c.id}: the critic's section has no "Name swap: pass" or "Name swap: fail" line (DIRECTIONS.md 3b)`);
      if (k.verdict === null) problems.push(`${c.id}: the critic's section has no "Verdict: keep" or "Verdict: replace" line (DIRECTIONS.md 3b)`);
      if (k.swap === 'fail') problems.push(`${c.id}: fails the name swap; change the idea and re-check it (DIRECTIONS.md 3b)`);
      if (k.verdict === 'replace') problems.push(`${c.id}: the critic said replace; replace the card and re-check it (DIRECTIONS.md 3b)`);
    }
  }

  // block moves (MOTION.md "Block moves"): 3 to 5 scroll-linked moves, one easing, one direction
  for (const c of all) {
    const bmv = c.block_moves;
    if (!isObj(bmv)) { problems.push(`${c.id}: block_moves missing: name 3 to 5 block moves, an easing and a direction (MOTION.md "Block moves")`); continue; }
    const moves = Array.isArray(bmv.moves) ? bmv.moves : [];
    const quiet = Boolean(data.quiet_reason);
    const unknown = moves.filter(m => !BLOCK_MOVES.includes(m) && !(quiet && m === 'still'));
    for (const m of unknown) problems.push(`${c.id}: block_moves: unknown move ${JSON.stringify(m)}; use ${BLOCK_MOVES.join(', ')}`);
    const set = new Set(moves);
    if (!unknown.length) {
      if (quiet ? (set.size < 1 || set.size > 5 || (set.has('still') && set.size > 1)) : (set.size < 3 || set.size > 5))
        problems.push(`${c.id}: block_moves: ${quiet ? '1 to 5 moves or "still"' : '3 to 5 moves'}, got ${set.size}`);
      else if (!quiet && !SEEN_MOVES.some(m => set.has(m)))
        problems.push(`${c.id}: block_moves: no move a visitor sees at a join; rise, rows, wash, type-scale and drift read as ` +
          `ordinary scrolling, so a set needs at least one of ${SEEN_MOVES.join(', ')}`);
      else if (!quiet && !HOUSE_MOVES.every(m => set.has(m)))
        problems.push(`${c.id}: block_moves: the house joins need rise and cover in every set (add ` +
          `${HOUSE_MOVES.filter(m => !set.has(m)).join(' and ')}), unless quiet_reason is set`);
    }
    if (!BLOCK_EASINGS.includes(bmv.easing)) problems.push(`${c.id}: block_moves: easing must be one of the curves in MOTION.md section 8`);
    if (!BLOCK_DIRECTIONS.includes(bmv.direction)) problems.push(`${c.id}: block_moves: direction must be ${BLOCK_DIRECTIONS.join(', ')}`);
  }

  // thread: an optional design choice, a line drawn down the page along a route the subject really has. A card
  // without one has no line. A card that chooses one names what it carries and where it ends; { "none" } from
  // older files still reads as no line.
  for (const c of all) {
    const t = c.thread, has = v => typeof v === 'string' && v.trim() !== '';
    if (t === undefined) continue;
    const keys = isObj(t) ? Object.keys(t).sort().join() : '';
    if (!(keys === 'carries,ends_at' && has(t.carries) && has(t.ends_at)) && !(keys === 'none' && has(t.none)))
      problems.push(`${c.id}: thread must be { "carries": "<what the line follows>", "ends_at": "<the one action>" }, ` +
        'each a non-empty string, or left out for a page with no line');
  }

  // motion: cinematic by default (LESSONS.md #9), and at least one choice is motion-led (DIRECTIONS.md 3)
  if (!data.quiet_reason && choices.length >= 2 && !choices.some(c => c.family === 'motion-led'))
    problems.push('no choice is family motion-led: at least one choice moves the subject, from the brief\'s ' +
      '"Motion from the images" (DIRECTIONS.md 3, motion/from-the-images.md); or set quiet_reason');
  if (!data.quiet_reason) {
    for (const c of choices) {
      const m = dialsOf(c)[1];
      const rec = c.id === data.recommended, floor = rec ? 8 : 7;
      if (c.slot === 'free' && !rec) continue;   // a free card sets its own motion, unless it is recommended
      if (Number.isInteger(m) && m < floor)
        problems.push(`${c.id}: motion ${m}, need ${floor}+ (${rec ? 'recommended choice is cinematic' : 'every choice moves'}); ` +
          "or set quiet_reason from the brief, in the client's words");
      if (rec && c.motion !== undefined && c.motion !== null && c.motion !== 'cinematic')
        problems.push(`${c.id}: the recommended choice is motion "cinematic" unless quiet_reason is set`);
    }
  }

  // philosophy and six axes (DECISIONS.md, "How the choices must differ")
  const ideas = motionIdeas();
  for (const c of all) {
    const cid = c.id ?? '?';
    if (words(c.philosophy) < 4) problems.push(`${cid}: philosophy missing: one sentence on how this page thinks`);
    if (!isObj(c.axes)) { problems.push(`${cid}: axes missing: ${AXIS_NAMES.join(', ')}`); continue; }
    for (const k of AXIS_NAMES) {
      const allowed = k === 'motion_idea' ? ideas : AXES[k];
      if (!allowed.includes(c.axes[k]))
        problems.push(`${cid}: axes.${k} must be one of ${allowed.join(', ')}, got ${JSON.stringify(c.axes[k])}`);
    }
    // a physical object: 3D or flat is decided, never drifted into (DIRECTIONS.md 3, LESSONS.md #44)
    const MODEL = 'motion/modelled-object.md', files = Array.isArray(c.motion_files) ? c.motion_files : [];
    if (c.axes.imagery === '3d-object' && !files.some(f => GUIDES_3D.some(g => String(f).endsWith(g))))
      problems.push(`${cid}: imagery 3d-object needs a 3D guide in motion_files: ${GUIDES_3D.join(', ')}`);
    if (flatObject(c.axes) && words(c.flat_reason) < 6) {
      const text = `${cid}: a physical object drawn flat needs flat_reason, a sentence on why flat beats a real 3D object here; ` +
        `or make it one (imagery "3d-object", ${MODEL}; DIRECTIONS.md 3)`;
      (c.id === data.recommended ? problems : warnings).push(text);
    }
    const note = c.axes.skeleton_note ?? c.skeleton_note;
    if (c.axes.skeleton === 'other' && !(typeof note === 'string' && note.trim()))
      problems.push(`${cid}: skeleton_note missing: skeleton "other" needs a note that says what it is`);
    const dn = dialsOf(c)[2];
    if (Number.isInteger(dn) && AXES.density.includes(c.axes.density) && c.axes.density !== densityBand(dn))
      problems.push(`${cid}: axes.density is "${c.axes.density}" but the density dial ${dn} means "${densityBand(dn)}" (1-3 gallery, 4-7 normal, 8-10 packed)`);
  }
  const withAxes = choices.filter(c => isObj(c.axes));
  const skels = withAxes.map(c => c.axes.skeleton).filter(Boolean);
  for (const s of new Set(skels.filter((s, i) => skels.indexOf(s) !== i)))
    problems.push(`same skeleton "${s}": every card needs its own`);
  for (const c of benched)
    for (const o of withAxes)
      if (isObj(c.axes) && c.axes.skeleton && c.axes.skeleton === o.axes.skeleton)
        problems.push(`${c.id}/${o.id}: benched card ${c.id} has the same skeleton "${c.axes.skeleton}" as shown card ${o.id}`);

  // every pair must really differ
  for (let i = 0; i < choices.length; i++) {
    for (let j = i + 1; j < choices.length; j++) {
      const a = choices[i], b = choices[j], pair = `${a.id}/${b.id}`;
      // the house joins are in every set, so they do not count towards a pair being the same
      const setOf = x => (isObj(x.block_moves) && Array.isArray(x.block_moves.moves)
        ? [...new Set(x.block_moves.moves)].filter(m => !HOUSE_MOVES.includes(m)).sort().join() : '');
      if (setOf(a) && setOf(a) === setOf(b)) warnings.push(`${pair}: same block moves; give each choice its own set so they move differently (MOTION.md "Block moves")`);
      if (isObj(a.axes) && isObj(b.axes)) {
        const diff = axisDiff(a, b);
        if (diff.length < 3) problems.push(`${pair}: differ on ${diff.length} axes (${diff.join(', ') || 'none'}); need 3`);
      }
    }
  }
  const ca = choices.find(c => c.id === 'a'), cb = choices.find(c => c.id === 'b');
  if (ca && cb && isObj(ca.axes) && isObj(cb.axes)) {
    const diff = axisDiff(cb, ca);
    if (diff.length < 4 || !diff.includes('skeleton') || !diff.includes('motion_idea'))
      problems.push('b/a: the very different card must differ from the familiar one on 4 axes, including skeleton and motion_idea' +
        ` (differs on ${diff.length}: ${diff.join(', ') || 'none'})`);
  }

  // repeats across runs (DIRECTIONS.md section 5): the last 30 rows from other sites, by skeleton and lead study
  const recent = recentLog(logPath, 30, [slugOf(data, site)]);
  // and by look: the lead style, the first screen's photo and bold colour, over the last other sites
  const limits = lookLimits(logPath, slugOf(data, site));
  for (const c of all) {
    for (const { text, lifted } of lookBlocks(limits, c)) {
      if (lifted) warnings.push(`${c.id}: ${text}. Allowed: ${lifted}`);
      else (c.id === data.recommended ? problems : warnings).push(`${c.id}: ${text}`);
    }
  }
  for (const c of all) {
    if (!isObj(c.axes)) continue;
    for (const r of recent) {
      if (!repeats(r, c)) continue;
      const msg = `${c.id}: repeats ${r.slug}'s ${r.status} card (skeleton ${r.skeleton} and lead study ${r.lead})`;
      if (c.id === data.recommended && ['recommended', 'picked', 'draft'].includes(r.status)) problems.push(msg);
      else warnings.push(msg);
    }
  }
  // the fast draft this run carried on from (its files moved to <site>/fast/): a shown card may not repeat it
  const fastPath = join(site, 'fast', 'design.json');
  if (isFile(fastPath)) {
    let fast = {};
    try { fast = readJson(fastPath); } catch { warnings.push('fast/design.json does not parse'); }
    const fa = isObj(fast.axes) ? fast.axes : {};
    if (fa.skeleton && fa.motion_idea) for (const c of shownChoices(data)) {
      if (!isObj(c.axes)) continue;
      const sk = c.axes.skeleton === fa.skeleton, mo = c.axes.motion_idea === fa.motion_idea;
      if (sk && mo) problems.push(`${c.id}: repeats the fast draft (skeleton ${fa.skeleton}, motion idea ${fa.motion_idea})`);
      else if (sk || mo) warnings.push(`${c.id}: shares the fast draft's ${sk ? `skeleton ${fa.skeleton}` : `motion idea ${fa.motion_idea}`}`);
    }
  }
  const share = new Map();
  for (const r of recent) if (r.lead && r.lead !== 'none') share.set(r.lead, (share.get(r.lead) ?? 0) + 1);
  for (const [study, count] of share)
    if (count > recent.length / 3) warnings.push(`${study} is on ${count} of the last ${recent.length} logged cards; lead with another study`);

  // facts.json: brand colours a choice drops (warning only), and the facts starts_from and motion_from point at
  let facts, factsRaw;
  try { factsRaw = loadFacts(site); facts = factsRaw.raw; }
  catch (e) {
    if (existsSync(join(site, 'facts.json'))) warnings.push(`facts.json does not parse: ${e.message}`);
    problems.push('facts.json missing: starts_from and motion_from need it');
  }
  const brandColors = isObj(facts?.brand?.colors) ? Object.entries(facts.brand.colors).filter(([, v]) => HEX.test(String(v))) : [];
  for (const c of all) {
    const have = new Set(Object.values(isObj(c.colors) ? c.colors : {}).map(v => String(v).toLowerCase()));
    for (const [name, hex] of brandColors)
      if (!have.has(hex.toLowerCase())) warnings.push(`${c.id}: drops the brand colour ${name} ${hex} from facts.json`);
  }
  if (factsRaw) {
    // usable: found facts, plus sample facts in idea mode
    const usable = new Set(factsRaw.facts.filter(f => f.status === 'found' || (f.status === 'sample' && factsRaw.mode === 'idea')).map(f => f.id));
    for (const c of all) {
      const cid = c.id ?? '?';
      if (!Array.isArray(c.starts_from) || !c.starts_from.length) problems.push(`${cid}: starts_from missing: name the facts this idea starts from`);
      else for (const id of c.starts_from)
        if (!usable.has(id)) problems.push(`${cid}: starts_from: no found fact '${id}' in facts.json`);
      if (typeof c.motion_from !== 'string' || !c.motion_from.trim()) problems.push(`${cid}: motion_from missing`);
      else if (!usable.has(c.motion_from)) problems.push(`${cid}: motion_from: no found fact '${c.motion_from}' in facts.json`);
    }
    const lists = choices.map(c => c.starts_from);
    if (choices.length >= 2 && lists.every(l => Array.isArray(l) && l.length === 1 && l[0] === lists[0][0]))
      warnings.push(`the cards all start from the same fact ('${lists[0][0]}'); give each its own starting point`);
  }
  // the subject's shape (warnings only): one product in variants should be offered a stage
  if (data.shape !== undefined && !SHAPES.includes(data.shape))
    warnings.push(`shape ${JSON.stringify(data.shape)} is not one of ${SHAPES.join(', ')} (DIRECTIONS.md 4b)`);
  if (data.shape === 'one-product-variants') {
    const hasStage = choices.some(c => isObj(c) && isObj(c.hero) && /stage/i.test(String(c.hero.pattern ?? '')));
    const reason = typeof data.no_stage_reason === 'string' && data.no_stage_reason.trim();
    if (!hasStage && !reason)
      warnings.push('shape is one-product-variants but no choice is a stage (sections/09 "The stage"); ' +
        'make one choice a stage, or set no_stage_reason from the brief (DIRECTIONS.md 3)');
    const hasSteps = choices.some(c => isObj(c) && isObj(c.hero) && /step[\s-]+by[\s-]+step/i.test(String(c.hero.pattern ?? '')));
    const stepsReason = typeof data.no_steps_reason === 'string' && data.no_steps_reason.trim();
    if (!hasSteps && !stepsReason)
      warnings.push('shape is one-product-variants but no choice tells it step by step (DIRECTIONS.md 3, "One object, step by step"); ' +
        'make one choice\'s hero.pattern "step by step", or set no_steps_reason from the brief');
  }
  warnings.push(...frameProblems(data.frame));
  // render's phone check of each preview (checkPreviews); a missing file is no problem
  const pc = join(site, 'choices', 'preview-check.json');
  if (existsSync(pc)) {
    let faults;
    try { faults = readJson(pc); } catch (e) { problems.push(`choices/preview-check.json is not valid JSON; run render again (${e.message})`); }
    if (faults) for (const [id, list] of Object.entries(isObj(faults) ? faults : {}))
      for (const f of Array.isArray(list) ? list : []) problems.push(`${id}: preview: ${f}`);
  }
  return { problems, warnings };
}

function load(site) {
  const p = join(site, 'choices.json');
  if (!existsSync(p)) throw new Error(`no ${p}`);
  return readJson(p);
}

// Reads the critic's card sections. A "### <id>: <name>" heading (or "... (re-check)") opens one;
// it runs to the next heading of level 3 or higher. The last section for an id wins.
export function critiqueCards(markdown) {
  const out = new Map();
  let cur = null;
  for (const line of String(markdown).split(/\r?\n/)) {
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) {
      const m = h[1].length === 3 && /^([a-z0-9]+)\s*:/i.exec(h[2]);
      if (m) { cur = { swap: null, verdict: null }; out.set(m[1].toLowerCase(), cur); }
      else if (h[1].length <= 3) cur = null;
      continue;
    }
    if (!cur) continue;
    const sw = /^\s*(?:[-*]\s+)?(?:\*\*)?Name swap(?:\*\*)?\s*:?\s*(?:\*\*)?\s*(pass|fail)\b\s*(?:[-—–:]|$)/i.exec(line);
    if (sw) cur.swap = sw[1].toLowerCase();
    const vd = /^\s*(?:[-*]\s+)?(?:\*\*)?Verdict(?:\*\*)?\s*:\s*(?:\*\*)?\s*(keep|replace)\b/i.exec(line);
    if (vd) cur.verdict = vd[1].toLowerCase();
  }
  return out;
}

export function validate(siteDir, { log } = {}) {
  const site = resolve(siteDir);
  let data;
  try { data = load(site); } catch (e) { return { ok: false, problems: [e.message], warnings: [] }; }
  if (!isObj(data)) return { ok: false, problems: ['choices.json must hold an object'], warnings: [] };
  let mode;
  try { mode = modeOf(site); } catch (e) { return { ok: false, problems: [e.message], warnings: [] }; }
  const { problems, warnings } = check(site, data, logPathFor(site, log), mode);
  return { ok: problems.length === 0, problems, warnings };
}

function mustValidate(site, log, { ignore = () => false } = {}) {
  const r = validate(site, { log });
  r.problems = r.problems.filter(p => !ignore(p));
  if (r.problems.length) throw new Error(`choices.json does not validate; run: node engine/tools/choices.mjs validate ${site}\n` +
    r.problems.map(p => `  x ${p}`).join('\n'));
  return load(site);
}

export function pick(siteDir, id, { log, say = console.log } = {}) {
  const site = resolve(siteDir);
  const data = mustValidate(site, log);
  const chosen = data.choices.find(c => c.id === id);
  if (!chosen) throw new Error(`no choice '${id}'; have ${JSON.stringify(data.choices.map(c => c.id))}`);
  if (!shownChoices(data).includes(chosen)) throw new Error(`choice '${id}' is benched: pick one of the shown cards ${JSON.stringify(shownChoices(data).map(c => c.id))}`);
  if (data.picked && data.picked !== id) say(`note: changing the pick from ${data.picked} to ${id}`);
  data.picked = id;
  writeFileSync(join(site, 'choices.json'), JSON.stringify(data, null, 2) + '\n');
  const slug = slugOf(data, site);
  const design = { ...chosen, slug, brand: Boolean(data.brand), picked_on: today(), not_locked: NOT_LOCKED };
  // A quiet site's reason travels with the pick: the build reads QUIET from design.json (MOTION.md recipe J).
  const quietReason = String(data.quiet_reason ?? '').trim();
  if (quietReason) design.quiet_reason = quietReason;
  writeFileSync(join(site, 'design.json'), JSON.stringify(design, null, 2) + '\n');

  const logPath = logPathFor(site, log);
  rewriteLog(logPath, c => c[1] === slug, [logRow(data, slug, chosen, 'picked')], samePlace(logPath, slug, chosen));   // one row per site: a re-pick replaces it
  say(`picked ${id}: wrote ${join(site, 'design.json')} and logged it in ${logPath}`);
  return design;
}

export function logOffered(siteDir, { log, say = () => {} } = {}) {
  const site = resolve(siteDir);
  // The log is written at the end of the directions critique, before any preview exists, so only
  // a missing preview is let through; every other problem still blocks.
  const data = mustValidate(site, log, { ignore: p => /^[^:\s]+: preview .* not found$/.test(p) });
  const slug = slugOf(data, site);
  const shown = shownChoices(data);
  const rows = data.choices.map(c => logRow(data, slug, c,
    !shown.includes(c) ? 'benched' : c.id === data.recommended ? 'recommended' : 'offered'));
  const logPath = logPathFor(site, log);
  rewriteLog(logPath, c => c[1] === slug && ['offered', 'recommended', 'benched'].includes(c[5]), rows,
    samePlace(logPath, slug, data.choices.find(c => c.id === data.recommended)));
  say(`logged ${rows.length} cards in ${logPath}`);
  return rows;
}

export function logDraft(siteDir, { log, say = () => {} } = {}) {
  const site = resolve(siteDir);
  const design = readJson(join(site, 'design.json'));
  const ax = isObj(design.axes) ? design.axes : {};
  if (!ax.skeleton || !ax.motion_idea) throw new Error('design.json has no axes.skeleton and axes.motion_idea; fill them before log-draft');
  const slug = design.slug ?? basename(site), logPath = logPathFor(site, log), style = leadStyleOf(design);
  const problems = [];
  if (!styleNames().includes(style)) problems.push(`the lead style, the first entry in styles, must be a file in playbook/styles/, got ${JSON.stringify(style)}`);
  if (badPhotoUse(design)) problems.push(badPhotoUse(design));
  problems.push(...colourProblems(design, Boolean(design.brand)));
  if (!problems.length) {
    for (const { text, lifted } of lookBlocks(lookLimits(logPath, slug, design.restyle_of), design)) {
      if (lifted) say(`note: ${text}. Allowed: ${lifted}`);
      else problems.push(text);
    }
    // a restyle keeps its original's idea and motion, so its layout is judged against that site, not the log
    const twin = !design.restyle_of && recentLog(logPath, 30, [slug]).find(r => COUNTS.includes(r.status) && repeats(r, design));
    if (twin) problems.push(`repeats ${twin.slug}'s ${twin.status} card (skeleton ${twin.skeleton} and lead study ${twin.lead}); change the layout or the lead study, not the motion level`);
  }
  if (problems.length) throw new Error(`log-draft refused; nothing was logged:\n${problems.map(p => `  x ${p}`).join('\n')}`);
  const rowText = logRow(design, slug, { ...design, id: 'fast', slot: 'draft' }, 'draft');
  rewriteLog(logPath, c => c[1] === slug && c[5] === 'draft', [rowText], samePlace(logPath, slug, design));
  say(`logged the fast draft in ${logPath}`);
  return rowText;
}

// A kept draft (state.mjs carry keep) is the site's picked design: its one row says so.
export function logKept(siteDir, { log, say = () => {} } = {}) {
  const site = resolve(siteDir);
  if (draftOf(readState(site)) !== 'kept') throw new Error('keep-draft is only for a run that keeps its quick draft (state.mjs carry keep)');
  const design = readJson(join(site, 'design.json'));
  const ax = isObj(design.axes) ? design.axes : {};
  if (!ax.skeleton || !ax.motion_idea) throw new Error('design.json has no axes.skeleton and axes.motion_idea; fill them before keep-draft');
  const slug = design.slug ?? basename(site);
  const rowText = logRow(design, slug, { ...design, id: 'fast', slot: 'draft' }, 'picked');
  const logPath = logPathFor(site, log);
  rewriteLog(logPath, c => c[1] === slug, [rowText], samePlace(logPath, slug, design));
  say(`logged the kept draft as picked in ${logPath}`);
  return rowText;
}

function screenshot(chrome, profile, size, out, url) {
  const args = [...chromeFlags(profile), '--force-prefers-reduced-motion', '--virtual-time-budget=5000',
    `--window-size=${size}`, `--screenshot=${out}`, url];
  const [cmd, first] = chromeCommand(chrome);
  spawnSync(cmd, [...first, ...args], { timeout: 90000, stdio: 'ignore' });
  return isFile(out);
}

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

export function render(siteDir, { chrome, log, say = console.log } = {}) {
  const site = resolve(siteDir);
  // render re-measures the previews (checkPreviews), so an earlier preview check's faults do not block it
  const data = mustValidate(site, log, { ignore: p => /^[^:\s]+: preview: /.test(p) || /^choices\/preview-check\.json is not valid JSON/.test(p) });
  const out = join(site, 'choices'), shots = join(out, 'shots');
  mkdirSync(out, { recursive: true });

  // reduced-motion stills, the stand-in for visitors who ask for reduced motion
  const stills = new Set();
  const mode = modeOf(site);
  const paper = mode === 'think-paper';
  // still previews: think-quick, and full runs, which pick from stills and prove the picked design after
  const quick = mode === 'think-quick' || readState(site).steps.options?.detail?.measured === false;
  const fullStill = quick && mode === 'full';
  const bin = paper ? null : findChrome(chrome ?? process.env.CHROME_PATH);
  if (paper) {
    // a paper run has no previews: the cards are text
  } else if (!bin) {
    say(`note: ${NO_BROWSER}; stills skipped, the page shows the live previews only`);
  } else {
    mkdirSync(shots, { recursive: true });
    const profile = mkdtempSync(join(tmpdir(), 'tailor-chrome-'));
    const wrap = join(out, '.phone.html');       // headless can't go below 500px wide: a 390px iframe instead
    try {
      for (const c of shownChoices(data)) {
        const src = pathToFileURL(join(site, c.preview)).href;
        const desk = screenshot(bin, profile, '1440,900', join(shots, `${c.id}-1440.png`), src);
        writeFileSync(wrap, `<!DOCTYPE html><html><body style="margin:0;background:#fff"><iframe src="${esc(src)}" ` +
          'style="width:390px;height:844px;border:0;display:block"></iframe></body></html>');
        const phone = screenshot(bin, profile, '500,844', join(shots, `${c.id}-390-raw.png`), pathToFileURL(wrap).href);
        if (desk && phone) stills.add(c.id);
      }
    } finally {
      rmSync(wrap, { force: true });
      rmSync(profile, { recursive: true, force: true });
    }
    const missed = shownChoices(data).filter(c => !stills.has(c.id)).map(c => c.id);
    if (missed.length) say(`note: Chrome did not take the stills for ${missed.join(', ')}; stills skipped for those`);
  }

  const order = [...shownChoices(data)].sort((a, b) => (a.id !== data.recommended) - (b.id !== data.recommended));
  const moves = c => {
    const b = isObj(c.block_moves) ? c.block_moves : {};
    const set = Array.isArray(b.moves) ? b.moves : [];
    const rest = [b.easing, b.direction].filter(Boolean).map(String);
    return esc(set.join(' · ')) + (rest.length ? ` <small>(${esc(rest.join(', '))})</small>` : '');
  };
  // The style files a card was designed from, by their titles, and its family (DIRECTIONS.md 2b).
  const styleName = rel => {
    const file = join(PLAYBOOK, String(rel));
    const h1 = isFile(file) ? /^#\s+(.+)$/m.exec(readFileSync(file, 'utf8')) : null;
    if (h1) return h1[1].trim();
    const base = String(rel).split('/').pop().replace(/\.md$/, '').replace(/-/g, ' ');
    return base.charAt(0).toUpperCase() + base.slice(1);
  };
  const style = c => {
    const names = (Array.isArray(c.styles) ? c.styles : []).map(styleName);
    return esc(names.join(' + ') || 'not named') + (c.family ? ` <small>(family: ${esc(c.family)})</small>` : '');
  };
  const thinkRun = mode.startsWith('think');
  const slug = slugOf(data, site);
  const carry = `/tailor:studio --slug ${slug} <subject>`;
  const pickBtn = c => thinkRun ? '' : `<button type="button" data-choice="${esc(c.id)}">Choose ${esc(c.name)}</button>`;
  const cards = order.map(c => {
    const col = c.colors, d = c.dials, t = c.type, has = stills.has(c.id);
    const sw = Object.entries(col).filter(([, v]) => HEX.test(String(v)))
      .map(([k, v]) => `<span class="sw" style="background:${esc(v)}" title="${esc(k)} ${esc(v)}"></span>`).join('');
    const rec = c.id === data.recommended ? '<span class="rec">Recommended</span>' : '';
    const slow = !quick ? '' : fullStill ? '\n      <dt>Slow phone</dt><dd>measured after the pick, on the design you choose</dd>'
      : '\n      <dt>Slow phone</dt><dd>not measured (quick run)</dd>';
    if (paper) return `
<article class="choice paper" id="choice-${esc(c.id)}">
  <div class="text">
    <h2>${esc(c.name)} ${rec}</h2>
    <p class="thesis">${esc(c.thesis)}</p>
    <dl>${c.slot === 'free' && c.bet ? `
      <dt>Bet</dt><dd>${esc(c.bet)}</dd>` : ''}
      <dt>Instead of</dt><dd>${esc(c.refuses)}</dd>
      <dt>Built from</dt><dd>${esc(c.world)}</dd>
      <dt>Remembered by</dt><dd>${esc(c.hero.signature)}</dd>
      <dt>Style</dt><dd>${style(c)}</dd>
      <dt>Look</dt><dd>${esc(c.theme)} · ${esc(t.display)}${t.body ? ' and ' + esc(t.body) : ''} · ${esc(c.imagery)} <span class="sws">${sw}</span> <small>(draft colours)</small></dd>
      <dt>Layout · motion · density</dt><dd>${esc(d.variance)} · ${esc(d.motion)} · ${esc(d.density)} <small>(out of 10)</small></dd>
      <dt>Moves between blocks</dt><dd>${moves(c)}</dd>
      <dt>Risk</dt><dd>${esc(c.risk)}</dd>
    </dl>
    ${pickBtn(c)}
  </div>
</article>`;
    return `
<article class="choice${has ? ' has-stills' : ''}" id="choice-${esc(c.id)}">
  <div class="shots">
    <div class="live desk" data-w="1440" data-h="900"><iframe src="../${esc(c.preview)}" title="Choice ${esc(c.name)}, live, desktop size" loading="lazy" width="1440" height="900"></iframe></div>${has ? `
    <img src="shots/${esc(c.id)}-1440.png" alt="Choice ${esc(c.name)} on a desktop screen" width="1440" height="900" class="still desk">` : ''}
    <div class="phone"><div class="live" data-w="390" data-h="844"><iframe src="../${esc(c.preview)}" title="Choice ${esc(c.name)}, live, phone size" loading="lazy" width="390" height="844"></iframe></div>${has ? `
      <img src="shots/${esc(c.id)}-390-raw.png" alt="Choice ${esc(c.name)} on a phone" width="500" height="844" class="still">` : ''}</div>
    <p class="hint">${fullStill ? 'Still preview: the design you pick is built live next, moving and measured.'
      : quick ? 'Still preview (quick run): nothing moves yet.' : 'Live: it plays on its own. Scroll inside the preview to see how it moves.'}</p>
  </div>
  <div class="text">
    <h2>${esc(c.name)} ${rec}</h2>
    <p class="thesis">${esc(c.thesis)}</p>
    <dl>${c.slot === 'free' && c.bet ? `
      <dt>Bet</dt><dd>${esc(c.bet)}</dd>` : ''}
      <dt>Instead of</dt><dd>${esc(c.refuses)}</dd>
      <dt>Built from</dt><dd>${esc(c.world)}</dd>
      <dt>Remembered by</dt><dd>${esc(c.hero.signature)}</dd>
      <dt>Style</dt><dd>${style(c)}</dd>
      <dt>Look</dt><dd>${esc(c.theme)} · ${esc(t.display)}${t.body ? ' and ' + esc(t.body) : ''} · ${esc(c.imagery)} <span class="sws">${sw}</span></dd>
      <dt>Layout · motion · density</dt><dd>${esc(d.variance)} · ${esc(d.motion)} · ${esc(d.density)} <small>(out of 10)</small></dd>
      <dt>Moves between blocks</dt><dd>${moves(c)}</dd>
      <dt>Risk</dt><dd>${esc(c.risk)}</dd>${slow}
    </dl>
    <p><a href="../${esc(c.preview)}">Open the live preview</a></p>
    ${pickBtn(c)}
  </div>
</article>`;
  });

  const fr = isObj(data.frame) ? data.frame : null;
  const frameBlock = fr ? `<section class="frame"><h2>The frame</h2>
<p><strong>Site type:</strong> ${esc(fr.site_type)} · <strong>Goal:</strong> ${esc(fr.goal)}</p>
${Array.isArray(fr.visitors) && fr.visitors.length ? `<ul>${fr.visitors.map(v => `<li>${esc(isObj(v) ? v.who : v)}: ${esc(isObj(v) ? v.question : '')}</li>`).join('')}</ul>` : ''}</section>` : '';

  // JSON inside <script>: escape "<" so a slug can't close the tag
  const slugJs = JSON.stringify(String(slug)).replace(/</g, '\\u003c');
  const page = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pick a design: ${esc(slug)}</title>
<meta name="description" content="Design choices to pick from.">
<meta name="theme-color" content="#f6f6f4">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='4' y='4' width='10' height='24' fill='%2316171a'/%3E%3Crect x='18' y='4' width='10' height='24' fill='%2316171a' fill-opacity='.45'/%3E%3C/svg%3E">
<style>
:root { --bg:#f6f6f4; --ink:#16171a; --dim:#55575e; --line:#d9d9d4; --act:#16171a; --on-act:#ffffff; }
* { box-sizing:border-box; }
body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.5 system-ui, sans-serif; }
.skip { position:absolute; left:-999px; } .skip:focus { left:1rem; top:1rem; background:#fff; padding:.5rem; }
main { max-width:1200px; margin:0 auto; padding:2rem 1.25rem 4rem; }
h1 { font-size:1.6rem; margin:0 0 .25rem; text-wrap:balance; } .lede { color:var(--dim); margin:0 0 2rem; }
.choice { display:grid; grid-template-columns:minmax(0,1.6fr) minmax(0,1fr); gap:2rem; padding:2rem 0; border-top:1px solid var(--line); }
.shots { position:relative; padding-right:19%; } .desk { width:100%; height:auto; border:1px solid var(--line); display:block; }
.phone { position:absolute; right:0; bottom:-1rem; width:22%; overflow:hidden; border:1px solid var(--line); border-radius:12px; background:#fff; }
.phone img { width:128%; height:auto; display:block; }
.live { position:relative; overflow:hidden; width:100%; aspect-ratio:var(--ar); background:#000; } .live.desk { border:1px solid var(--line); }
.live iframe { position:absolute; left:0; top:0; border:0; transform-origin:0 0; }
.still { display:none !important; } .hint { color:var(--dim); font-size:.85rem; margin:1.4rem 0 0; }
@media (prefers-reduced-motion: reduce) { .has-stills .live { display:none; } .has-stills .still { display:block !important; } .has-stills .hint { display:none; } }
h2 { margin:0 0 .5rem; font-size:1.3rem; } .rec { font-size:.8rem; font-weight:600; border:1px solid var(--ink); border-radius:99px; padding:.1rem .55rem; vertical-align:middle; }
.thesis { font-size:1.1rem; margin:0 0 1rem; }
dl { display:grid; grid-template-columns:auto 1fr; gap:.35rem 1rem; margin:0 0 1rem; } dt { color:var(--dim); } dd { margin:0; }
.sw { display:inline-block; width:1rem; height:1rem; border-radius:3px; border:1px solid var(--line); vertical-align:-3px; margin-left:.2rem; }
.choice.paper { grid-template-columns:1fr; max-width:48rem; }
.frame { margin:0 0 1.5rem; } .frame h2 { font-size:1rem; margin:0 0 .25rem; } .frame ul { margin:.25rem 0 0; padding-left:1.2rem; }
a { color:inherit; text-underline-offset:3px; }
button { font:inherit; font-weight:600; min-height:44px; padding:.6rem 1.2rem; border:0; border-radius:8px; background:var(--act); color:var(--on-act); cursor:pointer;
  transition:transform 160ms cubic-bezier(.23,1,.32,1), opacity 150ms ease; }
button:active { transform:scale(.97); } button[aria-pressed=true] { outline:3px solid var(--ink); outline-offset:3px; }
:focus-visible { outline:3px solid var(--ink); outline-offset:3px; }
#status { margin-top:1rem; font-family:ui-monospace, monospace; font-size:.9rem; }
@media (max-width: 820px) { .choice { grid-template-columns:1fr; } .phone { width:27%; } .shots { padding-right:22%; } }
@media (prefers-reduced-motion: reduce) { button:active { transform:none; } }
</style></head>
<body><a class="skip" href="#main">Skip to the choices</a>
<main id="main">
<h1>${thinkRun ? 'Design choices (think run)' : 'Pick a design'}</h1>
<p class="lede">${order.length} designs for the same content. The recommended one is first.${thinkRun ? '' : ' Everything else will be built in the one you pick.'}</p>
${frameBlock}
${paper ? '<p class="lede">Paper run: no previews yet. Carry on with /tailor:choices --slug ${esc(slug)} &lt;subject&gt; to see them.</p>' : ''}
${data.why_these ? `<p class="lede">${esc(data.why_these)}</p>` : ''}
${cards.join('')}
${thinkRun ? `<p class="lede">Think run: nothing to pick yet. Carry on with ${esc(carry)} to pick and build.</p>` : '<p id="status" role="status" aria-live="polite"></p>'}
</main>
<script>
const slug = ${slugJs};
// live previews: each iframe renders at its real size and is scaled to fit its box
document.querySelectorAll('.live').forEach(box => {
  const w = +box.dataset.w, h = +box.dataset.h, f = box.querySelector('iframe');
  box.style.setProperty('--ar', w + ' / ' + h);
  new ResizeObserver(() => { f.style.transform = 'scale(' + box.clientWidth / w + ')'; }).observe(box);
});
${thinkRun ? '' : `document.querySelectorAll('button[data-choice]').forEach(b => b.addEventListener('click', () => {
  const choice = b.dataset.choice;
  document.querySelectorAll('button[data-choice]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  if (window.parent !== window) window.parent.postMessage({ type: 'design-choice', slug, choice }, '*');
  document.getElementById('status').textContent = 'Picked ' + choice + '. To record it: node engine/tools/choices.mjs pick sites/' + slug + ' ' + choice;
}));
`}</script>
</body></html>
`;
  const index = join(out, 'index.html');
  writeFileSync(index, page);
  say(`wrote ${index}  (${order.length} choices, ${stills.size ? `stills in ${shots}` : 'no stills'})`);
  return index;
}

// ---------- preview check: each preview on a 390px phone ----------

const PLACEHOLDER = /lorem|goes here|placeholder|\bTBD\b|\bxxx\b/i;

// Pure. Short fault strings for one preview: overflow, no h1, placeholder text, numbers facts.json does not allow.
export function previewFaults({ scrollWidth, width, h1, text }, allowed) {
  const out = [];
  if (scrollWidth > width + 1) out.push(`overflow: the page is ${scrollWidth}px wide in a ${width}px viewport`);
  if (!String(h1 ?? '').trim()) out.push('no <h1>, or an empty one');
  const m = String(text ?? '').match(PLACEHOLDER);
  if (m) out.push(`placeholder text: "${m[0]}"`);
  out.push(...factCoverage(String(text ?? ''), allowed));
  return out;
}

// Loads each preview at 390x844 in headless Chrome and writes choices/preview-check.json ({ id: [fault] }).
// Returns null when Chrome is missing or the run is think-paper, and deletes an earlier preview-check.json,
// so a stale file can't outlive its previews.
export async function checkPreviews(siteDir, { chrome } = {}) {
  const site = resolve(siteDir);
  const skip = () => { rmSync(join(site, 'choices', 'preview-check.json'), { force: true }); return null; };
  if (modeOf(site) === 'think-paper') return skip();
  const bin = findChrome(chrome ?? process.env.CHROME_PATH);
  if (!bin) return skip();
  const data = load(site);
  let allowed = new Set();
  try { allowed = numbersAllowed(loadFacts(site)); } catch {}
  const result = {};
  const browser = await launch(bin);
  try {
    for (const c of shownChoices(data)) {
      const page = await browser.newPage();
      try {
        await page.send('Page.enable');
        await page.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
        const loaded = page.once('Page.loadEventFired', 30000);
        await page.send('Page.navigate', { url: pathToFileURL(join(site, c.preview)).href });
        await loaded;
        await sleep(1000);
        const read = await page.evaluate(`({ scrollWidth: document.documentElement.scrollWidth, width: 390,
          h1: (document.querySelector('h1') || {}).innerText || '', text: document.body.innerText })`);
        result[c.id] = previewFaults(read, allowed);
      } catch (e) {
        result[c.id] = [`preview could not be checked: ${e.message}`];
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
  mkdirSync(join(site, 'choices'), { recursive: true });
  writeFileSync(join(site, 'choices', 'preview-check.json'), JSON.stringify(result, null, 2) + '\n');
  return result;
}

async function cli([cmd, site, id]) {
  if (!['validate', 'render', 'pick', 'log', 'log-draft', 'keep-draft', 'styles', 'backfill-styles'].includes(cmd) || !site) {
    console.error('usage: node engine/tools/choices.mjs validate|render|pick|log|log-draft|keep-draft|styles sites/<slug> [id]\n       node engine/tools/choices.mjs backfill-styles <sites folder>');
    process.exit(2);
  }
  if (cmd === 'validate') {
    const r = validate(site);
    console.log(r.ok ? 'PASS' : 'FAIL');
    for (const p of r.problems) console.log(`  x ${p}`);
    for (const w of r.warnings) console.log(`  ! warn: ${w}`);
    process.exit(r.ok ? 0 : 1);
  }
  if (cmd === 'render') {
    render(site);
    const r = await checkPreviews(site);
    if (!r) return console.log('preview check skipped (Chrome not found, or a paper run)');
    const bad = Object.entries(r).filter(([, f]) => f.length);
    if (!bad.length) return console.log('preview check: no faults');
    for (const [k, f] of bad) for (const x of f) console.log(`  ! ${k}: preview: ${x}`);
    return;
  }
  if (cmd === 'log') { for (const r of logOffered(site, { say: console.log })) console.log(r); return; }
  if (cmd === 'keep-draft') { console.log(logKept(site, { say: console.log })); return; }
  if (cmd === 'log-draft') { console.log(logDraft(site, { say: console.log })); return; }
  if (cmd === 'styles') {
    const r = styleReport(site), line = (why, n, text) => `  ${why ? 'blocked' : 'allowed'}  ${String(n).padStart(2)}  ${text}${why ? `: ${why}` : ''}`;
    console.log(`Lead styles over the last ${r.sites} other sites (limits: none of the last ${STYLE_LIMITS.gap}, at most ${STYLE_LIMITS.uses} in ${STYLE_LIMITS.window}):`);
    for (const s of r.styles) console.log(line(s.why, s.count, s.name));
    console.log(`Full-bleed photo first screens (at most ${STYLE_LIMITS.fullBleed} in ${STYLE_LIMITS.window}):`);
    console.log(line(r.fullBleed.why, r.fullBleed.count, 'full-bleed'));
    console.log(`First screens with no photo (blocked at ${LOOK_LIMITS.noPhoto} of the last ${LOOK_LIMITS.noPhotoOf}, unless no_photo_reason says why):`);
    console.log(line(r.noPhoto.why, r.noPhoto.count, 'no photo'));
    console.log(`Bold colour, full or drenched (none of the last ${LOOK_LIMITS.boldGap}):`);
    console.log(line(r.bold.why, r.bold.count, 'bold colour'));
    if (r.screens.length) console.log(`Recent first screens, newest first:\n${r.screens.map(p => `  ${p}`).join('\n')}`);
    return;
  }
  if (cmd === 'backfill-styles') {
    const r = backfillStyles(site);
    console.log(`filled ${r.filled} row${r.filled === 1 ? '' : 's'} in ${r.logPath}${r.changed ? '' : ' (nothing to change)'}`);
    return;
  }
  if (!id) throw new Error('pick needs a choice id');
  pick(site, id);
}

if (isMain(import.meta.url, process.argv[1])) {
  try { await cli(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exit(1); }
}
