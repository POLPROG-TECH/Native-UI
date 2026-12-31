import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ViewProps } from 'react-native';
import { useTimer } from '../../hooks/useTimer';
import { getWebDocument, type WebKeyEvent } from '../../utils/webDocument';

const ESCAPE_KEY = 'Escape';
const KEY_DOWN = 'keydown';

export interface TooltipVisibilityOptions {
  longPressDelayMs: number;
  visibleDurationMs: number;
  disabled: boolean;
}

export type TooltipHandlers = Required<
  Pick<
    ViewProps,
    | 'onPointerEnter'
    | 'onPointerLeave'
    | 'onFocus'
    | 'onBlur'
    | 'onTouchStart'
    | 'onTouchEnd'
    | 'onTouchCancel'
  >
>;

/** WCAG 1.4.13. On the document, because a hovered trigger does not have to be focused. */
function useEscapeDismiss(visible: boolean, dismiss: () => void) {
  useEffect(() => {
    const target = visible ? getWebDocument() : null;

    if (!target) {
      return;
    }

    const handleKeyDown = (event: WebKeyEvent) => {
      if (event.key === ESCAPE_KEY) {
        dismiss();
      }
    };

    target.addEventListener(KEY_DOWN, handleKeyDown, true);

    return () => target.removeEventListener(KEY_DOWN, handleKeyDown, true);
  }, [visible, dismiss]);
}

export function useTooltipVisibility(options: TooltipVisibilityOptions) {
  const { longPressDelayMs, visibleDurationMs, disabled } = options;
  const [visible, setVisible] = useState(false);
  const { start, stop } = useTimer();
  const dismiss = useCallback(() => {
    stop();
    setVisible(false);
  }, [stop]);

  useEscapeDismiss(visible && !disabled, dismiss);

  const handlers = useMemo((): TooltipHandlers => {
    const show = () => {
      stop();
      setVisible(true);
    };

    return {
      onPointerEnter: show,
      onPointerLeave: dismiss,
      onFocus: show,
      onBlur: dismiss,
      onTouchStart: () => start(() => setVisible(true), longPressDelayMs),
      onTouchEnd: () => start(() => setVisible(false), visibleDurationMs),
      onTouchCancel: dismiss,
    };
  }, [start, stop, dismiss, longPressDelayMs, visibleDurationMs]);

  return { visible: visible && !disabled, handlers };
}
