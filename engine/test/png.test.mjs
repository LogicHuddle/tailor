import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateSync } from 'node:zlib';
import { decodePng, encodePng } from '../tools/lib/png.mjs';

// A PNG built by hand: one row per filter type, so every filter is decoded.
function crc32(buf) {
  let c, crc = 0xffffffff;
  for (const b of buf) { c = (crc ^ b) & 0xff; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function encode(width, rows, channels) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(rows.length, 4);
  ihdr[8] = 8; ihdr[9] = channels === 4 ? 6 : 2;
  const bpp = channels, stride = width * channels, raw = [];
  let prev = Buffer.alloc(stride);
  rows.forEach((row, y) => {
    const f = y % 5, cur = Buffer.from(row), out = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const pred = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f];
      out[i] = (cur[i] - pred) & 0xff;
    }
    raw.push(Buffer.from([f]), out); prev = cur;
  });
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(Buffer.concat(raw))), chunk('IEND', Buffer.alloc(0))]);
}
const rows = (w, h, ch) => Array.from({ length: h }, (_, y) =>
  Array.from({ length: w * ch }, (_, i) => (y * 37 + i * 11 + (i % ch) * 50) & 0xff));

test('decodes 8-bit RGBA through all five filters', () => {
  const r = rows(6, 10, 4);
  const img = decodePng(encode(6, r, 4));
  assert.equal(img.width, 6); assert.equal(img.height, 10); assert.equal(img.channels, 4);
  assert.deepEqual([...img.data], r.flat());
});

test('decodes 8-bit RGB', () => {
  const r = rows(5, 5, 3);
  const img = decodePng(encode(5, r, 3));
  assert.equal(img.channels, 3);
  assert.deepEqual([...img.data], r.flat());
});

test('refuses what it cannot read', () => {
  assert.throws(() => decodePng(Buffer.from('not a png')), /not a PNG/);
});

test('encodePng round-trips RGBA and RGB, and gives the same bytes every time', () => {
  for (const ch of [4, 3]) {
    const img = { width: 7, height: 4, channels: ch, data: Buffer.from(rows(7, 4, ch).flat()) };
    const png = encodePng(img);
    assert.deepEqual(decodePng(png), img);
    assert.ok(png.equals(encodePng(img)));
  }
  assert.throws(() => encodePng({ width: 2, height: 2, channels: 4, data: Buffer.alloc(3) }), /size/);
});
