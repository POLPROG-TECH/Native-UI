import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { useTheme } from '../../theme';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import type { Theme } from '../../theme/types';
import { HEADING_LEVEL, headingProps } from '../../utils/headingProps';

export interface ModalBackdropProps {
  onDismiss?: () => void;
  accessibilityLabel: string;
}

export function ModalBackdrop({ onDismiss, accessibilityLabel }: ModalBackdropProps) {
  const theme = useTheme();
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);
  const dismissable = onDismiss !== undefined;

  return (
    <Pressable
      style={[styles.overlay, { backgroundColor: theme.colors.overlay }, focusRingStyle]}
      onPress={onDismiss}
      {...focusProps}
      {...(dismissable
        ? { accessibilityRole: 'button' as const, accessibilityLabel }
        : hiddenFromAccessibility)}
    />
  );
}

export function ModalTitle({ title }: { title: string }) {
  const theme = useTheme();

  return (
    <Text
      style={[
        theme.typography.h2,
        {
          color: theme.colors.textPrimary,
          marginBottom: theme.components.modal.titleMarginBottom,
        },
      ]}
      {...headingProps(HEADING_LEVEL.section)}
    >
      {title}
    </Text>
  );
}

export function buildDialogStyle(theme: Theme, backgroundColor?: string): ViewStyle {
  const tokens = theme.components.modal;

  return {
    width: tokens.width,
    maxWidth: tokens.maxWidth,
    padding: tokens.padding,
    backgroundColor: backgroundColor ?? tokens.backgroundColor ?? theme.colors.surface,
    borderRadius: tokens.radius,
  };
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
