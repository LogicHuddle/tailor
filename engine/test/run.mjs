#!/usr/bin/env node
// Runs the whole test suite: files side by side, then the ones that measure time, alone.
//
//   node engine/test/run.mjs            everything (npm test)
//   node engine/test/run.mjs --quick    no browser (npm run test:quick): browser tests show as skipped
//
// One file on its own: node --test engine/test/<file>.test.mjs
// Prints each failure, the ten slowest tests and the time taken. Exits 1 if a test fails or a group runs no tests.
//
// How many Chromes run at once: check.test.mjs checks four pages at a time and every other file uses one, so
// SIDE_BY_SIDE files make at most SIDE_BY_SIDE + 3. More would slow each page and bend the measurements.
import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SIDE_BY_SIDE = Math.max(1, Math.min(4, Math.floor(cpus().length / 3)));
// Tests in these files measure how long something takes, wait for the page to rest, or open several Chromes themselves.
const TIMED = ['chrome.test.mjs', 'kit.test.mjs', 'load.test.mjs', 'look.test.mjs', 'tour.test.mjs'];

const quick = process.argv.includes('--quick');
const files = readdirSync(HERE).filter(n => n.endsWith('.test.mjs')).sort();
// The longest file first, so it isn't left to run by itself at the end.
const together = files.filter(f => quick || !TIMED.includes(f)).sort((a, b) => (b === 'check.test.mjs') - (a === 'check.test.mjs'));
const groups = [[together, SIDE_BY_SIDE], ...(quick ? [] : [[files.filter(f => TIMED.includes(f)), 1]])];

// A path to no browser makes every tool and test see a machine without one.
const env = quick ? { ...process.env, CHROME_PATH: join(HERE, 'no-browser') } : process.env;

function runGroup(names, concurrency) {
  return new Promise(resolve => {
    const child = spawn(process.execPath, ['--test', `--test-concurrency=${concurrency}`, '--test-reporter=tap', ...names.map(n => join(HERE, n))],
      { env, stdio: ['ignore', 'pipe', 'inherit'] });
    let tap = '';
    child.stdout.on('data', d => { tap += d; });
    child.on('close', code => resolve({ code, tap }));
  });
}

// The tests of a TAP report: [{ ok, name, ms, detail }]
function readTap(tap) {
  const lines = tap.split('\n'), out = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\s*(not ok|ok) \d+ - (.*)$/);
    if (!m) continue;
    const detail = [];
    for (let j = i + 1; j < lines.length && !/^\s*(# Subtest|(not )?ok \d+ )/.test(lines[j]); j++) detail.push(lines[j]);
    out.push({ ok: m[1] === 'ok', name: m[2], ms: +(detail.join('\n').match(/duration_ms: ([\d.]+)/)?.[1] ?? 0), detail });
  }
  return out;
}

const started = Date.now(), all = [], total = {};
let failed = false;
for (const [names, concurrency] of groups) {
  const { code, tap } = await runGroup(names, concurrency);
  const tests = readTap(tap);
  all.push(...tests);
  for (const [, k, n] of tap.matchAll(/^# (tests|pass|fail|cancelled|skipped) (\d+)$/gm)) total[k] = (total[k] ?? 0) + Number(n);
  if (code !== 0 || !tests.length) failed = true;
}
for (const t of all.filter(x => !x.ok)) console.log(`not ok - ${t.name}\n${t.detail.join('\n')}`);
console.log('\nSlowest tests:');
for (const t of [...all].sort((a, b) => b.ms - a.ms).slice(0, 10)) console.log(`  ${(t.ms / 1000).toFixed(1).padStart(6)}s  ${t.name.slice(0, 110)}`);
console.log(`\n${total.tests ?? 0} tests: ${total.pass ?? 0} passed, ${(total.fail ?? 0) + (total.cancelled ?? 0)} failed, ${total.skipped ?? 0} skipped, in ${Math.round((Date.now() - started) / 1000)}s`);
if (failed) console.log('FAILED');
process.exit(failed ? 1 : 0);
