import { useEffect } from 'react';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';
import { useMoveTo } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';

export interface SliderPlace {
  /** Where the thumb is, from 0 at the start of the track to 1. */
  place: SharedValue<number>;
  /** 1 while a finger holds the thumb. */
  held: SharedValue<number>;
  /** Points the slider gives way past an end of its track. */
  overdrag: SharedValue<number>;
  /** Width of the whole slider in points, 0 until it is measured. */
  width: SharedValue<number>;
}

/** While a finger holds the thumb the finger leads, after that the value of the app. */
export function useSliderPlace(fraction: number, isHeld: boolean): SliderPlace {
  const { moveDurationMs } = useTheme().components.slider;
  const moveTo = useMoveTo();
  const place = useSharedValue(fraction);
  const held = useSharedValue(0);
  const overdrag = useSharedValue(0);
  const width = useSharedValue(0);

  useEffect(() => {
    if (!isHeld) {
      place.set(moveTo(fraction, { durationMs: moveDurationMs, spring: MOTION_KIND.touch }));
    }
  }, [fraction, isHeld, moveDurationMs, moveTo, place]);

  return { place, held, overdrag, width };
}
