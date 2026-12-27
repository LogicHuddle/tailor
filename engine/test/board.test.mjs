import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseList, slugFor, initBatch, buildBoard, readRow, tally, readVerdicts, saveVerdict, serve } from '../tools/board.mjs';
import { markDone, setMode, setFormat, STEPS } from '../tools/state.mjs';

const list = join(dirname(fileURLToPath(import.meta.url)), 'fixtures', 'board', 'list.md');

test('parseList takes bare, linked and angled URLs', () => {
  const { rows, skipped } = parseList(readFileSync(list, 'utf8'));
  assert.deepEqual(rows, [
    { n: 1, industry: 'CA firm', url: 'https://www.acme-ca.example.in/' },
    { n: 2, industry: 'Dentist', url: 'https://acme.example.com' },
    { n: 3, industry: 'Florist', url: 'https://b.example.org/' },
    { n: 4, industry: 'Gym', url: 'https://gym.example.com/home' },
  ]);
  assert.deepEqual(skipped, [{ n: 5, industry: 'Lawyer' }]);
});

test('parseList finds the columns by header name, in any order', () => {
  const md = '| Site URL | Notes | Industry | # |\n|---|---|---|---|\n| https://x.example.com | n | Baker | 9 |\n';
  const { rows } = parseList(md);
  assert.deepEqual(rows, [{ n: 9, industry: 'Baker', url: 'https://x.example.com' }]);
});

test('slugFor', () => {
  assert.equal(slugFor(7, 'https://www.acme-ca.example.in/'), '07-acme-ca-example');
  assert.equal(slugFor(13, 'https://studio.example.com'), '13-studio-example');
  assert.equal(slugFor(2, 'https://foo.co.uk'), '02-foo');
  const long = slugFor(1, 'https://' + 'a'.repeat(60) + '.example.com');
  assert.ok(long.length < 40, long);
  assert.match(long, /^01-a+/);
});

test('initBatch numbers batches per day', () => {
  const root = mkdtempSync(join(tmpdir(), 'board-'));
  const today = new Date('2026-12-15T10:00:00Z');
  const a = initBatch(list, root, { today });
  const b = initBatch(list, root, { today, level: 'paper' });
  assert.equal(a, join(root, '2026-12-15-1'));
  assert.equal(b, join(root, '2026-12-15-2'));
  const j = JSON.parse(readFileSync(join(a, 'batch.json'), 'utf8'));
  assert.equal(j.level, 'quick');
  assert.equal(j.rows.length, 4);
  assert.equal(j.rows[0].slug, '01-acme-ca-example');
  assert.equal(j.skipped.length, 1);
  assert.ok(j.created);
  assert.equal(JSON.parse(readFileSync(join(b, 'batch.json'), 'utf8')).level, 'paper');
});

test('init rejects an unknown level', () => {
  const root = mkdtempSync(join(tmpdir(), 'board-'));
  assert.throws(() => initBatch(list, root, { level: 'deep' }), /level/);
});

const tool = join(dirname(fileURLToPath(import.meta.url)), '..', 'tools', 'board.mjs');
const run = (...a) => spawnSync(process.execPath, [tool, ...a], { encoding: 'utf8' });

test('CLI: a missing or unknown flag exits 2; --level=paper works and skipped rows are named', () => {
  const root = mkdtempSync(join(tmpdir(), 'board-'));
  assert.equal(run('init', list, root, '--level').status, 2);
  assert.equal(run('init', list, root, '--bogus').status, 2);
  assert.deepEqual(readdirSync(root), []);
  const r = run('init', list, root, '--level=paper');
  assert.equal(r.status, 0);
  assert.match(r.stderr, /skipped 1: #5/);
  assert.equal(JSON.parse(readFileSync(join(r.stdout.trim(), 'batch.json'), 'utf8')).level, 'paper');
});

test('CLI: a list with no rows fails and makes no folder', () => {
  const root = mkdtempSync(join(tmpdir(), 'board-'));
  const empty = join(root, 'empty.md');
  writeFileSync(empty, '# nothing here\n');
  const out = join(root, 'out');
  const r = run('init', empty, out);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no rows/);
  assert.equal(readdirSync(root).includes('out'), false);
});

test('initBatch refuses duplicate # values; slugFor falls back to NN-site', () => {
  const root = mkdtempSync(join(tmpdir(), 'board-'));
  const dup = join(root, 'dup.md');
  writeFileSync(dup, '| # | Industry | Site URL |\n|---|---|---|\n| 1 | A | https://a.example.com |\n| 1 | B | https://b.example.com |\n');
  assert.throws(() => initBatch(dup, join(root, 'out')), /duplicate/);
  assert.equal(slugFor(3, ''), '03-site');
});

// ---- build ----
const here = dirname(fileURLToPath(import.meta.url));
const choicesFx = join(here, 'fixtures', 'choices');
const doneThrough = (dir, last, mode) => {
  setMode(dir, mode);
  for (const st of STEPS.slice(0, STEPS.indexOf(last) + 1)) markDone(dir, st);
};
function makeBatch({ mode = 'think-quick', name = '2026-01-02-1', edit } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'board-'));
  const dir = join(root, name);
  mkdirSync(join(dir, 'sites'), { recursive: true });
  const rows = [
    { n: 1, industry: 'Bike shop', url: 'https://one.example.com/', slug: '01-one' },
    { n: 2, industry: 'Dentist', url: 'https://two.example.com/', slug: '02-two' },
  ];
  writeFileSync(join(dir, 'batch.json'), JSON.stringify({ created: '2026-01-02T00:00:00Z', level: 'quick', rows, skipped: [] }));
  const s1 = join(dir, 'sites', '01-one');
  cpSync(choicesFx, s1, { recursive: true });
  writeFileSync(join(s1, 'directions.md'), '# directions\n');
  doneThrough(s1, mode === 'think-paper' ? 'directions-critique' : 'options', mode);
  const s2 = join(dir, 'sites', '02-two');
  mkdirSync(s2, { recursive: true });
  doneThrough(s2, 'why', 'think-quick');
  if (edit) edit({ s1, s2, dir, root });
  return { root, dir, s1, s2 };
}
const oldVerdict = extra => ({ '1|https://one.example.com/': [{ batch: '2026-01-01-1', at: '2026-01-01T00:00:00Z',
  verdict: 'correct', my_pick: 'b', note: 'n1', recommended: 'c', site_type: 'product site', family: 'illustrated', ...extra }] });

test('a finished row shows frame, choices and the recommendation', () => {
  const { dir } = makeBatch();
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.match(html, /product site/);
  for (const n of ['The repair ticket']) assert.ok(html.includes(n), n);
  const data = JSON.parse(readFileSync(join(choicesFx, 'choices.json'), 'utf8'));
  for (const c of data.choices) assert.ok(html.includes(c.name), c.name);
  const sec1 = html.split('<section').find(x => x.includes('Bike shop'));
  assert.equal((sec1.match(/Recommended/g) || []).length, 1);
  assert.match(html, /not measured/);
  assert.ok(html.includes('sites/01-one/choices/index.html'));
  assert.ok(html.includes('sites/01-one/directions.md'));
});

test('a stopped row shows where it stopped', () => {
  const { dir } = makeBatch();
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.match(html, /stopped at concept/);
  assert.ok(html.includes('https://two.example.com/'));
  assert.equal(readRow(dir, JSON.parse(readFileSync(join(dir, 'batch.json'))).rows[1]).stoppedAt, 'concept');
});

test('a missing site folder is stopped at collect', () => {
  const { dir } = makeBatch();
  const r = readRow(dir, { n: 9, industry: 'X', url: 'https://x.example.com/', slug: '09-x' });
  assert.equal(r.status, 'stopped');
  assert.equal(r.stoppedAt, 'collect');
});

test('markup in scraped text is escaped', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => {
    const f = join(s1, 'choices.json');
    const d = JSON.parse(readFileSync(f, 'utf8'));
    d.choices[0].thesis = '<script>x</script>';
    d.frame.goal = '<img src=x onerror=alert(1)>';
    writeFileSync(f, JSON.stringify(d));
  } });
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('&lt;script&gt;x&lt;/script&gt;'));
  assert.ok(!html.includes('<script>x</script>'));
  assert.ok(!html.includes('<img src=x'));
});

test('last time shows the earlier verdict', () => {
  const { dir, root } = makeBatch();
  writeFileSync(join(root, 'verdicts.json'), JSON.stringify(oldVerdict()));
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.match(html, /Last time: correct/);
  assert.match(html, /my pick b/);
  assert.match(html, /n1/);
});

test('summary flags rows marked correct that changed', () => {
  const { dir, root } = makeBatch();
  writeFileSync(join(root, 'verdicts.json'), JSON.stringify(oldVerdict({ family: 'motion-led' })));
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.match(html, /Changed since marked correct/);
  const sum = html.slice(html.indexOf('Changed since marked correct'));
  assert.match(sum.slice(0, 400), /#1/);
  assert.ok(html.includes('1 correct, 0 wrong frame, 0 wrong pick, 1 no verdict'));
});

test('the current batch\'s own verdicts do not count as last time', () => {
  const { dir, root } = makeBatch();
  const v = oldVerdict({ batch: '2026-01-02-1' });
  writeFileSync(join(root, 'verdicts.json'), JSON.stringify(v));
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.doesNotMatch(html, /Last time: correct/);
  assert.ok(html.includes('0 correct, 0 wrong frame, 0 wrong pick, 2 no verdict'));
});

test('summary counts this batch\'s own verdicts on a second line', () => {
  const { dir, root } = makeBatch();
  writeFileSync(join(root, 'verdicts.json'), JSON.stringify({
    '1|https://one.example.com/': [
      { batch: '2026-01-02-1', verdict: 'wrong-frame' },
      { batch: '2026-01-02-1', verdict: 'correct' },
      { batch: '2026-01-01-1', verdict: 'wrong-pick' }],
  }));
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('This batch: 1 correct, 0 wrong frame, 0 wrong pick, 1 not yet marked'));
  assert.ok(html.includes('0 correct, 0 wrong frame, 1 wrong pick, 1 no verdict'));
});

test('paper rows have no images', () => {
  const { dir } = makeBatch({ mode: 'think-paper' });
  const html = readFileSync(buildBoard(dir), 'utf8');
  const sec1 = html.split('<section').find(x => x.includes('Bike shop'));
  assert.ok(!sec1.includes('<img'));
  assert.match(sec1, /draft colours/);
});

test('quick rows show a still when the file exists', () => {
  const { dir, s1 } = makeBatch();
  mkdirSync(join(s1, 'choices', 'shots'), { recursive: true });
  writeFileSync(join(s1, 'choices', 'shots', 'a-1440.png'), 'x');
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('sites/01-one/choices/shots/a-1440.png'));
  assert.equal((html.match(/<img/g) || []).length, 1);
});

test('buildBoard leaves every state.json unchanged', () => {
  const { dir, s1, s2 } = makeBatch();
  const before = [s1, s2].map(d => readFileSync(join(d, 'state.json')));
  buildBoard(dir);
  const after = [s1, s2].map(d => readFileSync(join(d, 'state.json')));
  assert.deepEqual(after, before);
});

test('one unreadable row does not stop the board', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => writeFileSync(join(s1, 'choices.json'), '{nope') });
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.match(html, /unreadable: /);
  assert.match(html, /stopped at concept/);
});

test('readVerdicts returns {} with no file, and the CLI builds', () => {
  const { dir, root } = makeBatch();
  assert.deepEqual(readVerdicts(root), {});
  const r = run('build', dir);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout.trim(), join(dir, 'index.html'));
  assert.ok(existsSync(join(dir, 'index.html')));
  assert.equal(run('build').status, 2);
});

test('fps note: quick rows say not measured, measured think rows do not', () => {
  const quick = readFileSync(buildBoard(makeBatch().dir), 'utf8');
  assert.match(quick, /Slow phone: not measured/);
  const { dir } = makeBatch({ mode: 'think', edit: ({ s1 }) => {
    const f = join(s1, 'choices.json');
    const d = JSON.parse(readFileSync(f, 'utf8'));
    d.choices[0].risk = '4 / 15 fps on a slow phone';
    writeFileSync(f, JSON.stringify(d));
  } });
  const html = readFileSync(buildBoard(dir), 'utf8');
  const sec1 = html.split('<section').find(x => x.includes('Bike shop'));
  assert.ok(sec1.includes('4 / 15 fps'));
  assert.ok(!sec1.includes('not measured'));
});

test('frame gaps are listed', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => {
    const f = join(s1, 'choices.json');
    const d = JSON.parse(readFileSync(f, 'utf8'));
    d.frame.goal = '';
    writeFileSync(f, JSON.stringify(d));
  } });
  assert.match(readFileSync(buildBoard(dir), 'utf8'), /frame gaps: frame\.goal missing or empty/);
});

test('a corrupt verdicts.json throws naming the file', () => {
  const { dir, root } = makeBatch();
  writeFileSync(join(root, 'verdicts.json'), '[]');
  assert.throws(() => readVerdicts(root), /verdicts\.json/);
  writeFileSync(join(root, 'verdicts.json'), '{bad');
  assert.throws(() => buildBoard(dir), /verdicts\.json/);
});

test('notes in Last time are escaped; a bad mode shows unreadable; a trailing slash is fine', () => {
  const { dir, root, s2 } = makeBatch();
  writeFileSync(join(root, 'verdicts.json'), JSON.stringify(oldVerdict({ note: '<b>hi</b>' })));
  writeFileSync(join(s2, 'state.json'), JSON.stringify({ mode: 'bogus', steps: {} }));
  const html = readFileSync(buildBoard(dir + '/'), 'utf8');
  assert.ok(html.includes('&lt;b&gt;hi&lt;/b&gt;'));
  assert.ok(!html.includes('<b>hi'));
  assert.match(html, /unreadable: unknown mode/);
  assert.match(html, /Board 2026-01-02-1/);
});

const U1 = 'https://one.example.com/';
test('saveVerdict appends with the run\'s own facts', () => {
  const { dir, root } = makeBatch();
  const r = saveVerdict(dir, root, { n: 1, url: U1, verdict: 'wrong-pick', my_pick: 'b', note: 'prefer b' });
  assert.equal(r.ok, true, r.error);
  const e = r.entry;
  assert.deepEqual(Object.keys(e).sort(), ['at', 'batch', 'family', 'my_pick', 'note', 'recommended', 'site_type', 'verdict']);
  assert.equal(e.batch, '2026-01-02-1');
  assert.equal(e.recommended, 'c');
  assert.equal(e.site_type, 'product site');
  assert.equal(e.family, 'illustrated');
  assert.equal(new Date(e.at).toISOString(), e.at);
  assert.equal(saveVerdict(dir, root, { n: 1, url: U1, verdict: 'correct', my_pick: '', note: '' }).ok, true);
  const v = readVerdicts(root);
  assert.equal(v[`1|${U1}`].length, 2);
  assert.equal(v[`1|${U1}`][0].verdict, 'wrong-pick');
  assert.equal(v[`1|${U1}`][1].my_pick, '');
  assert.equal(existsSync(join(root, 'verdicts.json.tmp')), false);
  // a row with no choices.json stores nulls
  const r2 = saveVerdict(dir, root, { n: 2, url: 'https://two.example.com/', verdict: 'wrong-frame', my_pick: 'none', note: 'x' });
  assert.equal(r2.ok, true);
  assert.equal(r2.entry.site_type, null);
  assert.equal(r2.entry.family, null);
});

test('bad verdicts are refused and nothing is written', () => {
  const { dir, root } = makeBatch();
  assert.equal(saveVerdict(dir, root, { n: 1, url: U1, verdict: 'correct' }).ok, true);
  const f = join(root, 'verdicts.json');
  const before = readFileSync(f);
  for (const body of [
    { n: 1, url: U1, verdict: 'maybe' },
    { n: 9, url: U1, verdict: 'correct' },
    { n: 1, url: 'https://other.example.com/', verdict: 'correct' },
    { n: 1, url: U1, verdict: 'correct', my_pick: 'zzz' },
    { n: 1, url: U1, verdict: 'correct', note: 5 },
    { n: 1, url: U1, verdict: 'correct', note: 'x'.repeat(4001) },
    null, 'str',
  ]) {
    const r = saveVerdict(dir, root, body);
    assert.equal(r.ok, false, JSON.stringify(body)?.slice(0, 60));
    assert.equal(typeof r.error, 'string');
  }
  assert.deepEqual(readFileSync(f), before);
});

test('serve: GET / gives the board, POST /verdict saves, bad JSON is 400', async t => {
  const { dir, root } = makeBatch();
  buildBoard(dir, { thinkingRoot: root });
  const server = serve(dir, { port: 0, thinkingRoot: root });
  await new Promise(r => server.listening ? r() : server.once("listening", r));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;
  const g = await fetch(base + '/');
  assert.equal(g.status, 200);
  assert.match(g.headers.get('content-type'), /html/);
  assert.match(await g.text(), /Board 2026-01-02-1/);
  const post = body => fetch(base + '/verdict', { method: 'POST', headers: { 'content-type': 'application/json' }, body });
  const ok = await post(JSON.stringify({ batch: 'x', n: 1, url: U1, verdict: 'correct', my_pick: 'a', note: '' }));
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).ok, true);
  assert.equal(readVerdicts(root)[`1|${U1}`].length, 1);
  assert.equal((await post('{')).status, 400);
  assert.equal((await post(JSON.stringify({ n: 1, url: U1, verdict: 'maybe' }))).status, 400);
  assert.equal((await post('x'.repeat(70000))).status, 413);
  const f = join(root, 'verdicts.json'), before = readFileSync(f);
  const good = JSON.stringify({ n: 1, url: U1, verdict: 'correct' });
  assert.equal((await fetch(base + '/verdict', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: good })).status, 415);
  assert.equal((await fetch(base + '/verdict', { method: 'POST', body: good })).status, 415);
  const { request: rq } = await import('node:http');
  const withHost = host => new Promise((res, rej) => { const q = rq({ host: '127.0.0.1', port: server.address().port, path: '/verdict', method: 'POST', headers: { host, 'content-type': 'application/json' } }, r => { r.resume(); res(r.statusCode); }); q.on('error', rej); q.end(good); });
  assert.equal(await withHost('evil.example.com'), 403);
  assert.equal(await withHost('evil.example.com:' + server.address().port), 403);
  assert.deepEqual(readFileSync(f), before);
  // raw path traversal (fetch would normalise it)
  const { request } = await import('node:http');
  const raw = p => new Promise((res, rej) => { const q = request({ host: '127.0.0.1', port: server.address().port, path: p, method: 'GET' }, r => { r.resume(); res(r.statusCode); }); q.on('error', rej); q.end(); });
  assert.equal(await raw('/../../etc/passwd'), 404);
  assert.equal(await raw('/..%2f..%2fetc/passwd'), 404);
  assert.equal((await fetch(base + '/../../etc/passwd')).status, 404);
  assert.equal((await fetch(base + '/sites/01-one/directions.md')).status, 200);
  assert.equal((await fetch(base + '/nope.txt')).status, 404);
  assert.equal((await fetch(base + '/', { method: 'DELETE' })).status, 405);
  assert.equal(server.address().address, '127.0.0.1');
});

test('CLI: serve with bad flags exits 2', () => {
  assert.equal(run('serve').status, 2);
  assert.equal(run('serve', 'x', '--port').status, 2);
  assert.equal(run('serve', 'x', '--port', 'abc').status, 2);
});

// final-review fixes
const post = (base, body) => fetch(base + '/verdict', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const listen = async (t, dir, root) => {
  buildBoard(dir, { thinkingRoot: root });
  const server = serve(dir, { port: 0, thinkingRoot: root });
  await new Promise(r => server.listening ? r() : server.once('listening', r));
  t.after(() => server.close());
  return `http://127.0.0.1:${server.address().port}`;
};

test('serve: after a save the board is rebuilt and the row is pre-filled', async t => {
  const { dir, root } = makeBatch();
  const base = await listen(t, dir, root);
  const first = await (await fetch(base + '/')).text();
  assert.match(first, /This batch: 0 correct/);
  const r = await post(base, { n: 1, url: U1, verdict: 'wrong-pick', my_pick: 'b', note: 'my <note>' });
  assert.equal(r.status, 200);
  const html = await (await fetch(base + '/')).text();
  assert.match(html, /This batch: 0 correct, 0 wrong frame, 1 wrong pick/);
  assert.match(html, /value="wrong-pick" checked/);
  assert.match(html, /<option value="b" selected>/);
  assert.ok(html.includes('my &lt;note&gt;</textarea>'));
  assert.ok(!html.includes('value="correct" checked'));
});

test('my pick starts at (not chosen)', () => {
  const html = readFileSync(buildBoard(makeBatch().dir), 'utf8');
  assert.ok(html.includes('<option value="" selected>(not chosen)</option>'));
  assert.equal((html.match(/<option value="" selected>/g) || []).length, 1);
  assert.ok(html.indexOf('(not chosen)') < html.indexOf('<option value="a"'));
});

test('a done row prints the carry-on commands for the levels above it, escaped', () => {
  const { dir } = makeBatch();
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes(`cd ${dir} &amp;&amp; /tailor:choices --live --slug 01-one https://one.example.com/`));
  assert.ok(html.includes(`cd ${dir} &amp;&amp; /tailor:studio --slug 01-one https://one.example.com/`));
  assert.ok(!html.includes('/tailor:choices --slug'));
  const paper = readFileSync(buildBoard(makeBatch({ mode: 'think-paper' }).dir), 'utf8');
  assert.ok(paper.includes('/tailor:choices --slug 01-one'));
});

test('measured rows show the slow-phone line, join too', () => {
  const { dir } = makeBatch({ mode: 'think', edit: ({ s1 }) => {
    const d = JSON.parse(readFileSync(join(s1, 'choices.json'), 'utf8'));
    const id = d.choices[0].id;
    for (const [sub, text] of [[id, 'slow phone: div.field ran at 4 fps with motion, 15 fps with reduced motion (390x844)'], [`${id}-join`, 'slow phone: <i>join</i> 9 fps']]) {
      mkdirSync(join(s1, 'choices', 'measure', sub), { recursive: true });
      writeFileSync(join(s1, 'choices', 'measure', sub, 'result.json'), JSON.stringify(sub.endsWith('join') ? { notes: [], warnings: [text] } : { notes: ['other', text], warnings: [] }));
    }
  } });
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('Slow phone: div.field ran at 4 fps with motion, 15 fps with reduced motion (390x844)'));
  assert.ok(html.includes('Slow phone (join): &lt;i&gt;join&lt;/i&gt; 9 fps'));
});

test('the 390 still shows when present', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => {
    const id = JSON.parse(readFileSync(join(s1, 'choices.json'), 'utf8')).choices[0].id;
    mkdirSync(join(s1, 'choices', 'shots'), { recursive: true });
    writeFileSync(join(s1, 'choices', 'shots', `${id}-390-raw.png`), 'x');
  } });
  assert.ok(readFileSync(buildBoard(dir), 'utf8').includes('-390-raw.png'));
});

test('minutes add each step, not first start to last done; level is the row mode', () => {
  const { dir, s1 } = makeBatch();
  const f = join(s1, 'state.json');
  const st = JSON.parse(readFileSync(f, 'utf8'));
  let k = 0;
  for (const name of STEPS) if (st.steps[name]) {
    st.steps[name].started = new Date(Date.UTC(2026, 0, 2, k, 0)).toISOString();
    st.steps[name].done = new Date(Date.UTC(2026, 0, 2, k, 10)).toISOString();
    k += 5;
  }
  writeFileSync(f, JSON.stringify(st));
  const row = readRow(dir, { n: 1, industry: 'x', url: U1, slug: '01-one' }, 'quick');
  assert.equal(row.minutes, 10 * Object.keys(st.steps).filter(n => st.steps[n]?.started).length);
  assert.equal(row.level, 'think-quick');
});

test('the board script shows a 4xx error and does not fall back to localStorage', () => {
  const html = readFileSync(buildBoard(makeBatch().dir), 'utf8');
  assert.match(html, /r\.status >= 400 && r\.status < 500/);
  assert.match(html, /Not saved: /);
});

const editChoices = (dir, fn) => {
  const f = join(dir, 'choices.json');
  const d = JSON.parse(readFileSync(f, 'utf8'));
  fn(d);
  writeFileSync(f, JSON.stringify(d));
};

test('a slotted card shows its slot, facts, skeleton, motion idea and name swap', () => {
  const { dir } = makeBatch();
  const html = readFileSync(buildBoard(dir), 'utf8');
  const sec1 = html.split('<section').find(x => x.includes('Bike shop'));
  assert.ok(sec1.includes('Familiar'));
  assert.ok(sec1.includes('Very different'));
  assert.ok(sec1.includes("Tailor&#39;s pick"));
  assert.ok(sec1.includes('Fixes commuter bikes the same day.'));
  assert.ok(sec1.includes('Photos of bikes on the bench, taken by the owner.'));
  assert.ok(sec1.includes('rail-stage'));
  assert.ok(sec1.includes('pinned-scenes-and-scroll-stories'));
  assert.ok(sec1.includes('Name swap: pass'));
  assert.ok(sec1.includes('C draws the whole workshop'));
});

test('an unchecked card and preview faults are shown, escaped', () => {
  const { dir, s1 } = makeBatch({ edit: ({ s1 }) => editChoices(s1, d => { d.choices[1].unchecked = true; }) });
  writeFileSync(join(s1, 'choices', 'preview-check.json'), JSON.stringify({ a: ['no h1 <b>'] }));
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('Unchecked'));
  assert.ok(html.includes('no h1 &lt;b&gt;'));
  assert.ok(!html.includes('no h1 <b>'));
});

test('a thin profile is flagged on the row', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => editChoices(s1, d => { d.frame.thin_profile = 'Only two posts <i>found</i>.'; }) });
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('Thin profile'));
  assert.ok(html.includes('Only two posts &lt;i&gt;found&lt;/i&gt;.'));
});

test('the tally counts skeletons, lead studies and motion ideas, all and recommended', () => {
  const mk = (rec, sk, st, mo) => ({ recommended: rec, choices: [
    { id: 'a', axes: { skeleton: 'rail-stage', motion_idea: 'x' }, studies: ['s1'] },
    { id: 'c', axes: { skeleton: sk, motion_idea: mo }, studies: [{ name: st }] }] });
  const t = tally([mk('a', 'board', 's1', 'y'), mk('a', 'route', 's2', 'y'), { error: 'x' }]);
  assert.equal(t.skeleton.get('rail-stage'), 2);
  assert.equal(t.recSkeleton.get('rail-stage'), 2);
  assert.equal(t.skeleton.get('board'), 1);
  assert.equal(t.recSkeleton.get('board'), undefined);
  assert.equal(t.lead.get('s1'), 3);
  assert.equal(t.motion_idea.get('y'), 2);
  assert.equal(t.recLead.get('s1'), 2);
  assert.equal(t.recMotion.get('x'), 2);
  const { dir } = makeBatch();
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.indexOf('class="tally"') > 0 && html.indexOf('class="tally"') < html.indexOf('<section'));
});

test('an old two-choice row with no new fields still renders', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => {
    const d = JSON.parse(readFileSync(join(s1, 'choices.json'), 'utf8'));
    d.choices = d.choices.slice(0, 2).map(c => {
      const o = { ...c };
      for (const k of ['slot', 'starts_from', 'motion_from', 'philosophy', 'axes', 'studies']) delete o[k];
      return o;
    });
    delete d.recommend_reason; delete d.frame.thin_profile;
    writeFileSync(join(s1, 'choices.json'), JSON.stringify(d));
    rmSync(join(s1, 'facts.json'));
    rmSync(join(s1, 'choices', 'critique.md'));
  } });
  const html = readFileSync(buildBoard(dir), 'utf8');
  const body = html.split('<section').find(x => x.includes('Bike shop')).split('</section>')[0];
  assert.ok(!/undefined|null|NaN/.test(body), (body.match(/.{30}(undefined|null|NaN).{30}/) || [])[0]);
  assert.ok(html.includes('The repair ticket'));
});

test('the tally reads lead studies the way choices.mjs does: paths and names count as one study', () => {
  const t = tally([{ recommended: 'a', choices: [
    { id: 'a', axes: { skeleton: 'board' }, studies: ['playbook/studies/s16-repair-ticket.md'] },
    { id: 'b', axes: { skeleton: 'route' }, studies: [{ file: 's16-repair-ticket.md' }] },
    { id: 'c', axes: { skeleton: 'scene' }, studies: ['s16'] }] }]);
  assert.equal(t.lead.get('s16'), 3);
  assert.equal(t.recLead.get('s16'), 1);
  assert.equal(t.lead.size, 1);
});

test('an unchecked card shows no name-swap line: the critic\'s section was for the card it replaced', () => {
  const { dir } = makeBatch({ edit: ({ s1 }) => editChoices(s1, d => { d.choices[1].unchecked = true; }) });
  const html = readFileSync(buildBoard(dir), 'utf8');
  const card = id => html.split(`<article class="card" id="r1-${id}">`)[1].split('</article>')[0];
  assert.ok(card('a').includes('Name swap: pass'));
  assert.ok(!card('b').includes('Name swap'), card('b'));
});

test('a row links industry.md when the run wrote one', () => {
  const { dir, s1 } = makeBatch();
  assert.ok(!readFileSync(buildBoard(dir), 'utf8').includes('industry.md'));
  writeFileSync(join(s1, 'industry.md'), '# Bike shops\n');
  const html = readFileSync(buildBoard(dir), 'utf8');
  assert.ok(html.includes('href="sites/01-one/industry.md"'));
});

test('a run stops at present when single, at export when it has a format', () => {
  for (const [format, want] of [['single', 'present'], ['astro', 'export']]) {
    const { dir } = makeBatch();
    const site = join(dir, 'sites', '03-fresh');
    setFormat(site, format);
    for (const st of STEPS.slice(0, STEPS.indexOf('review') + 1)) markDone(site, st, st === 'plan' ? { sections: 2 } : undefined);
    const r = readRow(dir, { n: 2, industry: 'Dentist', url: 'https://two.example.com/', slug: '03-fresh' });
    assert.equal(r.stoppedAt, want, format);
  }
});
