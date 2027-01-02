import { useEffect } from 'react';
import { useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { useTheme } from '../theme';

/** A color that fades to the next one instead of switching. */
export function useColorTransition(color: string): SharedValue<string> {
  const { duration, reduceAnimations } = useTheme();
  const value = useSharedValue(color);

  useEffect(() => {
    value.set(reduceAnimations ? color : withTiming(color, { duration: duration.fast }));
  }, [value, color, duration.fast, reduceAnimations]);

  return value;
}
