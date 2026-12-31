#!/usr/bin/env node
/**
 * Captures one screenshot per component and primitive from the built
 * Storybook. The marketing site turns them into the previews on its component
 * pages (its own `scripts/build-previews.php`), so the pictures always come
 * from the real components.
 *
 * Usage: node scripts/capture-previews.mjs --out <directory> [--theme dark]
 * Run `npm run build` first: the script serves `storybook-static` itself.
 */
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { paintedBounds } from './shared/paintedBounds.mjs';
import { previewTargets } from './shared/previewTargets.mjs';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const staticRoot = path.join(appRoot, 'storybook-static');

/*
 * A phone-width canvas. Three device pixels per CSS pixel keep small text
 * sharp when a share card enlarges the component.
 */
const VIEWPORT = { width: 400, height: 300 };
const DEVICE_SCALE_FACTOR = 3;
/* The surface every story is drawn on (`.storybook/preview/withNativeUI.tsx`). */
const CANVAS_SELECTOR = '.nui-theme-canvas';
/* Theme background kept around the component, in CSS pixels. */
const CLIP_PADDING = 20;
/* Entrance animations of sheets and toasts have finished by then. */
const SETTLE_MS = 700;
const DEFAULT_THEME = 'dark';

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
};

function readOption(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);

  return index === -1 ? fallback : process.argv[index + 1];
}

async function serveFile(request, response) {
  const requested = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = path.join(staticRoot, path.normalize(requested));

  if (!file.startsWith(staticRoot)) {
    response.writeHead(403).end();

    return;
  }

  try {
    const body = await readFile(file);
    const type = CONTENT_TYPES[path.extname(file)] ?? 'application/octet-stream';

    response.writeHead(200, { 'Content-Type': type }).end(body);
  } catch {
    response.writeHead(404).end();
  }
}

function startServer() {
  const server = createServer(serveFile);

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function capture(page, origin, target, theme, outDir) {
  const url = `${origin}/iframe.html?id=${target.storyId}&viewMode=story&globals=theme:${theme}`;

  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForSelector('#storybook-root > *');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(SETTLE_MS);

  if (target.opensOnPress) {
    await page.getByRole('button').first().click();
    await page.waitForTimeout(SETTLE_MS);
  }

  /* A play function leaves keyboard focus behind; the ring is not part of the component. */
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(0, 0);

  const clip = await page.evaluate(paintedBounds, {
    canvasSelector: CANVAS_SELECTOR,
    padding: CLIP_PADDING,
  });

  /* fullPage lets the clip reach below the first screen of a tall story. */
  await page.screenshot({
    path: path.join(outDir, `${target.slug}.png`),
    fullPage: true,
    ...(clip === null ? {} : { clip }),
  });
}

async function main() {
  const outDir = readOption('out', null);

  if (outDir === null) {
    throw new Error('Pass --out <directory> for the screenshots.');
  }

  const index = JSON.parse(await readFile(path.join(staticRoot, 'index.json'), 'utf8'));
  const targets = previewTargets(index.entries);
  const server = await startServer();
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: VIEWPORT,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
    reducedMotion: 'reduce',
  });

  await mkdir(outDir, { recursive: true });

  try {
    for (const target of targets) {
      await capture(
        page,
        `http://127.0.0.1:${server.address().port}`,
        target,
        readOption('theme', DEFAULT_THEME),
        outDir,
      );
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`Captured ${targets.length} previews into ${outDir}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
