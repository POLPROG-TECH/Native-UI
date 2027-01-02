import type { Loader } from '@storybook/react';
import { fontsReady } from '../fonts';
import { GLOBAL_KEY } from '../globals/definitions';
import { readGlobal } from '../globals/read';

/**
 * A loader, because the shorter ways fail: with a gate component the docs page
 * keeps the height of the placeholder, and a top-level `await` in `preview.tsx`
 * breaks its production build.
 */
const awaitFonts: Loader = async ({ globals }) => {
  await fontsReady(readGlobal(globals, GLOBAL_KEY.variant));

  return {};
};

export const previewLoaders: Loader[] = [awaitFonts];
