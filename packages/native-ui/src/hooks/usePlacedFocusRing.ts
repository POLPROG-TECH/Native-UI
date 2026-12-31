import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { useFocusRing, type FocusRingResult } from './useFocusRing';

export const FOCUS_RING_PLACEMENT = { outside: 'outside', inset: 'inset' } as const;

export type FocusRingPlacement = (typeof FOCUS_RING_PLACEMENT)[keyof typeof FOCUS_RING_PLACEMENT];

export interface PlacedFocusRing {
  focusProps: FocusRingResult['focusProps'];
  focusRingStyle: StyleProp<ViewStyle>;
}

/**
 * A scrolling container clips an outline outside of its rows, so there the ring
 * is drawn `inset`.
 */
export function usePlacedFocusRing(placement: FocusRingPlacement): PlacedFocusRing {
  const theme = useTheme();
  const { focusProps, focusRingStyle, isFocusVisible } = useFocusRing();
  const insetStyle: ViewStyle | undefined =
    isFocusVisible && placement === FOCUS_RING_PLACEMENT.inset
      ? { outlineOffset: -theme.components.focusRing.width }
      : undefined;

  return { focusProps, focusRingStyle: [focusRingStyle, insetStyle] };
}
