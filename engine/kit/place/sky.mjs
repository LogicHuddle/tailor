// The sky and the hour: one dome that is seen, lights the scene and is reflected in it, with a sun that agrees with the
// shadows. Needs three.js.
//
//   const sky = makeSky({ renderer, scene, hours, clouds: texture, phone });
//   sky.at(.4);                       // set the hour; true when the shadows must be drawn again
//   sky.follow(camera, [0, 0, 0], 60) // every frame: the dome goes with the camera, the shadows cover 60 m round a point
//
// hours: the site's own day, in order, two rows or more:
//   { hour: 0, height: 8, turn: 95, sun: '#ffb27a', strength: 3, top: '#5f86b8', rim: '#e9c9ae', cloud: '#ffdcc0',
//     night: 0, fill: .8, surround: .7, exposure: 1.3 }
// hour is any number that rises. height and turn say where the sun is, in degrees; below the horizon it becomes the
// moon, and its shadows come from just above it. night (0 to 1) brings the stars: read sky.night to light the lamps.
// clouds: an optional sky-only panorama, straight data (colorSpace left alone). Only its clouds are used, tinted by the
// hour, so one picture serves the whole day.
import * as THREE from 'three';
import { RAD, clamp, mix, near180 } from './maths.mjs';

const DOME = `varying vec3 n; uniform sampler2D tCloud; uniform vec3 uSun, uSunC, uRim, uTop, uCloudC, uGround; uniform float uNight, uLight, uClouds, uSpin;
  float h3(vec3 p){ return fract(sin(dot(p, vec3(41.3, 289.1, 97.7))) * 43758.5); }
  void main(){
    vec3 d = normalize(n); float y = max(d.y, 0.), s = max(0., dot(d, uSun)), cl = 0.;
    vec3 c = mix(uRim, uTop, pow(smoothstep(0., .62, y), .62));
    if (uClouds > 0.) {
      vec3 p = texture2D(tCloud, vec2(atan(d.z, d.x) / 6.283185 + uSpin, clamp(asin(y) / 1.5708, .004, .995))).rgb;
      cl = smoothstep(.02, .34, p.r - p.b * .55) * smoothstep(.015, .12, y) * uClouds;      // grey is cloud, blue is sky
      c = mix(c, uCloudC * (.35 + .95 * p.r * p.r), cl * .9);
    }
    c += uSunC * (pow(s, 8.) * .10 + pow(s, 90.) * .35);
    if (uLight < .5) {                                                                      // the disc and the stars are seen, never used as light
      c += uSunC * smoothstep(.99985, .99993, s) * 30.;
      vec3 g = floor(d * 420.); c += step(.9992, h3(g)) * smoothstep(.5, .1, length(fract(d * 420.) - .5)) * uNight * smoothstep(.05, .3, y) * (1. - cl) * vec3(1.9, 2., 2.4);
    }
    if (d.y < 0.) c = mix(c, uGround * (.05 + dot(uRim, vec3(.33))), smoothstep(0., -.08, d.y));
    gl_FragColor = vec4(c, 1.);
  }`;
const COLOURS = ['sun', 'top', 'rim', 'cloud'];

export function makeSky({ renderer, scene, hours, clouds = null, spin = 0, ground = '#4d483b', haze = .0003, phone = false, size = 5000, shadow = phone ? 2048 : 4096 }) {
  if (!hours || hours.length < 2) throw new Error('hours needs two rows or more');
  const rows = hours.map((r, i) => {
    for (const k of ['hour', 'height', 'turn', 'strength']) if (!Number.isFinite(r[k])) throw new Error(`hours row ${i}: ${k} is missing`);
    if (i && !(r.hour > hours[i - 1].hour)) throw new Error(`hours row ${i}: hours go in order`);
    return { night: 0, fill: 1, surround: .8, exposure: 1.35, ...r, ...Object.fromEntries(COLOURS.map(k => [k, new THREE.Color(r[k])])) };
  });
  rows.forEach((r, i) => { if (i) r.turn = near180(r.turn, rows[i - 1].turn); });
  const col = () => ({ value: new THREE.Color() });
  const u = { tCloud: { value: clouds }, uClouds: { value: clouds ? 1 : 0 }, uSpin: { value: spin }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: col(), uRim: col(), uTop: col(), uCloudC: col(), uGround: { value: new THREE.Color(ground) }, uNight: { value: 0 }, uLight: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: u, fragmentShader: DOME, vertexShader: 'varying vec3 n; void main(){ n = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }' });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(size, 48, 32), mat); dome.frustumCulled = false; dome.renderOrder = -1;
  const room = new THREE.Scene(); room.add(new THREE.Mesh(new THREE.SphereGeometry(5, 48, 32), mat));
  const maker = new THREE.PMREMGenerator(renderer); let around = null, aroundAt = NaN;

  const sun = new THREE.DirectionalLight('#fff', 1), fill = new THREE.HemisphereLight('#fff', ground, 1);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(shadow); sun.shadow.radius = 2.2; sun.shadow.bias = -.0004;
  scene.add(dome, sun, sun.target, fill);
  scene.fog = haze ? new THREE.FogExp2('#fff', haze) : null;

  const point = (height, turn, out) => { const h = height * RAD, t = turn * RAD; return out.set(Math.sin(t) * Math.cos(h), Math.sin(h), -Math.cos(t) * Math.cos(h)); };
  const from = new THREE.Vector3(0, 1, 0), right = new THREE.Vector3(), up = new THREE.Vector3(), mid = new THREE.Vector3();
  let now = NaN, night = 0, exposure = 1, wide = 0;
  return {
    sun, fill, dome, from,                       // from: the way the light comes, for materials that shade themselves
    // The sky's colours at this hour, for water, windows and haze that must agree with it. Read them; don't change them.
    now: { top: u.uTop.value, rim: u.uRim.value, cloud: u.uCloudC.value, sun: sun.color },
    get hour() { return now; }, get night() { return night; }, get exposure() { return exposure; },
    at(hour) {
      hour = clamp(hour, rows[0].hour, rows.at(-1).hour);
      if (Math.abs(hour - now) < 1e-4) return false;
      now = hour;
      let i = 0; while (i < rows.length - 2 && rows[i + 1].hour <= hour) i++;
      const A = rows[i], B = rows[i + 1], t = clamp((hour - A.hour) / (B.hour - A.hour)), m = k => mix(A[k], B[k], t), c = (out, k) => out.lerpColors(A[k], B[k], t);
      const height = m('height'), turn = m('turn');
      night = u.uNight.value = m('night'); exposure = m('exposure');
      c(u.uTop.value, 'top'); c(u.uRim.value, 'rim'); c(u.uCloudC.value, 'cloud'); c(u.uSunC.value, 'sun').multiplyScalar(height > -2 ? m('strength') / 5 : 0);
      point(height, turn, u.uSun.value);
      // A sun on the horizon throws shadows without end, so the light stays a little above it.
      point(height < 1.5 ? Math.min(40, 1.5 + (1.5 - height) * 3) : height, turn, from);
      c(sun.color, 'sun'); sun.intensity = m('strength');
      fill.intensity = m('fill'); fill.color.copy(u.uTop.value).lerp(u.uRim.value, .6);
      if (scene.fog) scene.fog.color.copy(u.uRim.value).lerp(u.uTop.value, .22).multiplyScalar(.95);
      scene.environmentIntensity = m('surround');
      if (!(Math.abs(hour - aroundAt) < .02)) {
        aroundAt = hour; u.uLight.value = 1;
        const next = maker.fromScene(room, .01); u.uLight.value = 0;
        scene.environment = next.texture; around?.dispose(); around = next;
      }
      return true;
    },
    // The shadow box moves by whole shadow pixels, measured across the light, or every shadow's edge crawls.
    follow(camera, [x, y, z], reach, deep = reach * 2.2) {
      dome.position.copy(camera.position);
      const s = sun.shadow.camera;
      if (reach !== wide) { wide = reach; Object.assign(s, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: deep * 2.1 }); s.updateProjectionMatrix(); sun.shadow.normalBias = reach / sun.shadow.mapSize.x * 2.4; }
      right.set(0, 1, 0).cross(from).normalize(); up.copy(from).cross(right); mid.set(x, y, z);
      const px = 2 * reach / sun.shadow.mapSize.x, snap = v => { const d = mid.dot(v); mid.addScaledVector(v, Math.round(d / px) * px - d); };
      snap(right); snap(up);
      const moved = sun.target.position.distanceToSquared(mid) > 1e-8;
      sun.target.position.copy(mid); sun.position.copy(mid).addScaledVector(from, deep); sun.target.updateMatrixWorld();
      return moved;
    },
  };
}
