// Batch board for think-only runs: many sites, one folder, one page to compare them.
//
//   node engine/tools/board.mjs init <list.md> <thinking-root> [--level paper|quick|think]
//                                                   make <thinking-root>/<YYYY-MM-DD>-<n>/batch.json, print the folder
//   node engine/tools/board.mjs build <batch-folder>   write <batch-folder>/index.html, the verdict board
//   node engine/tools/board.mjs serve <batch-folder> [--port N]
//                                                   serve the board on 127.0.0.1 (default port 4174); it saves the owner's verdicts to <thinking-root>/verdicts.json
//
// The list is a markdown table with columns `#`, `Industry` and a URL column (header contains "url"),
// found by header name in any order. A row is a table row whose `#` cell is a number; other markdown is ignored.
// A row with no URL goes to `skipped`.
import { isMain } from './lib/cli.mjs';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, renameSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, dirname, basename, resolve, sep, extname } from 'node:path';
import { readState, modeOf, STEPS, LAST_STEP, isDone } from './state.mjs';
import { frameProblems, critiqueCards, leadOf, shownChoices } from './choices.mjs';
import { loadFacts } from './lib/facts.mjs';

export const LEVELS = ['paper', 'quick', 'think'];

const cells = line => {
  let t = line.trim();
  if (t.startsWith('|')) t = t.slice(1);
  if (t.endsWith('|')) t = t.slice(0, -1);
  return t.split('|').map(c => c.trim());
};
const isRow = line => line.trim().startsWith('|');

function urlOf(cell) {
  const m = cell.match(/\]\(\s*<?(https?:\/\/[^)\s>]+)/i) || cell.match(/<(https?:\/\/[^>\s]+)>/i) || cell.match(/(https?:\/\/[^\s)>\]|]+)/i);
  return m ? m[1] : '';
}

export function parseList(markdown) {
  const rows = [], skipped = [];
  const lines = markdown.split(/\r?\n/);
  let cols = null;
  for (const line of lines) {
    if (!isRow(line)) { cols = null; continue; }
    const c = cells(line);
    if (!cols) {
      const low = c.map(x => x.toLowerCase().replace(/[*`]/g, '').trim());
      const n = low.indexOf('#'), industry = low.indexOf('industry'), url = low.findIndex(x => x.includes('url'));
      if (n >= 0 && industry >= 0 && url >= 0) cols = { n, industry, url };
      continue;
    }
    if (/^[\s:|-]+$/.test(line)) continue;
    const num = (c[cols.n] || '').replace(/[*`]/g, '').trim();
    if (!/^\d+$/.test(num)) continue;
    const industry = (c[cols.industry] || '').replace(/\*+|`/g, '').trim();
    const url = urlOf(c[cols.url] || '');
    if (url) rows.push({ n: Number(num), industry, url });
    else skipped.push({ n: Number(num), industry });
  }
  return { rows, skipped };
}

export function slugFor(n, url) {
  let host = '';
  try { host = new URL(url).hostname; } catch { host = String(url).replace(/^https?:\/\//, '').split('/')[0]; }
  const labels = host.toLowerCase().replace(/^www\./, '').split('.').filter(Boolean);
  if (labels.length > 1) {
    const last = labels.pop();
    if (last.length === 2 && labels.length > 1 && (labels.at(-1) === 'co' || labels.at(-1) === 'com')) labels.pop();
  }
  const prefix = String(n).padStart(2, '0') + '-';
  const name = labels.join('-').replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return prefix + (name.slice(0, 39 - prefix.length).replace(/-$/, '') || 'site');
}

const ymd = d => d.toISOString().slice(0, 10);

export function initBatch(listPath, thinkingRoot, { level = 'quick', today = new Date() } = {}) {
  if (!LEVELS.includes(level)) throw new Error(`unknown level "${level}" (use ${LEVELS.join(', ')})`);
  const { rows, skipped } = parseList(readFileSync(listPath, 'utf8'));
  if (!rows.length) throw new Error('no rows with #, Industry and Site URL found');
  const seen = new Set();
  for (const r of rows.concat(skipped)) {
    if (seen.has(r.n)) throw new Error(`duplicate # ${r.n} in the list`);
    seen.add(r.n);
  }
  const day = ymd(today);
  let max = 0;
  if (existsSync(thinkingRoot)) {
    for (const name of readdirSync(thinkingRoot)) {
      const m = name.match(/^(\d{4}-\d{2}-\d{2})-(\d+)$/);
      if (m && m[1] === day) max = Math.max(max, Number(m[2]));
    }
  }
  const dir = join(thinkingRoot, `${day}-${max + 1}`);
  mkdirSync(dir, { recursive: true });
  const batch = { created: today.toISOString(), level, rows: rows.map(r => ({ ...r, slug: slugFor(r.n, r.url) })), skipped };
  writeFileSync(join(dir, 'batch.json'), JSON.stringify(batch, null, 2) + '\n');
  return dir;
}

// ---- build: one page, every site's design thinking, a verdict form per row. Read-only on the site folders. ----
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const readJson = f => JSON.parse(readFileSync(f, 'utf8'));

export function readVerdicts(thinkingRoot) {
  const f = join(thinkingRoot, 'verdicts.json');
  if (!existsSync(f)) return {};
  let v;
  try { v = readJson(f); } catch (e) { throw new Error(`${f} is unreadable (${e.message})`); }
  if (!isObj(v)) throw new Error(`${f} must hold a JSON object keyed "<row #>|<url>"`);
  return v;
}

export function readRow(batchDir, row, level = 'quick') {
  const view = { n: row.n, industry: row.industry, url: row.url, slug: row.slug, level, status: 'stopped', stoppedAt: 'collect' };
  const site = join(batchDir, 'sites', row.slug);
  if (!existsSync(site)) return view;
  try {
    const mode = modeOf(site), state = readState(site), steps = state.steps;
    const last = LAST_STEP[mode];
    if (steps[last]?.done) { view.status = 'done'; delete view.stoppedAt; }
    else view.stoppedAt = STEPS.find(st => !isDone(state, st));
    const t = x => Date.parse(x);
    let ms = 0, any = false;
    for (const st of STEPS) {
      const a = t(steps[st]?.started), b = t(steps[st]?.done);
      if (Number.isFinite(a) && Number.isFinite(b) && b >= a) { ms += b - a; any = true; }
    }
    if (any) view.minutes = Math.round(ms / 60000);
    view.mode = mode;
    view.level = mode;
    view.notMeasured = mode === 'think-paper' || mode === 'think-quick' || steps.options?.detail?.measured === false;
    const cf = join(site, 'choices.json');
    if (existsSync(cf)) {
      const d = readJson(cf);
      if (isObj(d.frame)) view.frame = d.frame;
      if (Array.isArray(d.choices)) view.choices = shownChoices(d);   // a five-card run shows its shortlist
      for (const c of view.choices || []) {
        const found = [];
        for (const [label, id] of [['', c.id], ['join', `${c.id}-join`]]) {
          const rf = join(site, 'choices', 'measure', String(id), 'result.json');
          if (!existsSync(rf)) continue;
          try {
            const r = readJson(rf);
            const line = [...(Array.isArray(r.notes) ? r.notes : []), ...(Array.isArray(r.warnings) ? r.warnings : [])]
              .find(x => typeof x === 'string' && x.startsWith('slow phone:'));
            if (line) found.push({ label, text: line.replace(/^slow phone:\s*/, '') });
          } catch { /* an unreadable result is just not shown */ }
        }
        if (found.length) c.slowPhone = found;
      }
      view.recommended = d.recommended;
      view.why_these = d.why_these;
      if (typeof d.recommend_reason === 'string') view.recommend_reason = d.recommend_reason;
      if (typeof d.frame?.thin_profile === 'string' && d.frame.thin_profile) view.thin_profile = d.frame.thin_profile;
      let factText = new Map();
      try { for (const f of loadFacts(site).facts) factText.set(f.id, f.text); } catch { /* no facts.json: fact ids show as ids */ }
      let swaps = new Map();
      try { swaps = critiqueCards(readFileSync(join(site, 'choices', 'critique.md'), 'utf8')); } catch { /* no critique yet */ }
      let faults = {};
      try { const pc = readJson(join(site, 'choices', 'preview-check.json')); if (isObj(pc)) faults = pc; } catch { /* absent or unreadable */ }
      for (const c of view.choices || []) {
        const ids = [...(Array.isArray(c.starts_from) ? c.starts_from : []), ...(typeof c.motion_from === 'string' ? [c.motion_from] : [])];
        c.factText = Object.fromEntries(ids.map(i => [i, factText.get(i) ?? i]));
        c.swap = swaps.get(String(c.id).toLowerCase()) ?? null;
        c.previewFaults = Array.isArray(faults[c.id]) ? faults[c.id].filter(x => typeof x === 'string') : [];
      }
    }
  } catch (e) {
    view.error = e.message;
  }
  return view;
}

const CSS = `
:root { --bg:#f6f6f4; --ink:#16171a; --dim:#55575e; --line:#d9d9d4; --act:#16171a; --on-act:#ffffff; }
* { box-sizing:border-box; }
body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.5 system-ui, sans-serif; }
main { max-width:1200px; margin:0 auto; padding:2rem 1.25rem 4rem; }
h1 { font-size:1.6rem; margin:0 0 .25rem; } h2 { font-size:1.3rem; margin:0 0 .25rem; } h3 { font-size:1.1rem; margin:0 0 .4rem; }
.lede, .meta, small { color:var(--dim); } .meta { margin:0 0 .75rem; }
section.row { padding:2rem 0; border-top:1px solid var(--line); }
.summary { margin:0 0 1.5rem; padding:0 0 1rem; }
.grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(17rem, 1fr)); gap:1.25rem; margin:1rem 0; }
.card { border:1px solid var(--line); border-radius:8px; padding:1rem; background:#fff; } .card img.phone { max-width:12rem; } .card img { width:100%; height:auto; display:block; border:1px solid var(--line); margin-bottom:.6rem; }
.rec { font-size:.8rem; font-weight:600; border:1px solid var(--ink); border-radius:99px; padding:.1rem .55rem; vertical-align:middle; }
dl { display:grid; grid-template-columns:auto 1fr; gap:.25rem 1rem; margin:.5rem 0; } dt { color:var(--dim); } dd { margin:0; }
.sw { display:inline-block; width:1rem; height:1rem; border-radius:3px; border:1px solid var(--line); vertical-align:-3px; margin-right:.2rem; }
.slot, .unchecked { font-size:.8rem; border:1px solid var(--line); border-radius:99px; padding:.1rem .55rem; vertical-align:middle; } .unchecked { border-color:var(--ink); font-weight:600; }
.swap, .faults { font-size:.9rem; margin:.3rem 0; } .faults { color:#8a1c1c; padding-left:1.1rem; }
.tally table { border-collapse:collapse; margin:.5rem 0 1rem; } .tally caption { text-align:left; font-weight:600; } .tally th, .tally td { text-align:left; padding:.15rem .9rem .15rem 0; }
.thin { font-weight:600; }
.last { font-weight:600; } .stopped { color:var(--dim); }
form.verdict { margin:1rem 0 0; display:grid; gap:.6rem; max-width:40rem; }
form.verdict label { margin-right:1rem; } textarea, select { font:inherit; width:100%; padding:.4rem; }
a { color:inherit; text-underline-offset:3px; }
button { font:inherit; font-weight:600; min-height:44px; padding:.6rem 1.2rem; border:0; border-radius:8px; background:var(--act); color:var(--on-act); cursor:pointer; }
button:active { transform:scale(.97); } :focus-visible { outline:3px solid var(--ink); outline-offset:3px; }
.st { font-family:ui-monospace, monospace; font-size:.9rem; min-height:1.4em; }
@media (prefers-reduced-motion: reduce) { button:active { transform:none; } }`;

const SCRIPT = `
const BATCH = __BATCH__;
const KEY = 'tailor-verdicts';
const stored = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
document.querySelectorAll('button[data-row]').forEach(btn => btn.addEventListener('click', async () => {
  const n = Number(btn.dataset.row), form = btn.closest('form'), out = form.querySelector('[role=status]');
  const verdict = (form.querySelector('input[type=radio]:checked') || {}).value;
  if (!verdict) { out.textContent = 'Pick correct, wrong-frame or wrong-pick first.'; return; }
  const body = { batch: BATCH, n, url: form.dataset.url, verdict, my_pick: form.querySelector('select').value, note: form.querySelector('textarea').value };
  try {
    const r = await fetch('/verdict', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if (r.status >= 400 && r.status < 500) {
      let msg = ''; try { msg = (await r.json()).error; } catch { /* not JSON */ }
      out.textContent = 'Not saved: ' + (msg || 'the server refused it (' + r.status + ')');
      return;
    }
    if (!r.ok) throw new Error('server error');
    out.textContent = 'Saved.';
  } catch {
    try {
      localStorage.setItem(KEY, JSON.stringify(stored().concat(body)));
      out.textContent = 'Not saved to the server: kept in this browser. Use Export to download.';
    } catch { out.textContent = 'Not saved: no server and this browser would not keep it.'; }
  }
}));
document.getElementById('export').addEventListener('click', () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(stored(), null, 2)], { type: 'application/json' }));
  a.download = 'tailor-verdicts.json'; a.click();
});`;

const SLOT_LABEL = { familiar: 'Familiar', different: 'Very different', pick: "Tailor's pick" };
const leadStudy = c => {
  const s = Array.isArray(c.studies) && c.studies.length ? c.studies[0] : '';
  return isObj(s) ? (s.name ?? s.title ?? s.file ?? '') : (typeof s === 'string' ? s : '');
};

// Counts across all rows' cards, and across recommended cards only (rec*). Lead studies are read as the
// directions log reads them (choices.mjs leadOf), so a path and an sNN id count as one study.
export function tally(views) {
  const t = { skeleton: new Map(), lead: new Map(), motion_idea: new Map(), recSkeleton: new Map(), recLead: new Map(), recMotion: new Map() };
  const bump = (m, k) => { if (k) m.set(k, (m.get(k) || 0) + 1); };
  for (const v of views) for (const c of v.choices || []) {
    const ax = isObj(c.axes) ? c.axes : {};
    const sk = typeof ax.skeleton === 'string' ? ax.skeleton : '', mo = typeof ax.motion_idea === 'string' ? ax.motion_idea : '';
    const ld = leadOf(c) === 'none' ? '' : leadOf(c);
    bump(t.skeleton, sk); bump(t.lead, ld); bump(t.motion_idea, mo);
    if (c.id === v.recommended) { bump(t.recSkeleton, sk); bump(t.recLead, ld); bump(t.recMotion, mo); }
  }
  return t;
}
const tallyTable = (title, all, rec) => {
  const keys = [...all.keys()].sort((a, b) => all.get(b) - all.get(a) || a.localeCompare(b));
  if (!keys.length) return '';
  return `<table><caption>${esc(title)}</caption><thead><tr><th scope="col">Value</th><th scope="col">All cards</th><th scope="col">Recommended</th></tr></thead><tbody>${
    keys.map(k => `<tr><td>${esc(k)}</td><td>${all.get(k)}</td><td>${rec.get(k) || 0}</td></tr>`).join('')}</tbody></table>`;
};

function choiceCard(c, row, view, batchDir) {
  const base = `sites/${esc(row.slug)}/choices/shots/${esc(c.id)}-1440.png`;
  const paper = view.mode === 'think-paper';
  const still = !paper && existsSync(join(batchDir, 'sites', row.slug, 'choices', 'shots', `${c.id}-1440.png`))
    ? `<img src="${base}" alt="${esc(c.name)} first viewport, desktop" width="1440" height="900" loading="lazy">` : '';
  const sw = isObj(c.colors) ? Object.entries(c.colors).filter(([, v]) => /^#[0-9a-f]{6}$/i.test(String(v)))
    .map(([k, v]) => `<span class="sw" style="background:${esc(v)}" title="${esc(k)} ${esc(v)}"></span>`).join('') : '';
  const list = a => Array.isArray(a) ? a.map(esc).join(', ') : '';
  const study = leadStudy(c);
  const ft = id => esc(c.factText?.[id] ?? id);
  const starts = Array.isArray(c.starts_from) && c.starts_from.length ? c.starts_from.map(ft).join('<br>') : '';
  const motionFrom = typeof c.motion_from === 'string' && c.motion_from ? ft(c.motion_from) : '';
  const ax = isObj(c.axes) ? c.axes : {};
  const skel = [ax.skeleton, ax.motion_idea].filter(x => typeof x === 'string' && x).map(esc).join(' · ');
  // an unchecked card replaced the one the critic saw, so the critic's line is not about it
  const swapLine = c.unchecked !== true && c.swap && c.swap.swap ? `Name swap: ${esc(c.swap.swap)}${c.swap.verdict === 'replace' ? ' · Verdict: replace' : ''}` : '';
  const faults = Array.isArray(c.previewFaults) && c.previewFaults.length
    ? `<ul class="faults">${c.previewFaults.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  const slow = Array.isArray(c.slowPhone) && c.slowPhone.length
    ? c.slowPhone.map(x => `<br><small>Slow phone${x.label ? ` (${esc(x.label)})` : ''}: ${esc(x.text)}</small>`).join('')
    : (view.notMeasured ? ' <small>(Slow phone: not measured)</small>' : '');
  const risk = esc(c.risk) + slow;
  const raw = join(batchDir, 'sites', row.slug, 'choices', 'shots', `${c.id}-390-raw.png`);
  const phone = !paper && existsSync(raw)
    ? `<img src="sites/${esc(row.slug)}/choices/shots/${esc(c.id)}-390-raw.png" class="phone" alt="${esc(c.name)} first viewport, phone" width="500" height="844" loading="lazy">` : '';
  return `<article class="card" id="r${row.n}-${esc(c.id)}">${still}${phone}
<h3>${esc(c.name)} ${c.id === view.recommended ? '<span class="rec">Recommended</span>' : ''}${SLOT_LABEL[c.slot] ? ` <span class="slot">${esc(SLOT_LABEL[c.slot])}</span>` : ''}${c.unchecked === true ? ' <span class="unchecked">Unchecked</span>' : ''}</h3>
<p>${esc(c.thesis)}</p>
${c.philosophy ? `<p><em>${esc(c.philosophy)}</em></p>` : ''}${swapLine ? `<p class="swap">${swapLine}</p>` : ''}${faults}
<dl>${starts ? `<dt>Starts from</dt><dd>${starts}</dd>` : ''}${motionFrom ? `<dt>Motion from</dt><dd>${motionFrom}</dd>` : ''}${skel ? `<dt>Skeleton · motion idea</dt><dd>${skel}</dd>` : ''}<dt>Family</dt><dd>${esc(c.family)}</dd><dt>Styles</dt><dd>${list(c.styles)}</dd>
<dt>Motion</dt><dd>${list(c.motion_files)} <small>(dial ${esc(isObj(c.dials) ? c.dials.motion : '')}/10)</small></dd>
${study ? `<dt>Lead study</dt><dd>${esc(study)}</dd>` : ''}
<dt>Colours</dt><dd>${sw}${paper ? ' <small>draft colours</small>' : ''}</dd>
<dt>Risk</dt><dd>${risk}</dd></dl></article>`;
}

// the command that runs each level: the choices-only levels are /madewithtailor:choices, the build is /madewithtailor:studio
const COMMANDS = { 'think-paper': '/madewithtailor:choices --paper', 'think-quick': '/madewithtailor:choices', think: '/madewithtailor:choices --live', full: '/madewithtailor:studio' };
const shq = v => /^[A-Za-z0-9_\/.:@%+=,-]+$/.test(v) ? v : `'${String(v).replace(/'/g, `'\\''`)}'`;
// the commands that carry a row on from where it stopped: one per level above its own
export function carryOn(mode, batchDir, row) {
  const order = ['think-paper', 'think-quick', 'think', 'full'];
  return order.slice(order.indexOf(mode) + 1).map(m =>
    `cd ${shq(batchDir)} && ${COMMANDS[m]} --slug ${shq(row.slug)} ${shq(row.url)}`);
}

function rowSection(row, view, last, batchDir, own) {
  const head = `<h2>#${esc(row.n)} ${esc(row.industry)}</h2>
<p class="meta"><a href="${esc(row.url)}">${esc(row.url)}</a> · ${esc(view.level)}${view.minutes != null ? ` · ${view.minutes} min` : ''}</p>`;
  const lastLine = last ? `<p class="last">Last time: ${esc(last.verdict)}${last.my_pick ? `, my pick ${esc(last.my_pick)}` : ''}${last.note ? `. ${esc(last.note)}` : ''} <small>(${esc(last.batch)})</small></p>` : '';
  if (view.error) return `<section class="row" id="row-${esc(row.n)}">${head}<p class="stopped">unreadable: ${esc(view.error)}</p>${lastLine}</section>`;
  if (view.status === 'stopped' && !view.choices) return `<section class="row" id="row-${esc(row.n)}">${head}<p class="stopped">stopped at ${esc(view.stoppedAt)}</p>${lastLine}</section>`;
  const f = view.frame;
  const frame = f ? `<dl><dt>Site type</dt><dd>${esc(f.site_type)}</dd><dt>Goal</dt><dd>${esc(f.goal)}</dd>
<dt>Visitors</dt><dd>${(Array.isArray(f.visitors) ? f.visitors : []).map(v => `${esc(isObj(v) ? v.who : v)}: ${esc(isObj(v) ? v.question : '')}`).join('<br>')}</dd>
${Array.isArray(f.assumptions) && f.assumptions.length ? `<dt>Assumptions</dt><dd>${f.assumptions.map(esc).join('<br>')}</dd>` : ''}</dl>` : '<p class="stopped">no frame yet</p>';
  const gaps = frameProblems(view.frame);
  const gapLine = gaps.length ? `<p class="meta"><small>frame gaps: ${gaps.map(esc).join('; ')}</small></p>` : '';
  const stopped = view.status === 'stopped' ? `<p class="stopped">stopped at ${esc(view.stoppedAt)}</p>` : '';
  const cards = (view.choices || []).map(c => choiceCard(c, row, view, batchDir)).join('');
  const pickNow = own?.my_pick ?? '';
  const sel = v => pickNow === v ? ' selected' : '';
  const opts = `<option value=""${sel('')}>(not chosen)</option>` + (view.choices || []).map(c => `<option value="${esc(c.id)}"${sel(c.id)}>${esc(c.id)}: ${esc(c.name)}</option>`).join('') + `<option value="none"${sel('none')}>none</option>`;
  const chk = v => own?.verdict === v ? ' checked' : '';
  const carry = view.mode && view.status === 'done' ? carryOn(view.mode, batchDir, row) : [];
  const carryHtml = carry.length ? `<p class="meta"><small>Carry on:</small></p><ul>${carry.map(x => `<li><code>${esc(x)}</code></li>`).join('')}</ul>` : '';
  const s = `sites/${esc(row.slug)}`;
  return `<section class="row" id="row-${esc(row.n)}">${head}${stopped}${lastLine}${frame}${view.thin_profile ? `<p class="thin">Thin profile: ${esc(view.thin_profile)}</p>` : ''}${gapLine}
<div class="grid">${cards}</div>
${view.recommend_reason ? `<p><strong>Why the pick:</strong> ${esc(view.recommend_reason)}</p>` : ''}${view.why_these ? `<p>${esc(view.why_these)}</p>` : ''}
<p><a href="${s}/choices/index.html">Open the choices page</a> · <a href="${s}/directions.md">directions.md</a>${existsSync(join(batchDir, 'sites', row.slug, 'industry.md')) ? ` · <a href="${s}/industry.md">industry.md</a> (playbook candidate)` : ''}</p>
${carryHtml}
<form class="verdict" data-url="${esc(row.url)}" onsubmit="return false"><fieldset><legend>Verdict for #${esc(row.n)}</legend>
<label><input type="radio" name="v${esc(row.n)}" value="correct"${chk('correct')}> correct</label><label><input type="radio" name="v${esc(row.n)}" value="wrong-frame"${chk('wrong-frame')}> wrong-frame</label><label><input type="radio" name="v${esc(row.n)}" value="wrong-pick"${chk('wrong-pick')}> wrong-pick</label></fieldset>
<label>My pick <select>${opts}</select></label>
<label>Note <textarea rows="2">${esc(own?.note ?? '')}</textarea></label>
<div><button type="button" data-row="${esc(row.n)}">Save</button></div><p class="st" role="status" aria-live="polite"></p></form></section>`;
}

export function buildBoard(batchDir, { thinkingRoot = dirname(batchDir) } = {}) {
  const batch = readJson(join(batchDir, 'batch.json'));
  batchDir = resolve(batchDir);
  const name = basename(batchDir);
  const verdicts = readVerdicts(thinkingRoot);
  const rows = [...batch.rows].sort((a, b) => a.n - b.n);
  const counts = { correct: 0, 'wrong-frame': 0, 'wrong-pick': 0, none: 0 };
  const mine = { correct: 0, 'wrong-frame': 0, 'wrong-pick': 0, none: 0 };
  const changed = [];
  const views = [];
  const sections = rows.map(row => {
    const view = readRow(batchDir, row, batch.level);
    views.push(view);
    const earlier = (Array.isArray(verdicts[`${row.n}|${row.url}`]) ? verdicts[`${row.n}|${row.url}`] : []).filter(e => isObj(e) && e.batch !== name);
    const last = earlier.at(-1);
    const own = (Array.isArray(verdicts[`${row.n}|${row.url}`]) ? verdicts[`${row.n}|${row.url}`] : []).filter(e => isObj(e) && e.batch === name).at(-1);
    mine[own && Object.hasOwn(mine, own.verdict) ? own.verdict : 'none']++;
    counts[last && Object.hasOwn(counts, last.verdict) ? last.verdict : 'none']++;
    if (last?.verdict === 'correct' && view.choices) {
      const rec = view.choices.find(c => c.id === view.recommended);
      const diffs = [];
      if (last.family != null && rec?.family !== last.family) diffs.push(`family ${last.family} to ${rec?.family ?? 'none'}`);
      if (last.site_type != null && view.frame?.site_type !== last.site_type) diffs.push(`site type ${last.site_type} to ${view.frame?.site_type ?? 'none'}`);
      if (diffs.length) changed.push(`<li><a href="#row-${esc(row.n)}">#${esc(row.n)} ${esc(row.industry)}</a>: ${esc(diffs.join('; '))}</li>`);
    }
    return rowSection(row, view, last, batchDir, own);
  });
  const summary = `<div class="summary"><p><strong>${counts.correct} correct, ${counts['wrong-frame']} wrong frame, ${counts['wrong-pick']} wrong pick, ${counts.none} no verdict</strong> <small>(latest verdict from earlier batches)</small></p>
<p><strong>This batch: ${mine.correct} correct, ${mine['wrong-frame']} wrong frame, ${mine['wrong-pick']} wrong pick, ${mine.none} not yet marked</strong></p>
${changed.length ? `<h3>Changed since marked correct</h3><ul>${changed.join('')}</ul>` : ''}</div>`;
  const tl = tally(views);
  const tables = [tallyTable('Skeletons', tl.skeleton, tl.recSkeleton), tallyTable('Lead studies', tl.lead, tl.recLead), tallyTable('Motion ideas', tl.motion_idea, tl.recMotion)].join('');
  const tallyHtml = tables ? `<div class="tally"><h2>Tally</h2>${tables}</div>` : '';
  const batchJs = JSON.stringify(name).replace(/</g, '\\u003c');
  const page = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Board: ${esc(name)}</title><style>${CSS}</style></head>
<body><main><h1>Board ${esc(name)}</h1>
<p class="lede">${rows.length} sites, level ${esc(batch.level)}. Read the thinking, then record whether the frame and the pick were right.</p>
${summary}
${tallyHtml}
${sections.join('\n')}
<p><button type="button" id="export">Export stored verdicts</button></p>
</main><script>${SCRIPT.replace('__BATCH__', () => batchJs)}</script></body></html>
`;
  const out = join(batchDir, 'index.html');
  writeFileSync(out, page);
  return out;
}


// ---- serve: the board on 127.0.0.1, and the one write it makes: the owner's verdicts. ----
const VERDICTS = ['correct', 'wrong-frame', 'wrong-pick'];

export function saveVerdict(batchDir, thinkingRoot, body) {
  if (!isObj(body)) return { ok: false, error: 'body must be a JSON object' };
  const { n, url, verdict } = body;
  if (!VERDICTS.includes(verdict)) return { ok: false, error: `verdict must be one of ${VERDICTS.join(', ')}` };
  const note = body.note ?? '';
  if (typeof note !== 'string') return { ok: false, error: 'note must be a string' };
  if (note.length > 4000) return { ok: false, error: 'note is longer than 4000 characters' };
  let batch;
  try { batch = readJson(join(batchDir, 'batch.json')); } catch (e) { return { ok: false, error: `batch.json is unreadable (${e.message})` }; }
  const row = (batch.rows || []).find(r => r.n === n);
  if (!row) return { ok: false, error: `no row ${n} in this batch` };
  if (row.url !== url) return { ok: false, error: `url does not match row ${n}` };
  const view = readRow(batchDir, row, batch.level);
  const pick = body.my_pick ?? '';
  if (typeof pick !== 'string') return { ok: false, error: 'my_pick must be a string' };
  if (pick !== '' && pick !== 'none' && !(view.choices || []).some(c => c.id === pick)) return { ok: false, error: `my_pick "${pick}" is not a choice of row ${n}` };
  let verdicts;
  try { verdicts = readVerdicts(thinkingRoot); } catch (e) { return { ok: false, error: e.message }; }
  const rec = (view.choices || []).find(c => c.id === view.recommended);
  const entry = {
    batch: basename(resolve(batchDir)), verdict, my_pick: pick, note,
    recommended: view.recommended ?? null,
    site_type: view.frame?.site_type ?? null,
    family: rec?.family ?? null,
    at: new Date().toISOString(),
  };
  const key = `${n}|${url}`;
  verdicts[key] = [...(Array.isArray(verdicts[key]) ? verdicts[key] : []), entry];
  try {
    const f = join(thinkingRoot, 'verdicts.json');
    writeFileSync(f + '.tmp', JSON.stringify(verdicts, null, 2) + '\n');
    renameSync(f + '.tmp', f);
  } catch (e) { return { ok: false, error: `could not write verdicts.json (${e.message})` }; }
  return { ok: true, entry };
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm' };

export function serve(batchDir, { port = 4174, thinkingRoot } = {}) {
  batchDir = resolve(batchDir);
  thinkingRoot = resolve(thinkingRoot ?? dirname(batchDir));
  const roots = [batchDir, thinkingRoot];
  const send = (res, code, type, data) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(data); };
  const json = (res, code, obj) => send(res, code, 'application/json', JSON.stringify(obj));
  const server = createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'POST') return send(res, 405, 'text/plain', 'method not allowed');
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return send(res, 404, 'text/plain', 'not found'); }
    if (req.method === 'POST') {
      if (path !== '/verdict') return send(res, 404, 'text/plain', 'not found');
      const host = req.headers.host || '';
      const myPort = server.address()?.port;
      if (host !== `127.0.0.1:${myPort}` && host !== `localhost:${myPort}`) return json(res, 403, { ok: false, error: 'wrong Host header' });
      if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return json(res, 415, { ok: false, error: 'Content-Type must be application/json' });
      let size = 0, over = false;
      const chunks = [];
      req.on('error', () => {});
      req.on('data', c => {
        if (over) return;
        size += c.length;
        if (size > 65536) {
          over = true; chunks.length = 0;
          res.writeHead(413, { 'content-type': 'application/json', connection: 'close' });
          res.end(JSON.stringify({ ok: false, error: 'body is over 64 KB' }), () => req.destroy());
        } else chunks.push(c);
      });
      req.on('end', () => {
        if (over) return;
        let body;
        try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return json(res, 400, { ok: false, error: 'body is not valid JSON' }); }
        const r = saveVerdict(batchDir, thinkingRoot, body);
        if (r.ok) { try { buildBoard(batchDir, { thinkingRoot }); } catch { /* the verdict is saved; the board refreshes next build */ } }
        json(res, r.ok ? 200 : 400, r);
      });
      return;
    }
    if (path === '/') path = '/index.html';
    if (path.includes('\0')) return send(res, 404, 'text/plain', 'not found');
    for (const root of roots) {
      const file = resolve(root, '.' + path);
      if (!file.startsWith(root + sep)) continue;
      try {
        if (!statSync(file).isFile()) continue;
        return send(res, 200, TYPES[extname(file).toLowerCase()] || 'application/octet-stream', readFileSync(file));
      } catch { /* try the next root */ }
    }
    send(res, 404, 'text/plain', 'not found');
  });
  server.listen(port, '127.0.0.1');
  return server;
}

function main(argv) {
  const [cmd, ...rest] = argv;
  const usage = 'usage: board.mjs init <list.md> <thinking-root> [--level paper|quick|think]';
  const flags = {}, pos = [];
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a === '--level') {
      const v = rest[++i];
      if (v === undefined || v.startsWith('--')) { console.error(`--level needs a value\n${usage}`); return 2; }
      flags.level = v;
    } else if (a.startsWith('--level=')) flags.level = a.slice(8);
    else if (a === '--port') {
      const v = rest[++i];
      if (v === undefined || v.startsWith('--')) { console.error('--port needs a value'); return 2; }
      flags.port = v;
    } else if (a.startsWith('--port=')) flags.port = a.slice(7);
    else if (a.startsWith('--')) { console.error(`unknown flag ${a}\n${usage}`); return 2; }
    else pos.push(a);
  }
  const usageBuild = 'usage: board.mjs build <batch-folder>';
  if (cmd === 'build') {
    if (pos.length !== 1 || Object.keys(flags).length) { console.error(usageBuild); return 2; }
    try { console.log(buildBoard(pos[0])); return 0; } catch (e) { console.error(e.message); return 1; }
  }
  if (cmd === 'serve') {
    const usageServe = 'usage: board.mjs serve <batch-folder> [--port N]';
    const port = flags.port === undefined ? 4174 : Number(flags.port);
    if (pos.length !== 1 || flags.level !== undefined || !/^\d+$/.test(String(flags.port ?? '0')) || port > 65535) { console.error(usageServe); return 2; }
    try { buildBoard(pos[0]); } catch (e) { console.error(e.message); return 1; }
    const server = serve(pos[0], { port });
    server.on('error', e => { console.error(e.message); process.exit(1); });
    server.on('listening', () => console.log(`http://127.0.0.1:${server.address().port}/`));
    return null;
  }
  if (cmd !== 'init' || pos.length < 2) { console.error(usage); return 2; }
  try {
    const dir = initBatch(pos[0], pos[1], flags.level ? { level: flags.level } : {});
    console.log(dir);
    const { skipped } = JSON.parse(readFileSync(join(dir, 'batch.json'), 'utf8'));
    if (skipped.length) console.error(`skipped ${skipped.length}: ${skipped.map(r => '#' + r.n).join(', ')}`);
    return 0;
  } catch (e) {
    console.error(e.message);
    return 1;
  }
}

if (isMain(import.meta.url, process.argv[1])) { const code = main(process.argv.slice(2)); if (code !== null) process.exit(code); }
