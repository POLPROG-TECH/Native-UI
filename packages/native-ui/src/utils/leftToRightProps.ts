import type { StyleProp, ViewStyle } from 'react-native';
import { isWeb } from './platform';

/**
 * Keeps left and right on their sides in a right-to-left app. React Native Web
 * rejects the `direction` style and takes the `dir` attribute instead.
 */
export function leftToRightProps(style?: StyleProp<ViewStyle>) {
  return isWeb()
    ? { dir: 'ltr', style }
    : { style: [{ direction: 'ltr' }, style] satisfies StyleProp<ViewStyle> };
}
