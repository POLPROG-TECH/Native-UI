import type { BottomSheetTokens } from '../../tokens/components';

type DismissThresholds = Pick<BottomSheetTokens, 'dismissDistance' | 'dismissVelocity'>;

export function shouldDismissSheet(
  dragDistance: number,
  releaseVelocity: number,
  thresholds: DismissThresholds,
): boolean {
  if (dragDistance <= 0) {
    return false;
  }

  return (
    dragDistance >= thresholds.dismissDistance || releaseVelocity >= thresholds.dismissVelocity
  );
}

export function clampSheetDrag(dragDistance: number): number {
  return Math.max(0, dragDistance);
}
