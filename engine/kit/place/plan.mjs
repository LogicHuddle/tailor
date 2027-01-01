// The floor plan: one set of numbers that the 3D walls, the walk and the drawn plan all read. Move a wall here and all
// three move. No library, no page, so the tests and tour.mjs read it too.
//
//   const plan = {
//     walls: [[0, 0, 6, 0, [[2, 2.9, 'door']]], …],        // x, z, x, z, gaps: metres along the wall from its first end
//     rooms: { bath: [0, 0, 2.4, 3], … },                   // floor area: x, z, x, z, small to large
//     stops: {
//       room: { name: 'The room', x: 3, z: 4, turn: 20 },   // where you stand, and the way you look
//       door1: { x: 1.2, z: 3.4, from: 'room' },            // no name: a waypoint, passed through on the way
//       bath: { name: 'Bathroom', x: 1.2, z: 2, turn: 0, from: 'door1' },
//     },
//     start: 'room',
//     furniture: [[1, 1, 2.6, 3, 'bed'], …],                // footprints of what stands on the floor: x, z, x, z, name
//     rails: [[0, 7, 6, 7, 'the deck rail'], …],            // open edges nobody may step over: x, z, x, z, name
//   };
//
// A gap's kind: 'open' (no door), 'door', 'slide' (a glass door that stands open), 'window', 'shut' (a closed door).
// The first three can be walked through. `from` is the stop you come through, so every room is reached by its door.
const THICK = .12, BODY = .15, STEP = .02;
export const walkable = kind => ['open', 'door', 'slide'].includes(kind);

// A wall cut at its gaps: [{ a: [x, z], b: [x, z], kind }], kind 'wall' for the solid lengths.
const cut = new WeakMap();
export function pieces(wall) { if (!cut.has(wall)) cut.set(wall, cutUp(wall)); return cut.get(wall); }
function cutUp([x0, z0, x1, z1, gaps = []]) {
  const long = Math.hypot(x1 - x0, z1 - z0), at = d => [x0 + (x1 - x0) * d / long, z0 + (z1 - z0) * d / long], out = [];
  let p = 0;
  for (const [a, b, kind = 'door'] of [...gaps].sort((m, n) => m[0] - n[0])) {
    if (a < p - 1e-6 || b > long + 1e-6 || b <= a) throw new Error(`wall ${x0},${z0} to ${x1},${z1}: the gap ${a} to ${b} is off the wall or over another`);
    if (a > p) out.push({ a: at(p), b: at(a), kind: 'wall' });
    out.push({ a: at(a), b: at(b), kind });
    p = b;
  }
  if (long - p > 1e-6) out.push({ a: at(p), b: at(long), kind: 'wall' });
  return out;
}

const away = (x, z, [ax, az], [bx, bz]) => {
  const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(x - ax - dx * t, z - az - dz * t);
};
const n2 = v => +v.toFixed(2);

// What stops a body standing at a point: a list of names, empty when the point is clear.
export function hits(plan, x, z, body = BODY) {
  const out = [], near = body + (plan.thick ?? THICK) / 2;
  for (const w of plan.walls) for (const p of pieces(w)) if (!walkable(p.kind) && away(x, z, p.a, p.b) < near) out.push(`${p.kind === 'wall' ? 'wall' : `${p.kind} in the wall`} ${w.slice(0, 4).map(n2).join(',')}`);
  for (const [x0, z0, x1, z1, name = 'furniture'] of plan.furniture ?? []) if (x > x0 - .05 && x < x1 + .05 && z > z0 - .05 && z < z1 + .05) out.push(name);
  for (const [x0, z0, x1, z1, name = 'an open edge'] of plan.rails ?? []) if (away(x, z, [x0, z0], [x1, z1]) < body + .1) out.push(name);
  return out;
}

// Everything a straight walk between two points runs into.
export function crossed(plan, a, b, body = BODY) {
  const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / STEP)), found = new Map();
  for (let i = 0; i <= n; i++) { const x = a.x + (b.x - a.x) * i / n, z = a.z + (b.z - a.z) * i / n; for (const h of hits(plan, x, z, body)) if (!found.has(h)) found.set(h, [n2(x), n2(z)]); }
  return [...found].map(([what, [x, z]]) => `${what} at ${x}, ${z}`);
}

// The stops from one to another, by the doors: the way back to where the two routes meet, then on. Without the first.
export function route(plan, from, to) {
  const up = id => { const L = []; for (let k = id; k; k = plan.stops[k]?.from) { if (!plan.stops[k]) throw new Error(`no stop called "${k}"`); if (L.includes(k)) throw new Error(`stops go round in a circle at "${k}"`); L.push(k); } return L; };
  const A = up(from), B = up(to), meet = A.find(k => B.includes(k));
  if (!meet) throw new Error(`no way from "${from}" to "${to}": follow each "from" back to one first stop`);
  return [...A.slice(1, A.indexOf(meet) + 1), ...B.slice(0, B.indexOf(meet)).reverse()];
}

// The room a point is in, or null.
export const roomAt = (plan, x, z) => Object.keys(plan.rooms).find(id => within(plan.rooms[id], x, z)) ?? null;
const within = ([x0, z0, x1, z1], x, z, e = 0) => x > x0 - e && x < x1 + e && z > z0 - e && z < z1 + e;
// May someone walking by keys stand here? In a room or a doorway, and touching nothing.
export const free = (plan, x, z) => (Object.values(plan.rooms).some(r => within(r, x, z, .02)) ||
  plan.walls.some(w => pieces(w).some(p => walkable(p.kind) && away(x, z, p.a, p.b) < .5))) && !hits(plan, x, z).length;

// Everything wrong with a plan, one line each: a walk that meets a wall or furniture, a room nobody can reach.
export function checkPlan(plan) {
  const out = [], stops = Object.entries(plan.stops ?? {});
  if (!plan.stops?.[plan.start]) return [`start "${plan.start}" is not a stop`];
  for (const [id, s] of stops) {
    for (const h of hits(plan, s.x, s.z)) out.push(`${id}: stands in ${h}`);
    if (s.name && !Object.values(plan.rooms).some(r => within(r, s.x, s.z))) out.push(`${id}: stands outside every room`);
    try { route(plan, plan.start, id); } catch (e) { out.push(`${id}: ${e.message}`); continue; }
    if (s.from) for (const h of crossed(plan, plan.stops[s.from], s)) if (!out.some(o => o.endsWith(h.split(' at ')[0]) && o.startsWith(`${id}:`))) out.push(`${s.from} to ${id}: walks through ${h}`);
  }
  for (const id of Object.keys(plan.rooms)) if (!plan.stops[id]?.name && !plan.noWalk?.includes(id)) out.push(`room "${id}" has no stop with a name (or list it in noWalk)`);
  return out;
}

// The plan the other way round, for the home across the landing.
export function mirror(plan) {
  const stops = Object.fromEntries(Object.entries(plan.stops).map(([k, s]) => [k, { ...s, x: -s.x, ...(s.turn === undefined ? {} : { turn: -s.turn }) }]));
  const flip = ([x0, z0, x1, z1, ...rest]) => [-x1, z0, -x0, z1, ...rest];
  const flip2 = ([x0, z0, x1, z1, ...rest]) => [-x0, z0, -x1, z1, ...rest];
  return { ...plan, stops, walls: plan.walls.map(([x0, z0, x1, z1, g]) => [-x0, z0, -x1, z1, ...(g ? [g] : [])]),
    rooms: Object.fromEntries(Object.entries(plan.rooms).map(([k, r]) => [k, flip(r)])), furniture: (plan.furniture ?? []).map(flip), rails: (plan.rails ?? []).map(flip2) };
}

// The drawn plan, as SVG path data in metres: style the strokes in the page. `box` is the viewBox.
export function drawPlan(plan, edge = .4) {
  const walls = [], glass = [], doors = [], xs = [], zs = [];
  for (const w of plan.walls) { xs.push(w[0], w[2]); zs.push(w[1], w[3]); for (const p of pieces(w)) ({ wall: walls, shut: doors, door: doors, slide: glass, window: glass })[p.kind]?.push(`M${p.a.map(n2).join(' ')}L${p.b.map(n2).join(' ')}`); }
  for (const r of Object.values(plan.rooms)) { xs.push(r[0], r[2]); zs.push(r[1], r[3]); }
  const x = Math.min(...xs) - edge, z = Math.min(...zs) - edge;
  return { box: [x, z, Math.max(...xs) + edge - x, Math.max(...zs) + edge - z].map(n2), walls: walls.join(''), glass: glass.join(''), doors: doors.join(''), rails: (plan.rails ?? []).map(([x0, z0, x1, z1]) => `M${n2(x0)} ${n2(z0)}L${n2(x1)} ${n2(z1)}`).join(''),
    rooms: Object.entries(plan.rooms).map(([id, [x0, z0, x1, z1]]) => ({ id, x: n2(x0), y: n2(z0), width: n2(x1 - x0), height: n2(z1 - z0) })) };
}
