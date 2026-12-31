#!/usr/bin/env node
/** Vite only warns about large chunks, this check fails. Run it after `npm run build-storybook`. */

import { readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', 'storybook-static');

const BUDGETS = {
  total: 15 * 1024 * 1024,
  singleJs: 4 * 1024 * 1024,
  singleCss: 200 * 1024,
};

const FILE_BUDGETS = [
  { extension: '.js', label: 'JS chunk', limit: BUDGETS.singleJs },
  { extension: '.css', label: 'CSS', limit: BUDGETS.singleCss },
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
    ({ extension, limit }) => file.path.endsWith(extension) && file.size > limit,
  ).map(({ label, limit }) => `${label} "${file.path}": ${fmt(file.size)} > budget ${fmt(limit)}`);
}

function findViolations(files, total) {
  const violations = files.flatMap(fileViolations);

  if (total > BUDGETS.total) {
    violations.unshift(`TOTAL: ${fmt(total)} > budget ${fmt(BUDGETS.total)}`);
  }

  return violations;
}

function printReport(files, total) {
  const heaviest = [...files].sort((a, b) => b.size - a.size).slice(0, HEAVIEST_SHOWN);

  console.log('\nStorybook bundle report');
  console.log(`   Total: ${fmt(total)}  (budget: ${fmt(BUDGETS.total)})`);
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
  const total = files.reduce((sum, file) => sum + file.size, 0);
  const violations = findViolations(files, total);

  printReport(files, total);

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
