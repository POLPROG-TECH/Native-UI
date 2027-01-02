import { I18nManager } from 'react-native';
import { isWeb } from './platform';
import { getWebDocument } from './webDocument';

const RIGHT_TO_LEFT = 'rtl';

/** In a browser the page sets the direction, and `I18nManager` knows nothing about it. */
export function isRightToLeft(): boolean {
  return isWeb() ? getWebDocument()?.dir === RIGHT_TO_LEFT : I18nManager.isRTL;
}
