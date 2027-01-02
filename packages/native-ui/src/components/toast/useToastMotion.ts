import { useState } from 'react';
import { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import type { ToastPlacement } from './stackLayout';
import type { Outward } from './useToastDrag';

const UNMEASURED = 0;
const FULL = 100;

/** A toast under another one only slips behind it. All the way out, it would show below. */
const TUCKED = 25;

export interface ToastMotionInput {
  placement: ToastPlacement;
  isLeaving: boolean;
  outward: Outward;
  dragOffset: SharedValue<number>;
}

/** A leaving toast no longer has a place in the stack, so it keeps its last one. */
function useLastPlacement(placement: ToastPlacement, isLeaving: boolean): ToastPlacement {
  const [last, setLast] = useState(placement);

  if (!isLeaving && last !== placement) {
    setLast(placement);
  }

  return isLeaving ? last : placement;
}

function useStackPosition(placement: ToastPlacement) {
  const { enterDurationMs: durationMs } = useTheme().components.toast;
  const slide = { durationMs, spring: MOTION_KIND.slide };

  return {
    offset: useTransition(placement.offset, slide),
    scale: useTransition(placement.scale, slide),
    height: useTransition(placement.height, {
      durationMs,
      spring: MOTION_KIND.grow,
      unset: UNMEASURED,
    }),
    visibility: useTransition(placement.isVisible ? 1 : 0, { durationMs }),
    readability: useTransition(placement.isReadable ? 1 : 0, { durationMs }),
  };
}

type StackPosition = ReturnType<typeof useStackPosition>;

/** Out of the flow once measured: on a phone the card would squeeze a message that got longer. */
function useContentStyle({ readability, height }: StackPosition) {
  return useAnimatedStyle(
    () => ({
      opacity: readability.get(),
      position: height.get() === UNMEASURED ? 'relative' : 'absolute',
    }),
    [readability, height],
  );
}

export function useToastMotion({ placement, isLeaving, outward, dragOffset }: ToastMotionInput) {
  const tokens = useTheme().components.toast;
  const place = useLastPlacement(placement, isLeaving);
  const wayOut = outward * (isLeaving && !place.isReadable ? TUCKED : FULL);
  const position = useStackPosition(place);
  const { offset, scale, height, visibility } = position;
  const durationMs = isLeaving ? tokens.exitDurationMs : tokens.enterDurationMs;
  const presence = useTransition(isLeaving ? 0 : 1, { durationMs, from: 0 });
  const arrival = useTransition(isLeaving ? 0 : 1, {
    durationMs,
    spring: isLeaving ? undefined : MOTION_KIND.surface,
    from: 0,
  });

  const cardStyle = useAnimatedStyle(
    () => ({
      opacity: presence.get() * visibility.get(),
      height: height.get() === UNMEASURED ? 'auto' : height.get(),
      transform: [
        { translateY: dragOffset.get() - outward * offset.get() },
        { translateY: `${wayOut * (1 - arrival.get())}%` as const },
        { scale: scale.get() },
      ],
    }),
    [presence, arrival, visibility, height, dragOffset, offset, outward, wayOut, scale],
  );

  return { cardStyle, contentStyle: useContentStyle(position) };
}
