import { Pressable, StyleSheet, type ViewStyle } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { useTheme } from '../../theme';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';

export interface SheetBackdropProps {
  onDismiss?: () => void;
  accessibilityLabel: string;
  motionStyle: AnimatedStyle<ViewStyle>;
}

export function SheetBackdrop(props: SheetBackdropProps) {
  const { onDismiss, accessibilityLabel, motionStyle } = props;
  const theme = useTheme();
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.overlay }, motionStyle]}
    >
      <Pressable
        style={[StyleSheet.absoluteFill, focusRingStyle]}
        onPress={onDismiss}
        {...focusProps}
        {...(onDismiss
          ? { accessibilityRole: 'button' as const, accessibilityLabel }
          : hiddenFromAccessibility)}
      />
    </Animated.View>
  );
}
