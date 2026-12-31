import type { Theme } from '../../theme/types';
import { CHIP_VARIANT, type ChipVariant } from './types';

export interface ChipColors {
  background: string;
  border: string;
  label: string;
}

export function resolveChipColors(
  theme: Theme,
  variant: ChipVariant,
  selected: boolean,
): ChipColors {
  const { colors } = theme;

  if (!selected) {
    return {
      background: colors.surfaceSecondary,
      border: 'transparent',
      label: colors.textPrimary,
    };
  }

  if (variant === CHIP_VARIANT.soft) {
    return { background: colors.primaryLight, border: 'transparent', label: colors.primaryText };
  }

  if (variant === CHIP_VARIANT.outline) {
    return { background: 'transparent', border: colors.primaryText, label: colors.primaryText };
  }

  return {
    background: colors.primary,
    border: 'transparent',
    label: colors.onPrimary,
  };
}
