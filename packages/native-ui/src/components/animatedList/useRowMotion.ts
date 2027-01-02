import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useTimer } from '../../hooks/useTimer';
import { useMoveTo, useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';

/** Not -1, because a finger can carry a row above the list. */
export const UNPLACED = -Infinity;

/** Where the row is. A target of `null` leaves it to a finger, or where it was. */
export function useRowTop(target: number | null): SharedValue<number> {
  const { moveDurationMs: durationMs } = useTheme().components.animatedList;
  const moveTo = useMoveTo();
  const top = useSharedValue(UNPLACED);

  useEffect(() => {
    if (target === null) {
      return;
    }

    const isNew = top.get() === UNPLACED;

    top.set(isNew ? target : moveTo(target, { durationMs, spring: MOTION_KIND.slide }));
  }, [top, target, durationMs, moveTo]);

  return top;
}

export interface RowMotionOptions {
  top: SharedValue<number>;
  /** 1 while a finger carries the row. */
  lift: SharedValue<number>;
  isHere: boolean;
  /** `false` while the row lies in the normal flow. */
  isPlaced: boolean;
}

export function useRowStyle({ top, lift, isHere, isPlaced }: RowMotionOptions) {
  const { hiddenScale, liftedScale, enterDurationMs, exitDurationMs } =
    useTheme().components.animatedList;
  const presence = useTransition(isHere ? 1 : 0, {
    durationMs: isHere ? enterDurationMs : exitDurationMs,
  });

  return useAnimatedStyle(() => {
    const isOut = isPlaced && top.get() !== UNPLACED;
    const size = hiddenScale + (1 - hiddenScale) * presence.get();

    return {
      position: isOut ? 'absolute' : 'relative',
      opacity: presence.get(),
      zIndex: lift.get() > 0 ? 1 : 0,
      transform: [
        { translateY: isOut ? top.get() : 0 },
        { scale: size + (liftedScale - 1) * lift.get() },
      ],
    };
  }, [top, lift, presence, isPlaced, hiddenScale, liftedScale]);
}

export function useRowExit(isLeaving: boolean, onGone: () => void): void {
  const { exitDurationMs } = useTheme().components.animatedList;
  const { start, stop } = useTimer();
  const latest = useLatestRef(onGone);

  useEffect(() => {
    if (isLeaving) {
      start(() => latest.current(), exitDurationMs);
    }

    return stop;
  }, [isLeaving, exitDurationMs, latest, start, stop]);
}
