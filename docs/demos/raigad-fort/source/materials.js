// One tiling noise picture feeds every surface: broad stains, fine grain and a little bump.
import * as THREE from 'three';
import { rng } from './land.js';

export function noiseTexture(size) {
  const d = new Uint8Array(size * size * 4), r = rng(3);
  for (let c = 0; c < 4; c++) {
    const acc = new Float32Array(size * size); let amp = 1, tot = 0;
    for (let cells = [4, 8, 16, 32][c]; cells <= size / 2 && amp > .04; cells *= 2, amp *= .55) {
      const g = Float32Array.from({ length: cells * cells }, r), k = cells / size; tot += amp;
      for (let y = 0; y < size; y++) { const v = y * k, j = v | 0; let b = v - j; b = b * b * (3 - 2 * b); const J = j * cells, K = (j + 1) % cells * cells;
        for (let x = 0; x < size; x++) { const u = x * k, i = u | 0; let a = u - i; a = a * a * (3 - 2 * a); const I = (i + 1) % cells; const p = g[J + i] + (g[J + I] - g[J + i]) * a, q = g[K + i] + (g[K + I] - g[K + i]) * a; acc[y * size + x] += amp * (p + (q - p) * b); } }
    }
    for (let i = 0; i < acc.length; i++) d[i * 4 + c] = Math.max(0, Math.min(255, ((acc[i] / tot - .5) * 1.75 + .5) * 255));
  }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

const world = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN;').replace('#include <project_vertex>', `#include <project_vertex>
  vec4 wp4 = vec4(transformed, 1.); vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
  wp4 = instanceMatrix * wp4; wn = mat3(instanceMatrix) * wn;
  #endif
  vW = (modelMatrix * wp4).xyz * 100.; vWN = normalize(mat3(modelMatrix) * wn);`); };

export function landMaterial(u, box) {
  const m = new THREE.MeshStandardMaterial({ roughness: .96, metalness: 0 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); world(s);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; varying vec3 vWN; uniform sampler2D uNoise, uGround; uniform float uGreen, uT, uRide; vec3 bumpN; float cloudShade(vec2 p){ float n = texture2D(uNoise, p / 2300. + vec2(uT * .0035, uT * .0012)).r * .7 + texture2D(uNoise, p / 700. + vec2(uT * .006, 0.)).g * .3; return mix(1., mix(1., .5, smoothstep(.47, .6, n)), uRide); }
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }`)
      .replace('#include <map_fragment>', `
      vec3 N = normalize(vWN); vec2 p = vW.xz;
      vec4 broad = texture2D(uNoise, p / 1500.), mid = texture2D(uNoise, p / 330.), fine = texture2D(uNoise, p / 46.);
      float steep = 1. - N.y;
      vec4 near = texture2D(uNoise, p / 9.), tiny = texture2D(uNoise, p / 2.3 + .37); float close = 1. - smoothstep(.12, 1.1, length(fwidth(p)));
      // Seen from a few metres: blades, pebbles and grit, faded out before they could shimmer.
      float fw = length(fwidth(p)), nigh = 1. - smoothstep(.015, .09, fw); vec4 grit = texture2D(uNoise, vW.xz / .83 + vW.y * .4), blade = texture2D(uNoise, vec2(p.x + p.y * .3, p.y - p.x * .3) / vec2(.5, .95) + .61);
      // Rock is sampled from three sides and blended, so cliffs are neither smeared nor cut by a seam.
      vec3 wt = pow(abs(N), vec3(5.)); wt /= wt.x + wt.y + wt.z;
      float bed = texture2D(uNoise, vec2((p.x + p.y) / 3700., vW.y / 190. + broad.r * .22)).b;
      #define TRI(sx, sy) (texture2D(uNoise, vW.zy / vec2(sx, sy)) * wt.x + texture2D(uNoise, vW.xy / vec2(sx, sy)) * wt.z + texture2D(uNoise, vW.xz / vec2(sx, sx)) * wt.y)
      vec4 grain = TRI(120., 70.), streak = TRI(75., 430.), chip = TRI(13., 8.);
      vec3 rock = mix(lin(vec3(.23,.215,.20)), lin(vec3(.50,.44,.37)), smoothstep(.3, .72, bed));
      rock = mix(rock, lin(vec3(.62,.50,.33)), smoothstep(.55, .85, streak.g) * .55);
      rock *= mix(.5, 1.35, grain.b) * mix(.75, 1.15, streak.r) * mix(1., mix(.5, 1.45, chip.b), close * .85 + .15) * mix(1., mix(.6, 1.4, grit.b), nigh);
      // Dry grass and wet grass are both here; the season chooses.
      vec3 dry = mix(lin(vec3(.47,.38,.24)), lin(vec3(.70,.60,.37)), mid.g); dry = mix(dry, lin(vec3(.50,.35,.25)), smoothstep(.56, .78, broad.b) * .6);
      vec3 wet = mix(lin(vec3(.20,.27,.11)), lin(vec3(.40,.47,.20)), mid.g); wet = mix(wet, lin(vec3(.38,.36,.19)), smoothstep(.46, .72, broad.b) * .75); wet = mix(wet, lin(vec3(.44,.37,.25)), smoothstep(.62, .8, fine.a * .6 + mid.a * .4) * .7);
      vec3 grass = mix(dry, wet, uGreen) * mix(.62, 1.28, fine.b) * mix(.8, 1.12, broad.r) * mix(1., mix(.45, 1.5, near.b) * mix(.6, 1.4, tiny.b), close) * mix(1., mix(.35, 1.65, blade.b) * mix(.7, 1.3, grit.g), nigh);
      // Scrub: painted here far away, standing trees near by.
      float low = 1. - smoothstep(560., 780., vW.y);
      float wood = smoothstep(.5 - low * .16, .68, mid.r * .55 + broad.g * .5) * (1. - smoothstep(.42, .6, steep));
      vec3 scrub = mix(lin(vec3(.30,.29,.17)), lin(vec3(.17,.26,.10)), uGreen) * mix(.55, 1.3, fine.r);
      vec3 c = mix(grass, scrub, wood * .82);
      float rk = smoothstep(.2, .34, steep + (mid.b - .5) * .24 + (fine.g - .5) * .14 + (near.g - .5) * .16 * close);
      c = mix(c, rock, rk);
      c = mix(c, mix(rock, wet, .75), uGreen * rk * smoothstep(.46, .7, mid.a) * (1. - smoothstep(.5,.75,steep)) * .8);
      vec2 g = (vW.xz / 100. - vec2(${box.x0.toFixed(2)}, ${box.z0.toFixed(2)})) / vec2(${(box.x1 - box.x0).toFixed(2)}, ${(box.z1 - box.z0).toFixed(2)});
      if (g.x > 0. && g.x < 1. && g.y > 0. && g.y < 1.) { vec4 gr = texture2D(uGround, g); vec3 earth = lin(vec3(.60,.43,.31)) * mix(.75, 1.15, fine.r) * mix(1., mix(.6, 1.35, tiny.b), close) * mix(1., mix(.55, 1.4, grit.b), nigh); c = mix(c, earth, smoothstep(.25, .75, gr.g + (near.r - .5) * .5) * .9); c *= 1. - gr.r * .8; }
      diffuseColor.rgb = c * cloudShade(p);
      float e = 1.6, k = mix(.5, 1.5, rk); vec2 q = p / 46.;
      vec2 gd = vec2(texture2D(uNoise, q + vec2(e / 46., 0.)).b - fine.b, texture2D(uNoise, q + vec2(0., e / 46.)).b - fine.b);
      vec2 nd = vec2(texture2D(uNoise, p / 9. + vec2(.03, 0.)).b - near.b, texture2D(uNoise, p / 9. + vec2(0., .03)).b - near.b) * close;
      vec3 rg = vec3(dFdx(grain.b + chip.b * .5 * close), dFdy(grain.b + chip.b * .5 * close), 0.), dx = dFdx(vW), dy = dFdy(vW), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
      vec3 rockN = normalize(abs(det) * N - sign(det) * (rg.x * r1 + rg.y * r2) * 26.);
      bumpN = normalize(mix(normalize(N - vec3(gd.x, 0., gd.y) * 1.5 * k - vec3(nd.x, 0., nd.y) * 1.6), rockN, rk));`)
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(bumpN, 0.)).xyz);'); };
  return m;
}

// Basalt blocks. uv is in metres along and up the wall; `aSeed` is locked per wall so no block is torn in two.
export function stoneMaterial(u) {
  const m = new THREE.MeshStandardMaterial({ roughness: .93, metalness: 0, vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); world(s);
    s.vertexShader = s.vertexShader.replace('varying vec3 vW;', 'varying vec3 vW; varying vec2 vM; attribute vec2 uvm;').replace('#include <project_vertex>', '#include <project_vertex>\nvM = uvm;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW; varying vec3 vWN; varying vec2 vM; uniform sampler2D uNoise; uniform float uGreen;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`)
      .replace('#include <color_fragment>', `
      float row = floor(vM.y / .62), x = vM.x / 1.15 + h2(vec2(row, 3.)) * 7., col = floor(x);
      vec2 f = vec2(fract(x) * 1.15, fract(vM.y / .62) * .62), w = fwidth(vM);
      float px = max(w.x, w.y), joint = 1. - smoothstep(.02, .07 + px, min(min(f.x, 1.15 - f.x), min(f.y, .62 - f.y)));
      float near = 1. - smoothstep(.15, .7, px), id = mix(.5, h2(vec2(col, row)), near);
      vec4 st = texture2D(uNoise, vec2(vM.x / 34., vM.y / 40.)), gr = texture2D(uNoise, vM / 7.);
      vec3 c = mix(vec3(.034,.033,.032), vec3(.135,.12,.10), id * .55 + st.g * .5);
      c = mix(c, vec3(.27,.19,.105), smoothstep(.58, .8, st.r) * .5);
      c *= mix(.7, 1.25, gr.b) * (1. - joint * near * .62);
      float up = smoothstep(.55, .9, normalize(vWN).y);
      vec3 moss = mix(vec3(.19,.155,.085), vec3(.070,.095,.030), uGreen) * mix(.6, 1.2, gr.g);
      c = mix(c * mix(1., 1.35, up), moss, clamp(up * smoothstep(.38, .66, st.b) * .75 + smoothstep(.6, .8, st.b) * .42 * uGreen, 0., .9));
      diffuseColor.rgb = c * vColor.rgb;`); };
  return m;
}

export function leafTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), r = rng(11);
  // Leaves hang in clumps with gaps between, so the edge of a crown is ragged.
  for (let k = 0; k < 34; k++) { const A = r() * 6.283, D = Math.sqrt(r()) * 92, X = 128 + Math.cos(A) * D, Y = 128 + Math.sin(A) * D, tone = r() * 26;
    for (let i = 0; i < 30; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 27; x.fillStyle = `hsl(${70 + r() * 26} ${26 + r() * 16}% ${44 + tone + r() * 24}%)`; x.beginPath(); x.ellipse(X + Math.cos(a) * d, Y + Math.sin(a) * d, 3 + r() * 5, 1.6 + r() * 2.4, r() * 3.14, 0, 6.283); x.fill(); } }
  // Clear pixels carry leaf green too; left black they draw a dark outline round every crown.
  const im = x.getImageData(0, 0, 256, 256), o = im.data, px = new Uint8Array(o.length); for (let i = 0; i < o.length; i += 4) { const s = o[i + 3] > 200; px[i] = s ? o[i] : 150; px[i + 1] = s ? o[i + 1] : 164; px[i + 2] = s ? o[i + 2] : 104; px[i + 3] = o[i + 3]; }
  const t = new THREE.DataTexture(px, 256, 256); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function treeMaterial(u) {
  const m = new THREE.MeshStandardMaterial({ map: leafTexture(), alphaTest: .34, side: THREE.DoubleSide, roughness: .95, vertexColors: true });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDry; varying float vDry; varying vec2 vP; uniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvDry = aDry; vec4 ip = instanceMatrix[3]; vP = ip.xz * 100.; { float gust = .5 + .5 * sin(uT * .55 - ip.x * .7 + ip.z * .3), b = position.y * position.y * .02; transformed.x += (sin(uT * 2.1 + ip.x * 9. + position.y) * .6 + gust) * b; transformed.z += cos(uT * 1.7 + ip.z * 8.) * b * .7; transformed.y += sin(uT * 5. + position.x * 6. + ip.x * 20.) * .012 * gust; }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vDry; varying vec2 vP; uniform float uGreen, uT, uRide; uniform sampler2D uNoise; float cloudShade(vec2 p){ float n = texture2D(uNoise, p / 2300. + vec2(uT * .0035, uT * .0012)).r * .7 + texture2D(uNoise, p / 700. + vec2(uT * .006, 0.)).g * .3; return mix(1., mix(1., .5, smoothstep(.47, .6, n)), uRide); }')
      // Small copies lose their leaves to mipmapping, so give the alpha back with distance.
      .replace('#include <map_fragment>', '#include <map_fragment>\nfloat lod = log2(max(1., length(fwidth(vMapUv)) * 180.)); diffuseColor.a *= 1. + lod * .32;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vec3(.66, .60, .34); float lum = dot(diffuseColor.rgb, vec3(.4,.5,.1)); diffuseColor.rgb = mix(diffuseColor.rgb, lum * mix(vec3(1.25,1.05,.5), vec3(1.75,1.2,.68), vDry), (1. - uGreen) * (.55 + .45 * vDry)); diffuseColor.rgb *= cloudShade(vP);')
      .replace('totalDiffuse + totalSpecular +', 'totalDiffuse + totalSpecular * .12 +')
      .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
  return m;
}

// Painted metal, wood and plaster: the vertex colour with stains and dust.
export function paintMaterial(u) {
  const m = new THREE.MeshStandardMaterial({ roughness: .62, metalness: .05, vertexColors: true });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); world(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN; uniform sampler2D uNoise;').replace('#include <color_fragment>', '#include <color_fragment>\n{ vec2 q = vec2(vW.x + vW.z, vW.y); float a = texture2D(uNoise, q / 60.).g, b = texture2D(uNoise, q / vec2(4., 14.)).b; diffuseColor.rgb *= mix(.66, 1.12, a) * mix(.82, 1.08, b); vec3 gn = normalize(cross(dFdx(vW), dFdy(vW))); float tl = step(.35, abs(gn.y)) * step(abs(gn.y), .975) * step(diffuseColor.g * 1.55, diffuseColor.r); if (tl > .5) { float al = abs(gn.x) > abs(gn.z) ? vW.z : vW.x, ro = vW.y / 1.15, fr = fract(ro), co = al / 1.7 + floor(ro) * .5, cf = abs(fract(co) - .5) * 2., id = texture2D(uNoise, (vec2(floor(co), floor(ro)) + .5) / 61.).b, fd = 1. - smoothstep(.25, .9, max(fwidth(ro), fwidth(co))); float sh = mix(1., (.55 + .65 * smoothstep(0., .45, fr)) * (.72 + .4 * sqrt(max(0., 1. - cf * cf))), fd); diffuseColor.rgb *= sh * mix(.62, 1.3, id); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.05,.055,.03), smoothstep(.52, .75, a) * .55); } }'); };
  return m;
}
// The cut face of the land: lava beds under a skin of soil.
export function cutMaterial(u) {
  const m = new THREE.MeshStandardMaterial({ roughness: .97, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); world(s); s.vertexShader = s.vertexShader.replace('varying vec3 vW;', 'varying vec3 vW; attribute vec2 aEdge; varying vec2 vE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE = aEdge;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN; varying vec2 vE; uniform sampler2D uNoise;').replace('#include <map_fragment>', `
      vec2 q = vec2(vE.x * 100., vW.y); float bed = texture2D(uNoise, vec2(q.x / 5200., q.y / 260.)).b, g = texture2D(uNoise, q / vec2(150., 34.)).b, st = texture2D(uNoise, q / vec2(40., 420.)).g, ch = texture2D(uNoise, q / 16.).b;
      vec3 c = mix(vec3(.030,.026,.022), vec3(.115,.090,.066), smoothstep(.35, .7, bed)); c = mix(c, vec3(.17,.105,.055), smoothstep(.55, .8, st) * .5); c *= mix(.45, 1.45, g) * mix(.7, 1.25, ch);
      c = mix(vec3(.105,.058,.030) * mix(.6, 1.3, ch), c, smoothstep(.10, .24, vE.y + (g - .5) * .16)); diffuseColor.rgb = c;`); };
  return m;
}

// The same surface, cut off above a rising line, so a lost building goes up course by course.
export function lostMaterial(make, u, up) {
  const m = make(u), old = m.onBeforeCompile; m.side = THREE.DoubleSide;
  m.onBeforeCompile = s => { old(s); s.uniforms.uUp = up; s.vertexShader = s.vertexShader.replace('varying vec3 vW;', 'varying vec3 vW; attribute vec3 aUp; varying float vCut; uniform float uUp[5];').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCut = position.y - aUp.y - aUp.z * uUp[int(aUp.x + .5)];'); s.fragmentShader = s.fragmentShader.replace('varying vec3 vW;', 'varying vec3 vW; varying float vCut;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vCut + (texture2D(uNoise, vW.xz / 9.).b - .5) * .05 > 0.) discard;'); };
  m.customProgramCacheKey = () => 'lost' + make.name; return m;
}

// Weathered bronze: dark, a little worn at random, never streaked.
export function bronzeMaterial(u) {
  const m = new THREE.MeshStandardMaterial({ roughness: .58, metalness: .35, vertexColors: true, side: THREE.DoubleSide });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); world(s); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vWN; uniform sampler2D uNoise;').replace('#include <color_fragment>', '#include <color_fragment>\n{ vec2 q = vWN.y * vWN.y > .5 ? vW.xz : vec2(vW.x + vW.z, vW.y); float a = texture2D(uNoise, q / 45.).g, b = texture2D(uNoise, q / 9.).b; diffuseColor.rgb *= mix(.7, 1.15, a) * mix(.8, 1.12, b); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.10,.13,.10), smoothstep(.55, .8, a) * .4); }'); };
  return m;
}
