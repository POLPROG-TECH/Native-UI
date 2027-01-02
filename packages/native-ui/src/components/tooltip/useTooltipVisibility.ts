import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ViewProps } from 'react-native';
import { lastInputWasKeyboard, trackInputModality } from '../../hooks/inputModality';
import { useTimer } from '../../hooks/useTimer';
import { getWebDocument, type WebKeyEvent } from '../../utils/webDocument';
import { noteTooltipHidden, wasTooltipJustShown } from './tooltipGroup';

const ESCAPE_KEY = 'Escape';
const KEY_DOWN = 'keydown';

export interface TooltipVisibilityOptions {
  longPressDelayMs: number;
  hoverDelayMs: number;
  /** How long after one tooltip the next one shows at once. */
  groupWindowMs: number;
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

function useVisibleState(stopTimer: () => void) {
  const [visible, setVisible] = useState(false);
  const isShown = useRef(false);
  const change = useCallback(
    (nextVisible: boolean) => {
      stopTimer();

      if (isShown.current && !nextVisible) {
        noteTooltipHidden();
      }

      isShown.current = nextVisible;
      setVisible(nextVisible);
    },
    [stopTimer],
  );
  const show = useCallback(() => change(true), [change]);
  const hide = useCallback(() => change(false), [change]);

  return { visible, show, hide };
}

/** A click and a dialog that closes also move the focus, and nobody asked for a hint then. */
function fromKeyboard(show: () => void): () => void {
  return () => {
    if (lastInputWasKeyboard()) {
      show();
    }
  };
}

export function useTooltipVisibility(options: TooltipVisibilityOptions) {
  const { longPressDelayMs, hoverDelayMs, groupWindowMs, visibleDurationMs, disabled } = options;
  const [isInstant, setInstant] = useState(false);
  const { start, stop } = useTimer();
  const { visible, show, hide } = useVisibleState(stop);

  useEffect(trackInputModality, []);
  useEscapeDismiss(visible && !disabled, hide);

  const handlers = useMemo((): TooltipHandlers => {
    const showAfter = (delayMs: number) => {
      setInstant(false);
      start(show, delayMs);
    };

    const showOnHover = () => {
      const isFollowUp = wasTooltipJustShown(groupWindowMs);

      setInstant(isFollowUp);
      start(show, isFollowUp ? 0 : hoverDelayMs);
    };

    return {
      onPointerEnter: showOnHover,
      onPointerLeave: hide,
      onFocus: fromKeyboard(() => showAfter(0)),
      onBlur: hide,
      onTouchStart: () => showAfter(longPressDelayMs),
      onTouchEnd: () => start(hide, visibleDurationMs),
      onTouchCancel: hide,
    };
  }, [start, show, hide, longPressDelayMs, hoverDelayMs, groupWindowMs, visibleDurationMs]);

  return { visible: visible && !disabled, isInstant, handlers };
}
