import { typedKeys } from '../../utils/typedKeys';
import type { Typography } from './types';

const JOINED_LETTER_LANGUAGES = new Set(['ar', 'fa', 'ur', 'ps', 'sd', 'ug', 'ckb']);

function hasJoinedLetters(locale: string): boolean {
  const [language = ''] = locale.toLowerCase().split('-');

  return JOINED_LETTER_LANGUAGES.has(language);
}

/** Spacing pulls joined letters apart, and a negative one cuts off the end of a line on Android. */
export function fitLetterSpacing(scale: Typography, locale: string): Typography {
  if (!hasJoinedLetters(locale)) {
    return scale;
  }

  const fitted: Typography = { ...scale };

  for (const key of typedKeys(scale)) {
    fitted[key] = { ...scale[key], letterSpacing: 0 };
  }

  return fitted;
}
