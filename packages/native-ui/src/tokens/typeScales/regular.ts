import type { TextStyle } from 'react-native';
import { fontFaces, type FontFamilies } from '../fonts';
import { applyDisplayFamily } from './displayFamily';
import type { Typography } from './types';

/** Build a typography scale bound to a given font-family configuration. */
export function buildTypography(families: FontFamilies): Typography {
  const face = fontFaces(families);
  const tabular: TextStyle['fontVariant'] = ['tabular-nums'];

  const scale: Typography = {
    displayLarge: {
      ...face.bold,
      fontSize: 34,
      lineHeight: 41,
      letterSpacing: 0.37,
    },
    displayMedium: {
      ...face.bold,
      fontSize: 28,
      lineHeight: 34,
      letterSpacing: 0.36,
    },
    h1: {
      ...face.semiBold,
      fontSize: 28,
      lineHeight: 34,
      letterSpacing: 0.36,
    },
    h2: {
      ...face.semiBold,
      fontSize: 22,
      lineHeight: 28,
      letterSpacing: 0.35,
    },
    h3: {
      ...face.semiBold,
      fontSize: 20,
      lineHeight: 25,
      letterSpacing: 0.38,
    },
    heading: {
      ...face.bold,
      fontSize: 22,
      lineHeight: 28,
      letterSpacing: 0.35,
    },
    title: {
      ...face.semiBold,
      fontSize: 17,
      lineHeight: 22,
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
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    bodyMedium: {
      ...face.regular,
      fontSize: 16,
      lineHeight: 21,
      letterSpacing: -0.32,
    },
    bodySmall: {
      ...face.regular,
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: -0.24,
    },
    label: {
      ...face.semiBold,
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: -0.43,
    },
    labelSmall: {
      ...face.semiBold,
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: -0.24,
    },
    caption: {
      ...face.regular,
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: -0.08,
    },
    overline: {
      ...face.semiBold,
      fontSize: 11,
      lineHeight: 13,
      letterSpacing: 0.66,
    },
    mono: {
      ...face.bold,
      fontSize: 20,
      lineHeight: 25,
      fontVariant: tabular,
      letterSpacing: 0.38,
    },
    monoLarge: {
      ...face.bold,
      fontSize: 28,
      lineHeight: 34,
      letterSpacing: 0.36,
      fontVariant: tabular,
    },
    monoSmall: {
      ...face.semiBold,
      fontSize: 15,
      lineHeight: 20,
      fontVariant: tabular,
      letterSpacing: -0.24,
    },
  };

  return applyDisplayFamily(scale, families);
}
