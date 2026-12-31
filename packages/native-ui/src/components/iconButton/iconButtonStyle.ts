import { useMemo } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { ICON_BUTTON_VARIANT, type IconButtonSize, type IconButtonVariant } from './types';

export interface IconButtonStyleOptions {
  size: IconButtonSize;
  variant: IconButtonVariant;
  disabled: boolean;
  style?: StyleProp<ViewStyle>;
}

const layout = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

function variantBackground(theme: Theme, variant: IconButtonVariant): string {
  switch (variant) {
    case ICON_BUTTON_VARIANT.primary:
      return theme.colors.primaryLight;
    case ICON_BUTTON_VARIANT.ghost:
      return 'transparent';
    case ICON_BUTTON_VARIANT.danger:
      return theme.colors.errorLight;
    case ICON_BUTTON_VARIANT.default:
      return theme.colors.surfaceSecondary;
  }
}

function buildIconButtonStyle(
  theme: Theme,
  { size, variant, disabled, style }: IconButtonStyleOptions,
): StyleProp<ViewStyle>[] {
  const dim = theme.components.iconButton[size];
  const container: StyleProp<ViewStyle>[] = [
    layout.base,
    { width: dim, height: dim, borderRadius: dim / 2 },
    { backgroundColor: variantBackground(theme, variant) },
  ];

  if (disabled) {
    container.push({ opacity: theme.opacity.disabled });
  }

  container.push(style);

  return container;
}

export function useIconButtonStyle({
  size,
  variant,
  disabled,
  style,
}: IconButtonStyleOptions): StyleProp<ViewStyle>[] {
  const theme = useTheme();

  return useMemo(
    () => buildIconButtonStyle(theme, { size, variant, disabled, style }),
    [theme, size, variant, disabled, style],
  );
}
