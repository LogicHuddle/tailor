// Headless Chrome over the DevTools protocol, with Node 22's built-in WebSocket and no packages.
// One browser per launch; each page is a
// target on the browser's one connection (flat sessions), so a check needs a single Chrome.
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, rmSync, statSync } from 'node:fs';
import { cpus, homedir, tmpdir } from 'node:os';
import { join, posix, win32 } from 'node:path';

const isFile = p => { try { return statSync(p).isFile(); } catch { return false; } };
export const sleep = ms => new Promise(r => setTimeout(r, ms));

// The browsers the tools can drive, all built on Chromium, in the order they are looked for. Chrome comes first, so
// a machine that has it never gets another one.
const BROWSERS = [
  { name: 'Chrome', mac: 'Google Chrome', win: 'Google\\Chrome\\Application\\chrome.exe', linux: ['google-chrome', 'google-chrome-stable'] },
  { name: 'Chromium', mac: 'Chromium', win: 'Chromium\\Application\\chrome.exe', linux: ['chromium', 'chromium-browser'] },
  { name: 'Edge', mac: 'Microsoft Edge', win: 'Microsoft\\Edge\\Application\\msedge.exe', linux: ['microsoft-edge', 'microsoft-edge-stable'] },
  { name: 'Brave', mac: 'Brave Browser', win: 'BraveSoftware\\Brave-Browser\\Application\\brave.exe', linux: ['brave-browser', 'brave'] },
];
export const NO_BROWSER = 'Chrome not found, nor Chromium, Edge or Brave (set CHROME_PATH)';

// Where one browser may be on this system: the names on PATH (not on Windows), then the usual install folders.
function places(b, { env, platform, home }) {
  if (platform === 'win32') {
    return ['ProgramFiles', 'ProgramFiles(x86)', 'LocalAppData'].map(k => env[k] ?? env[k.toUpperCase()]).filter(Boolean).map(dir => win32.join(dir, b.win));
  }
  const onPath = (env.PATH || '').split(':').filter(Boolean);
  const list = b.linux.flatMap(name => onPath.map(dir => posix.join(dir, name)));
  if (platform === 'darwin') for (const root of ['/Applications', posix.join(home, 'Applications')]) list.push(posix.join(root, `${b.mac}.app/Contents/MacOS/${b.mac}`));
  return list;
}

// The browser to use: { name, path }, or null. $CHROME_PATH wins. A path that is given but missing counts as no
// browser: it never falls back to another one.
export function findBrowser({ chrome, env = process.env, platform = process.platform, home = homedir(), exists = isFile } = {}) {
  const given = chrome ?? env.CHROME_PATH;
  if (given) return exists(given) ? { name: 'CHROME_PATH', path: given } : null;
  for (const b of BROWSERS) for (const path of places(b, { env, platform, home })) if (exists(path)) return { name: b.name, path };
  return null;
}
export const findChrome = chrome => findBrowser({ chrome })?.path ?? null;

// How to start the browser: [command, first arguments]. An Intel build of Node on an Apple-chip Mac runs translated
// (Rosetta), and so does every program it starts: Chrome's scripts then run many times slower. `arch` starts the native
// part of the app instead, or the Intel one when that is all there is. It replaces itself, so the process id is Chrome's.
export function chromeCommand(bin, { platform = process.platform, arch = process.arch, cpu = cpus()[0]?.model ?? '' } = {}) {
  return platform === 'darwin' && arch === 'x64' && /^Apple/.test(cpu) ? ['/usr/bin/arch', ['-arm64', '-x86_64', bin]] : [bin, []];
}

// The flags every headless run here uses. Chrome will not start as root with its sandbox. Chrome's own animated
// wheel and key scrolling is off, so a wheel notch that glides is the page's smoothed scroll, never the browser's.
// Headless Chrome reports the machine's own pointer: a Linux server with no mouse matches (hover: none) and
// (pointer: none), so a page's mouse-only glide never switches on there. Report a desktop mouse everywhere;
// touch emulation (phone checks) still switches a page to a coarse pointer with no hover.
// The GPU is off, and so is WebGL: without --disable-3d-apis, Chrome on Linux draws it in software all the same, and a
// page never shows its fallback. { webgl: true } turns WebGL on, only for a page that needs it. A Mac or a Windows
// machine draws it with its graphics chip, and in software (SwiftShader) when it has none. Linux, mostly servers with
// no chip, always uses software: right to look at, but so slow that a large scene may not finish loading.
export function chromeFlags(profile, { webgl = false, platform = process.platform } = {}) {
  const software = platform === 'darwin' || platform === 'win32' ? [] : ['--use-angle=swiftshader'];
  const flags = ['--headless=new', ...(webgl ? [...software, '--enable-unsafe-swiftshader'] : ['--disable-gpu', '--disable-3d-apis']), '--hide-scrollbars', '--allow-file-access-from-files', '--disable-smooth-scrolling',
    '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update',
    '--disable-sync', '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
    '--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2',
    `--user-data-dir=${profile}`];
  if (process.getuid?.() === 0) flags.unshift('--no-sandbox');
  return flags;
}

// Every Chrome this process started and has not closed yet. Chrome does not die with its parent, so a check
// that is ended part-way (a test timeout, a command's time limit, Ctrl-C) used to leave its Chrome running
// for days. On exit, and on SIGINT / SIGTERM / SIGHUP, each one is killed and its profile removed; the
// signal is then raised again so the process still ends the way it would have.
const live = new Map();   // proc -> profile
const killAll = () => {
  for (const [proc, profile] of live) {
    try { proc.kill('SIGKILL'); } catch {}
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  }
  live.clear();
};
let guarded = false;
function guard() {
  if (guarded) return;
  guarded = true;
  process.on('exit', killAll);
  for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    const onSig = () => {
      killAll();
      // Someone else handles this signal: leave the ending to them. Otherwise end by the signal, as before.
      if (process.listenerCount(sig) > 1) return;
      process.off(sig, onSig);
      process.kill(process.pid, sig);
    };
    process.on(sig, onSig);
  }
}

// A check killed outright (SIGKILL) gets no chance to clean up, so each launch also ends the headless
// Chromes an earlier check left behind: a Tailor profile in this temp folder and no parent any more (ppid 1).
// A Chrome another check is still using has that check as its parent and is left alone.
export function orphanPids(psText, tmp = tmpdir()) {
  const mark = `--user-data-dir=${join(tmp, 'tailor-chrome-')}`;
  const pids = [];
  for (const line of psText.split('\n')) {
    const m = line.match(/^\s*(\d+)\s+(\d+)\s+(.*)$/);
    if (!m || m[2] !== '1') continue;
    const cmd = m[3];
    if (cmd.includes('--headless') && cmd.includes(mark) && !cmd.includes('--type=')) pids.push(Number(m[1]));
  }
  return pids;
}
function sweepOrphans() {
  if (process.platform === 'win32') return;
  try {
    const ps = execFileSync('ps', ['-axww', '-o', 'pid=,ppid=,command='], { encoding: 'utf8', timeout: 5000 });
    for (const pid of orphanPids(ps)) { try { process.kill(pid, 'SIGKILL'); } catch {} }
  } catch {}
}

// Start Chrome and connect to it (webgl: with WebGL on, see chromeFlags). Resolves to {send, on, newPage, close, version, pid}; rejects if it will not start.
export async function launch(bin, { timeout = 30000, webgl = false } = {}) {
  guard();
  sweepOrphans();
  const profile = mkdtempSync(join(tmpdir(), 'tailor-chrome-'));
  const [cmd, first] = chromeCommand(bin);
  const proc = spawn(cmd, [...first, ...chromeFlags(profile, { webgl }), '--remote-debugging-port=0', 'about:blank'],
    { stdio: ['ignore', 'ignore', 'pipe'] });
  live.set(proc, profile);
  const exited = new Promise(r => proc.once('exit', r));
  exited.then(() => live.delete(proc));
  const cleanup = async () => {
    if (proc.exitCode === null && proc.signalCode === null) {
      await Promise.race([exited, sleep(5000)]);
      if (proc.exitCode === null && proc.signalCode === null) { proc.kill('SIGKILL'); await Promise.race([exited, sleep(5000)]); }
    }
    try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch {}
  };
  let url, onEarlyExit;
  try {
    url = await new Promise((resolve, reject) => {
      let err = '';
      const timer = setTimeout(() => reject(new Error(`Chrome did not start in ${timeout / 1000}s`)), timeout);
      proc.on('error', e => { clearTimeout(timer); reject(e); });
      onEarlyExit = code => { clearTimeout(timer); reject(new Error(`Chrome exited (${code}): ${err.trim().split('\n').pop()}`)); };
      proc.on('exit', onEarlyExit);
      proc.stderr.on('data', d => {
        err += d;
        const m = err.match(/DevTools listening on (ws:\/\/\S+)/);
        if (m) { clearTimeout(timer); resolve(m[1]); }
      });
    });
  } catch (e) { proc.kill('SIGKILL'); await cleanup(); throw e; }
  proc.off('exit', onEarlyExit);      // only the start-up listener: `exited` must still resolve
  proc.stderr.resume();

  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('could not connect to Chrome')); });
  let id = 0;
  const pending = new Map(), listeners = new Set();
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      const { resolve, reject, method } = pending.get(d.id);
      pending.delete(d.id);
      d.error ? reject(new Error(`${method}: ${d.error.message}`)) : resolve(d.result);
    } else if (d.method) for (const l of listeners) l(d);
  };
  const send = (method, params = {}, sessionId, ms = 30000) => new Promise((resolve, reject) => {
    const i = ++id;
    const timer = setTimeout(() => { pending.delete(i); reject(new Error(`${method}: no answer in ${ms / 1000}s`)); }, ms);
    pending.set(i, { method, resolve: v => { clearTimeout(timer); resolve(v); }, reject: e => { clearTimeout(timer); reject(e); } });
    ws.send(JSON.stringify({ id: i, method, params, ...(sessionId && { sessionId }) }));
  });
  const version = (await send('Browser.getVersion').catch(() => null))?.product ?? 'unknown browser';
  const on = fn => { listeners.add(fn); return () => listeners.delete(fn); };

  // A new tab. page.send / page.on talk to it alone; page.evaluate returns the value of an expression.
  async function newPage() {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const page = {
      send: (method, params, ms) => send(method, params, sessionId, ms),
      on: (event, fn) => on(d => { if (d.sessionId === sessionId && d.method === event) fn(d.params); }),
      once(event, ms = 30000) {
        return new Promise((resolve, reject) => {
          const timer = setTimeout(() => { off(); reject(new Error(`${event}: did not happen in ${ms / 1000}s`)); }, ms);
          const off = page.on(event, p => { clearTimeout(timer); off(); resolve(p); });
        });
      },
      async evaluate(expression, ms) {
        const r = await page.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }, ms);
        if (r.exceptionDetails) throw new Error(`evaluate: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
        return r.result?.value;
      },
      close: () => send('Target.closeTarget', { targetId }).catch(() => {}),
    };
    return page;
  }

  async function close() {
    await send('Browser.close', {}, undefined, 5000).catch(() => {});
    try { ws.close(); } catch {}
    await cleanup();
  }
  return { send, on, newPage, close, version, pid: proc.pid };
}
