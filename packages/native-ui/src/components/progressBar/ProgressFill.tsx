import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';

const PERCENT = 100;

interface ProgressFillProps {
  fraction: number;
  color: string;
  height: number;
  testID?: string;
}

export function ProgressFill({ fraction, color, height, testID }: ProgressFillProps) {
  const { durationMs } = useTheme().components.progressBar;
  const filled = useTransition(fraction, { durationMs, spring: MOTION_KIND.grow });
  const widthStyle = useAnimatedStyle(
    () => ({ width: `${Math.max(0, filled.get()) * PERCENT}%` as const }),
    [filled],
  );

  return (
    <Animated.View
      testID={testID}
      style={[styles.fill, { backgroundColor: color, borderRadius: height / 2 }, widthStyle]}
    />
  );
}

const styles = StyleSheet.create({
  fill: {
    height: '100%',
  },
});
