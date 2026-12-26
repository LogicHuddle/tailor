import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { serve } from '../tools/lib/serve.mjs';

const get = (base, path) => new Promise((resolve, reject) => {
  const u = new URL(base);
  http.request({ host: u.hostname, port: u.port, path, method: 'GET' }, res => {
    const chunks = [];
    res.on('data', c => chunks.push(c));
    res.on('end', () => resolve({ status: res.statusCode, type: res.headers['content-type'], body: Buffer.concat(chunks).toString() }));
  }).on('error', reject).end();
});

function site() {
  const root = mkdtempSync(join(tmpdir(), 'tailor-serve-'));
  const dir = join(root, 'site');
  mkdirSync(join(dir, 'styles'), { recursive: true });
  writeFileSync(join(dir, 'index.html'), '<h1>Hi</h1>');
  writeFileSync(join(dir, 'styles', 'a.css'), 'a{}');
  writeFileSync(join(dir, 'm.mjs'), 'export {}');
  writeFileSync(join(dir, 'x.unknown'), 'x');
  writeFileSync(join(root, 'package.json'), '{"secret":1}');
  return { root, dir };
}

test('serves index at / and files with their types', async t => {
  const { root, dir } = site();
  const s = await serve(dir);
  t.after(async () => { await s.close(); rmSync(root, { recursive: true, force: true }); });
  assert.match(s.url, /^http:\/\/127\.0\.0\.1:\d+\/$/);
  const a = await get(s.url, '/');
  assert.equal(a.status, 200);
  assert.match(a.type, /^text\/html/);
  assert.equal(a.body, '<h1>Hi</h1>');
  const b = await get(s.url, '/styles/a.css');
  assert.equal(b.status, 200);
  assert.match(b.type, /^text\/css/);
  assert.match((await get(s.url, '/m.mjs')).type, /^text\/javascript/);
  assert.equal((await get(s.url, '/x.unknown')).status, 404);
  assert.equal((await get(s.url, '/nope.css')).status, 404);
});

test('404 outside the folder', async t => {
  const { root, dir } = site();
  const s = await serve(dir);
  t.after(async () => { await s.close(); rmSync(root, { recursive: true, force: true }); });
  for (const path of ['/../package.json', '/%2e%2e/package.json', '/styles/../../package.json', '/%2e%2e%2fpackage.json']) {
    const r = await get(s.url, path);
    assert.equal(r.status, 404, path);
    assert.doesNotMatch(r.body, /secret/);
  }
});

test('close stops it', async t => {
  const { root, dir } = site();
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const s = await serve(dir);
  assert.equal((await get(s.url, '/')).status, 200);
  await s.close();
  await assert.rejects(get(s.url, '/'));
});
