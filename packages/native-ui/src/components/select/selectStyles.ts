import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';
import type { SelectTokens } from '../../tokens/components';

export const SEPARATOR_HEIGHT = StyleSheet.hairlineWidth;

export function buildSelectRowStyles(tokens: SelectTokens) {
  return {
    trigger: {
      paddingHorizontal: tokens.triggerPaddingHorizontal,
      paddingVertical: tokens.triggerPaddingVertical,
      minHeight: tokens.triggerMinHeight,
      gap: tokens.triggerGap,
    } satisfies ViewStyle,
    option: {
      paddingHorizontal: tokens.optionPaddingHorizontal,
      paddingVertical: tokens.optionPaddingVertical,
      gap: tokens.optionGap,
      minHeight: tokens.optionMinHeight,
    } satisfies ViewStyle,
  };
}

export function buildSelectTriggerStyle(
  theme: Theme,
  hasError: boolean,
  disabled: boolean,
): StyleProp<ViewStyle> {
  const tokens = theme.components.select;

  return [
    selectStyles.trigger,
    buildSelectRowStyles(tokens).trigger,
    {
      backgroundColor: theme.colors.surfaceSecondary,
      borderColor: hasError ? theme.colors.error : theme.colors.controlBorder,
      borderRadius: tokens.triggerRadius,
    },
    disabled && { opacity: theme.opacity.disabled },
  ];
}

export const selectStyles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    height: SEPARATOR_HEIGHT,
  },
  picker: {
    flexShrink: 1,
  },
  flushBody: {
    paddingHorizontal: 0,
  },
});
