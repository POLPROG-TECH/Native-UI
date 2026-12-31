import { ensureReadable, worstContrast } from './colorUtils';
import type { ColorScheme } from './colorScheme';
import type { TextRamp } from './palettes/types';

const HIERARCHY_STEP = 1.4;

export interface TextSurfaces {
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceSecondary: string;
  accentLight: string;
}

export interface TextAccents {
  primary: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export interface ReadableTextTokens extends TextRamp {
  primaryText: string;
  successText: string;
  warningText: string;
  errorText: string;
  infoText: string;
}

export interface ReadableTextOptions {
  text: TextRamp;
  accents: TextAccents;
  surfaces: TextSurfaces;
  minContrast: number;
}

export function resolveReadableText({
  text,
  accents,
  surfaces,
  minContrast,
}: ReadableTextOptions): ReadableTextTokens {
  const base = [
    surfaces.background,
    surfaces.surface,
    surfaces.surfaceElevated,
    surfaces.surfaceSecondary,
  ];
  const readable = (color: string) => ensureReadable(color, base, minContrast);
  const textTertiary = readable(text.textTertiary);
  /*
   * Lifting tertiary to AA can land it next to secondary, so secondary stays a
   * visible step above it.
   */
  const secondaryMinimum = Math.max(
    minContrast,
    worstContrast(textTertiary, base) * HIERARCHY_STEP,
  );

  return {
    textPrimary: readable(text.textPrimary),
    textSecondary: ensureReadable(text.textSecondary, base, secondaryMinimum),
    textTertiary,
    primaryText: ensureReadable(accents.primary, [...base, surfaces.accentLight], minContrast),
    successText: readable(accents.success),
    warningText: readable(accents.warning),
    errorText: readable(accents.error),
    infoText: readable(accents.info),
  };
}

/** Text-safe color keys (`chart` is a list, not a color). */
export type TextColorToken = Exclude<keyof ColorScheme, 'chart'>;

const READABLE_VARIANT: Partial<Record<TextColorToken, TextColorToken>> = {
  primary: 'primaryText',
  success: 'successText',
  warning: 'warningText',
  error: 'errorText',
  info: 'infoText',
};

/**
 * Resolves a color key for use as text: accent and feedback keys map to
 * their readable variants, so `<Text color="primary">` stays legible even
 * when the raw accent is too light for text.
 */
export function textColorOf(colors: ColorScheme, token: TextColorToken): string {
  return colors[READABLE_VARIANT[token] ?? token];
}
