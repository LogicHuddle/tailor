// The page side of the ride: a tall section whose stage stays on screen while the scroll moves the camera, with one
// card of words for each stop. It knows nothing of the scene, and the scene knows nothing of the page.
//
// The section, with every word in the HTML:
//   <section data-section="tour" data-signature>
//     <div class="stage"><picture><img src="assets/hero-wide.webp" …></picture><canvas aria-hidden="true"></canvas>
//       <ol><li data-stop><picture>…</picture><h2>…</h2><p>…</p></li> …</ol></div>
//   </section>
// Its CSS is the site's own. Three states, as classes on the section:
//   (none)  no script, no 3D or reduced motion: the section is as tall as its words, each stop with its own still
//   .live   the 3D is wanted: this class, and only this one, gives the section its height and pins the stage. load.js sets
//           it before the scene's file has come, so the page never grows under a visitor
//   .ready  the first frame is drawn: fade the still out
// Words, links and buttons are in all three. Show what only works in 3D with `.ready`, or it is there and dead while the
// scene loads. The stop's words are shut (`inert`) while another stop shows. Where a stop also has a button that stays on
// the screen, put data-words on the words, and only they are shut.
//
//   const ride = pin({ section, last: 7, create, join: part => Tailor.add(part) });
//
// create(canvas, { phone, progress }) resolves to the scene: { set(p), frame(dt, calm), resize(), drag(dx, dy), release() }.
// `await progress(.4, 'Setting out the rooms')` between the large parts of the build tells the loader (load.js) how much
// is made, from 0 to 1, and gives the page a turn to draw and answer. The words are optional.
// A sticky stage may stand below a sticky header: its CSS `top` is read and counted.
// hold: screens of scroll that stay at the last stop before the page moves on. Write it on the section, data-hold=".5", and
// load.js counts it too.
// If `live` goes, whoever took it away, the ride is off: every word is open again, and a scene still being made is dropped.
// join adds { read, write } to the page's one loop; write is called with the seconds since the last frame.
// On a screen faster than 75 a second the scene gets every second or third frame, with the time since its last one. A
// scene that rests (view.mjs, rest: true) draws only when something changed.
import { clamp, ease } from './maths.mjs';
import { makeCadence } from './rest.mjs';

const canDraw = () => { try { const gl = document.createElement('canvas').getContext('webgl2'); gl?.getExtension('WEBGL_lose_context')?.loseContext(); return !!gl; } catch { return false; } };

export function pin({ section, last, create, join, pace = 6, wait = 6, hold = Number(section.dataset.hold) || 0, onStop = () => {}, onReady = () => {}, onFrame = () => {} }) {
  const stage = section.querySelector('.stage'), canvas = stage.querySelector('canvas'), cards = [...section.querySelectorAll('[data-stop]')], play = [...section.querySelectorAll('[data-play]')];
  const phone = matchMedia('(max-width: 760px)').matches || (matchMedia('(pointer: coarse)').matches && innerWidth < 1000);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let scene = null, told = -1, under = 0, top = 0, high = 1, tall = 1, seen = false, pos = 0, along = 0, playing = false, touched = false, idle = 0, active = -1, lag = 0;
  const beat = makeCadence();

  const live = () => section.classList.contains('live');
  const shut = (c, on) => { const own = c.querySelectorAll('[data-words]'); for (const w of own.length ? own : [c]) w.inert = on; };
  const measure = () => { const r = section.getBoundingClientRect(); under = live() ? parseFloat(getComputedStyle(stage).top) || 0 : 0; top = r.top - under; high = r.height; tall = stage.clientHeight || innerHeight; seen = r.bottom > 0 && r.top < innerHeight; };
  const span = () => Math.max(1, high - tall - hold * tall);
  const lost = new MutationObserver(() => { if (!live()) off(); });
  // Give the height back with the canvas. A pinned section left tall with nothing in it is thousands of empty pixels.
  function off(why) {
    lost.disconnect(); measure();
    const at = active < 0 ? Math.round(clamp(-top / span()) * last) : active, was = live() && top < 0 && top > -high;
    section.classList.remove('live', 'ready'); scene = null; playing = false; active = told = -1;
    for (const c of cards) { c.classList.remove('on'); shut(c, false); }
    if (why) console.warn('3D scene off:', why);
    if (was && at > 0) (cards[at] ?? section).scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  // Resolves once the page has had a turn: a frame, or a short while in a tab that draws none.
  const progress = (done, text) => {
    section.dispatchEvent(new CustomEvent('scene:progress', { detail: { done, text } }));
    return new Promise(ok => { const t = setTimeout(ok, 150); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); ok(); })); });
  };
  async function on() {
    section.classList.add('live'); lost.observe(section, { attributes: true, attributeFilter: ['class'] }); section.dispatchEvent(new CustomEvent('scene:start'));
    try {
      const made = await create(canvas, { phone, progress });
      if (!live()) return;
      scene = made; beat.now(); scene.resize(); onReady(scene);
      requestAnimationFrame(() => live() && section.classList.add('ready'));
    } catch (e) { off(live() ? e?.message ?? 'it could not be made' : ''); }
  }
  if (!still.matches && canDraw()) on(); else if (live()) off();
  still.addEventListener('change', () => { if (still.matches) off(); else if (canDraw()) location.reload(); });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); off('the graphics chip let go of it'); });

  const scrollTo_ = (p, behavior = 'instant') => scrollTo({ top: section.getBoundingClientRect().top - under + scrollY + p / last * span() + (p > 0 ? 1 : 0), behavior });
  const show = () => { for (const b of play) b.setAttribute('aria-pressed', String(playing)); };
  // Play and scroll move along the same path, so handing over never jumps: the page is scrolled to where play got to.
  const stop = () => { touched = true; if (playing) { playing = false; scrollTo_(pos); show(); } };
  const start = () => { touched = true; along = pos > last - .05 ? 0 : pos; playing = true; show(); };
  for (const b of play) b.addEventListener('click', () => playing ? stop() : start());
  addEventListener('wheel', stop, { passive: true });
  addEventListener('touchstart', e => { if (!e.target.closest?.('button, a, input, label, select')) stop(); }, { passive: true });
  addEventListener('keydown', e => { touched = true; if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Escape'].includes(e.key) && !e.target.closest?.('input, textarea, select, button, [data-keys]')) stop(); });
  // Pressing any control, or going into a field, means the visitor has begun: nothing may move the page after that. It is
  // heard before the page's own handlers, so they find the ride already stopped.
  document.addEventListener('click', e => { const c = e.target.closest?.('a, button, input, select, textarea, label, summary, [role="button"]'); if (c && !play.includes(c)) stop(); }, true);
  document.addEventListener('focusin', e => { if (e.target.matches?.('input, select, textarea')) stop(); });

  // Drag to look round. A finger must go clearly sideways first, so the page always scrolls.
  let held = null;
  stage.addEventListener('pointerdown', e => { if (!scene || e.button || e.target.closest('a, button, input, label, select, [data-stop]')) return; touched = true; held = { id: e.pointerId, x: e.clientX, y: e.clientY, mouse: e.pointerType === 'mouse', on: e.pointerType === 'mouse' }; });
  addEventListener('pointermove', e => {
    if (!held || e.pointerId !== held.id) return;
    const dx = e.clientX - held.x, dy = e.clientY - held.y;
    if (!held.on) { if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(dy) * 1.6) return; held.on = true; }
    scene?.drag?.(dx, held.mouse ? dy : 0); held.x = e.clientX; held.y = e.clientY; stage.classList.add('held');
  });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (held && e.pointerId === held.id) { held = null; stage.classList.remove('held'); scene?.release?.(); } });

  let w0 = innerWidth, h0 = innerHeight;
  addEventListener('resize', () => { if (innerWidth === w0 && Math.abs(innerHeight - h0) < 120) return; w0 = innerWidth; h0 = innerHeight; scene?.resize(); });   // a phone's address bar is not a resize

  join({
    read: measure,
    write(dt) {
      if (!live() || document.hidden) return;
      if (scene && !touched && !playing && seen && top > -4 && top < tall * .35 && (idle += dt) > wait) { along = 0; playing = true; show(); }
      if (playing && !seen) { playing = false; show(); }
      if (playing && scene) {
        along = Math.min(last, along + dt / pace);
        const i = Math.floor(along);
        pos = Math.min(last, i + ease((along - i) / .74));     // the last quarter of each leg is time to read
        if (along >= last) { playing = false; scrollTo_(last); show(); }
      } else if (!playing) pos = clamp(-top / span()) * last;
      const now = Math.round(pos);
      if (now !== active) { active = now; cards.forEach((c, i) => { c.classList.toggle('on', i === now); shut(c, i !== now); }); stage.dataset.at = now; }
      if (!scene) return;                                     // still loading: the words follow the scroll, over the still
      if (told !== now) { told = now; onStop(now, scene); }
      if (!seen) { lag = 0; beat.now(); return; }
      lag += dt; if (!beat.due()) return;
      dt = lag; lag = 0; scene.set(pos); onFrame(scene, pos, dt); scene.frame(dt, false);
    },
  });
  return { stop, play: start, off, go(p, how) { touched = true; playing = false; show(); scrollTo_(p, how); }, get pos() { return pos; }, get playing() { return playing; }, get scene() { return scene; }, get live() { return live(); } };
}
