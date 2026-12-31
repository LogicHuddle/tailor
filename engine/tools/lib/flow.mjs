// Flow arithmetic: pure functions, no browser. check.mjs feeds them frames and section boxes.
// RESIDUAL_MIN (mean RGB change, 0-255, per quarter-viewport step at quarter scale, each row the smaller of the
// shifted and unshifted comparison) set from check.mjs's fixtures and one real build: still pages (flow-hard-join,
// flow-glide, and flow-ambient once rows that move at rest are left out) measure 0.00 at every step; flow-sticky (a
// sticky nav and a held pin) 0.00-1.32, the 1.32 where the pin starts and stops holding; a real build with a sticky
// nav and a pinned scene 0.00-1.02 on its still stretches. Moves measure 2.73-21.7 per step on flow-designed (3.8-19.3
// in the band at a moving join) and 2.27-14.2 on the real build's scrubbed scene. 2 sits above every still reading
// and below the smallest real move.
// THREAD_MIN: a thin line drawn by the scroll barely moves the frame (a 2px accent line down a real dark page read
// 0.02-0.07, dead scroll), and no pixel rule over the frame or the line's own columns separates it from an 8% rise,
// a pin's hand-off or a sticky bar (a thread whose tip stays at 60% of the screen reads as held). So the thread line
// (MOTION.md, s16 "The thread"), marked `data-thread` by the builder, is read by its geometry: the page y of its drawn
// tip (threads run down the page). A step moves when the frame's residual reaches RESIDUAL_MIN or a tip moved
// THREAD_MIN css px or more on the page since the last step (stepMoves); a line that is only carried by the scroll
// keeps its tip where it is on the page.
// JOIN_FROM, JOIN_TO: a join's moving part is read only while its edge is between these shares of the screen height,
// from the foot of the screen to 30% down, where a visitor watches it pass; nearer the top, motion belongs to the
// blocks, not the join. JOIN_TO was 0.8 until a real build's six rises (126px, a grow .946 to 1) finished as the lower
// block's top reached about 45% and read as "no moving join": MOTION.md tells a quiet join to finish at 40-50%, so
// most of its move happens below 80%.
// RISE_MIN: the share of the screen a rise must travel over its join to be seen as more than the scroll (MOTION.md,
// Block moves: 12-16% of a screen; one trial's 8% read as ordinary scrolling). SEEN_SCALE: the width or scale change
// of a large block that reads as a widen or a grow (grow starts from 0.92-0.96). HELD: a block that moves less than
// this share of the scroll while the join passes is held (a cover, a pin, a swap's panel).
// SEEN_MIN: how many joins of a page must be seen as a change (one for a page of three joins or fewer).
export const FLOW = { DEAD_MIN_VIEWPORTS: 0.75, GLIDE_MIN_FRAMES: 6, RESIDUAL_MIN: 2, JOIN_FROM: 0.3, JOIN_TO: 1,
  RISE_MIN: 0.1, SEEN_SCALE: 0.03, HELD: 0.25, SEEN_MIN: 2, THREAD_MIN: 8 };

// The most any thread tip moved on the page between two steps (css px). Each step lists its threads in document
// order as { key, tip, state } (key: index and id or tag; tip: page y; state: what draws it, its clip-path, transform,
// stroke-dashoffset and box height), or null for a thread not on screen. A tip counts only when its state changed: the
// line was redrawn. A fixed or sticky line keeps its state while its tip rides the scroll, and reads 0. Threads pair
// by key only when both steps list as many: when the counts differ the threads changed, and the step reads 0. Null
// when no thread was read at both steps.
export function tipTravel(prev = [], cur = []) {
  prev = prev ?? []; cur = cur ?? [];
  if (prev.length !== cur.length) return 0;
  let most = null;
  for (let i = 0; i < cur.length; i++) {
    const a = prev[i], b = cur[i];
    if (!a || !b || a.key !== b.key || a.tip === null || b.tip === null) continue;
    most = Math.max(most ?? 0, a.state === b.state ? 0 : Math.abs(b.tip - a.tip));
  }
  return most;
}

// Does a step move beyond the scroll? Its residual reaches threshold, or a thread tip moved FLOW.THREAD_MIN
// (s.thread, tipTravel's reading).
export function stepMoves(s, threshold = FLOW.RESIDUAL_MIN) {
  return s.residual >= threshold || (s.thread ?? 0) >= FLOW.THREAD_MIN;
}

// How much of the scroll moves, by step size (dy): pct counts a step that moves by stepMoves (the residual or a
// thread tip), frame only the residual over the whole frame. threaded: some step read a thread. Dead scroll reads
// the thread (a drawing line is not dead); the card's moving_share_min reads frame, because a 2px line alone puts a
// page far over any hold (MOTION.md, "Motion range").
export function movingShare(samples, threshold = FLOW.RESIDUAL_MIN) {
  const total = samples.reduce((a, s) => a + s.dy, 0);
  const share = test => total ? Math.round((100 * samples.filter(test).reduce((a, s) => a + s.dy, 0)) / total) : 0;
  return { pct: share(s => stepMoves(s, threshold)), frame: share(s => s.residual >= threshold),
    threaded: samples.some(s => s.thread !== null && s.thread !== undefined) };
}

// The bottom inset, in px, of a computed clip-path (`inset(<1-4 lengths> [round ...])`, % of the element's height);
// 0 for none or any other shape.
export function insetBottom(clip, height) {
  const m = /^inset\(([^)]*)\)/.exec(String(clip).trim());
  if (!m) return 0;
  const v = m[1].split(/\s+round\s+/)[0].trim().split(/\s+/);
  const b = v.length >= 3 ? v[2] : v[0];                  // top right bottom left, as in margin
  return b.endsWith('%') ? parseFloat(b) / 100 * height : parseFloat(b) || 0;
}

// Mean absolute RGB difference (0-255) between `cur` and `prev` after the page scrolled by dy px
// (cur row y shows what prev row y+dy showed). Each row is compared two ways, with prev shifted by the scroll and
// with prev unshifted, and the smaller difference counts: scrolled content, sticky and fixed chrome, and a pinned
// stage held still all read 0, and only change that is neither the scroll nor held reads as motion.
// Rows in `ignore` ([y0,y1), in cur rows) are skipped, and so are rows the scroll brought in (no shifted row).
export function residual(prev, cur, dy, ignore = []) {
  const ch = cur.channels || 4, pch = prev.channels || 4, w = Math.min(prev.width, cur.width);
  const shift = Math.round(dy);
  let sum = 0, n = 0;
  for (let y = 0; y < cur.height; y++) {
    const py = y + shift;
    if (py < 0 || py >= prev.height || ignore.some(([a, b]) => y >= a && y < b)) continue;
    let moved = 0, held = y < prev.height ? 0 : Infinity;
    for (let x = 0; x < w; x++) {
      const i = (y * cur.width + x) * ch, j = (py * prev.width + x) * pch, k = (y * prev.width + x) * pch;
      for (let c = 0; c < 3; c++) {
        moved += Math.abs(cur.data[i + c] - prev.data[j + c]);
        if (held !== Infinity) held += Math.abs(cur.data[i + c] - prev.data[k + c]);
      }
    }
    sum += Math.min(moved, held);
    n += 3 * w;
  }
  return n ? sum / n : 0;
}

// Runs of consecutive samples not moving (stepMoves at `threshold`) whose scroll span (last y - first y) is at least minPx.
export function deadStretches(samples, { threshold, minPx }) {
  if (samples.length < 2 || samples[samples.length - 1].y - samples[0].y < minPx) return [];
  const out = [];
  let start = null, end = null;
  const close = () => { if (start !== null && end - start >= minPx) out.push({ from: start, to: end }); start = end = null; };
  for (const s of samples) {
    if (!stepMoves(s, threshold)) { if (start === null) start = s.y; end = s.y; } else close();
  }
  close();
  return out;
}

// One join per consecutive pair of sections; y is where the lower section starts.
export function findBoundaries(sections) {
  const out = [];
  for (let i = 1; i < sections.length; i++) {
    const above = sections[i - 1], below = sections[i];
    out.push({ above, below, y: below.top, sameGround: above.ground === below.ground });
  }
  return out;
}

// A join's two parts. still: what joins the two sections with nothing moving: `overlap` (something painted
// crosses the edge), `shared ground`, or `none`. moving: whether the page adds motion at the edge as it passes:
// `moving` when either the pixels say so (residualAt, the most measured in the band around the edge while it sits
// between FLOW.JOIN_FROM and FLOW.JOIN_TO of the screen, reaches threshold) or the geometry does (probe, joinSeen's
// reading of the join: a scale, clip or held change seen, or a block travelling FLOW.RISE_MIN of vh or more beyond
// the scroll). Pixels alone miss a rise of flat blocks (flow-seen's 126px rise and 0.94 grow read 0.15-0.58, and
// the rows near the foot of the screen were just scrolled in and can't be compared). A `ground` seen only because
// the two grounds differ is the join's still part, not motion (a hard join stays still); a ground that changes as
// the join passes moves pixels and is caught by residualAt. Otherwise `still`, or `not measured` (no residual
// measured there and the probe sees nothing).
export function joinKind({ sameGround, straddles, residualAt, probe = null, vh = 0 }, threshold) {
  const still = straddles ? 'overlap' : sameGround ? 'shared ground' : 'none';
  const measured = residualAt !== null && residualAt !== undefined;
  const seenMoves = Boolean(probe) && (probe.seen.some(w => w !== 'ground') || probe.travel >= FLOW.RISE_MIN * vh);
  const moving = (measured && residualAt >= threshold) || seenMoves ? 'moving' : measured ? 'still' : 'not measured';
  return { still, moving };
}

// How the flow note writes a join: "<still>, <moving>"; a join with no still part that was not measured is
// "not measured" as a whole.
export function joinLabel(kind) {
  if (!kind) return '';
  return kind.still === 'none' && kind.moving === 'not measured' ? 'not measured' : `${kind.still}, ${kind.moving}`;
}

// Is the edge at page y between FLOW.JOIN_FROM and FLOW.JOIN_TO of the viewport height, scrolled to scrollY?
export function atJoin(y, scrollY, vh) {
  const at = (y - scrollY) / vh;
  return at >= FLOW.JOIN_FROM && at <= FLOW.JOIN_TO;
}

// Index of the first frame from which every later position is at rest on the last one
// (strictly closer than `tolerance` px, or exactly equal).
export function settleFrames(positions, tolerance = 1) {
  if (!positions.length) return 0;
  const last = positions[positions.length - 1];
  let i = positions.length - 1;
  while (i > 0) {
    const d = Math.abs(positions[i - 1] - last);
    if (d !== 0 && d >= tolerance) break;
    i--;
  }
  return i;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// A small graph: residual along the page (x = scroll, y = residual), dead stretches shaded, joins as labelled ticks.
export function flowSvg(samples, stretches, boundaries, pageHeight) {
  const W = 600, H = 120, pad = 14, ph = Math.max(1, pageHeight);
  const max = Math.max(1, ...samples.map((s) => s.residual));
  const x = (y) => (pad + (y / ph) * (W - 2 * pad)).toFixed(1);
  const v = (r) => (H - pad - (r / max) * (H - 2 * pad)).toFixed(1);
  const bands = stretches.map((s) => `<rect class="dead" x="${x(s.from)}" y="${pad}" width="${(x(s.to) - x(s.from)).toFixed(1)}" height="${H - 2 * pad}" fill="#c33" opacity=".18"/>`).join('');
  const line = samples.length ? `<polyline class="residual" fill="none" stroke="#235" stroke-width="1.5" points="${samples.map((s) => `${x(s.y)},${v(s.residual)}`).join(' ')}"/>` : '';
  const ticks = boundaries.map((b) => `<g class="tick"><line x1="${x(b.y)}" x2="${x(b.y)}" y1="${pad}" y2="${H - pad}" stroke="#888" stroke-dasharray="2 2"/><text x="${x(b.y)}" y="${pad - 3}" font-size="9" text-anchor="middle">${esc(joinLabel(b.kind))}</text></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Flow: change per scroll along the page">${bands}${line}${ticks}</svg>`;
}

// What a visitor sees happen at a join, from flowJoinState read at its start (s), three quarters down (m) and its end
// (e). seen lists what reads as a change: `ground` (the two grounds differ, or the lower one changes over the join),
// `scale` (a large block's width or scale changes by SEEN_SCALE or more: widen, grow), `clip` (a large block's
// clip-path changes: an inset widening), `held` (the upper section, or a large block in either, stays put while the
// page scrolls: cover, a pin, swap). travel is the most a large block of the lower section moves beyond the scroll
// over the join (rise, rows): on its own it is a quiet join however far it goes.
// edge, for a held join only (else null): whether the covering block shows where it starts. False when its ground is
// the held block's (no `ground` seen) and m.edge, read from the lower section's leading edge at m, is not set: a
// same-ground cover with no edge reads on screen as the upper text fading (s16).
export function joinSeen(b, s, m, e, vh) {
  const what = new Set();
  if (!b.sameGround || s.ground !== e.ground) what.add('ground');
  const pairs = (A, B) => { const byK = new Map(B.map(x => [x.k, x])); return A.map(x => [x, byK.get(x.k)]).filter(([, y]) => y); };
  for (const [x, y] of [...pairs(s.above, e.above), ...pairs(s.below, e.below)]) {
    if (Math.abs(x.ratio - y.ratio) >= FLOW.SEEN_SCALE || Math.abs(x.w - y.w) / Math.max(1, x.w, y.w) >= FLOW.SEEN_SCALE) what.add('scale');
    if (x.clip !== y.clip) what.add('clip');
  }
  const d = e.y - m.y;
  if (d > vh * 0.1) {
    if (m.aboveTop - e.aboveTop < FLOW.HELD * d) what.add('held');
    for (const [x, y] of [...pairs(m.above, e.above), ...pairs(m.below, e.below)])
      if (x.top - y.top < FLOW.HELD * d && x.top < vh && y.top + 1 > -vh) what.add('held');
  }
  const travel = Math.max(0, ...pairs(s.below, e.below).map(([x, y]) => Math.abs(x.dy - y.dy)));
  const edge = what.has('held') ? what.has('ground') || Boolean(m.edge) : null;
  return { seen: [...what], travel, edge };
}
