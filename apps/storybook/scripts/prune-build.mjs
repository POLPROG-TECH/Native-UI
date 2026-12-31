#!/usr/bin/env node
/**
 * The debug view repeats the JSON manifests in 1.4 MB of HTML, and Storybook
 * has no option to leave it out.
 */
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const DEBUG_VIEW = new URL('../storybook-static/manifests/components.html', import.meta.url);

await rm(fileURLToPath(DEBUG_VIEW), { force: true });
