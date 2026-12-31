import type { AccessibilityValue } from 'react-native';
import { isWeb } from './platform';

/**
 * React Native Web translates `accessibilityValue` only since 0.22, so a
 * browser gets the `aria-value*` attributes directly.
 */
export function accessibilityValueProps(
  value: AccessibilityValue,
  webValue: AccessibilityValue = value,
) {
  if (!isWeb()) {
    return { accessibilityValue: value };
  }

  return {
    'aria-valuemin': webValue.min,
    'aria-valuemax': webValue.max,
    'aria-valuenow': webValue.now,
    'aria-valuetext': webValue.text,
  };
}
