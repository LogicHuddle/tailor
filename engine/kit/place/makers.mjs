// Small makers: a photograph as a surface, a scanned model stood on the floor, boxes with soft edges, cushions, cloth,
// copies drawn as one. None has a colour or a material of its own. Needs three.js.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { TAU, rng } from './maths.mjs';

// Set once, before anything is made: light: true makes every maker below use fewer triangles, for a phone.
export const quality = { light: false };

export const time = { value: 0 };     // seconds; the scene sets it each frame, and everything that sways reads it

const tile = (t, { srgb = true, repeat = 1 }) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...[repeat, repeat].flat().slice(0, 2)); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
// A picture as a tiling surface. srgb: false for a bump (normal) picture. repeat: tiles a metre, with metres() below.
export const photo = (url, o = {}) => new Promise((ok, no) => { const i = new Image(), all = THREE.DefaultLoadingManager, end = () => all.itemEnd(url); all.itemStart(url); i.onload = () => { ok(tile(new THREE.Texture(i), o)); end(); }; i.onerror = () => { no(new Error('a surface picture did not load')); end(); }; i.src = url; });      // the manager tells the view to draw
// A surface drawn in code: draw(context, width, height).
export const paint = (w, h, draw, o = {}) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return tile(new THREE.CanvasTexture(c), o); };

// Scanned models, from the bytes esbuild packs with its `binary` loader: models({ chair: bytes }) -> { chair: Object3D }
// Models packed with meshopt need its decoder, which the site brings, so nobody else carries it:
//   import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';   models(list, { meshopt: MeshoptDecoder })
export async function models(list, { meshopt = null } = {}) {
  const loader = new GLTFLoader(), out = {}; if (meshopt) loader.setMeshoptDecoder(meshopt);
  await Promise.all(Object.entries(list).map(async ([name, b]) => {
    const { scene } = await loader.parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), '');
    scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = 4; } });
    out[name] = scene;
  }));
  return out;
}
// Some files hold several of a thing side by side. One of them, by its name or its place in the row, with nothing else.
export function variant(model, which) {
  let row = model; while (row.children.length === 1 && !row.isMesh) row = row.children[0];
  const one = typeof which === 'number' ? row.children[which] : model.getObjectByName(which);
  if (!one) throw new Error(`no variant ${JSON.stringify(which)} in this model: it has ${row.children.map(c => c.name || '(no name)').join(', ') || 'only one'}`);
  model.updateMatrixWorld(true); const m = one.clone(true); one.matrixWorld.decompose(m.position, m.quaternion, m.scale);
  const g = new THREE.Group(); g.add(m); return g;
}
// A copy of a model, standing on y with its middle at x, z, and as high as you say, in metres.
export function stand(model, x, y, z, { turn = 0, height = 0, variant: which = null } = {}) {
  const g = new THREE.Group(), m = which === null ? model.clone(true) : variant(model, which); let b = new THREE.Box3().setFromObject(m);
  if (height) m.scale.multiplyScalar(height / (b.max.y - b.min.y));
  b = new THREE.Box3().setFromObject(m);
  m.position.x -= (b.min.x + b.max.x) / 2; m.position.z -= (b.min.z + b.max.z) / 2; m.position.y -= b.min.y;
  g.add(m); g.position.set(x, y, z); g.rotation.y = turn; return g;
}

// Surface positions in metres, by the way each face looks, so weave, grain and brick keep their real size on any shape.
export function metres(geo, k = 1) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); uv[i * 2] = (ax > ay && ax > az ? p.getZ(i) : p.getX(i)) * k; uv[i * 2 + 1] = (ay >= ax && ay >= az ? p.getZ(i) : p.getY(i)) * k; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return geo;
}
export const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
// A box with its edges cut and shaded round, in 44 triangles: a perfectly sharp edge catches no light.
export function eased(w, h, d, r) {
  const half = [w / 2, h / 2, d / 2], pos = [], nor = [], index = [], at = (s, f) => (s[0] > 0) * 12 + (s[1] > 0) * 6 + (s[2] > 0) * 3 + f;
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) for (let f = 0; f < 3; f++) { const s = [x, y, z]; pos.push(...s.map((v, i) => v * (half[i] - (i === f ? 0 : r)))); nor.push(...s.map((v, i) => i === f ? v : 0)); }
  const P = i => pos.slice(i * 3, i * 3 + 3), tri = (a, b, c) => {      // wound so that it faces out
    const [p, q, s] = [a, b, c].map(P), u = q.map((v, i) => v - p[i]), v = s.map((n, i) => n - p[i]), out = (u[1] * v[2] - u[2] * v[1]) * (p[0] + q[0] + s[0]) + (u[2] * v[0] - u[0] * v[2]) * (p[1] + q[1] + s[1]) + (u[0] * v[1] - u[1] * v[0]) * (p[2] + q[2] + s[2]);
    index.push(...(out > 0 ? [a, b, c] : [a, c, b]));
  }, quad = (a, b, c, e) => { tri(a, b, c); tri(b, e, c); };
  for (let f = 0; f < 3; f++) {
    const g = (f + 1) % 3, k = (f + 2) % 3, corner = (F, G, K) => { const s = []; s[f] = F; s[g] = G; s[k] = K; return s; };
    for (const a of [-1, 1]) { quad(at(corner(a, -1, -1), f), at(corner(a, 1, -1), f), at(corner(a, -1, 1), f), at(corner(a, 1, 1), f)); for (const b of [-1, 1]) quad(at(corner(a, b, -1), f), at(corner(a, b, 1), f), at(corner(a, b, -1), g), at(corner(a, b, 1), g)); }
  }
  for (let c = 0; c < 8; c++) tri(c * 3, c * 3 + 1, c * 3 + 2);
  const geo = new THREE.BufferGeometry(); geo.setIndex(index); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return geo;
}
// An edge wider than 2 cm is really rounded, with 300 triangles, unless quality.light.
export const box = (w, h, d, mat, x = 0, y = 0, z = 0, r = .008) => { r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); return mesh(metres(r > .02 && !quality.light ? new RoundedBoxGeometry(w, h, d, 2, r) : eased(w, h, d, r)), mat, x, y, z); };
// As many sides as its thickness needs: a pen has 6, a column 20.
const sides = r => Math.max(5, Math.round((r < .01 ? 6 : r < .04 ? 10 : r < .15 ? 14 : r < 1 ? 20 : 36) * (quality.light ? .7 : 1)));
export const rod = (r, h, mat, x = 0, y = 0, z = 0, top = r, around = sides(Math.max(r, top))) => mesh(new THREE.CylinderGeometry(top, r, h, around), mat, x, y, z);
export const group = (...o) => { const g = new THREE.Group(); if (o.length) g.add(...o); return g; };
export const at = (o, x, y, z, turn = 0) => { o.position.set(x, y, z); o.rotation.y = turn; return o; };

// A seat cushion: fuller in the middle, with a few soft dents.
export function cushion(w, h, d, mat, x = 0, y = 0, z = 0, { puff = .16, seed = 1, fine = quality.light ? 2 : 4 } = {}) {
  // Joined at the edges first, so few faces still shade as one soft surface.
  let g = new RoundedBoxGeometry(w, h, d, fine, Math.min(h * .42, .09)); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-5);
  const p = g.attributes.position, q = rng(seed * 97), a = q() * 6, b = q() * 6;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i) / w * 2, Y = p.getY(i) / h * 2, Z = p.getZ(i) / d * 2;
    p.setY(i, p.getY(i) + Math.sign(Y) * h * puff * (1 - X * X) * (1 - Z * Z) * Math.min(1, Math.abs(Y)) + Math.sin(X * 3 + a) * Math.sin(Z * 2.4 + b) * h * .025);
    p.setZ(i, p.getZ(i) + Math.sign(Z) * d * .02 * (1 - X * X) * (1 - Y * Y));
  }
  g.computeVertexNormals(); return mesh(metres(g), mat, x, y, z);
}
// A loose pillow, pinched at its corners, standing on its edge and facing +z.
export function pillow(size, mat, x = 0, y = 0, z = 0, { thick = .16, seed = 1, fine = quality.light ? 8 : 12 } = {}) {
  const side = way => {
    const g = new THREE.PlaneGeometry(size, size, fine, fine), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const X = p.getX(i) / size * 2, Y = p.getY(i) / size * 2, e = Math.pow(Math.max(0, (1 - X * X) * (1 - Y * Y)), .42), pin = 1 - .09 * (X * X + Y * Y - 2 * X * X * Y * Y); p.setXYZ(i, p.getX(i) * pin, p.getY(i) * pin, way * (thick / 2 * e + .004 * Math.sin(X * 5 + seed) * e)); }
    if (way < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; }
    g.computeVertexNormals(); return mesh(g, mat);
  };
  const g = group(side(1), side(-1)); g.position.set(x, y, z); return g;
}
// Cloth that hangs in folds from its top edge and stirs in the air. Give each cloth material its own colour first.
export function cloth(w, h, mat, { folds = 7, deep = .05, stir = 1 } = {}) {
  const g = new THREE.PlaneGeometry(w, h, Math.round(folds * (quality.light ? 6 : 10)), quality.light ? 6 : 12), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const X = p.getX(i) / w + .5, Y = .5 - p.getY(i) / h; p.setZ(i, Math.sin(X * folds * TAU + Math.sin(X * 9) * .7) * deep * (.6 + .5 * Y)); }
  g.computeVertexNormals();
  const sway = s => { s.uniforms.uTime = time; s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n float low = 1. - uv.y; transformed.z += low * low * float(${stir}) * (.05 * sin(uTime * .9 + position.x * 2.) + .03 * sin(uTime * 1.7 + position.x * 5. + position.y * 2.));`); };
  if (!mat.userData.sways) { mat.userData.sways = true; mat.onBeforeCompile = sway; mat.customProgramCacheKey = () => `sway${stir}`; }
  const m = mesh(g, mat);
  // The same sway in the shadow, or the two blink against each other.
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); m.customDepthMaterial.onBeforeCompile = sway; m.customDepthMaterial.customProgramCacheKey = () => `swayDepth${stir}`;
  return m;
}

// Many copies in one draw. spots: [{ x, y, z, turn, size, colour }]
export function many(geo, mat, spots) {
  const m = new THREE.InstancedMesh(geo, mat, spots.length), o = new THREE.Object3D(), c = new THREE.Color();
  spots.forEach((s, i) => { o.position.set(s.x, s.y ?? 0, s.z); o.rotation.set(s.lean ?? 0, s.turn ?? 0, 0); o.scale.setScalar(s.size ?? 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (s.colour !== undefined) m.setColorAt(i, c.set(s.colour)); });
  m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); return m;
}
// Everything in a group that never moves on its own, joined by material: a furnished room becomes a few draws.
// small: parts under this many metres are joined apart from the rest and cast no shadow, and hideSmall (far.mjs) can
// leave them out at a distance.
export function melt(src, { small = 0 } = {}) {
  src.updateMatrixWorld(true); const back = src.matrixWorld.clone().invert(), by = new Map(), out = new THREE.Group();
  src.traverse(o => {
    if (!o.isMesh) return;
    if (o.isInstancedMesh || o.customDepthMaterial || Array.isArray(o.material)) { const c = o.clone(false); new THREE.Matrix4().multiplyMatrices(back, o.matrixWorld).decompose(c.position, c.quaternion, c.scale); out.add(c); return; }
    o.geometry.computeBoundingSphere(); const part = o.geometry.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis(), tiny = part * 2 < small;
    const key = `${o.material.uuid}${o.castShadow}${o.receiveShadow}${tiny}`; if (!by.has(key)) by.set(key, { like: o, list: [], tiny, part: 0 });
    by.get(key).part = Math.max(by.get(key).part, part);
    const g = new THREE.BufferGeometry(), n = o.geometry.attributes.position.count;
    for (const [name, size] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = o.geometry.attributes[name], f = new Float32Array(n * size); if (a) for (let i = 0; i < n; i++) for (let k = 0; k < size; k++) f[i * size + k] = a.getComponent(i, k); g.setAttribute(name, new THREE.BufferAttribute(f, size)); }
    g.setIndex(o.geometry.index ? Array.from(o.geometry.index.array) : Array.from({ length: n }, (_, i) => i));
    by.get(key).list.push(g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(back, o.matrixWorld)));
  });
  for (const { like, list, tiny, part } of by.values()) { const m = new THREE.Mesh(mergeGeometries(list), like.material); m.userData.part = part; m.castShadow = like.castShadow && !tiny; m.receiveShadow = like.receiveShadow; out.add(m); }
  return out;
}

const bounds = o => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o); };
// The floor something covers, for plan.furniture: [x, z, x, z, name]. Null for what hangs or lies flat (a lamp, a rug).
export function footprint(o, name) { const b = bounds(o); return b.min.y < .5 && b.max.y > .2 ? [b.min.x, b.min.z, b.max.x, b.max.z, name] : null; }
// The box the camera must stay out of, for solids.
export function solidOf(o, name) { const b = bounds(o); return { name, x: (b.min.x + b.max.x) / 2, z: (b.min.z + b.max.z) / 2, w: b.max.x - b.min.x, d: b.max.z - b.min.z, y0: b.min.y, y1: b.max.y }; }
