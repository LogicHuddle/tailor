import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { visualTells, copyTells, slopList, repeatedSentences } from '../tools/lib/tells.mjs';

const SCORECARD = fileURLToPath(new URL('../../playbook/SCORECARD.md', import.meta.url));
const has = (list, re) => assert.ok(list.some(x => re.test(x)), `nothing matches ${re}: ${JSON.stringify(list)}`);

test('the slop list is read from SCORECARD.md, both sub-lists', () => {
  const { visual, copy } = slopList();
  assert.ok(readFileSync(SCORECARD, 'utf8').includes('## Slop list'));
  for (const name of ['purple-to-blue gradient', 'backdrop-filter on 3+ elements', 'emoji used as icons',
    'glowing blob', 'gradient text']) assert.ok(visual.some(t => t.name === name), `no visual tell ${name}`);
  for (const name of ['ban words', 'stock lines', 'residue']) assert.ok(copy.some(t => t.name === name), `no copy tell ${name}`);
});

test('a purple-to-blue gradient is a tell, also through custom properties; an orange one is not', () => {
  has(visualTells('', '.a{background:linear-gradient(135deg,#667eea,#764ba2)}'), /purple-to-blue gradient/);
  has(visualTells('', ':root{--p:#8b5cf6;--b:rgb(59,130,246)} .a{background:linear-gradient(var(--p),var(--b))}'),
    /purple-to-blue gradient/);
  assert.deepEqual(visualTells('', '.a{background:linear-gradient(#f97316,#facc15)}'), []);
});

test('backdrop-filter counts the elements it reaches: 3 is a tell, 2 is not', () => {
  const css = '.glass{backdrop-filter:blur(10px)}';
  has(visualTells('<div class="glass"></div><div class="x glass"></div><p style="backdrop-filter: blur(4px)"></p>', css),
    /backdrop-filter on 3\+ elements/);
  assert.deepEqual(visualTells('<div class="glass"></div><div class="glass"></div>', css), []);
});

test('emoji opening an element is a tell; a copyright sign is not', () => {
  has(visualTells('<li>🚀 Fast</li>', ''), /emoji used as icons/);
  assert.deepEqual(visualTells('<p>© 2026 Fenmouth</p><p>Mended by hand 📚</p>', ''), []);
});

test('glowing blobs and gradient text are tells; a small blur is not', () => {
  has(visualTells('', '.b{filter:blur(80px)}'), /glowing blob/);
  has(visualTells('', '.h{-webkit-background-clip:text;background-clip:text}'), /gradient text/);
  assert.deepEqual(visualTells('', '.b{filter:blur(4px)} .g{backdrop-filter:blur(60px)}'), []);
});

test('copy tells: ban words, stock lines, residue and three dots, each named', () => {
  const w = copyTells('Seamless and powerful. Elevate your mornings. Certainly! Loading...');
  has(w, /ban words.*powerful, seamless/);
  has(w, /stock lines.*Elevate your/);
  has(w, /residue.*Certainly!/);
  has(w, /\.\.\./);
  assert.deepEqual(copyTells('We repair books by hand in Fenmouth. Most repairs take three weeks…'), []);
});

test('repeatedSentences finds a sentence used twice, ignores short ones and case', () => {
  const out = repeatedSentences(['Generating SQL was never the hard part, trust was.', 'x', 'generating SQL was never the hard part, trust was.', 'Email me.', 'Email me.']);
  assert.equal(out.length, 1);
  assert.equal(out[0].count, 2);
  assert.match(out[0].text, /generating sql was never/i);
});

test('repeatedSentences ignores source line breaks and shows the first-seen text', () => {
  const out = repeatedSentences(['Old cloth covers are lifted whole,\n   cleaned and laid back down.', 'Old cloth covers are lifted whole, cleaned and\nlaid back down.']);
  assert.deepEqual(out, [{ text: 'Old cloth covers are lifted whole, cleaned and laid back down.', count: 2 }]);
});
