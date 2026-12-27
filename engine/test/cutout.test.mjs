import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { deflateSync, crc32 } from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { keyWhite, checkOptions, parseArgs, cutout, DEFAULTS } from '../tools/cutout.mjs';
import { decodePng } from '../tools/lib/png.mjs';
import { findChrome } from '../tools/lib/chrome.mjs';

const CLI = join(dirname(fileURLToPath(import.meta.url)), '../tools/cutout.mjs');
const px = (...rgba) => new Uint8ClampedArray(rgba);

test('white goes clear, dark stays solid, colour and alpha unchanged there', () => {
  const p = keyWhite(px(255, 255, 255, 255, 252, 251, 253, 255, 20, 30, 40, 255, 213, 100, 50, 255), 4, 1);
  assert.equal(p[3], 0);                       // pure white
  assert.equal(p[7], 0);                       // at or above "clear" (brightest channel 253)
  assert.deepEqual([...p.slice(8, 12)], [20, 30, 40, 255]);
  assert.deepEqual([...p.slice(12, 16)], [213, 100, 50, 255]); // brightest channel exactly "solid"
});

test('an edge pixel gets partial alpha and the white is taken out of its colour', () => {
  // A black object at half coverage over white reads (128,128,128): brightest 128 is solid by default,
  // so use a ramp wide enough to make it partial and check the un-mixing: 50% black over white -> black.
  const p = keyWhite(px(128, 128, 128, 255), 1, 1, { clear: 255, solid: 1 });
  const a = p[3] / 255;
  assert.ok(a > 0.4 && a < 0.6, `alpha ${a}`);
  assert.ok(p[0] < 10 && p[1] < 10 && p[2] < 10, `colour ${[...p.slice(0, 3)]} should be near black, no white rim`);
  // Composited back over white it is the original grey again.
  const back = p[0] * a + 255 * (1 - a);
  assert.ok(Math.abs(back - 128) <= 2, `back over white ${back}`);
});

test('the ramp between solid and clear is linear in the brightest channel', () => {
  const { clear, solid } = DEFAULTS;
  const mid = Math.round((clear + solid) / 2);
  const p = keyWhite(px(mid, 0, 0, 255), 1, 1);
  assert.ok(Math.abs(p[3] - 128) <= 4, `alpha ${p[3]}`);
});

test('fade-bottom clears the bottom rows and leaves the top; fade-right the right columns', () => {
  const W = 4, H = 10, dark = () => new Uint8ClampedArray(W * H * 4).map((_, i) => (i % 4 === 3 ? 255 : 0));
  const b = keyWhite(dark(), W, H, { fadeBottom: 0.5 });
  const alphaAt = (p, x, y) => p[(y * W + x) * 4 + 3];
  assert.equal(alphaAt(b, 0, 0), 255);
  assert.equal(alphaAt(b, 0, 4), 255);
  assert.ok(alphaAt(b, 0, 7) < 255 && alphaAt(b, 0, 7) > 0);
  assert.ok(alphaAt(b, 0, 9) < alphaAt(b, 0, 7));
  const r = keyWhite(dark(), W, H, { fadeRight: 0.5 });
  assert.equal(alphaAt(r, 0, 5), 255);
  assert.ok(alphaAt(r, 3, 5) < alphaAt(r, 2, 5));
});

test('options are checked', () => {
  assert.deepEqual(checkOptions(DEFAULTS), []);
  assert.match(checkOptions({ ...DEFAULTS, solid: 251 }).join(), /below --clear/);
  assert.match(checkOptions({ ...DEFAULTS, clear: 300 }).join(), /--clear must be 0..255/);
  assert.match(checkOptions({ ...DEFAULTS, fadeBottom: 2 }).join(), /--fade-bottom must be 0..1/);
  assert.match(checkOptions({ ...DEFAULTS, fadeRight: NaN }).join(), /--fade-right/);
});

test('arguments: two files and known flags only', () => {
  assert.deepEqual(parseArgs(['a.jpg', 'b.png', '--fade-bottom', '0.2']), { input: 'a.jpg', output: 'b.png', opts: { fadeBottom: 0.2 } });
  assert.throws(() => parseArgs(['a.jpg']), /usage/);
  assert.throws(() => parseArgs(['a.jpg', 'b.png', '--fade']), /unknown flag/);
  assert.throws(() => parseArgs(['a.jpg', 'b.png', '--clear']), /needs a value/);
  assert.throws(() => parseArgs(['a.jpg', 'b.png', '--clear', 'abc']), /--clear must be 0..255/);
});

test('the CLI refuses bad arguments with exit 2', () => {
  const r = spawnSync(process.execPath, [CLI, 'only-one.jpg'], { encoding: 'utf8' });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /usage/);
});

test('the CLI exits 2 for a bad flag value and 1 for a missing photo', () => {
  const bad = spawnSync(process.execPath, [CLI, 'a.jpg', 'b.png', '--solid', '260'], { encoding: 'utf8' });
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /--solid must be 0..255/);
  const d = mkdtempSync(join(tmpdir(), 'cutout-'));
  const missing = spawnSync(process.execPath, [CLI, join(d, 'missing.jpg'), join(d, 'out.png')], { encoding: 'utf8' });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /no such file/);
  rmSync(d, { recursive: true });
});

test('never overwrites the original, and writes PNG only', async () => {
  const d = mkdtempSync(join(tmpdir(), 'cutout-'));
  const f = join(d, 'a.png');
  writeFileSync(f, png(2, 2, () => [255, 255, 255]));
  await assert.rejects(cutout(f, f), /never overwrite/);
  await assert.rejects(cutout(f, join(d, 'b.jpg')), /\.png/);
  await assert.rejects(cutout(join(d, 'missing.png'), join(d, 'b.png')), /no such file/);
  rmSync(d, { recursive: true });
});

// A tiny RGB PNG encoder for test input (filter 0 on every row).
function png(w, h, colourAt) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) raw.set(colourAt(x, y), y * (w * 3 + 1) + 1 + x * 3);
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type, 'latin1'), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
    return Buffer.concat([len, td, crc]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

test('keys a white-ground photo in Chrome to a PNG with alpha', { skip: !findChrome() && 'Chrome not installed', timeout: 120000 }, async () => {
  const d = mkdtempSync(join(tmpdir(), 'cutout-'));
  const input = join(d, 'photo.png'), output = join(d, 'photo-cut.png');
  // 40x40 white with a dark 20x20 square in the middle.
  writeFileSync(input, png(40, 40, (x, y) => (x >= 10 && x < 30 && y >= 10 && y < 30 ? [30, 40, 50] : [255, 255, 255])));
  const r = await cutout(input, output);
  assert.equal(r.width, 40);
  assert.equal(r.height, 40);
  assert.ok(Math.abs(r.clearShare - 0.75) < 0.01, `clear share ${r.clearShare}`);
  assert.ok(existsSync(input), 'the original is kept');
  const img = decodePng(readFileSync(output));
  assert.equal(img.channels, 4);
  const at = (x, y) => [...img.data.subarray((y * img.width + x) * 4, (y * img.width + x) * 4 + 4)];
  assert.equal(at(0, 0)[3], 0);
  assert.deepEqual(at(20, 20), [30, 40, 50, 255]);
  rmSync(d, { recursive: true });
});
