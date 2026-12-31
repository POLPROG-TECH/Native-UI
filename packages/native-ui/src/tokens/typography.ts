import { systemFontFamilies, type FontFamilies } from './fonts';
import { compactTypography } from './typeScales/compact';
import { buildTypography } from './typeScales/regular';
import type { Typography } from './typeScales/types';

export { buildTypography } from './typeScales/regular';
export { compactTypography } from './typeScales/compact';
export type { Typography, TypographyStyle } from './typeScales/types';

/** Default (system-font) typography scale. Use `buildTypography()` with custom families
 * to opt into Space Grotesk via the NativeUIProvider `fontFamilies` config. */
export const typography: Typography = buildTypography(systemFontFamilies);

export const TYPOGRAPHY_DENSITY = { regular: 'regular', compact: 'compact' } as const;

/**
 * Typography density presets.
 *
 * - `'compact'` - editorial 15-pt body scale, larger display sizes. **Default**
 *   for Native-UI. Designed as a branded, editorial type scale that reads
 *   comfortably across dense content-heavy screens.
 * - `'regular'` - iOS 17-native scale (17-pt body). Closer to stock Apple
 *   system UI. Opt in via `<NativeUIProvider config={{ typography: 'regular' }} />`.
 */
export type TypographyDensity = (typeof TYPOGRAPHY_DENSITY)[keyof typeof TYPOGRAPHY_DENSITY];

/** Default density applied when `NativeUIProvider.config.typography` is omitted. */
export const DEFAULT_TYPOGRAPHY_DENSITY: TypographyDensity = TYPOGRAPHY_DENSITY.compact;

export function scaleBuilderFor(
  density: TypographyDensity,
): (families: FontFamilies) => Typography {
  return density === TYPOGRAPHY_DENSITY.compact ? compactTypography : buildTypography;
}

/**
 * Resolve a typography scale for a given density + font families.
 * Exposed as a convenience so app code can pick presets declaratively.
 */
export function resolveTypography(density: TypographyDensity, families: FontFamilies): Typography {
  return scaleBuilderFor(density)(families);
}

export const FONT_SIZE = { default: 'default', medium: 'medium', large: 'large' } as const;

export type FontSize = (typeof FONT_SIZE)[keyof typeof FONT_SIZE];

/** Points added to every text style, per font size of the accessibility settings. */
export const FONT_SCALE: Record<FontSize, number> = {
  default: 0,
  medium: 2,
  large: 4,
};

export type TypographyVariant = keyof Typography;
