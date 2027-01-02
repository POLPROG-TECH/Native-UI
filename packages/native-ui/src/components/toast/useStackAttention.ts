import { useCallback, useState } from 'react';
import type { ViewProps } from 'react-native';
import { lastInputWasKeyboard } from '../../hooks/inputModality';
import { useAppActive } from '../../hooks/useAppActive';
import { useTimer } from '../../hooks/useTimer';
import { useTheme } from '../../theme';
import type { ActiveToast, ToastId } from './types';

const MOUSE = 'mouse';

function ignore(): void {
  /* There is nothing to open. */
}

export interface StackAttention {
  /** The user looks at the stack, so it opens. */
  isOpen: boolean;
  /** The user is busy with a toast or cannot see the app, so no toast may go. */
  isPaused: boolean;
  /** Opens the stack for a while, or closes it. */
  tap: () => void;
  hold: (id: ToastId, isHeld: boolean) => void;
  focus: (id: ToastId, isFocused: boolean) => void;
  pointerHandlers: Pick<ViewProps, 'onPointerEnter' | 'onPointerLeave'>;
}

/** A finger has no "over": a touch also reports a pointer, which would open the stack for a moment. */
function usePointerOver() {
  const [isOver, setOver] = useState(false);
  const pointerHandlers: StackAttention['pointerHandlers'] = {
    onPointerEnter: (event) => setOver(event.nativeEvent.pointerType === MOUSE),
    onPointerLeave: () => setOver(false),
  };

  return { isOver, pointerHandlers };
}

function useOpenedByTap() {
  const { expandedDurationMs } = useTheme().components.toast;
  const [isOpened, setOpened] = useState(false);
  const { start, stop } = useTimer();
  const toggle = useCallback(() => {
    if (isOpened) {
      stop();
      setOpened(false);

      return;
    }

    setOpened(true);
    start(() => setOpened(false), expandedDurationMs);
  }, [isOpened, start, stop, expandedDurationMs]);

  return { isOpened, toggle };
}

function isStaying({ isLeaving }: ActiveToast): boolean {
  return !isLeaving;
}

/** Only the action takes the focus. */
function canHaveFocus(toast: ActiveToast): boolean {
  return isStaying(toast) && Boolean(toast.actionLabel);
}

/**
 * What goes while it is held or focused reports no end, and a later toast with
 * the same id would count as busy from the start.
 */
function useBusyToast(
  toasts: ReadonlyArray<ActiveToast>,
  canBeBusy: (toast: ActiveToast) => boolean,
) {
  const [busyId, setBusyId] = useState<ToastId | null>(null);
  const isBusy = toasts.some((toast) => toast.id === busyId && canBeBusy(toast));
  const setBusy = useCallback((id: ToastId, isNowBusy: boolean) => {
    if (isNowBusy) {
      setBusyId(id);

      return;
    }

    setBusyId((current) => (current === id ? null : current));
  }, []);

  if (busyId !== null && !isBusy) {
    setBusyId(null);
  }

  return [isBusy, setBusy] as const;
}

export function useStackAttention(toasts: ReadonlyArray<ActiveToast>): StackAttention {
  const isAppActive = useAppActive();
  const { isOver, pointerHandlers } = usePointerOver();
  const { isOpened, toggle } = useOpenedByTap();
  const [isHeld, hold] = useBusyToast(toasts, isStaying);
  const [isFocused, setFocused] = useBusyToast(toasts, canHaveFocus);
  const focus = useCallback(
    (id: ToastId, isNowFocused: boolean) => setFocused(id, isNowFocused && lastInputWasKeyboard()),
    [setFocused],
  );
  /* A mouse opens the stack by itself, and one toast has nothing behind it. */
  const answersTap = !isOver && toasts.length > 1;
  const isOpen = isOver || isFocused || isOpened;

  return {
    isOpen,
    isPaused: isOpen || isHeld || !isAppActive,
    tap: answersTap ? toggle : ignore,
    hold,
    focus,
    pointerHandlers,
  };
}
