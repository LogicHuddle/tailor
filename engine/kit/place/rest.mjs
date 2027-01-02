// When to draw. A picture that hasn't changed is never drawn again: a still scene drawn 60 times a second heats a laptop
// and empties a phone. No library. view.mjs and pin.mjs use it; a scene with its own renderer can use it the same way.
//
//   const rest = makeRest({ tires: 45 });     // tires: seconds without a touch until things that move by themselves stop; 0 never
//   rest.moves(true);                         // water, leaves, rain are in the picture: about 30 draws a second
//   rest.ask();  rest.ask(.8);                // something changed: draw the next frame, or every frame for .8 s
//   if (rest.due(numbers)) { …draw…; rest.drew(); }      // each frame. numbers: where the camera is; any change draws
//
// It also wakes for a second after a press, a key or a changed field, and when the tab or a font comes back.

const clock = () => globalThis.document?.timeline?.currentTime ?? performance.now();      // one time for the whole frame

// On a screen faster than 75 a second, every second, third or fourth frame: always the same step, so nothing stutters.
export function makeCadence() {
  const gaps = []; let was = NaN, count = Infinity, each = 1;
  return {
    now() { count = Infinity; },                  // don't wait: draw the next one
    due(t = clock()) {
      const gap = t - was; was = t;
      if (gap > 1 && gap < 100) { gaps.push(gap); if (gaps.length > 24) gaps.shift(); }
      if (gaps.length > 7) each = Math.max(1, Math.ceil(1000 / [...gaps].sort((a, b) => a - b)[gaps.length >> 2] / 76 - .05));
      if (++count < each) return false;
      count = 0; return true;
    },
  };
}

export function makeRest({ tires = 45, slack = 2e-5, now = clock, page = globalThis.window } = {}) {
  let asked = true, until = now() + 1000, touched = now(), moving = false, drawn = -Infinity, draws = 0, seen = null, last = null, frame = NaN, here = false, before = true;
  const ask = (seconds = 0) => { asked = true; if (seconds > 0) until = Math.max(until, now() + seconds * 1000); };
  const touch = () => { touched = now(); }, press = () => { touch(); ask(1); }, back = () => { if (!page.document.hidden) press(); }, font = () => ask(.5);
  const heard = [[page, ['pointerdown', 'pointerup', 'click', 'keydown', 'input', 'change'], press], [page, ['pointermove', 'wheel', 'touchmove', 'scroll'], touch], [page, ['pageshow'], back], [page?.document, ['visibilitychange'], back], [page?.document?.fonts, ['loadingdone'], font]];
  const all = f => { for (const [on, names, go] of heard) if (on) for (const n of names) on[f](n, go, { capture: true, passive: true }); };
  all('addEventListener');
  const asleep = () => tires > 0 && now() - touched > tires * 1000;
  return {
    ask, moves(on) { moving = !!on; }, get moving() { return moving && !asleep(); }, get draws() { return draws; },
    // True once things that move by themselves have stopped: hold their clock, and any slow turn of the camera.
    get asleep() { return asleep(); },
    due(numbers = []) {
      const t = now();
      // Frames stopped coming while it rested: the section was off the screen, or the tab was away.
      if (t !== frame) { if (!(t - frame <= 250)) { asked = true; touched = Math.max(touched, t); } before = here; here = false; frame = t; }
      last = numbers;
      const yes = asked || t < until || !seen || numbers.length !== seen.length || numbers.some((v, i) => !(Math.abs(v - seen[i]) <= slack)) || (moving && !asleep() && t - drawn >= 1000 / 30 - 4);
      if (yes) here = true;
      return yes;
    },
    // Compared with what was last drawn, not with the last frame, so a slow easing is followed to its end.
    drew() { asked = false; seen = Array.from(last ?? []); drawn = now(); draws++; },
    // Did the frame before this one draw? Only then does its length say how fast the device is.
    get worked() { return now() === frame ? before : here; },
    dispose() { all('removeEventListener'); },
  };
}
