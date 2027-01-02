import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { SystemIcon, type SystemIconName } from '../../primitives/SystemIcon';
import { DrawnCheck } from '../../primitives/systemIcon/DrawnCheck';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { withAlpha } from '../../tokens/colorUtils';
import { MOTION_KIND } from '../../tokens/motion';
import { TOAST_VARIANT, type ToastVariant } from './types';

const VARIANT_ICON: Record<ToastVariant, SystemIconName | null> = {
  default: null,
  success: 'check',
  warning: 'alert',
  error: 'close',
  info: 'info',
};

/** The check is drawn while the badge opens, not after it. */
const DRAW_DELAY_SHARE = 0.4;

export interface ToastIconProps {
  icon: IconSlot | undefined;
  variant: ToastVariant;
  loading: boolean;
  color: string;
}

function badgeStyle(theme: Theme, color: string): ViewStyle {
  const { iconSize, iconBadgeSize, iconBadgeOpacity } = theme.components.toast;
  const size = Math.max(iconSize, iconBadgeSize);

  return {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: iconBadgeSize > 0 ? withAlpha(color, iconBadgeOpacity) : undefined,
  };
}

function Popping({ style, children }: { style?: ViewStyle; children: ReactNode }) {
  const { duration } = useTheme();
  const progress = useTransition(1, {
    durationMs: duration.normal,
    spring: MOTION_KIND.pop,
    from: 0,
  });
  const popStyle = useAnimatedStyle(
    () => ({ opacity: Math.min(1, progress.get()), transform: [{ scale: progress.get() }] }),
    [progress],
  );

  return <Animated.View style={[styles.badge, style, popStyle]}>{children}</Animated.View>;
}

function SuccessCheck({ color }: { color: string }) {
  const { duration, components } = useTheme();
  const progress = useTransition(1, {
    durationMs: duration.normal,
    spring: MOTION_KIND.grow,
    delayMs: duration.normal * DRAW_DELAY_SHARE,
    from: 0,
  });

  return <DrawnCheck progress={progress} size={components.toast.iconSize} color={color} />;
}

function VariantGlyph({ variant, color }: Pick<ToastIconProps, 'variant' | 'color'>) {
  const { iconSize } = useTheme().components.toast;
  const name = VARIANT_ICON[variant];

  if (variant === TOAST_VARIANT.success) {
    return <SuccessCheck color={color} />;
  }

  return name && <SystemIcon name={name} color={color} size={iconSize} />;
}

export function ToastIcon({ icon, variant, loading, color }: ToastIconProps) {
  const theme = useTheme();

  if (loading) {
    return (
      <View style={[styles.badge, badgeStyle(theme, color)]}>
        <ActivityIndicator color={color} size="small" />
      </View>
    );
  }

  if (icon !== undefined) {
    const ownIcon = renderIconSlot(icon, { color, size: theme.components.toast.iconSize });

    return ownIcon == null ? null : <Popping key={variant}>{ownIcon}</Popping>;
  }

  return VARIANT_ICON[variant] === null ? null : (
    <Popping key={variant} style={badgeStyle(theme, color)}>
      <VariantGlyph variant={variant} color={color} />
    </Popping>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
