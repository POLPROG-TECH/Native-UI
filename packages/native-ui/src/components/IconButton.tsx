import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { PressableScale } from '../primitives/PressableScale';
import { useIconButtonStyle } from './iconButton/iconButtonStyle';
import { useLightHapticPress } from './press/useLightHapticPress';
import {
  ICON_BUTTON_SIZE,
  ICON_BUTTON_VARIANT,
  type IconButtonSize,
  type IconButtonVariant,
} from './iconButton/types';
import { isAndroid } from '../utils/platform';
import { popupButtonProps, type PopupButtonProps } from '../utils/popupKind';
export type { IconButtonVariant, IconButtonSize } from './iconButton/types';

export interface IconButtonProps extends PopupButtonProps {
  /** Icon element to render */
  icon: React.ReactNode;
  onPress: () => void;
  /** Accessible label (required for icon-only buttons) */
  accessibilityLabel: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  /** Test ID for e2e / unit tests. */
  testID?: string;
}

const NO_PRESS_SCALE = 1;

/**
 * Icon-only pressable button with circular touch target.
 */
export const IconButton = React.memo(function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  variant = ICON_BUTTON_VARIANT.default,
  size = ICON_BUTTON_SIZE.md,
  disabled = false,
  style,
  testID,
  ...popup
}: IconButtonProps) {
  const theme = useTheme();
  const tokens = theme.components.iconButton;
  const handlePress = useLightHapticPress(onPress, tokens.debounceMs);
  const containerStyle = useIconButtonStyle({ size, variant, disabled, style });

  return (
    <PressableScale
      onPress={handlePress}
      disabled={disabled}
      scaleTo={disabled ? NO_PRESS_SCALE : tokens.pressScale}
      style={containerStyle}
      accessibilityLabel={accessibilityLabel}
      {...popupButtonProps({ disabled }, popup)}
      testID={testID}
      hitSlop={isAndroid() ? theme.hitSlop.android : theme.hitSlop.ios}
    >
      {icon}
    </PressableScale>
  );
});
