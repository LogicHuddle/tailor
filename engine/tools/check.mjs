#!/usr/bin/env node
// Quality gate for a built site.
//
//   node engine/tools/check.mjs sites/<slug> [--out <folder>] [--copy] [--serve] [--only a,b] [--section <id>] [--file <html>]
//
//   --only   run only these checks (names in BROWSER_CHECKS, `fps` for `slow phone`, `copy`, the static copy-label
//            check, `favicon`, the icon link in the head, `links`, every link's address against facts.json, and `contact form`, mail
//            links with no form: all need no Chrome). The static checks still run; `pass` covers what ran; result.json lists
//            them as "only"; the default out folder is <site>/check/only/, never <site>/check/. An unknown name exits 2.
//            `webgl` runs only the pass with WebGL on (below).
//   --section  wheel the slow-phone check through [data-section="<id>"] instead of the signature scene
//   --file   check this .html file instead of <site>/index.html (facts still come from the site folder)
//   Every result.json has html_sha256, the SHA-256 of the HTML checked; resultFresh() compares it with index.html.
//   It also has timing {parallel, ms}. The pages that count no frames open at once (check(..., {parallel: false})
//   opens them one at a time); the motion and slow-phone pages always run one at a time.
//   --copy   also list copy that has no label (lib/copy.mjs), as `copy:` problems. On by default when the
//            site's state.json has a format other than single.
//   --serve  open the page over a local http server (127.0.0.1) instead of file://, so root-path CSS, scripts
//            and images load (Astro and Next builds).
//
// Reads sites/<slug>/index.html and facts.json. Writes result.json and screenshots to sites/<slug>/check/
// (or --out), prints PASS or FAIL, and exits 0 on PASS, 1 on FAIL.
//
// Problems (fail the run)
//   - script errors: any uncaught exception or console.error on any page load; measurements from that run don't count
//   - horizontal overflow at 1440x900 and at every phone size: 360x780, 390x844, 430x932, 844x390 (landscape)
//   - a viewport meta with width=device-width, and a phone layout at every phone size (the page laid out at the
//     emulated width, not at 980px); without one, the 390 measurements below are not taken
//   - a11y basics: <html lang>, exactly one <h1>, every <img> has alt, a :focus-visible rule, a prefers-reduced-motion rule
//   - focus: Tab with real key events through the page; every stop is on screen, at least 8px, not inside a visually
//     hidden or aria-hidden container, and shows a ring that differs from its unfocused state (LESSONS.md #12)
//   - contrast over imagery: text over an img, video, canvas, picture or background image (or [data-over-image]), with
//     no block of its own ground between the text and the image, is hidden, the screen is captured, and the text colour (any CSS colour, as painted in sRGB) is compared with every
//     pixel behind it, on 3 frames, at 1440 and 390: >= 4.5, or >= 3 for large text (LESSONS.md #14). Text that never
//     fits one scroll step is scrolled to the middle of the screen; text that still can't be measured is in notes
//   - no script: with JavaScript off, every section (<section>, [data-section], <!-- section:id --> markers) shows text
//     (LESSONS.md #13)
//   - contrast of facts.json "contrast_pairs" (["--fg","--bg"] pairs of :root tokens): >= 4.5, or >= 3 when "large"
//   - fact coverage: every number in the visible text is one numbersAllowed() lists (lib/facts.mjs; facts.json v2); mark dynamic text (clocks,
//     counters) with data-check-skip to leave it out
//   - colour: when design.json has a calm colour_strategy (restrained, committed), over 25% of the full page at 1440 sits
//     on flat coloured grounds (lib/colour.mjs; COLOR.md "Calm by default"). A photo or a drawing doesn't count
// Warnings (fix or explain each in report.md)
//   - slow phone: at 390x844 with 4x CPU throttle and real wheel input through the signature scene ([data-signature],
//     else the first section), frames per second with motion and under reduced motion (LESSONS.md #15)
//   - Vercel Web Interface Guidelines, the parts a script can see: zoom blocked, `transition: all`, outline removed,
//     <img> without width/height, unlabelled form controls, unnamed buttons/links, inputs without autocomplete,
//     positive tabindex, heading levels skipped, no skip link, no theme-color / description / title / favicon
//   - tap targets under 44px at the phone sizes (outside running text)
//   - links (static): a link's address that facts.json does not give (show it as text, or leave it out)
//   - contact form (static): a mailto: link and no <form> holding an input[type=email] and a textarea (sections/16)
//   - first screen: at 390x844 and 360x780, scrolled to the top, no element marked data-action="primary" is visible
//     (display, visibility, opacity above 0) with its whole box inside the screen; a fixed or sticky bar counts.
//     No element with the mark is a warning too
//   - nav: the main nav ([data-nav], else the first <nav>; none, no warning). At 1440x900 and 390x844, scrolled 1.5
//     screens down (or to the end), and to half and 0.9 of the page when further (past a pinned hero), no part of it
//     (the nav, its fixed or sticky bar, a short <header> round it, the button that controls it) is on screen, nor
//     after 200px back up (sections/01, the plain bar). At 390x844 and 360x780, at the top, under half its links are
//     visible and no menu button is: one whose aria-controls names the nav's id, or an [aria-expanded] button or a
//     <summary> in the nav, its bar or its header
//   - drawn object: only when the [data-signature] element is or holds a <canvas> (motion/drawn-object.md, engine/kit). At
//     1440x900 with motion, scrolled to it: no <img> in it whose src is a file on disk (the still); no
//     "/* tailor-kit stops v1 */" marker (in the page or its local scripts, or window.__hero.kit 'stops v1', which a
//     script loaded later, as in a next export, sets), or no window.__hero after load; a canvas with neither
//     aria-hidden="true" nor role="img" and an aria-label; __hero.ground false (the scene gave no sky, or a sky with neither ground nor flat);
//     __hero.draw(last stop) twice around a draw of the mid t giving different pixels; and, with no visible button named "pause", the canvas differing between 6 s and 7 s
//     with no input (the kit rests its live motion at 5 s); a draw that throws is one warning and the other checks
//     go on. Adds the one page open (shared with contrast over imagery and flow) and the 7 s idle read when it
//     applies, nothing when it does not
//   - slop tells, visual and copy: the list in playbook/SCORECARD.md ("Slop list")
//   - copy: repeated sentence: a sentence of 6+ words in the visible text twice or more at 1440x900 (screen-reader
//     copies, aria-hidden scenes, hidden text and link and button labels don't count)
//   - flow (lib/flow.mjs): at 1440x900 with motion, real wheel input in quarter-viewport steps; at each stop, once the
//     page is at rest, each row of the frame is compared with the last frame shifted by the scroll and unshifted, and
//     the smaller difference counts (so sticky and fixed chrome and a held pin read still; painted fixed elements and
//     rows that move on their own at rest are left out too), and what is left is motion the page adds. A step with
//     under a quarter of its rows left to compare is not measured; with under half the steps measured, dead scroll and
//     joins are noted as not measurable instead of warned on. The thread line (`data-thread`, s16 "The thread") is
//     read by its geometry: a step whose thread tip moved FLOW.THREAD_MIN css px or more on the page moves, though a
//     2px line barely changes the frame (stepMoves); the note gives the share without the thread too (movingShare),
//     and the card's hold reads that one. "flow: dead scroll" for a stretch of at least
//     FLOW.DEAD_MIN_VIEWPORTS viewports with none. Each join between sections ([data-section], else <section>) is
//     noted as "<still>, <moving>": still is overlap (something painted crosses the edge, read at rest with the edge
//     near mid-screen), shared ground, or none; moving is whether motion is added in the band around the edge while it
//     sits between the foot of the screen and 30% down, or the join's geometry reading below (seen scale, clip or held,
//     or a rise of FLOW.RISE_MIN of the screen or more) shows a change (joinKind). "flow: hard join" for none and still; "flow: no moving join" for an overlap or
//     shared ground that is still; "flow: no glide at desktop" when one wheel notch settles in under
//     FLOW.GLIDE_MIN_FRAMES frames. The page's end is read again before a step that can't move is called a stall, so a
//     page that gets shorter after load is measured to its end. Each join is then read from geometry at rest (lower
//     section's top at 120%, 75% and 45% of the screen) and noted "seen (<what>)" (ground, scale, clip, held) or
//     "quiet" with any rise in px: "flow: too few seen joins" under FLOW.SEEN_MIN (one on a page of three joins or
//     fewer), "flow: rise too small" for a quiet join whose block travels under FLOW.RISE_MIN of the screen, "flow: cover
//     with no visible edge" for a held join whose lower section shares the upper one's ground and has no top border,
//     rounded top with a border or its own ground, or shadow showing above it (an upward offset, a spread or a blur past
//     the offset), on the section, its ::before layer, or its first large child when the section has no ground of its
//     own, read at 75% (s16). "flow: cover never lets go" when, at a step, a section's pin (the section, or an
//     ancestor holding no other section, sticky or fixed, not the nav or its bar) is still on screen once the section
//     after the one that covers it has reached the top (read with each step's frame, no extra pass). A quiet site
//     ("quiet_reason" in design.json or choices.json) skips dead scroll, no moving join, the seen-join warnings and
//     glide; a page with under one viewport to scroll is noted as too short and not warned on.
//     Writes flow.svg
// Card holds: with holds.json in the site folder ({ "h1_px": { "1440": 64, "390": 36 }, "signature": "<section id>",
//   "moving_share_min": <percent> }, written by the plan step), warnings when the first h1's computed size is under 90% of
//   the held px at 1440 or 390 (or there is no h1), when no [data-signature] sits inside the held [data-section], and when the share of desktop
//   scroll with added motion, the thread left out, is under the held percent (a note when flow was not measurable). No file: no `card:` lines;
//   an invalid one: a `card: holds.json unreadable` warning.
// WebGL: every check above runs with the GPU off, where a WebGL page shows its fallback, so what they measure is the
//   fallback. When the page or a script of its own asks for WebGL (lib/webgl.mjs), `webgl` opens it again in a second
//   Chrome with WebGL on, with motion, at 1440x900 and 390x844: script errors (a problem), and warnings when no
//   context was given or its canvas stayed blank. Writes webgl-desktop.png and webgl-phone.png. A page that is not done
//   in WEBGL_LIMIT is noted, not failed. The time to the first drawn frame is noted too, with a warning over WEBGL_SLOW
//   on a graphics chip. "skipped" names the checks not repeated with WebGL on. It is drawn by
//   the graphics chip or in software (chrome.mjs); neither is a phone, so no frame rate is given, and the fallback's is labelled as the fallback's.
// Problems, flow: smoothed scroll (a wheel notch taking more than 2 frames to settle) on touch at 390x844 or under
//   reduced motion at 1440x900 (TOUCH.md, MOTION.md reduced motion)
// Without Chrome ($CHROME_PATH, else Chrome, Chromium, Edge or Brave), only the checks that read the source run;
// "skipped" in result.json names the others.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { isMain } from './lib/cli.mjs';
import { contrast } from './palette.mjs';
import { findChrome, NO_BROWSER, launch, sleep } from './lib/chrome.mjs';
import { decodePng } from './lib/png.mjs';
import { CALM, colouredShare, COLOUR_STRATEGIES, isBold } from './lib/colour.mjs';
import { copyTells, visualTells, repeatedSentences } from './lib/tells.mjs';
import { FLOW, joinSeen, atJoin, deadStretches, findBoundaries, flowSvg, insetBottom, joinKind, joinLabel, residual, settleFrames, movingShare, tipTravel } from './lib/flow.mjs';
import { loadFacts, numbersAllowed } from './lib/facts.mjs';
import { copyProblems } from './lib/copy.mjs';
import { serve as serveDir } from './lib/serve.mjs';
import { usesWebgl, webglSpy, webglState } from './lib/webgl.mjs';

export const DESKTOP = [1440, 900];
export const PHONES = [[360, 780], [390, 844], [430, 932], [844, 390]];
// Temporary: Task 0 (a real phone) will set the real value. Headless rendering is software-only and pessimistic,
// so a frame rate below this is a warning with the numbers, never a failure.
export const SLOW_PHONE_MIN_FPS = 24;
export const BROWSER_CHECKS = ['script errors', 'horizontal overflow', 'screenshots', 'tap targets', 'interface audit',
  'focus', 'contrast over imagery', 'slow phone', 'no script', 'flow', 'first screen', 'nav', 'drawn object', 'colour', 'webgl'];
// The phone sizes `first screen` reads: the main action must be on the first screen of both. `nav` reads the phone
// menu at the same two sizes.
export const FIRST_SCREEN = [[390, 844], [360, 780]];
export const ONLY_NAMES = [...BROWSER_CHECKS, 'copy', 'favicon', 'links', 'contact form', 'fps'];
// The checks that read the source and need no Chrome.
const STATIC_NAMES = ['copy', 'favicon', 'links', 'contact form'];

// --only names to the canonical check names (`fps` is `slow phone`), without repeats; throws on an unknown name.
export function normalizeOnly(names) {
  const out = [];
  for (const n of names) {
    const c = n === 'fps' ? 'slow phone' : n;
    if (!BROWSER_CHECKS.includes(c) && !STATIC_NAMES.includes(c)) throw new Error(`unknown check "${n}"; known: ${ONLY_NAMES.join(', ')}`);
    if (!out.includes(c)) out.push(c);
  }
  return out;
}

const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

// True when the result at resultPath is a full run (no "only") of the page as it is now.
export function resultFresh(siteDir, resultPath) {
  try {
    const res = JSON.parse(readFileSync(resultPath, 'utf8'));
    if (res.only) return false;
    return typeof res.html_sha256 === 'string' && res.html_sha256 === sha256(readFileSync(join(resolve(siteDir), 'index.html')));
  } catch { return false; }
}
const SETTLE = 1000;            // ms after load before a reduced-motion page is read
const WEBGL_LIMIT = 45000;      // ms one size of the WebGL pass may take before it is noted as not finished
const WEBGL_SLOW = 6000;       // ms to the first drawn frame, on a graphics chip, above which the WebGL pass warns
const WEBGL_REST = 5000;        // ms after the canvas first draws before its screenshot (an entrance finishes)
const SETTLE_MOTION = 2000;     // ms after load before a page with motion is measured (entrances finish)
const FRAMES = 3, FRAME_GAP = 300, TAB_CAP = 200, FULL_CAP = 16000;
const size = ([w, h]) => `${w}x${h}`;

// ---------- reading the source ----------

const stripMarkup = html => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, '');
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–',
  rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', middot: '·', times: '×', pound: '£', euro: '€', copy: '©' };
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#'
  ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)))
  : ENTITIES[e.toLowerCase()] ?? m);

// Stylesheets linked from the site folder (a root path such as /styles/site.css is read from the site folder).
function linkedCss(src, site) {
  const css = [];
  for (const m of src.matchAll(/<link\b[^>]*>/gi)) {
    if (!/rel\s*=\s*["']?stylesheet/i.test(m[0])) continue;
    const href = m[0].match(/href\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!href || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(href)) continue;
    const file = join(site, href.split(/[?#]/)[0]);
    if (existsSync(file) && statSync(file).isFile()) css.push(readFileSync(file, 'utf8'));
  }
  return css.join('\n');
}

// All of the page's CSS: <style> blocks, then the linked stylesheets.
function sourceCss(src, linked) {
  return [...[...src.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]), ...(linked ? [linked] : [])].join('\n');
}

// What the static checks need, read from the HTML source (no browser).
function staticPage(src, css) {
  const markup = stripMarkup(src);
  const body = (markup.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? markup)
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, '')
    .replace(/<(\w+)\b[^>]*\sdata-check-skip\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');
  return {
    lang: /<html\b[^>]*\slang\s*=\s*["']?[^"'\s>]/i.test(markup),
    h1: (markup.match(/<h1\b/gi) || []).length,
    imgNoAlt: (markup.match(/<img\b[^>]*>/gi) || []).filter(t => !/\salt\s*=/i.test(t)).length,
    focusVisible: /:focus-visible/.test(css),
    reducedMotion: /prefers-reduced-motion/.test(css),
    text: decode(body.replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim(),
  };
}

// <meta name="viewport" content="width=device-width, ...">, attributes in any order.
function hasViewport(src) {
  return [...stripMarkup(src).matchAll(/<meta\b[^>]*>/gi)].some(([tag]) =>
    /\sname\s*=\s*["']?viewport\b/i.test(tag) && /\scontent\s*=\s*["'][^"']*width\s*=\s*device-width/i.test(tag));
}

function basics(page, problems) {
  if (!page.lang) problems.push('a11y: <html> has no lang');
  if (page.h1 !== 1) problems.push(`a11y: ${page.h1} <h1> elements (want exactly 1)`);
  if (page.imgNoAlt) problems.push(`a11y: ${page.imgNoAlt} <img> without alt`);
  if (!page.focusVisible) problems.push('a11y: no :focus-visible style');
  if (!page.reducedMotion) problems.push('motion: no prefers-reduced-motion rule');
}

// Fact coverage: every number in the visible text must be one numbersAllowed() lists (lib/facts.mjs):
// found facts, sample facts in idea mode, the rest of facts.json and allowed_numbers. Never missing facts.
export function factCoverage(text, allowed) {
  const norm = s => s.replace(/,/g, '').replace(/₹/g, '');
  // The 0 in CC0 is a licence's name, not a figure.
  const unknown = [...new Set((text.replace(/\bCC0\b/g, ' ').match(/\d[\d,]*(?:\.\d+)?/g) || []).map(norm))]
    .filter(n => !allowed.has(n))
    .sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
  return unknown.map(n => `fact coverage: number '${n}' on the page is not in facts.json`);
}

// A token's colour as six-digit hex. A bundler's minifier writes #fff for #ffffff, #abcd for #aabbccdd and a name
// such as red when that is shorter, so all of those are read. Alpha is dropped: contrast() reads three channels.
// The CSS named colours (148, checked against Chrome).
const NAMED = Object.fromEntries((
  'aliceblue:f0f8ff antiquewhite:faebd7 aqua:00ffff aquamarine:7fffd4 azure:f0ffff beige:f5f5dc bisque:ffe4c4 ' +
  'black:000000 blanchedalmond:ffebcd blue:0000ff blueviolet:8a2be2 brown:a52a2a burlywood:deb887 ' +
  'cadetblue:5f9ea0 chartreuse:7fff00 chocolate:d2691e coral:ff7f50 cornflowerblue:6495ed cornsilk:fff8dc ' +
  'crimson:dc143c cyan:00ffff darkblue:00008b darkcyan:008b8b darkgoldenrod:b8860b darkgray:a9a9a9 ' +
  'darkgreen:006400 darkgrey:a9a9a9 darkkhaki:bdb76b darkmagenta:8b008b darkolivegreen:556b2f darkorange:ff8c00 ' +
  'darkorchid:9932cc darkred:8b0000 darksalmon:e9967a darkseagreen:8fbc8f darkslateblue:483d8b ' +
  'darkslategray:2f4f4f darkslategrey:2f4f4f darkturquoise:00ced1 darkviolet:9400d3 deeppink:ff1493 ' +
  'deepskyblue:00bfff dimgray:696969 dimgrey:696969 dodgerblue:1e90ff firebrick:b22222 floralwhite:fffaf0 ' +
  'forestgreen:228b22 fuchsia:ff00ff gainsboro:dcdcdc ghostwhite:f8f8ff gold:ffd700 goldenrod:daa520 ' +
  'gray:808080 green:008000 greenyellow:adff2f grey:808080 honeydew:f0fff0 hotpink:ff69b4 indianred:cd5c5c ' +
  'indigo:4b0082 ivory:fffff0 khaki:f0e68c lavender:e6e6fa lavenderblush:fff0f5 lawngreen:7cfc00 ' +
  'lemonchiffon:fffacd lightblue:add8e6 lightcoral:f08080 lightcyan:e0ffff lightgoldenrodyellow:fafad2 ' +
  'lightgray:d3d3d3 lightgreen:90ee90 lightgrey:d3d3d3 lightpink:ffb6c1 lightsalmon:ffa07a lightseagreen:20b2aa ' +
  'lightskyblue:87cefa lightslategray:778899 lightslategrey:778899 lightsteelblue:b0c4de lightyellow:ffffe0 ' +
  'lime:00ff00 limegreen:32cd32 linen:faf0e6 magenta:ff00ff maroon:800000 mediumaquamarine:66cdaa ' +
  'mediumblue:0000cd mediumorchid:ba55d3 mediumpurple:9370db mediumseagreen:3cb371 mediumslateblue:7b68ee ' +
  'mediumspringgreen:00fa9a mediumturquoise:48d1cc mediumvioletred:c71585 midnightblue:191970 mintcream:f5fffa ' +
  'mistyrose:ffe4e1 moccasin:ffe4b5 navajowhite:ffdead navy:000080 oldlace:fdf5e6 olive:808000 olivedrab:6b8e23 ' +
  'orange:ffa500 orangered:ff4500 orchid:da70d6 palegoldenrod:eee8aa palegreen:98fb98 paleturquoise:afeeee ' +
  'palevioletred:db7093 papayawhip:ffefd5 peachpuff:ffdab9 peru:cd853f pink:ffc0cb plum:dda0dd ' +
  'powderblue:b0e0e6 purple:800080 rebeccapurple:663399 red:ff0000 rosybrown:bc8f8f royalblue:4169e1 ' +
  'saddlebrown:8b4513 salmon:fa8072 sandybrown:f4a460 seagreen:2e8b57 seashell:fff5ee sienna:a0522d ' +
  'silver:c0c0c0 skyblue:87ceeb slateblue:6a5acd slategray:708090 slategrey:708090 snow:fffafa ' +
  'springgreen:00ff7f steelblue:4682b4 tan:d2b48c teal:008080 thistle:d8bfd8 tomato:ff6347 turquoise:40e0d0 ' +
  'violet:ee82ee wheat:f5deb3 white:ffffff whitesmoke:f5f5f5 yellow:ffff00 yellowgreen:9acd32').split(' ').map(p => { const [n, h] = p.split(':'); return [n, '#' + h]; }));
const tokenHex = v => {
  if (v[0] !== '#') return Object.hasOwn(NAMED, v.toLowerCase()) ? NAMED[v.toLowerCase()] : undefined;
  const h = v.slice(1).toLowerCase();
  return '#' + (h.length <= 4 ? [...h.slice(0, 3)].map(c => c + c).join('') : h.slice(0, 6));
};
const rootTokens = text => Object.fromEntries([...text.matchAll(/(--[\w-]+)\s*:\s*(?:(#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b)|([a-zA-Z]+)\s*(?=[;}!]|$))/g)]
  .map(m => [m[1], tokenHex(m[2] ?? m[3])]).filter(([, v]) => v));

// Contrast of the token pairs named in facts.json, read from the page's first :root. A token missing there
// is looked up in the :root rules of the linked stylesheets (a built export links its CSS instead of inlining it).
function tokenContrast(src, linked, facts, r) {
  const tokens = {};
  for (const m of linked.matchAll(/:root\s*\{([^}]*)\}/g))
    for (const [k, v] of Object.entries(rootTokens(m[1]))) tokens[k] ??= v;
  Object.assign(tokens, rootTokens(src.includes(':root') ? src.split(':root')[1].split('}')[0] : ''));
  for (const [fg, bg, kind] of facts.contrast_pairs || []) {
    if (!tokens[fg] || !tokens[bg]) { r.problems.push(`contrast: token ${tokens[fg] ? bg : fg} not found in :root`); continue; }
    const ratio = contrast(tokens[fg], tokens[bg]), need = kind === 'large' ? 3 : 4.5;
    (ratio < need ? r.problems : r.notes).push(`contrast ${fg} on ${bg}: ${ratio.toFixed(2)} (need ${need})`);
  }
}

// ---------- in-page code (sent to the page as source; runs there, not in Node) ----------

export function pageProbe(phone) {
  const q = s => [...document.querySelectorAll(s)];
  const vis = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none'; };
  const id = e => (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '')).slice(0, 50);
  const name = e => (e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.getAttribute('title') || e.innerText || [...e.querySelectorAll('img[alt],svg[aria-label]')].map(i => i.getAttribute('alt') || i.getAttribute('aria-label')).join('') || '').trim();
  const d = document.documentElement, W = d.clientWidth;
  const clipped = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX !== 'visible') return true; } return false; };
  const overflow = q('body *').filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > W + 1 && !e.closest('[data-check-skip]') && !clipped(e); })
    .map(e => id(e) + ' right=' + Math.round(e.getBoundingClientRect().right)).slice(0, 15);
  const smallTargets = q('a[href],button,input,select,textarea,[role=button]').filter(e => {
    if (!vis(e) || e.closest('p,[data-check-skip]') || e.type === 'hidden') return false;
    const r = e.getBoundingClientRect();
    // Hidden at rest (a skip link clipped to 1px until focused) is not a target.
    if (r.width <= 1 || r.height <= 1) return false;
    for (let a = e; a && a !== document.documentElement; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (/rect\(\s*0(px)?[\s,]+0(px)?[\s,]+0(px)?[\s,]+0(px)?\s*\)/.test(s.clip) || /inset\(\s*(50|100)%/.test(s.clipPath)) return false;
    }
    return r.height < 44 || r.width < 44;
  }).map(e => { const r = e.getBoundingClientRect(); return id(e) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }).slice(0, 12);
  // First screen: at scroll 0, is one [data-action="primary"] visible (display, visibility, opacity above 0, on the
  // element and its ancestors) with its whole box inside the viewport? A fixed or sticky bar counts like anything else.
  // The probe scrolls to the top first, so a page that scrolls itself on load is read at the top.
  if (phone) scrollTo({ top: 0, left: 0, behavior: 'instant' });
  const marked = q('[data-action="primary"]');
  const onFirst = e => {
    if (e.checkVisibility && !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.left >= -0.5 && r.top >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5;
  };
  const firstScreen = { marked: marked.length, seen: scrollY === 0 && marked.some(onFirst) };
  const h1 = q('h1')[0];
  const sigIn = q('[data-signature]').map(e => e.closest('[data-section]')?.getAttribute('data-section') ?? null);
  const out = { W, vw: innerWidth, scrollW: d.scrollWidth, height: d.scrollHeight, overflow, smallTargets, firstScreen,
    h1px: h1 ? parseFloat(getComputedStyle(h1).fontSize) : null, sigIn };
  if (phone) return out;
  let css = '';
  for (const s of document.styleSheets) { try { for (const r of s.cssRules) css += r.cssText + '\n'; } catch {} }
  const skip = document.createElement('style');
  skip.textContent = '[data-check-skip]{display:none!important}';
  document.head.appendChild(skip);
  const text = document.body.innerText;
  skip.remove();
  const a = {};
  a.imgNoSize = q('img').filter(i => !(i.getAttribute('width') && i.getAttribute('height'))).map(id).slice(0, 8);
  a.unlabelled = q('input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea').filter(e => !(e.labels && e.labels.length) && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby')).map(id).slice(0, 8);
  a.noAutocomplete = q('input[type=email],input[type=tel],input[name*=name i],input[name*=email i],input[name*=phone i]').filter(e => !e.getAttribute('autocomplete')).map(id).slice(0, 8);
  a.unnamed = q('button,a[href],[role=button]').filter(e => vis(e) && !name(e)).map(id).slice(0, 8);
  a.posTabindex = q('[tabindex]').filter(e => +e.getAttribute('tabindex') > 0).map(id).slice(0, 8);
  const hs = q('h1,h2,h3,h4,h5,h6').map(h => +h.tagName[1]);
  a.headingSkips = [];
  for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) a.headingSkips.push('h' + hs[i - 1] + ' -> h' + hs[i]);
  const first = q('a[href],button,input,select,textarea,[tabindex]').find(e => e.tabIndex >= 0);
  a.skipLink = !!(first && first.matches('a[href^="#"]'));
  a.themeColor = !!document.querySelector('meta[name=theme-color]');
  a.description = !!document.querySelector('meta[name=description]');
  a.title = !!document.title.trim();
  const vp = (document.querySelector('meta[name=viewport]') || {}).content || '';
  a.zoomBlocked = /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/i.test(vp);
  return Object.assign(out, { lang: !!d.lang, h1: q('h1').length, imgNoAlt: q('img').filter(i => !i.hasAttribute('alt')).length,
    focusVisible: /:focus-visible/.test(css), reducedMotion: /prefers-reduced-motion/.test(css), text, audit: a });
}

// Focus: record every element's unfocused ring, then report one Tab stop per call.
function focusSetup() {
  const cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const alpha = c => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); return cx.getImageData(0, 0, 1, 1).data[3]; };
  const ring = e => { const s = getComputedStyle(e); return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 && alpha(s.outlineColor) > 0 ? `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor} ${s.outlineOffset}` : '') + '|' + (s.boxShadow === 'none' ? '' : s.boxShadow); };
  window.__tailorRing = ring;
  // The look of a label host: its ring plus colours that can change on focus.
  const look = e => { const s = getComputedStyle(e); return ring(e) + '|' + s.backgroundColor + '|' + s.borderTopColor + '|' + s.color + '|' + s.textDecorationLine; };
  window.__tailorLook = look;
  window.__tailorUnfocused = new Map([...document.querySelectorAll('*')].map(e => [e, ring(e)]));
  window.__tailorUnlooked = new Map([...document.querySelectorAll('*')].map(e => [e, look(e)]));
  window.__tailorSeen = new Set();
  if (document.activeElement) document.activeElement.blur();
  window.scrollTo(0, 0);
}
function focusStop() {
  const e = document.activeElement;
  if (!e || e === document.body || e === document.documentElement || window.__tailorSeen.has(e)) return { done: true };
  window.__tailorSeen.add(e);
  const id = x => (x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + (typeof x.className === 'string' && x.className.trim() ? '.' + x.className.trim().split(/\s+/)[0] : '')).slice(0, 50);
  const label = (e.getAttribute('aria-label') || e.innerText || e.value || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  const r = e.getBoundingClientRect(), fails = [];
  const inter = (a, b) => [Math.min(a.right, b.right) - Math.max(a.left, b.left), Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)];
  if (r.width < 8 || r.height < 8) fails.push(`${Math.round(r.width)}x${Math.round(r.height)}px, under 8px`);
  else {
    const [ix, iy] = inter(r, { left: 0, top: 0, right: innerWidth, bottom: innerHeight });
    if (ix < 8 || iy < 8) fails.push(`off screen (at ${Math.round(r.left)},${Math.round(r.top)})`);
  }
  for (let a = e; a && a !== document.documentElement; a = a.parentElement) {
    const s = getComputedStyle(a), who = a === e ? 'itself' : id(a);
    if (a.getAttribute('aria-hidden') === 'true') { fails.push(`inside aria-hidden ${who}`); break; }
    if (parseFloat(s.opacity) < 0.05) { fails.push(`hidden: opacity 0 on ${who}`); break; }
    if (s.visibility === 'hidden') { fails.push(`hidden: visibility hidden on ${who}`); break; }
    if (/rect\(\s*0(px)?[\s,]+0(px)?[\s,]+0(px)?[\s,]+0(px)?\s*\)/.test(s.clip) || /inset\(\s*(50|100)%/.test(s.clipPath)) { fails.push(`clipped: visually hidden by ${who}`); break; }
    if (a !== e && (s.overflowX !== 'visible' || s.overflowY !== 'visible')) {
      const [ix, iy] = inter(r, a.getBoundingClientRect());
      if (ix < Math.min(8, r.width) || iy < Math.min(8, r.height)) { fails.push(`clipped by ${who}`); break; }
    }
  }
  const before = window.__tailorUnfocused.get(e) ?? '|', now = window.__tailorRing(e);
  if (now === '|' || now === before) fails.push('no visible ring (outline and box-shadow same as unfocused)');
  // A visually hidden input may show its ring on its label: the label for it, the label around it,
  // or its next sibling. Its look is read at setup, so motion that recolours a label can fool it. The host must be shown, at least 8px and on screen, and look different now.
  // Only for inputs that are hidden or clipped away, or a pixel wide or less; a visible input needs its own ring.
  if (e.tagName === 'INPUT' && (fails.some(f => /^hidden:|^clipped: visually hidden/.test(f)) || r.width <= 1 || r.height <= 1)
    && !fails.some(f => f.startsWith('inside aria-hidden'))) {
    const base = [...(e.labels || []), e.nextElementSibling].filter(Boolean);
    const hosts = base.flatMap(h => [h, ...[...h.querySelectorAll('*')].slice(0, 20)]);
    const shown = h => {
      for (let a = h; a && a !== document.documentElement; a = a.parentElement) {
        const s = getComputedStyle(a);
        if (parseFloat(s.opacity) < 0.05 || s.visibility === 'hidden' || s.display === 'none') return false;
        if (/rect\(\s*0(px)?[\s,]+0(px)?[\s,]+0(px)?[\s,]+0(px)?\s*\)/.test(s.clip) || /inset\(\s*(50|100)%/.test(s.clipPath)) return false;
      }
      return true;
    };
    const ok = hosts.some(h => {
      const q = h.getBoundingClientRect();
      if (q.width < 8 || q.height < 8 || !shown(h)) return false;
      const [hx, hy] = inter(q, { left: 0, top: 0, right: innerWidth, bottom: innerHeight });
      if (hx < 8 || hy < 8) return false;
      const was = window.__tailorUnlooked.get(h), nowLook = window.__tailorLook(h);
      return was !== undefined && nowLook !== was;
    });
    if (ok) fails.length = 0;
  }
  return { id: id(e), label, fails };
}

// Contrast over imagery: the text elements over imagery that are in view now and not yet measured.
// Marks each with data-tailor-n="<k>" so Node can hide them together and read their boxes again.
// With list = true: every such element not yet measured, in view or not, marked data-tailor-pending="<k>".
function imageryStep(list = false) {
  if (!window.__tailorDone) {
    window.__tailorDone = new Set();
    const st = document.createElement('style');
    st.textContent = '[data-tailor-hide] [data-tailor-n],[data-tailor-hide] [data-tailor-n] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important}';
    // Other words can lie inside a big title's font box (a nav bar above it): they are not its background, so their
    // letters go too. Only the letters: borders and icons drawn in currentColor stay.
    st.textContent += '[data-tailor-hide] *{-webkit-text-fill-color:transparent!important}';
    st.textContent += '[data-tailor-pe] *{pointer-events:auto!important}';
    document.head.appendChild(st);
  }
  const vw = innerWidth, vh = innerHeight;
  // Any CSS colour (oklch, color(), color-mix, …) as the browser paints it: [r, g, b, alpha] in sRGB.
  const cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const rgba = c => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  // Painted and not visually hidden (the clip / 1px pattern of screen-reader-only text).
  const shown = e => {
    for (let a = e; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (parseFloat(s.opacity) < 0.05 || s.visibility === 'hidden' || s.display === 'none') return false;
      if (/rect\(\s*0(px)?[\s,]+0(px)?[\s,]+0(px)?[\s,]+0(px)?\s*\)/.test(s.clip) || /inset\(\s*(50|100)%/.test(s.clipPath)) return false;
      if (s.overflowX !== 'visible' || s.overflowY !== 'visible') { const r = a.getBoundingClientRect(); if (r.width <= 1 || r.height <= 1) return false; }
    }
    return true;
  };
  const images = [...document.querySelectorAll('body, body *')].filter(e => {
    // A background counts as imagery only when it loads a picture; gradients are plain colour.
    if (!e.matches('img,video,canvas,picture') && !/url\(/.test(getComputedStyle(e).backgroundImage)) return false;
    const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (list || (r.bottom > 0 && r.top < vh)) && shown(e);
  });
  // Is an image what shows behind the text? At three points across the text's middle, read the stack below the text
  // (every element, pointer-events or not; what is stacked above it is the covered note's business) down to the first
  // image or the first opaque ground: a block with its own ground between the text and an image (a covering block, a
  // card the text sits on) hides it. Text off the screen keeps the overlap rule (list mode).
  const imageSet = new Set(images);
  const opaque = e => rgba(getComputedStyle(e).backgroundColor)[3] >= 0.99;
  const seen = (p, r) => {
    const y = (Math.max(0, r.top) + Math.min(vh, r.bottom)) / 2;
    const xs = [0.1, 0.5, 0.9].map(f => r.left + (r.right - r.left) * f).filter(x => x >= 0 && x < vw);
    if (!(y >= 0 && y < vh) || !xs.length) return true;
    document.documentElement.setAttribute('data-tailor-pe', '');
    try {
      return xs.some(x => {
        const stack = document.elementsFromPoint(x, y), at = stack.indexOf(p);
        for (const e of at < 0 ? stack : stack.slice(at)) {
          if (imageSet.has(e) || e.matches('[data-over-image]')) return true;
          if (opaque(e)) return false;
        }
        return false;
      });
    } finally { document.documentElement.removeAttribute('data-tailor-pe'); }
  };
  const id = x => (x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + (typeof x.className === 'string' && x.className.trim() ? '.' + x.className.trim().split(/\s+/)[0] : '')).slice(0, 50);
  const found = new Map();
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t; (t = walk.nextNode());) {
    const p = t.parentElement;
    if (!t.data.trim() || !p || window.__tailorDone.has(p) || p.closest('script,style,noscript,template,[data-check-skip]')) continue;
    const range = document.createRange(); range.selectNodeContents(t);
    const r = range.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const box = found.get(p);
    found.set(p, box ? { left: Math.min(box.left, r.left), top: Math.min(box.top, r.top), right: Math.max(box.right, r.right), bottom: Math.max(box.bottom, r.bottom) } : { left: r.left, top: r.top, right: r.right, bottom: r.bottom });
  }
  const out = [];
  for (const [p, r] of found) {
    const fits = r.left >= -1 && r.right <= vw + 1 && ((r.top >= -1 && r.bottom <= vh + 1) || (r.bottom - r.top > vh && r.top < vh && r.bottom > 0));
    if (!fits && !list) continue;
    const s = getComputedStyle(p);
    const colour = rgba(s.color);
    if (colour[3] === 0 || rgba(s.webkitTextFillColor)[3] === 0 || !shown(p)) continue;
    const over = p.closest('[data-over-image]') || (images.some(e => !(p.contains(e) && e !== p) && (() => {
      const q = e.getBoundingClientRect(); return Math.min(q.right, r.right) - Math.max(q.left, r.left) > 0 && Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) > 0;
    })()) && seen(p, r));
    if (!over) continue;
    if (list) { p.setAttribute('data-tailor-pending', String(out.length)); out.push(`${id(p)} "${(p.innerText || p.textContent).replace(/\s+/g, ' ').trim().slice(0, 40)}"`); continue; }
    window.__tailorDone.add(p);
    // Text under another element (a card stacked on top) is not what the visitor reads: note it, don't measure it.
    const hit = document.elementFromPoint((Math.max(0, r.left) + Math.min(vw, r.right)) / 2, (Math.max(0, r.top) + Math.min(vh, r.bottom)) / 2);
    if (hit && !p.contains(hit) && !hit.contains(p)) { out.push({ id: id(p), text: (p.innerText || p.textContent).replace(/\s+/g, ' ').trim().slice(0, 40), covered: true }); continue; }
    p.setAttribute('data-tailor-n', String(out.length));
    const size = parseFloat(s.fontSize), bold = parseInt(s.fontWeight, 10) >= 700;
    out.push({ id: id(p), text: (p.innerText || p.textContent).replace(/\s+/g, ' ').trim().slice(0, 40), color: colour, large: size >= 24 || (size >= 18.66 && bold) });
  }
  return out;
}

// The text boxes of the marked elements now, clipped to the viewport, in mark order.
function imageryBoxes() {
  const vw = innerWidth, vh = innerHeight;
  return [...document.querySelectorAll('[data-tailor-n]')].sort((a, b) => a.dataset.tailorN - b.dataset.tailorN).map(p => {
    let box = null;
    for (const t of p.childNodes) {
      if (t.nodeType !== 3 || !t.data.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(t);
      const r = range.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      box = box ? [Math.min(box[0], r.left), Math.min(box[1], r.top), Math.max(box[2], r.right), Math.max(box[3], r.bottom)] : [r.left, r.top, r.right, r.bottom];
    }
    return box && [Math.max(0, Math.floor(box[0])), Math.max(0, Math.floor(box[1])), Math.min(vw, Math.ceil(box[2])), Math.min(vh, Math.ceil(box[3]))];
  });
}

// Slow phone: the signature scene's place on the page.
function sceneSpan(sectionId) {
  const scene = sectionId ? document.querySelector('[data-section="' + sectionId.replace(/["\\]/g, '\\$&') + '"]')
    : document.querySelector('[data-signature]') || document.querySelector('section, [data-section]') || document.body;
  if (!scene) return { missing: true };
  const r = scene.getBoundingClientRect(), top = r.top + scrollY, vh = innerHeight;
  const start = Math.max(0, Math.round(top - vh / 2));
  const room = document.documentElement.scrollHeight - vh - start;
  const id = scene.tagName.toLowerCase() + (scene.id ? '#' + scene.id : '') + (typeof scene.className === 'string' && scene.className.trim() ? '.' + scene.className.trim().split(/\s+/)[0] : '') +
    (sectionId ? '[data-section="' + sectionId + '"]' : '');
  return { id, start, distance: Math.max(0, Math.min(Math.max(r.height, vh), room)) };
}

// The text a visitor can see, one string per text node: not aria-hidden, display:none, visibility:hidden, nearly
// transparent, clipped, or a box of 1px or less (a screen-reader-only copy).
function visibleSentences() {
  const hidden = new Map();
  const isHidden = el => {
    if (!el) return false;
    if (hidden.has(el)) return hidden.get(el);
    const s = getComputedStyle(el), b = el.getBoundingClientRect();
    const clipped = (s.clip && s.clip !== 'auto' && /rect\(\s*0(px)?[ ,]+0(px)?[ ,]+0(px)?[ ,]+0(px)?\s*\)/.test(s.clip)) ||
      (s.clipPath && s.clipPath !== 'none' && /inset\(\s*(50|100)%/.test(s.clipPath));
    const tiny = (b.width <= 1 || b.height <= 1) && s.display !== 'inline' && s.display !== 'contents';
    const h = el.getAttribute('aria-hidden') === 'true' || s.display === 'none' || s.visibility === 'hidden' ||
      parseFloat(s.opacity) < 0.05 || clipped || tiny || isHidden(el.parentElement);
    hidden.set(el, h);
    return h;
  };
  const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t; (t = w.nextNode());) {
    // A link's or a button's label is an action named the same way each time (05-plan.md), not repeated copy.
    if (!t.data.trim() || t.parentElement?.closest('script,style,template,noscript,a,button')) continue;
    if (!isHidden(t.parentElement)) out.push(t.data);
  }
  return out;
}

// No script: does every section show some text?
function sectionsText() {
  const id = x => (x.tagName.toLowerCase() + (x.id ? '#' + x.id : '') + (typeof x.className === 'string' && x.className.trim() ? '.' + x.className.trim().split(/\s+/)[0] : '')).slice(0, 50);
  const visible = t => {
    const range = document.createRange(); range.selectNodeContents(t);
    const r = range.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    for (let a = t.parentElement; a; a = a.parentElement) { const s = getComputedStyle(a); if (parseFloat(s.opacity) < 0.05 || s.visibility === 'hidden') return false; }
    return true;
  };
  const count = (nodes) => { let all = 0, seen = 0; for (const t of nodes) { const n = t.data.trim().length; if (!n || t.parentElement?.closest('script,style,template')) continue; all += n; if (visible(t)) seen += n; } return { all, seen }; };
  const textIn = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), out = []; for (let t; (t = w.nextNode());) out.push(t); return out; };
  const out = [...new Set(document.querySelectorAll('section, [data-section]'))].map(s => ({ id: id(s), ...count(textIn(s)) }));
  const cw = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT), opens = {};
  for (let c; (c = cw.nextNode());) {
    const m = c.data.trim().match(/^(\/?)section:([\w-]+)$/);
    if (!m) continue;
    if (!m[1]) { opens[m[2]] = c; continue; }
    if (!opens[m[2]]) continue;
    const range = document.createRange(); range.setStartAfter(opens[m[2]]); range.setEndBefore(c);
    const nodes = textIn(range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement).filter(t => range.intersectsNode(t));
    out.push({ id: 'section:' + m[2], ...count(nodes) });
  }
  return out;
}

// Flow: the page's sections (top-level [data-section], else <section>) in document order, with their ground:
// the first background (image, else colour) that is not transparent, walking up from the section.
// With `joins` (indices: join j is between sections j and j + 1), it returns instead what crosses each of those
// joins' edges now: the caller has scrolled so the edge is near mid-screen and the page is at rest, so a block that
// starts a scroll-linked move across the edge at the top of the page is read where it rests. An element counts when
// it crosses the edge by more than 4px, is not one of the two sections or their ancestors, is not fixed, paints
// something (a background, a border, an image, svg, canvas or video, or its own text), is visible with no ancestor
// near opacity 0, and is shorter than the two sections together (a full-page decorative layer is not an overlap).
function flowSections(joins) {
  const id = x => x.getAttribute('data-section') || x.id || (x.tagName.toLowerCase() + (typeof x.className === 'string' && x.className.trim() ? '.' + x.className.trim().split(/\s+/)[0] : ''));
  let all = [...document.querySelectorAll('[data-section]')];
  if (!all.length) all = [...document.querySelectorAll('section')];
  all = all.filter(s => !all.some(o => o !== s && o.contains(s)));
  const clear = c => /^(transparent|rgba\(.*,\s*0\))$/.test(c);
  const ground = e => {
    for (let a = e; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.backgroundImage !== 'none') return s.backgroundImage;
      if (!clear(s.backgroundColor)) return s.backgroundColor;
    }
    return 'rgb(255, 255, 255)';
  };
  const sections = all.map(s => { const r = s.getBoundingClientRect(); return { id: id(s), top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), ground: ground(s), el: s }; })
    .filter(s => s.bottom > s.top).sort((a, b) => a.top - b.top);
  if (!joins) return { sections: sections.map(({ el, ...s }) => s), vh: innerHeight, vw: innerWidth, height: document.documentElement.scrollHeight };
  const paints = e => {
    if (/^(img|svg|canvas|video|iframe)$/i.test(e.tagName)) return true;
    const s = getComputedStyle(e);
    if (s.backgroundImage !== 'none' || !clear(s.backgroundColor)) return true;
    if (['Top', 'Right', 'Bottom', 'Left'].some(k => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && !clear(s[`border${k}Color`]))) return true;
    return [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
  };
  const shown = e => {
    if (getComputedStyle(e).visibility === 'hidden') return false;
    for (let a = e; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === 'none' || parseFloat(s.opacity) < 0.05) return false; }
    return true;
  };
  const crossing = {};
  for (const j of joins) {
    if (!sections[j + 1]) continue;
    const a = sections[j].el, b = sections[j + 1].el, ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const y = rb.top, both = rb.bottom - ra.top;
    const hit = [...document.querySelectorAll('body *')].find(e => {
      if (e === a || e === b || e.contains(a) || e.contains(b)) return false;
      const r = e.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0 && r.top < y - 4 && r.bottom > y + 4) || r.height >= both - 4) return false;
      return getComputedStyle(e).position !== 'fixed' && paints(e) && shown(e);
    });
    // A ::before or ::after is not in the DOM: read its computed style. Its box is the host's, or, when it is
    // absolutely positioned, the host's with its own top/bottom/height. It paints with a background, a border or text.
    const pseudoHit = !hit && [...document.querySelectorAll('body *')].some(e => {
      if (e.contains(a) && e !== a || e.contains(b) && e !== b) return false;
      const hr = e.getBoundingClientRect();
      return ['::before', '::after'].some(w => {
        const s = getComputedStyle(e, w);
        if (s.content === 'none' || s.content === 'normal' || s.display === 'none' || s.position === 'fixed' || s.visibility === 'hidden' || parseFloat(s.opacity) < 0.05) return false;
        const text = s.content.replace(/^["']|["']$/g, '').trim(), px = v => (v === 'auto' || v === '' ? null : parseFloat(v));
        const side = k => ['Top', 'Right', 'Bottom', 'Left'].some(d => parseFloat(s[`border${d}Width`]) > 0 && s[`border${d}Style`] !== 'none' && !clear(s[`border${d}Color`]));
        if (!(s.backgroundImage !== 'none' || !clear(s.backgroundColor) || side() || text)) return false;
        let top = hr.top, bottom = hr.bottom;
        if (s.position === 'absolute') {
          const t = px(s.top), bt = px(s.bottom), h = px(s.height);
          if (t !== null && h !== null) { top = hr.top + t; bottom = top + h; }
          else if (bt !== null && h !== null) { bottom = hr.bottom - bt; top = bottom - h; }
          else if (t !== null && bt !== null) { top = hr.top + t; bottom = hr.bottom - bt; }
        }
        return bottom > top && top < y - 4 && bottom > y + 4 && bottom - top < both - 4 && shown(e);
      });
    });
    crossing[j] = hit ? hit.tagName.toLowerCase() + (hit.id ? '#' + hit.id : '') : pseudoHit ? 'pseudo' : null;
  }
  return { crossing };
}

// Flow: where the page is scrolled, and the row bands (viewport px) that fixed elements cover. A fixed element that is
// not painted (visibility hidden, opacity near 0 on it or an ancestor, display none: a closed menu overlay) covers nothing.
function flowWhere() {
  const painted = e => {
    if (getComputedStyle(e).visibility === 'hidden') return false;
    for (let a = e; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.display === 'none' || parseFloat(s.opacity) < 0.05) return false; }
    return true;
  };
  const bands = [];
  for (const e of document.querySelectorAll('body *')) {
    if (getComputedStyle(e).position !== 'fixed') continue;
    const r = e.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && painted(e)) bands.push([Math.max(0, r.top), Math.min(innerHeight, r.bottom)]);
  }
  // Each [data-thread] element's drawn tip, read in Node (threadTip): an SVG path, line or polyline drawn by its
  // stroke dash (the point at the drawn length, page y; a pathLength scales the dashoffset to the real length); else
  // its box bottom (page y), height and computed clip-path. key pairs it across steps; state is what draws it, so a
  // tip that only rides the scroll (a fixed or sticky line) doesn't count (tipTravel). Null when not on screen or not
  // painted; an SVG line has a box of zero width or height, so one side is enough there.
  const threads = [...document.querySelectorAll('[data-thread]')].map((e, i) => {
    const r = e.getBoundingClientRect(), svg = e instanceof SVGGeometryElement;
    const sized = svg ? r.width > 0 || r.height > 0 : r.width > 0 && r.height > 0;
    if (!(sized && r.bottom > 0 && r.top < innerHeight && painted(e))) return null;
    const geo = svg ? e : e.querySelector?.('path, line, polyline');
    const cs = getComputedStyle(e), gs = geo ? getComputedStyle(geo) : cs;
    const key = `${i}:${e.id || e.tagName}`;
    const state = [cs.clipPath, cs.transform, gs.strokeDashoffset, Math.round(r.height)].join('|');
    if (geo && geo.getTotalLength && gs.strokeDasharray && gs.strokeDasharray !== 'none') {
      const total = geo.getTotalLength(), set = parseFloat(geo.getAttribute('pathLength'));
      const off = (parseFloat(gs.strokeDashoffset) || 0) * (set > 0 ? total / set : 1);
      const p = geo.getPointAtLength(Math.max(0, Math.min(total, total - off))), m = geo.getScreenCTM();
      if (m) return { key, state, svg: new DOMPoint(p.x, p.y).matrixTransform(m).y + scrollY };
    }
    return { key, state, bottom: r.bottom + scrollY, height: r.height, clip: cs.clipPath };
  });
  // A cover that never lets go: a section-level pin (the section, or an ancestor that holds no other section; sticky or
  // fixed; not the nav or its bar) still on screen once the section after the one that covers it has reached the top.
  // id: the pinned section, next: the section that covers it.
  const sid = x => x.getAttribute('data-section') || x.id || x.tagName.toLowerCase();
  let secs = [...document.querySelectorAll('[data-section]')];
  if (!secs.length) secs = [...document.querySelectorAll('section')];
  secs = secs.filter(s => !secs.some(o => o !== s && o.contains(s)) && s.getBoundingClientRect().height > 0);
  const stuck = [];
  secs.forEach((s, i) => {
    if (!secs[i + 2] || secs[i + 2].getBoundingClientRect().top > 0) return;
    for (let e = s; e && e !== document.body; e = e.parentElement) {
      if (e !== s && secs.some(o => o !== s && e.contains(o))) break;
      if (e.matches('nav, [data-nav]') || e.querySelector('nav, [data-nav]')) break;
      const p = getComputedStyle(e).position;
      if (p !== 'sticky' && p !== 'fixed') continue;
      const r = e.getBoundingClientRect();
      if (r.height > 0 && r.bottom > 1 && r.top < innerHeight - 1 && painted(e)) stuck.push({ id: sid(s), next: sid(secs[i + 1]), y: Math.round(scrollY) });
      break;
    }
  });
  return { y: scrollY, bands, threads, stuck };
}

export const call = (fn, ...args) => `(${fn.toString()})(${args.map(a => JSON.stringify(a)).join(',')})`;

// The main nav ([data-nav], else the first <nav>; in-page, async). Its parts: the nav, its links and buttons, its bar
// (the nearest fixed or sticky ancestor; from the nav's parent when the nav itself is a fixed sheet off screen), its
// <header> when that is no taller than half the screen, and any button whose aria-controls names the nav's id.
// `scroll`: scroll to 1.5 screens (or the page's end), then to half the page and to 0.9 of it when further (past a
// pinned hero that holds the bar), wait two frames at each, and read whether any part is on screen; if not, scroll
// back up 200px and read again (a bar that hides going down and returns going up counts). `menu`: at the top, how
// many of the nav's links are visible on screen, and whether a menu button is visible: one whose aria-controls names
// the nav, or an [aria-expanded] button or a <summary> in the nav, its bar or its header. Ends scrolled to the top.
export async function navProbe(scroll, menu) {
  const nav = document.querySelector('[data-nav]') || document.querySelector('nav');
  if (!nav) return { found: false };
  const frames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const go = async y => { scrollTo({ top: y, left: 0, behavior: 'instant' }); await frames(); };
  const seen = e => {
    if (e.checkVisibility && !e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  };
  const fixed = e => /fixed|sticky/.test(getComputedStyle(e).position);
  let bar = null;
  const from = getComputedStyle(nav).position === 'fixed' && !seen(nav) ? nav.parentElement : nav;
  for (let a = from; a && a !== document.body && a !== document.documentElement; a = a.parentElement) if (fixed(a)) { bar = a; break; }
  const head = nav.closest('header');
  const header = head && head.getBoundingClientRect().height <= innerHeight / 2 ? head : null;
  const controls = nav.id ? [...document.querySelectorAll(`[aria-controls~="${CSS.escape(nav.id)}"]`)] : [];
  const out = { found: true };
  if (scroll) {
    const parts = [bar, header, nav, ...nav.querySelectorAll('a[href],button'), ...controls].filter(Boolean);
    const end = document.documentElement.scrollHeight - innerHeight;
    const ys = [Math.min(1.5 * innerHeight, end)];
    for (const k of [0.5, 0.9]) if (end * k > ys[ys.length - 1]) ys.push(end * k);
    if (ys[0] > 0) {
      out.scrolled = true;
      for (const y of ys) {
        await go(y);
        let on = parts.some(seen);
        if (!on) { await go(Math.max(0, scrollY - 200)); on = parts.some(seen); }
        if (!on) { out.scrolled = false; out.at = Math.round(y); break; }
      }
    }
  }
  await go(0);
  if (menu) {
    const links = [...nav.querySelectorAll('a[href]')];
    out.links = links.length;
    out.shown = links.filter(seen).length;
    const inBar = [nav, bar, head].filter(Boolean).flatMap(s => [...s.querySelectorAll('button[aria-expanded],[role=button][aria-expanded],summary')]);
    out.button = [...controls, ...inBar].some(seen);
  }
  return out;
}

// The nav warnings from navProbe readings: `scrolled` [[size, reading]], `menus` [[size, reading]].
export function navWarnings(scrolled, menus) {
  const out = [];
  for (const [at, p] of scrolled) if (p.found && p.scrolled === false)
    out.push(`nav: the menu is not on screen after scrolling at ${at}: make it one sticky or fixed bar (sections/01, the plain bar)`);
  for (const [at, p] of menus) if (p.found && p.links && p.shown < p.links / 2 && !p.button)
    out.push(`nav: at ${at} the menu's links are hidden and there is no menu button`);
  return out;
}

// ---------- drawn object ----------

export const KIT_MARKER = '/* tailor-kit stops v1 */';
export const DRAWN_IDLE_MS = 6000;     // no input this long, the drawing should rest (or have a pause button)
export const DRAWN_GAP_MS = 1000;      // the second idle read, this long after the first

// A local file a src or href names: relative to pageDir, a leading / from siteDir; null for a URL or data:.
export const localFile = (ref, pageDir, siteDir = pageDir) => {
  const p = ref.split(/[?#]/)[0];
  if (!p || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(p)) return null;
  try { const d = decodeURIComponent(p); return d.startsWith('/') ? join(siteDir, d) : resolve(pageDir, d); } catch { return null; }
};

// True when the stops kit's marker is in the page, inline or in a local <script src> it loads.
export function kitMarker(src, pageDir, siteDir = pageDir) {
  if (src.includes(KIT_MARKER)) return true;
  for (const m of src.matchAll(/<script\b[^>]*?\ssrc\s*=\s*["']([^"']+)["']/gi)) {
    const f = localFile(m[1], pageDir, siteDir);
    try { if (f && readFileSync(f, 'utf8').includes(KIT_MARKER)) return true; } catch {}
  }
  return false;
}

// The signature's drawn object (in-page, async): applies only when [data-signature] is or holds a <canvas>. Reads
// the stills' src, window.__hero (and its kit), the canvas's label; scrolled to the signature, draws the last stop,
// the mid t and the last stop again and compares the pixels; then lets the driver go and, with no visible pause
// button (a button whose name has "pause"), compares the canvas `idle` and `idle + gap` ms after, with no input.
// Ends scrolled back where it started.
export async function drawnProbe(idle, gap) {
  const sig = document.querySelector('[data-signature]'), cv = sig && (sig.matches('canvas') ? sig : sig.querySelector('canvas'));
  if (!cv) return { applies: false };
  const frames = n => new Promise(res => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : res()); f(); });
  const back = scrollY, out = { applies: true };
  out.stills = [...sig.querySelectorAll('img')].map(i => i.getAttribute('src')).filter(Boolean);
  const h = window.__hero;
  out.hero = !!(h && typeof h.draw === 'function' && Array.isArray(h.stops) && h.stops.length);
  out.kit = h?.kit === 'stops v1';
  out.ground = typeof h?.ground === 'boolean' ? h.ground : null;     // the kit's sky-and-ground flag; null from an older kit
  out.label = cv.getAttribute('aria-hidden') === 'true' || (cv.getAttribute('role') === 'img' && !!(cv.getAttribute('aria-label') || '').trim());
  scrollTo({ top: sig.getBoundingClientRect().top + scrollY, behavior: 'instant' });
  await frames(3);
  out.repeats = null;
  if (out.hero) {
    const st = h.stops, last = st[st.length - 1], mid = (st[0] + last) / 2;
    out.last = last; out.mid = mid;
    try {
      h.draw(last); const a = cv.toDataURL(); h.draw(mid); h.draw(last);
      out.repeats = a === cv.toDataURL();
    } catch (e) { out.error = String(e?.message ?? e).split('\n')[0].slice(0, 160); }
    finally { try { if (typeof h.hold === 'function') h.hold(false); } catch {} }
  }
  const name = b => (b.getAttribute('aria-label') || (b.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean)
    .map(id => document.getElementById(id)?.textContent || '').join(' ') || b.textContent || b.title || '').toLowerCase();
  const seen = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && +s.opacity > 0; };
  out.pause = [...document.querySelectorAll('button,[role=button]')].some(b => seen(b) && name(b).includes('pause'));
  out.changes = null;
  if (!out.pause) try {
    await new Promise(res => setTimeout(res, idle));     // the driver eases back after the held draws, then rests
    const a = cv.toDataURL();
    await new Promise(res => setTimeout(res, gap));
    out.changes = cv.toDataURL() !== a;
  } catch (e) { out.error ??= String(e?.message ?? e).split('\n')[0].slice(0, 160); }
  scrollTo({ top: back, behavior: 'instant' });
  await frames(2);
  return out;
}

// The drawn object warnings from a drawnProbe reading with `marker` (its kit, or kitMarker) added. A still counts
// when its src is a file on disk: relative to pageDir, a leading / from siteDir.
// A WebGL scene is not drawn with the kit, so with `webgl` a missing kit is not a fault.
export function drawnObjectWarnings(p, { pageDir, siteDir = pageDir, webgl = false }) {
  if (!p?.applies) return [];
  const out = [], W = s => out.push('drawn object: ' + s);
  const onDisk = s => { const f = localFile(s, pageDir, siteDir); try { return !!f && statSync(f).isFile(); } catch { return false; } };
  if (!(p.stills ?? []).some(onDisk)) W('no still: no <img> in the signature whose file is on disk (export the stills with still.mjs, motion/drawn-object.md)');
  if (!webgl && (!p.marker || !p.hero)) W(`the stops kit is missing: ${[!p.marker && `no "${KIT_MARKER}" marker in the page`, !p.hero && 'no window.__hero after load'].filter(Boolean).join(', ')} (build it with engine/kit)`);
  if (!p.label) W('the canvas has neither aria-hidden="true" nor role="img" with an aria-label: add aria-hidden="true" (the words beside it say the same) or role="img" with an aria-label');
  if (p.hero && p.ground === false) W('the scene has no ground: give the scene sky and ground, or sky and flat: true (drawn-object.md "Build it with the kit")');
  if (p.error) W(`the drawing threw (${p.error}): fix the scene's draw`);
  if (p.repeats === false) W(`draw(${p.last}) gave different pixels after a draw of ${p.mid}: draw keeps state between frames (it must be pure)`);
  if (p.changes && !p.pause) W(`the drawing still changes after no input for ${DRAWN_IDLE_MS / 1000} s, and there is no visible pause button: let it rest, or add one`);
  return out;
}

// The favicon (static, no browser): the head needs a <link rel="... icon ..."> whose href is a data:, http(s) or
// protocol-relative URL, or a file that exists (a leading / is read from the site folder). Warnings, not failures.
export function faviconWarnings(src, htmlPath, site) {
  const head = (src.match(/<head\b[\s\S]*?<\/head>/i) ?? [src])[0];
  const links = (head.match(/<link\b[^>]*>/gi) ?? []).filter(t => /\brel\s*=\s*["'][^"']*\bicon\b/i.test(t));
  if (!links.length) return ['head: no favicon: add `<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">` (or an inline data: icon in a preview)'];
  const out = [];
  for (const t of links) {
    const href = (t.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i) ?? []).slice(1).find(x => x !== undefined)?.trim();
    if (!href) { out.push('head: favicon link has no href'); continue; }
    if (/^(?:data:|https?:|\/\/)/i.test(href)) continue;
    let file = href.split(/[?#]/)[0];
    try { file = decodeURIComponent(file); } catch { /* keep it as written */ }
    const path = file.startsWith('/') ? join(site, file) : join(dirname(htmlPath), file);
    if (!existsSync(path)) out.push(`head: favicon ${href} does not exist (looked for ${relative(site, path) || path})`);
  }
  return out;
}

// Links (static, no browser): every http(s) href or form action, and every mailto: and tel: address, must be a value in
// facts.json. URLs compare without the scheme, `www.`, query and trailing slash; emails in lower case; phones as digits
// and `+`. Anchors, the page's own files, javascript: and data: are skipped. No readable facts: no warnings.
const linkKey = v => {
  const t = String(v).trim();
  if (/^mailto:/i.test(t)) return 'mail:' + decodeURIComponent(t.slice(7).split('?')[0]).toLowerCase();
  if (/^tel:/i.test(t)) return 'tel:' + t.slice(4).replace(/[^\d+]/g, '');
  return 'url:' + t.replace(/^(?:https?:)?\/\//i, '').replace(/^www\./i, '').split(/[?#]/)[0].replace(/\/+$/, '').toLowerCase();
};
export function linkWarnings(src, facts) {
  if (!facts || typeof facts !== 'object') return [];
  const strings = [];
  const walk = v => { if (typeof v === 'string') strings.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(facts);
  // A link passes when its normalised value equals one token of a fact string: a URL (with or without scheme or www.),
  // an email, a phone run, or the whole string. Tokens are normalised as the link is.
  const tokens = new Set();
  for (const x of strings) {
    for (const m of x.matchAll(/[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi)) tokens.add('mail:' + m[0].replace(/[.,)]+$/, '').toLowerCase());
    for (const m of x.matchAll(/(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s"'<>),]*)?/gi)) {
      if (x[m.index - 1] === '@') continue;
      tokens.add(linkKey(m[0].replace(/[.,)]+$/, '')));
    }
    for (const m of x.matchAll(/\+?\d[\d\s().-]{5,}\d/g)) tokens.add('tel:' + m[0].replace(/[^\d+]/g, ''));
    if (/^\s*\+?[\d\s().-]+$/.test(x)) tokens.add('tel:' + x.replace(/[^\d+]/g, ''));
    tokens.add(linkKey(x));
  }
  // A phone in international form (+44 1632 …) matches the same number written nationally (01632 …): the national
  // number without its leading 0 ends the international one, with at most 3 country-code digits before it.
  const national = d => d.replace(/^0+/, '');
  const samePhone = (a, b) => {
    const [i, n] = a.startsWith('+') ? [a.slice(1), b] : b.startsWith('+') ? [b.slice(1), a] : [null, null];
    if (i === null || n.startsWith('+') || !n.startsWith('0')) return false;
    const rest = national(n);
    return rest.length >= 7 && i.endsWith(rest) && i.length - rest.length <= 3;
  };
  const known = key => !key.slice(key.indexOf(':') + 1) || tokens.has(key) ||
    (key.startsWith('tel:') && [...tokens].some(t => t.startsWith('tel:') && samePhone(key.slice(4), t.slice(4))));
  const out = [], seen = new Set();
  const body = src.replace(/<!--[\s\S]*?-->/g, '');
  const attrs = [...body.matchAll(/<a\b[^>]*?\shref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi), ...body.matchAll(/<form\b[^>]*?\saction\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)];
  for (const m of attrs) {
    const href = (m[1] ?? m[2] ?? '').trim();
    if (!/^(?:https?:|\/\/|mailto:|tel:)/i.test(href) || seen.has(href)) continue;
    seen.add(href);
    let key;
    try { key = linkKey(href); } catch { continue; }
    if (!known(key)) out.push(`links: ${href} is not in facts.json: link only what the facts give, or show it as text`);
  }
  return out;
}

// Contact form (static, no browser): a page with a mailto: link needs a <form> holding an input[type=email] and a
// textarea, so a visitor can write without leaving it (playbook/sections/16). Comments are not read. A warning.
export function contactFormWarnings(src) {
  const body = src.replace(/<!--[\s\S]*?-->/g, '');
  if (!/<a\b[^>]*?\shref\s*=\s*["']?\s*mailto:/i.test(body)) return [];
  const forms = body.match(/<form\b[\s\S]*?<\/form\s*>/gi) ?? [];
  const full = f => /<input\b[^>]*?\stype\s*=\s*["']?email\b/i.test(f) && /<textarea\b/i.test(f);
  return forms.some(full) ? [] : ['contact form: contact is mail links only: add a form by sections/16 and keep the email as text'];
}

// ---------- the browser checks ----------

// Open the page in a new tab at a size. Errors from its scripts go to `errors` under `label`.
// `settle` is a fixed wait in ms; `settleWith(page)` replaces the wait with a condition; `loadMs` caps the wait for load.
export async function openPage(browser, url, { width, height, mobile = false, reduced = true, script = true, settle, settleWith, loadMs = 60000, label, errors, before, scale = 1 }) {
  const page = await browser.newPage();
  await page.send('Page.enable');
  if (before) await page.send('Page.addScriptToEvaluateOnNewDocument', { source: call(before) });
  await page.send('Runtime.enable');
  if (script) {
    const add = msg => { const m = String(msg).split('\n')[0].slice(0, 200); if (!errors.has(m)) errors.set(m, new Set()); errors.get(m).add(label); };
    page.on('Runtime.exceptionThrown', p => add(p.exceptionDetails.exception?.description || p.exceptionDetails.text));
    page.on('Runtime.consoleAPICalled', p => { if (p.type === 'error') add('console.error: ' + p.args.map(a => a.value ?? a.description ?? '').join(' ')); });
  } else await page.send('Emulation.setScriptExecutionDisabled', { value: true });
  await page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  if (mobile) await page.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }] });
  await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  const loaded = page.once('Page.loadEventFired', loadMs);
  await page.send('Page.navigate', { url });
  await loaded;
  if (settleWith) await settleWith(page);
  else await sleep(settle ?? (reduced ? SETTLE : SETTLE_MOTION));
  return page;
}

// One at a time, each from the front tab: a capture in a background tab, while other tabs are busy, sometimes
// never answered. `queue(page, fn)` brings the page to the front, runs fn, and starts the next only when it is done.
export function frontQueue() {
  let last = Promise.resolve();
  return (page, fn) => {
    const done = last.then(async () => { await page.send('Page.bringToFront'); return fn(); });
    last = done.catch(() => {});
    return done;
  };
}

async function shoot(page, file, out, r, full) {
  const params = { format: 'png' };
  if (full) {
    const m = await page.send('Page.getLayoutMetrics');
    const { width, height } = m.cssContentSize || m.contentSize;
    Object.assign(params, { captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.min(FULL_CAP, height), scale: 1 } });
  }
  const { data } = await page.send('Page.captureScreenshot', params, 60000);
  writeFileSync(join(out, file), Buffer.from(data, 'base64'));
  r.screenshots.push(file);
}

function overflowProblem(probe, label, problems) {
  if (probe.scrollW > probe.W)
    problems.push(`horizontal overflow (${label}): page ${probe.scrollW}px > ${probe.W}px` + (probe.overflow.length ? '; ' + probe.overflow.slice(0, 5).join('; ') : ''));
}

function auditWarnings(A, warnings) {
  const w = (cond, msg) => { if (cond && (!Array.isArray(cond) || cond.length)) warnings.push(msg); };
  w(A.zoomBlocked, 'a11y: viewport meta blocks zoom (user-scalable=no or maximum-scale=1)');
  w(A.imgNoSize, 'perf: <img> without width and height (layout shift): ' + A.imgNoSize.join(', '));
  w(A.unlabelled, 'a11y: form controls without a label: ' + A.unlabelled.join(', '));
  w(A.noAutocomplete, 'forms: inputs without autocomplete: ' + A.noAutocomplete.join(', '));
  w(A.unnamed, 'a11y: buttons or links with no accessible name: ' + A.unnamed.join(', '));
  w(A.posTabindex, 'a11y: tabindex above 0: ' + A.posTabindex.join(', '));
  w(A.headingSkips, 'a11y: heading levels skipped: ' + [...new Set(A.headingSkips)].sort().join(', '));
  w(!A.skipLink, 'a11y: the first focusable element is not a skip link');
  w(!A.title, 'head: no <title>');
  w(!A.description, 'head: no meta description');
  w(!A.themeColor, 'head: no meta theme-color');
}

async function key(page, k = 'Tab', code = 'Tab', vk = 9) {
  await page.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk });
  await page.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk });
}

async function focusCheck(page, r) {
  await page.evaluate(call(focusSetup));
  let stops = 0;
  for (; stops < TAB_CAP; stops++) {
    await key(page);
    await sleep(60);
    const s = await page.evaluate(call(focusStop));
    if (s.done) break;
    for (const f of s.fails) r.problems.push(`focus: ${s.id}${s.label ? ` "${s.label}"` : ''}: ${f}`);
  }
  r.notes.push(`focus: ${stops} Tab stop${stops === 1 ? '' : 's'} checked at ${size(DESKTOP)}${stops >= TAB_CAP ? ` (stopped at the cap of ${TAB_CAP})` : ''}`);
}

const hex = (r, g, b) => '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

// Worst contrast between a text colour ([r, g, b, alpha], sRGB) and every pixel in a box of a decoded screenshot.
function worstRatio(img, [x0, y0, x1, y1], colour) {
  const [tr, tg, tb, ta] = colour, cache = new Map();
  let worst = 21;
  for (let y = y0; y < Math.min(y1, img.height); y++) for (let x = x0; x < Math.min(x1, img.width); x++) {
    const i = (y * img.width + x) * img.channels, key = (img.data[i] << 16) | (img.data[i + 1] << 8) | img.data[i + 2];
    let ratio = cache.get(key);
    if (ratio === undefined) {
      const [pr, pg, pb] = [img.data[i], img.data[i + 1], img.data[i + 2]];
      ratio = contrast(hex(ta * tr + (1 - ta) * pr, ta * tg + (1 - ta) * pg, ta * tb + (1 - ta) * pb), hex(pr, pg, pb));
      cache.set(key, ratio);
    }
    if (ratio < worst) worst = ratio;
  }
  return worst;
}

// One frame: hide the marked text, read the boxes, capture, read the boxes again, show the text.
// A box that moved between the two reads (a marquee, a scene) is not measured on that frame.
async function imageryFrame(page) {
  const before = await page.evaluate(`document.documentElement.setAttribute('data-tailor-hide', '');
    new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(${call(imageryBoxes)}))))`);
  const { data } = await page.send('Page.captureScreenshot', { format: 'png' }, 60000);
  const after = await page.evaluate(`document.documentElement.removeAttribute('data-tailor-hide'); ${call(imageryBoxes)}`);
  const still = (a, b) => a && b && a.every((v, i) => Math.abs(v - b[i]) <= 2);
  return { img: decodePng(Buffer.from(data, 'base64')), boxes: before.map((b, i) => (still(b, after[i]) ? b : null)) };
}

async function imageryCheck(page, label, r) {
  const measured = [], covered = [];
  // Measure every candidate wholly in view where the page is scrolled now.
  async function here() {
    const all = await page.evaluate(call(imageryStep));
    covered.push(...all.filter(t => t.covered));
    const found = all.filter(t => !t.covered);
    if (!found.length) return;
    const worst = found.map(() => Infinity);
    for (let f = 0; f < FRAMES; f++) {
      if (f) await sleep(FRAME_GAP);
      const { img, boxes } = await imageryFrame(page);
      found.forEach((t, i) => { if (boxes[i]) worst[i] = Math.min(worst[i], worstRatio(img, boxes[i], t.color)); });
    }
    await page.evaluate(`document.querySelectorAll('[data-tailor-n]').forEach(e => e.removeAttribute('data-tailor-n'))`);
    found.forEach((t, i) => measured.push({ ...t, worst: worst[i] }));
  }
  const { vh, height } = await page.evaluate('({ vh: innerHeight, height: document.documentElement.scrollHeight })');
  for (let y = 0, steps = 0; steps < 60; steps++, y += Math.round(vh * 0.8)) {
    const top = Math.min(y, Math.max(0, height - vh));
    await page.evaluate(`window.scrollTo({ top: ${top}, behavior: 'instant' })`);
    await sleep(200);
    await here();
    if (top >= height - vh) break;
  }
  // Text that straddled every step: scroll each one to the middle of the screen and measure it there.
  const pending = await page.evaluate(call(imageryStep, true));
  for (let k = 0; k < pending.length; k++) {
    const moved = await page.evaluate(`(() => { const e = document.querySelector('[data-tailor-pending="${k}"]');
      if (!e || window.__tailorDone.has(e)) return false; e.scrollIntoView({ block: 'center', behavior: 'instant' }); return true; })()`);
    if (!moved) continue;
    await sleep(200);
    await here();
  }
  const left = await page.evaluate(`[...document.querySelectorAll('[data-tailor-pending]')].filter(e => !window.__tailorDone.has(e))
    .map(e => e.getAttribute('data-tailor-pending')).map(Number)`);
  await page.evaluate(`document.querySelectorAll('[data-tailor-pending]').forEach(e => e.removeAttribute('data-tailor-pending'))`);
  if (left.length) r.notes.push(`contrast over imagery (${label}): never wholly in view, not measured: ` +
    left.map(k => pending[k]).join(', ') + '; check these by eye');
  for (const t of measured) {
    const need = t.large ? 3 : 4.5;
    if (t.worst < need) r.problems.push(`contrast over imagery (${label}): ${t.id} "${t.text}" worst ${t.worst.toFixed(2)} (need ${need})`);
  }
  if (covered.length) r.notes.push(`contrast over imagery (${label}): under another element, not measured: ` +
    covered.map(t => `${t.id} "${t.text}"`).join(', '));
  const moving = measured.filter(t => t.worst === Infinity);
  if (moving.length) r.notes.push(`contrast over imagery (${label}): moved on every frame, not measured: ` +
    moving.map(t => `${t.id} "${t.text}"`).join(', ') + '; check these by eye on a paused frame');
  return measured.filter(t => t.worst !== Infinity);
}

// Frames per second while real wheel input scrolls through the signature scene.
async function scrollFps(page, sectionId) {
  const span = await page.evaluate(call(sceneSpan, sectionId));
  if (span.missing) return span;
  await page.evaluate(`window.scrollTo({ top: ${span.start}, behavior: 'instant' })`);
  await sleep(500);
  await page.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.evaluate(`window.__tailorFrames = []; window.__tailorStop = false;
    (function f(t) { window.__tailorFrames.push(t); if (!window.__tailorStop) requestAnimationFrame(f); })(performance.now()); 0`);
  const { w, h } = await page.evaluate('({ w: innerWidth, h: innerHeight })');
  const steps = Math.max(10, Math.ceil(span.distance / 100));
  for (let i = 0; i < steps; i++) {
    await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: Math.round(w / 2), y: Math.round(h / 2), deltaX: 0, deltaY: span.distance ? 100 : 0 });
    await sleep(50);
  }
  await sleep(300);
  const m = await page.evaluate(`window.__tailorStop = true;
    ({ frames: window.__tailorFrames.length, ms: window.__tailorFrames.at(-1) - window.__tailorFrames[1], scrolled: Math.round(scrollY - ${span.start}) })`);
  await page.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  return { ...span, fps: m.ms > 0 ? Math.round((m.frames - 2) / (m.ms / 1000)) : 0, scrolled: m.scrolled };
}

// ---------- flow ----------

const FLOW_SCALE = 0.25;        // frames are captured at a quarter size: enough to see a block move, cheap to compare
// At each stop, after the scroll settles: frames FLOW_GAP apart until two match outside fixed elements (eased moves have
// caught up with the scroll), for at most FLOW_REST_CAP. The last two frames then show only motion that runs on its own.
const FLOW_GAP = 120, FLOW_REST_CAP = 1000;
const GLIDE_FRAMES = 48;        // frames recorded after one wheel notch (0.8 s at 60 fps)
const ROW_MOVES = 1;            // a row whose mean RGB change between the two rest frames is above this moves on its own
const FLOW_STEP_CAP = 80;       // wheel steps at most (about 18,000px at 1440x900)
// A step is measured when at least this share of its rows can be compared (not under a fixed element, not moving
// on its own, still on screen after the shift); the page is measured when at least half its steps are.
const FLOW_MEASURED_MIN = 0.25;   // (flow-ambient's canvases mask up to about two thirds of a frame's rows)

// Wait until scrollY stops changing (smoothed scroll settles), up to 2.5 s.
async function scrollRest(page) {
  let last = null, same = 0;
  for (let t = 0; t < 2500 && same < 2; t += 60) {
    await sleep(60);
    const y = await page.evaluate('scrollY');
    same = y === last ? same + 1 : 0;
    last = y;
  }
}

async function flowFrame(page, vw, vh) {
  const where = await page.evaluate(call(flowWhere));
  const { data } = await page.send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: where.y, width: vw, height: vh, scale: FLOW_SCALE } }, 60000);
  return { ...where, img: decodePng(Buffer.from(data, 'base64')) };
}

// Rows (image px) that change between two frames at the same scroll: motion that runs on its own.
function movingRows(a, b) {
  const out = [], w = Math.min(a.width, b.width), ch = a.channels, bch = b.channels;
  for (let y = 0; y < Math.min(a.height, b.height); y++) {
    let sum = 0;
    for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) sum += Math.abs(a.data[(y * a.width + x) * ch + c] - b.data[(y * b.width + x) * bch + c]);
    if (sum / (3 * w) > ROW_MOVES) out.push([y, y + 1]);
  }
  return out;
}

// The rows residual() compares with this shift and these ignore bands (the same test it uses), as a share of the
// rows the shift leaves on both frames: the rows the scroll brings in can never be compared, so they don't count.
function comparedShare(height, dy, ignore) {
  let n = 0;
  for (let y = 0; y < height; y++) if (y + dy >= 0 && y + dy < height && !ignore.some(([a, b]) => y >= a && y < b)) n++;
  const room = height - Math.abs(dy);
  return room > 0 ? n / room : 0;
}

// A thread from flowWhere's reading as tipTravel takes it: { key, tip, state }, tip in page y: the SVG point, else the
// box bottom less a clip-path's bottom inset. Threads run down the page, so only the bottom is read.
const threadTip = (t) => t === null ? null : { key: t.key, state: t.state, tip: t.svg ?? t.bottom - insetBottom(t.clip, t.height) };

// residual() with a shift that may fall between image pixels: the smaller of the two whole-pixel shifts. Null when
// it would compare no rows, or under FLOW_MEASURED_MIN of them: not measured, never "still".
function shiftedResidual(prev, cur, dy, ignore) {
  const share = comparedShare(cur.height, Math.round(dy), ignore);
  if (share === 0 || share < FLOW_MEASURED_MIN) return null;
  const lo = Math.floor(dy), hi = Math.ceil(dy);
  return lo === hi ? residual(prev, cur, lo, ignore) : Math.min(residual(prev, cur, lo, ignore), residual(prev, cur, hi, ignore));
}

// Wheel down through the page a quarter viewport at a time. At each stop, once the scroll has settled, frames are
// taken until the page is at rest (restFrame); that frame is compared with the last stop's, shifted by the scroll.
// Rows that still change between the last two rest frames move on their own (an ambient loop, a video) and are left
// out, as are fixed elements, so only motion the scroll causes counts.
async function flowMeasure(page) {
  await page.evaluate('scrollTo({ top: 0, behavior: "instant" }); 0');
  await sleep(400);
  const info = await page.evaluate(call(flowSections));
  const { vw, vh, height } = info;
  if (height - vh < vh) return { ...info, short: true, samples: [] };
  const k = FLOW_SCALE, step = Math.round(vh / 4 / 4) * 4;   // a multiple of 4 css px: a whole number of image rows
  const bandsOf = (fr) => fr.bands.map(([a, b]) => [Math.floor(a * k), Math.ceil(b * k)]);
  const restFrame = async () => {
    let a = await flowFrame(page, vw, vh), b;
    for (const t0 = Date.now(); ; a = b) {
      await sleep(FLOW_GAP);
      b = await flowFrame(page, vw, vh);
      if (Date.now() - t0 >= FLOW_REST_CAP) break;
      if (a.y !== b.y) continue;
      const ignore = bandsOf(b);
      if (comparedShare(b.img.height, 0, ignore) === 0 || residual(a.img, b.img, 0, ignore) < 0.01) break;
    }
    b.self = a.y === b.y ? movingRows(a.img, b.img) : [];
    return b;
  };
  // What crosses each join, read at the stop where its edge is nearest mid-screen (the page at rest there).
  const joinsAt = findBoundaries(info.sections), near = joinsAt.map(() => Infinity), crossing = {};
  const crossings = async (y) => {
    const look = joinsAt.map((bd, j) => j).filter(j => {
      const at = (joinsAt[j].y - y) / vh;
      return at >= 0 && at <= 1 && Math.abs(at - 0.5) < near[j];
    });
    if (!look.length) return;
    const got = await page.evaluate(call(flowSections, look));
    for (const j of look) { near[j] = Math.abs((joinsAt[j].y - y) / vh - 0.5); crossing[j] = got.crossing[j] ?? null; }
  };
  const stops = [await restFrame()];
  await crossings(stops[0].y);
  const room = await page.evaluate('document.documentElement.scrollHeight - innerHeight');
  let capped = true, stalled = false;
  for (let i = 0; i < FLOW_STEP_CAP; i++) {
    const from = stops.at(-1).y;
    if (from >= room - 1) { capped = false; break; }      // at the bottom: done
    // A wheel step that doesn't move the page (lost under load) is sent once more, then done with scrollTo.
    let moved = false;
    for (const how of ['wheel', 'wheel', 'scrollTo']) {
      if (how === 'wheel') await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: Math.round(vw / 2), y: Math.round(vh / 2), deltaX: 0, deltaY: step });
      else await page.evaluate(`scrollTo({ top: ${Math.min(room, from + step)}, behavior: 'instant' }); 0`);
      await scrollRest(page);
      if (await page.evaluate('scrollY') > from) { moved = true; break; }
    }
    // A page that got shorter after load (a still join's negative margin, a lazy block) ends above the room read at
    // the start: a step that can't move there is the bottom, not a stall.
    const atEnd = async () => from >= await page.evaluate('document.documentElement.scrollHeight - innerHeight') - 1;
    if (!moved) { capped = false; stalled = !(await atEnd()); break; }
    const f = await restFrame();
    if (f.y <= from) { capped = false; stalled = !(await atEnd()); break; }
    stops.push(f);
    await crossings(f.y);
  }
  const samples = [];
  for (let i = 1; i < stops.length; i++) {
    const prev = stops[i - 1], cur = stops[i], dy = (cur.y - prev.y) * k;
    // Leave out rows that move on their own here or at the last stop (shifted into this frame's rows).
    const ignore = [...bandsOf(cur), ...bandsOf(prev).map(([a, b]) => [a - dy, b - dy]), ...cur.self, ...prev.self.map(([a, b]) => [a - dy, b - dy])]
      .map(([a, b]) => [Math.floor(a), Math.ceil(b)]);
    // thread: the most a data-thread tip moved on the page since the last stop (css px), or null.
    const s = { y: cur.y, dy: cur.y - prev.y, residual: shiftedResidual(prev.img, cur.img, dy, ignore), at: [],
      thread: tipTravel(prev.threads.map(threadTip), cur.threads.map(threadTip)), masked: 1 - comparedShare(cur.img.height, 0, ignore) };
    // Residual at each join while its edge passes up the screen (FLOW.JOIN_FROM to FLOW.JOIN_TO of the
    // height, 30% down to the foot): rows in the band a quarter viewport either side of the edge.
    joinsAt.forEach((bd, j) => {
      if (!atJoin(bd.y, cur.y, vh)) return;
      const at = (bd.y - cur.y) * k;
      const band = [[0, Math.max(0, Math.floor(at - vh * k / 4))], [Math.ceil(at + vh * k / 4), Math.ceil(vh * k)]];
      s.at[j] = shiftedResidual(prev.img, cur.img, dy, [...ignore, ...band]);
    });
    samples.push(s);
  }
  // The first stop at which each pinned section was still on screen after its cover passed.
  const stuck = [];
  for (const f of stops) for (const x of f.stuck ?? []) if (!stuck.some(o => o.id === x.id)) stuck.push(x);
  const endHeight = await page.evaluate('document.documentElement.scrollHeight');
  const left = endHeight - vh;
  return { ...info, height: endHeight, crossing, stuck, short: false, samples, bottom: stops.at(-1).y, capped, stalled,
    expected: Math.ceil(Math.min(room, left) / step), probe: await joinProbe(page, info) };
}

// What a visitor can see happen at each join, read from geometry rather than pixels. The page is put at rest at
// three points of the join (the lower section's top at the foot of the screen, three quarters down, and 45% down,
// where MOTION.md says a quiet join is done) and the sections' large blocks are read there.
// In the page: section j and j + 1 of flowSections' list, and their large blocks (the section and descendants up to
// three levels down at least 40% of the screen wide and 12% tall): each one's offset from its place in flow (the
// transforms on it and its ancestors), its drawn width against its laid-out width, its clip-path and its top.
function flowJoinState(j) {
  let all = [...document.querySelectorAll('[data-section]')];
  if (!all.length) all = [...document.querySelectorAll('section')];
  all = all.filter(s => !all.some(o => o !== s && o.contains(s)));
  all = all.filter(s => s.getBoundingClientRect().height > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  const clear = c => /^(transparent|rgba\(.*,\s*0\))$/.test(c);
  const ground = e => {
    for (let a = e; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.backgroundImage !== 'none') return s.backgroundImage;
      if (!clear(s.backgroundColor)) return s.backgroundColor;
    }
    return 'rgb(255, 255, 255)';
  };
  const vw = innerWidth, vh = innerHeight;
  const flowTop = e => { let y = 0; for (let n = e; n; n = n.offsetParent) y += n.offsetTop; return y - scrollY; };
  const blocks = sec => {
    let k = 0;
    const out = [], walk = (e, depth) => {
      if (out.length >= 60 || depth > 3) return;
      k++;
      if (e.offsetParent !== null || e === sec) {
        if (e.offsetWidth >= 0.4 * vw && e.offsetHeight >= 0.12 * vh) {
          const r = e.getBoundingClientRect();
          out.push({ k, dy: Math.round(r.top - flowTop(e)), top: Math.round(r.top), ratio: e.offsetWidth ? r.width / e.offsetWidth : 1,
            w: Math.round(r.width), clip: getComputedStyle(e).clipPath });
        }
      }
      for (const c of e.children) walk(c, depth + 1);
    };
    walk(sec, 0);
    return out;
  };
  // Does the covering block show where it starts? On the lower section's leading (top) edge: a visible top border; a
  // rounded top corner with any visible border or a ground other than the upper section's; or a shadow that shows
  // above it (a negative y offset, a spread past the offset, or a blur at least 4px past it: s16's upward shadow is
  // blurred 40-80px). The same is read on the section's ::before layer (s16 puts the shadow on its own layer), which
  // also counts when it paints above the section's top; and, when the section has no ground of its own, on its first
  // large child (a full-width panel that carries the ground), whose own ground counts as an edge. joinSeen reads this
  // at m for a held join.
  const seenBorder = (st, side) => parseFloat(st[`border${side}Width`]) > 0 && !/^(none|hidden)$/.test(st[`border${side}Style`]) && !clear(st[`border${side}Color`]);
  const shadowAbove = sh => {
    if (!sh || sh === 'none') return false;
    return sh.split(/,(?![^(]*\))/).some(one => {
      if (/\binset\b/.test(one)) return false;
      const colour = one.match(/(rgba?|hsla?|oklch|oklab|lab|lch|color)\([^)]*\)/)?.[0] ?? '';
      if (colour && clear(colour)) return false;
      const [, y = 0, blur = 0, spread = 0] = (one.replace(colour, '').match(/-?[\d.]+px/g) || []).map(parseFloat);
      return y < 0 || spread > y || blur - y >= 4;
    });
  };
  const paints = st => st.backgroundImage !== 'none' || !clear(st.backgroundColor);
  const edgeOf = (e, held, panel = false) => {
    const st = getComputedStyle(e);
    if (seenBorder(st, 'Top')) return true;
    const round = parseFloat(st.borderTopLeftRadius) > 0 || parseFloat(st.borderTopRightRadius) > 0;
    if (round && (['Top', 'Right', 'Bottom', 'Left'].some(side => seenBorder(st, side)) || ground(e) !== ground(held))) return true;
    if (shadowAbove(st.boxShadow)) return true;
    const pre = getComputedStyle(e, '::before');
    if (pre.content !== 'none' && pre.display !== 'none' && (shadowAbove(pre.boxShadow) || seenBorder(pre, 'Top') ||
      (/^(absolute|fixed)$/.test(pre.position) && parseFloat(pre.top) < 0 && paints(pre)))) return true;
    if (panel && paints(st) && ground(e) !== ground(held)) return true;
    if (panel || paints(st)) return false;
    // A section with no ground of its own: its first large child is the block that covers.
    const first = [...e.querySelectorAll('*')].find(c => c.offsetWidth >= 0.4 * vw && c.offsetHeight >= 0.12 * vh);
    return first ? edgeOf(first, held, true) : false;
  };
  const a = all[j], b = all[j + 1];
  if (!a || !b) return null;
  return { y: scrollY, above: blocks(a), below: blocks(b), aboveTop: Math.round(a.getBoundingClientRect().top), ground: ground(b),
    edge: edgeOf(b, a) };
}

async function joinProbe(page, info) {
  const { vh } = info, out = [];
  for (const [j, b] of findBoundaries(info.sections).entries()) {
    const at = async f => {
      await page.evaluate(`scrollTo({ top: ${Math.max(0, Math.round(b.below.top - f * vh))}, behavior: 'instant' }); 0`);
      await scrollRest(page);
      // Let eased moves settle: read until two readings 120ms apart agree (at most a second).
      let last = null;
      for (const t0 = Date.now(); Date.now() - t0 < FLOW_REST_CAP; await sleep(FLOW_GAP)) {
        const now = await page.evaluate(call(flowJoinState, j));
        if (last && JSON.stringify(now) === JSON.stringify(last)) break;
        last = now;
      }
      return page.evaluate(call(flowJoinState, j));
    };
    // The start is read a little below the screen's foot: where the sections were read, a block that starts low counts
    // its offset in its top.
    const s = await at(1.2), m = await at(0.75), e = await at(0.45);
    out.push(s && m && e ? joinSeen(b, s, m, e, vh) : null);
  }
  await page.evaluate('scrollTo({ top: 0, behavior: "instant" }); 0');
  return out;
}

// One wheel notch from rest: how many frames the scroll position takes to settle, counted from its first move.
// The recording starts before the notch is sent; a glide longer than the recording reads as its length.
async function glide(page) {
  await page.evaluate('document.activeElement?.blur?.(); scrollTo({ top: 0, behavior: "instant" }); 0');
  await sleep(300);
  const { w, h } = await page.evaluate('({ w: innerWidth, h: innerHeight })');
  const record = page.evaluate(`new Promise(done => { const ys = []; (function f() { ys.push(Math.round(scrollY));
    if (ys.length < ${GLIDE_FRAMES}) requestAnimationFrame(f); else done(ys); })(); })`);
  await page.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: Math.round(w / 2), y: Math.round(h / 2), deltaX: 0, deltaY: 100 });
  const ys = await record;
  const from = ys.findIndex(y => y !== ys[0]);
  return from < 0 ? 0 : settleFrames(ys.slice(from));
}

// A quiet site: quiet_reason in design.json (choices.mjs pick copies it there), else in choices.json.
function quietReason(site) {
  for (const f of ['design.json', 'choices.json']) {
    try { const q = String(JSON.parse(readFileSync(join(site, f), 'utf8')).quiet_reason || '').trim(); if (q) return q; }
    catch { /* no file, or not JSON */ }
  }
  return '';
}

// The flow note, warnings, problems and flow.svg from what flowMeasure and glide found.
function flowCheck(m, glides, quiet, r, out) {

  const svg = (samples, stretches, joins) => {
    writeFileSync(join(out, 'flow.svg'), flowSvg(samples, stretches, joins, m.height) + '\n');
    r.screenshots.push('flow.svg');
  };
  const t = FLOW.RESIDUAL_MIN;
  if (glides.touch !== undefined && glides.touch > 2)
    r.problems.push(`flow: smoothed scroll on touch (one wheel notch took ${glides.touch} frames to settle at 390x844; touch scroll stays the browser's own, TOUCH.md)`);
  if (glides.still > 2)
    r.problems.push(`flow: smoothed scroll under reduced motion (one wheel notch took ${glides.still} frames to settle at 1440x900; smoothing is inertia and goes under reduced motion)`);
  const glideText = `glide: ${glides.desktop} frames at 1440x900, ${glides.touch ?? 'not measured'} at 390x844, ${glides.still} under reduced motion`;
  const boundaries = findBoundaries(m.sections);
  if (!boundaries.length) r.notes.push(m.sections.length ? 'flow: fewer than two sections ([data-section], else <section>), so no joins measured'
    : 'flow: no sections found (no [data-section] or <section>), so no joins measured');
  if (m.short) {
    r.notes.push(`flow: page too short to measure (${Math.max(0, m.height - m.vh)}px to scroll at ${size(DESKTOP)}, under one viewport); ${glideText}`);
    svg([], [], boundaries.map(b => ({ ...b, kind: '' })));
    return null;
  }
  // Steps whose rows were mostly masked (fixed layers, motion that runs on its own) are not measured: never "dead".
  const measured = m.samples.filter(s => s.residual !== null);
  // The measure covered the page only if the scroll kept advancing: a stalled step, or under 2 or under half the
  // expected steps, means it stopped early and claims nothing.
  const early = m.stalled || m.samples.length < 2 || m.samples.length < Math.min(m.expected, FLOW_STEP_CAP) / 2;
  const measurable = !early && measured.length > 0 && measured.length >= m.samples.length / 2;
  const maskedPct = Math.round((100 * m.samples.reduce((a, s) => a + s.masked, 0)) / Math.max(1, m.samples.length));
  const stretches = [];
  for (let i = 0, run = []; i <= m.samples.length; i++) {
    const s = m.samples[i];
    if (s && s.residual !== null) { run.push(s); continue; }
    stretches.push(...deadStretches(run, { threshold: t, minPx: FLOW.DEAD_MIN_VIEWPORTS * m.vh }));
    run = [];
  }
  const joins = boundaries.map((b, j) => {
    const at = m.samples.map(s => s.at[j]).filter(v => v !== undefined && v !== null);
    const seen = m.probe?.[j] ?? null;
    const kind = joinKind({ sameGround: b.sameGround, straddles: Boolean(m.crossing[j]), residualAt: measurable && at.length ? Math.max(...at) : null,
      probe: seen, vh: m.vh }, t);
    const looks = !seen ? '' : seen.seen.length ? `, seen (${seen.seen.join(' + ')})` : `, quiet${seen.travel >= 4 ? ` (rise ${seen.travel}px)` : ''}`;
    return { ...b, kind, seen, label: joinLabel(kind) + looks };
  });
  if (measurable) for (const b of joins.filter(b => b.label === 'not measured'))
    r.notes.push(`flow: join ${b.above.id}→${b.below.id} at ${b.y}px not measured (no measured step had it on screen with enough rows to compare)`);
  const share = movingShare(measured, t), pct = share.pct;
  const over = (st) => m.sections.filter(s => s.bottom > st.from && s.top < st.to + m.vh).map(s => s.id);
  const deadText = !measurable ? 'not measured' : stretches.length ? stretches.map(st => `${st.to - st.from}px at ${st.from}–${st.to}`).join(', ') : 'none';
  const how = share.threaded ? `${share.frame}% without the thread; ${measured.length} of ${m.samples.length} steps measured, residual ≥ ${t} or a thread tip moving ${FLOW.THREAD_MIN}px`
    : `${measured.length} of ${m.samples.length} steps measured, residual ≥ ${t}`;
  r.notes.push(`flow (${size(DESKTOP)}): ${pct}% of scroll with added motion (${how}); ` +
    `dead scroll: ${deadText}; joins: ${joins.length ? joins.map(b => `${b.above.id}→${b.below.id}: ${b.label}`).join(', ') : 'none'}; ${glideText}` +
    (m.capped ? `; measured to ${m.bottom}px of ${m.height}px (the step cap)` : '') +
    (quiet ? '; quiet site (quiet_reason): dead scroll, glide and no moving join not warned on' : ''));
  if (early) r.notes.push(`flow: measure stopped early at ${m.bottom}px of ${m.height}px (scroll did not advance); dead scroll and joins not measured`);
  else if (!measurable) r.notes.push(`flow: dead scroll and joins not measurable (${maskedPct}% of rows masked by fixed or self-moving layers); judge them in a real browser`);
  if (!quiet && measurable) for (const st of stretches)
    r.warnings.push(`flow: dead scroll ${st.to - st.from}px (${st.from}–${st.to}) over ${over(st).join(', ') || 'the page'}: nothing moves beyond the scroll itself`);
  for (const b of joins.filter(b => b.kind.still === 'none' && b.kind.moving === 'still'))
    r.warnings.push(`flow: hard join ${b.above.id}→${b.below.id} at ${b.y}px: different grounds, nothing crosses the edge, nothing moves at it`);
  if (!quiet) for (const b of joins.filter(b => b.kind.still !== 'none' && b.kind.moving === 'still'))
    r.warnings.push(`flow: no moving join ${b.above.id}→${b.below.id} at ${b.y}px: ${b.kind.still === 'overlap' ? 'an overlap' : 'a shared ground'} ` +
      `joins them at rest, but nothing moves at the edge as it passes mid-screen (LESSONS.md #32)`);
  // What a visitor sees: a rise too small to read as more than the scroll, and a page whose joins are all quiet.
  const probed = joins.filter(b => b.seen);
  if (!quiet) for (const b of probed.filter(b => !b.seen.seen.length && b.seen.travel >= 4 && b.seen.travel < FLOW.RISE_MIN * m.vh))
    r.warnings.push(`flow: rise too small ${b.above.id}→${b.below.id}: the block travels ${b.seen.travel}px beyond the scroll ` +
      `(${Math.round((100 * b.seen.travel) / m.vh)}% of the screen); under ${Math.round(FLOW.RISE_MIN * 100)}% it reads as ordinary scrolling (MOTION.md, Block moves)`);
  const need = Math.min(FLOW.SEEN_MIN, joins.length <= 3 ? 1 : FLOW.SEEN_MIN);
  const seenCount = probed.filter(b => b.seen.seen.length).length;
  if (!quiet && probed.length && probed.length === joins.length && seenCount < need)
    r.warnings.push(`flow: too few seen joins: ${seenCount} of ${joins.length} change something a visitor sees; the rest are only rise, rows, wash, ` +
      `type-scale or drift, which read as ordinary scrolling. Want ${need}+: widen, grow, cover, swap or a ground change (MOTION.md, Block moves)`);
  if (!quiet) for (const b of probed.filter(b => b.seen.edge === false))
    r.warnings.push(`flow: cover with no visible edge ${b.above.id}→${b.below.id}: the two blocks share one ground; give the covering block an edge or an upward shadow (s16)`);
  for (const x of m.stuck ?? [])
    r.warnings.push(`flow: cover never lets go: ${x.id} is still pinned at ${x.y}px, after ${x.next} has passed (wrap the covered block and the block that covers it in their own wrapper, MOTION.md)`);
  if (!quiet && glides.desktop < FLOW.GLIDE_MIN_FRAMES)
    r.warnings.push(`flow: no glide at desktop (one wheel notch settled in ${glides.desktop} frames at 1440x900; want ${FLOW.GLIDE_MIN_FRAMES}+ with smoothed scroll, MOTION.md)`);
  svg(measured, stretches, joins);
  return measurable ? share : null;
}

// holds.json (the plan step writes it from the picked card): { "h1_px": { "1440": 64, "390": 36 }, "signature": "<section id>",
// "moving_share_min": <percent> }. Missing file: nothing. Each hold the page falls under is a `card:` warning.
// share: flowCheck's movingShare, or null; the hold reads its frame share, without the thread.
function cardCheck(site, h1px, sigIn, share, r) {
  const file = join(site, 'holds.json');
  if (!existsSync(file)) return;
  let holds;
  try { holds = JSON.parse(readFileSync(file, 'utf8')); if (!holds || typeof holds !== 'object' || Array.isArray(holds)) throw new Error('not an object'); }
  catch (e) { r.warnings.push(`card: holds.json unreadable (${e.message})`); return; }
  const sizes = holds.h1_px && typeof holds.h1_px === 'object' ? holds.h1_px : {};
  for (const [w, held] of Object.entries(sizes)) {
    if (!(w in h1px)) { r.notes.push(`card: h1_px at ${w} not checked (only ${Object.keys(h1px).join(' and ')} are measured)`); continue; }
    const px = h1px[w];
    if (px === null && typeof held === 'number') r.warnings.push(`card: no h1 at ${w}, the card holds ${held}px`);
    if (px !== null && typeof held === 'number' && px < 0.9 * held) r.warnings.push(`card: h1 ${Math.round(px * 10) / 10}px at ${w}, the card holds ${held}px`);
  }
  if (typeof holds.signature === 'string' && holds.signature && !sigIn.includes(holds.signature))
    r.warnings.push(`card: no [data-signature] inside section ${holds.signature}`);
  if (typeof holds.moving_share_min === 'number') {
    if (share === null) r.notes.push(`card: the moving share was not measured, so the card's ${holds.moving_share_min}% is not compared`);
    else if (share.frame < holds.moving_share_min) r.warnings.push(`card: ${share.frame}% of scroll with added motion${share.threaded ? ' without the thread' : ''}, ` +
      `the card holds ${holds.moving_share_min}%`);
  }
}

// The site's colour strategy when it is a calm one; '' for a bold one and for a design that names none.
function calmStrategy(site) {
  try {
    const s = JSON.parse(readFileSync(join(site, 'design.json'), 'utf8')).colour_strategy;
    return COLOUR_STRATEGIES.includes(s) && !isBold(s) ? s : '';
  } catch { return ''; }
}
function colourCheck(strategy, file, r) {
  const share = colouredShare(decodePng(readFileSync(file)));
  if (share > CALM.share) r.problems.push(`colour: ${share}% of the page sits on coloured grounds; a "${strategy}" page keeps to ${CALM.share}%, about one ` +
    'full section. Quieten the other sections, not the motion (COLOR.md "Calm by default")');
  else r.notes.push(`colour: ${share}% of the page sits on coloured grounds (the limit is ${CALM.share}%)`);
}

// One page's results, kept apart so pages can run at the same time and still land in `r` in a fixed order.
const part = () => ({ problems: [], warnings: [], notes: [], screenshots: [], errors: new Map() });
function applyPart(p, r, errors) {
  for (const k of ['problems', 'warnings', 'notes', 'screenshots']) r[k].push(...p[k]);
  for (const [m, labels] of p.errors) { if (!errors.has(m)) errors.set(m, new Set()); for (const l of labels) errors.get(m).add(l); }
}

// `only` is a Set of check names (null: all of them); each block below runs when its check is in it.
// With `parallel`, the pages that count no frames under load (the 1440 read, the phone sizes, no script) open at
// once; the motion and slow-phone pages, which count frames, run one at a time after them.
async function browserChecks(browser, site, r, holder, url = pathToFileURL(join(site, 'index.html')).href, only = null, section, parallel = true) {
  const out = holder.out;
  const on = name => !only || only.has(name);
  const errors = new Map();
  const open = (opts, into = errors) => openPage(browser, url, { errors: into, ...opts });
  // Screenshots one at a time, each from the front tab: a capture in a background tab, while other tabs are
  // busy, sometimes never answered (Page.captureScreenshot: no answer in 60s).
  const front = frontQueue();
  const shot = (page, ...rest) => front(page, () => shoot(page, ...rest));

  // The independent pages, in today's order. Each writes only to its own part and returns what it measured.
  const tasks = [];
  // 1440: the page read, interface audit, screenshots, focus
  const glides = {};
  const hasDesk = ['script errors', 'horizontal overflow', 'interface audit', 'screenshots', 'focus', 'flow', 'nav', 'colour'].some(on);
  if (hasDesk) tasks.push(async q => {
    const page = await open({ width: DESKTOP[0], height: DESKTOP[1], label: size(DESKTOP) }, q.errors);
    const probe = await page.evaluate(call(pageProbe, false));
    if (on('horizontal overflow')) overflowProblem(probe, size(DESKTOP), q.problems);
    if (on('interface audit')) auditWarnings(probe.audit, q.warnings);
    if (on('screenshots')) {
      await shot(page, 'desktop.png', out, q);
    }
    const colour = on('colour') && calmStrategy(site);
    if (on('screenshots') || colour) await shot(page, 'desktop-full.png', out, q, true);
    if (colour) colourCheck(colour, join(out, 'desktop-full.png'), q);
    if (on('focus')) await focusCheck(page, q);
    if (on('interface audit'))
      for (const { text, count } of repeatedSentences(await page.evaluate(call(visibleSentences))))
        q.warnings.push(`copy: repeated sentence (${count}×): "${text.slice(0, 80)}"`);
    // after the readings above, so its scrolling can't change them; it ends at the top
    const nav = on('nav') ? await page.evaluate(call(navProbe, true, false)) : null;
    let still;
    if (on('flow')) still = await glide(page);     // reduced motion: smoothed scroll must be off
    await page.close();
    return { desk: probe, still, nav };
  });

  // phone sizes: overflow, tap targets, screenshots, first screen, nav
  // The phone sizes all run for overflow, tap targets, screenshots and first screen (which reads 390 and 360 only);
  // nav alone reads 390 and 360; for the others only 390, to know it is laid out as a phone.
  const allPhones = ['horizontal overflow', 'tap targets', 'screenshots', 'first screen'].some(on);
  const isFirst = ph => FIRST_SCREEN.some(([w, h]) => w === ph[0] && h === ph[1]);
  const phones = allPhones ? PHONES : on('nav') ? PHONES.filter(isFirst)
    : ['contrast over imagery', 'slow phone', 'flow'].some(on) ? PHONES.filter(x => x[0] === 390) : [];
  for (const ph of phones) tasks.push(async q => {
    const page = await open({ width: ph[0], height: ph[1], mobile: true, label: size(ph) }, q.errors);
    const p = await page.evaluate(call(pageProbe, true));
    if (p.vw !== ph[0] && allPhones) q.problems.push(`phone layout (${size(ph)}): laid out ${p.vw}px wide, not ${ph[0]}px; the phone checks at this size measured a desktop layout (check the viewport meta)`);
    if (on('horizontal overflow')) overflowProblem(p, size(ph), q.problems);
    if (on('screenshots')) {
      await shot(page, `phone-${size(ph)}.png`, out, q);
      if (ph[0] === 390) await shot(page, 'phone-390-full.png', out, q, true);
    }
    const nav = on('nav') && isFirst(ph) ? await page.evaluate(call(navProbe, ph[0] === 390, true)) : null;
    await page.close();
    return { ph, p, nav };
  });

  // no script: every section shows text (applied last, where it ran before)
  let noScript = null;
  if (on('no script')) tasks.push(noScript = async q => {
    const page = await open({ width: DESKTOP[0], height: DESKTOP[1], script: false, label: 'no script' }, q.errors);
    for (const s of await page.evaluate(call(sectionsText))) {
      if (!s.all) q.problems.push(`no script: ${s.id} has no text with script off (content belongs in the HTML, LESSONS.md #13)`);
      else if (!s.seen) q.problems.push(`no script: ${s.id} has text, but none of it is visible with script off (LESSONS.md #13)`);
    }
    await page.close();
  });

  const parts = tasks.map(part);
  const settled = [];
  if (parallel) settled.push(...await Promise.allSettled(tasks.map((t, i) => t(parts[i]))));
  else for (const [i, t] of tasks.entries()) {
    try { settled.push({ status: 'fulfilled', value: await t(parts[i]) }); }
    catch (reason) { settled.push({ status: 'rejected', reason }); break; }
  }
  // Apply in order; the first page that failed stops the checks there, as a run one page at a time would.
  const take = i => {
    const s = settled[i];
    if (s.status === 'rejected') throw s.reason;
    applyPart(parts[i], r, errors);
    return s.value;
  };

  let i = 0, desk = null;
  const navScrolled = [], navMenus = [];
  if (hasDesk) {
    const v = take(i++);
    desk = v.desk;
    holder.page = desk;
    if (v.still !== undefined) glides.still = v.still;
    if (v.nav) navScrolled.push([size(DESKTOP), v.nav]);
  }

  const small = new Map(), offFirst = [];
  let unmarked = false;
  const h1px = { 1440: desk?.h1px };
  let phoneOk = true;     // false when 390 lays out like a desktop: the 390 measurements below would be of that layout
  for (; i < tasks.length && tasks[i] !== noScript; i++) {
    const { ph, p, nav } = take(i);
    if (nav && p.vw === ph[0]) {
      if (nav.scrolled !== undefined) navScrolled.push([size(ph), nav]);
      navMenus.push([size(ph), nav]);
    }
    if (ph[0] === 390 && p.vw !== ph[0]) phoneOk = false;
    if (ph[0] === 390 && p.vw === ph[0]) h1px[390] = p.h1px;
    if (on('tap targets')) for (const t of p.smallTargets) { if (!small.has(t)) small.set(t, []); small.get(t).push(size(ph)); }
    if (on('first screen') && FIRST_SCREEN.some(([w, h]) => w === ph[0] && h === ph[1])) {
      if (!p.firstScreen.marked) unmarked = true;
      else if (!p.firstScreen.seen) offFirst.push(size(ph));
    }
  }
  if (unmarked) r.warnings.push('first screen: no element marked data-action="primary"');
  for (const at of offFirst) r.warnings.push(`first screen: the main action is not on the first screen at ${at}`);
  if (on('nav')) r.warnings.push(...navWarnings(navScrolled, navMenus.sort((a, b) => parseInt(b[0]) - parseInt(a[0]))));
  if (small.size) r.warnings.push('touch: targets under 44px at phone sizes (TOUCH.md): ' +
    [...small].map(([t, at]) => `${t} (${at.length === PHONES.length ? 'all' : at.join(', ')})`).join(', '));
  let page;

  // contrast over imagery, with motion on, at 1440 and 390; flow and glide on the same pages; the drawn object
  // first, on the 1440 one (alone it opens only that one). It applies only when the source has a <canvas> and a
  // data-signature, so a page without one opens nothing for it.
  const measured = [];
  let flow = null, drawnRead = null;
  const drawnOn = on('drawn object') && /<canvas\b/i.test(holder.src ?? '') && /\bdata-signature\b/.test(holder.src ?? '');
  const motionPages = on('contrast over imagery') || on('flow') ? [[...DESKTOP, false], [390, 844, true]] : drawnOn ? [[...DESKTOP, false]] : [];
  for (const [w, h, mobile] of motionPages) {
    if (mobile && !phoneOk) { if (on('contrast over imagery')) r.notes.push('contrast over imagery (390x844): not measured, the page is not laid out as a phone'); continue; }
    page = await open({ width: w, height: h, mobile, reduced: false, label: `${w}x${h}, motion` });
    if (!mobile && drawnOn) {     // a probe that fails is one warning, never the end of the browser checks
      try { drawnRead = await page.evaluate(call(drawnProbe, DRAWN_IDLE_MS, DRAWN_GAP_MS)); }
      catch (e) { drawnRead = { applies: true, failed: true, error: e.message.replace(/^evaluate: /, '').split('\n')[0].slice(0, 160) }; }
    }
    if (on('contrast over imagery')) measured.push(...await imageryCheck(page, `${w}x${h}`, r));
    if (on('flow')) {
      if (mobile) glides.touch = await glide(page);
      else { flow = await flowMeasure(page); glides.desktop = await glide(page); }
    }
    await page.close();
  }
  if (on('contrast over imagery')) {
    const worst = measured.length ? Math.min(...measured.map(t => t.worst)).toFixed(2) : '';
    r.notes.push(`contrast over imagery: ${measured.length} text element${measured.length === 1 ? '' : 's'} measured at 1440x900 and 390x844, ` +
      `${FRAMES} frames each` + (measured.length ? `; worst ${worst}` : ' (no text over imagery)'));
  }
  if (drawnRead?.failed) r.warnings.push(`drawn object: the drawing threw (${drawnRead.error}): fix the scene's draw`);
  else if (drawnRead?.applies) {
    const pageDir = dirname(holder.htmlPath);
    r.warnings.push(...drawnObjectWarnings({ ...drawnRead, marker: !!drawnRead.kit || kitMarker(holder.src, pageDir, site) }, { pageDir, siteDir: site, webgl: usesWebgl(holder.src, x => localFile(x, pageDir, site)) }));
  }

  // slow phone: 390 with 4x CPU throttle, with motion and with reduced motion
  const fps = {};
  if (on('slow phone')) {
    for (const reduced of phoneOk ? [false, true] : []) {
      page = await open({ width: 390, height: 844, mobile: true, reduced, label: `390x844, slow phone${reduced ? ', reduced motion' : ''}` });
      fps[reduced ? 'still' : 'motion'] = await scrollFps(page, section);
      await page.close();
    }
  }
  if (!on('slow phone')) fps.skipped = true;     // not asked for: no note
  else if (!phoneOk) r.notes.push('slow phone: not measured, the page is not laid out as a phone');
  else if (fps.motion.missing) r.problems.push(`section: no [data-section="${section}"] on the page`);
  else {
    const { motion, still } = fps;
    const line = `${motion.fps} fps with motion, ${still.fps} fps with reduced motion`;
    if (holder.webgl) r.notes.push('slow phone: this page uses WebGL, which is off here: the frame rates below are the fallback\'s, not the 3D scene\'s; time the scene on a real phone');
    r.notes.push(`slow phone (390x844, 4x CPU throttle, wheel through ${motion.id}, ${motion.scrolled}px scrolled): ${line}; ` +
      'headless rendering is software-only and pessimistic: confirm on a real phone (LESSONS.md #15)');
    if (motion.fps < SLOW_PHONE_MIN_FPS) r.warnings.push(`slow phone: ${motion.id} ran at ${line} (390x844, 4x CPU throttle; ` +
      `want ${SLOW_PHONE_MIN_FPS}+); find where frame time goes (LESSONS.md #15)`);
  }

  if (on('flow')) {
    const share = flowCheck(flow, glides, quietReason(site), r, out);
    cardCheck(site, h1px, desk.sigIn, share, r);
  }

  if (noScript) take(tasks.length - 1);

  if (on('script errors')) for (const [msg, labels] of errors) r.problems.unshift(`script error (${[...labels].join('; ')}): ${msg}`);
  if (errors.size && on('script errors')) r.notes.unshift("measurements from this run don't count: script errors (LESSONS.md #16)");
}

// The warning for a 3D scene that takes long to appear, or null. Drawn in software it is always slow, so it says nothing.
export const slowToDraw = (ms, software) => software !== false || ms <= WEBGL_SLOW ? null
  : `the 3D took ${(ms / 1000).toFixed(1)}s to appear on this computer's graphics chip: open the page in a normal browser window to see if visitors wait as long, and keep a still in its place until it is ready (motion/modelled-object.md, technique 9)`;

// The WebGL pass (header, "WebGL"): one size at a time, since 3D drawn in software fills every core.
async function webglCheck(browser, url, out, r, limit = WEBGL_LIMIT) {
  const errors = new Map(), done = [];
  let software = null;
  for (const [name, [width, height], mobile] of [['webgl-desktop.png', DESKTOP, false], ['webgl-phone.png', FIRST_SCREEN[0], true]]) {
    const at = size([width, height]), until = Date.now() + limit, rest = Math.min(WEBGL_REST, limit / 3), left = () => Math.max(1000, until - Date.now());
    let page, state = null;
    const began = Date.now();
    try {
      page = await openPage(browser, url, { width, height, mobile, reduced: false, label: `WebGL on, ${at}`, errors, before: webglSpy, loadMs: limit });
      await page.send('Page.bringToFront');
      const read = async () => { state = await page.evaluate(call(webglState), left()); software ??= state.software; return state.drew; };
      // A scene lower on the page may wait until it is near: scroll to it once if nothing has asked yet.
      if (!(await read()) && !state.asked) {
        await page.evaluate(`(document.querySelector('[data-signature]') ?? document.querySelector('canvas'))?.scrollIntoView({ block: 'start', behavior: 'instant' })`, left());
      }
      while (!state.drew && Date.now() < until - rest) { await sleep(500); await read(); if (state.asked && !state.given) break; }
      const took = Date.now() - began;
      if (state.drew) await sleep(Math.min(rest, left()));
      const { data } = await page.send('Page.captureScreenshot', { format: 'png' }, Math.max(15000, left()));
      writeFileSync(join(out, name), Buffer.from(data, 'base64'));
      done.push(name);
      if (!state.asked) r.notes.push(`webgl (${at}): nothing on the page asked for WebGL, so there was no 3D to check`);
      else if (!state.given) r.warnings.push(`webgl (${at}): the page asked for WebGL and did not get it, so it is still unchecked with 3D on (${name})`);
      else if (!state.drew) r.warnings.push(`webgl (${at}): WebGL started but its canvas stayed blank for ${Math.round((limit - rest) / 1000)}s: look at ${name}, and at the page in a normal browser`);
      else {
        r.notes.push(`webgl (${at}): WebGL started and its canvas drew (${name}), ${(took / 1000).toFixed(1)}s after the page was opened`);
        const slow = slowToDraw(took, state.software);
        if (slow) r.warnings.push(`webgl (${at}): ${slow}`);
      }
    } catch (e) {
      r.notes.push(`webgl (${at}): not finished with WebGL on (${e.message}), so the 3D is unchecked at this size: open the page in a normal browser`);
    } finally { await page?.close(); }
  }
  for (const [msg, labels] of errors) r.problems.push(`script error (${[...labels].join('; ')}): ${msg}`);
  r.webgl = { screenshots: done, software };
  r.notes.push(software === false ? 'webgl: drawn by this computer\'s graphics chip: no frame rate is given, since a phone is far slower; time the scene on a real phone'
    : 'webgl: drawn in software, far slower than a graphics chip: no frame rate is given, and a scene that lowers its own quality when slow looks plainer here than on a real device');
}

// ---------- the check ----------

// The site's format from state.json: single when there is no state, or no format in it.
function siteFormat(site) {
  try { return JSON.parse(readFileSync(join(site, 'state.json'), 'utf8')).format ?? 'single'; }
  catch { return 'single'; }
}

export async function check(siteDir, { outDir, chrome, copy = false, serve = false, only, section, file, parallel = true, webglLimit } = {}) {
  const started = Date.now();
  const names = only ? normalizeOnly(only) : null, onlySet = names && new Set(names);
  const site = resolve(siteDir), out = resolve(outDir ?? join(site, 'check', names ? 'only' : ''));
  mkdirSync(out, { recursive: true });
  const r = { pass: false, problems: [], warnings: [], notes: [], skipped: [], screenshots: [] };
  if (names) r.only = names;
  const htmlPath = file ? resolve(file) : join(site, 'index.html');
  const bytes = readFileSync(htmlPath), src = bytes.toString('utf8');
  r.html_sha256 = sha256(bytes);
  let loaded = { mode: 'real', facts: [], gaps: [], samples: [], guessed: [], problems: [], warnings: [], raw: {} };
  try { loaded = loadFacts(site); }
  catch (e) { r.problems.push(`facts: could not read facts.json (${e.code || e.message})`); }
  const facts = loaded.raw;
  const linked = linkedCss(src, site), css = sourceCss(src, linked), all = linked ? src + '\n' + linked : src;

  // source-level checks (the CSS as written, before the browser rewrites it; linked stylesheets included)
  if (/transition(?:-property)?\s*:\s*all\b/.test(all)) r.warnings.push('motion: `transition: all`; list the properties (MOTION.md, interaction layer)');
  if (/outline\s*:\s*(?:none|0)\b/.test(all) && !all.includes(':focus-visible')) r.warnings.push('a11y: outline removed with no :focus-visible replacement');
  r.warnings.push(...visualTells(src, css));
  if (copy || names?.includes('copy') || siteFormat(site) !== 'single') r.problems.push(...copyProblems(src));
  if (!names || names.includes('favicon')) r.warnings.push(...faviconWarnings(src, htmlPath, site));
  if (!names || names.includes('links')) r.warnings.push(...linkWarnings(src, loaded.raw));
  if (!names || names.includes('contact form')) r.warnings.push(...contactFormWarnings(src));
  if (!hasViewport(src)) r.problems.push('a11y: no viewport meta with width=device-width (a phone lays the page out 980px wide)');

  const holder = { out, page: null, src, htmlPath };
  const gl = usesWebgl(src, x => localFile(x, dirname(htmlPath), site));
  if (names?.includes('webgl') && !gl) r.notes.push('webgl: the page does not use WebGL');
  const wanted = (names ? names.filter(n => !STATIC_NAMES.includes(n)) : BROWSER_CHECKS).filter(n => n !== 'webgl' || gl);     // the browser checks to run
  const plain = wanted.filter(n => n !== 'webgl');     // the ones that run with the GPU off
  holder.webgl = gl;
  const bin = wanted.length ? findChrome(chrome ?? process.env.CHROME_PATH) : null;
  let browser = null;
  if (!wanted.length) { /* only static checks: no Chrome */ }
  else if (!bin) r.notes.push(`${NO_BROWSER}: browser checks skipped`);
  else {
    try { browser = await launch(bin, { webgl: !plain.length }); }
    catch (e) { r.notes.push(`Chrome did not start (${e.message}): browser checks skipped`); }
  }
  if (browser) {
    r.browser = browser.version;
    let server = null;
    try {
      if (serve) server = await serveDir(site);
      const url = server ? server.url + (file ? relative(site, htmlPath).split(sep).join('/') : 'index.html')
        : file ? pathToFileURL(htmlPath).href : undefined;
      if (plain.length) await browserChecks(browser, site, r, holder, url, onlySet, section, parallel);
      if (wanted.includes('webgl')) {
        if (plain.length) { await browser.close(); browser = await launch(bin, { webgl: true }); }
        await webglCheck(browser, url ?? pathToFileURL(htmlPath).href, out, r, webglLimit);
        const rest = BROWSER_CHECKS.filter(n => !['webgl', 'script errors', 'screenshots'].includes(n));
        r.skipped.push(`with WebGL on: ${rest.join(', ')}` + (plain.length ? ' (they ran on the fallback)' : ''));
      }
    }
    catch (e) { r.problems.push(`browser checks stopped: ${e.message}`); }
    finally { await browser.close(); await server?.close(); }
  } else r.skipped.push(...wanted);

  const page = holder.page ?? staticPage(src, css);
  basics(page, r.problems);
  r.warnings.push(...copyTells(page.text));
  r.problems.push(...loaded.problems);
  r.warnings.push(...loaded.warnings);
  r.problems.push(...factCoverage(page.text, numbersAllowed(loaded)));
  tokenContrast(src, linked, facts, r);
  for (const f of loaded.guessed) r.notes.push(`guessed fact (check by hand): ${f.id}: ${f.text}`);
  r.gaps = loaded.gaps;
  r.samples = loaded.samples;
  if (browser && plain.length) r.notes.push('screenshots use prefers-reduced-motion: they show the parked state of motion scenes');

  r.pass = !r.problems.length;
  r.timing = { parallel, ms: Date.now() - started };
  writeFileSync(join(out, 'result.json'), JSON.stringify(r, null, 2) + '\n');
  return r;
}

async function cli(args) {
  const o = args.indexOf('--out'), outDir = o >= 0 ? args.splice(o, 2)[1] : undefined;
  const flag = name => { const i = args.indexOf(name); if (i >= 0) args.splice(i, 1); return i >= 0; };
  const copy = flag('--copy'), serve = flag('--serve');
  let missing = false;     // a flag at the end with no value: never a silent full run
  const value = name => { const i = args.indexOf(name); if (i >= 0 && i === args.length - 1) missing = true; return i >= 0 ? args.splice(i, 2)[1] : undefined; };
  const onlyArg = value('--only'), section = value('--section'), file = value('--file');
  const [site] = args;
  if (!site || missing) { console.error('usage: node engine/tools/check.mjs sites/<slug> [--out <folder>] [--copy] [--serve] [--only a,b] [--section <id>] [--file <html>]'); process.exit(2); }
  let only;
  if (onlyArg !== undefined) {
    try { only = normalizeOnly(onlyArg.split(',').map(x => x.trim()).filter(Boolean)); }
    catch (e) { console.error(e.message); process.exit(2); }
    if (!only.length) { console.error(`--only needs names; known: ${ONLY_NAMES.join(', ')}`); process.exit(2); }
  }
  const r = await check(site, { outDir, copy, serve, only, section, file });
  console.log(r.pass ? 'PASS' : 'FAIL');
  for (const p of r.problems) console.log(`  x ${p}`);
  for (const w of r.warnings) console.log(`  ! warn: ${w}`);
  for (const n of r.notes) console.log(`  note: ${n}`);
  for (const s of r.skipped) console.log(`  skipped: ${s}`);
  console.log(`  results: ${outDir ? resolve(outDir) : join(resolve(site), 'check', only ? 'only' : '')}`);
  process.exit(r.pass ? 0 : 1);
}

if (isMain(import.meta.url, process.argv[1])) {
  cli(process.argv.slice(2)).catch(e => { console.error(e.message); process.exit(1); });
}
