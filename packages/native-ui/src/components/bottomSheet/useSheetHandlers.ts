import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import type { DragMove, DragPlan } from '../../gestures/types';
import { useDragStart, type DragStart } from '../../gestures/useDragStart';
import { useTheme } from '../../theme';
import type { BottomSheetTokens } from '../../tokens/components';
import { followSheetDrag, isPastDismissal, nearestSnap, shouldDismissSheet } from './sheetGesture';
import { SHEET_EVENT, type SheetMessage, type SheetTell } from './sheetMessages';
import type { SheetMoves, SheetPlace } from './useSheetMoves';

interface DragContext {
  place: SheetPlace;
  moves: SheetMoves;
  tokens: BottomSheetTokens;
  canDismiss: boolean;
  start: DragStart;
  /** Whether letting go now would close the sheet. */
  isPast: SharedValue<boolean>;
}

function createFollow({ place, moves, tokens, canDismiss, start, isPast }: DragContext) {
  const { offset } = place;
  const { rests } = moves;

  return ({ translationY }: DragMove, tell: SheetTell) => {
    'worklet';

    const goal = start.read() + translationY;
    const isPastNow = canDismiss && isPastDismissal(goal, rests(), tokens);

    offset.set(followSheetDrag(goal, { rests: rests(), canDismiss }, tokens.dragResistance));

    if (isPastNow !== isPast.get()) {
      isPast.set(isPastNow);
      tell({ event: SHEET_EVENT.threshold });
    }
  };
}

function createRelease({ moves, tokens, canDismiss, start }: DragContext) {
  const { rests, settle, leave, hold } = moves;

  return ({ translationY, velocityY: velocity }: DragMove, tell: SheetTell) => {
    'worklet';

    const release = { offset: start.read() + translationY, velocity, rests: rests(), canDismiss };

    hold(false);

    if (shouldDismissSheet(release, tokens)) {
      leave(velocity);
      tell({ event: SHEET_EVENT.dismissed });

      return;
    }

    const index = nearestSnap(release);

    settle(index, velocity);
    tell({ event: SHEET_EVENT.snapped, index });
  };
}

type SheetHandlers = Pick<DragPlan<SheetMessage>, 'onTouch' | 'onMove' | 'onRelease' | 'onCancel'>;

interface SheetRules {
  canDismiss: boolean;
  /** The snap point the sheet goes back to when the drag is taken away. */
  index: number;
}

/** The part of a drag that has to keep up with the finger. */
export function useSheetHandlers(
  place: SheetPlace,
  moves: SheetMoves,
  { canDismiss, index }: SheetRules,
): SheetHandlers {
  const tokens = useTheme().components.bottomSheet;
  const start = useDragStart(place.offset);
  const isPast = useSharedValue(false);
  const context: DragContext = { place, moves, tokens, canDismiss, start, isPast };
  const { settle, hold } = moves;

  return {
    onTouch: (tell) => {
      'worklet';

      start.forget();
      isPast.set(false);
      hold(true);
      tell({ event: SHEET_EVENT.held });
    },
    onMove: createFollow(context),
    onRelease: createRelease(context),
    onCancel: (tell) => {
      'worklet';

      hold(false);
      settle(index, 0);
      tell({ event: SHEET_EVENT.cancelled });
    },
  };
}
