SCENES.push(
{ id: 'bakery', name: 'Bakery', font: 'Caprasimo', h: 'Out of the oven by seven.', p: 'Bread proved overnight and baked every morning.', cta: 'See today’s bakes',
  sky: ['#f7c94f', '#f2b33a'], ground: ['#8a4520', '#6b3215'], ink: '#3b1607', btn: ['#3b1607', '#ffe9b0'], panel: '#f5be45',
  draw() {
    const up = s(.05, .6), br = s(.35, .92), H = mix(16, 196, up), W = mix(196, 236, s(.3, .62));
    soft(40, 10, 330, 46, .45); glow(0, -190, 420, '#ff7a1a', .32 * Math.sin(Math.PI * s(.2, 1)));
    const c0 = mixc('#f8ecd0', '#c9782f', br), c1 = mixc('#ead7ae', '#8a4417', br), y = -168;
    const loaf = `M${-W} ${y} C${-W - 26} ${y - H * .62} ${-W * .72} ${y - H} ${-W * .4} ${y - H * .97} C${-W * .15} ${y - H * 1.1} ${W * .2} ${y - H * 1.08} ${W * .42} ${y - H * .97} C${W * .76} ${y - H} ${W + 26} ${y - H * .6} ${W} ${y} Z`;
    D(loaf, L(0, y - H * 1.05, 0, y, [0, c1], [.28, mixc(c0, c1, .35)], [.7, c0], [1, sh(c0, 1.18)]));
    g.save(); g.clip(new Path2D(loaf));
    g.fillStyle = L(-W, 0, W, 0, [0, 'rgba(70,25,0,.35)'], [.3, 'rgba(255,240,200,.18)'], [1, 'rgba(70,25,0,.4)']); g.fillRect(-300, -420, 600, 300);
    const cut = s(.42, .75);
    for (let i = -1; i <= 1; i++) { const x = i * 118; fade(cut, () => { D(`M${x - 46} ${y - H * .42} Q${x - 26} ${y - H * .92} ${x + 48} ${y - H * .93} Q${x + 14} ${y - H * .62} ${x - 46} ${y - H * .42}Z`, L(x - 40, 0, x + 40, 0, '#f3d596', '#dca257')); D(`M${x - 46} ${y - H * .42} Q${x - 26} ${y - H * .92} ${x + 48} ${y - H * .93}`, null, '#7a390f', 5); }); }
    for (let i = 0; i < 150; i++) El(mix(-W, W, rnd(i)), y - H * rnd(i + 200), 1 + 2 * rnd(i + 9), 1 + 1.4 * rnd(i + 5), i % 2 ? al('#fff3d2', .4) : al('#5b260a', .16 * br));
    g.restore();
    P([[-222, -170], [222, -170], [192, 0], [-192, 0]], L(-222, 0, 222, 0, [0, '#2c3136'], [.16, '#7d878f'], [.34, '#b9c2c8'], [.6, '#6b757d'], [1, '#262b30']));
    P([[-222, -170], [222, -170], [192, 0], [-192, 0]], L(0, -170, 0, 0, 'rgba(0,0,0,0)', 'rgba(0,0,0,.35)'));
    RR(-236, -182, 472, 20, 10, L(0, -182, 0, -162, '#dfe5e8', '#6c767d')); steam(0, y - H, s(.72, 1) * .9, 230);
  } },
{ id: 'restaurant', name: 'Restaurant', font: 'Rozha One', h: 'The whole menu on one plate.', p: 'A full thali, served the way it is at home.', cta: 'Book a table', flat: 1,
  sky: ['#8c1530', '#5c0c1f'], ink: '#ffe7c2', btn: ['#f5b52e', '#46050f'], panel: '#741127',
  bg(w, h) { for (let i = 0; i < 90; i++) { const u = (i % 15 + (Math.floor(i / 15) % 2) / 2) / 15 * w, v = Math.floor(i / 15) / 5.4 * h + h * .04; El(u, v, h * .006, h * .006, 'rgba(255,190,90,.14)'); } },
  draw() {
    const cy = -300, R = 292; soft(26, cy + 34, R * 1.17, R * 1.14, .55);
    El(0, cy, R, R, L(-R, cy - R, R, cy + R, '#ffffff', '#aeb7bc', '#e9eef0', '#7f8a90')); El(0, cy, R - 13, R - 13, L(-R, cy - R, R, cy + R, '#8d979d', '#dfe5e8', '#a9b3b8')); El(0, cy, R - 24, R - 24, L(-R, cy - R, R, cy + R, '#e6ebed', '#bcc6cb', '#d7dee1'));
    const drop = (i, fn, x, y) => { const k = land(.04 + i * .078, .18 + i * .078); fade(k * 3, () => { soft(x + 8 + 30 * (1 - k), y + 12 + 40 * (1 - k), 84, 82, .34 * k); at(x, y - 70 * (1 - k), 0, 1 + .4 * (1 - k), fn); }); };
    const bowl = (c, bits) => () => { El(0, 0, 68, 68, L(-68, -68, 68, 68, '#ffffff', '#98a3a9', '#e3e9eb')); El(0, 0, 60, 60, '#7b868c'); El(0, 2, 56, 56, Rad(-14, -14, 78, sh(c, 1.2), c, sh(c, .75))); bits(); g.beginPath(); g.arc(0, 0, 47, 3.5, 4.5); g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.45)'; g.stroke(); };
    const dots = (n, c, r, o = 0) => () => { for (let i = 0; i < n; i++) { const a = rnd(i + o) * TAU, d = 44 * Math.sqrt(rnd(i + o + 50)); El(Math.cos(a) * d, Math.sin(a) * d, r * (.7 + .6 * rnd(i + 9)), r * .62, c, null, 0, a); } };
    const foods = [['#e8a81c', dots(12, '#7a2b08', 4)], ['#3f6f22', () => { for (let i = 0; i < 6; i++) at(-26 + i % 3 * 26, -12 + Math.floor(i / 3) * 26, i, 1, () => RR(-10, -10, 20, 20, 4, '#fff6df', '#d9c79c', 1.5)); }], ['#8f2a12', dots(16, '#54130a', 9, 5)], ['#f4f1e4', dots(20, '#5f8f3a', 3, 9)], ['#f0c98c', dots(12, '#a8601c', 5, 14)], ['#c8480f', dots(14, '#7b1c05', 7, 20)], ['#d98a1f', dots(16, '#f4d06a', 7, 25)]];
    foods.forEach((f, i) => { const a = -2.75 + i * .60; drop(i, bowl(f[0], f[1]), Math.cos(a) * 196, cy + Math.sin(a) * 196); });
    drop(7, () => { El(0, 0, 80, 74, Rad(-14, -14, 90, '#fffdf4', '#efe6cc')); for (let i = 0; i < 260; i++) { const a = rnd(i) * TAU, d = 74 * Math.sqrt(rnd(i + 300)); g.beginPath(); g.ellipse(Math.cos(a) * d, Math.sin(a) * d * .92, 8.5, 2.7, rnd(i + 90) * 3, 0, TAU); paint(i % 5 ? sh('#fbf6e6', .88 + .12 * rnd(i + 4)) : '#f3e2b0'); } dots(6, '#3f7a2a', 4, 70)(); }, 0, cy - 14);
    [[8, -74, 128], [9, -44, 156]].forEach(([i, x, y]) => drop(i, () => { El(0, 0, 88, 84, Rad(-10, -10, 100, '#f5dba6', '#dfb26a', '#b67c37')); for (let k = 0; k < 24; k++) { const a = rnd(k + i) * TAU, d = 72 * Math.sqrt(rnd(k + i + 70)); El(Math.cos(a) * d, Math.sin(a) * d, 4 + 8 * rnd(k), 3 + 5 * rnd(k + 3), al('#7a3f12', .42)); } }, x, cy + y));
    drop(10, () => { for (let k = 0; k < 2; k++) at(k * 26 - 10, k * 14, k * .5, 1, () => { D('M-34 14 A36 36 0 0 1 34 14 Z', '#f6e04a', '#d9b51f', 5); for (let r = -2; r <= 2; r++) Ln([[0, 11], [r * 12, -12 + Math.abs(r) * 5]], '#fff7b8', 2); }); }, 20, cy + 212);
  } },
{ id: 'jewellery', name: 'Jewellery', font: 'Italiana', h: 'Cut once. Worn for good.', p: 'Rings made to order, from the stone up.', cta: 'Book a viewing', dark: 1,
  sky: ['#3a1440', '#1d0822'], ground: ['#4b1b52', '#260c2c'], ink: '#fbe6f3', btn: ['#f0c56d', '#2a0a2e'], panel: '#31113a',
  draw() {
    const cut = s(.08, .5), set = s(.55, .88), y = mix(-490, -394, set), sp = s(.86, 1); glow(0, -330, 430, '#c56bd6', .28); soft(18, 6, 230, 30, .6);
    const cx = 0, cy = -166; g.save(); g.lineWidth = 30; const gold = L(-160, 0, 160, 0, [0, '#7d4d10'], [.18, '#f8dc8e'], [.4, '#c98f2f'], [.62, '#ffedb0'], [.82, '#a86c1b'], [1, '#6a3f0b']);
    El(cx, cy, 150, 150, null, '#6a3f0b', 36); El(cx, cy, 150, 150, null, gold, 31); g.beginPath(); g.arc(cx, cy, 159, 3.4, 5.9); g.strokeStyle = 'rgba(255,250,220,.75)'; g.lineWidth = 4; g.stroke(); El(cx, cy, 136, 136, null, 'rgba(70,35,0,.5)', 3); g.restore();
    P([[-38, -312], [38, -312], [24, -298], [-24, -298]], gold);
    [-1, 1].forEach(d => { const q = [[d * 22, -306], [d * 88, -398]]; Ln(q, '#7a4a0e', 13); Ln(q, '#f3cf78', 8); });
    const rough = [[-74, -66], [-22, -96], [40, -84], [88, -38], [98, 8], [46, 62], [2, 88], [-60, 58], [-102, 6], [-94, -34]], fine = [[-58, -52], [-20, -52], [22, -52], [58, -52], [104, -8], [54, 48], [0, 100], [-54, 48], [-104, -8], [-82, -31]];
    const p = rough.map((q, i) => [mix(q[0], fine[i][0], cut), mix(q[1], fine[i][1], cut)]);
    at(0, y, mix(.35, 0, cut) , .92, () => {
      P(p, L(-90, -60, 90, 90, mixc('#8f97a8', '#f4fbff', cut), mixc('#5b6274', '#9fc4ea', cut), mixc('#7b8396', '#e9f5ff', cut)));
      const F = [[p[0], p[9], [-46, -8]], [p[0], [-46, -8], [0, -52]], [[0, -52], [-46, -8], [46, -8]], [[0, -52], [46, -8], p[3]], [p[3], [46, -8], p[4]], [p[8], p[9], [-46, -8]], [p[8], [-46, -8], p[7]], [[-46, -8], p[7], p[6]], [[-46, -8], [0, -8], p[6]], [[0, -8], [46, -8], p[6]], [[46, -8], p[5], p[6]], [[46, -8], p[4], p[5]]];
      F.forEach((f, i) => { const k = .5 + .5 * Math.sin(live * 1.1 + i * 2.3 + t * 9); P(f, al(['#ffffff', '#7fb2ea', '#dff1ff', '#4b6fae', '#f7d9ff'][i % 5], cut * (.18 + .6 * k)), al('#ffffff', .55 * cut), 1.2); });
      fade(1 - cut, () => { for (let i = 0; i < 9; i++) Ln([[-80 + 170 * rnd(i), -60 + 110 * rnd(i + 9)], [-60 + 150 * rnd(i + 20), -50 + 110 * rnd(i + 30)]], 'rgba(255,255,255,.35)', 2); });
    });
    for (let i = 0; i < 26; i++) { const a = clamp((t - .1 - i * .014) * 5); if (a > 0 && a < 1) P([[0, 0], [9, 3], [4, 11]].map(q => [q[0] + (rnd(i) - .5) * 360 * a, q[1] - 470 + (rnd(i + 5) - .5) * 160 * a + 260 * a * a]), al('#cfd8ea', .8 * (1 - a))); }
    [-1, 1].forEach(d => { Ln([[d * 88, -398], [d * 84, -412]], '#7a4a0e', 15); Ln([[d * 88, -398], [d * 84, -412]], '#ffe39a', 9); });
    [[-50, -430, 0], [66, -396, 2], [8, -330, 4]].forEach(([x, yy, o]) => { const k = sp * Math.pow(Math.max(0, Math.sin(live * 1.5 + o)), 3) , r = 46 * k; if (r > 1) { P([[x, yy - r], [x + r * .1, yy - r * .1], [x + r, yy], [x + r * .1, yy + r * .1], [x, yy + r], [x - r * .1, yy + r * .1], [x - r, yy], [x - r * .1, yy - r * .1]], '#ffffff'); glow(x, yy, r, '#ffffff', .7); } });
  } },
{ id: 'tailor', name: 'Tailor', font: 'Besley', h: 'Seven pieces. One shirt that fits.', p: 'Measured, cut and stitched for you alone.', cta: 'Get measured', flat: 1,
  sky: ['#e0bd87', '#cfa568'], ink: '#1b2347', btn: ['#1b2347', '#ffe9c4'], panel: '#d8b278',
  bg(w, h, cx, b, S) { const q = 60 * S; for (let x = cx % q; x < w; x += q) Ln([[x, 0], [x, h]], 'rgba(90,50,10,.1)', 1); for (let y = b % q; y < h; y += q) Ln([[0, y], [w, y]], 'rgba(90,50,10,.1)', 1); },
  draw() {
    const pc = [['M-128 -478 L-52 -500 L-4 -440 L-4 -60 L-128 -60 Q-118 -260 -128 -340 Z', -118, 26, -.16, 0], ['M128 -478 L52 -500 L4 -440 L4 -60 L128 -60 Q118 -260 128 -340 Z', 118, 18, .15, .05],
      ['M-128 -478 Q-170 -462 -190 -410 L-262 -180 L-190 -158 L-128 -340 Z', -98, -40, -.34, .1], ['M128 -478 Q170 -462 190 -410 L262 -180 L190 -158 L128 -340 Z', 96, -52, .36, .14],
      ['M-54 -502 L0 -442 L-34 -412 L-78 -486 Z', -60, -70, -.6, .22], ['M54 -502 L0 -442 L34 -412 L78 -486 Z', 66, -72, .6, .25], ['M32 -372 L98 -372 L98 -306 L65 -290 L32 -306 Z', 150, 118, .7, .32]];
    const sew = s(.78, .97);
    pc.forEach(([d, dx, dy, r, o], i) => { const k = 1 - ss(.08 + o, .5 + o, t), lift = Math.sin(Math.PI * (1 - k)) * .03;
      g.save(); g.translate(dx * k, dy * k); g.translate(0, -280); g.rotate(r * k); g.scale(1 + lift, 1 + lift); g.translate(0, 280);
      g.save(); g.translate(7 + 12 * k, 10 + 14 * k); D(d, 'rgba(70,35,0,.24)'); g.restore();
      const c = i > 3 ? '#3a56b5' : '#2f479e'; D(d, L(-260, -500, 260, -60, sh(c, 1.18), c, sh(c, .82)));
      g.save(); g.clip(new Path2D(d)); for (let x = -280; x < 280; x += 16) Ln([[x, -520], [x, -40]], 'rgba(255,255,255,.13)', 2); g.restore();
      g.setLineDash([9, 7]); D(d, null, al('#ffffff', .85 * (1 - sew) + .12), 2.4); g.setLineDash([]); D(d, null, 'rgba(10,18,60,.5)', 1.4); g.restore(); });
    fade(sew, () => { g.setLineDash([5, 5]); Ln([[-13, -428], [-13, -62]], 'rgba(255,255,255,.7)', 1.6); Ln([[13, -428], [13, -62]], 'rgba(255,255,255,.7)', 1.6); g.setLineDash([]); Ln([[0, -440], [0, -60]], '#16235c', 2.5); });
    for (let i = 0; i < 6; i++) { const k = land(.76 + i * .03, .86 + i * .03); fade(k, () => at(0, -404 + i * 62, 0, 2.4 - 1.4 * k, () => { El(1, 2, 8, 8, 'rgba(0,0,0,.35)'); El(0, 0, 8, 8, '#fff7e4', '#cdb98c', 1.5); El(-2, 0, 1.3, 1.3, '#7a6640'); El(2.4, 0, 1.3, 1.3, '#7a6640'); })); }
    g.save(); g.translate(0, -8); RR(-290, -16, 580, 30, 3, '#ffd83b'); for (let i = 0; i <= 58; i++) Ln([[-290 + i * 10, -16], [-290 + i * 10, i % 5 ? -8 : 0]], '#5a3a00', 1.4); g.restore();
  } },
{ id: 'perfume', name: 'Perfume and skincare', font: 'Gilda Display', h: 'Orange, jasmine, then rain.', p: 'Small-batch scent, blended and bottled by hand.', cta: 'Find your scent',
  sky: ['#f59a86', '#ef7f6e'], ground: ['#d8584b', '#b8423a'], ink: '#4a0d16', btn: ['#4a0d16', '#ffe3d6'], panel: '#f28c7a',
  draw() {
    const lv = s(.08, .62), cap = land(.66, .86); soft(46, 8, 300, 42, .4, '#5a0a10');
    const slice = (x, y, r, k) => fade(k * 2, () => { soft(x + 8, 4, r * 1.2, 16, .35 * k, '#5a0a10'); at(x, y, (1 - k) * -2.5, k, () => { El(0, 0, r, r, L(-r, -r, r, r, '#ffb02e', '#e56f0c')); El(0, 0, r * .88, r * .88, '#fff0cf'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, b = a + TAU / 9 - .1, q = r * .8; g.beginPath(); g.moveTo(Math.cos((a + b) / 2) * 5, Math.sin((a + b) / 2) * 5); g.arc(0, 0, q, a, b); g.closePath(); paint(Rad(0, 0, q, '#ffc24a', '#f98a16')); } }); });
    slice(-196, -78, 82, land(.12, .34));
    P([[-128, -330], [128, -330], [142, -20], [-142, -20]], 'rgba(255,255,255,.12)');
    const body = () => { g.beginPath(); g.roundRect(-140, -338, 280, 338, [38, 38, 18, 18]); };
    body(); paint(L(-140, 0, 140, 0, [0, 'rgba(255,255,255,.75)'], [.12, 'rgba(255,255,255,.25)'], [.8, 'rgba(255,255,255,.2)'], [1, 'rgba(255,255,255,.62)']));
    g.save(); g.beginPath(); g.roundRect(-116, -314, 232, 284, [24, 24, 10, 10]); g.clip(); g.fillStyle = 'rgba(120,20,20,.14)'; g.fillRect(-140, -340, 280, 340);
    const y = mix(-30, -286, lv), wob = 5 * (1 - s(.62, .8)); g.beginPath(); g.moveTo(-120, 0); for (let x = -120; x <= 120; x += 8) g.lineTo(x, y + wob * Math.sin(x * .045 + live * 3)); g.lineTo(120, 0); g.closePath(); paint(L(-116, 0, 116, 0, [0, '#c9591a'], [.3, '#ffb84d'], [.62, '#f59a2c'], [1, '#b54a12']));
    g.beginPath(); for (let x = -120; x <= 120; x += 8) g.lineTo(x, y + wob * Math.sin(x * .045 + live * 3)); g.strokeStyle = '#ffe2a0'; g.lineWidth = 4; g.stroke();
    for (let i = 0; i < 16; i++) { const u = (live * .22 + rnd(i)) % 1, yy = mix(-34, y, u); fade(lv * .7 * (1 - u), () => El(-95 + 190 * rnd(i + 4), yy, 2 + 4 * rnd(i + 8), 2 + 4 * rnd(i + 8), null, '#fff0c8', 1.6)); } g.restore();
    body(); paint(null, 'rgba(255,255,255,.85)', 3); P([[-122, -296], [-104, -300], [-104, -60], [-122, -56]], L(0, -300, 0, -50, 'rgba(255,255,255,.75)', 'rgba(255,255,255,.1)'));
    RR(-44, -374, 88, 40, 6, L(-44, 0, 44, 0, '#8d5c18', '#ffe7a4', '#b57a27', '#f8d98a', '#7d4d10'));
    fade(s(.6, .78), () => { RR(-74, -224, 148, 132, 3, '#fff6ea'); RR(-66, -216, 132, 116, 2, null, '#a93327', 1.5); Tx('No. 4', 0, -166, '34px "Gilda Display",serif', '#7d1b17'); Tx('Orange, jasmine, rain', 0, -136, '12.5px "Gilda Display",serif', '#7d1b17'); });
    fade(cap * 3, () => { const yy = mix(-620, -466, cap); RR(-60, yy, 120, 96, 14, L(-60, 0, 60, 0, '#2b070c', '#7a2430', '#4a0d16', '#1d0307')); RR(-46, yy + 10, 12, 74, 6, 'rgba(255,255,255,.35)'); });
    const flower = (x, y, r, k) => fade(k * 2, () => at(x, y, k * .8, k * r, () => { for (let i = 0; i < 6; i++) at(0, 0, i / 6 * TAU, 1, () => El(0, -25, 13, 24, L(0, -48, 0, 0, '#ffffff', '#ffdfd4'), 'rgba(180,80,60,.35)', 1)); El(0, 0, 8, 8, '#f6bf3c'); }));
    const leaf = (x, y, r, k) => fade(k * 2, () => at(x, y, r, k, () => { D('M0 0 Q34 -52 0 -112 Q-34 -52 0 0Z', L(-30, 0, 30, 0, '#2f7a45', '#1d5230')); Ln([[0, -4], [0, -100]], 'rgba(255,255,255,.35)', 2); }));
    leaf(176, -10, .9, land(.3, .48)); leaf(186, -8, .2, land(.34, .52)); flower(176, -36, 1.15, land(.36, .56)); flower(234, -22, .8, land(.42, .62)); flower(-104, -20, .72, land(.48, .66));
  } },
{ id: 'real-estate', name: 'Real estate', font: 'Jost', h: 'Drawn on Monday. Home by Diwali.', p: 'Follow the build from first line to front door.', cta: 'Visit the site', flat: 1, dark: 1,
  sky: ['#2360bd', '#173f86'], ink: '#ffffff', btn: ['#ffd34d', '#102c61'], panel: '#1d4fa1',
  bg(w, h, cx, b, S) { const q = 40 * S; for (let x = cx % q, i = 0; x < w; x += q, i++) Ln([[x, 0], [x, h]], `rgba(255,255,255,${i % 4 ? .05 : .11})`, 1); for (let y = b % q, i = 0; y < h; y += q, i++) Ln([[0, y], [w, y]], `rgba(255,255,255,${i % 4 ? .05 : .11})`, 1); },
  draw() {
    g.translate(0, -262); const pl = s(0, .24), w1 = land(.24, .5), w2 = land(.46, .7), fin = s(.66, .84), lit = s(.84, 1), W = '#fdfaf3';
    const trace = (x, y, w, d, k, c = '#fff', lw = 3) => { const p = [[x, y], [x + w, y], [x + w, y + d], [x, y + d], [x, y]], len = 2 * (w + d) * k; let q = 0, o = [I(...p[0])]; for (let i = 1; i < 5 && q < len; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), u = Math.min(1, (len - q) / l); o.push(I(mix(p[i - 1][0], p[i][0], u), mix(p[i - 1][1], p[i][1], u))); q += l; } if (o.length > 1) Ln(o, c, lw); };
    fade(fin, () => { floor(-210, -190, 430, 420, L(-300, 0, 300, 0, '#7cc06a', '#4d9c56')); floor(-20, 150, 60, 80, '#e9e2d2'); floor(70, 128, 130, 72, '#dfe9ee'); floor(78, 136, 114, 56, L(0, 100, 0, 200, '#46c6e0', '#1c8fc0')); });
    trace(-210, -190, 430, 420, pl, 'rgba(255,255,255,.55)', 2); fade(1 - w1, () => { trace(-20, -150, 60, 280, clamp(pl * 1.4 - .4), 'rgba(255,255,255,.7)', 2); trace(-160, -20, 270, 80, clamp(pl * 1.4 - .4), 'rgba(255,255,255,.7)', 2); }); trace(-160, -150, 290, 280, pl, '#ffffff', 4);
    const win = (fn, dark) => fn(mixc(dark, '#ffd66e', lit));
    if (w1 > 0) { const h = 104 * w1; soft(...I(150, 130), 150, 40, .3 * w1); box(-160, -150, 0, 290, 280, h, [sh(W, .96), sh('#f3ead9', .97), '#c9bda6']);
      if (w1 > .97) fade(fin, () => { win(c => { faceL(-140, 130.5, 18, 100, 66, c, '#4a3a28', 3); faceL(56, 130.5, 18, 58, 66, c, '#4a3a28', 3); faceR(130.5, -120, 18, 100, 66, sh(c, .92), '#4a3a28', 3); faceR(130.5, 10, 18, 90, 66, sh(c, .92), '#4a3a28', 3); }, '#5c86a8'); faceL(-16, 130.5, 0, 46, 82, '#a34a1e', '#5d2608', 2); Ln([I(-90, 131, 18), I(-90, 131, 84)], '#4a3a28', 3); }); }
    if (w2 > 0) { const z = 104 + 190 * (1 - w2) * .7; fade(w2 * 3, () => { box(-120, -150, z, 250, 300, 12, ['#e9e0cf', '#8b5a34', '#6f4526']); box(-110, -150, z + 12, 240, 290, 92, [W, '#b9783f', '#8c5629']); for (let i = 0; i < 16; i++) Ln([I(-110 + i * 15, 140.4, z + 12), I(-110 + i * 15, 140.4, z + 104)], 'rgba(60,25,0,.22)', 1.5); box(-122, -160, z + 104, 262, 312, 10, ['#ffffff', '#dcd2bf', '#b3a78f']);
      fade(fin, () => win(c => { faceL(-86, 140.8, z + 28, 176, 62, c, '#3b2412', 3); [0, 1, 2].forEach(i => Ln([I(-42 + i * 44, 141, z + 28), I(-42 + i * 44, 141, z + 90)], '#3b2412', 3)); faceR(130.8, -118, z + 28, 84, 62, sh(c, .92), '#3b2412', 3); faceR(130.8, 6, z + 28, 100, 62, sh(c, .92), '#3b2412', 3); }, '#7fa6c4')); }); }
    fade(fin, () => { for (let i = 0; i < 6; i++) { const [dx, dy, z] = [[-70, 200, 104 + 62], [-70, 200, 166]][i % 2]; } glow(...I(0, 146, 60), 260, '#ffcf66', .3 * lit); [[-190, 196, 1], [200, -168, 1.1], [-186, 80, .7]].forEach(([x, y, k]) => { const q = I(x, y), u = land(.68, .86) * k; soft(q[0] + 8, q[1], 44 * k, 14, .35); at(q[0], q[1], 0, u, () => { Ln([[0, 0], [0, -46]], '#6b4020', 9); [[0, -92, 42], [-26, -68, 30], [26, -70, 30]].forEach(c => El(...c, c[2], Rad(c[0] - 10, c[1] - 14, c[2] * 1.4, '#6fc267', '#2b7a41'))); }); }); });
  } },
{ id: 'interiors', name: 'Interior design', font: 'Syne', h: 'It was always a good room.', p: 'We plan it, paint it and furnish it around you.', cta: 'Start a project', flat: 1,
  sky: ['#d6c3f0', '#bfa6e2'], ink: '#2c1547', btn: ['#2c1547', '#f3e8ff'], panel: '#cbb5e9',
  draw() {
    g.translate(0, -330); const N = 300, H = 262, pt = s(.04, .3), wallL = '#c9c5bd', wallR = '#aeaaa2'; const Z = (o, fn) => { const k = land(o, o + .15); fade(k * 3, () => { g.save(); g.translate(0, -150 * (1 - k)); fn(k); g.restore(); }); };
    g.save(); g.translate(0, 24); soft(30, 165, 380, 170, .3, '#2c1547'); g.restore(); box(-10, -10, -16, N + 10, N + 10, 16, ['#ded6c8', '#8f877a', '#756d61']);
    // back walls: paint rolls up them
    faceR(0, 0, 0, N, H, wallL); faceL(0, 0, 0, N, H, wallR); faceR(0, 0, 0, N, H * pt, '#f08a5d'); faceL(0, 0, 0, N, H * pt, '#d96f45');
    P([I(0, 0, H), I(N, 0, H), I(N, -10, H), I(-10, -10, H), I(-10, N, H), I(0, N, H)], '#fbf5ea');
    fade(s(.1, .28), () => { for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) floor(i * 30, j * 75, 29, 74, sh('#c98f56', .9 + .16 * rnd(i * 4 + j))); });
    faceL(150, .5, 92, 104, 122, L(0, -200, 0, 0, '#bfe8fb', '#eaf8ff'), '#fffaf0', 8); Ln([I(202, 1, 92), I(202, 1, 214)], '#fffaf0', 5); fade(s(.2, .4) * .28, () => floor(120, 60, 110, 170, '#fff3c4'));
    Z(.28, () => { floor(64, 84, 190, 170, '#fdf3e0', '#2f7f7a', 5); floor(84, 104, 150, 130, null, '#e8b23a', 4); });
    Z(.62, () => { [[60, 150, 64, 78, '#2f7f7a'], [146, 156, 50, 60, '#f5c843'], [214, 142, 50, 84, '#fdf3e0']].forEach(([y, z, d, h, c]) => { faceR(1, y, z, d, h, c, '#3a2415', 4); const q = I(1, y + d / 2, z + h * .45); El(q[0], q[1], 11, 15, sh(c, .6)); }); });
    Z(.38, () => { const c = '#2f8f88'; box(14, 62, 0, 84, 206, 22, sh(c, .8)); box(14, 62, 22, 24, 206, 74, c); box(38, 82, 22, 62, 166, 26, sh(c, 1.12)); box(14, 62, 22, 84, 22, 46, c); box(14, 246, 22, 84, 22, 46, c); Ln([I(100, 165, 48), I(38, 165, 48)], sh(c, .7), 2.5); box(42, 90, 48, 14, 48, 40, '#f5c843'); box(42, 200, 48, 14, 40, 36, '#fdf3e0'); });
    Z(.52, () => { box(140, 130, 0, 8, 8, 34, '#5b3414'); box(196, 130, 0, 8, 8, 34, '#5b3414'); box(196, 206, 0, 8, 8, 34, '#5b3414'); box(140, 206, 0, 8, 8, 34, '#5b3414'); box(134, 124, 34, 76, 96, 9, '#a8693a'); box(150, 142, 43, 30, 42, 6, '#d9483b'); const q = I(186, 200, 43); El(q[0], q[1], 11, 5, '#ffffff'); RR(q[0] - 9, q[1] - 13, 18, 13, 3, '#ffffff'); });
    Z(.72, () => { box(196, 14, 0, 82, 40, 62, '#a8693a'); faceL(200, 54.5, 6, 36, 50, '#c88650', '#5b3414', 1.5); faceL(240, 54.5, 6, 34, 50, '#c88650', '#5b3414', 1.5); const q = I(214, 34, 62); D(`M${q[0] - 9} ${q[1]} l3 -28 h12 l3 28z`, '#fdf3e0'); });
    Z(.8, () => { const q = I(40, 26); El(q[0], q[1], 17, 8, '#3a2415'); Ln([q, [q[0], q[1] - 158]], '#3a2415', 5); const on = s(.92, 1); glow(q[0], q[1] - 168, 190, '#ffe09a', .55 * on); P([[q[0] - 20, q[1] - 196], [q[0] + 20, q[1] - 196], [q[0] + 36, q[1] - 148], [q[0] - 36, q[1] - 148]], mixc('#f3e6cc', '#ffe9a6', on)); });
    Z(.66, k => { const q = I(262, 92); El(q[0], q[1], 24, 11, 'rgba(40,20,0,.25)'); P([[q[0] - 22, q[1] - 40], [q[0] + 22, q[1] - 40], [q[0] + 16, q[1]], [q[0] - 16, q[1]]], L(q[0] - 22, 0, q[0] + 22, 0, '#ffffff', '#cfc4b4')); for (let i = 0; i < 7; i++) at(q[0], q[1] - 40, (i - 3) * .36 + .03 * Math.sin(live + i), .75 + .3 * rnd(i), () => D('M0 0 Q26 -50 0 -112 Q-26 -50 0 0Z', i % 2 ? '#2f8a4e' : '#216b3b')); });
  } },
{ id: 'solar', name: 'Solar', font: 'Outfit', h: 'Today’s sun, tonight’s light.', p: 'Rooftop panels and a battery that carries you past dark.', cta: 'Get a quote', dark: 1,
  sky: () => [mixc('#1b66a8', '#0b1236', s(.55, .86)), mixc('#2a7dbd', '#26306e', s(.6, .9))], ground: () => [mixc('#4fa04a', '#14323a', s(.55, .86)), mixc('#357a3a', '#0c2029', s(.55, .86))], ink: '#ffffff', btn: ['#ffd23f', '#1a2350'], panel: '#1b3f86',
  bg(w, h, cx, b, S) { const n = s(.66, .92); for (let i = 0; i < 90; i++) El(rnd(i) * w, rnd(i + 99) * h * .62, 1 + rnd(i + 7) * 1.4 * S, 1 + rnd(i + 7) * 1.4 * S, al('#ffffff', n * (.4 + .5 * Math.sin(live * 1.4 + i) ** 2))); },
  draw() {
    const day = clamp(t / .74), a = Math.PI * (1.02 - day * 1.04), sx = Math.cos(a) * 330, sy = -170 - Math.sin(a) * 430, up = 1 - s(.68, .76), n = s(.64, .9), ch = s(.08, .7), use = s(.86, 1) * .22;
    fade(up, () => { const c = mixc('#ffe066', '#ff8a3c', Math.abs(day - .5) * 2); glow(sx, sy, 190, c, .75); El(sx, sy, 44, 44, c); }); fade(n, () => { El(235, -545, 30, 30, '#f5f1d8'); El(248, -553, 27, 27, sh('#16204e', 1)); });
    soft(20, 6, 360, 34, .4); const dk = c => mixc(c, mixc(c, '#17204c', .62), n);
    P([[-215, -190], [185, -190], [185, 0], [-215, 0]], L(-215, 0, 185, 0, dk('#fff4df'), dk('#e6d2b0')));
    P([[-245, -186], [215, -186], [150, -352], [-180, -352]], dk('#7a3b2a')); P([[-245, -186], [215, -186], [213, -174], [-243, -174]], dk('#4a2016'));
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const q = (u, v) => { const y = mix(-340, -202, v), k = mix(158, 208, v); return [mix(-k - 12, k - 18, u) , y]; }, A = .01, u0 = c / 5 + A, u1 = (c + 1) / 5 - A, v0 = r / 2 + .02, v1 = (r + 1) / 2 - .02; P([q(u0, v0), q(u1, v0), q(u1, v1), q(u0, v1)], L(-200, -340, 200, -200, dk('#1d3f8f'), dk('#2f64c4'), dk('#16306f')), dk('#d8e4ef'), 2.5); for (let i = 1; i < 4; i++) Ln([q(mix(u0, u1, i / 4), v0), q(mix(u0, u1, i / 4), v1)], al('#bcd6ff', .3), 1); Ln([q(u0, (v0 + v1) / 2), q(u1, (v0 + v1) / 2)], al('#bcd6ff', .3), 1); const g0 = Math.max(0, 1 - Math.abs((c + .5) / 5 - day) * 3) * up; P([q(u0, v0), q(u1, v0), q(u1, v1), q(u0, v1)], al('#fff6c8', .5 * g0)); }
    const w = mixc(dk('#8fc0dd'), '#ffd86b', s(.76, .86)); [[-180, -148, 84, 84], [82, -148, 74, 84]].forEach(q => { glow(q[0] + q[2] / 2, q[1] + 42, 120, '#ffcf5a', .5 * n); RR(...q, 3, w, dk('#6b4a30'), 6); Ln([[q[0] + q[2] / 2, q[1]], [q[0] + q[2] / 2, q[1] + 84]], dk('#6b4a30'), 4); }); RR(-54, -138, 72, 138, 3, dk('#c2512f'), dk('#6b4a30'), 5); El(4, -66, 4, 4, '#ffe08a');
    Ln([[196, -186], [196, -78], [228, -78]], dk('#33415e'), 6); for (let i = 0; i < 4; i++) { const u = (live * .5 + i / 4) % 1, d = u * 140; fade(up * s(.04, .12), () => El(196 + Math.max(0, d - 108), Math.min(-78, -186 + d), 5, 5, '#ffe066')); }
    RR(226, -176, 92, 176, 10, L(226, 0, 318, 0, dk('#ffffff'), dk('#ccd6e0')), dk('#9fb0c0'), 2); RR(250, -152, 44, 118, 6, '#13233f'); const lv = clamp(ch - use), hh = 108 * lv; RR(255, -39 - hh, 34, hh, 4, L(0, -150, 0, -36, '#8df07a', '#35c46a')); glow(272, -92, 90, '#57e07c', .35 * n); Tx(Math.round(lv * 100) + '%', 272, -14, '700 19px Outfit,sans-serif', dk('#24344f') === '#24344f' ? '#24344f' : mixc('#24344f', '#dfe9ff', n));
  } },
{ id: 'homestay', name: 'Homestay', font: 'Yeseva One', h: 'Stay until the stars come out.', p: 'Two rooms, one valley and no traffic.', cta: 'Check dates', dark: 1,
  sky: () => [mixc(mixc('#1c6672', '#a83f30', s(.2, .5)), '#0d1238', s(.5, .88)), mixc(mixc('#3f8f8d', '#d06a35', s(.2, .5)), '#3a3a7c', s(.55, .9))], ground: () => [mixc('#5d8f3f', '#152a30', s(.4, .88)), mixc('#3d6a30', '#0c1a20', s(.4, .88))], ink: '#ffffff', btn: ['#ffdf8f', '#1d2147'], panel: '#24305f',
  bg(w, h, cx, b, S, gy) { const n = s(.4, .88), st = s(.66, .95); for (let i = 0; i < 130; i++) El(rnd(i) * w, rnd(i + 40) * gy * .75, (.6 + rnd(i + 7) * 1.5) * S, (.6 + rnd(i + 7) * 1.5) * S, al('#ffffff', st * (.35 + .6 * Math.sin(live + i) ** 2)));
    const sy = mix(gy - 330 * S, gy + 60 * S, s(0, .5)); glow(cx - 190 * S, sy, 170 * S, '#ffe9a8', .8 * (1 - s(.44, .54))); fade(1 - s(.46, .52), () => El(cx - 190 * S, sy, 36 * S, 36 * S, '#fff2c2')); const my = mix(gy - 40 * S, gy - 520 * S, s(.55, 1)); fade(s(.58, .7), () => { glow(cx + 180 * S, my, 130 * S, '#dfe6ff', .5); El(cx + 180 * S, my, 30 * S, 30 * S, '#f7f5e6'); });
    [['#35736f', '#2a2f66', 250, 340, 1], ['#2a6156', '#1e2652', 165, 250, 2], ['#3f7a4f', '#162240', 80, 170, 3]].forEach(([a, c, hi, wl, k]) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 8; x += 8) g.lineTo(x, gy - (hi * (.62 + .5 * n1(x / (wl * S) + k * 13)) + 14 * n1(x / (40 * S) + k)) * S); g.lineTo(w, h); g.closePath(); paint(mixc(a, c, n)); }); },
  draw() {
    const n = s(.4, .88), lit = s(.52, .68), dk = c => mixc(c, mixc(c, '#101a3e', .68), n); soft(20, 8, 300, 34, .45);
    const pine = (x, y, k) => at(x, y, 0, k, () => { RR(-7, -30, 14, 30, 2, dk('#5b3a1f')); for (let i = 0; i < 4; i++) P([[0, -270 + i * 48], [36 + i * 15, -150 + i * 40], [-36 - i * 15, -150 + i * 40]], L(-70, 0, 70, 0, dk('#3f8a4c'), dk('#1c5a35'))); });
    pine(-262, -26, 1.15); pine(250, -30, 1.3); pine(-204, -10, .8);
    P([[-150, 0], [150, 0], [0, -330]], L(-150, 0, 150, 0, dk('#c98a4e'), dk('#9a5f30'))); for (let i = 1; i < 16; i++) { const y = -i * 20, k = 150 * (1 + y / 330); Ln([[-k, y], [k, y]], 'rgba(50,20,0,.2)', 1.5); }
    glow(0, -110, 260, '#ffbf55', .55 * lit); const w = mixc(dk('#9fd0d6'), '#ffd46a', lit); P([[-84, -118], [84, -118], [0, -302]], w, dk('#4a2a14'), 7); Ln([[0, -300], [0, -118]], dk('#4a2a14'), 6); Ln([[-46, -200], [46, -200]], dk('#4a2a14'), 5);
    RR(-34, -98, 68, 98, 3, dk('#2f6d73'), dk('#4a2a14'), 6); El(20, -48, 4, 4, '#ffe08a'); RR(-112, -86, 56, 52, 3, w, dk('#4a2a14'), 5); RR(56, -86, 56, 52, 3, w, dk('#4a2a14'), 5);
    Ln([[-190, 6], [0, -352], [190, 6]], dk('#5a2c1c'), 25); Ln([[-190, -3], [0, -362], [190, -3]], dk('#8a4430'), 9); P([[70, -300], [100, -300], [100, -200], [70, -246]], dk('#7b6a60')); steam(86, -306, .55 * s(.45, .7), 200, '#e8ecff');
    RR(-196, -8, 392, 12, 3, dk('#a9713f')); for (let i = 0; i < 9; i++) { const x = -176 + i * 44; El(x, -22, 6, 7, mixc(dk('#e9dcc0'), '#ffe08a', lit)); glow(x, -22, 40, '#ffcf66', .6 * lit); }
    for (let i = 0; i < 16; i++) { const k = Math.max(0, Math.sin(live * 1.2 + i * 1.9)); glow(-320 + 640 * rnd(i) + 30 * n1(live * .3 + i), -20 - 150 * rnd(i + 9) + 20 * n1(live * .4 + i * 3), 14, '#e8ff8a', .95 * k * s(.75, .95)); }
  } });
