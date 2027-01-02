import type { ViewStyle } from 'react-native';
import { isWeb } from './platform';

/** React Native has no type for `none`, because a phone draws no outline of its own. */
type WebOutline = Omit<ViewStyle, 'outlineStyle'> & { outlineStyle: 'none' };

/** The width alone is not enough: Chrome draws the `auto` outline of a focused element without it. */
const WITHOUT_OUTLINE: WebOutline = { outlineWidth: 0, outlineStyle: 'none' };

/** Takes away the outline a browser draws around the focused element. */
export function withoutOutline(): object | undefined {
  return isWeb() ? WITHOUT_OUTLINE : undefined;
}
