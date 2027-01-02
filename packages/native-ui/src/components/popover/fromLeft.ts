import type { ViewStyle } from 'react-native';
import { isWeb } from '../../utils/platform';
import { isRightToLeft } from '../../utils/rightToLeft';

interface PlacedBox {
  left: number;
  width: number;
  containerWidth: number;
}

/** React Native swaps `left` and `right` in a right-to-left app, a browser does not. */
export function fromLeft({ left, width, containerWidth }: PlacedBox): ViewStyle {
  if (isWeb()) {
    return { left };
  }

  return { start: isRightToLeft() ? containerWidth - left - width : left };
}
