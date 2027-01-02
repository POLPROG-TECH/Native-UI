/** The resistance of an iOS scroll view past its end. */
const GIVE = 0.55;

/**
 * How far something follows a drag in a direction it cannot go: less and less,
 * and never past `limit`. Stopping dead would feel broken.
 */
export function rubberBand(distance: number, limit: number): number {
  'worklet';

  if (limit <= 0) {
    return 0;
  }

  const pull = Math.abs(distance);

  return Math.sign(distance) * limit * (1 - 1 / ((pull * GIVE) / limit + 1));
}
