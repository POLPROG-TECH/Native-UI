import { useAnimatedStyle } from 'react-native-reanimated';
import { MOTION_KIND } from '../tokens/motion';
import { useTransition } from './useTransition';

/** Items further down come together, or a long list would keep the user waiting. */
const MAX_STAGGERED = 8;

export interface StaggeredArrivalOptions {
  /** Place in the queue, counted from 0. */
  order: number;
  /** How far below its place the item starts. */
  shift: number;
  staggerMs: number;
  durationMs: number;
  /** `false` holds the item back, for example until its surface has a place. @default true */
  isHere?: boolean;
}

/** The items of a list follow their surface one after another. */
export function useStaggeredArrival(options: StaggeredArrivalOptions) {
  const { order, shift, staggerMs, durationMs, isHere = true } = options;
  const progress = useTransition(isHere ? 1 : 0, {
    durationMs,
    spring: MOTION_KIND.surface,
    delayMs: Math.min(order, MAX_STAGGERED) * staggerMs,
    from: 0,
  });

  return useAnimatedStyle(
    () => ({
      opacity: Math.min(1, progress.get()),
      transform: [{ translateY: shift * (1 - progress.get()) }],
    }),
    [progress, shift],
  );
}
