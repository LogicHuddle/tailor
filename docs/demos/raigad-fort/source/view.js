// Lens, air and the last pass: the scene is drawn once to a half-float target, then finished here.
import * as THREE from 'three';
import { WHOLE } from './mode.js';
const V = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
export function makeFinish(renderer, noise) {
  const main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new THREE.Scene();
  const u = { tDepth: { value: main.depthTexture }, tMain: { value: main.texture }, uNoise: { value: noise }, uInv: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uFwd: { value: new THREE.Vector3() }, uSun: { value: new THREE.Vector3() }, uSunCol: { value: new THREE.Color() }, uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uPlain: { value: new THREE.Color() }, uNear: { value: .1 }, uFar: { value: 400 }, uT: { value: 0 }, uRide: { value: 0 }, uFocus: { value: 20 }, uBlur: { value: 0 }, uPx: { value: new THREE.Vector2() }, uExp: { value: 1 }, uRush: { value: 0 }, uVast: { value: WHOLE ? 1 : 0 }, uThick: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, depthTest: false, depthWrite: false, fragmentShader: `varying vec2 v; uniform sampler2D tDepth, tMain, uNoise; uniform mat4 uInv; uniform vec3 uEye, uFwd, uSun, uSunCol, uZen, uHor, uPlain; uniform float uNear, uFar, uT, uRide, uFocus, uBlur, uExp, uRush, uVast, uThick; uniform vec2 uPx;
    float dist(float d){ return uNear * uFar / (uFar - d * (uFar - uNear)); }
    vec3 dir(vec2 q){ vec4 p = uInv * vec4(q * 2. - 1., 1., 1.); return normalize(p.xyz / p.w - uEye); }
    float coc(float z){ return clamp((z - uFocus) / z * (z > uFocus ? .75 : 1.3), -1., 1.) * uBlur; }
    vec3 aces(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    vec3 sky(vec3 d){ float h = d.y, s = max(0., dot(d, uSun)); vec3 c = mix(uHor, uZen, 1. - exp(-max(h, 0.) * 3.4)); c += uSunCol * (pow(s, 1400.) * 7. + pow(s, 60.) * .16 + pow(s, 7.) * .10);
      vec2 q = d.xz / (abs(d.y) + .16) * .05 + uT * .0011; float n = texture2D(uNoise, q).g * .58 + texture2D(uNoise, q * 2.9 + .3 + uT * .0007).b * .32 + texture2D(uNoise, q * 8.).a * .14, l = texture2D(uNoise, q + uSun.xz * .012).g;
      float k = smoothstep(.5, .72, n) * smoothstep(.0, .2, h); vec3 cl = uHor * .8 + uSunCol * (.16 + .5 * clamp((n - l) * 3. + .3, 0., 1.)); c = mix(c, cl, k * .8);
      float sea = smoothstep(.03, -.05, h); vec2 w = d.xz / max(.03, -h + .02) * .010 + uT * .0009; float m = texture2D(uNoise, w).r * .6 + texture2D(uNoise, w * 3.3).g * .4; c = mix(c, uHor * mix(.72, 1.1, m) + uSunCol * .05 * m, sea); return c; }
    void main(){ float z = dist(texture2D(tDepth, v).r); vec4 c = texture2D(tMain, v); float r0 = abs(coc(z)), w = 1.;
      if (uBlur > .05) for (int i = 1; i < 30; i++) { float f = sqrt(float(i) / 30.), a = float(i) * 2.399963; vec2 q = v + vec2(cos(a), sin(a)) * f * uBlur * uPx; float r = abs(coc(dist(texture2D(tDepth, q).r))), k = smoothstep(f * uBlur - .7, f * uBlur + .1, max(min(r, r0 + .5), 0.)); vec4 s = texture2D(tMain, q); s.rgb = min(s.rgb, vec3(6.)); c += s * k; w += k; } c /= w;
      // A touch of streak at the edges when the ride moves.
      if (uRush > .02) { vec2 e = v - vec2(.5, .52); float g = dot(e, e) * uRush; vec4 s = c; for (int i = 1; i < 7; i++) s += texture2D(tMain, v - e * g * .022 * float(i)); c = mix(c, s / 7., smoothstep(.1, .3, dot(e, e))); }
      vec3 d = dir(v); float L = z / max(.05, dot(d, uFwd)), y = uEye.y + d.y * L; float hz = (1. - exp(-L * .016 * uThick)) * uRide * .8 * max(uVast, 1. - smoothstep(60., 90., L)); vec3 hc = mix(uHor, uHor * .7 + uSunCol * .3, pow(max(0., dot(d, uSun)), 5.)); c.rgb = mix(c.rgb, hc * c.a, hz);
      vec3 bg = mix(uPlain, sky(d), uRide); c.rgb += bg * clamp(1. - c.a, 0., 1.);
      vec3 graded = aces(c.rgb * uExp); vec2 e = v - .5; graded *= 1. - dot(e, e) * .34 * uRide; graded = pow(graded, vec3(1. / 2.2)); float l = dot(graded, vec3(.3, .59, .11)); graded = mix(vec3(l), graded, .95); graded = mix(graded, graded * graded * (3. - 2. * graded), .2);
      // Off the model the plain ground must match the page exactly.
      graded = mix(graded, pow(uPlain, vec3(1. / 2.2)), (1. - uRide) * (1. - clamp(c.a, 0., 1.)));
      graded += (fract(sin(dot(gl_FragCoord.xy + uT, vec2(12.9898, 78.233))) * 43758.5453) - .5) * mix(.004, .014, uRide); gl_FragColor = vec4(graded, 1.); }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); quad.frustumCulled = false; sc.add(quad);
  return { u, size(w, h) { main.setSize(w, h); }, draw(scene, camera, k) { u.uInv.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse); u.uEye.value.copy(camera.position); camera.getWorldDirection(u.uFwd.value); u.uNear.value = camera.near; u.uFar.value = camera.far; u.uPx.value.set(k / main.width, k / main.height); renderer.setRenderTarget(main); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(sc, cam); } };
}
