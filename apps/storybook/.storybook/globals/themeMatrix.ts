import { STORY_LOCALE } from '../../shared/languages.ts';
import { FONT_SIZE, THEME_MODE, TOGGLE, VARIANT, type GlobalKey } from './definitions.ts';

export interface ThemeRun {
  project: string;
  mode: string;
  globals: Partial<Record<GlobalKey, string>>;
}

/** For runs that look at colors and layout, where an animation caught halfway is only noise. */
const AT_REST = { reduceMotion: TOGGLE.on } as const;

const SNAPSHOT_RUNS: ReadonlyArray<ThemeRun> = [
  { project: 'storybook', mode: 'light', globals: { theme: THEME_MODE.light } },
  { project: 'storybook-dark', mode: 'dark', globals: { ...AT_REST, theme: THEME_MODE.dark } },
  {
    project: 'storybook-rtl',
    mode: 'rtl',
    globals: { ...AT_REST, theme: THEME_MODE.light, locale: STORY_LOCALE.ar },
  },
  {
    project: 'storybook-large-contrast',
    mode: 'large-text-high-contrast',
    globals: {
      ...AT_REST,
      theme: THEME_MODE.light,
      fontSize: FONT_SIZE.large,
      highContrast: TOGGLE.on,
    },
  },
];

/**
 * Every run pins `theme`: the default mode is "system", which would make a run
 * depend on the machine. The light run keeps the motion, so the stories are
 * also tested the way most users see them. Lumen is only tested, without pictures.
 */
export const THEME_MATRIX: ReadonlyArray<ThemeRun> = [
  ...SNAPSHOT_RUNS,
  {
    project: 'storybook-lumen',
    mode: 'lumen',
    globals: { ...AT_REST, theme: THEME_MODE.light, variant: VARIANT.lumen },
  },
];

/** Snapshots never wait for an animation, so none of them has motion. */
export const SNAPSHOT_MODES = Object.fromEntries(
  SNAPSHOT_RUNS.map((run) => [run.mode, { ...run.globals, ...AT_REST }]),
);
