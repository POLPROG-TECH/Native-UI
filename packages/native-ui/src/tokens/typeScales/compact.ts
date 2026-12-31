import type { TextStyle } from 'react-native';
import { fontFaces, type FontFamilies } from '../fonts';
import { applyDisplayFamily } from './displayFamily';
import type { Typography } from './types';

/**
 * Compact typography scale - denser, editorial-style sizing with larger display
 * headings and a 15-pt reading body. Suited to content-heavy apps that want a
 * branded, dense type scale instead of the platform-native 17-pt body.
 *
 * Use via the `NativeUIProvider` `typography` config:
 * ```tsx
 * import { compactTypography, spaceGroteskFontFamilies } from '@polprog/native-ui';
 * <NativeUIProvider config={{
 *   fontFamilies: spaceGroteskFontFamilies,
 *   typography: compactTypography,
 * }}>
 * ```
 *
 * Scale reference:
 * - hero/displayLarge 48/56 700 · h1/displayMedium 32/38 700 · h1 32/38 600
 * - h2 26/32 600 · h3 21/28 600 · heading 24/30 700 · title 18/24 600
 * - bodyLarge 17/22 500 · body 15/22 400 · bodyMedium 14/20 400 · bodySmall 12/16 400
 * - label 13/18 600 · labelSmall 12/16 600 · caption 11/14 400 · overline 10/12 600
 * - mono 18/24 700 · monoLarge 32/38 700 · monoSmall 13/18 600
 */
export function compactTypography(families: FontFamilies): Typography {
  const face = fontFaces(families);
  const tabular: TextStyle['fontVariant'] = ['tabular-nums'];

  const scale: Typography = {
    displayLarge: {
      ...face.bold,
      fontSize: 48,
      lineHeight: 56,
      letterSpacing: 0.37,
    },
    displayMedium: {
      ...face.bold,
      fontSize: 32,
      lineHeight: 38,
      letterSpacing: 0.36,
    },
    h1: {
      ...face.semiBold,
      fontSize: 32,
      lineHeight: 38,
      letterSpacing: 0.36,
    },
    h2: {
      ...face.semiBold,
      fontSize: 26,
      lineHeight: 32,
      letterSpacing: 0.35,
    },
    h3: {
      ...face.semiBold,
      fontSize: 21,
      lineHeight: 28,
      letterSpacing: 0.38,
    },
    heading: {
      ...face.bold,
      fontSize: 24,
      lineHeight: 30,
      letterSpacing: 0.35,
    },
    title: {
      ...face.semiBold,
      fontSize: 18,
      lineHeight: 24,
      letterSpacing: -0.43,
    },
    bodyLarge: {
      ...face.medium,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    body: {
      ...face.regular,
      fontSize: 15,
      lineHeight: 22,
      letterSpacing: -0.24,
    },
    bodyMedium: {
      ...face.regular,
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: -0.16,
    },
    bodySmall: {
      ...face.regular,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    label: {
      ...face.semiBold,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: -0.08,
    },
    labelSmall: {
      ...face.semiBold,
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0,
    },
    caption: {
      ...face.regular,
      fontSize: 11,
      lineHeight: 14,
      letterSpacing: 0,
    },
    overline: {
      ...face.semiBold,
      fontSize: 10,
      lineHeight: 12,
      letterSpacing: 0.66,
    },
    mono: {
      ...face.bold,
      fontSize: 18,
      lineHeight: 24,
      fontVariant: tabular,
      letterSpacing: 0,
    },
    monoLarge: {
      ...face.bold,
      fontSize: 32,
      lineHeight: 38,
      letterSpacing: 0.36,
      fontVariant: tabular,
    },
    monoSmall: {
      ...face.semiBold,
      fontSize: 13,
      lineHeight: 18,
      fontVariant: tabular,
      letterSpacing: -0.08,
    },
  };

  return applyDisplayFamily(scale, families);
}
