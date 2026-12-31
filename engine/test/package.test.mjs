// The npm package is what people install (.claude-plugin/marketplace.json points at it), so it must hold the whole plugin.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const json = f => JSON.parse(readFileSync(ROOT + f, 'utf8'));
const pkg = json('package.json'), plugin = json('.claude-plugin/plugin.json'), market = json('.claude-plugin/marketplace.json');

test('the marketplace installs this package, and both manifests carry one version', () => {
  const entry = market.plugins.find(p => p.name === plugin.name);
  assert.deepEqual(entry.source, { source: 'npm', package: pkg.name });
  assert.equal(pkg.version, plugin.version, 'package.json and plugin.json versions differ: a release needs both');
  assert.ok(!pkg.private, 'npm refuses to publish a private package');
  assert.equal(pkg.publishConfig?.access, 'public', 'npm keeps a scoped package private unless this says public');
});

test('the package holds every plugin file and none of the repo-only ones', () => {
  const shipped = new Set(JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: ROOT, encoding: 'utf8' }))[0].files.map(f => f.path));
  const tracked = execFileSync('git', ['ls-files', '-z', 'skills', 'agents', 'playbook', 'engine/kit', 'engine/tools'], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean);
  assert.ok(tracked.length > 100, `only ${tracked.length} plugin files found`);
  assert.deepEqual(tracked.filter(f => !shipped.has(f)), [], 'missing from the package');
  assert.ok(shipped.has('.claude-plugin/plugin.json'));
  assert.deepEqual([...shipped].filter(f => /^(docs|engine\/test|\.github|\.vscode)\//.test(f) || f === '.claude-plugin/marketplace.json'), [], 'should not ship');
});
