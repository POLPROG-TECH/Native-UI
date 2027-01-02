import { useCallback, useEffect } from 'react';
import {
  Easing,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { useTheme } from '../theme';
import type { Theme } from '../theme/types';
import { springOf, type MotionKind } from '../tokens/motion';

export type MotionCurve = keyof Theme['easing'];

export interface MoveOptions {
  /** How long the move seems to take. 0 jumps. */
  durationMs: number;
  /** Moves like a spring, with the bounce the theme has for this kind of move. */
  spring?: MotionKind;
  /** Without a spring the move follows this curve. @default 'out' */
  curve?: MotionCurve;
  /** The speed a finger gave to the element, in units of the value per second. */
  velocity?: number;
  /** @default 0 */
  delayMs?: number;
}

export type MoveTo = (target: number, options: MoveOptions) => number;

/**
 * Builds a move for a shared value, or a jump when the user asked for less motion.
 * The answer is a worklet, so a gesture can use it on the UI thread.
 */
export function useMoveTo(): MoveTo {
  const { easing, motion, reduceAnimations } = useTheme();

  return useCallback(
    (target, { durationMs, spring, curve = 'out', velocity = 0, delayMs = 0 }) => {
      'worklet';

      if (reduceAnimations || durationMs <= 0) {
        return target;
      }

      const [x1, y1, x2, y2] = easing[curve];
      const move = spring
        ? withSpring(target, { ...springOf(durationMs, motion.bounce[spring]), velocity })
        : withTiming(target, { duration: durationMs, easing: Easing.bezier(x1, y1, x2, y2) });

      return delayMs > 0 ? withDelay(delayMs, move) : move;
    },
    [easing, motion, reduceAnimations],
  );
}

export interface TransitionOptions extends Omit<MoveOptions, 'velocity'> {
  /** Where the value starts on mount, unless it jumps. Without it the first render stands still. */
  from?: number;
  /** Stands for "not measured yet": the first real value is taken without a move. */
  unset?: number;
}

/**
 * A value that moves to `target`. A new target during the move bends it from
 * where it is now, so a quick second tap never makes an element jump. The enter
 * and exit animations of Reanimated would start again instead.
 */
export function useTransition(target: number, options: TransitionOptions): SharedValue<number> {
  const { durationMs, spring, curve, delayMs, from = target, unset } = options;
  const { reduceAnimations } = useTheme();
  const moveTo = useMoveTo();
  const jumps = reduceAnimations || durationMs <= 0;
  const value = useSharedValue(jumps ? target : from);

  useEffect(() => {
    value.set(
      value.get() === unset ? target : moveTo(target, { durationMs, spring, curve, delayMs }),
    );
  }, [value, target, durationMs, spring, curve, delayMs, unset, moveTo]);

  return value;
}
