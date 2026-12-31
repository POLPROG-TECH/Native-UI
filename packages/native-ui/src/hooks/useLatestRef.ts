import { useLayoutEffect, useRef, type RefObject } from 'react';

/**
 * For timers and gestures, which outlive the render that started them. Set as
 * part of the commit: a touch can come before a passive effect.
 * `useEffectEvent` does not replace it, because only effects may call it.
 */
export function useLatestRef<T>(value: T): RefObject<T> {
  const ref = useRef(value);

  useLayoutEffect(() => {
    ref.current = value;
  }, [value]);

  return ref;
}
