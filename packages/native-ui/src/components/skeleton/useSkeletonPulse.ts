import { useEffect } from 'react';
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../theme';

export function useSkeletonPulse() {
  const theme = useTheme();
  const { opacityFrom, opacityTo, reducedOpacity, pulseDurationMs } = theme.components.skeleton;
  const shimmerOpacity = useSharedValue(opacityFrom);

  useEffect(() => {
    if (theme.reduceAnimations) {
      shimmerOpacity.set(reducedOpacity);

      return;
    }

    /* The reverse leg returns to the value the animation started from. */
    shimmerOpacity.set(opacityFrom);
    shimmerOpacity.set(
      withRepeat(
        withTiming(opacityTo, { duration: pulseDurationMs, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      ),
    );
  }, [
    shimmerOpacity,
    theme.reduceAnimations,
    opacityFrom,
    opacityTo,
    reducedOpacity,
    pulseDurationMs,
  ]);

  return useAnimatedStyle(() => ({
    opacity: shimmerOpacity.get(),
  }));
}
