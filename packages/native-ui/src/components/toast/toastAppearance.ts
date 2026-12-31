import type { ViewStyle } from 'react-native';
import { FadeInDown, FadeInUp, FadeOutDown, FadeOutUp } from 'react-native-reanimated';
import type { EdgeInsets } from 'react-native-safe-area-context';
import type { Theme } from '../../theme/types';
import type { ColorScheme } from '../../tokens/colors';
import { TOAST_APPEARANCE } from '../../tokens/components/overlays';
import { TOAST_POSITION, type ToastPosition, type ToastVariant } from './types';

const VARIANT_COLOR = {
  default: 'primary',
  success: 'success',
  warning: 'warning',
  error: 'error',
  info: 'info',
} as const satisfies Record<ToastVariant, keyof ColorScheme>;

export function resolveAccent(variant: ToastVariant, theme: Theme, override?: string): string {
  if (override) {
    return override;
  }

  return theme.colors[VARIANT_COLOR[variant]];
}

interface ToastPlacement {
  position: ToastPosition;
  insets: EdgeInsets;
  offset: number;
}

export function resolveEdgeStyle(theme: Theme, placement: ToastPlacement): ViewStyle {
  const { position, insets, offset } = placement;
  const { minEdgeInset } = theme.components.toast;

  if (position === TOAST_POSITION.top) {
    return { top: Math.max(insets.top, minEdgeInset) + offset };
  }

  return { bottom: Math.max(insets.bottom, minEdgeInset) + offset };
}

export function resolveToastMotion(position: ToastPosition, theme: Theme) {
  const tokens = theme.components.toast;
  const enterMs = theme.reduceAnimations ? 0 : tokens.enterDurationMs;
  const exitMs = theme.reduceAnimations ? 0 : tokens.exitDurationMs;

  if (position === TOAST_POSITION.top) {
    return { entering: FadeInUp.duration(enterMs), exiting: FadeOutUp.duration(exitMs) };
  }

  return { entering: FadeInDown.duration(enterMs), exiting: FadeOutDown.duration(exitMs) };
}

export function resolveToastColors(theme: Theme): { surface: string; text: string } {
  if (theme.components.toast.appearance === TOAST_APPEARANCE.inverse) {
    return { surface: theme.colors.inverseSurface, text: theme.colors.onInverseSurface };
  }

  return { surface: theme.colors.surfaceElevated, text: theme.colors.textPrimary };
}

export function buildToastSurfaceStyle(theme: Theme, accent: string): ViewStyle {
  const tokens = theme.components.toast;

  return {
    left: tokens.marginHorizontal,
    right: tokens.marginHorizontal,
    paddingHorizontal: tokens.paddingHorizontal,
    paddingVertical: tokens.paddingVertical,
    gap: tokens.gap,
    zIndex: tokens.zIndex,
    backgroundColor: resolveToastColors(theme).surface,
    borderRadius: tokens.radius,
    borderStartWidth: tokens.accentBorderWidth,
    borderStartColor: accent,
  };
}
