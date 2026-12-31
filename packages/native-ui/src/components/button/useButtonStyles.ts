import { useMemo, type ReactNode } from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';
import { buildButtonStyles, type ButtonStyles } from './buttonStyles';
import { BUTTON_SIZE, BUTTON_VARIANT, type ButtonSize, type ButtonVariant } from './types';

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  glow?: boolean | string;
  renderBackground?: () => ReactNode;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export function useButtonStyles(theme: Theme, props: ButtonStyleProps): ButtonStyles {
  const { variant = BUTTON_VARIANT.primary, size = BUTTON_SIZE.md, style, labelStyle } = props;
  const { disabled = false, fullWidth = false, glow = false } = props;
  const hasCustomBackground = Boolean(props.renderBackground);

  return useMemo(
    () =>
      buildButtonStyles(theme, {
        variant,
        size,
        disabled,
        fullWidth,
        glow,
        hasCustomBackground,
        style,
        labelStyle,
      }),
    [theme, variant, size, disabled, fullWidth, glow, hasCustomBackground, style, labelStyle],
  );
}
