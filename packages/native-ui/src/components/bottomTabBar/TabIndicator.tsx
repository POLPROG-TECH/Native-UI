import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';

interface TabIndicatorProps {
  readonly active: boolean;
  readonly testID?: string;
}

export function TabIndicator({ active, testID }: TabIndicatorProps) {
  const theme = useTheme();
  const tokens = theme.components.bottomTabBar;
  const progress = useTransition(active ? 1 : 0, {
    durationMs: tokens.indicatorDurationMs,
    spring: active ? MOTION_KIND.slide : undefined,
  });
  const fullWidth = tokens.indicatorWidth;
  const animatedStyle = useAnimatedStyle(
    () => ({
      width: fullWidth * progress.get(),
      opacity: Math.min(1, progress.get()),
    }),
    [fullWidth, progress],
  );
  const shapeStyle = {
    height: tokens.indicatorHeight,
    borderRadius: tokens.indicatorRadius,
    backgroundColor: tokens.indicatorColor ?? theme.colors.primaryLight,
  };

  return <Animated.View testID={testID} style={[styles.pill, shapeStyle, animatedStyle]} />;
}

const styles = StyleSheet.create({
  pill: {
    position: 'absolute',
  },
});
