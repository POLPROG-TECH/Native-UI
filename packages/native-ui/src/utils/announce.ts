import { AccessibilityInfo } from 'react-native';
import { isIOS } from './platform';

/**
 * Android and web announce through a live region, which iOS does not support.
 * Announcing there as well would read the message twice.
 */
export function announceOnIOS(message: string): void {
  if (!isIOS()) {
    return;
  }

  AccessibilityInfo.announceForAccessibility(message);
}
