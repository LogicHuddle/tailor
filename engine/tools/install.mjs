#!/usr/bin/env node
// Adds Tailor to Claude Code, or updates it. This is what `npx @logichuddle/tailor` runs.
//
//   npx @logichuddle/tailor
//   npx @logichuddle/tailor --help
//
// It only runs Claude Code's own plugin commands, which are safe to repeat, and shows what they say. It writes no files itself.
// Exit 0 when Tailor is installed and current, 1 when a command fails, 2 on a wrong argument or when Claude Code or Node 22 is missing.
import { spawnSync } from 'node:child_process';
import { isMain } from './lib/cli.mjs';

export const STEPS = [
  ['plugin', 'marketplace', 'add', 'LogicHuddle/tailor'],
  ['plugin', 'marketplace', 'update', 'logichuddle'],
  ['plugin', 'install', 'tailor@logichuddle'],
  ['plugin', 'update', 'tailor@logichuddle'],
];
const HELP = `Adds Tailor to Claude Code, or updates it if you already have it.

  npx @logichuddle/tailor

It runs these commands for you:
${STEPS.map(s => `  claude ${s.join(' ')}`).join('\n')}

To remove Tailor: claude plugin uninstall tailor@logichuddle`;

// On Windows the command can be claude.cmd, which only a shell can start. Every argument here is fixed.
const claude = args => spawnSync('claude', args, { stdio: 'inherit', shell: process.platform === 'win32' });

function main(args) {
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) { console.log(HELP); return 0; }
  if (args.length) { console.error(`install: unknown argument '${args[0]}'\n\n${HELP}`); return 2; }
  if (Number(process.versions.node.split('.')[0]) < 22) { console.error(`Tailor needs Node 22 or newer. This is Node ${process.versions.node}.`); return 2; }
  const there = spawnSync('claude', ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' });
  if (there.error || there.status !== 0) { console.error('Claude Code was not found. Install it from https://claude.com/claude-code, then run this again.'); return 2; }
  for (const step of STEPS) {
    if (claude(step).status === 0) continue;
    console.error(`\nThis command failed: claude ${step.join(' ')}\nHelp: https://github.com/LogicHuddle/tailor/blob/main/docs/install.md`);
    return 1;
  }
  console.log('\nTailor is ready. Restart Claude Code, then try: /tailor:design --help');
  return 0;
}

if (isMain(import.meta.url, process.argv[1])) process.exitCode = main(process.argv.slice(2));
