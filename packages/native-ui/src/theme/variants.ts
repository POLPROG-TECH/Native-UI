import type { ViewStyle } from 'react-native';
import { devWarn } from '../utils/devWarn';
import { defaultColorPalette } from '../tokens/colors';
import { bloomColorPalette } from '../tokens/bloomPalette';
import { MOTION_PRESETS } from '../tokens/motion';
import {
  borderRadius,
  elevation,
  type BorderRadiusScale,
  type ElevationScale,
  type Elevation,
} from '../tokens/spacing';
import { DEFAULT_TYPOGRAPHY_DENSITY, TYPOGRAPHY_DENSITY } from '../tokens/typography';
import { platformShadow } from '../tokens/shadows';
import { spaceGroteskFontFamilies, bloomFontFamilies } from '../tokens/fonts';
import { lumenThemeVariant } from './lumenVariant';
import type { ThemeVariant } from './themeVariant';
import { THEME_VARIANT, type ThemeVariantName } from './variantName';

export { THEME_VARIANT, type ThemeVariantName } from './variantName';
export { lumenThemeVariant } from './lumenVariant';
export type { ThemeVariant } from './themeVariant';

export const defaultThemeVariant: ThemeVariant = {
  id: THEME_VARIANT.default,
  name: 'Aurora',
  colorPalette: defaultColorPalette,
  borderRadius,
  elevation: { light: elevation, dark: elevation },
  typographyDensity: DEFAULT_TYPOGRAPHY_DENSITY,
  fontFamilies: spaceGroteskFontFamilies,
};

const bloomBorderRadius: BorderRadiusScale = {
  xs: 8,
  sm: 10,
  md: 16,
  lg: 20,
  xl: 26,
  '2xl': 30,
  full: 9999,
};

type RaisedElevation = Exclude<Elevation, 'none'>;

const BLOOM_SHADOWS = {
  xs: { y: 1, radius: 3, androidElevation: 1 },
  sm: { y: 2, radius: 6, androidElevation: 2 },
  md: { y: 4, radius: 14, androidElevation: 3 },
  lg: { y: 10, radius: 24, androidElevation: 6 },
  xl: { y: 16, radius: 36, androidElevation: 10 },
} as const satisfies Record<RaisedElevation, object>;

function bloomElevation(color: string, opacity: Record<RaisedElevation, number>): ElevationScale {
  const shadow = (step: RaisedElevation): ViewStyle =>
    platformShadow({ color, opacity: opacity[step], ...BLOOM_SHADOWS[step] });

  return {
    none: elevation.none,
    xs: shadow('xs'),
    sm: shadow('sm'),
    md: shadow('md'),
    lg: shadow('lg'),
    xl: shadow('xl'),
  };
}

const bloomElevationLight = bloomElevation('#5028a0', {
  xs: 0.04,
  sm: 0.07,
  md: 0.1,
  lg: 0.18,
  xl: 0.22,
});
const bloomElevationDark = bloomElevation('#000000', {
  xs: 0.2,
  sm: 0.3,
  md: 0.42,
  lg: 0.55,
  xl: 0.62,
});

export const bloomThemeVariant: ThemeVariant = {
  id: THEME_VARIANT.bloom,
  name: 'Bloom',
  colorPalette: bloomColorPalette,
  borderRadius: bloomBorderRadius,
  elevation: { light: bloomElevationLight, dark: bloomElevationDark },
  typographyDensity: TYPOGRAPHY_DENSITY.compact,
  fontFamilies: bloomFontFamilies,
  motion: MOTION_PRESETS.lively,
};

export const THEME_VARIANTS: Record<ThemeVariantName, ThemeVariant> = {
  default: defaultThemeVariant,
  bloom: bloomThemeVariant,
  lumen: lumenThemeVariant,
};

/**
 * Resolve a `config.theme` value to a concrete variant. Built-in names return
 * shared registry singletons, so the provider's memoised theme keeps a stable
 * reference across renders; a full `ThemeVariant` object is returned as-is.
 */
export function resolveThemeVariant(
  theme: ThemeVariantName | ThemeVariant | undefined,
): ThemeVariant {
  if (theme == null) {
    return defaultThemeVariant;
  }

  if (typeof theme === 'string') {
    return resolveNamedVariant(theme);
  }

  return theme;
}

/** Names can come from settings saved by another app version, so an unknown one must not throw. */
function resolveNamedVariant(name: ThemeVariantName): ThemeVariant {
  const variants: Partial<Record<string, ThemeVariant>> = THEME_VARIANTS;
  const variant = variants[name];

  if (variant) {
    return variant;
  }

  devWarn(`Unknown theme variant "${name}" - falling back to "${defaultThemeVariant.name}".`);

  return defaultThemeVariant;
}
