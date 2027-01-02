import { useEffect, useRef } from 'react';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useTheme } from '../theme';
import { MOTION_KIND } from '../tokens/motion';
import { useMoveTo } from './useTransition';

const START_SCALE = 0.7;

/** Draws the eye to something small whose content has just changed. */
export function usePopOnChange(content: string) {
  const { duration } = useTheme();
  const moveTo = useMoveTo();
  const scale = useSharedValue(1);
  const shown = useRef(content);

  useEffect(() => {
    if (shown.current === content) {
      return;
    }

    shown.current = content;
    scale.set(START_SCALE);
    scale.set(moveTo(1, { durationMs: duration.normal, spring: MOTION_KIND.pop }));
  }, [content, scale, moveTo, duration.normal]);

  return useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }), [scale]);
}
