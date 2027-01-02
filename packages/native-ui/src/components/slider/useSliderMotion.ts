import { useAnimatedStyle } from 'react-native-reanimated';
import { useTheme } from '../../theme';
import { thumbSides } from './sliderStyles';
import type { SliderPlace } from './useSliderPlace';

const PERCENT = 100;

export function useTrackStyles({ place, held, overdrag, width }: SliderPlace) {
  const { trackHeight, heldTrackScale, thumbSize } = useTheme().components.slider;
  const trackStyle = useAnimatedStyle(() => {
    const pull = overdrag.get();
    const trackWidth = width.get() - thumbSize;
    const stretch = trackWidth > 0 ? Math.abs(pull) / trackWidth : 0;

    return {
      height: trackHeight * (1 + (heldTrackScale - 1) * held.get()),
      transform: [{ translateX: pull / 2 }, { scaleX: 1 + stretch }],
    };
  }, [held, overdrag, width, trackHeight, heldTrackScale, thumbSize]);
  const fillStyle = useAnimatedStyle(
    () => ({ width: `${Math.min(1, Math.max(0, place.get())) * PERCENT}%` as const }),
    [place],
  );

  return { trackStyle, fillStyle };
}

/** Where the thumb is, for the thumb itself and for the value above it. */
export function useThumbPlace({ place, overdrag }: SliderPlace) {
  const { thumbSize } = useTheme().components.slider;
  const [side, margin] = thumbSides();

  return useAnimatedStyle(() => {
    const fraction = Math.min(1, Math.max(0, place.get()));

    return {
      [side]: `${fraction * PERCENT}%`,
      [margin]: -fraction * thumbSize,
      transform: [{ translateX: overdrag.get() }],
    };
  }, [place, overdrag, side, margin, thumbSize]);
}
