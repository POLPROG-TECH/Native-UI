import { STORY_LOCALE } from '../../shared/languages.ts';
import { FONT_SIZE, THEME_MODE, TOGGLE, type GlobalKey } from './definitions.ts';

export interface ThemeRun {
  project: string;
  mode: string;
  globals: Partial<Record<GlobalKey, string>>;
}

/**
 * Every run pins `theme`: the default mode is "system", which would make a run
 * depend on the machine.
 */
export const THEME_MATRIX: ReadonlyArray<ThemeRun> = [
  { project: 'storybook', mode: 'light', globals: { theme: THEME_MODE.light } },
  { project: 'storybook-dark', mode: 'dark', globals: { theme: THEME_MODE.dark } },
  {
    project: 'storybook-rtl',
    mode: 'rtl',
    globals: { theme: THEME_MODE.light, locale: STORY_LOCALE.ar },
  },
  {
    project: 'storybook-large-contrast',
    mode: 'large-text-high-contrast',
    globals: { theme: THEME_MODE.light, fontSize: FONT_SIZE.large, highContrast: TOGGLE.on },
  },
];
