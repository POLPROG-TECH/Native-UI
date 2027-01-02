import { rubberBand } from '../../utils/rubberBand';

/** How far ahead the speed of the finger points when the row chooses where to stop. */
const LOOK_AHEAD_S = 0.15;

/** A row this close to its actions does not run one by accident. */
const LEAST_FULL_SWIPE = 48;

/** Where the actions are on the screen, whatever the reading direction. */
export const ROW_SIDE = { left: 'left', right: 'right' } as const;

export type RowSide = (typeof ROW_SIDE)[keyof typeof ROW_SIDE];

export interface RowLimits {
  /** Width of all actions on this side, 0 without any. */
  left: number;
  right: number;
  /** Of the row, 0 until it is measured. */
  width: number;
  canSwipeFully: boolean;
  fullSwipeRatio: number;
  resistance: number;
}

/** @param offset Points the row is moved, positive to the right, where it uncovers the left side. */
export function actionsWidthAt(offset: number, { left, right }: RowLimits): number {
  'worklet';

  return offset > 0 ? left : right;
}

export function isFullSwipe(offset: number, limits: RowLimits): boolean {
  'worklet';

  const { width, canSwipeFully, fullSwipeRatio } = limits;
  const actions = actionsWidthAt(offset, limits);
  const needed = Math.max(width * fullSwipeRatio, actions + LEAST_FULL_SWIPE);

  return canSwipeFully && width > 0 && actions > 0 && Math.abs(offset) >= needed;
}

export function followRowSwipe(goal: number, limits: RowLimits): number {
  'worklet';

  const actions = actionsWidthAt(goal, limits);
  const distance = Math.abs(goal);

  if (distance <= actions) {
    return goal;
  }

  if (limits.canSwipeFully && actions > 0) {
    return Math.sign(goal) * Math.min(distance, limits.width);
  }

  return Math.sign(goal) * (actions + rubberBand(distance - actions, limits.resistance));
}

/** @returns Where a row that was let go comes to rest: closed, or open at one side. */
export function restOfRow(offset: number, velocity: number, limits: RowLimits): number {
  'worklet';

  const goal = offset + velocity * LOOK_AHEAD_S;
  const actions = actionsWidthAt(offset, limits);
  const isSameSide = goal * offset > 0;
  const staysOpen = isSameSide && Math.abs(goal) > actions / 2;

  return staysOpen ? Math.sign(offset) * actions : 0;
}
