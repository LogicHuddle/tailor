// The loader: real progress over the still picture while the 3D comes in. A plain script, copied to assets/load.js or
// put in the page as it is, because the scene's own file is the thing being waited for. It has no look: the site draws it.
//
//   <section data-section="tour" data-signature data-scene="assets/scene.js" data-scene-bytes="2345678">
//     <div class="stage"> … the still, the canvas, the stops …
//       <div data-load hidden>
//         <p id="load-text" data-load-text data-build="Setting out the rooms">Bringing in the 3D view</p>
//         <div role="progressbar" aria-labelledby="load-text" aria-valuemin="0" aria-valuemax="100"></div>
//         <span data-load-number aria-hidden="true"></span>      (optional: "42%")
//       </div></div>
//   </section>
//   then load.js itself, after the section, and no script tag for the scene
//   (no closing script tag is written in this file, so it can also be put in the page whole)
//
//   data-scene         the scene's file, whole: one classic script that finds nothing by its own address. Left out: the page brings the scene with its own script tag, and only shows here.
//   data-scene-bytes   its size before compression: stamp.mjs writes it at build time. Without it a compressed download
//                      has no known length, and no number is shown.
//   data-scene-always  the page's own controls (menu, price, form) live in the scene's file: fetch it even when there
//                      will be no 3D, and when the visitor saves data.
//   data-hold          the `hold` of pin.mjs, when there is one: both files read it here, so they agree which stop shows.
//   [data-load-offer]  optional: a button, written `hidden`, such as "Load the 3D view". It shows only to a visitor who
//                      saves data (navigator.connection.saveData): they keep the stills and nothing is fetched until
//                      they press it.
//
// This file comes after the section, so the page may be drawn once in its short layout and then jump to the tall one. To
// avoid that, put this line in a script tag of its own as the first thing inside the section, and class="on" on the first
// stop. It asks what this file asks, and takes the height back if this file never comes:
//   (s => { const c = navigator.connection, d = s.dataset; if (matchMedia('(prefers-reduced-motion: reduce)').matches || (c && c.saveData && 'scene' in d && !('sceneAlways' in d))) return; try { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return; g.getExtension('WEBGL_lose_context')?.loseContext(); } catch { return; } s.classList.add('live'); addEventListener('load', () => { if (!s.classList.contains('loading') && !s.classList.contains('ready')) s.classList.remove('live'); }); })(document.currentScript.parentNode);
//
// Style the bar by `--done` (0 to 1) on the progressbar, and by its class `unknown` while there is no honest number:
// pages opened from a file, or a size nobody wrote down. The section has the class `loading` until the 3D is ready.
// These classes are on the section only: a page that needs them on <html> copies them across.
// It starts nothing and fetches nothing with reduced motion or no WebGL 2, and on any failure the stills come back.
(() => {
  const box = document.querySelector('[data-load]'), section = box && (box.closest('[data-signature]') || box.closest('section'));
  if (!section) return;
  const bar = box.querySelector('[role="progressbar"]'), line = box.querySelector('[data-load-text]'), number = box.querySelector('[data-load-number]');
  const stage = section.querySelector('.stage') || section, cards = [...section.querySelectorAll('[data-stop]')];
  const file = section.dataset.scene, bytes = Number(section.dataset.sceneBytes) || 0, always = 'sceneAlways' in section.dataset, hold = Number(section.dataset.hold) || 0;
  const offer = document.querySelector('[data-load-offer]');
  let saving = !!navigator.connection?.saveData && !!file && !always;      // a file that comes anyway may as well be shown
  const still = matchMedia('(prefers-reduced-motion: reduce)'), DOWN = .6, clamp = x => Math.min(1, Math.max(0, x));
  let phase = 'idle', share = 0, far = 0, asked = null, timer = 0, begun = false, sent = false;

  const canDraw = () => { try { const gl = document.createElement('canvas').getContext('webgl2'); if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext(); return !!gl; } catch { return false; } };
  const working = () => phase === 'down' || phase === 'build';
  function show(done, text) {
    const known = done !== null;
    if (known) far = Math.max(far, clamp(done));
    if (bar) {
      bar.classList.toggle('unknown', !known);
      if (known) { bar.setAttribute('aria-valuenow', Math.round(far * 100)); bar.style.setProperty('--done', far.toFixed(3)); } else { bar.removeAttribute('aria-valuenow'); bar.style.removeProperty('--done'); }
    }
    if (number) number.textContent = known ? `${Math.round(far * 100)}%` : '';
    if (line && text && line.textContent !== text) line.textContent = text;
  }
  // The words stay readable while the 3D comes in: the stop the page is scrolled to is the one that shows.
  const here = () => { const r = section.getBoundingClientRect(), under = parseFloat(getComputedStyle(stage).top) || 0; return Math.round(clamp((under - r.top) / Math.max(1, r.height - stage.clientHeight * (1 + hold))) * (cards.length - 1)); };
  const mark = () => { const at = here(); cards.forEach((c, i) => c.classList.toggle('on', i === at)); };
  const alive = ms => { clearTimeout(timer); timer = setTimeout(() => giveUp('it took too long'), ms); };

  const watch = new MutationObserver(() => { if (section.classList.contains('ready')) done('ready'); else if (!section.classList.contains('live')) done('off'); });
  function done(how) { phase = how; clearTimeout(timer); watch.disconnect(); removeEventListener('scroll', mark); box.hidden = true; section.classList.remove('loading'); if (how === 'off') asked?.abort(); }
  function giveUp(why) {
    if (!working()) return;
    const at = here(), pinned = section.getBoundingClientRect().top < 0 && section.getBoundingClientRect().bottom > 0;
    done('off'); section.classList.remove('live');
    for (const c of cards) c.classList.remove('on');
    if (why) console.warn('3D scene not loaded:', why);
    if (pinned && at > 0) cards[at].scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function start() {
    phase = 'down'; section.classList.add('live', 'loading'); box.hidden = false; show(null); mark();
    addEventListener('scroll', mark, { passive: true });
    watch.observe(section, { attributes: true, attributeFilter: ['class'] });
    alive(45000); if (file) bring();
  }
  // pin.mjs says how far the build is.
  section.addEventListener('scene:start', () => { begun = true; });
  section.addEventListener('scene:progress', e => {
    if (!working()) return;
    const first = phase === 'down'; phase = 'build'; alive(90000);
    show(Number.isFinite(e.detail?.done) ? share + (1 - share) * clamp(e.detail.done) : far || null, e.detail?.text || (first ? line?.dataset.build : ''));
  });
  async function bring() {
    let from = file;
    if (/^http/.test(location.protocol)) {       // a page opened from a file can't read its own files, so it gets no number
      asked = new AbortController();
      try {
        const r = await fetch(file, { signal: asked.signal }); if (!r.ok) throw new Error(`${file}: ${r.status}`);
        // What is read here is already unpacked, so a compressed answer's own length would be wrong.
        const total = bytes || (!r.headers.get('content-encoding') && Number(r.headers.get('content-length'))) || 0, parts = [], read = r.body.getReader();
        for (let got = 0; ;) { const { done: end, value } = await read.read(); if (end) break; parts.push(value); got += value.length; alive(45000); if (total) show(DOWN * Math.min(1, got / total)); }
        share = total ? DOWN : 0; from = URL.createObjectURL(new Blob(parts, { type: 'text/javascript' }));
      } catch { from = file; }                   // the browser may still load it as an ordinary script
      if (phase !== 'down') return;
    }
    run(from);
  }
  function run(from) {
    const s = document.createElement('script'), broke = e => { if (!begun && e.filename === s.src) giveUp(e.message); };
    sent = true; addEventListener('error', broke);
    const over = () => { removeEventListener('error', broke); if (from !== file) URL.revokeObjectURL(from); };
    s.onload = () => { over(); if (phase === 'down') { phase = 'build'; alive(90000); show(far || null, line?.dataset.build); } };
    s.onerror = () => { over(); if (phase === 'off') return; if (from !== file) run(file); else giveUp(`${file} did not load`); };
    s.src = from; document.head.append(s);
  }
  function begin() {
    if (!still.matches && canDraw()) { if (!saving) return start(); if (offer) offer.hidden = false; }
    section.classList.remove('live');            // the line at the section's start may have set it
    if (always && file && !sent) run(file);
  }
  offer?.addEventListener('click', () => {
    if (phase !== 'idle') return;
    saving = false; offer.hidden = true; start();
    if (section.getBoundingClientRect().top < 0) section.scrollIntoView({ block: 'start', behavior: 'instant' });   // the page has just grown: begin at its beginning
  });
  begin();
  still.addEventListener('change', () => {
    if (still.matches) { if (offer) offer.hidden = true; if (phase === 'down') giveUp(''); }
    else if (phase === 'off') location.reload();
    else if (phase === 'idle' && !sent) begin();
  });
})();
