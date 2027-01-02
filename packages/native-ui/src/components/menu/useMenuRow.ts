import { useState } from 'react';
import type { PressableProps } from 'react-native';
import { lastInputWasKeyboard } from '../../hooks/inputModality';
import { FOCUS_RING_PLACEMENT, usePlacedFocusRing } from '../../hooks/usePlacedFocusRing';
import { isWeb } from '../../utils/platform';
import { usePopoverSpot } from '../popover/PopoverContext';
import type { Focusable } from './MenuFocus';
import type { MenuCursor } from './useMenuCursor';

const TAB_STOP = { yes: 0, no: -1 } as const;

function useRowFocus(index: number, { focus, highlight, tabStop }: MenuCursor) {
  const { focusProps, focusRingStyle } = usePlacedFocusRing(FOCUS_RING_PLACEMENT.inset);

  const onFocus: PressableProps['onFocus'] = (event) => {
    focusProps.onFocus(event);
    focus.noteFocus(index);

    if (lastInputWasKeyboard()) {
      highlight(index);
    }
  };

  const onBlur: PressableProps['onBlur'] = (event) => {
    focusProps.onBlur(event);
    focus.noteBlur();
  };

  const ref = (row: Focusable | null) => focus.setRow(index, row);
  const tabIndex = tabStop === index ? TAB_STOP.yes : TAB_STOP.no;

  return { focusRingStyle, handlers: { ref, onFocus, onBlur, ...(isWeb() ? { tabIndex } : {}) } };
}

/** Follows the finger, the mouse and the keyboard over one row. */
export function useMenuRow(index: number, cursor: MenuCursor) {
  const [isPressed, setPressed] = useState(false);
  const { focusRingStyle, handlers } = useRowFocus(index, cursor);
  const { isPlaced } = usePopoverSpot();

  /** Before the card has its place it may lie under a mouse that nobody moves. */
  const onHoverIn = () => {
    if (!isPlaced) {
      return;
    }

    cursor.highlight(index);
    cursor.focus.focusMenu();
  };

  return {
    isHighlighted: isPressed || cursor.activeIndex === index,
    focusRingStyle,
    rowProps: {
      ...handlers,
      onHoverIn,
      onHoverOut: () => cursor.release(index),
      onPressIn: () => setPressed(true),
      onPressOut: () => setPressed(false),
    } as const,
  };
}
