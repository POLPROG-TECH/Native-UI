import { useCallback } from 'react';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { DRAG_AXIS, type DragMove, type DragPlan, type Tell } from '../../gestures/types';
import { useDragStart, type DragStart } from '../../gestures/useDragStart';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import {
  followRowSwipe,
  isFullSwipe,
  restOfRow,
  ROW_SIDE,
  type RowLimits,
  type RowSide,
} from './swipeMath';

export const ROW_EVENT = {
  /** Letting go would run the outermost action now, or no longer. */
  threshold: 'threshold',
  rested: 'rested',
  ran: 'ran',
} as const;

export type RowMessage =
  | { event: typeof ROW_EVENT.threshold }
  /** `null` is a closed row. */
  | { event: typeof ROW_EVENT.rested; side: RowSide | null }
  | { event: typeof ROW_EVENT.ran; side: RowSide };

export interface RowPlace {
  /** Points the row is moved, positive to the right. */
  offset: SharedValue<number>;
  /** 1 while letting go would run the outermost action. */
  full: SharedValue<number>;
  width: SharedValue<number>;
}

export function useRowPlace(): RowPlace {
  return { offset: useSharedValue(0), full: useSharedValue(0), width: useSharedValue(0) };
}

export interface RowSwipeOptions {
  isEnabled: boolean;
  limits: Omit<RowLimits, 'width'>;
  onMessage: (message: RowMessage) => void;
}

export function useRowMoves({ offset, full }: RowPlace) {
  const { settleDurationMs: durationMs } = useTheme().components.swipeableRow;
  const moveTo = useMoveTo();
  const settle = useCallback(
    (rest: number, velocity: number) => {
      'worklet';

      offset.set(moveTo(rest, { durationMs, spring: MOTION_KIND.slide, velocity }));
    },
    [durationMs, moveTo, offset],
  );
  const fill = useCallback(
    (isFull: boolean) => {
      'worklet';

      full.set(moveTo(isFull ? 1 : 0, { durationMs, spring: MOTION_KIND.touch }));
    },
    [durationMs, full, moveTo],
  );

  return { settle, fill };
}

function sideOf(offset: number): RowSide {
  'worklet';

  return offset > 0 ? ROW_SIDE.left : ROW_SIDE.right;
}

type RowMoves = ReturnType<typeof useRowMoves>;

interface Grip {
  start: DragStart;
  isPast: SharedValue<boolean>;
  limitsNow: () => RowLimits;
}

function useRowGrip({ offset, width }: RowPlace, limits: RowSwipeOptions['limits']): Grip {
  return {
    start: useDragStart(offset),
    isPast: useSharedValue(false),
    limitsNow: () => {
      'worklet';

      return { ...limits, width: width.get() };
    },
  };
}

function restingOf({ limitsNow }: Grip, { settle, fill }: RowMoves) {
  return (from: number, velocity: number, tell: Tell<RowMessage>) => {
    'worklet';

    const rest = restOfRow(from, velocity, limitsNow());

    fill(false);
    settle(rest, velocity);
    tell({ event: ROW_EVENT.rested, side: rest === 0 ? null : sideOf(rest) });
  };
}

function releaseOf(grip: Grip, moves: RowMoves) {
  const { start, limitsNow } = grip;
  const { settle } = moves;
  const comeToRest = restingOf(grip, moves);

  return ({ translationX, velocityX }: DragMove, tell: Tell<RowMessage>) => {
    'worklet';

    const goal = start.read() + translationX;
    const limits = limitsNow();

    if (isFullSwipe(goal, limits)) {
      settle(Math.sign(goal) * limits.width, velocityX);
      tell({ event: ROW_EVENT.ran, side: sideOf(goal) });

      return;
    }

    comeToRest(goal, velocityX, tell);
  };
}

function followOf({ start, isPast, limitsNow }: Grip, { offset }: RowPlace, { fill }: RowMoves) {
  return ({ translationX }: DragMove, tell: Tell<RowMessage>) => {
    'worklet';

    const goal = start.read() + translationX;
    const limits = limitsNow();
    const isPastNow = isFullSwipe(goal, limits);

    offset.set(followRowSwipe(goal, limits));

    if (isPastNow !== isPast.get()) {
      isPast.set(isPastNow);
      fill(isPastNow);
      tell({ event: ROW_EVENT.threshold });
    }
  };
}

export function useRowSwipe(
  place: RowPlace,
  moves: RowMoves,
  { isEnabled, limits, onMessage }: RowSwipeOptions,
): DragPlan<RowMessage> {
  const grip = useRowGrip(place, limits);
  const { start, isPast } = grip;
  const comeToRest = restingOf(grip, moves);

  return {
    axis: DRAG_AXIS.horizontal,
    isEnabled,
    onTouch: () => {
      'worklet';

      start.forget();
      isPast.set(false);
    },
    onMove: followOf(grip, place, moves),
    onRelease: releaseOf(grip, moves),
    onCancel: (tell) => {
      'worklet';

      if (start.isKnown()) {
        comeToRest(start.read(), 0, tell);
      }
    },
    onMessage,
  };
}
