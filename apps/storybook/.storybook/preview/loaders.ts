import type { Loader } from '@storybook/react';
import { setupWorker } from 'msw/browser';
import { mswLoader } from 'msw-storybook-addon/csf3';
import { fontsReady } from '../fonts';
import { GLOBAL_KEY } from '../globals/definitions';
import { readGlobal } from '../globals/read';
import { defaultHandlers } from '../msw/handlers';

/** Resolved against `document.baseURI`, so it also works under the sub-path of GitHub Pages. */
async function startMockServiceWorker() {
  const worker = setupWorker(...defaultHandlers);
  await worker.start({
    onUnhandledFrame: 'bypass',
    serviceWorker: { url: new URL('mockServiceWorker.js', document.baseURI).toString() },
  });

  return worker;
}

/**
 * A loader, because the shorter ways fail: with a gate component the docs page
 * keeps the height of the placeholder, and a top-level `await` in `preview.tsx`
 * breaks its production build.
 */
const awaitFonts: Loader = async ({ globals }) => {
  await fontsReady(readGlobal(globals, GLOBAL_KEY.variant));

  return {};
};

export const previewLoaders: Loader[] = [awaitFonts, mswLoader(startMockServiceWorker)];
