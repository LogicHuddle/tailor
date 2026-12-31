// Parts merged into one mesh. Stone parts also carry their size on the wall, so the courses of stone run true.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const COURSE = 34; // stone courses, in scene units: larger than life, like the buildings
export class Parts {
  constructor(stone = false) { this.l = []; this.stone = stone; }
  add(g, colour, x = 0, y = 0, z = 0, ry = 0, s = 1, R = 0) {
    g = g.index ? g.toNonIndexed() : g.clone(); g.deleteAttribute('uv'); if (!g.attributes.normal) g.computeVertexNormals(); const n = g.attributes.position.count, a = new Float32Array(n * 3), c = Array.isArray(colour) ? new THREE.Color().setRGB(...colour) : new THREE.Color(colour); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    const S = Array.isArray(s) ? s : [s, s, s]; g.scale(...S);
    if (this.stone) { const p = g.attributes.position, m = new Float32Array(n * 2), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(); for (let i = 0; i < n; i += 3) { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A); B.cross(C).normalize(); const nx = Math.abs(B.x), ny = Math.abs(B.y), nz = Math.abs(B.z); let a0 = null; for (let k = i; k < i + 3; k++) { const X = p.getX(k), Y = p.getY(k), Z = p.getZ(k); let u, v = Y; if (ny > .8) { u = X; v = Z; } else if (R) { let t = Math.atan2(X, Z); if (a0 !== null && t - a0 > 3) t -= 6.28319; if (a0 !== null && a0 - t > 3) t += 6.28319; a0 ??= t; u = t * R; } else u = nx > nz ? Z : X; m[k * 2] = (u + x + z) * COURSE; m[k * 2 + 1] = (v + y) * COURSE; } } g.setAttribute('uvm', new THREE.BufferAttribute(m, 2)); }
    g.applyMatrix4(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z)); this.l.push(g); return this;
  }
  box(w, h, d, colour, x, y, z, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0), colour, x, y, z, ry); }
  tube(r0, r1, h, colour, x, y, z, n = 32) { return this.add(new THREE.CylinderGeometry(r1, r0, h, n).translate(0, h / 2, 0), colour, x, y, z, 0, 1, r0); }
  dome(r, colour, x, y, z, k = 1) { return this.add(new THREE.SphereGeometry(r, 32, 14, 0, 6.2832, 0, 1.57), colour, x, y, z, 0, [1, k, 1], r); }
  teeth(r, y, n, colour, x, z, w, h) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; this.box(w, h, w * .7, colour, x + Math.sin(a) * r, y, z + Math.cos(a) * r, a); } return this; }
  mesh(m) { const o = new THREE.Mesh(mergeGeometries(this.l), m); o.castShadow = o.receiveShadow = true; return o; }
}
export const arch = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h * .5); s.quadraticCurveTo(-w / 2, h * .8, 0, h); s.quadraticCurveTo(w / 2, h * .8, w / 2, h * .5); s.lineTo(w / 2, 0); s.closePath(); return s; };
export const hollow = (w, h, a, d, y0 = 0) => { const s = new THREE.Shape(); s.moveTo(-w / 2, y0); s.lineTo(w / 2, y0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath(); s.holes.push(a); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -d / 2); };

// A pointed opening with scalloped edges, as over the throne.
export const cusped = (w, h, n = 3) => { const s = new THREE.Shape(), P = []; for (let i = 0; i <= n; i++) { const t = i / n; P.push([-w / 2 * (1 - t ** 1.4), h * (.42 + .58 * Math.sin(t * 1.5708))]); } s.moveTo(-w / 2, 0); s.lineTo(P[0][0], P[0][1]); for (let i = 1; i <= n; i++) s.quadraticCurveTo(P[i - 1][0] - w * .015, P[i][1] + h * .02, P[i][0], P[i][1]); for (let i = n; i > 0; i--) s.quadraticCurveTo(-P[i - 1][0] + w * .015, P[i][1] + h * .02, -P[i - 1][0], P[i - 1][1]); s.lineTo(w / 2, 0); s.closePath(); return s; };
// A bulbous dome with ribs, on a lotus ring.
export const onion = (r, h, ribs = 16) => { const g = new THREE.LatheGeometry([[.78, 0], [.9, .05], [1.0, .16], [1.06, .30], [1.03, .46], [.90, .62], [.68, .76], [.42, .87], [.18, .95], [.05, 1]].map(([a, b]) => new THREE.Vector2(a * r, b * h)), ribs * 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = 1 - .06 * (1 - Math.abs(Math.sin(Math.atan2(z, x) * ribs / 2))) ** 2; p.setX(i, x * k); p.setZ(i, z * k); } g.computeVertexNormals(); return g; };
