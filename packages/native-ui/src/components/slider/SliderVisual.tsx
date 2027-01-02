import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { TouchLayer } from '../../gestures/TouchLayer';
import { usePresence } from '../../hooks/usePresence';
import { useTransition } from '../../hooks/useTransition';
import { useTheme } from '../../theme';
import { MOTION_KIND } from '../../tokens/motion';
import { hiddenFromAccessibility } from '../../utils/hiddenFromAccessibility';
import { isWeb } from '../../utils/platform';
import { TrackEnd } from '../track/TrackEnd';
import {
  buildFillStyle,
  buildThumbStyle,
  buildTrackStyle,
  buildValueStyle,
  placeFromStart,
  sliderFillColor,
  styles as sliderStyles,
} from './sliderStyles';
import { useThumbPlace, useTrackStyles } from './useSliderMotion';
import type { SliderPlace } from './useSliderPlace';

/**
 * On a phone a text gets no wider than the box it is laid out in, and the thumb
 * is narrower than most values. A browser needs no room, it would only widen the page.
 */
const VALUE_ROOM = 120;

export interface SliderVisualProps {
  fraction: number;
  isHeld: boolean;
  place: SliderPlace;
  color: string | undefined;
  /** Shown above the thumb while a finger holds it. */
  valueText: string | undefined;
  thumbTestID: string | undefined;
}

type PartProps = Pick<SliderVisualProps, 'fraction' | 'place'>;

function SliderTrack({ fraction, place, color }: PartProps & Pick<SliderVisualProps, 'color'>) {
  const theme = useTheme();
  const { track, trackHeight } = theme.components.slider;
  const fill = sliderFillColor(theme, color);
  const { trackStyle, fillStyle } = useTrackStyles(place);

  return (
    <Animated.View style={[buildTrackStyle(theme), trackStyle]}>
      <TrackEnd look={track} color={fill} height={trackHeight} />
      <Animated.View
        style={[sliderStyles.fill, buildFillStyle(theme, fraction, fill), fillStyle]}
      />
    </Animated.View>
  );
}

function SliderThumb({ fraction, place, testID }: PartProps & { testID: string | undefined }) {
  const theme = useTheme();
  const { heldThumbScale, thumbSize } = theme.components.slider;
  const { held } = place;
  const placeStyle = useThumbPlace(place);
  const scaleStyle = useAnimatedStyle(
    () => ({ transform: [{ scale: 1 + (heldThumbScale - 1) * held.get() }] }),
    [held, heldThumbScale],
  );

  return (
    <Animated.View
      testID={testID}
      style={[sliderStyles.thumbBox, placeFromStart(fraction, thumbSize), placeStyle]}
    >
      <Animated.View style={[buildThumbStyle(theme), scaleStyle]} />
    </Animated.View>
  );
}

interface SliderValueProps extends PartProps {
  text: string;
  isShown: boolean;
}

function SliderValueBubble({ text, isShown }: Pick<SliderValueProps, 'text' | 'isShown'>) {
  const theme = useTheme();
  const progress = useTransition(isShown ? 1 : 0, {
    durationMs: theme.components.slider.holdDurationMs,
    spring: isShown ? MOTION_KIND.pop : undefined,
    from: 0,
  });
  const popStyle = useAnimatedStyle(
    () => ({ opacity: Math.min(1, progress.get()), transform: [{ scale: progress.get() }] }),
    [progress],
  );

  return (
    <Animated.View style={[styles.value, buildValueStyle(theme), popStyle]}>
      <Text
        numberOfLines={1}
        style={[theme.typography.labelSmall, { color: theme.colors.onInverseSurface }]}
      >
        {text}
      </Text>
    </Animated.View>
  );
}

/** Screen readers read the value from the slider itself. */
function SliderValue({ fraction, place, text, isShown }: SliderValueProps) {
  const { thumbSize, holdDurationMs } = useTheme().components.slider;
  const placeStyle = useThumbPlace(place);
  const isHere = usePresence(isShown, holdDurationMs);

  if (!isHere) {
    return null;
  }

  return (
    <Animated.View
      {...hiddenFromAccessibility}
      style={[
        sliderStyles.thumbBox,
        styles.valuePlace,
        { width: thumbSize },
        placeFromStart(fraction, thumbSize),
        placeStyle,
      ]}
    >
      <View style={[styles.valueRoom, { marginHorizontal: isWeb() ? 0 : -VALUE_ROOM }]}>
        <SliderValueBubble text={text} isShown={isShown} />
      </View>
    </Animated.View>
  );
}

export function SliderVisual(props: SliderVisualProps) {
  const { fraction, place, valueText, isHeld } = props;
  const shared = { fraction, place };

  return (
    <>
      <View style={sliderStyles.visual}>
        <SliderTrack {...shared} color={props.color} />
        <SliderThumb {...shared} testID={props.thumbTestID} />
        {valueText !== undefined && <SliderValue {...shared} text={valueText} isShown={isHeld} />}
      </View>
      {/* So the place of a touch is always measured against the whole row. */}
      <TouchLayer />
    </>
  );
}

const styles = StyleSheet.create({
  valuePlace: {
    bottom: '100%',
  },
  valueRoom: {
    alignItems: 'center',
  },
  value: {
    position: 'absolute',
    bottom: 0,
    transformOrigin: 'bottom',
  },
});
