import type { PanGestureActiveEvent } from 'react-native-gesture-handler';
import { DRAG_SLOP } from '../../gestures/dragMath';
import { DRAG_AXIS, type DragAxis, type DragMove } from '../../gestures/types';

type Range = [number, number];

interface PanOffsets {
  activeOffsetX?: Range;
  activeOffsetY?: Range;
  failOffsetX?: Range;
  failOffsetY?: Range;
}

/** The drag begins along its axis and is given up when the finger goes across it first. */
export function offsetsOf(axis: DragAxis, slop: number = DRAG_SLOP): PanOffsets {
  const along = Math.max(slop, DRAG_SLOP);
  const begins: Range = [-along, along];
  const fails: Range = [-DRAG_SLOP, DRAG_SLOP];

  return axis === DRAG_AXIS.horizontal
    ? { activeOffsetX: begins, failOffsetY: fails }
    : { activeOffsetY: begins, failOffsetX: fails };
}

export type PanEvent = Pick<
  PanGestureActiveEvent,
  'x' | 'translationX' | 'translationY' | 'velocityX' | 'velocityY'
>;

export interface PanEnd extends PanEvent {
  canceled: boolean;
}

export interface PanOrigin {
  x: number;
  y: number;
}

export function moveOf(event: PanEvent, origin: PanOrigin): DragMove {
  'worklet';

  return {
    x: event.x,
    translationX: event.translationX - origin.x,
    translationY: event.translationY - origin.y,
    velocityX: event.velocityX,
    velocityY: event.velocityY,
  };
}
