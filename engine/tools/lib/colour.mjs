// How loud a design may be (playbook/COLOR.md "Calm by default"). choices.mjs reads the palette with this before the
// build; check.mjs reads the finished page.
import { oklch } from '../palette.mjs';

// The four strategies of COLOR.md step 2. The first two are calm: a quiet ground and one strong colour.
export const COLOUR_STRATEGIES = ['restrained', 'committed', 'full', 'drenched'];
export const isBold = s => s === 'full' || s === 'drenched';
// loud: chroma from which a colour is strong; hue: strong colours this close in degrees are one colour;
// share: the most of a calm page's height, in percent, that may sit on coloured grounds (about one full section).
export const CALM = { loud: 0.12, hue: 25, share: 25 };

const HEX = /^#[0-9a-fA-F]{6}$/;
const STATES = /^(done|warning|error|success|danger)\b/;     // a product's states are not the page's palette
// A tint shows less on a dark ground, so a dark one may carry a little more chroma.
const isColoured = ({ l, c }) => c > (l <= 0.35 ? 0.08 : 0.05);
const isQuiet = o => (o.l >= 0.85 || o.l <= 0.35) && !isColoured(o);

// What a calm design's palette breaks, as messages. With a brand, its own strong colours are not counted.
export function paletteProblems(colors, { brand = false } = {}) {
  const out = [], roles = Object.entries(colors ?? {}).filter(([, v]) => HEX.test(String(v))).map(([k, v]) => ({ k, v, ...oklch(v) }));
  const ground = roles.find(r => r.k === 'ground');
  if (!ground) return ['colors.ground must be #rrggbb'];
  if (!isQuiet(ground))
    out.push(`the ground ${ground.v} is not quiet (lightness ${ground.l.toFixed(2)}, chroma ${ground.c.toFixed(2)}): ` +
      'a light one is 0.85 or more with chroma up to 0.05, a dark one 0.35 or less with chroma up to 0.08');
  const strong = [];
  for (const r of roles.filter(x => x.c > CALM.loud && !STATES.test(x.k) && x !== ground))
    if (!strong.some(s => Math.min(Math.abs(s.h - r.h), 360 - Math.abs(s.h - r.h)) <= CALM.hue)) strong.push(r);
  if (!brand && strong.length > 1)
    out.push(`${strong.length} strong colours (${strong.map(r => `${r.k} ${r.v}`).join(', ')}): keep one and quieten the others to chroma ${CALM.loud} or less`);
  return out;
}

// The percent of a full-page screenshot's height where one flat, coloured ground fills most of the row.
export function colouredShare({ width, height, channels, data }) {
  const N = 48, STEP = 4;
  let rows = 0, coloured = 0;
  for (let y = 0; y < height; y += STEP, rows++) {
    const seen = new Map();
    for (let i = 0; i < N; i++) {
      const at = (y * width + Math.floor((i + 0.5) * width / N)) * channels;
      const key = (data[at] >> 3) << 10 | (data[at + 1] >> 3) << 5 | data[at + 2] >> 3, s = seen.get(key);
      if (s) s.n++; else seen.set(key, { n: 1, at });
    }
    const top = [...seen.values()].reduce((a, b) => (b.n > a.n ? b : a));
    if (top.n < N * 0.45) continue;
    const hex = '#' + [0, 1, 2].map(k => data[top.at + k].toString(16).padStart(2, '0')).join('');
    if (isColoured(oklch(hex))) coloured++;
  }
  return rows ? Math.round(100 * coloured / rows) : 0;
}
