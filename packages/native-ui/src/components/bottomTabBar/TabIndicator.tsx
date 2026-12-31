import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTheme } from '../../theme';

interface TabIndicatorProps {
  readonly active: boolean;
  readonly testID?: string;
}

function useIndicatorProgress(active: boolean) {
  const theme = useTheme();
  const durationMs = theme.components.bottomTabBar.indicatorDurationMs;
  const animated = !theme.reduceAnimations;
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    const target = active ? 1 : 0;
    progress.set(animated ? withTiming(target, { duration: durationMs }) : target);
  }, [active, animated, durationMs, progress]);

  return progress;
}

export function TabIndicator({ active, testID }: TabIndicatorProps) {
  const theme = useTheme();
  const tokens = theme.components.bottomTabBar;
  const progress = useIndicatorProgress(active);
  const fullWidth = tokens.indicatorWidth;
  const animatedStyle = useAnimatedStyle(() => ({
    width: fullWidth * progress.get(),
    opacity: progress.get(),
  }));
  const shapeStyle = {
    height: tokens.indicatorHeight,
    borderRadius: tokens.indicatorRadius,
    backgroundColor: tokens.indicatorColor ?? theme.colors.primaryLight,
  };

  return (
    <Animated.View
      testID={testID}
      pointerEvents="none"
      style={[styles.pill, shapeStyle, animatedStyle]}
    />
  );
}

const styles = StyleSheet.create({
  pill: {
    position: 'absolute',
  },
});
