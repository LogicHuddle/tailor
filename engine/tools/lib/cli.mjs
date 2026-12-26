// True when the module at `url` is the script Node was asked to run.
// Node gives a module its real path but leaves argv[1] as typed, so a tool reached through a
// symlink (a plugin folder link, npm link, macOS /var) would never see itself as main and would
// exit 0 having done nothing. Compare real paths on both sides.
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function isMain(url, argv1) {
  if (!argv1) return false;
  try { return realpathSync(argv1) === realpathSync(fileURLToPath(url)); }
  catch { return false; }
}
