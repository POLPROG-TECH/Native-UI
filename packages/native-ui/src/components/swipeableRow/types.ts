import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { IconSlot } from '../../primitives/iconSlot';
import type { HapticsInterface } from '../../utils/haptics';

export const SWIPE_ACTION_TONE = {
  neutral: 'neutral',
  primary: 'primary',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
} as const;

export type SwipeActionTone = (typeof SWIPE_ACTION_TONE)[keyof typeof SWIPE_ACTION_TONE];

export interface SwipeAction {
  id: string;
  /** Under the icon, and the accessible name of the button. */
  label: string;
  /** A render function `({ color, size }) => <Icon />`, a node or an emoji. */
  icon?: IconSlot;
  /** @default 'neutral' */
  tone?: SwipeActionTone;
  onPress: () => void;
  testID?: string;
}

export interface SwipeableRowProps {
  /** The row itself, such as a `ListItem` with `omitSpacing`. */
  children: ReactNode;
  /** At the side where reading starts, in reading order. */
  leadingActions?: ReadonlyArray<SwipeAction>;
  /** At the side where reading ends, in reading order. */
  trailingActions?: ReadonlyArray<SwipeAction>;
  /**
   * Whether a long swipe runs the outermost action of its side. Turn it off for
   * an action that cannot be undone.
   * @default true
   */
  fullSwipe?: boolean;
  /** Leaves the actions to the screen reader and the keyboard. @default false */
  disabled?: boolean;
  /** Played where letting go starts to run an action, or `false`. @default 'selection' */
  haptic?: keyof HapticsInterface | false;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}
