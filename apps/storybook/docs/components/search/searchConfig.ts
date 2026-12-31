import type { NativeUIConfig } from '@polprog/native-ui';
import { DOCS_GROUP } from '../../../shared/docsGroup';
import { SCHEME, type Scheme } from '../../../shared/scheme';
import { RESULT_KIND, type ResultKind, type TokenKind } from './searchTypes';

export const RESULT_GROUP_ORDER: ReadonlyArray<ResultKind> = Object.values(RESULT_KIND);

export const TOKEN_PATH_PREFIX: Record<TokenKind, string> = {
  color: 'colors',
  spacing: 'spacing',
  radius: 'borderRadius',
  typography: 'typography',
};

/** Most specific first: the first title that the index contains wins. */
export const TOKEN_DOCS_TITLES: Record<TokenKind, ReadonlyArray<string>> = {
  color: ['Tokens/Colors'],
  spacing: ['Tokens/Spacing', 'Tokens/Spacing & Radii'],
  radius: ['Tokens/Radius & Elevation', 'Tokens/Spacing & Radii'],
  typography: ['Tokens/Typography'],
};

export const COMPONENT_SECTIONS: ReadonlyArray<string> = Object.values(DOCS_GROUP);

export const THEME_CONFIG: Record<Scheme, NativeUIConfig> = {
  light: { colorMode: SCHEME.light },
  dark: { colorMode: SCHEME.dark },
};

/** Relative to the preview iframe, so a deploy under a sub-path works. */
export const STORYBOOK_URLS = {
  index: './index.json',
  docsPage: (id: string): string => `./?path=/docs/${id}`,
} as const;

export const SUGGESTED_QUERIES: ReadonlyArray<string> = [
  'primary',
  'surface',
  'error',
  'md',
  'body',
  'Button',
];

export const SEARCH_LIMITS = {
  maxHitsPerGroup: 24,
  maxTokenChips: 4,
  copyFeedbackMs: 1600,
} as const;

export const PREVIEW_LIMITS = {
  spacingBarPx: 56,
  radiusPx: 16,
  typeSamplePx: 30,
} as const;

/**
 * A name match always outranks a value match, and a component matched by name
 * outranks one matched through a token.
 */
export const SCORE_WEIGHTS = {
  exact: 100,
  prefix: 80,
  wordStart: 60,
  substring: 30,
  valueExact: 70,
  valuePrefix: 40,
  componentViaToken: 20,
} as const;
