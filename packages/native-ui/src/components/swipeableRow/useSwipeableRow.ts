import { useCallback, useEffect, useState } from 'react';
import { lastInputWasKeyboard } from '../../hooks/inputModality';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useTimer } from '../../hooks/useTimer';
import { useTheme } from '../../theme';
import { getHaptics } from '../../utils/haptics';
import { isRightToLeft } from '../../utils/rightToLeft';
import { openRow } from './openRow';
import { ROW_SIDE, type RowSide } from './swipeMath';
import type { SwipeableRowProps, SwipeAction } from './types';
import { ROW_EVENT, useRowMoves, useRowPlace, useRowSwipe, type RowMessage } from './useRowSwipe';

type SideActions = Record<RowSide, ReadonlyArray<SwipeAction>>;

/** From the row outwards, so the last one of a side is the outermost. */
function actionsBySide({
  leadingActions = [],
  trailingActions = [],
}: SwipeableRowProps): SideActions {
  const leading = [...leadingActions].reverse();

  return isRightToLeft()
    ? { left: [...trailingActions], right: leading }
    : { left: leading, right: [...trailingActions] };
}

function useOpenSide(settle: (rest: number, velocity: number) => void) {
  const [side, setSide] = useState<RowSide | null>(null);
  const close = useCallback(() => {
    setSide(null);
    settle(0, 0);
  }, [settle]);

  const rest = (next: RowSide | null) => {
    setSide(next);

    if (next) {
      openRow.take(close);
    } else {
      openRow.release(close);
    }
  };

  useEffect(() => () => openRow.release(close), [close]);

  return { side, rest, close };
}

type RowControls = ReturnType<typeof useRowMoves> & ReturnType<typeof useOpenSide>;

function useRowMessages(props: SwipeableRowProps, actions: SideActions, row: RowControls) {
  const { haptic = 'selection' } = props;
  const { settleDurationMs } = useTheme().components.swipeableRow;
  const { start: later } = useTimer();
  const latestActions = useLatestRef(actions);

  /** The app may keep the row, for example when it asks first. Then it comes back. */
  const runOutermost = (from: RowSide) => {
    const outermost = latestActions.current[from].slice(-1);

    outermost.forEach(({ onPress }) => onPress());
    later(() => {
      row.fill(false);
      row.close();
    }, settleDurationMs);
  };

  return (message: RowMessage) => {
    switch (message.event) {
      case ROW_EVENT.threshold:
        if (haptic) {
          getHaptics()[haptic]();
        }

        break;
      case ROW_EVENT.rested:
        row.rest(message.side);
        break;
      case ROW_EVENT.ran:
        runOutermost(message.side);
        break;
    }
  };
}

/** Shows the action a keyboard has reached, which is hidden under the row. */
function useKeyboardReveal(widths: Record<RowSide, number>, { settle, rest, close }: RowControls) {
  const { start: later, stop } = useTimer();

  return (side: RowSide, isFocused: boolean) => {
    stop();

    if (!isFocused) {
      later(close, 0);
    } else if (lastInputWasKeyboard()) {
      settle(side === ROW_SIDE.left ? widths.left : -widths.right, 0);
      rest(side);
    }
  };
}

function useRowPlan(props: SwipeableRowProps, actions: SideActions) {
  const { fullSwipe = true, disabled = false } = props;
  const { actionWidth, fullSwipeRatio, dragResistance } = useTheme().components.swipeableRow;
  const place = useRowPlace();
  const moves = useRowMoves(place);
  const row = { ...moves, ...useOpenSide(moves.settle) };
  const widths = {
    left: actions.left.length * actionWidth,
    right: actions.right.length * actionWidth,
  };
  const plan = useRowSwipe(place, moves, {
    isEnabled: !disabled && widths.left + widths.right > 0,
    limits: { ...widths, canSwipeFully: fullSwipe, fullSwipeRatio, resistance: dragResistance },
    onMessage: useRowMessages(props, actions, row),
  });

  return { place, plan, row, follow: useKeyboardReveal(widths, row) };
}

export function useSwipeableRow(props: SwipeableRowProps) {
  const actions = actionsBySide(props);
  const { place, plan, row, follow } = useRowPlan(props, actions);

  return {
    actions,
    place,
    plan,
    follow,
    isOpen: row.side !== null,
    close: row.close,
    run: (action: SwipeAction) => {
      row.close();
      action.onPress();
    },
  };
}
