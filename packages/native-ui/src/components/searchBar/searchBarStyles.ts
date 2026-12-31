import { StyleSheet, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';

export interface SearchBarSlotStyles {
  start: ViewStyle[];
  end: ViewStyle[];
  clear: ViewStyle[];
}

export function buildSearchInputStyle(
  theme: Theme,
  hasLeft: boolean,
  hasRight: boolean,
): StyleProp<TextStyle> {
  const tokens = theme.components.searchBar;
  const { lineHeight: _lh, ...inputTypography } = theme.typography.body;

  return [
    inputTypography,
    {
      paddingHorizontal: tokens.paddingHorizontal,
      paddingVertical: tokens.paddingVertical,
      paddingEnd: tokens.clearButtonPadding,
      backgroundColor: theme.colors.surfaceSecondary,
      borderRadius: tokens.radius,
      color: theme.colors.textPrimary,
      textAlignVertical: 'center',
    },
    hasLeft ? { paddingStart: tokens.leftSlotPadding } : {},
    hasRight ? { paddingEnd: tokens.rightSlotPadding } : {},
  ];
}

/** The touch area is a real frame, because browsers and TalkBack ignore `hitSlop`. */
function clearButtonFrame(theme: Theme, hasRight: boolean): ViewStyle {
  const tokens = theme.components.searchBar;
  const size = tokens.clearButtonSize + 2 * tokens.clearHitSlop;
  const end = hasRight ? tokens.clearOffsetWithRightSlot : tokens.slotInset;

  return { end: end - tokens.clearHitSlop, width: size, height: size };
}

export function buildSearchSlotStyles(theme: Theme, hasRight: boolean): SearchBarSlotStyles {
  const inset = theme.components.searchBar.slotInset;

  return {
    start: [searchBarStyles.slot, { start: inset }],
    end: [searchBarStyles.slot, { end: inset }],
    clear: [searchBarStyles.clearButton, clearButtonFrame(theme, hasRight)],
  };
}

export const searchBarStyles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
  },
  clearButton: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slot: {
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
  },
});
