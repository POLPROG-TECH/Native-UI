import { useCallback, useEffect } from 'react';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { DRAG_AXIS, type DragPlan } from '../../gestures/types';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { followSwipe, shouldDismissToast } from './toastSwipe';

/** The direction in which a toast leaves the screen. */
export const OUTWARD = { down: 1, up: -1 } as const;

export type Outward = (typeof OUTWARD)[keyof typeof OUTWARD];

export const TOAST_TOUCH = { held: 'held', released: 'released', dismissed: 'dismissed' } as const;

export type ToastTouch = (typeof TOAST_TOUCH)[keyof typeof TOAST_TOUCH];

export interface ToastDragInput {
  outward: Outward;
  canDismiss: boolean;
  onHold: (isHeld: boolean) => void;
  onTap: () => void;
  onDismiss: () => void;
}

export interface ToastDragResult {
  plan: DragPlan<ToastTouch>;
  /** Points the finger has moved the toast; negative is up. */
  dragOffset: SharedValue<number>;
}

type ToastMoves = ReturnType<typeof useToastMoves>;

function useToastMoves(outward: Outward, dragOffset: SharedValue<number>) {
  const { dismissDistance, enterDurationMs: durationMs } = useTheme().components.toast;
  const moveTo = useMoveTo();
  const settle = useCallback(
    (velocity: number) => {
      'worklet';

      dragOffset.set(moveTo(0, { durationMs, spring: MOTION_KIND.touch, velocity }));
    },
    [dragOffset, durationMs, moveTo],
  );

  /** Keeps going the way the finger threw it until React lets it leave. */
  const glide = (velocity: number) => {
    'worklet';

    const goal = dragOffset.get() + outward * dismissDistance;

    dragOffset.set(moveTo(goal, { durationMs, spring: MOTION_KIND.touch, velocity }));
  };

  return { settle, glide };
}

function useToastMessages({ onHold, onDismiss }: ToastDragInput) {
  return (touch: ToastTouch) => {
    onHold(touch === TOAST_TOUCH.held);

    if (touch === TOAST_TOUCH.dismissed) {
      onDismiss();
    }
  };
}

function useToastHandlers(
  { outward, canDismiss }: ToastDragInput,
  dragOffset: SharedValue<number>,
  { settle, glide }: ToastMoves,
): Pick<DragPlan<ToastTouch>, 'onTouch' | 'onMove' | 'onRelease'> {
  const tokens = useTheme().components.toast;
  const startedAt = useSharedValue(0);

  return {
    onTouch: (tell) => {
      'worklet';

      startedAt.set(Date.now());
      tell(TOAST_TOUCH.held);
    },
    onMove: ({ translationY }) => {
      'worklet';

      const distance = translationY * outward;

      dragOffset.set(outward * followSwipe(distance, canDismiss, tokens.dragResistance));
    },
    onRelease: ({ translationY, velocityY }, tell) => {
      'worklet';

      const elapsedMs = Date.now() - startedAt.get();
      const isThrown = canDismiss && shouldDismissToast(translationY * outward, elapsedMs, tokens);
      const finish = isThrown ? glide : settle;

      finish(velocityY);
      tell(isThrown ? TOAST_TOUCH.dismissed : TOAST_TOUCH.released);
    },
  };
}

export function useToastDrag(input: ToastDragInput, isLeaving: boolean): ToastDragResult {
  const dragOffset = useSharedValue(0);
  const moves = useToastMoves(input.outward, dragOffset);
  const { settle } = moves;
  const plan: DragPlan<ToastTouch> = {
    axis: DRAG_AXIS.vertical,
    claimsTouch: true,
    ...useToastHandlers(input, dragOffset, moves),
    onCancel: (tell) => {
      'worklet';

      settle(0);
      tell(TOAST_TOUCH.released);
    },
    onMessage: useToastMessages(input),
    onTap: input.onTap,
  };

  /* A toast shown again on its way out would otherwise stay where the finger left it. */
  useEffect(() => {
    if (!isLeaving) {
      settle(0);
    }
  }, [isLeaving, settle]);

  return { plan, dragOffset };
}
