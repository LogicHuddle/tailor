import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { chromeCommand, findBrowser, findChrome, launch, orphanPids } from '../tools/lib/chrome.mjs';

test('closing Chrome returns promptly', { skip: !findChrome() && 'Chrome not installed', timeout: 60000 }, async () => {
  const browser = await launch(findChrome());
  const t0 = Date.now();
  await browser.close();
  assert.ok(Date.now() - t0 < 3000, `close took ${Date.now() - t0} ms`);
});

test('a page reports a desktop mouse, and touch emulation turns it coarse with no hover', { skip: !findChrome() && 'Chrome not installed', timeout: 60000 }, async () => {
  const browser = await launch(findChrome());
  try {
    const page = await browser.newPage();
    const q = `JSON.stringify([matchMedia('(hover: hover) and (pointer: fine)').matches, matchMedia('(pointer: coarse)').matches])`;
    assert.equal(await page.evaluate(q), '[true,false]', 'desktop: hover and a fine pointer, even on a machine with no mouse');
    await page.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await page.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    assert.equal(await page.evaluate(q), '[false,true]', 'phone: a coarse pointer and no hover');
  } finally {
    await browser.close();
  }
});

test('chromeCommand starts the native browser from an Intel Node on an Apple chip, and the browser itself anywhere else', () => {
  assert.deepEqual(chromeCommand('/c', { platform: 'darwin', arch: 'x64', cpu: 'Apple M5 Pro' }), ['/usr/bin/arch', ['-arm64', '-x86_64', '/c']]);
  assert.deepEqual(chromeCommand('/c', { platform: 'darwin', arch: 'arm64', cpu: 'Apple M5 Pro' }), ['/c', []]);
  assert.deepEqual(chromeCommand('/c', { platform: 'darwin', arch: 'x64', cpu: 'Intel(R) Core(TM) i7' }), ['/c', []]);
  assert.deepEqual(chromeCommand('/c', { platform: 'linux', arch: 'x64', cpu: 'Apple M1' }), ['/c', []]);
});

test('orphanPids finds only headless Tailor Chromes whose parent is gone', () => {
  const tmp = '/tmp/T';
  const ps = [
    `  101     1 /Applications/Google Chrome.app/Contents/MacOS/Google Chrome --headless=new --user-data-dir=${tmp}/tailor-chrome-abc --remote-debugging-port=0 about:blank`,
    `  102   500 /Applications/Google Chrome.app/Contents/MacOS/Google Chrome --headless=new --user-data-dir=${tmp}/tailor-chrome-def about:blank`,
    `  103     1 /Applications/Google Chrome.app/Contents/MacOS/Google Chrome`,
    `  104     1 /usr/bin/chromium --headless=new --user-data-dir=/other/profile about:blank`,
    `  105     1 /Applications/Google Chrome.app/Contents/Frameworks/Helper --type=renderer --user-data-dir=${tmp}/tailor-chrome-abc`,
    `  bad line`,
  ].join('\n');
  assert.deepEqual(orphanPids(ps, tmp), [101], 'a live run (parent 500), the everyday browser, another profile and the helpers are left alone');
});

// The child launches Chrome, prints its pid, then waits; it is ended by a signal before it can close Chrome.
const child = sig => `
  import { findChrome, launch } from ${JSON.stringify(new URL('../tools/lib/chrome.mjs', import.meta.url).href)};
  const b = await launch(findChrome());
  console.log(b.pid);
  setInterval(() => {}, 1000);
`;
const alive = pid => { try { process.kill(pid, 0); return true; } catch { return false; } };

for (const sig of ['SIGTERM', 'SIGINT']) {
  test(`a check ended by ${sig} takes its Chrome with it`, { skip: (!findChrome() || process.platform === 'win32') && 'Chrome not installed', timeout: 60000 }, async () => {
    const p = spawn(process.execPath, ['--input-type=module', '-e', child(sig)], { stdio: ['ignore', 'pipe', 'inherit'] });
    const pid = await new Promise((resolve, reject) => {
      let out = '';
      p.stdout.on('data', d => { out += d; const m = out.match(/^(\d+)\s/m); if (m) resolve(Number(m[1])); });
      p.once('exit', c => reject(new Error(`child exited (${c}) before printing a pid`)));
    });
    assert.ok(alive(pid), 'Chrome is running');
    const exited = new Promise(r => p.once('exit', (code, signal) => r(signal || code)));
    p.kill(sig);
    assert.equal(await exited, sig, 'the child still ends by the signal, as it would have');
    for (let i = 0; i < 50 && alive(pid); i++) await new Promise(r => setTimeout(r, 100));
    assert.ok(!alive(pid), `Chrome ${pid} is still running after the check was ended`);
  });
}

// findBrowser on any system, with a made-up disk: `have` lists the files that exist.
const found = (platform, have, env = {}) => findBrowser({ platform, env, home: '/Users/me', exists: p => have.includes(p) });
const MAC = n => `/Applications/${n}.app/Contents/MacOS/${n}`;

test('findBrowser on a Mac: Chrome, Chromium, Edge, Brave, in that order, and the home Applications folder', () => {
  const all = ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser'].map(MAC);
  for (const [i, name] of ['Chrome', 'Chromium', 'Edge', 'Brave'].entries()) assert.deepEqual(found('darwin', all.slice(i)), { name, path: all[i] });
  assert.equal(found('darwin', ['/Users/me' + MAC('Microsoft Edge')]).name, 'Edge');
  assert.equal(found('darwin', []), null);
});

test('findBrowser on Windows: every install folder, and Chrome before Edge', () => {
  const env = { ProgramFiles: 'C:\\Program Files', 'ProgramFiles(x86)': 'C:\\Program Files (x86)', LOCALAPPDATA: 'C:\\Users\\me\\AppData\\Local' };
  const edge = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const chrome = 'C:\\Users\\me\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe';
  assert.deepEqual(found('win32', [edge], env), { name: 'Edge', path: edge });
  assert.deepEqual(found('win32', [edge, chrome], env), { name: 'Chrome', path: chrome });
  assert.equal(found('win32', ['C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe'], env).name, 'Brave');
  assert.equal(found('win32', [edge], {}), null);
});

test('findBrowser on Linux reads PATH', () => {
  const env = { PATH: '/usr/local/bin:/usr/bin' };
  assert.deepEqual(found('linux', ['/usr/bin/brave-browser', '/usr/bin/chromium'], env), { name: 'Chromium', path: '/usr/bin/chromium' });
  assert.equal(found('linux', ['/usr/bin/microsoft-edge'], env).name, 'Edge');
  assert.equal(found('linux', [MAC('Google Chrome')], env), null);
});

test('CHROME_PATH wins, and a missing one never falls back to another browser', () => {
  const env = { CHROME_PATH: '/opt/mine' };
  assert.deepEqual(found('darwin', ['/opt/mine', MAC('Google Chrome')], env), { name: 'CHROME_PATH', path: '/opt/mine' });
  assert.equal(found('darwin', [MAC('Google Chrome')], env), null);
});

test('browser.mjs says at the start when there is no browser, and exits 1', () => {
  const bin = new URL('../tools/browser.mjs', import.meta.url).pathname;
  const run = CHROME_PATH => spawnSync(process.execPath, [bin], { encoding: 'utf8', env: { ...process.env, CHROME_PATH } });
  const none = run('/nowhere/chrome');
  assert.equal(none.status, 1);
  assert.match(none.stdout, /Chrome not found, nor Chromium, Edge or Brave .*skipped/);
  assert.equal(run(process.execPath).status, 0);
});
