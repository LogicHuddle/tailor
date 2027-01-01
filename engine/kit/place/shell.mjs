// Walls, floors and ceilings built from the plan, so the 3D can't disagree with the walk or the drawing. Needs three.js.
//
//   const home = makeShell(plan, { height: 2.9, materials: { wall, floor, ceiling, glass, frame }, floors: { bath: tile } });
//   scene.add(home.group);       home.ceiling.visible = false to look in from above
import * as THREE from 'three';
import { pieces } from './plan.mjs';
import { box, group, mesh, metres } from './makers.mjs';

export function makeShell(plan, { height = 2.9, head = 2.15, sill = .9, materials: M, floors = {}, ceilings = true }) {
  for (const k of ['wall', 'floor']) if (!M?.[k]) throw new Error(`the shell needs a ${k} material`);
  const thick = plan.thick ?? .12, walls = new THREE.Group(), glass = new THREE.Group(), floor = new THREE.Group(), ceiling = new THREE.Group();
  for (const w of plan.walls) for (const p of pieces(w)) {
    const [ax, az] = p.a, [bx, bz] = p.b, long = Math.hypot(bx - ax, bz - az), turn = -Math.atan2(bz - az, bx - ax);
    // One length of this wall, from y0 to y1. It runs on by half its thickness at a wall's own end, so corners meet.
    const put = (to, mat, y0, y1, t = thick, more = 0) => { const o = box(long + more, y1 - y0, t, mat, (ax + bx) / 2, (y0 + y1) / 2, (az + bz) / 2, .004); o.rotation.y = turn; to.add(o); return o; };
    if (p.kind === 'wall') { put(walls, M.wall, 0, height, thick, thick * .98); continue; }
    if (p.kind === 'open') { if (head < height) put(walls, M.wall, head + .35 < height ? head + .35 : head, height); continue; }
    put(walls, M.wall, head, height);
    if (p.kind === 'window') put(walls, M.wall, 0, sill);
    if (M.frame) {
      const low = p.kind === 'window' ? sill : 0, jamb = (x, z) => { const o = box(.05, head - low, thick + .03, M.frame, x, (low + head) / 2, z, .004); o.rotation.y = turn; return o; };
      walls.add(jamb(ax, az), jamb(bx, bz)); put(walls, M.frame, head - .05, head, thick + .03);
      if (low) put(walls, M.frame, sill, sill + .04, thick + .05);
      if (p.kind === 'shut') put(walls, M.frame, 0, head - .05, .045);
    }
    if (M.glass && p.kind === 'window') put(glass, M.glass, sill, head, .012).castShadow = false;
    // A slide stands open, so nothing is drawn across it: add its panes where they are parked, beside the gap.
  }
  for (const [id, [x0, z0, x1, z1]] of Object.entries(plan.rooms)) {
    const flat = (mat, y, up) => { const m = mesh(metres(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(up ? -Math.PI / 2 : Math.PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2)), mat); m.castShadow = false; return m; };
    floor.add(flat(floors[id] ?? M.floor, .005, true));
    if (ceilings && M.ceiling && !plan.outside?.includes(id)) ceiling.add(flat(M.ceiling, height - .005, false));
  }
  return { group: group(walls, glass, floor, ceiling), walls, glass, floor, ceiling };
}
