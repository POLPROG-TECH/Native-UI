import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';

export function buildTriggerFrameStyle(
  theme: Theme,
  borderColor: string,
  hasClearButton: boolean,
): StyleProp<ViewStyle> {
  const tokens = theme.components.datePicker;

  return [
    datePickerStyles.row,
    {
      borderWidth: tokens.borderWidth,
      paddingEnd: hasClearButton ? tokens.triggerPaddingHorizontal : 0,
      minHeight: tokens.triggerMinHeight,
      backgroundColor: theme.colors.surfaceSecondary,
      borderColor,
      borderRadius: tokens.radius,
    },
  ];
}

export function buildTriggerPressStyle(
  theme: Theme,
  hasClearButton: boolean,
): StyleProp<ViewStyle> {
  const tokens = theme.components.datePicker;

  return [
    datePickerStyles.row,
    datePickerStyles.press,
    {
      paddingStart: tokens.triggerPaddingHorizontal,
      paddingEnd: hasClearButton ? tokens.triggerGap : tokens.triggerPaddingHorizontal,
      paddingVertical: tokens.triggerPaddingVertical,
      gap: tokens.triggerGap,
      borderRadius: tokens.radius,
    },
  ];
}

export function buildCompactRowStyle(theme: Theme, borderColor: string): StyleProp<ViewStyle> {
  const tokens = theme.components.datePicker;

  return [
    datePickerStyles.row,
    {
      borderWidth: tokens.borderWidth,
      paddingStart: tokens.compactPaddingLeft,
      paddingEnd: tokens.compactPaddingRight,
      paddingVertical: tokens.compactPaddingVertical,
      gap: tokens.compactGap,
      backgroundColor: theme.colors.surfaceSecondary,
      borderColor,
      borderRadius: tokens.radius,
    },
  ];
}

export const datePickerStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fill: {
    flex: 1,
  },
  press: {
    flex: 1,
    alignSelf: 'stretch',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
