import { test, after, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findChrome, launch, sleep } from '../tools/lib/chrome.mjs';
import { openPage } from '../tools/check.mjs';

const KIT = fileURLToPath(new URL('../kit/', import.meta.url));
const FIX = fileURLToPath(new URL('./fixtures/kit/', import.meta.url));
const STOPS_URL = pathToFileURL(FIX + 'stops/index.html').href;
const SCENES_URL = pathToFileURL(FIX + 'scenes/index.html').href;
const HELPERS = 'clamp mix TAU ss s land rnd n1 rgb mixc sh al L Rad paint P Ln El RR D Tx at fade soft glow steam I box faceL faceR floor'.split(' ');
const noChrome = !findChrome() && 'Chrome not installed';
const slow = { skip: noChrome, timeout: 120000 };

// Static: each file parses, starts with its marker, and leaves exactly one name behind (no top-level let/const either).
for (const [file, marker, name] of [['draw.js', '/* tailor-kit draw v1 */', 'TailorDraw'], ['stops.js', '/* tailor-kit stops v1 */', 'TailorStops']]) {
  test(`${file} parses, starts with its marker and defines only ${name}`, () => {
    const src = readFileSync(KIT + file, 'utf8');
    assert.equal(spawnSync(process.execPath, ['--check', KIT + file]).status, 0, `${file} does not parse`);
    assert.equal(src.split('\n')[0], marker);
    const box = vm.createContext({});
    vm.runInContext('globalThis.window = globalThis', box);
    const before = Object.keys(box);
    vm.runInContext(src, box);
    assert.deepEqual(Object.keys(box).filter(k => !before.includes(k)), [name]);
    // a top-level let/const would make this redeclaration a SyntaxError
    const names = [...HELPERS, 'g', 't', 'live', 'K', 'frame', 'stage', 'fit', 'progress', 'place', 'words', 'draw', 'calm', 'shown'];
    assert.doesNotThrow(() => vm.runInContext(names.map(n => `let ${n};`).join(''), box), 'a top-level name leaked');
  });
}

test('TailorDraw returns every helper, frame and stage', () => {
  const box = vm.createContext({});
  vm.runInContext('globalThis.window = globalThis', box);
  vm.runInContext(readFileSync(KIT + 'draw.js', 'utf8'), box);
  const K = box.TailorDraw({ setTransform() {} });
  for (const n of [...HELPERS, 'frame', 'stage', 'g', 't', 'live']) assert.ok(n in K, `K.${n} missing`);
  K.frame(1.4, 3); const { t, live } = K;      // a destructure inside draw reads the frame's values
  assert.deepEqual([t, live], [1, 3]);
  assert.equal(K.ss(0, 1, .5), .5);
  assert.equal(K.mixc('#000000', '#ffffff', .5), '#808080');
});

let browser;
before(async () => { if (!noChrome) browser = await launch(findChrome()); });
after(async () => { if (browser) await browser.close(); });

const open = async (opts) => {
  const errors = new Map();
  const page = await openPage(browser, opts.url ?? STOPS_URL, { width: 1024, height: 700, settle: 800, label: 'kit', errors, ...opts });
  return { page, errors };
};
const noErrors = errors => assert.deepEqual([...errors.keys()], [], 'script errors');

const STATE = `(() => {
  const el = document.getElementById('hero'), stops = [...el.querySelectorAll('.stop')], btn = [...el.querySelectorAll('.steps button')];
  return { stops: stops.map(s => ({ o: +getComputedStyle(s).opacity, v: getComputedStyle(s).visibility })), current: btn.findIndex(b => b.getAttribute('aria-current') === 'step'), live: el.classList.contains('is-live'), calm: el.classList.contains('is-calm') };
})()`;
const scrollToStop = (page, k) => page.evaluate(`(() => { const el = document.getElementById('hero'), r = el.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * .95 * ${k} / 3, behavior: 'instant' }); return scrollY; })()`);
const shows = (s, k) => {
  assert.ok(s.live, 'is-live not set');
  s.stops.forEach((x, n) => n === k ? assert.ok(x.o === 1 && x.v === 'visible', `stop ${n} should show: ${JSON.stringify(x)}`) : assert.equal(x.v, 'hidden', `stop ${n} should be hidden at stop ${k}`));
  assert.equal(s.current, k, 'aria-current on the wrong button');
};

test('at each stop only that stop shows and its button is current, also after a jump', slow, async () => {
  const { page, errors } = await open({ reduced: false });
  try {
    for (const k of [0, 1, 2, 3, 0, 3]) {       // the last two are jumps across every stop at once
      await scrollToStop(page, k);
      await sleep(1500);
      shows(await page.evaluate(STATE), k);
    }
    noErrors(errors);
  } finally { await page.close(); }
});

test('a stop button scrolls to its stop', slow, async () => {
  const { page, errors } = await open({ reduced: false });
  try {
    await page.evaluate(`document.querySelectorAll('.steps button')[2].click(); 0`);
    await sleep(2500);
    shows(await page.evaluate(STATE), 2);
    noErrors(errors);
  } finally { await page.close(); }
});

test('__hero.draw is pure: the same t gives the same pixels, another t does not', slow, async () => {
  const { page, errors } = await open({ reduced: false });
  try {
    await scrollToStop(page, 1);
    await sleep(500);
    const shot = tt => page.evaluate(`(() => { __hero.draw(${tt}); return document.querySelector('#hero canvas').toDataURL(); })()`);
    const a = await shot(.5); await sleep(300); const b = await shot(.5);
    assert.equal(a, b);
    assert.notEqual(a, await shot(0));
    assert.deepEqual(await page.evaluate('__hero.stops'), [0, .35, .7, 1]);
    const w = await page.evaluate(`document.querySelector('#hero canvas').width`);
    assert.ok(w <= 1024 * 1.5 && w > 1, `canvas width ${w}`);
    noErrors(errors);
  } finally { await page.close(); }
});

test('live rests 5 s after the last input and a frame where nothing moved is not painted; a scroll or a press starts it again', slow, async () => {
  const { page, errors } = await open({ reduced: false });
  try {
    const read = () => page.evaluate(`[document.querySelector('#hero canvas').toDataURL(), __hero.paints]`);
    await scrollToStop(page, 3);       // the loaf's steam reads live at the last stop
    await sleep(1500);
    const [a, pa] = await read(); await sleep(500); const [b, pb] = await read();
    assert.notEqual(a, b, 'live should move soon after the input');
    assert.ok(pb > pa, 'it should paint while live moves');
    await sleep(4500);                 // 6.5 s after the scroll
    const [c, pc] = await read(); await sleep(1000); const [d, pd] = await read();
    assert.equal(c, d, 'live still moves after the rest');
    assert.equal(pd, pc, 'a frame where nothing moved was painted');
    await scrollToStop(page, 2.9);
    await sleep(800);
    const [, pe] = await read(); await sleep(300); const [, pf] = await read();
    assert.ok(pf > pe, 'a scroll should start live again');
    await sleep(6000);
    const [, pg] = await read(); await sleep(500); const [, ph] = await read();
    assert.equal(ph, pg, 'rested again');
    await page.evaluate(`document.querySelectorAll('.steps button')[2].click(); 0`);
    await sleep(2500);
    const [, pi] = await read(); await sleep(300); const [, pj] = await read();
    assert.ok(pj > pi, 'a stop button press should start live again');
    noErrors(errors);
  } finally { await page.close(); }
});

test('under reduced motion every stop shows and the canvas holds the last stop', slow, async () => {
  const { page, errors } = await open({ reduced: true });
  try {
    await page.evaluate(`document.getElementById('hero').scrollIntoView(); 0`);
    await sleep(500);
    const s = await page.evaluate(STATE);
    assert.ok(s.live && s.calm, 'is-live and is-calm should both be set');
    s.stops.forEach((x, n) => assert.ok(x.o === 1 && x.v === 'visible', `stop ${n}: ${JSON.stringify(x)}`));
    assert.equal(s.current, 3, 'calm: aria-current should be on the last stop');
    const still = await page.evaluate(`document.querySelector('#hero canvas').toDataURL()`);
    const last = await page.evaluate(`(() => { __hero.draw(__hero.stops.at(-1), 2); return document.querySelector('#hero canvas').toDataURL(); })()`);
    assert.equal(still, last, 'the calm canvas is not t[n-1]');
    noErrors(errors);
  } finally { await page.close(); }
});

test('a gallery-style scene that destructures K runs through TailorStops with no kit names on window', slow, async () => {
  const { page, errors } = await open({ url: STOPS_URL + '?gallery', reduced: false });
  try {
    const leaked = await page.evaluate(`${JSON.stringify([...HELPERS, 'g', 't', 'live', 'K', 'frame', 'stage'])}.filter(n => n in window)`);
    assert.deepEqual(leaked, [], 'kit names on window');
    assert.deepEqual(await page.evaluate(`[typeof TailorDraw, typeof TailorStops]`), ['function', 'function']);
    for (const k of [0, 2]) { await scrollToStop(page, k); await sleep(1500); shows(await page.evaluate(STATE), k); }
    const shot = tt => page.evaluate(`(() => { __hero.draw(${tt}); return document.querySelector('#hero canvas').toDataURL(); })()`);
    const a = await shot(.5); await sleep(300);
    assert.equal(a, await shot(.5));
    assert.notEqual(a, await shot(1));
    noErrors(errors);
  } finally { await page.close(); }
});

test('with scripts off the stills show and the canvas is hidden', slow, async () => {
  const { page } = await open({ script: false });
  try {
    const r = await page.evaluate(`(() => { const v = e => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().height > 0;
      return { still: v(document.querySelector('.still.wide')), canvas: v(document.querySelector('#hero canvas')) }; })()`);
    assert.deepEqual(r, { still: true, canvas: false });
  } finally { await page.close(); }
});

test('the gallery scenes run on the kit unedited at t 0, 0.5 and 1', slow, async () => {
  const { page, errors } = await open({ url: SCENES_URL, reduced: true, settle: 300 });
  try {
    const r = await page.evaluate('runScenes()');
    assert.ok(r.count >= 10, `only ${r.count} scenes loaded`);
    assert.deepEqual(r.errors, []);
    noErrors(errors);
  } finally { await page.close(); }
});

test('a scene with no sky still gets a stage: the default wall from the background behind the canvas, and the object placed', slow, async () => {
  const { page, errors } = await open({ url: STOPS_URL + '?nosky', reduced: false });
  try {
    await scrollToStop(page, 1);
    await sleep(500);
    const r = await page.evaluate(`(() => {
      __hero.draw(1); const cv = document.querySelector('#hero canvas'), q = cv.getContext('2d'), w = cv.width, h = cv.height;
      const px = (x, y) => [...q.getImageData(Math.round(x), Math.round(y), 1, 1).data];
      const S = Math.min(h * .00126, w * .46 / 660), cx = w * .72, base = h * .85;
      const out = { ground: __hero.ground, top: px(2, 2), bottom: px(2, h - 2), object: px(cx, base - 90 * S) };
      __hero.hold(false); return out;
    })()`);
    assert.equal(r.ground, false, '__hero.ground should be false with no sky or ground');
    const near = (a, b, d = 3) => a.slice(0, 3).every((v, i) => Math.abs(v - b[i]) <= d);
    assert.ok(near(r.top, [243, 233, 206]), `top of the wall ${r.top}: the stage background #f2e6c8, a tenth lighter`);
    assert.ok(near(r.bottom, [242, 230, 200], 4), `bottom of the wall ${r.bottom}: the stage background #f2e6c8`);
    assert.ok(!near(r.object, [242, 230, 200], 40), `nothing drawn where the stage places the object: ${r.object}`);
    assert.equal(await page.evaluate(`(async () => { const u = new URL(location.href); u.search = ''; const f = document.createElement('iframe'); f.src = u.href; document.body.append(f); await new Promise(r => f.onload = r); return f.contentWindow.__hero.ground; })()`), true, 'sky and ground given: __hero.ground should be true');
    noErrors(errors);
  } finally { await page.close(); }
});

test('the stage held once per size gives the same picture as one painted every frame (sky and ground as functions)', slow, async () => {
  const read = async url => {
    const { page, errors } = await open({ url, reduced: false });
    try {
      await scrollToStop(page, 1);
      await sleep(500);
      const px = await page.evaluate(`(() => { __hero.draw(.5); const cv = document.querySelector('#hero canvas'); const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; __hero.draw(1); __hero.draw(.5);
        const e = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let same = true; for (let i = 0; i < d.length; i++) if (d[i] !== e[i]) { same = false; break; } __hero.hold(false); return { w: cv.width, h: cv.height, same, data: Array.from(d) }; })()`);
      noErrors(errors);
      return px;
    } finally { await page.close(); }
  };
  const a = await read(STOPS_URL), b = await read(STOPS_URL + '?skyfn');
  assert.ok(a.same && b.same, 'a held stage must repeat');
  assert.deepEqual([a.w, a.h], [b.w, b.h]);
  let worst = 0;
  for (let i = 0; i < a.data.length; i++) worst = Math.max(worst, Math.abs(a.data[i] - b.data[i]));
  assert.ok(worst <= 2, `held and painted stages differ by up to ${worst} per channel`);
});
