/* The flywheel, drawn in code. draw(p) paints one state and keeps nothing between frames. */
function Flywheel(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, stencil: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return null;
  const TAU = Math.PI * 2, SEG = TAU / 5, HALF = SEG / 2 - 0.0004;
  /* ---------- geometry: x,y,z, nx,ny,nz, material ---------- */
  const V = [], parts = {};
  const part = (name, fn) => { const s = V.length / 7; fn(); parts[name] = [s, V.length / 7 - s]; };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const v = (p, n, m) => V.push(p[0], p[1], p[2], n[0], n[1], n[2], m);
  const quad = (a, b, c, d, m, na, nb, nc, nd) => {
    const n = na || norm(cross(sub(b, a), sub(d, a)));
    nb = nb || n; nc = nc || n; nd = nd || n;
    v(a, n, m); v(b, nb, m); v(c, nc, m); v(a, n, m); v(c, nc, m); v(d, nd, m);
  };
  const P = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z];
  /* An arc with an outer edge given as [r, z] points and a flat inner face at ri. */
  function arc(a0, a1, n, ri, outer, mSide, mOut, mIn, mCap) {
    const e = outer.length - 1, zl = outer[0][1], zr = outer[e][1], rl = outer[0][0], rr = outer[e][0];
    for (let i = 0; i < n; i++) {
      const A = a0 + (a1 - a0) * i / n, B = a0 + (a1 - a0) * (i + 1) / n;
      const inA = [-Math.cos(A), -Math.sin(A), 0], inB = [-Math.cos(B), -Math.sin(B), 0];
      quad(P(ri, A, zl), P(ri, A, zr), P(ri, B, zr), P(ri, B, zl), mIn, inA, inA, inB, inB);
      quad(P(ri, A, zr), P(rr, A, zr), P(rr, B, zr), P(ri, B, zr), mSide, [0, 0, 1]);
      quad(P(ri, B, zl), P(rl, B, zl), P(rl, A, zl), P(ri, A, zl), mSide, [0, 0, -1]);
      for (let k = 0; k < e; k++) {
        const [r0, z0] = outer[k], [r1, z1] = outer[k + 1];
        const l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = -(r1 - r0) / l;
        const nA = [nr * Math.cos(A), nr * Math.sin(A), nz], nB = [nr * Math.cos(B), nr * Math.sin(B), nz];
        quad(P(r0, A, z0), P(r0, B, z0), P(r1, B, z1), P(r1, A, z1), mOut, nA, nB, nB, nA);
      }
    }
    for (let k = 0; k < e; k++) {
      const [r0, z0] = outer[k], [r1, z1] = outer[k + 1];
      quad(P(ri, a1, z0), P(ri, a1, z1), P(r1, a1, z1), P(r0, a1, z0), mCap);
      quad(P(ri, a0, z1), P(ri, a0, z0), P(r0, a0, z0), P(r1, a0, z1), mCap);
    }
  }
  /* A prism (n sides) from point c along unit axis d. */
  function prism(c, d, len, r0, r1, n, m, smooth) {
    const up = Math.abs(d[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = norm(cross(up, d)), w = cross(d, u);
    const nn = a => [0, 1, 2].map(i => Math.cos(a) * u[i] + Math.sin(a) * w[i]);
    const pt = (r, a, t) => { const q = nn(a); return [0, 1, 2].map(i => c[i] + d[i] * t + r * q[i]); };
    const e = d.map(x => -x);
    for (let i = 0; i < n; i++) {
      const A = TAU * i / n, B = TAU * (i + 1) / n, M = (A + B) / 2, nA = smooth ? nn(A) : nn(M), nB = smooth ? nn(B) : nn(M);
      quad(pt(r0, A, 0), pt(r0, B, 0), pt(r1, B, len), pt(r1, A, len), m, nA, nB, nB, nA);
      v(pt(0, 0, len), d, m); v(pt(r1, A, len), d, m); v(pt(r1, B, len), d, m);
      v(pt(0, 0, 0), e, m); v(pt(r0, B, 0), e, m); v(pt(r0, A, 0), e, m);
    }
  }
  /* rim sections: grooved and bright when finished, plain and proud as cast */
  const W = 0.125, RI = 0.815, G = 5, grooved = [[0.985, -W], [1.0, -W + 0.012]];
  for (let g = 0; g < G; g++) {
    const c = -W + 0.012 + (2 * W - 0.024) * (g + 0.5) / G, h = (2 * W - 0.024) / G / 2;
    grooved.push([1.0, c - h * 0.72], [0.962, c - h * 0.26], [0.956, c], [0.962, c + h * 0.26], [1.0, c + h * 0.72]);
  }
  grooved.push([1.0, W - 0.012], [0.985, W]);
  const plain = [[0.995, -W - 0.006], [1.012, -W + 0.012], [1.012, W - 0.012], [0.995, W + 0.006]];
  const FL = 0.055;
  const flanges = m => { for (const [x, y] of [[-HALF, -HALF + FL], [HALF - FL, HALF]]) arc(x, y, 2, RI - 0.085, [[RI, -W * 0.72], [RI, W * 0.72]], m, m, m, m); };
  part('seg', () => { arc(-HALF, HALF, 40, RI, grooved, 0, 1, 0, 2); flanges(0); });
  part('rough', () => { arc(-HALF, HALF, 40, RI, plain, 0, 0, 0, 0); flanges(0); });
  part('body', () => {
    arc(0, TAU, 56, 0.075, [[0.15, -0.17], [0.165, -0.155], [0.165, 0.155], [0.15, 0.17]], 0, 0, 6, 6);
    arc(0, TAU, 56, 0.075, [[0.205, -0.075], [0.215, -0.065], [0.215, 0.065], [0.205, 0.075]], 0, 0, 6, 6);
    prism([0, 0, -0.62], [0, 0, 1], 0.86, 0.076, 0.076, 36, 1, true);
    for (let k = 0; k < 10; k++) {
      const a = SEG * (k / 2) + SEG / 4, dx = Math.cos(a), dy = Math.sin(a), n = 20, m = 14;
      const at = (i, j) => {
        const t = i / m, r = 0.19 + 0.595 * t, fl = Math.pow(t, 9) * 0.03 + Math.pow(1 - t, 10) * 0.022, wa = 0.052 - 0.014 * t + fl, wz = 0.034 - 0.006 * t + fl * 0.8;
        const q = TAU * j / n, s = Math.cos(q) * wa;
        return [[r * dx - s * dy, r * dy + s * dx, Math.sin(q) * wz], norm([-Math.cos(q) / wa * dy, Math.cos(q) / wa * dx, Math.sin(q) / wz])];
      };
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        const A = at(i, j), B = at(i, j + 1), C = at(i + 1, j + 1), D = at(i + 1, j);
        quad(D[0], C[0], B[0], A[0], 0, D[1], C[1], B[1], A[1]);
      }
      arc(a - 0.105, a + 0.105, 4, 0.782, [[RI, -W * 0.62], [RI, W * 0.62]], 0, 0, 0, 0);
      for (const s of [-1, 1]) for (const z of [-0.045, 0.045]) { const b = a + s * 0.078; prism([0.782 * Math.cos(b), 0.782 * Math.sin(b), z], [-Math.cos(b), -Math.sin(b), 0], 0.02, 0.015, 0.015, 6, 6, false); }
    }
  });
  part('bolts', () => {
    for (const z of [-0.05, 0.05]) {
      prism([RI - 0.043, -FL * 0.78 - 0.02, z], [0, 1, 0], 0.024, 0.017, 0.017, 6, 6, false);
      prism([RI - 0.043, FL * 0.78 - 0.004, z], [0, 1, 0], 0.024, 0.017, 0.017, 6, 6, false);
      prism([RI - 0.043, FL * 0.78 + 0.02, z], [0, 1, 0], 0.018, 0.009, 0.009, 10, 6, true);
    }
  });
  /* half a moulding box: sand inside a frame */
  const box = s => {
    const a = HALF - 0.012, z0 = s > 0 ? 0 : -0.205, z1 = s > 0 ? 0.205 : 0, y0 = s > 0 ? 0 : -0.213, y1 = s > 0 ? 0.213 : 0;
    arc(-a + 0.03, a - 0.03, 30, 0.745, [[1.08, z0], [1.08, z1]], 4, 4, 4, 4);
    arc(-a, a, 30, 1.075, [[1.11, y0], [1.11, y1]], 7, 7, 7, 7);
    arc(-a, a, 30, 0.722, [[0.75, y0], [0.75, y1]], 7, 7, 7, 7);
    arc(-a, -a + 0.034, 2, 0.735, [[1.1, y0], [1.1, y1]], 7, 7, 7, 7);
    arc(a - 0.034, a, 2, 0.735, [[1.1, y0], [1.1, y1]], 7, 7, 7, 7);
  };
  part('cope', () => box(1)); part('drag', () => box(-1));
  /* points on the finished segment, for the scan */
  const NP = 3400, cum = [], [s0, sn] = parts.seg; let seed = 7, tot = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < sn / 3; i++) { const g = j => { const o = (s0 + i * 3 + j) * 7; return [V[o], V[o + 1], V[o + 2]]; }, a = g(0), q = cross(sub(g(1), a), sub(g(2), a)); tot += Math.hypot(q[0], q[1], q[2]); cum.push(tot); }
  part('pts', () => { for (let i = 0; i < NP; i++) {
    const x = rnd() * tot; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (cum[m] < x) lo = m + 1; else hi = m; }
    const o = (s0 + lo * 3) * 7; let a = rnd(), b = rnd(); if (a + b > 1) { a = 1 - a; b = 1 - b; }
    for (let k = 0; k < 7; k++) V.push(V[o + k] + (V[o + 7 + k] - V[o + k]) * a + (V[o + 14 + k] - V[o + k]) * b);
  } });

  /* ---------- shader ---------- */
  const vs = `attribute vec3 aP,aN;attribute float aM;uniform mat4 uVP;uniform mat4 uM;uniform float uShadow,uSize,uPlane;uniform vec3 uL;varying vec3 vN,vL,vW,vLN;varying float vM;
void main(){vL=aP;vM=aM;vLN=aN;vec4 w=uM*vec4(aP,1.);if(uShadow>.5){w.xyz-=uL*((w.z-uPlane)/uL.z);}vW=w.xyz;vN=mat3(uM[0].xyz,uM[1].xyz,uM[2].xyz)*aN;gl_Position=uVP*w;gl_PointSize=uSize;}`;
  const fs = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vN,vL,vW,vLN;varying float vM;uniform float uNew,uA,uSweep,uClip,uGrain,uHeat,uAlpha,uPoint,uFlat;uniform vec3 uL,uE,uC0,uC1,uC2,uShade;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec3 env(vec3 r){vec3 c=mix(lin(uC1)*.3,lin(uC1)*1.05,smoothstep(-.35,.25,r.y));vec2 q=r.xy-vec2(-.42,.46);float w=smoothstep(.2,.17,abs(q.x))*smoothstep(.3,.26,abs(q.y));w*=1.-smoothstep(.018,.008,abs(q.x))*.8;w*=1.-smoothstep(.016,.007,abs(q.y-.02))*.8;return c+w*1.5;}
void main(){
 float ang=atan(vL.y,vL.x)/.6283;
 if(uClip>.5&&ang>uSweep)discard;
 if(uClip<-.5&&ang<=uSweep)discard;
 if(uGrain>0.&&h(floor(vL*150.))<uGrain)discard;
 if(uFlat>.5){gl_FragColor=vec4(uShade*uAlpha,uAlpha);return;}
 if(uPoint>.5){gl_FragColor=vec4(uC0*uAlpha,uAlpha);return;}
 vec3 N=normalize(vN),E=normalize(uE-vW);if(dot(N,E)<0.)N=-N;
 float r=length(vL.xy),mm=vM;
 if(uNew>.5&&!(uA<2.5&&vM>.5&&vM<1.5))mm=uA;
 vec3 a;float sp=20.,ks=.12,refl=0.;
 if(mm<.5){a=lin(uC0)*(.95+.1*n3(vL*22.));sp=70.;ks=.4;refl=.14;
   if(abs(vLN.z)>.9&&r>.8){float ln=smoothstep(.0042,.0022,abs(r-.843))+smoothstep(.0042,.0022,abs(r-.962));a=mix(a,lin(uC2),clamp(ln,0.,1.));}}
 else if(mm<1.5){a=vec3(.27,.285,.285)*(.82+.3*n3(vec3(r*340.,vL.z*340.,1.)));sp=34.;ks=.5;refl=.38;}
 else if(mm<2.5){a=vec3(.215,.23,.235)*(.72+.4*n3(vL*95.)+.22*n3(vL*14.));sp=14.;ks=.16;refl=.03;}
 else if(mm<3.5){float k=ang*4.+.5*step(0.,vL.z),s=floor(k+8.);float g=n3(vec3(ang*9.+s*3.7,r*95.+s*11.,vL.z*95.));a=mix(lin(vec3(.80,.60,.34)),lin(vec3(.93,.77,.50)),g)*(.9+.2*h(vec3(s,1.,1.)));a*=1.-.45*smoothstep(.972,.995,abs(fract(k)-.5)*2.);sp=24.;ks=.1;}
 else if(mm<4.5){a=vec3(.036,.034,.028)*(.6+.9*h(floor(vL*230.))+.6*n3(vL*30.));ks=.03;}
 else if(mm<6.5){a=vec3(.12,.13,.13)*(.8+.4*n3(vL*60.));sp=30.;ks=.4;refl=.12;}
 else{a=vec3(.30,.17,.085)*(.75+.5*n3(vec3(ang*30.,r*60.,vL.z*60.)));refl=.02;}
 float d=max(dot(N,uL),0.),s=pow(max(dot(N,normalize(uL+E)),0.),sp)*ks;
 vec3 amb=mix(vec3(.24,.28,.26),vec3(.62,.70,.66),.5+.5*N.y);
 float occ=mix(.55,1.,smoothstep(.17,.42,r))*mix(1.,.72,smoothstep(.70,.80,r)*step(r,.8149));
 float fr=refl+(refl>0.?.35*pow(1.-max(dot(N,E),0.),4.):0.);
 vec3 c=a*(amb*.8*occ+vec3(1.02,.97,.88)*d)+s*vec3(1.,.97,.9)+env(reflect(-E,N))*fr*occ;
 if(uHeat>0.){float e=uHeat*(.7+.4*n3(vL*13.)),k=max(dot(N,E),0.);vec3 hot=mix(vec3(.30,.012,0.),vec3(1.05,.30,.035),clamp(e*1.2-.15,0.,1.));c=mix(c,hot*(.45+.75*k*k)+s*.2,clamp(e*1.3,0.,1.));}
 c=c/(1.+max(max(c.r,max(c.g,c.b))-.92,0.));
 gl_FragColor=vec4(pow(c,vec3(.4545))*uAlpha,uAlpha);
}`;
  let prog;
  try {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    ['aP', 'aN', 'aM'].forEach((n, i) => gl.bindAttribLocation(prog, i, n)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) { return null; }
  gl.useProgram(prog); const loc = {}, U = n => n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(prog, n));
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); V.length = 0;
  [[3, 0], [3, 12], [1, 24]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, o); });
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  /* ---------- matrices ---------- */
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const rx = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
  const ry = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
  const rz = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
  const tr = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const L = norm([-0.40, 0.50, 0.80]), hex = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16) / 255);
  const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  let W0 = 1, H0 = 1, dpr = 1;
  return {
    size(w, h, ratio) { W0 = w; H0 = h; dpr = ratio; const x = Math.round(w * ratio), y = Math.round(h * ratio); if (canvas.width !== x || canvas.height !== y) { canvas.width = x; canvas.height = y; } },
    /* p: cx, cy, R in css px; yaw, pitch; theta: the angle the gap points at;
       t: 0 gap, 1 outlines agree, 2 timber, 3 shut in the mould, 4 cast, 5 machined and bolted;
       out: how far the new segment stands out of its gap; shadow: 0 to 1;
       colours as hex: enamel, wall, lining, shade */
    draw(p) {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      const f = 1 / Math.tan(0.19), D = H0 / 2 * f / p.R, near = D * 0.3, far = D * 3;
      const pr = [f * H0 / W0, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0];
      const off = tr(p.cx / W0 * 2 - 1, 1 - p.cy / H0 * 2, 0);
      gl.uniformMatrix4fv(U('uVP'), false, mul(off, mul(pr, tr(0, 0, -D))));
      gl.uniform3fv(U('uL'), L); gl.uniform3f(U('uE'), 0, 0, D); gl.uniform1f(U('uPlane'), -0.72);
      gl.uniform3fv(U('uC0'), hex(p.enamel)); gl.uniform3fv(U('uC1'), hex(p.wall)); gl.uniform3fv(U('uC2'), hex(p.lining)); gl.uniform3fv(U('uShade'), hex(p.shade));
      gl.uniform1f(U('uSize'), (p.point || 1.7) * dpr);
      const base = mul(ry(p.yaw), mul(rx(p.pitch), rz(p.theta))), t = p.t, S = {};
      const zero = { uNew: 0, uA: 0, uSweep: 0, uClip: 0, uGrain: 0, uHeat: 0, uAlpha: 1, uPoint: 0 };
      const put = (name, m, o, mode) => { const q = Object.assign({}, zero, o); for (const k in q) if (S[k] !== q[k]) { S[k] = q[k]; gl.uniform1f(U(k), q[k]); } gl.uniformMatrix4fv(U('uM'), false, m); gl.drawArrays(mode === undefined ? gl.TRIANGLES : mode, parts[name][0], parts[name][1]); };
      const scene = al => {
        put('body', base, al);
        for (let k = 1; k < 5; k++) put('seg', mul(base, rz(k * SEG)), al);
        for (let k = 1; k < 4; k++) put('bolts', mul(base, rz((k + 0.5) * SEG)), al);
        const seat = mul(base, tr(p.out || 0, 0, 0)), tim = ease(1.15, 1.85, t), o = x => Object.assign({ uNew: 1 }, x, al);
        if (t > 1.15 && t < 3.4) put('rough', seat, o({ uA: 3, uClip: tim < 1 ? 1 : 0, uSweep: -1.05 + 2.1 * tim }));
        if (t >= 3.4) {
          const heat = 1 - ease(3.45, 3.98, t), cut = ease(4.12, 4.62, t), sw = -1.05 + 2.1 * cut;
          if (cut < 1) put('rough', seat, o({ uA: 2, uHeat: heat, uClip: cut > 0 ? -1 : 0, uSweep: sw }));
          if (cut > 0) put('seg', seat, o({ uA: 2, uClip: cut < 1 ? 1 : 0, uSweep: sw }));
        }
        const bolt = ease(4.62, 4.95, t);
        if (bolt > 0) for (const s of [-1, 1]) put('bolts', mul(base, mul(rz(s * SEG / 2), tr(-0.13 * (1 - bolt), 0, 0))), Object.assign({ uGrain: (1 - bolt) * 0.999 }, al));
        const shut = ease(2.12, 2.8, t), gone = ease(3.22, 3.72, t);
        if (shut > 0 && gone < 1) {
          const gap = (1 - shut) * 0.42, g = Math.max((1 - shut) * 1.3 - 0.3, gone, 0) * 0.999, q = Object.assign({ uGrain: g }, al);
          put('cope', mul(seat, tr(0, 0, gap)), q); put('drag', mul(seat, tr(0, 0, -gap)), q);
        }
      };
      if (p.shadow) {
        gl.uniform1f(U('uShadow'), 1); gl.uniform1f(U('uFlat'), 1); gl.disable(gl.DEPTH_TEST); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR);
        scene({ uAlpha: p.shadow }); gl.disable(gl.STENCIL_TEST);
      }
      gl.enable(gl.DEPTH_TEST); gl.uniform1f(U('uShadow'), 0); gl.uniform1f(U('uFlat'), 0); scene({});
      const turn = ease(0.12, 0.8, t), show = ease(0.02, 0.2, t) * (1 - ease(1.45, 1.9, t));
      if (show > 0) { gl.depthMask(false); for (let k = 1; k < 5; k++) put('pts', mul(base, rz((k < 3 ? k : k - 5) * SEG * (1 - turn))), { uPoint: 1, uAlpha: show * 0.8 }, gl.POINTS); gl.depthMask(true); }
    }
  };
}
