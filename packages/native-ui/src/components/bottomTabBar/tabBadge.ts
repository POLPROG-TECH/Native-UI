import type { BottomTabBarItem } from './types';

export function shouldRenderBadge(badge: BottomTabBarItem['badge']): badge is number | string {
  if (badge == null) {
    return false;
  }

  if (typeof badge === 'number') {
    return badge > 0;
  }

  return badge.length > 0;
}

export function formatBadge(
  badge: number | string,
  maxNumericBadge: number,
  countOverflow: (max: number) => string,
): string {
  if (typeof badge === 'number' && badge > maxNumericBadge) {
    return countOverflow(maxNumericBadge);
  }

  return String(badge);
}
