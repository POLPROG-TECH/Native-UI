import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { DRAG_AXIS, type DragPlan } from '../../gestures/types';
import { useLatestRef } from '../../hooks/useLatestRef';
import { useTimer } from '../../hooks/useTimer';
import { isIOS } from '../../utils/platform';
import { SHEET_EVENT, type SheetMessage } from './sheetMessages';
import type { SheetDurations } from './sheetTokens';
import { restsOf } from './snapPoints';
import { useSheetHandlers } from './useSheetHandlers';
import { useSheetMoves, useSheetPlace, type SheetMoves, type SheetPlace } from './useSheetMoves';
import type { SnapState } from './useSnapState';

export interface SheetDragOptions extends SheetDurations {
  isEnabled: boolean;
  canDismiss: boolean;
  snap: SnapState;
  onDismiss: () => void;
  /** Tells the hand that letting go would close the sheet. */
  onFeedback: () => void;
}

export interface SheetDrag extends SheetPlace {
  plan: DragPlan<SheetMessage>;
  measure: (height: number) => void;
}

/** Whether a finger or the way out says where the sheet is, and not its snap point. */
type AwayRef = RefObject<boolean>;

/**
 * The sheet leaves by itself and asks the app to close it. It comes back when the
 * app ignores `onClose`.
 */
function useSheetDismissal({ settle }: SheetMoves, options: SheetDragOptions, awayRef: AwayRef) {
  const { exitMs, snap } = options;
  const latest = useLatestRef({ onDismiss: options.onDismiss, isOpen: snap.isOpen });
  const { start, stop } = useTimer();
  const dismiss = useCallback(() => {
    const bringBack = () => {
      if (latest.current.isOpen) {
        awayRef.current = false;
        settle(snap.index, 0);
      }
    };

    const close = () => {
      latest.current.onDismiss();
      start(bringBack, isIOS() ? 0 : exitMs);
    };

    /* A dialog closes at once on iOS, so the sheet has to be off the screen by then. */
    if (isIOS() && exitMs > 0) {
      start(close, exitMs);

      return;
    }

    close();
  }, [exitMs, awayRef, latest, settle, snap.index, start]);

  return { dismiss, stop };
}

/** The app may keep another snap point than the one the finger chose. */
function useSnapFollower({ settle }: SheetMoves, { heights, index, release }: SnapState) {
  const restingAt = useRef({ index, heights });

  useEffect(() => {
    if (release) {
      restingAt.current = { ...restingAt.current, index: release.index };
    }
  }, [release]);
  useEffect(() => {
    const { index: known, heights: knownHeights } = restingAt.current;

    restingAt.current = { index, heights };

    if (known !== index || knownHeights !== heights) {
      settle(index, 0);
    }
  }, [heights, index, release, settle]);
}

function useSheetMessages(moves: SheetMoves, options: SheetDragOptions, awayRef: AwayRef) {
  const { snap, onFeedback } = options;
  const { dismiss, stop } = useSheetDismissal(moves, options, awayRef);

  return (message: SheetMessage): void => {
    switch (message.event) {
      case SHEET_EVENT.held:
        awayRef.current = true;
        stop();
        break;
      case SHEET_EVENT.cancelled:
        awayRef.current = false;
        break;
      case SHEET_EVENT.threshold:
        onFeedback();
        break;
      case SHEET_EVENT.dismissed:
        dismiss();
        break;
      case SHEET_EVENT.snapped:
        awayRef.current = false;
        snap.choose(message.index);
        break;
    }
  };
}

export function useSheetDrag(options: SheetDragOptions): SheetDrag {
  const { isEnabled, canDismiss, snap } = options;
  const { heights, index } = snap;
  const awayRef = useRef(false);
  const place = useSheetPlace(snap);
  const moves = useSheetMoves(place, options, snap);
  const handlers = useSheetHandlers(place, moves, { canDismiss, index });
  const onMessage = useSheetMessages(moves, options, awayRef);

  useSnapFollower(moves, snap);

  return {
    ...place,
    plan: { axis: DRAG_AXIS.vertical, claimsTouch: true, isEnabled, ...handlers, onMessage },
    measure: (height) => {
      place.sheetHeight.set(height);

      /* The shared value would still answer with the old height here. */
      if (heights && !awayRef.current) {
        place.offset.set(restsOf(heights, height)[index] ?? 0);
      }
    },
  };
}
