// What is far away, for less: a tree as a picture of itself, and small things left out once they are too small to see.
// Needs three.js.
//
//   const wood = makeWood(renderer, [oak, birch], spots, { near: 40, most: 12 });   // spots: [{ x, y, z, turn, size, kind }]
//   scene.add(wood.group);
//   if (wood.at(camera.position)) view.shadows();       // each frame: true when a real tree took a picture's place
//
// A model stands on y = 0, in metres. Its picture is taken from `around` sides and two heights, with the slope of every
// point as well as its colour, so a picture takes the light, the hour and the shadow side like the real one. Add the group
// to the scene itself: it must not be moved or turned. The back of a two-sided leaf is turned to the viewer, unless its
// corners carry normals of their own (a crown lit as one ball): those are kept, or half the crown goes black. It is worked
// out from the shape; geometry.userData.ownNormals, true or false, settles it by hand.
import * as THREE from 'three';
import { RAD, TAU, ownNormals } from './maths.mjs';

const RISES = [6, 48];
const FLAT = 'varying vec2 v; varying vec3 m; void main(){ v = uv; m = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
const SLOPE = 'varying vec2 v; varying vec3 m; uniform sampler2D t; uniform float cut, own; void main(){ if (texture2D(t, v).a < cut) discard; gl_FragColor = vec4(normalize(m * (gl_FrontFacing || own > .5 ? 1. : -1.)) * .5 + .5, 1.); }';
const each = (model, f) => model.traverse(o => { if (o.isMesh) { if (Array.isArray(o.material)) throw new Error('a model for a picture has one material a mesh'); f(o); } });

const spread = a => { const out = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { out[i * 3] = a.getX(i); out[i * 3 + 1] = a.getY(i); out[i * 3 + 2] = a.getZ(i); } return out; };

// Pictures of one model on one sheet: { colour, slope, tall, half }. Columns go round it, rows are the heights.
export function picture(renderer, model, { around = 8, size = 256 } = {}) {
  model.updateMatrixWorld(true);
  const ball = new THREE.Box3().setFromObject(model), tall = ball.max.y, half = Math.max(tall / 2, ...[ball.min.x, ball.max.x, ball.min.z, ball.max.z].map(Math.abs)) * 1.02;
  const target = (o = {}) => new THREE.WebGLRenderTarget(around * size, RISES.length * size, { samples: 4, ...o, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 4 });
  const colour = target({ colorSpace: THREE.SRGBColorSpace }), slope = target(), scene = new THREE.Scene(), copy = model.clone(true), cam = new THREE.OrthographicCamera(-half, half, half, -half, .01, half * 8), made = [], flat = new Map(), bump = new Map();
  const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); white.needsUpdate = true;
  each(copy, o => {
    const s = o.material; if (flat.has(s)) return;
    const cut = s.alphaTest || (s.transparent && s.map ? .5 : 0), a = new THREE.MeshBasicMaterial({ color: s.color ?? 0xffffff, map: s.map ?? null, alphaMap: s.alphaMap ?? null, alphaTest: cut, vertexColors: s.vertexColors, side: s.side, toneMapped: false, fog: false });
    const b = [0, 1].map(own => new THREE.ShaderMaterial({ uniforms: { t: { value: s.alphaMap ?? s.map ?? white }, cut: { value: cut }, own: { value: own } }, vertexShader: FLAT, fragmentShader: SLOPE, side: s.side })); flat.set(s, a); bump.set(s, b); made.push(a, ...b);
  });
  scene.add(copy);
  const was = { target: renderer.getRenderTarget(), colour: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha(), auto: renderer.autoClear, shadow: renderer.shadowMap.enabled };
  renderer.shadowMap.enabled = false; renderer.autoClear = false; renderer.setClearColor(0, 0);
  const own = new Map(); each(copy, o => own.set(o, o.material));
  const keeps = g => g.userData.ownNormals ?? (!!g.attributes.normal && ownNormals(spread(g.attributes.position), spread(g.attributes.normal), g.index?.array));
  for (const [t, by] of [[colour, flat], [slope, bump]]) {
    for (const [o, s] of own) o.material = by === flat ? by.get(s) : by.get(s)[+(s.side === THREE.DoubleSide && keeps(o.geometry))];
    t.scissorTest = false; t.viewport.set(0, 0, t.width, t.height); renderer.setRenderTarget(t); renderer.clear();
    RISES.forEach((rise, row) => { for (let i = 0; i < around; i++) {
      const a = i / around * TAU, e = rise * RAD; cam.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(half * 4); cam.position.y += tall / 2; cam.lookAt(0, tall / 2, 0);
      t.viewport.set(i * size, row * size, size, size); t.scissor.copy(t.viewport); t.scissorTest = true; renderer.setRenderTarget(t); renderer.render(scene, cam);
    } });
    t.scissorTest = false; t.viewport.set(0, 0, t.width, t.height);
  }
  renderer.setRenderTarget(was.target); renderer.setClearColor(was.colour, was.alpha); renderer.autoClear = was.auto; renderer.shadowMap.enabled = was.shadow;
  for (const m of made) m.dispose(); white.dispose();
  return { colour: colour.texture, slope: slope.texture, tall, half, around, dispose() { colour.dispose(); slope.dispose(); } };
}

// A card that turns to whoever looks at it, the light included, and shows the two nearest pictures mixed.
const PLACE = `
  attribute vec4 aSpot; attribute vec2 aTurn; uniform float uHalf, uTall, uAround; varying vec4 vCell; varying float vMix; varying vec2 vTurn; varying vec3 vSlope;
  vec3 card(vec2 q, out vec3 side, out vec3 up){
    bool level = projectionMatrix[3][3] > .5; mat3 r = mat3(viewMatrix); vec3 mid = aSpot.xyz + vec3(0., uTall * .5 * aSpot.w, 0.);
    vec3 to = level ? vec3(r[0][2], r[1][2], r[2][2]) : normalize(-(transpose(r) * viewMatrix[3].xyz) - mid);
    float turn = atan(to.x, to.z), high = asin(clamp(to.y, -1., 1.)), row = step(${((RISES[0] + RISES[1]) / 2 * RAD).toFixed(4)}, high);
    side = vec3(cos(turn), 0., -sin(turn)); up = normalize(cross(to, side));
    float at = fract((turn - aTurn.x) / 6.2831853 + 2.) * uAround, one = floor(at); vMix = at - one;
    vec2 cell = vec2(uAround, 2.); vCell = vec4((vec2(mod(one, uAround), row) + q + .5) / cell, (vec2(mod(one + 1., uAround), row) + q + .5) / cell);
    vTurn = vec2(sin(aTurn.x), cos(aTurn.x)); return mid + (side * q.x + up * q.y) * 2. * uHalf * aSpot.w * aTurn.y;
  }`;
const READ = `uniform sampler2D tColour, tSlope; varying vec4 vCell; varying float vMix; varying vec2 vTurn;
  vec4 both(sampler2D t){ return mix(texture2D(t, vCell.xy), texture2D(t, vCell.zw), smoothstep(.3, .7, vMix)); }`;
function cards(pic, spots) {
  const geo = new THREE.InstancedBufferGeometry(), plane = new THREE.PlaneGeometry(1, 1); geo.index = plane.index; for (const n of ['position', 'normal', 'uv']) geo.setAttribute(n, plane.attributes[n]);
  const where = new THREE.InstancedBufferAttribute(new Float32Array(spots.length * 4), 4), turn = new THREE.InstancedBufferAttribute(new Float32Array(spots.length * 2), 2);
  spots.forEach((s, i) => { where.setXYZW(i, s.x, s.y ?? 0, s.z, s.size ?? 1); turn.setXY(i, s.turn ?? 0, 1); });
  geo.setAttribute('aSpot', where); geo.setAttribute('aTurn', turn); geo.instanceCount = spots.length;
  const uniforms = { tColour: { value: pic.colour }, tSlope: { value: pic.slope }, uHalf: { value: pic.half }, uTall: { value: pic.tall }, uAround: { value: pic.around } };
  const vertex = s => `${PLACE}\n${s}`.replace('#include <begin_vertex>', 'vec3 side, up, transformed = card(position.xy, side, up);');
  const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uniforms); s.vertexShader = vertex(s.vertexShader);
    s.fragmentShader = `${READ}\n${s.fragmentShader}`
      // The edge of a picture is see-through: its colour is taken back out of the black it was mixed with.
      .replace('#include <map_fragment>', 'vec4 seen = both(tColour); if (seen.a < .42) discard; diffuseColor.rgb *= seen.rgb / seen.a;')
      .replace('#include <normal_fragment_begin>', 'vec4 lie = both(tSlope); vec3 slope = lie.rgb / max(lie.a, .01) * 2. - 1.; slope = vec3(vTurn.y * slope.x + vTurn.x * slope.z, slope.y, vTurn.y * slope.z - vTurn.x * slope.x);\n vec3 normal = normalize(mat3(viewMatrix) * (slope + vec3(0., .001, 0.))), nonPerturbedNormal = normal; float faceDirection = 1.;');
  };
  const dark = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  dark.onBeforeCompile = s => { Object.assign(s.uniforms, uniforms); s.vertexShader = vertex(s.vertexShader); s.fragmentShader = `${READ}\n${s.fragmentShader}`.replace('#include <map_fragment>', 'if (both(tColour).a < .42) discard;'); };
  const m = new THREE.Mesh(geo, mat); m.customDepthMaterial = dark; m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false;
  return { mesh: m, show(i, on) { turn.setY(i, on ? 1 : 0); turn.needsUpdate = true; } };
}

// The nearest `most` within `near` metres are the real model; everything else is a picture.
export function makeWood(renderer, models, spots, { near = 40, most = 12, around = 8, size = 256 } = {}) {
  const group = new THREE.Group(), kinds = models.map((model, k) => {
    const mine = spots.filter(s => (s.kind ?? 0) === k), pic = picture(renderer, model, { around, size }), far = cards(pic, mine), parts = [];
    model.updateMatrixWorld(true);
    each(model, o => { const m = new THREE.InstancedMesh(o.geometry, o.material, Math.max(1, most)); m.count = 0; m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; m.frustumCulled = false; parts.push([m, o.matrixWorld.clone()]); group.add(m); });
    if (mine.length) group.add(far.mesh);
    return { mine, pic, far, parts, real: new Set() };
  });
  const stand = new THREE.Object3D(), m4 = new THREE.Matrix4();
  return {
    group,
    at(eye) {
      // A tree that is real stays so until it is clearly further than the next, or two would take turns for ever.
      const list = kinds.flatMap((k, n) => k.mine.map((s, i) => ({ n, i, d: Math.hypot(s.x - eye.x, s.z - eye.z) * (k.real.has(i) ? .88 : 1) }))).filter(x => x.d < near).sort((a, b) => a.d - b.d).slice(0, most);
      let changed = false;
      kinds.forEach((k, n) => {
        const next = new Set(list.filter(x => x.n === n).map(x => x.i)); if (next.size === k.real.size && [...next].every(i => k.real.has(i))) return;
        changed = true; for (const i of k.real) if (!next.has(i)) k.far.show(i, true); for (const i of next) if (!k.real.has(i)) k.far.show(i, false); k.real = next;
        [...next].forEach((i, at) => { const s = k.mine[i]; stand.position.set(s.x, s.y ?? 0, s.z); stand.rotation.y = s.turn ?? 0; stand.scale.setScalar(s.size ?? 1); stand.updateMatrix(); for (const [m, own] of k.parts) m.setMatrixAt(at, m4.multiplyMatrices(stand.matrix, own)); });
        for (const [m] of k.parts) { m.count = next.size; m.instanceMatrix.needsUpdate = true; }
      });
      return changed;
    },
    dispose() { for (const k of kinds) { k.pic.dispose(); k.far.mesh.geometry.dispose(); k.far.mesh.material.dispose(); for (const [m] of k.parts) m.dispose(); } },
  };
}

// Leaves out each mesh whose parts would be too small to see: `least` is size over distance, .004 being about three
// pixels on a laptop. Read once, when the scene is built; things that move are left alone with userData.keep.
//   const thin = hideSmall(furniture);   thin(camera.position);     // each frame: true when something came or went
export function hideSmall(root, { least = .004 } = {}) {
  root.updateMatrixWorld(true); const list = [];
  root.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.userData.keep) return; o.geometry.computeBoundingSphere(); const ball = o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld); list.push({ o, mid: ball.center, far: ball.radius, part: o.userData.part ?? ball.radius }); });
  return eye => {
    let changed = false;
    for (const { o, mid, far, part } of list) { const d = Math.max(.01, mid.distanceTo(eye) - far), on = part * (o.visible ? 1.15 : 1) / d > least; if (on !== o.visible) { o.visible = on; changed = true; } }
    return changed;
  };
}
