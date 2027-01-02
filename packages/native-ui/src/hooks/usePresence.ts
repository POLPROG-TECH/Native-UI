import { useEffect, useState } from 'react';
import { useTheme } from '../theme';
import { useAdjustOnChange } from './useAdjustOnChange';

/** Whether an element is mounted: while it is shown, and `exitDurationMs` longer to let it leave. */
export function usePresence(isShown: boolean, exitDurationMs: number): boolean {
  const { reduceAnimations } = useTheme();
  const exitMs = reduceAnimations ? 0 : exitDurationMs;
  const [isLeaving, setLeaving] = useState(false);

  useAdjustOnChange(isShown, (shown) => setLeaving(!shown && exitMs > 0));
  useEffect(() => {
    if (!isLeaving) {
      return undefined;
    }

    const timer = setTimeout(() => setLeaving(false), exitMs);

    return () => clearTimeout(timer);
  }, [isLeaving, exitMs]);

  return isShown || isLeaving;
}
