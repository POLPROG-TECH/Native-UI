import { View, type ViewStyle } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle } from 'react-native-reanimated';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import type { Theme } from '../../theme/types';
import { contrastRatio } from '../../tokens/colorUtils';
import { MOTION_KIND } from '../../tokens/motion';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { leftToRightProps } from '../../utils/leftToRightProps';
import { isRightToLeft } from '../../utils/rightToLeft';

export interface ThemedSwitchProps {
  value: boolean;
  isHeld: boolean;
}

function useSwitchMotion({ value, isHeld }: Pick<ThemedSwitchProps, 'value' | 'isHeld'>) {
  const { colors, components } = useTheme();
  const { controlTrack, primaryControl } = colors;
  const { trackWidth, trackHeight, thumbSize } = components.switch;
  const { heldThumbStretch, slideDurationMs: durationMs } = components.switch;
  const travel = trackWidth - trackHeight;
  const isOnRight = value !== isRightToLeft();
  const side = useTransition(isOnRight ? 1 : 0, { durationMs, spring: MOTION_KIND.slide });
  const tone = useTransition(value ? 1 : 0, { durationMs });
  const stretch = useTransition(isHeld ? heldThumbStretch : 0, {
    durationMs,
    spring: MOTION_KIND.touch,
  });
  const trackStyle = useAnimatedStyle(
    () => ({
      backgroundColor: interpolateColor(tone.get(), [0, 1], [controlTrack, primaryControl]),
    }),
    [tone, controlTrack, primaryControl],
  );
  /* The held thumb grows away from the edge it rests on. */
  const thumbStyle = useAnimatedStyle(
    () => ({
      width: thumbSize + stretch.get(),
      transform: [{ translateX: side.get() * (travel - stretch.get()) }],
    }),
    [thumbSize, side, stretch, travel],
  );

  return { trackStyle, thumbStyle };
}

function trackLook(theme: Theme, value: boolean): ViewStyle {
  const { trackWidth, trackHeight, thumbSize } = theme.components.switch;

  return {
    width: trackWidth,
    height: trackHeight,
    borderRadius: trackHeight / 2,
    padding: (trackHeight - thumbSize) / 2,
    backgroundColor: value ? theme.colors.primaryControl : theme.colors.controlTrack,
  };
}

/** Below this the thumb would vanish on the track, like white on a white accent. */
const LEAST_CONTRAST = 1.5;

function thumbColor({ colors }: Theme, value: boolean): string {
  const isLost =
    value && contrastRatio(colors.controlThumb, colors.primaryControl) < LEAST_CONTRAST;

  return isLost ? colors.onPrimary : colors.controlThumb;
}

function thumbLook(theme: Theme, value: boolean): ViewStyle {
  const { thumbSize, thumbElevation } = theme.components.switch;

  return {
    height: thumbSize,
    borderRadius: thumbSize / 2,
    backgroundColor: thumbColor(theme, value),
    ...theme.elevation[thumbElevation],
  };
}

/** Only the picture. Whoever draws it brings the role, the name and the touch. */
export function ThemedSwitch({ value, isHeld }: ThemedSwitchProps) {
  const theme = useTheme();
  const { trackStyle, thumbStyle } = useSwitchMotion({ value, isHeld });

  return (
    <View {...leftToRightProps()} {...hiddenFromAccessibility}>
      <Animated.View style={[trackLook(theme, value), trackStyle]}>
        <Animated.View style={[thumbLook(theme, value), thumbStyle]} />
      </Animated.View>
    </View>
  );
}
