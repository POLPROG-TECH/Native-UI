import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { DRAG_AXIS, type DragPlan } from '../../gestures/types';
import { useDragStart } from '../../gestures/useDragStart';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { rubberBand } from '../../utils/rubberBand';
import { nearestSlot } from './order';

/** A handle is for nothing but dragging, so it answers almost at once. */
const HANDLE_SLOP = 2;

export const CARRY_EVENT = { lifted: 'lifted', moved: 'moved', dropped: 'dropped' } as const;

export type CarryEvent = (typeof CARRY_EVENT)[keyof typeof CARRY_EVENT];

export interface CarryMessage {
  event: CarryEvent;
  /** The place the row would take now. */
  to: number;
}

export interface RowDragOptions {
  index: number;
  isEnabled: boolean;
  slots: ReadonlyArray<number>;
  onMessage: (message: CarryMessage) => void;
}

export interface CarriedRow {
  top: SharedValue<number>;
  lift: SharedValue<number>;
}

/** Between the first and the last place, and a little further with more and more resistance. */
function followRow(goal: number, last: number, resistance: number): number {
  'worklet';

  const inside = Math.min(Math.max(goal, 0), last);

  return inside + rubberBand(goal - inside, resistance);
}

function useCarryMoves({ top, lift }: CarriedRow, slots: ReadonlyArray<number>) {
  const { liftDurationMs, moveDurationMs } = useTheme().components.animatedList;
  const moveTo = useMoveTo();

  return {
    raise: () => {
      'worklet';

      lift.set(moveTo(1, { durationMs: liftDurationMs, spring: MOTION_KIND.touch }));
    },
    land: (slot: number, velocity: number) => {
      'worklet';

      const place = slots[slot] ?? top.get();

      lift.set(moveTo(0, { durationMs: moveDurationMs }));
      top.set(moveTo(place, { durationMs: moveDurationMs, spring: MOTION_KIND.slide, velocity }));
    },
  };
}

type CarryMoves = ReturnType<typeof useCarryMoves>;

type CarrySteps = Pick<DragPlan<CarryMessage>, 'onTouch' | 'onMove' | 'onRelease' | 'onCancel'>;

function useLifting({ top }: CarriedRow, { raise, land }: CarryMoves, index: number) {
  const start = useDragStart(top);
  const slot = useSharedValue(index);
  const steps: Omit<CarrySteps, 'onMove'> = {
    onTouch: (tell) => {
      'worklet';

      start.forget();
      slot.set(index);
      raise();
      tell({ event: CARRY_EVENT.lifted, to: index });
    },
    onRelease: ({ velocityY }, tell) => {
      'worklet';

      land(slot.get(), velocityY);
      tell({ event: CARRY_EVENT.dropped, to: slot.get() });
    },
    onCancel: (tell) => {
      'worklet';

      land(index, 0);
      tell({ event: CARRY_EVENT.dropped, to: index });
    },
  };

  return { start, slot, steps };
}

export function useRowDrag(row: CarriedRow, options: RowDragOptions): DragPlan<CarryMessage> {
  const { index, isEnabled, slots, onMessage } = options;
  const { dragResistance } = useTheme().components.animatedList;
  const { start, slot, steps } = useLifting(row, useCarryMoves(row, slots), index);
  const { top } = row;

  return {
    ...steps,
    axis: DRAG_AXIS.vertical,
    isEnabled,
    claimsTouch: true,
    slop: HANDLE_SLOP,
    onMove: ({ translationY }, tell) => {
      'worklet';

      const goal = start.read() + translationY;
      const next = nearestSlot(goal, slots);

      top.set(followRow(goal, slots[slots.length - 1] ?? 0, dragResistance));

      if (next !== slot.get()) {
        slot.set(next);
        tell({ event: CARRY_EVENT.moved, to: next });
      }
    },
    onMessage,
  };
}
