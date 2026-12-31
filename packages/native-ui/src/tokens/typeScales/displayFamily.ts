import { typedKeys } from '../../utils/typedKeys';
import { familyForWeight, FONT_ROLE, type FontFamilies } from '../fonts';
import type { Typography } from './types';

const DISPLAY_VARIANTS = new Set<keyof Typography>([
  'displayLarge',
  'displayMedium',
  'h1',
  'h2',
  'h3',
  'heading',
  'title',
  'mono',
  'monoLarge',
  'monoSmall',
]);

export function applyDisplayFamily(scale: Typography, families: FontFamilies): Typography {
  if (!families.display) {
    return scale;
  }

  const result: Typography = { ...scale };

  for (const key of typedKeys(scale)) {
    const variant = scale[key];

    result[key] = DISPLAY_VARIANTS.has(key)
      ? { ...variant, fontFamily: familyForWeight(families, variant.fontWeight, FONT_ROLE.display) }
      : variant;
  }

  return result;
}
