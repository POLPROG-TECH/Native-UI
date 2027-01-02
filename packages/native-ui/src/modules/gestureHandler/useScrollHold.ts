import type { ComponentRef } from 'react';
import type { ScrollView } from 'react-native';
import {
  scrollTo,
  useAnimatedReaction,
  useAnimatedRef,
  useScrollOffset,
  useSharedValue,
} from 'react-native-reanimated';

/** A scroll view goes on by itself after the finger has left, for a frame or two. */
const FLING_HOLD_MS = 300;

export type ScrollHold = ReturnType<typeof useScrollHold>;

/** Keeps the content where it is while the finger moves the surface around it. */
export function useScrollHold() {
  const scrollRef = useAnimatedRef<ComponentRef<typeof ScrollView>>();
  const offset = useScrollOffset(scrollRef);
  const heldAt = useSharedValue<number | null>(null);
  const heldUntil = useSharedValue(Infinity);

  useAnimatedReaction(
    () => offset.get(),
    (current) => {
      const goal = heldAt.get();

      if (goal !== null && current !== goal && Date.now() < heldUntil.get()) {
        scrollTo(scrollRef, 0, goal, false);
      }
    },
    [heldAt, heldUntil, offset, scrollRef],
  );

  const hold = () => {
    'worklet';

    heldAt.set(Math.max(0, offset.get()));
    heldUntil.set(Infinity);
  };

  const release = () => {
    'worklet';

    heldAt.set(null);
  };

  const releaseAfterFling = () => {
    'worklet';

    heldUntil.set(Date.now() + FLING_HOLD_MS);
  };

  return { scrollRef, offset, hold, release, releaseAfterFling };
}
