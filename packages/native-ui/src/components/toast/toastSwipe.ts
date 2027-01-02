import type { ToastTokens } from '../../tokens/components';
import { rubberBand } from '../../utils/rubberBand';

export type SwipeTokens = Pick<
  ToastTokens,
  'dismissDistance' | 'dismissVelocity' | 'dragResistance'
>;

/** @param distance Towards the edge of the screen; negative away from it. */
export function followSwipe(distance: number, canDismiss: boolean, limit: number): number {
  'worklet';

  return canDismiss && distance > 0 ? distance : rubberBand(distance, limit);
}

/** A quick flick is enough, however short it is. */
export function shouldDismissToast(
  distance: number,
  elapsedMs: number,
  tokens: SwipeTokens,
): boolean {
  'worklet';

  if (distance <= 0) {
    return false;
  }

  return (
    distance >= tokens.dismissDistance ||
    distance / Math.max(elapsedMs, 1) >= tokens.dismissVelocity
  );
}
