import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { POPUP_KIND } from '../utils/popupKind';
import { PopoverDialog } from './popover/PopoverDialog';
import { popoverOffset } from './popover/popoverStyles';
import {
  POPOVER_ALIGN,
  POPOVER_PLACEMENT,
  type PopoverAlign,
  type PopoverPlacement,
  type PopoverTriggerProps,
  type PopoverVisibilityProps,
} from './popover/types';
import { PopoverTriggerArea } from './popover/PopoverTriggerArea';
import { popoverTriggerProps, usePopover } from './popover/usePopover';

export { POPOVER_ALIGN, POPOVER_PLACEMENT } from './popover/types';
export type { PopoverAlign, PopoverPlacement, PopoverTriggerProps } from './popover/types';

export interface PopoverControls {
  close: () => void;
}

export interface PopoverProps extends PopoverVisibilityProps {
  /**
   * Draws the button that opens the popover. Spread the props on it.
   * @example
   * ```tsx
   * trigger={(props) => <Button title="Filters" {...props} />}
   * ```
   */
  trigger: (props: PopoverTriggerProps) => ReactNode;
  /** The content, or a function that gets `close` for the buttons inside. */
  children: ReactNode | ((controls: PopoverControls) => ReactNode);
  /** Preferred side; the other one is used when it has more room. @default 'bottom' */
  placement?: PopoverPlacement;
  /** Which sides of the card and of the trigger line up, in the reading direction. @default 'center' */
  align?: PopoverAlign;
  /** Points at the trigger. @default false */
  showArrow?: boolean;
  /** Name of the popover for screen readers in a browser. @default the text of the trigger */
  accessibilityLabel?: string;
  /** Styles of the card, such as its width or a `maxHeight` in points. */
  style?: StyleProp<ViewStyle>;
  /** Styles of the content, such as its padding. */
  contentStyle?: StyleProp<ViewStyle>;
  /** Styles of the view around the trigger, which is as large as the trigger. */
  triggerStyle?: StyleProp<ViewStyle>;
  /** Test ID of the card; the view around the trigger receives `{testID}-trigger`. */
  testID?: string;
}

/**
 * Any content in a card next to the button that opens it: filters, a short form,
 * an explanation. For a list of actions use `Menu`.
 *
 * `placement` is a preference: the card goes to the other side when there is
 * more room, slides sideways to stay inside the window and the safe area, and
 * scrolls when its content is too high. A tap outside, the Back button, Escape
 * and the escape gesture of VoiceOver close it. Dimensions come from
 * `theme.components.popover`.
 *
 * @example
 * ```tsx
 * <Popover
 *   trigger={(props) => <Button title="Filters" variant="secondary" {...props} />}
 *   align="start"
 *   accessibilityLabel="Filters"
 * >
 *   {({ close }) => <Button title="Apply" onPress={close} />}
 * </Popover>
 * ```
 */
export function Popover(props: PopoverProps) {
  const { placement = POPOVER_PLACEMENT.bottom, align = POPOVER_ALIGN.center } = props;
  const { showArrow = false, children } = props;
  const theme = useTheme();
  const { trigger, dialog, openAt, close } = usePopover(props);

  return (
    <>
      <PopoverTriggerArea {...trigger} cardTestID={props.testID} style={props.triggerStyle}>
        {props.trigger(popoverTriggerProps(POPUP_KIND.dialog, dialog.isOpen, () => openAt(null)))}
      </PopoverTriggerArea>
      <PopoverDialog
        {...dialog}
        name={props.accessibilityLabel}
        placement={placement}
        align={align}
        offset={popoverOffset(theme, showArrow)}
        showArrow={showArrow}
        style={props.style}
        contentStyle={[{ padding: theme.components.popover.padding }, props.contentStyle]}
        testID={props.testID}
      >
        {typeof children === 'function' ? children({ close }) : children}
      </PopoverDialog>
    </>
  );
}
