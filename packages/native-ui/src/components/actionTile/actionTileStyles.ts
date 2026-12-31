import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import type { ColorScheme } from '../../tokens/colors';
import { readableGlyph } from '../../tokens/controlColors';
import type { ActionTileTone } from './types';

const TONE_BG = {
  primary: 'primaryLight',
  success: 'successLight',
  warning: 'warningLight',
  error: 'errorLight',
  neutral: 'surfaceSecondary',
} as const satisfies Record<ActionTileTone, keyof ColorScheme>;

const TONE_FG = {
  primary: 'primaryText',
  success: 'successText',
  warning: 'warningText',
  error: 'errorText',
  neutral: 'textSecondary',
} as const satisfies Record<ActionTileTone, keyof ColorScheme>;

export function resolveActionTileIconColor(theme: Theme, tone: ActionTileTone): string {
  return readableGlyph(theme.colors[TONE_FG[tone]], theme.colors[TONE_BG[tone]]);
}

function buildActionTileStyles(theme: Theme, tone: ActionTileTone, disabled: boolean) {
  const tokens = theme.components.actionTile;

  return StyleSheet.create({
    tile: {
      flex: 1,
      alignItems: 'center',
      gap: tokens.gap,
      paddingVertical: tokens.paddingVertical,
      paddingHorizontal: tokens.paddingHorizontal,
      borderRadius: tokens.radius,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
      opacity: disabled ? theme.opacity.disabled : 1,
    },
    iconChip: {
      width: tokens.iconChipSize,
      height: tokens.iconChipSize,
      borderRadius: tokens.iconChipSize / 2,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors[TONE_BG[tone]],
    },
  });
}

export function useActionTileStyles(tone: ActionTileTone, disabled: boolean) {
  const theme = useTheme();

  return useMemo(() => buildActionTileStyles(theme, tone, disabled), [theme, tone, disabled]);
}
