#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findBrokenReferences } from './shared/docsLinks.mjs';

const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SEARCHED = ['docs', 'shared', '.storybook/docs'];
const TEXT_FILE_RE = /\.(mdx|tsx?)$/;

function storyIndex() {
  const folder = mkdtempSync(join(tmpdir(), 'story-index-'));
  const file = join(folder, 'index.json');
  const manifest = createRequire(import.meta.url).resolve('storybook/package.json');
  const { bin } = JSON.parse(readFileSync(manifest, 'utf8'));
  const cli = resolve(dirname(manifest), typeof bin === 'string' ? bin : bin.storybook);

  try {
    execFileSync(
      process.execPath,
      [cli, 'index', '--quiet', '--disable-telemetry', '-c', '.storybook', '-o', file],
      { cwd: APP_ROOT, stdio: ['ignore', 'ignore', 'inherit'] },
    );

    return JSON.parse(readFileSync(file, 'utf8'));
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

function textFiles() {
  return SEARCHED.flatMap((folder) =>
    readdirSync(join(APP_ROOT, folder), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && TEXT_FILE_RE.test(entry.name))
      .map((entry) => join(entry.parentPath, entry.name)),
  );
}

function sidebarNames(title) {
  const parts = title.split('/');

  return parts.map((_, index) => parts.slice(0, index + 1).join('/'));
}

const entries = Object.values(storyIndex().entries);
const known = {
  ids: new Set(entries.map(({ id }) => id)),
  titles: new Set(entries.flatMap(({ title }) => sidebarNames(title))),
};
const files = textFiles();
const problems = files.flatMap((path) =>
  findBrokenReferences(readFileSync(path, 'utf8'), known).map(
    (problem) => `${relative(APP_ROOT, path)}: ${problem}`,
  ),
);

if (problems.length > 0) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} broken reference(s) in the guides.`);
  process.exit(1);
}

console.log(`Links and page names resolve in ${files.length} files.`);
