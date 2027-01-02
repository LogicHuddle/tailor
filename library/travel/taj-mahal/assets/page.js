// The page without the 3D: the menu, the fold, pictures that open, the planner.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * (3 - 2 * t), calm = window.Tailor.calm;

  // Menu
  const menu = $('.menu-b'), links = $('.links'), shut = () => { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
  menu.addEventListener('click', () => { const on = links.classList.toggle('open'); menu.setAttribute('aria-expanded', String(on)); });
  links.addEventListener('click', e => { if (e.target.closest('a')) shut(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')) { shut(); menu.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.bar')) shut(); });

  // The fold: the scroll turns it, the slider takes over until the page moves again.
  const fold = $('#mirror'), inner = $('.fold-in', fold), sheets = $$('.sheet', fold), slider = $('#fold'); let at = .28, want = 0, mine = false, since = 0, drawn = -1, span = 1, top = 0;
  slider.addEventListener('input', () => { mine = true; since = scrollY; want = slider.value / 100; });
  window.Tailor.add({
    read() { const r = fold.getBoundingClientRect(); top = r.top - 64; span = r.height - inner.offsetHeight; if (mine && Math.abs(scrollY - since) > 60) mine = false; },
    write(dt) {
      if (!mine) want = calm.matches || span < 40 ? .28 : ease(clamp((-top / span + .04) / .8));
      at = calm.matches || mine && Math.abs(want - at) < .001 ? want : at + (want - at) * (1 - Math.exp(-12 * dt));
      if (Math.abs(at - drawn) < .0005) return; drawn = at; for (const s of sheets) s.style.setProperty('--f', at.toFixed(4)); if (!mine) slider.value = Math.round(at * 100);
    },
  });

  // Things that open, rise or widen as they come up the screen: --p from 0 to 1.
  const opens = [...$$('[data-open]').map(el => ({ el, a: .96, b: .42 })), ...$$('.up').map(el => ({ el, a: 1.1, b: .62 })), { el: $('#visit'), a: 1, b: .3 }].map(o => ({ ...o, was: -1, p: 0 }));
  const stone = $('#stone'); let tone = -1, mid = 0;
  window.Tailor.add({
    read() { const H = innerHeight; for (const o of opens) { const y = o.el.getBoundingClientRect().top - (o.shift ?? 0); o.p = calm.matches ? 1 : ease(clamp((o.a * H - y) / ((o.a - o.b) * H))); } const r = $('#visit').getBoundingClientRect(); mid = calm.matches ? 0 : clamp((1.55 * H - r.top) / (.75 * H)); },
    write() {
      for (const o of opens) if (Math.abs(o.p - o.was) > .001) { o.was = o.p; o.shift = o.el.classList.contains('up') ? (1 - o.p) * innerHeight * .14 : 0; o.el.style.setProperty('--p', o.p.toFixed(3)); }
      // Night gives way to first light under the last of the photographs.
      if (Math.abs(mid - tone) > .004) { tone = mid; const m = (a, b) => a.map((v, i) => Math.round(v + (b[i] - v) * ease(mid))).join(' '); stone.style.backgroundColor = `rgb(${m([14, 28, 46], [247, 214, 190])})`; const words = mid > .5 ? ['#14222e', '#14222e'] : ['', '']; stone.style.color = words[0]; stone.style.setProperty('--on-night-2', words[1] || '#a9bdd0'); }
    },
  });

  // --- The planner -------------------------------------------------------------------------------------------------
  const W = JSON.parse($('script[data-copy-json="visit.words"]').textContent), RAD = Math.PI / 180, AGRA = { lat: 27.175, lon: 78.042, zone: 5.5 };
  // Sunrise and sunset in hours, Indian time (the usual solar equations, good to a minute or two).
  function sun(d) {
    const day = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5, g = 2 * Math.PI / 365 * (day - 1);
    const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g)), dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
    const ha = Math.acos(Math.cos(90.833 * RAD) / (Math.cos(AGRA.lat * RAD) * Math.cos(dec)) - Math.tan(AGRA.lat * RAD) * Math.tan(dec)) / RAD, noon = (720 - 4 * AGRA.lon - eq) / 60 + AGRA.zone;
    return { rise: noon - ha / 15, set: noon + ha / 15 };
  }
  // The full moon nearest a date (Meeus, main terms: good to well under an hour), as a day in India.
  function fullMoon(d) {
    const t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12), k = Math.round((t / 864e5 - 10962.0973 - .5) / 29.530588861 - .5) + .5, T = k / 1236.85;
    const M = (2.5534 + 29.1053567 * k) * RAD, L = (201.5643 + 385.81693528 * k) * RAD, F = (160.7108 + 390.67050284 * k) * RAD;
    const jde = 2451550.09766 + 29.530588861 * k + .00015437 * T * T - .40614 * Math.sin(L) + .17302 * Math.sin(M) + .01614 * Math.sin(2 * L) + .01043 * Math.sin(2 * F) + .00734 * Math.sin(L - M) - .00515 * Math.sin(L + M) + .00209 * Math.sin(2 * M);
    const x = new Date((jde - 2440587.5) * 864e5 + 5.5 * 36e5); return Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate());
  }
  const ramzan = d => { try { return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric' }).formatToParts(d).find(p => p.type === 'month')?.value === '9'; } catch { return false; } };
  const clock = h => { const m = Math.round(h * 60), H = Math.floor(m / 60); return `${H % 12 || 12}:${String(m % 60).padStart(2, '0')} ${H < 12 ? 'am' : 'pm'}`; }, fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const date = $('#date'), bar = $('.sky-bar'), FROM = 4.5, TO = 24, share = h => clamp((h - FROM) / (TO - FROM)), count = { foreign: 2, saarc: 0, india: 0 }, PRICE = { foreign: [1100, 50], saarc: [540, 0], india: [50, 5] }; let hour = null;
  const today = new Date(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date()) + 'T00:00'); date.min = iso(today);
  const first = new Date(today); first.setDate(first.getDate() + 1); if (first.getDay() === 5) first.setDate(first.getDate() + 1); $('#soon').addEventListener('click', () => { date.value = iso(first); show(); });
  function show() {
    const d = date.value ? new Date(date.value + 'T00:00') : null;
    bar.classList.toggle('blank', !d || isNaN(d)); if (!d || isNaN(d)) { bar.style.setProperty('--a', share(6).toFixed(4)); bar.style.setProperty('--b', share(18).toFixed(4)); bar.classList.remove('shut', 'moon'); $('.from', bar).textContent = W.rise; $('.to', bar).textContent = W.set; $('#when').textContent = W.pick; $('#tip').textContent = W.pickTip; $('#night').hidden = true; }
    else {
      const s = sun(d), a = s.rise - .5, b = s.set - .5, friday = d.getDay() === 5, name = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(d), gap = Math.abs(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - fullMoon(d)) / 864e5, fast = ramzan(d), night = gap <= 2 && !friday && !fast;
      bar.style.setProperty('--a', share(a).toFixed(4)); bar.style.setProperty('--b', share(b).toFixed(4)); bar.style.setProperty('--n', (1 - share(20)).toFixed(4)); bar.classList.toggle('shut', friday); bar.classList.toggle('moon', night);
      $('.from', bar).textContent = friday ? '' : clock(a); $('.to', bar).textContent = friday ? '' : clock(b);
      $('#when').textContent = fill(friday ? W.shut : W.open, { day: name, open: clock(a), close: clock(b) }); $('#tip').textContent = friday ? W.shutTip : W[hour ?? 'any'];
      const n = $('#night'); n.textContent = night ? W.night + ' ' : fast && gap <= 2 ? W.ramzan : W.nonight; if (night) { const l = document.createElement('a'); l.href = 'https://www.tajmahal.gov.in/night-view.aspx'; l.rel = 'noopener'; l.textContent = W.nightLink; n.append(l); }
      n.hidden = friday;
    }
    const inside = $('#inside').checked ? 200 : 0, off = $('#online').checked; let sum = 0, all = 0;
    for (const k in count) { all += count[k]; sum += count[k] * (PRICE[k][0] + inside - (off ? PRICE[k][1] : 0)); $('#n-' + k).textContent = count[k]; $(`[data-less="${k}"]`).disabled = count[k] === 0; $(`[data-more="${k}"]`).disabled = count[k] >= 20; }
    $('#sum').textContent = '₹' + sum.toLocaleString('en-IN'); $('#what').textContent = all === 0 ? W.none : all === 1 ? W.one : fill(W.many, { n: all });
  }
  $('#planner').addEventListener('submit', e => e.preventDefault()); date.addEventListener('input', show); $('#inside').addEventListener('change', show); $('#online').addEventListener('change', show);
  $$('[data-more],[data-less]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.more ?? b.dataset.less; count[k] = clamp(count[k] + (b.dataset.more ? 1 : -1), 0, 20); show(); }));
  window.Taj = { hour: h => { hour = h; show(); }, sun, fullMoon }; show();
})();
