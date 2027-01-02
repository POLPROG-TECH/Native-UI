import type { ViewStyle } from 'react-native';
import type { EdgeInsets } from 'react-native-safe-area-context';
import type { Theme } from '../../theme/types';
import type { ColorScheme } from '../../tokens/colors';
import { ensureReadable, mixHex, withAlpha } from '../../tokens/colorUtils';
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

interface StackEdge {
  position: ToastPosition;
  insets: EdgeInsets;
  offset: number;
}

export function resolveEdgeStyle(theme: Theme, edge: StackEdge): ViewStyle {
  const { position, insets, offset } = edge;
  const { minEdgeInset } = theme.components.toast;

  if (position === TOAST_POSITION.top) {
    return { top: Math.max(insets.top, minEdgeInset) + offset };
  }

  return { bottom: Math.max(insets.bottom, minEdgeInset) + offset };
}

export function resolveToastColors(theme: Theme): { surface: string; text: string } {
  if (theme.components.toast.appearance === TOAST_APPEARANCE.inverse) {
    return { surface: theme.colors.inverseSurface, text: theme.colors.onInverseSurface };
  }

  return { surface: theme.colors.surfaceElevated, text: theme.colors.textPrimary };
}

/** The accent as an icon on the toast and as the words of its action, which lie on a tint. */
export function resolveToastInks(theme: Theme, accent: string): { icon: string; action: string } {
  const { surface, text } = resolveToastColors(theme);
  const actionFill = mixHex(surface, text, theme.components.toast.actionFillOpacity);

  return {
    icon: ensureReadable(accent, [surface], theme.minTextContrast),
    action: ensureReadable(accent, [surface, actionFill], theme.minTextContrast),
  };
}

export function buildToastSurfaceStyle(theme: Theme, accent: string): ViewStyle {
  const tokens = theme.components.toast;
  const { surface, text } = resolveToastColors(theme);

  return {
    backgroundColor: surface,
    borderRadius: tokens.radius,
    borderWidth: tokens.edgeWidth,
    borderColor: withAlpha(text, tokens.edgeOpacity),
    borderStartWidth: tokens.accentBorderWidth,
    borderStartColor: accent,
  };
}

export function buildToastContentStyle(theme: Theme): ViewStyle {
  const tokens = theme.components.toast;

  return {
    paddingHorizontal: tokens.paddingHorizontal,
    paddingVertical: tokens.paddingVertical,
    gap: tokens.gap,
  };
}
