import type { NativeUIConfig } from '@polprog/native-ui';

export const MODE = { light: 'light', dark: 'dark' } as const satisfies Record<
  string,
  NonNullable<NativeUIConfig['colorMode']>
>;

export type Mode = (typeof MODE)[keyof typeof MODE];

export const PAGE = {
  welcome: 'welcome',
  interests: 'interests',
  look: 'look',
  ready: 'ready',
} as const;

export type Page = (typeof PAGE)[keyof typeof PAGE];

export const PAGES: ReadonlyArray<Page> = Object.values(PAGE);

export const LEAST_INTERESTS = 3;

export const INTERESTS: ReadonlyArray<string> = [
  'Cooking',
  'Running',
  'Photography',
  'Travel',
  'Films',
  'Books',
  'Plants',
  'Music',
  'Design',
  'Cycling',
];

export interface Brand {
  name: string;
  color: string;
}

export const FIRST_BRAND: Brand = { name: 'Violet', color: '#7C3AED' };

export const BRANDS: ReadonlyArray<Brand> = [
  FIRST_BRAND,
  { name: 'Blue', color: '#2563EB' },
  { name: 'Teal', color: '#0D9488' },
  { name: 'Orange', color: '#EA580C' },
  { name: 'Pink', color: '#DB2777' },
];

export const MODES: ReadonlyArray<{ value: Mode; label: string }> = [
  { value: MODE.light, label: 'Light' },
  { value: MODE.dark, label: 'Dark' },
];

export interface Choices {
  interests: ReadonlyArray<string>;
  brand: Brand;
  colorMode: Mode;
}

export interface ChoicesProps {
  choices: Choices;
  onChange: (changes: Partial<Choices>) => void;
}
