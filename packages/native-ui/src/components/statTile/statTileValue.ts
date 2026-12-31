import type { ColorScheme } from '../../tokens/colors';
import type { TypographyVariant } from '../../tokens/typography';
import type { StatTileSize, StatTileTone } from './types';

const TONE_COLOR = {
  neutral: 'textPrimary',
  primary: 'primaryText',
  success: 'successText',
  warning: 'warningText',
  error: 'errorText',
} as const satisfies Record<StatTileTone, keyof ColorScheme>;

const MONO_VARIANT = {
  sm: 'monoSmall',
  md: 'mono',
  lg: 'monoLarge',
} as const satisfies Record<StatTileSize, TypographyVariant>;

const PROPORTIONAL_VARIANT = {
  sm: 'title',
  md: 'h3',
  lg: 'h2',
} as const satisfies Record<StatTileSize, TypographyVariant>;

export type StatTileValueColor = (typeof TONE_COLOR)[StatTileTone];

export function statTileValueColor(tone: StatTileTone): StatTileValueColor {
  return TONE_COLOR[tone];
}

export function statTileValueVariant(size: StatTileSize, mono: boolean) {
  return mono ? MONO_VARIANT[size] : PROPORTIONAL_VARIANT[size];
}
