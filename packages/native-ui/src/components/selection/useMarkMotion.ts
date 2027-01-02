import { useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { MOTION_KIND } from '../../tokens/motion';

export interface MarkMotionOptions {
  markDurationMs: number;
  /** Size the fill grows from. */
  markStartScale: number;
}

/** A choice taken back leaves faster than it came. */
const EXIT_SHARE = 0.6;
const MARK_DELAY_SHARE = 0.25;

/**
 * The fill of a checkbox or a radio pops open from its center, and what lies on
 * it follows a moment later.
 */
export function useMarkMotion(isChosen: boolean, options: MarkMotionOptions) {
  const { markDurationMs, markStartScale } = options;
  const fill = useTransition(
    isChosen ? 1 : 0,
    isChosen
      ? { durationMs: markDurationMs, spring: MOTION_KIND.pop }
      : { durationMs: markDurationMs * EXIT_SHARE },
  );
  const mark = useTransition(isChosen ? 1 : 0, {
    durationMs: isChosen ? markDurationMs : markDurationMs * EXIT_SHARE,
    spring: isChosen ? MOTION_KIND.pop : undefined,
    delayMs: isChosen ? markDurationMs * MARK_DELAY_SHARE : 0,
  });
  const fillStyle = useAnimatedStyle(
    () => ({
      opacity: Math.min(1, fill.get() * 2),
      transform: [{ scale: markStartScale + (1 - markStartScale) * fill.get() }],
    }),
    [fill, markStartScale],
  );

  return { fillStyle, mark };
}
