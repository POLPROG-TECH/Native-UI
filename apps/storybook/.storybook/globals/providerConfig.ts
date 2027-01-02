import type { NativeUIConfig } from '@polprog/native-ui';
import type { Globals } from 'storybook/internal/types';
import { GLOBAL_KEY, MOTION_CHOICE, TOGGLE } from './definitions';
import { LIBRARY_LOCALES } from './libraryLocales';
import { readGlobal } from './read';

function motionOf(globals: Globals): NativeUIConfig['motion'] {
  const choice = readGlobal(globals, GLOBAL_KEY.motion);

  return choice === MOTION_CHOICE.variant ? undefined : choice;
}

/** The Appearance menu as settings of the library. The color mode is left to the caller. */
export function providerConfigOf(globals: Globals): Omit<NativeUIConfig, 'colorMode'> {
  const libraryLocale = LIBRARY_LOCALES[readGlobal(globals, GLOBAL_KEY.locale)];

  return {
    locale: libraryLocale.bcp47,
    labels: libraryLocale.labels,
    theme: readGlobal(globals, GLOBAL_KEY.variant),
    preset: readGlobal(globals, GLOBAL_KEY.preset),
    motion: motionOf(globals),
    fontSize: readGlobal(globals, GLOBAL_KEY.fontSize),
    highContrast: readGlobal(globals, GLOBAL_KEY.highContrast) === TOGGLE.on,
    reduceAnimations: readGlobal(globals, GLOBAL_KEY.reduceMotion) === TOGGLE.on,
  };
}
