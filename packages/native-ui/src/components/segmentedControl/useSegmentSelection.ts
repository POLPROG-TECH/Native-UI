import { useRef } from 'react';
import { getHaptics, type HapticsInterface } from '../../utils/haptics';

export interface SegmentSelection<T extends string> {
  press: (next: T) => void;
  /** For a finger that slides over the segments. */
  reach: (next: T) => void;
  letGo: () => void;
}

export function useSegmentSelection<T extends string>(
  value: T,
  haptic: keyof HapticsInterface | false,
  onChange: (value: T) => void,
): SegmentSelection<T> {
  /* A quick finger comes back before the app has rendered the segment it left. */
  const lastReached = useRef<T | null>(null);
  const change = (from: T, to: T) => {
    if (from === to) {
      return;
    }

    if (haptic) {
      getHaptics()[haptic]();
    }

    onChange(to);
  };

  return {
    press: (next) => change(value, next),
    reach: (next) => {
      change(lastReached.current ?? value, next);
      lastReached.current = next;
    },
    letGo: () => {
      lastReached.current = null;
    },
  };
}
