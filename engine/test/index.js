// `node --test engine/test/` runs this file: Node 22 does not expand a folder into its test files.
// It loads every *.test.mjs here, in name order, so one command runs the whole suite.
const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  for (const f of readdirSync(__dirname).filter(n => n.endsWith('.test.mjs')).sort())
    await import(pathToFileURL(join(__dirname, f)).href);
})();
