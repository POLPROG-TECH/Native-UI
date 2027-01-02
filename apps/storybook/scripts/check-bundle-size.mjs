#!/usr/bin/env node
/** Vite only warns about large chunks, this check fails. Run it after `npm run build-storybook`. */

import { readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', 'storybook-static');

const BUDGETS = {
  site: 15 * 1024 * 1024,
  films: 1.5 * 1024 * 1024,
  previewJs: 1.3 * 1024 * 1024,
  managerJs: 4 * 1024 * 1024,
  singleCss: 200 * 1024,
  singleFilm: 300 * 1024,
};

const FILM = '.mp4';

/* The files of the manager come ready-made with Storybook, those of the preview are ours. */
const FILE_BUDGETS = [
  { matches: /^assets\/.+\.js$/, label: 'Preview JS', limit: BUDGETS.previewJs },
  { matches: /^sb-.+\.js$/, label: 'Manager JS', limit: BUDGETS.managerJs },
  { matches: /\.css$/, label: 'CSS', limit: BUDGETS.singleCss },
  { matches: /\.mp4$/, label: 'Film', limit: BUDGETS.singleFilm },
];

/* Films load only on their own page, so they must not hide growth of the code. */
const TOTAL_BUDGETS = [
  { label: 'Site', limit: BUDGETS.site, counts: ({ path: name }) => !name.endsWith(FILM) },
  { label: 'Films', limit: BUDGETS.films, counts: ({ path: name }) => name.endsWith(FILM) },
];

const HEAVIEST_SHOWN = 10;

const NOT_FOUND = 'ENOENT';

async function walk(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await walk(full, acc);
    } else if (entry.isFile()) {
      const { size } = await stat(full);
      acc.push({ path: path.relative(ROOT, full), size });
    }
  }

  return acc;
}

function fmt(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  if (bytes >= 1024) {
    return `${(bytes / 1024).toFixed(1)} kB`;
  }

  return `${bytes} B`;
}

async function readBuild() {
  try {
    return await walk(ROOT);
  } catch (err) {
    if (err.code !== NOT_FOUND) {
      throw err;
    }

    console.error('storybook-static/ not found. Run "npm run build-storybook" first.');
    process.exit(1);
  }
}

function fileViolations(file) {
  return FILE_BUDGETS.filter(
    ({ matches, limit }) => matches.test(file.path) && file.size > limit,
  ).map(({ label, limit }) => `${label} "${file.path}": ${fmt(file.size)} > budget ${fmt(limit)}`);
}

function totalsOf(files) {
  return TOTAL_BUDGETS.map(({ label, limit, counts }) => ({
    label,
    limit,
    size: files.filter(counts).reduce((sum, file) => sum + file.size, 0),
  }));
}

function findViolations(files, totals) {
  return [
    ...totals
      .filter(({ size, limit }) => size > limit)
      .map(({ label, size, limit }) => `${label}: ${fmt(size)} > budget ${fmt(limit)}`),
    ...files.flatMap(fileViolations),
  ];
}

function printReport(files, totals) {
  const heaviest = [...files].sort((a, b) => b.size - a.size).slice(0, HEAVIEST_SHOWN);

  console.log('\nStorybook bundle report');
  totals.forEach(({ label, size, limit }) =>
    console.log(`   ${label}: ${fmt(size)}  (budget: ${fmt(limit)})`),
  );
  console.log(`   Files: ${files.length}`);
  console.log(`\n   Top ${HEAVIEST_SHOWN} heaviest:`);
  heaviest.forEach((file) => console.log(`     ${fmt(file.size).padStart(10)}  ${file.path}`));
}

function printViolations(violations) {
  console.error('\nBundle size budget exceeded:');
  violations.forEach((violation) => console.error(`   - ${violation}`));
  console.error('\n   Budgets live in apps/storybook/scripts/check-bundle-size.mjs; bump them');
  console.error('   explicitly in a PR if growth is intentional.');
}

async function main() {
  const files = await readBuild();
  const totals = totalsOf(files);
  const violations = findViolations(files, totals);

  printReport(files, totals);

  if (violations.length > 0) {
    printViolations(violations);
    process.exit(1);
  }

  console.log('\nAll bundle-size budgets respected.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
