#!/usr/bin/env node
/**
 * Installs the lowest supported peers, so that `npm run typecheck` proves the
 * library compiles against them. The dev dependencies need the newest React
 * Native, so this install opts out of strict peer resolution.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { minimumPeerSpecs } from './shared/peerRanges.mjs';

const { peerDependencies, peerDependenciesMeta } = JSON.parse(readFileSync('package.json', 'utf8'));
const specs = minimumPeerSpecs(peerDependencies, peerDependenciesMeta);
/* npm is a .cmd shim on Windows, and without a shell it needs the full name. */
const NPM = process.platform === 'win32' ? 'npm.cmd' : 'npm';

console.log(`Installing minimum peers: ${specs.join(', ')}`);
execFileSync(NPM, ['install', '--no-save', '--legacy-peer-deps', ...specs], { stdio: 'inherit' });
