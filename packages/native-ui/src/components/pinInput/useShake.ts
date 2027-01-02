import { useEffect, useRef } from 'react';
import { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTheme } from '../../theme';

const WAVES = 3;
const FULL_WAVE = 2 * Math.PI;

/**
 * Shakes the row when a code turns out to be wrong, not when it already was on
 * mount. One fading wave: separate moves would stop dead at the end of each swing.
 */
export function useShake(isWrong: boolean) {
  const { reduceAnimations, components } = useTheme();
  const { shakeDistance, shakeDurationMs } = components.pinInput;
  const progress = useSharedValue(1);
  const wasWrong = useRef(isWrong);

  useEffect(() => {
    const turnedWrong = isWrong && !wasWrong.current;

    wasWrong.current = isWrong;

    if (turnedWrong && !reduceAnimations) {
      progress.set(0);
      progress.set(withTiming(1, { duration: shakeDurationMs, easing: Easing.linear }));
    }
  }, [isWrong, reduceAnimations, shakeDurationMs, progress]);

  return useAnimatedStyle(() => {
    const swing = Math.sin(progress.get() * WAVES * FULL_WAVE);

    return { transform: [{ translateX: -shakeDistance * swing * (1 - progress.get()) }] };
  }, [progress, shakeDistance]);
}
