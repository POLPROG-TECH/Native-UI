import type { ViewStyle } from 'react-native';
import type { Theme } from '../theme/types';
import type { ColorScheme } from '../tokens/colors';
import type { BorderRadius, Spacing } from '../tokens/spacing';
import { typedKeys } from '../utils/typedKeys';
import type { Mutable } from '../utils/types';

/** Color tokens usable as a background (excludes composite tokens like `chart`). */
export type ColorToken = Exclude<keyof ColorScheme, 'chart'>;

const SPACING_STYLE_KEY = {
  p: 'padding',
  px: 'paddingHorizontal',
  py: 'paddingVertical',
  m: 'margin',
  mx: 'marginHorizontal',
  my: 'marginVertical',
} as const satisfies Record<string, keyof ViewStyle>;

type SpacingShorthand = keyof typeof SPACING_STYLE_KEY;

export interface SurfaceTokenProps extends Partial<Record<SpacingShorthand, Spacing>> {
  bg?: ColorToken;
  radius?: BorderRadius;
  flex?: number;
}

export function takeSurfaceTokens<P extends SurfaceTokenProps>(props: P) {
  const { p, px, py, m, mx, my, bg, radius, flex, ...rest } = props;
  const tokens: SurfaceTokenProps = { p, px, py, m, mx, my, bg, radius, flex };

  return { tokens, rest };
}

/**
 * Only shorthands that are set produce a key, so an unset one never overrides a
 * value from `style`.
 */
export function buildSurfaceStyle(theme: Theme, tokens: SurfaceTokenProps): Mutable<ViewStyle> {
  const style: Mutable<ViewStyle> = {};

  typedKeys(SPACING_STYLE_KEY).forEach((shorthand) => {
    const spacing = tokens[shorthand];

    if (spacing !== undefined) {
      style[SPACING_STYLE_KEY[shorthand]] = theme.spacing[spacing];
    }
  });

  if (tokens.bg !== undefined) {
    style.backgroundColor = theme.colors[tokens.bg];
  }

  if (tokens.radius !== undefined) {
    style.borderRadius = theme.borderRadius[tokens.radius];
  }

  if (tokens.flex !== undefined) {
    style.flex = tokens.flex;
  }

  return style;
}
