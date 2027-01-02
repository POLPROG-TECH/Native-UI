import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { IconSlot } from '../../primitives/iconSlot';
import type {
  PopoverAlign,
  PopoverPlacement,
  PopoverTriggerProps,
  PopoverVisibilityProps,
} from '../popover/types';

export const MENU_ITEM_TONE = { default: 'default', destructive: 'destructive' } as const;

export type MenuItemTone = (typeof MENU_ITEM_TONE)[keyof typeof MENU_ITEM_TONE];

/** What opens the menu: a tap on a button, or a long press on what the actions are about. */
export const MENU_OPEN_ON = { press: 'press', longPress: 'longPress' } as const;

export type MenuOpenOn = (typeof MENU_OPEN_ON)[keyof typeof MENU_OPEN_ON];

export interface MenuItem {
  /** Unique in the whole menu. */
  id: string;
  label: string;
  /** Runs after the menu was asked to close, so it may open another dialog. */
  onPress: () => void;
  icon?: IconSlot;
  /** `destructive` draws the row in the error color (delete, sign out). @default 'default' */
  tone?: MenuItemTone;
  /** @default false */
  disabled?: boolean;
  /**
   * `true` draws a check mark. Pass `false` as well to a row that can be chosen:
   * screen readers then say that it is not.
   */
  selected?: boolean;
  /** Short text at the end of the row, such as a shortcut or a count. */
  hint?: string;
  testID?: string;
}

/** Rows that belong together. A line keeps them apart from the others. */
export interface MenuSection {
  /** Unique in the whole menu. */
  id: string;
  title?: string;
  items: ReadonlyArray<MenuItem>;
}

export type MenuEntry = MenuItem | MenuSection;

/** Spread them on what the menu is about: a `Card` or a `Pressable`. */
export interface MenuLongPressTriggerProps {
  onLongPress: () => void;
}

interface MenuSharedProps extends PopoverVisibilityProps {
  /** Rows of the menu, one by one or in sections. */
  items: ReadonlyArray<MenuEntry>;
  /** Short context line above the rows, such as the name of what they act on. */
  title?: string;
  /** Preferred side; the other one is used when it has more room. @default 'bottom' */
  placement?: PopoverPlacement;
  /** Which sides of the menu and of the trigger line up, in the reading direction. @default 'start' */
  align?: PopoverAlign;
  /** Name of the menu for screen readers in a browser. @default `title`, then the text of the trigger */
  accessibilityLabel?: string;
  /** Styles of the card, such as its width or a `maxHeight` in points. */
  style?: StyleProp<ViewStyle>;
  /**
   * Styles of the view around the trigger. It is as large as the trigger; with
   * `openOn="longPress"` it takes the width of its parent.
   */
  triggerStyle?: StyleProp<ViewStyle>;
  /** Test ID of the card; the view around the trigger receives `{testID}-trigger`. */
  testID?: string;
}

interface MenuPressProps {
  /**
   * `longPress` makes a context menu. In a browser the right mouse button opens
   * it as well, at the pointer.
   * @default 'press'
   */
  openOn?: typeof MENU_OPEN_ON.press;
  /**
   * Draws what opens the menu. Spread the props on it.
   * @example
   * ```tsx
   * trigger={(props) => <Button title="Actions" {...props} />}
   * ```
   */
  trigger: (props: PopoverTriggerProps) => ReactNode;
}

interface MenuLongPressProps {
  openOn: typeof MENU_OPEN_ON.longPress;
  trigger: (props: MenuLongPressTriggerProps) => ReactNode;
}

export type MenuProps = MenuSharedProps & (MenuPressProps | MenuLongPressProps);
