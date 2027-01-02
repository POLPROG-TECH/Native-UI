import type { AccessibilityState } from 'react-native';
import { accessibilityStateProps } from './accessibilityStateProps';
import { isWeb } from './platform';

/** What a button opens, the values of `aria-haspopup`. */
export const POPUP_KIND = { dialog: 'dialog', menu: 'menu' } as const;

export type PopupKind = (typeof POPUP_KIND)[keyof typeof POPUP_KIND];

/** For a button that opens something. `Popover` and `Menu` hand them to their trigger. */
export interface PopupButtonProps {
  /** Whether what the button opens is on the screen, for screen readers. */
  'aria-expanded'?: boolean;
  /** What the button opens, for screen readers in a browser. */
  'aria-haspopup'?: PopupKind;
}

/** Phones have no word for the kind: there the button only says whether it is expanded. */
export function popupButtonProps(state: AccessibilityState, popup: PopupButtonProps) {
  const kind = popup['aria-haspopup'];

  return {
    ...accessibilityStateProps('button', { ...state, expanded: popup['aria-expanded'] }),
    ...(isWeb() && kind ? { 'aria-haspopup': kind } : {}),
  };
}
