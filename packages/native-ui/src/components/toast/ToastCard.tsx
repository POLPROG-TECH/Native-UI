import { useCallback } from 'react';
import { useFocusRing } from '../../hooks/useFocusRing';
import { ensureReadable } from '../../tokens/colorUtils';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { renderIconSlot, type IconSlot } from '../../primitives/iconSlot';
import { SystemIcon, type SystemIconName } from '../../primitives/SystemIcon';
import { useTheme } from '../../theme';
import { FONT_WEIGHT } from '../../tokens/fonts';
import { toastStore } from './toastStore';
import { TOAST_VARIANT, type ActiveToast, type ToastPosition, type ToastVariant } from './types';
import {
  buildToastSurfaceStyle,
  resolveToastColors,
  resolveAccent,
  resolveEdgeStyle,
  resolveToastMotion,
} from './toastAppearance';

const VARIANT_ICON: Record<ToastVariant, SystemIconName | null> = {
  default: null,
  success: 'check',
  warning: 'alert',
  error: 'close',
  info: 'info',
};

interface ToastIconProps {
  icon: IconSlot | undefined;
  variant: ToastVariant;
  color: string;
}

function ToastIcon({ icon, variant, color }: ToastIconProps) {
  const { iconSize } = useTheme().components.toast;
  const glyphName = VARIANT_ICON[variant];
  const glyph = glyphName && <SystemIcon name={glyphName} color={color} size={iconSize} />;
  const iconNode = icon === undefined ? glyph : renderIconSlot(icon, { color, size: iconSize });

  if (iconNode == null) {
    return null;
  }

  return <View style={styles.iconContainer}>{iconNode}</View>;
}

function ToastMessage({ message }: { message: string }) {
  const theme = useTheme();

  return (
    <View style={styles.textContainer}>
      <Text
        style={[theme.typography.labelSmall, { color: resolveToastColors(theme).text }]}
        numberOfLines={theme.components.toast.messageMaxLines}
        accessibilityRole="alert"
      >
        {message}
      </Text>
    </View>
  );
}

/**
 * Dismissed before its action runs: otherwise a toast shown by the action would
 * be dismissed at once.
 */
function ToastAction({ toast, color }: { toast: ActiveToast; color: string }) {
  const theme = useTheme();
  const { focusProps, focusRingStyle } = useFocusRing();
  const handlePress = useCallback(() => {
    toastStore.hide();
    toast.onAction?.();
  }, [toast]);

  return (
    <Pressable
      {...focusProps}
      onPress={handlePress}
      hitSlop={theme.components.toast.actionHitSlop}
      style={focusRingStyle}
      accessibilityRole="button"
      accessibilityLabel={toast.actionLabel}
    >
      <Text style={[theme.typography.labelSmall, { color, fontWeight: FONT_WEIGHT.bold }]}>
        {toast.actionLabel}
      </Text>
    </Pressable>
  );
}

export interface ToastCardProps {
  toast: ActiveToast;
  position: ToastPosition;
  offset: number;
}

export function ToastCard({ toast, position, offset }: ToastCardProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const variant = toast.variant ?? TOAST_VARIANT.default;
  const accent = resolveAccent(variant, theme, toast.accent);
  const { entering, exiting } = resolveToastMotion(position, theme);
  const edgeStyle = resolveEdgeStyle(theme, { position, insets, offset });

  return (
    <Animated.View
      entering={entering}
      exiting={exiting}
      style={[
        styles.container,
        edgeStyle,
        theme.elevation.lg,
        buildToastSurfaceStyle(theme, accent),
      ]}
      /* Not `accessible`: that would hide the action button from VoiceOver and TalkBack. */
      accessibilityLiveRegion="polite"
    >
      <ToastIcon icon={toast.icon} variant={variant} color={accent} />
      <ToastMessage message={toast.message} />
      {toast.actionLabel ? (
        <ToastAction
          toast={toast}
          color={ensureReadable(accent, [resolveToastColors(theme).surface])}
        />
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
});
