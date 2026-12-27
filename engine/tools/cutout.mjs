#!/usr/bin/env node
// Cut a product photo shot on white out to a PNG with real transparency, in headless Chrome (no image packages).
//
//   node engine/tools/cutout.mjs <photo.jpg|png> <out.png> [--fade-bottom 0..1] [--fade-right 0..1] [--clear 251] [--solid 213]
//
// Alpha comes from the brightest channel: at or above --clear the pixel is clear, at or below --solid it is
// solid, a linear ramp between. Each partly clear pixel has the white taken back out of its colour, so edges
// carry no white rim and the photo's own soft shadow comes along as translucent dark.
// --fade-bottom / --fade-right fade the last share of the height / width to clear (a smooth step), for a photo
// whose subject runs off that edge. The original is never overwritten: <out.png> must be a different file.
// Check the edge at 200% on a dark and a light ground before using it (playbook/sections/09, "When there are
// no cut-outs"). Prints the size and the share of clear pixels.
import { writeFileSync, existsSync } from 'node:fs';
import { resolve, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, findChrome, NO_BROWSER } from './lib/chrome.mjs';
import { isMain } from './lib/cli.mjs';

export const DEFAULTS = { clear: 251, solid: 213, fadeBottom: 0, fadeRight: 0 };

// Key white to alpha in place on RGBA pixels (a canvas ImageData's data). Self-contained: it is also sent
// into the browser as source, so it must not use anything from outside its own body.
export function keyWhite(px, width, height, opts = {}) {
  const { clear = 251, solid = 213, fadeBottom = 0, fadeRight = 0 } = opts;
  const span = clear - solid;
  const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let k = 0; k < px.length; k += 4) {
    const m = Math.max(px[k], px[k + 1], px[k + 2]);
    let a = Math.min(1, Math.max(0, (clear - m) / span));
    if (a > 0 && a < 1)
      for (let j = 0; j < 3; j++) px[k + j] = Math.round(Math.max(0, Math.min(255, (px[k + j] - 255 * (1 - a)) / a)));
    const n = k / 4, y = Math.floor(n / width), x = n % width;
    if (fadeBottom) a *= 1 - smooth(height * (1 - fadeBottom), height, y);
    if (fadeRight) a *= 1 - smooth(width * (1 - fadeRight), width, x);
    px[k + 3] = Math.round(a * 255);
  }
  return px;
}

export function checkOptions(o) {
  const errs = [];
  for (const k of ['clear', 'solid']) if (!Number.isFinite(o[k]) || o[k] < 0 || o[k] > 255) errs.push(`--${k} must be 0..255`);
  if (!errs.length && o.solid >= o.clear) errs.push('--solid must be below --clear');
  for (const [k, f] of [['fadeBottom', '--fade-bottom'], ['fadeRight', '--fade-right']])
    if (!Number.isFinite(o[k]) || o[k] < 0 || o[k] > 1) errs.push(`${f} must be 0..1`);
  return errs;
}

// Key one image file and write a PNG. Resolves to {width, height, clearShare}.
export async function cutout(input, output, opts = {}, chrome = findChrome()) {
  const o = { ...DEFAULTS, ...opts };
  const errs = checkOptions(o);
  if (errs.length) throw new Error(errs.join('; '));
  if (!existsSync(input)) throw new Error(`no such file: ${input}`);
  if (resolve(input) === resolve(output)) throw new Error('the output must be a new file: never overwrite the original photo');
  if (extname(output).toLowerCase() !== '.png') throw new Error('the output must be a .png (JPEG has no transparency)');
  if (!chrome) throw new Error(NO_BROWSER);
  const browser = await launch(chrome);
  try {
    const page = await browser.newPage();
    // The image is opened as the page itself, so the canvas it is drawn on is same-origin and readable.
    const url = pathToFileURL(resolve(input)).href;
    await page.send('Page.enable');
    const loaded = page.once('Page.loadEventFired', 60000);
    await page.send('Page.navigate', { url });
    await loaded;
    const r = await page.evaluate(`new Promise((ok, no) => { const i = new Image();
      i.onerror = () => no(new Error('the browser could not decode the image'));
      i.onload = () => {
        const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight;
        const x = c.getContext('2d'); x.drawImage(i, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height);
        (${keyWhite.toString()})(d.data, c.width, c.height, ${JSON.stringify(o)});
        let clear = 0; for (let k = 3; k < d.data.length; k += 4) if (d.data[k] === 0) clear++;
        x.putImageData(d, 0, 0);
        ok({ png: c.toDataURL('image/png'), width: c.width, height: c.height, clearShare: clear / (c.width * c.height) });
      };
      i.src = ${JSON.stringify(url)}; })`, 120000);
    writeFileSync(output, Buffer.from(r.png.split(',')[1], 'base64'));
    return { width: r.width, height: r.height, clearShare: r.clearShare };
  } finally {
    await browser.close();
  }
}

const FLAGS = { '--fade-bottom': 'fadeBottom', '--fade-right': 'fadeRight', '--clear': 'clear', '--solid': 'solid' };

export function parseArgs(argv) {
  const files = [], opts = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a in FLAGS) {
      if (i + 1 >= argv.length) throw new Error(`${a} needs a value`);
      opts[FLAGS[a]] = Number(argv[++i]);
    } else if (a.startsWith('--')) throw new Error(`unknown flag: ${a}`);
    else files.push(a);
  }
  if (files.length !== 2) throw new Error('usage: cutout.mjs <photo> <out.png> [--fade-bottom 0..1] [--fade-right 0..1] [--clear 251] [--solid 213]');
  const errs = checkOptions({ ...DEFAULTS, ...opts });
  if (errs.length) throw new Error(errs.join('; '));
  return { input: files[0], output: files[1], opts };
}

if (isMain(import.meta.url, process.argv[1])) {
  let args;
  try { args = parseArgs(process.argv.slice(2)); }
  catch (e) { console.error(e.message); process.exit(2); }
  try {
    const r = await cutout(args.input, args.output, args.opts);
    console.log(`wrote ${args.output} (${r.width}x${r.height}, ${Math.round(r.clearShare * 100)}% clear). Check the edge at 200% on a dark and a light ground.`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
