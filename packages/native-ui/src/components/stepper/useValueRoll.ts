import { useEffect, useRef } from 'react';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';

/** A larger number rolls in from below, a smaller one from above, like on a counter. */
export function useValueRoll(value: number) {
  const { valueShift, valueDurationMs } = useTheme().components.stepper;
  const moveTo = useMoveTo();
  const shown = useRef(value);
  const side = useSharedValue(0);
  const progress = useSharedValue(1);

  useEffect(() => {
    if (shown.current === value) {
      return;
    }

    side.set(value > shown.current ? 1 : -1);
    shown.current = value;
    progress.set(0);
    progress.set(moveTo(1, { durationMs: valueDurationMs, spring: MOTION_KIND.touch }));
  }, [value, side, progress, moveTo, valueDurationMs]);

  return useAnimatedStyle(
    () => ({
      opacity: Math.min(1, progress.get()),
      transform: [{ translateY: side.get() * valueShift * (1 - progress.get()) }],
    }),
    [progress, side, valueShift],
  );
}
