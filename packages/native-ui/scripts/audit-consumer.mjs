#!/usr/bin/env node
/** Usage: node scripts/audit-consumer.mjs <path-to-app-src> */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join, resolve, sep } from 'node:path';
import { auditFile, isUiFile } from './shared/consumerAudit.mjs';
import { formatReport } from './shared/consumerAuditReport.mjs';

function fail(...lines) {
  console.error(lines.join('\n'));
  process.exit(1);
}

function filesIn(root, folder = '') {
  return readdirSync(join(root, folder), { withFileTypes: true }).flatMap((entry) => {
    const path = folder === '' ? entry.name : `${folder}/${entry.name}`;

    if (!entry.isDirectory()) {
      return [path];
    }

    const isIgnored = entry.name === 'node_modules' || entry.name.startsWith('.');

    return isIgnored ? [] : filesIn(root, path);
  });
}

function appNameOf(root) {
  return basename(basename(root) === 'src' ? dirname(root) : root);
}

const [, , target] = process.argv;

if (!target) {
  fail('Usage: node scripts/audit-consumer.mjs <path-to-app-src>');
}

if (!existsSync(target) || !statSync(target).isDirectory()) {
  fail(`Error: ${target} is not a directory`);
}

const root = resolve(target);
const files = filesIn(root)
  .filter(isUiFile)
  .map((path) => auditFile({ path, content: readFileSync(join(root, path), 'utf8') }));

if (files.length === 0) {
  fail(`No UI source files found in ${root}${sep}.`);
}

console.log(formatReport(appNameOf(root), files));
