// Run by the site's build, with Node: writes the scene's real size into the page, so the loader can show real progress
// when the host sends the file compressed.
//
//   import { stamp } from './place/stamp.mjs';
//   stamp('../index.html');            // after esbuild has written the scene named in data-scene
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

export function stamp(page) {
  const html = readFileSync(page, 'utf8'), at = html.search(/<[a-z]+\b[^>]*\sdata-scene="[^"]+"/i);
  if (at < 0) throw new Error(`${page}: no element with data-scene`);
  const tag = html.slice(at, html.indexOf('>', at)), size = statSync(join(dirname(page), tag.match(/\sdata-scene="([^"?#]+)/i)[1])).size;
  const next = tag.replace(/\sdata-scene-bytes="[^"]*"/i, '').replace(/(\sdata-scene="[^"]+")/i, `$1 data-scene-bytes="${size}"`);
  if (next !== tag) writeFileSync(page, html.slice(0, at) + next + html.slice(at + tag.length));
  return size;
}
