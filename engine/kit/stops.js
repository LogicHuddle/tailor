/* tailor-kit stops v1 */
// The stops driver for a drawn object: the object stays pinned and changes over n scroll stops while the words beside
// it change. It joins the shell's one loop (Tailor.add) and never calls requestAnimationFrame itself. Needs draw.js.
//   TailorStops({ section, canvas, stops, buttons, t, scene, side, stills })
// scene is gallery-style: { sky, ground, flat, dark, bg, draw }. The kit's stage always paints the wall (sky), the light
// pool (unless dark), bg and the floor (ground), and sizes and places the object; a scene with no sky gets a plain wall
// from the background behind the canvas, a little lighter at the top. __hero.ground says whether it gave sky and ground (or sky and flat);
// __hero.bare(t, live) paints the stage at t with no object (still.mjs measures the object against it).
// Without script the stills show and the canvas is hidden; the driver adds is-live. Under reduced motion (read live
// from matchMedia each frame) it adds is-calm, draws the last stop once and leaves the stops to the page's CSS.
// live (the small motion: steam, a bob) rests 5 s after the last scroll change or stop button press, easing to a stop
// over the last second, and starts again on the next one; a frame where nothing moved is not painted again.
// A scene gets its helpers by destructuring K at the top of draw, once per frame (t and live are read then):
//   draw({ left, right }, K) { const { g, t, live, s, land, P, El, soft, glow, steam, box, I } = K; ... }
window.TailorStops = function (o) {
  const sec = o.section, cv = o.canvas, stops = [...o.stops], btn = o.buttons ? [...o.buttons] : [], T = o.t, n = stops.length;
  const side = o.side ?? .72, sc = o.scene, K = TailorDraw(cv.getContext('2d')), mq = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = K.clamp, ss = K.ss, mix = K.mix;
  let on = false, shown = null, cur = -1, held = false, calm = null, drawn = '', last = 0, clock = 0, rect = null, ih = innerHeight;
  let want0 = null, stirred = performance.now(), paints = 0;
  const REST = 5;     // seconds after the last input that live stops
  const wall = (() => {     // the first background behind the canvas that shows, as #rrggbb (any CSS colour form)
    const q = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    for (let e = cv.parentElement; e; e = e.parentElement) {
      q.clearRect(0, 0, 1, 1); q.fillStyle = 'transparent'; q.fillStyle = getComputedStyle(e).backgroundColor; q.fillRect(0, 0, 1, 1);
      const d = q.getImageData(0, 0, 1, 1).data; if (d[3] > 200) return '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('');
    }
    return '#ffffff';
  })();
  const sky = sc.sky ?? [K.mixc(wall, '#ffffff', .1), wall];

  const fit = () => { const r = cv.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
  const paint = (tt, live, draw = sc.draw) => {
    fit(); paints++; const w = cv.width, h = cv.height, phone = w < h * 1.15; K.frame(tt, live);
    K.stage({ w, h, phone, side, flat: sc.flat, sky, ground: sc.ground, dark: sc.dark, bg: sc.bg }, draw);
  };
  // 0 to n-1: whole numbers are the stops. The object rests at each stop and changes between them.
  const progress = () => clamp(-rect.top / Math.max(1, (rect.height - ih) * .95)) * (n - 1);
  const place = v => { const i = Math.max(0, Math.min(n - 2, Math.floor(v))), f = v - i; return { i, f, t: n < 2 ? T[0] : mix(T[i], T[i + 1], ss(.2, .84, f)) }; };
  const words = v => {
    const { i, f } = place(v);
    stops.forEach((el, k) => { const a = n < 2 ? 1 : k === i ? 1 - ss(.2, .36, f) : k === i + 1 ? ss(.66, .82, f) : 0; el.style.opacity = a; el.style.visibility = a < .01 ? 'hidden' : 'visible'; });
    const c = Math.round(v); if (c !== cur) { cur = c; btn.forEach((b, k) => k === c ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
  };
  const plain = () => { stops.forEach(el => { el.style.opacity = el.style.visibility = ''; }); };

  sec.classList.add('is-live');
  if (!mq.matches) { rect = sec.getBoundingClientRect(); words(progress()); }     // no frame with every stop showing
  for (const im of [o.stills?.wide, o.stills?.phone]) if (im) im.hidden = true;
  new IntersectionObserver(es => es.forEach(e => { on = e.isIntersecting; if (!on) { cv.width = cv.height = 1; shown = null; drawn = ''; } })).observe(cv);
  btn.forEach((b, k) => b.addEventListener('click', () => { stirred = performance.now(); const r = sec.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * .95 * k / Math.max(1, n - 1), behavior: calm ? 'auto' : 'smooth' }); }));

  Tailor.add({
    read() { rect = sec.getBoundingClientRect(); ih = innerHeight; },
    write() {
      const now = performance.now(), dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      const c = mq.matches;
      if (c !== calm) { calm = c; sec.classList.toggle('is-calm', c); shown = null; drawn = ''; cur = -1; if (c) { plain(); btn.forEach((b, k) => k === n - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); } else words(progress()); }
      if (held || !on) return;
      if (calm) { fit(); const key = cv.width + 'x' + cv.height; if (key !== drawn) { paint(T[n - 1], 2); drawn = key; } return; }
      const want = progress();
      if (want0 === null || Math.abs(want - want0) > 1e-4) { want0 = want; stirred = now; }
      clock += dt * (1 - ss(REST - 1, REST, (now - stirred) / 1000));     // the clock slows to 0, the picture is untouched
      shown = shown === null || Math.abs(want - shown) < 1e-4 ? want : shown + (want - shown) * (1 - Math.exp(-9 * dt));
      fit(); const key = cv.width + 'x' + cv.height + ':' + shown + ':' + clock;
      if (key !== drawn) { paint(place(shown).t, clock); drawn = key; }
      words(shown);
    },
  });

  window.__hero = { kit: 'stops v1', stops: T, ground: !!(sc.sky && (sc.ground || sc.flat)), draw(tt, live = 0) { held = true; paint(tt, live); }, bare(tt, live = 0) { held = true; paint(tt, live, () => {}); }, hold(v) { held = !!v; if (!held) drawn = ''; }, get paints() { return paints; } };
};
