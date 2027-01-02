import type { BottomSheetTokens } from '../../tokens/components';
import { rubberBand } from '../../utils/rubberBand';

const MS_PER_SECOND = 1000;

/** How far ahead the speed of the finger points when the sheet chooses where to stop. */
const LOOK_AHEAD_S = 0.12;

type ReleaseTokens = Pick<BottomSheetTokens, 'dismissDistance' | 'dismissVelocity'>;

/**
 * Where a sheet can rest, as points below its highest place. The first one belongs
 * to the first snap point, which is the lowest.
 */
export type SheetRests = ReadonlyArray<number>;

/** The highest place of a sheet without snap points. */
export const SINGLE_REST: SheetRests = [0];

export interface SheetRelease {
  /** Points below the highest place. */
  offset: number;
  /** Points per second; positive is down. */
  velocity: number;
  rests: SheetRests;
  canDismiss: boolean;
}

export function lowestRest(rests: SheetRests): number {
  'worklet';

  return rests[0] ?? 0;
}

/** Between its resting places the sheet follows the finger, past them it resists. */
export function followSheetDrag(
  offset: number,
  { rests, canDismiss }: Pick<SheetRelease, 'rests' | 'canDismiss'>,
  resistance: number,
): number {
  'worklet';

  if (offset < 0) {
    return rubberBand(offset, resistance);
  }

  const lowest = lowestRest(rests);

  return canDismiss || offset <= lowest ? offset : lowest + rubberBand(offset - lowest, resistance);
}

export function isPastDismissal(offset: number, rests: SheetRests, tokens: ReleaseTokens): boolean {
  'worklet';

  return offset - lowestRest(rests) >= tokens.dismissDistance;
}

export function shouldDismissSheet(release: SheetRelease, tokens: ReleaseTokens): boolean {
  'worklet';

  const { offset, velocity, rests, canDismiss } = release;

  if (!canDismiss || offset <= lowestRest(rests)) {
    return false;
  }

  return (
    isPastDismissal(offset, rests, tokens) || velocity >= tokens.dismissVelocity * MS_PER_SECOND
  );
}

/** The snap point the finger was heading for. */
export function nearestSnap({ offset, velocity, rests }: SheetRelease): number {
  'worklet';

  const goal = offset + velocity * LOOK_AHEAD_S;
  const distances = rests.map((rest) => Math.abs(rest - goal));

  return Math.max(0, distances.indexOf(Math.min(...distances)));
}
