import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { resolveSheetDurations } from './sheetTokens';

export interface SheetBackdropProps {
  onDismiss?: () => void;
  accessibilityLabel: string;
}

export function SheetBackdrop({ onDismiss, accessibilityLabel }: SheetBackdropProps) {
  const theme = useTheme();
  const { enterMs } = resolveSheetDurations(theme);

  return (
    <Animated.View
      entering={FadeIn.duration(enterMs)}
      style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.overlay }]}
    >
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onDismiss}
        {...(onDismiss
          ? { accessibilityRole: 'button' as const, accessibilityLabel }
          : hiddenFromAccessibility)}
      />
    </Animated.View>
  );
}
