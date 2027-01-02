// Draws the scene, then one last pass over the whole picture: corner shade, glow round bright things, a film curve, a
// little grain. It lowers its own quality when frames run long. Needs three.js.
//
//   const view = makeView(canvas, { phone });     // least: 1.5 draws at least 1.5 pixels to 1, for thin lines on a plain screen
//   view.set({ exposure: 1.1, glow: .2, shade: 1, radius: .8, vignette: .25 });
//   view.set({ focus: 4, lens: 9, most: 7 });   // optional lens blur: metres to what is sharp, strength and the most, in pixels
//   view.shadows();              // shadows are drawn again only when asked: light, or something that casts one, moved
//   view.pace(milliseconds since the last frame);   view.draw(scene, camera);
//
// rest: true draws only when the picture changed (rest.mjs). It sees for itself: the camera, set(), shadows(), a new size,
// a lower quality, pictures from three.js's loaders, a press. Tell it the rest:
//   view.ask();  view.ask(.8);   // something in the scene changed: draw once, or for .8 s while it moves
//   view.moves(waterInSight);    // what moves by itself: about 30 draws a second. view.asleep: nobody has touched the page
//                                // for `tires` (45) seconds, so hold its clock
//   if (!view.due(camera)) return;       // before mirrors and other costly work; draw() asks it too
// Without rest: true every frame is drawn, as a scene that never calls ask() needs.
import * as THREE from 'three';
import { clamp } from './maths.mjs';
import { makeRest } from './rest.mjs';

const FLAT = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const HEAD = `varying vec2 v;
  uniform sampler2D tMain, tDepth, tShade, tFrom, tGlowA, tGlowB, tSoft;
  uniform mat4 uBack; uniform float uScale, uAspect, uRadius, uShade, uExposure, uGlow, uCut, uVignette, uContrast, uGrain, uSeed, uFocus, uLens, uMost;
  uniform vec2 uPixel, uStep;`;

// How much of the sky each point can't see, from the depth picture alone.
const SHADE = `${HEAD}
  vec3 at(vec2 q){ vec2 z = vec2(textureSize(tDepth, 0)); q = (floor(q * z) + .5) / z; vec4 c = uBack * vec4(q * 2. - 1., texture2D(tDepth, q).r * 2. - 1., 1.); return c.xyz / c.w; }
  void main(){
    if (texture2D(tDepth, v).r > .99999) { gl_FragColor = vec4(1.); return; }
    vec3 p = at(v), a = at(v + vec2(uPixel.x, 0.)) - p, b = p - at(v - vec2(uPixel.x, 0.)), c = at(v + vec2(0., uPixel.y)) - p, e = p - at(v - vec2(0., uPixel.y));
    vec3 n = cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(e.z) ? c : e); float size = length(n);
    if (!(size > 0.)) { gl_FragColor = vec4(1.); return; }      // a zero length here spreads into black squares
    n /= size;
    float spin = 6.2832 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
    float reach = min(uRadius * uScale / -p.z, .16), far = uRadius * uRadius, sum = 0.;
    for (int i = 0; i < 14; i++) {
      float f = float(i), t = spin + f * 2.39996, r = reach * sqrt((f + .5) / 14.);
      vec3 w = at(v + vec2(cos(t) / uAspect, sin(t)) * r) - p; float d = dot(w, w), k = max(far - d, 0.) / far;
      sum += k * k * k * max(dot(w, n) - .0055 * -p.z, 0.) / (d + .0016) * uRadius;
    }
    // Levels off, so a room's corner never turns black, and fades out far away, where depth is too coarse to judge.
    gl_FragColor = vec4(mix(1. / (1. + sum * .34), 1., smoothstep(28., 56., -p.z / max(uRadius, .2))), 0., 0., 1.);
  }`;
const BRIGHT = `${HEAD} void main(){ vec3 c = min(texture2D(tMain, v).rgb, vec3(12.)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(l > 0. ? c * max(0., l - uCut) / max(l, .001) : vec3(0.), 1.); }`;
const BLUR = `${HEAD} void main(){ vec4 s = texture2D(tFrom, v) * .227; s += (texture2D(tFrom, v + uStep * 1.385) + texture2D(tFrom, v - uStep * 1.385)) * .316; s += (texture2D(tFrom, v + uStep * 3.231) + texture2D(tFrom, v - uStep * 3.231)) * .0703; gl_FragColor = s; }`;
// How far out of focus each point is, in pixels: below 0 in front of the sharp distance, above 0 behind it.
const BLURRY = `float deep(vec2 q){ vec4 c = uBack * vec4(0., 0., texture2D(tDepth, q).r * 2. - 1., 1.); return -c.z / c.w; } float soft(vec2 q){ float z = deep(q), c = uLens * (z - uFocus) / max(z, .001); return clamp(sign(c) * max(0., abs(c) - .11 * uLens), -uMost, uMost); }`;
const HALF = `${HEAD} ${BLURRY} void main(){
    // Each small pixel speaks for one depth, the most blurred of its four: a sharp edge averaged in would smear behind it.
    float a = 0.; for (int i = 0; i < 4; i++) { float s = soft(v + (vec2(float(i % 2), float(i / 2)) - .5) * .5 * uPixel); if (abs(s) > abs(a)) a = s; }
    vec3 c = vec3(0.); float w = 1e-4; for (int i = 0; i < 4; i++) { vec2 q = v + (vec2(float(i % 2), float(i / 2)) - .5) * .5 * uPixel; vec3 s = min(texture2D(tMain, q).rgb, vec3(7.)); float k = 1. / (1. + max(s.r, max(s.g, s.b)) * .25) * (1. - smoothstep(.15, .4, abs(soft(q) - a) / max(1., abs(a)))); c += s * k; w += k; }
    gl_FragColor = vec4(c / w, a); }`;
const SOFT = `${HEAD}
  void main(){
    vec4 mid = texture2D(tFrom, v); float mine = abs(mid.a), total = 1.; vec3 sum = mid.rgb;
    float spin = 6.2832 * fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) * .35;
    for (int i = 1; i < TAPS; i++) {
      float r = sqrt(float(i) / float(TAPS)) * uMost, t = float(i) * 2.39996 + spin; vec4 s = texture2D(tFrom, v + vec2(cos(t), sin(t)) * r * uStep); float size = abs(s.a);
      if (s.a > mid.a) size = min(size, mine * 1.5);                      // what lies behind never spills over what is in front
      float k = smoothstep(r - 1.5, r + 1.5, size); sum += mix(sum / total, s.rgb, k); total += 1.;
    }
    gl_FragColor = vec4(sum / total, mid.a);
  }`;
const LAST = `${HEAD} ${BLURRY}
  // An ACES-style film curve (Stephen Hill's fit). three.js must not tone map as well.
  vec3 film(vec3 x){
    mat3 A = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), B = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
    x = A * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); return clamp(B * x, 0., 1.);
  }
  vec3 screen(vec3 c){ return mix(12.92 * c, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
  void main(){
    vec4 c = texture2D(tMain, v); if (!(c.r + c.g + c.b >= 0.)) c = vec4(0., 0., 0., 1.);
    if (uMost > .5) { vec2 e = .5 / vec2(textureSize(tMain, 0)); float k = 0.; for (int i = 0; i < 4; i++) k += smoothstep(.8, 3., abs(soft(v + e * (vec2(float(i % 2), float(i / 2)) * 2. - 1.)))) * .25; k = max(k, smoothstep(2., 6., -texture2D(tSoft, v).a)); c.rgb = mix(c.rgb, texture2D(tSoft, v).rgb, k); }
    float o = 0.; for (int i = 0; i < 16; i++) o += texture2D(tShade, v + (vec2(float(i % 4), float(i / 4)) - 1.5) * uPixel).r;
    c.rgb *= mix(1., o / 16., uShade);
    c.rgb += (texture2D(tGlowA, v).rgb * .6 + texture2D(tGlowB, v).rgb * .7) * uGlow;
    vec3 g = screen(film(c.rgb * uExposure)); g = mix(g, g * g * (3. - 2. * g), uContrast);
    vec2 e = v - .5; g *= 1. - dot(e, e) * uVignette;
    g += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uSeed) * 43758.5453) - .5) * uGrain;
    gl_FragColor = vec4(g, 1.);
  }`;

const NAMES = { exposure: 'uExposure', glow: 'uGlow', cut: 'uCut', shade: 'uShade', radius: 'uRadius', vignette: 'uVignette', contrast: 'uContrast', grain: 'uGrain', focus: 'uFocus', lens: 'uLens', most: 'uMost' };

export function makeView(canvas, { phone = false, least = 1, onSlow = () => {}, rest: resting = false, tires = 45, ...look } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.debug.checkShaderErrors = /[?&](debug|tour)\b/.test(location.search);
  renderer.info.autoReset = false;      // counted by the picture, not by each pass
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  const target = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });
  const main = target({ depthBuffer: true, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const shade = target({ type: THREE.UnsignedByteType }), a1 = target(), a2 = target(), a3 = target(), b1 = target(), b2 = target();
  const sharp = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }, h1 = target(sharp), h2 = target();      // lens blur: takes no memory until it is used
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const num = value => ({ value });
  const u = { tMain: num(main.texture), tDepth: num(main.depthTexture), tShade: num(shade.texture), tFrom: num(null), tGlowA: num(a2.texture), tGlowB: num(b2.texture), uBack: num(new THREE.Matrix4()), uScale: num(1), uAspect: num(1), uPixel: num(new THREE.Vector2()), uStep: num(new THREE.Vector2()), uSeed: num(0),
    uRadius: num(.8), uShade: num(1), uExposure: num(1.35), uGlow: num(.15), uCut: num(1), uVignette: num(.25), uContrast: num(.25), uGrain: num(.008), tSoft: num(h2.texture), uFocus: num(100), uLens: num(0), uMost: num(0) };
  const pass = fragmentShader => new THREE.ShaderMaterial({ uniforms: u, defines: { TAPS: phone ? 30 : 60 }, vertexShader: FLAT, fragmentShader, depthTest: false, depthWrite: false });
  const mShade = pass(SHADE), mBright = pass(BRIGHT), mBlur = pass(BLUR), mLast = pass(LAST), mHalf = pass(HALF), mSoft = pass(SOFT);
  const run = (m, t) => { quad.material = m; renderer.setRenderTarget(t); renderer.render(quad, camera); };
  const blur = (from, mid, to, k) => { u.tFrom.value = from.texture; u.uStep.value.set(k / mid.width, 0); run(mBlur, mid); u.tFrom.value = mid.texture; u.uStep.value.set(0, k / mid.height); run(mBlur, to); };

  const rest = makeRest({ tires }), loads = THREE.DefaultLoadingManager, loaded = loads.itemEnd;
  const itemEnd = loads.itemEnd = url => { loaded(url); rest.ask(.5); };
  const back = () => rest.ask(1); canvas.addEventListener('webglcontextrestored', back);
  // The camera as numbers of one scale: a move counts from a tenth of a pixel for what is nearest.
  const eye = cam => { cam.updateMatrixWorld(); const m = [...cam.matrixWorld.elements], k = 5 * (cam.near || 1); for (const i of [12, 13, 14]) m[i] /= k; return m.concat(cam.projectionMatrix.elements); };
  let shown = {}; const looks = () => Object.values(NAMES).some(n => { const a = shown[n], b = u[n].value; return !(Math.abs(a - b) <= 5e-4 * Math.max(.01, Math.abs(a))); });
  const due = cam => { if (!resting) return true; if (looks()) rest.ask(); return rest.due(eye(cam)); };
  let W = 1, H = 1, slow = 0, step = 0, count = { calls: 0, triangles: 0 };
  const wide = () => canvas.clientWidth || innerWidth, high = () => canvas.clientHeight || innerHeight;
  // Sharp first: near 2 pixels to 1, with a cap on the whole picture so a large screen stays quick.
  let ratio = Math.min(Math.max(least, devicePixelRatio || 1), 2, Math.max(1, Math.sqrt((phone ? 1.6e6 : 3e6) / (wide() * high()))));
  const floor = Math.min(ratio, 1.25);
  function resize() {
    W = wide(); H = high(); rest.ask(); renderer.setPixelRatio(ratio); renderer.setSize(W, H, false);
    const w = Math.round(W * ratio), h = Math.round(H * ratio), size = (t, k) => t.setSize(Math.ceil(w / k), Math.ceil(h / k));
    main.setSize(w, h); size(shade, 2); size(a1, 4); size(a2, 4); size(a3, 4); size(b1, 8); size(b2, 8); size(h1, 2); size(h2, 2);
    u.uPixel.value.set(1 / shade.width, 1 / shade.height); u.uAspect.value = W / H;
  }
  function set(o) { for (const [k, v] of Object.entries(o)) { if (!NAMES[k]) throw new Error(`the view has no setting "${k}"`); u[NAMES[k]].value = v; } }
  set(look); resize();
  return {
    renderer, set, resize, get width() { return W; }, get height() { return H; },
    // Everything drawn for the last frame: shadows, and mirrors drawn before draw(), as well as the scene.
    get info() { return { ratio, step, slow, ...count, draws: rest.draws, moving: resting && rest.moving }; },
    ask: rest.ask, moves: rest.moves, due, get asleep() { return resting && rest.asleep; },
    shadows() { renderer.shadowMap.needsUpdate = true; rest.ask(); },
    // False when there was nothing new to draw.
    draw(scene, cam) {
      if (!due(cam)) return false;
      u.uBack.value.copy(cam.projectionMatrixInverse); u.uScale.value = cam.projectionMatrix.elements[5] / 2; u.uSeed.value = (u.uSeed.value + .61) % 10;
      renderer.setRenderTarget(main); renderer.clear(); renderer.render(scene, cam);
      const light = step > 0 ? 0 : u.uShade.value;
      if (light > 0) run(mShade, shade);
      if (u.uGlow.value > 0) { run(mBright, a1); blur(a1, a3, a2, 1); blur(a2, b1, b2, 1); blur(b2, b1, b2, 1.5); }   // each blur's middle step is the size of its end: a smaller one leaves square halos
      const lens = u.uLens.value, most = u.uMost.value, soft = most > 0 && lens > 0 && step === 0;
      u.uMost.value = soft ? most * ratio : 0; u.uLens.value = lens * ratio;
      if (soft) { run(mHalf, h1); u.tFrom.value = h1.texture; u.uStep.value.set(1 / main.width, 1 / main.height); run(mSoft, h2); }
      const asked = u.uShade.value; u.uShade.value = light; run(mLast, null); u.uShade.value = asked; u.uMost.value = most; u.uLens.value = lens;
      const { calls, triangles } = renderer.info.render; count = { calls, triangles }; renderer.info.reset();
      for (const n of Object.values(NAMES)) shown[n] = u[n].value;
      rest.drew(); return true;
    },
    // Act on a run of slow frames, never on one, and only on frames that had a picture to draw. Corner shade and lens blur go first, then size, never below what stays sharp.
    pace(ms) {
      if (resting && !rest.worked) return;
      slow = ms > 34 && ms < 400 ? slow + 1 : Math.max(0, slow - 2);
      if (slow <= 50) return;
      slow = 0; step++; rest.ask(); onSlow(step);
      if (step > 1 && ratio > floor) { ratio = clamp(ratio - .25, floor, 2); resize(); }
    },
    dispose() { rest.dispose(); canvas.removeEventListener('webglcontextrestored', back); if (loads.itemEnd === itemEnd) loads.itemEnd = loaded; for (const t of [main, shade, a1, a2, a3, b1, b2, h1, h2]) t.dispose(); for (const m of [mShade, mBright, mBlur, mLast, mHalf, mSoft]) m.dispose(); quad.geometry.dispose(); renderer.dispose(); },
  };
}
