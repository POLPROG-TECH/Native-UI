import { StyleSheet, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import type { SystemIconName } from '../../primitives/SystemIcon';
import type { Theme } from '../../theme/types';
import { mixHex } from '../../tokens/colorUtils';

export const BANNER_VARIANTS = {
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const;

export type BannerVariant = (typeof BANNER_VARIANTS)[keyof typeof BANNER_VARIANTS];

const VARIANT_GLYPH: Record<BannerVariant, SystemIconName> = {
  info: 'info',
  success: 'check',
  warning: 'alert',
  error: 'alert',
};

export function bannerGlyph(variant: BannerVariant): SystemIconName {
  return VARIANT_GLYPH[variant];
}

export function bannerInk(theme: Theme, variant: BannerVariant): string {
  return theme.colors[`${variant}Text`];
}

export function buildBannerStyle(
  theme: Theme,
  variant: BannerVariant,
  style: StyleProp<ViewStyle>,
): StyleProp<ViewStyle> {
  const { colors } = theme;
  const tokens = theme.components.banner;
  const accent = colors[variant];

  return [
    styles.row,
    {
      gap: tokens.gap,
      padding: tokens.padding,
      borderRadius: tokens.radius,
      borderWidth: tokens.borderWidth,
      borderColor: mixHex(colors.border, accent, tokens.borderTintOpacity),
      backgroundColor: mixHex(colors.surface, accent, tokens.tintOpacity),
    },
    tokens.accentWidth > 0 && {
      borderStartWidth: tokens.accentWidth,
      borderStartColor: accent,
    },
    style,
  ];
}

export function buildTitleStyle(theme: Theme): TextStyle {
  return {
    ...theme.typography[theme.components.banner.titleVariant],
    color: theme.colors.textPrimary,
  };
}

export function buildMessageStyle(theme: Theme, hasTitle: boolean): TextStyle {
  return {
    ...theme.typography[theme.components.banner.messageVariant],
    color: hasTitle ? theme.colors.textSecondary : theme.colors.textPrimary,
  };
}

export function buildActionLabelStyle(theme: Theme): TextStyle {
  return { ...theme.typography.label, color: theme.colors.primaryText };
}

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  body: {
    flex: 1,
  },
  action: {
    alignSelf: 'flex-start',
  },
});
