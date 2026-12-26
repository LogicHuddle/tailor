#!/usr/bin/env node
// Which browser the tools will use, asked at the start of a run.
//
//   node engine/tools/browser.mjs      prints "<name>: <path>" and exits 0, or says there is none and exits 1
import { isMain } from './lib/cli.mjs';
import { findBrowser, NO_BROWSER } from './lib/chrome.mjs';

if (isMain(import.meta.url, process.argv[1])) {
  const b = findBrowser();
  if (b) console.log(`${b.name}: ${b.path}`);
  else { console.log(`${NO_BROWSER}: screenshots and browser checks will be skipped`); process.exit(1); }
}
