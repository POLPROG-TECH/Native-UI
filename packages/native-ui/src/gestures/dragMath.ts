import type { PanResponderGestureState } from 'react-native';
import { DRAG_AXIS, type DragAxis } from './types';

/** A finger never lies quite still. */
export const DRAG_SLOP = 6;

type Movement = Pick<PanResponderGestureState, 'dx' | 'dy'>;

export function isTap({ dx, dy }: Movement): boolean {
  return Math.max(Math.abs(dx), Math.abs(dy)) < DRAG_SLOP;
}

export function isDragAlong(axis: DragAxis, { dx, dy }: Movement, slop: number): boolean {
  const [along, across] = axis === DRAG_AXIS.horizontal ? [dx, dy] : [dy, dx];

  return Math.abs(along) >= Math.max(slop, Math.abs(across));
}

/** The element starts to move from where it is, not a few points further. */
export function withoutSlop(distance: number, slop: number): number {
  return Math.sign(distance) * Math.max(0, Math.abs(distance) - slop);
}

const MS_PER_SECOND = 1000;

/** `PanResponder` reports points per millisecond, a spring wants them per second. */
export function perSecond(velocity: number): number {
  return velocity * MS_PER_SECOND;
}
