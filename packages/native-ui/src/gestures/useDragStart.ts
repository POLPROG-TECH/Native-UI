import { useSharedValue, type SharedValue } from 'react-native-reanimated';

export interface DragStart {
  /** For a new touch. */
  forget: () => void;
  read: () => number;
  /** `false` while the finger only rests. */
  isKnown: () => boolean;
}

/**
 * Where the element was at the first move of a drag. Not where it was when the
 * finger came down: it may still be on its way then, and a tap does not stop it.
 */
export function useDragStart(place: SharedValue<number>): DragStart {
  const start = useSharedValue<number | null>(null);

  return {
    forget: () => {
      'worklet';

      start.set(null);
    },
    read: () => {
      'worklet';

      const known = start.get();

      if (known !== null) {
        return known;
      }

      const current = place.get();

      start.set(current);

      return current;
    },
    isKnown: () => {
      'worklet';

      return start.get() !== null;
    },
  };
}
