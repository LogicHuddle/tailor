// The page side of the ride: scroll, play, buttons, clock, sound.
import './main.js';
const sec = document.querySelector('#climb'), stage = sec.querySelector('.stage'), canvas = stage.querySelector('canvas'), cards = [...sec.querySelectorAll('.stop')], $ = s => sec.querySelector(s), all = s => [...sec.querySelectorAll(s)], last = raigadScene.last, bar = document.querySelector('[data-nav]');
const clockEl = $('.clock'), numEl = $('.metres'), dot = $('.route .dot'), dash = $('.dash'), seasonB = $('[data-season]'), lostB = $('[data-lost]'), soundB = $('[data-sound]'), playB = all('[data-play]'), viewB = $('[data-view]');
const phone = matchMedia('(max-width: 760px)').matches || matchMedia('(pointer: coarse)').matches && innerWidth < 1000, narrow = () => innerWidth <= 760, PACE = .8;
let api = null, goal = 0, pos = 0, shown = false, active = -1, frames = 0, dirty = true, hold = 0, drift = 1, playing = false, still = false, hillView = false, along = 0, wait = 0, touched = false, aboard = false, wasClock = '', wasNum = '', top = 0, high = 1, vh = 1, curve = [];
const give = () => { sec.classList.remove('live', 'ready'); stage.classList.remove('aboard'); bar.classList.remove('away'); api = null; };

if (sec.classList.contains('live')) raigadScene.create(canvas, { phone }).then(a => { api = a; place(); draw(); requestAnimationFrame(() => sec.classList.add('ready')); if (/[?&]debug/.test(location.search)) window.A = a; }).catch(e => { give(); console.warn('3D scene off:', e.message); });
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); give(); });
const place = () => { api?.offset(narrow() ? 0 : .14, narrow() ? -.13 : .0); dirty = true; };
let w0 = innerWidth, h0 = innerHeight; addEventListener('resize', () => { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 120) return; w0 = innerWidth; h0 = innerHeight; api?.resize(); place(); });

// The height of the ride, drawn once under the frame.
function draw() { curve = api.ride.profile(120); const y = v => (34 - (v - 4.5) / 5.5 * 30).toFixed(1), d = curve.map((v, i) => `${i ? 'L' : 'M'}${(i / 120 * 600).toFixed(1)} ${y(v)}`).join(''), r = api.ride, u = s => ((s - r.sAt[0]) / (r.len - r.sAt[0]) * 600).toFixed(1); $('.route .hill').setAttribute('d', d + 'V40H0Z'); $('.route .way').setAttribute('d', d); $('.route .marks').setAttribute('d', r.sAt.map(s => { const h = y(curve[Math.round(u(s) / 5)]); return `M${u(s)} ${h}V40`; }).join('')); }

const spanY = () => high - 2 * vh, topY = () => sec.getBoundingClientRect().top + scrollY, press = (b, v) => b.setAttribute('aria-pressed', String(v)), q01 = () => Math.min(1, Math.max(0, (scrollY - topY()) / spanY()));
const show = () => { playB.forEach(b => press(b, playing)); press(viewB, hillView); dirty = true; };
const setPlay = v => { touched = true; playing = v; still = !v; if (v) { hillView = false; let q = q01() * last; if (q > last - .05) q = 0; along = api.ride.along(q); } show(); };
playB.forEach(b => b.addEventListener('click', () => setPlay(!playing)));
viewB.addEventListener('click', () => { touched = true; hillView = !hillView; if (hillView) playing = false; still = false; show(); });
const flip = (b, f) => b.addEventListener('click', () => { touched = true; const v = b.getAttribute('aria-pressed') !== 'true'; press(b, v); f(v); dirty = true; });
flip(seasonB, v => api?.season(v ? 0 : 1)); flip(lostB, v => api?.lost(v ? 0 : 1));

// Wind, made here and off until asked for.
let snd = null; flip(soundB, v => { if (!snd) { const c = new (window.AudioContext || window.webkitAudioContext)(), n = c.sampleRate * 4, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { l = l * .985 + (Math.random() * 2 - 1) * .015; d[i] = l * 7 * Math.min(1, i / 4000, (n - i) / 4000); } const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = .5; g.gain.value = 0; s.connect(f).connect(g).connect(c.destination); s.start(); snd = { c, f, g, on: false }; } snd.on = v; if (v) snd.c.resume(); });

// Drag to look round. On touch, only a clear sideways move counts, so scrolling is never caught.
let down = null; stage.addEventListener('pointerdown', e => { touched = true; if (!api || e.target.closest('a, button')) return; down = { x: e.clientX, y: e.clientY, on: e.pointerType === 'mouse', touch: e.pointerType !== 'mouse', id: e.pointerId }; });
addEventListener('pointermove', e => { if (!down || e.pointerId !== down.id) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (!down.on) { if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.6) return; down.on = true; } api?.drag(aboard ? -dx : dx, down.touch ? 0 : dy); down.x = e.clientX; down.y = e.clientY; stage.classList.add('held'); dirty = true; });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (down) { down = null; api?.release(); stage.classList.remove('held'); dirty = true; } });

// Any scroll of the visitor's own takes the ride over from the player.
const own = () => { touched = true; if (playing) { playing = false; show(); } };
addEventListener('wheel', own, { passive: true }); addEventListener('touchmove', () => { if (!down?.on) own(); }, { passive: true }); addEventListener('keydown', e => { touched = true; if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', 'Escape'].includes(e.key) || e.key === ' ' && !e.target.closest?.('button, a')) own(); }); document.addEventListener('click', e => { if (e.target.closest?.('a')) own(); });

loop.add({
  read() { const r = sec.getBoundingClientRect(); top = r.top; high = r.height; vh = innerHeight; shown = r.bottom > 0 && r.top < vh; },
  write(dt, calm, raw) {
    if (!sec.classList.contains('live')) { if (active !== -1) { active = -1; cards.forEach(c => { c.classList.remove('on'); c.inert = false; }); } return; }
    if (snd) { const v = snd.on && shown && !document.hidden && api ? .05 + api.aboard * .10 + api.rush * .16 : 0; snd.g.gain.value += (v - snd.g.gain.value) * .06; snd.f.frequency.value = 330 + (api?.rush || 0) * 420 + Math.sin(performance.now() / 2300) * 90; }
    if (!shown) { if (aboard) { aboard = false; stage.classList.remove('aboard'); bar.classList.remove('away'); } return; } if (document.hidden) return;
    // Left alone at the top, the ride sets off by itself.
    if (api && !calm && !touched && !playing && scrollY < 4) { wait += dt; if (wait > 5) { setPlay(true); } }
    if (playing && api && !calm) { along = Math.min(api.ride.len, along + dt * PACE * (1 - .62 * Math.exp(-((along - api.ride.sAt[7]) ** 2) / .5))); const q = api.ride.back(along) / last; scrollTo({ top: topY() + q * spanY(), behavior: 'instant' }); top = -q * spanY(); if (along >= api.ride.len - .03) { playing = false; show(); } }
    goal = Math.min(1, Math.max(0, -top / (high - 2 * vh))) * last; if (calm) goal = Math.round(goal);
    const was = pos; pos = calm ? goal : pos + (goal - pos) * (1 - Math.exp(-dt * 6)); if (Math.abs(goal - pos) < .0004) pos = goal;
    const on = !!api && !hillView && (playing || goal > .03) && top > -(high - vh * 1.55); if (on !== aboard) { aboard = on; stage.classList.toggle('aboard', on); bar.classList.toggle('away', on); dirty = true; } api?.board(on);
    const n = Math.min(last, Math.round(goal - .08)), up = n === 7 && goal > 7.17 ? -2 : n; /* The throne's card leaves before it could cover the statue. */ if (up !== active) { active = up; cards.forEach((c, i) => { c.classList.toggle('on', i === up); c.inert = i !== up; }); stage.dataset.stop = n; }
    if (!api) return;
    drift += ((still ? 0 : 1) - drift) * (1 - Math.exp(-dt * 1.4)); if (dirty) { hold = 150; dirty = false; }
    if (was === pos && hold <= 0 && frames > 3 && (calm || drift < .02)) return;
    hold--; frames++; api.set(pos); api.draw(dt, calm, calm ? 0 : drift); if (!calm) api.pace(raw);
    const mins = Math.round((9.5 * 60 + pos / last * (18.6 - 9.5) * 60) / 5) * 5, c = `${(Math.floor(mins / 60) + 11) % 12 + 1}.${String(mins % 60).padStart(2, '0')} ${mins < 720 ? 'am' : 'pm'}`; if (c !== wasClock) clockEl.textContent = wasClock = c;
    const m = `${Math.round(api.height() / 5) * 5} m`; if (m !== wasNum) numEl.textContent = wasNum = m;
    const k = (api.ride.along(pos) - api.ride.sAt[0]) / (api.ride.len - api.ride.sAt[0]), i = k * 120, a = curve[Math.floor(i)] ?? 0, b = curve[Math.min(120, Math.floor(i) + 1)] ?? a; dot.style.transform = `translate(${(k * dash.route).toFixed(1)}px, ${((34 - (a + (b - a) * (i % 1) - 4.5) / 5.5 * 30)).toFixed(1)}px)`;
  },
});
const fit = () => { dash.route = $('.route').clientWidth; }; fit(); new ResizeObserver(fit).observe($('.route'));
