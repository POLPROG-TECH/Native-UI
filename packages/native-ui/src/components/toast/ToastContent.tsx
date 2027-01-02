import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { PressableScale } from '../../primitives/PressableScale';
import { useTheme } from '../../theme';
import { withAlpha } from '../../tokens/colorUtils';
import { FONT_WEIGHT } from '../../tokens/fonts';
import { resolveAccent, resolveToastColors, resolveToastInks } from './toastAppearance';
import { ToastIcon } from './ToastIcon';
import { toastStore } from './toastStore';
import { TOAST_VARIANT, type ActiveToast } from './types';

type ToastWords = Pick<ActiveToast, 'message' | 'description'>;

interface ToastTextProps extends ToastWords {
  /** The words of a toast that changes fade in; the ones it came with are just there. */
  isReplaced: boolean;
}

function ToastText({ message, description, isReplaced }: ToastTextProps) {
  const theme = useTheme();
  const { messageMaxLines, descriptionMaxLines, descriptionOpacity } = theme.components.toast;
  const { text } = resolveToastColors(theme);
  const opacity = useTransition(1, {
    durationMs: theme.duration.normal,
    from: isReplaced ? 0 : 1,
  });
  const fadeStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }), [opacity]);

  return (
    <Animated.View style={[styles.text, fadeStyle]}>
      <Text
        style={[theme.typography.labelSmall, { color: text }]}
        numberOfLines={messageMaxLines}
        accessibilityRole="alert"
      >
        {message}
      </Text>
      {description ? (
        <Text
          style={[theme.typography.caption, { color: withAlpha(text, descriptionOpacity) }]}
          numberOfLines={descriptionMaxLines}
        >
          {description}
        </Text>
      ) : null}
    </Animated.View>
  );
}

interface ToastActionProps {
  toast: ActiveToast;
  color: string;
  isEnabled: boolean;
}

/**
 * Dismissed before its action runs: otherwise a toast shown by the action would
 * already stand in front of it.
 */
function ToastAction({ toast, color, isEnabled }: ToastActionProps) {
  const theme = useTheme();
  const tokens = theme.components.toast;
  const handlePress = () => {
    toastStore.dismiss(toast.id);
    toast.onAction?.();
  };

  return (
    <PressableScale
      onPress={handlePress}
      disabled={!isEnabled}
      hitSlop={tokens.actionHitSlop}
      style={{
        paddingHorizontal: tokens.actionPaddingHorizontal,
        paddingVertical: tokens.actionPaddingVertical,
        borderRadius: theme.borderRadius.full,
        backgroundColor: withAlpha(resolveToastColors(theme).text, tokens.actionFillOpacity),
      }}
      accessibilityRole="button"
      accessibilityLabel={toast.actionLabel}
    >
      <Text style={[theme.typography.labelSmall, { color, fontWeight: FONT_WEIGHT.bold }]}>
        {toast.actionLabel}
      </Text>
    </PressableScale>
  );
}

export interface ToastContentProps {
  toast: ActiveToast;
  /** Off for a toast the user cannot see, whose action must not take the focus either. */
  isInteractive: boolean;
}

export function ToastContent({ toast, isInteractive }: ToastContentProps) {
  const theme = useTheme();
  const [firstMessage] = useState(toast.message);
  const variant = toast.variant ?? TOAST_VARIANT.default;
  const accent = resolveAccent(variant, theme, toast.accent);
  const inks = resolveToastInks(theme, accent);

  return (
    <>
      <ToastIcon
        icon={toast.icon}
        variant={variant}
        loading={toast.loading ?? false}
        color={inks.icon}
      />
      <ToastText
        key={toast.message}
        message={toast.message}
        description={toast.description}
        isReplaced={toast.message !== firstMessage}
      />
      {toast.actionLabel ? (
        <ToastAction toast={toast} color={inks.action} isEnabled={isInteractive} />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  text: {
    flex: 1,
  },
});
