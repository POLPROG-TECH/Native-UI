import { Platform, type ViewStyle } from 'react-native';
import { devWarn } from '../utils/devWarn';
import { defaultColorPalette, type ColorPalette } from '../tokens/colors';
import { bloomColorPalette } from '../tokens/bloomPalette';
import {
  borderRadius,
  elevation,
  type BorderRadiusScale,
  type ElevationScale,
  type Elevation,
} from '../tokens/spacing';
import {
  DEFAULT_TYPOGRAPHY_DENSITY,
  TYPOGRAPHY_DENSITY,
  type TypographyDensity,
} from '../tokens/typography';
import { spaceGroteskFontFamilies, bloomFontFamilies, type FontFamilies } from '../tokens/fonts';

/** Names of the built-in variants, the values of `NativeUIConfig.theme`. */
export const THEME_VARIANT = { default: 'default', bloom: 'bloom' } as const;

export type ThemeVariantName = (typeof THEME_VARIANT)[keyof typeof THEME_VARIANT];

/**
 * A complete visual identity. Where `preset`/`colorMode` only swap accents,
 * a variant bundles the whole look - colour foundation, corner radii,
 * elevation, type density, and default fonts - behind a single name. The
 * `NativeUIProvider` resolves one into the `Theme` object, so every component
 * restyles without any component-level changes.
 */
export interface ThemeVariant {
  /** Stable identifier used by the registry and `config.theme`. */
  id: ThemeVariantName;
  /** friendly label, e.g. for a theme switcher. */
  name: string;
  /** Colour foundation resolved per mode and preset. */
  colorPalette: ColorPalette;
  /** Corner-radius scale applied across components. */
  borderRadius: BorderRadiusScale;
  /** Shadow presets; the provider picks one by colour mode. */
  elevation: { light: ElevationScale; dark: ElevationScale };
  /** Default typography density when the consumer doesn't override it. */
  typographyDensity: TypographyDensity;
  /** Default font families for the variant (still overridable via config). */
  fontFamilies: FontFamilies;
}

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
  xs: { height: 1, radius: 3, androidElevation: 1 },
  sm: { height: 2, radius: 6, androidElevation: 2 },
  md: { height: 4, radius: 14, androidElevation: 3 },
  lg: { height: 10, radius: 24, androidElevation: 6 },
  xl: { height: 16, radius: 36, androidElevation: 10 },
} as const satisfies Record<RaisedElevation, object>;

function bloomElevation(
  shadowColor: string,
  opacity: Record<RaisedElevation, number>,
): ElevationScale {
  const shadow = (step: RaisedElevation): ViewStyle => {
    const { height, radius, androidElevation } = BLOOM_SHADOWS[step];

    return Platform.select({
      ios: {
        shadowColor,
        shadowOffset: { width: 0, height },
        shadowOpacity: opacity[step],
        shadowRadius: radius,
      },
      android: { elevation: androidElevation },
      default: {},
    });
  };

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
};

export const THEME_VARIANTS: Record<ThemeVariantName, ThemeVariant> = {
  default: defaultThemeVariant,
  bloom: bloomThemeVariant,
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
