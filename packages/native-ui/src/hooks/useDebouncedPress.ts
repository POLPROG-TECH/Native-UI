import { useCallback } from 'react';
import { useLatestRef } from './useLatestRef';
import { useTimer } from './useTimer';

const DEFAULT_DELAY_MS = 400;

const doNothing = () => undefined;

/**
 * Returns a press handler that ignores repeat invocations for `delay` ms after
 * the first call, preventing accidental double-taps on action controls.
 *
 * The returned handler keeps a **stable identity** across renders (the latest
 * `onPress` is read from a ref), so it can be passed to memoized children
 * without invalidating their props. A running timer is the lock. It also stops
 * when a React `<Activity>` hides the control, which has to work when it comes
 * back.
 *
 * @param onPress Callback invoked on the leading edge of a press.
 * @param delay   Lock-out window in milliseconds. @default 400
 *
 * @example
 * ```tsx
 * const handlePress = useDebouncedPress(() => {
 *   getHaptics().medium();
 *   onPress();
 * });
 * ```
 */
export function useDebouncedPress(onPress: () => void, delay = DEFAULT_DELAY_MS): () => void {
  const { start, isWaiting } = useTimer();
  const latestPress = useLatestRef(onPress);

  return useCallback(() => {
    if (isWaiting()) {
      return;
    }

    const lock = () => start(doNothing, delay);

    lock();

    try {
      latestPress.current();
    } finally {
      /* Counted from the end: taps that waited for a slow handler come right after it. */
      lock();
    }
  }, [delay, latestPress, start, isWaiting]);
}
