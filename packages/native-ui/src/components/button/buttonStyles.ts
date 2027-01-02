import { StyleSheet, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import type { Theme } from '../../theme/types';
import { FONT_WEIGHT } from '../../tokens/fonts';
import { joinShadows, layeredShadow } from '../../tokens/shadows';
import { isAndroid } from '../../utils/platform';
import { BUTTON_SIZE, BUTTON_VARIANT, type ButtonSize, type ButtonVariant } from './types';

const NO_FILL = 'transparent';

const SHEEN_LIGHT = '#FFFFFF';
const SHEEN_SHADOW = '#000000';
const SHEEN_SHADOW_OPACITY = 0.16;

interface VariantColors {
  background: string;
  label: string;
  border?: string;
}

export interface ButtonStyleOptions {
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  fullWidth: boolean;
  glow: boolean | string;
  hasCustomBackground: boolean;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export interface ButtonStyles {
  container: StyleProp<ViewStyle>[];
  label: StyleProp<TextStyle>[];
  labelColor: string;
}

function variantColors(variant: ButtonVariant, theme: Theme): VariantColors {
  const { colors } = theme;

  switch (variant) {
    case BUTTON_VARIANT.secondary:
      return { background: colors.primaryLight, label: colors.primaryText };
    case BUTTON_VARIANT.outline:
      return { background: NO_FILL, label: colors.textPrimary, border: colors.border };
    case BUTTON_VARIANT.ghost:
      return { background: NO_FILL, label: colors.primaryText };
    case BUTTON_VARIANT.danger:
      return { background: colors.error, label: colors.onError };
    case BUTTON_VARIANT.primary:
    default:
      return { background: colors.primary, label: colors.onPrimary };
  }
}

function labelTypography(size: ButtonSize, theme: Theme): TextStyle {
  switch (size) {
    case BUTTON_SIZE.sm:
      return theme.typography.labelSmall;
    case BUTTON_SIZE.lg:
      return { ...theme.typography.bodyLarge, fontWeight: FONT_WEIGHT.semiBold };
    case BUTTON_SIZE.md:
    default:
      return theme.typography.label;
  }
}

export function resolveGlowColor(
  glow: true | string,
  variant: ButtonVariant,
  theme: Theme,
): string {
  if (typeof glow === 'string') {
    return glow;
  }

  if (variant === BUTTON_VARIANT.danger) {
    return theme.colors.error;
  }

  return theme.colors.primary;
}

function sizedContainerStyle(
  theme: Theme,
  options: ButtonStyleOptions,
  palette: VariantColors,
): ViewStyle {
  const sizeTokens = theme.components.button[options.size];

  return {
    borderRadius: theme.borderRadius.md,
    paddingVertical: sizeTokens.paddingVertical,
    paddingHorizontal: sizeTokens.paddingHorizontal,
    minHeight: sizeTokens.minHeight,
    backgroundColor: options.hasCustomBackground ? NO_FILL : palette.background,
  };
}

/**
 * Android draws the shadow of a view below all of it, so behind a button
 * without a fill the glow would show through as a gray box.
 */
function glowShowsThrough(options: ButtonStyleOptions, palette: VariantColors): boolean {
  if (options.hasCustomBackground || !isAndroid()) {
    return false;
  }

  const fill = StyleSheet.flatten(options.style)?.backgroundColor ?? palette.background;

  return fill === NO_FILL;
}

function isSolid({ variant, hasCustomBackground, disabled }: ButtonStyleOptions): boolean {
  const hasAccentFill = variant === BUTTON_VARIANT.primary || variant === BUTTON_VARIANT.danger;

  return hasAccentFill && !hasCustomBackground && !disabled;
}

function sheenStyle(theme: Theme, options: ButtonStyleOptions): ViewStyle | undefined {
  const { sheenOpacity } = theme.components.button;

  if (sheenOpacity <= 0 || !isSolid(options)) {
    return undefined;
  }

  return layeredShadow(SHEEN_SHADOW, [
    { y: 1, blur: 0, color: SHEEN_LIGHT, opacity: sheenOpacity, inset: true },
    { y: 1, blur: 2, opacity: SHEEN_SHADOW_OPACITY },
  ]);
}

function glowStyle(
  theme: Theme,
  options: ButtonStyleOptions,
  palette: VariantColors,
): ViewStyle | undefined {
  if (!options.glow || options.disabled || glowShowsThrough(options, palette)) {
    return undefined;
  }

  return theme.glowShadow(resolveGlowColor(options.glow, options.variant, theme));
}

function shadowStyle(
  theme: Theme,
  options: ButtonStyleOptions,
  palette: VariantColors,
): ViewStyle | undefined {
  const sheen = sheenStyle(theme, options);
  const glow = glowStyle(theme, options, palette);

  return sheen && glow ? joinShadows(sheen, glow) : (sheen ?? glow);
}

function containerModifiers(
  theme: Theme,
  options: ButtonStyleOptions,
  palette: VariantColors,
): StyleProp<ViewStyle>[] {
  const modifiers: StyleProp<ViewStyle>[] = [shadowStyle(theme, options, palette)];

  if (palette.border) {
    modifiers.push({
      borderWidth: theme.components.button.outlineBorderWidth,
      borderColor: palette.border,
    });
  }

  if (options.hasCustomBackground) {
    modifiers.push(styles.clip);
  }

  if (options.disabled) {
    modifiers.push({ opacity: theme.opacity.disabled });
  }

  if (options.fullWidth) {
    modifiers.push(styles.fullWidth);
  }

  return modifiers;
}

export function buildButtonStyles(theme: Theme, options: ButtonStyleOptions): ButtonStyles {
  const palette = variantColors(options.variant, theme);

  return {
    container: [
      styles.base,
      sizedContainerStyle(theme, options, palette),
      ...containerModifiers(theme, options, palette),
      options.style,
    ],
    label: [labelTypography(options.size, theme), { color: palette.label }, options.labelStyle],
    labelColor: palette.label,
  };
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  clip: {
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
});
